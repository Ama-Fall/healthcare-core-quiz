'use strict';
/* Node tests for the DOM-free engine. Run: node test-engine.js
   Written against the schema, not the placeholder counts, so they keep
   passing when the real data.js lands and when content grows later. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const C = require('./app.js');
let passed = 0, failed = 0;
function ok(cond, name) {
  if (cond) { passed++; } else { failed++; console.error('FAIL:', name); }
}
function eq(a, b, name) { ok(a === b, name + ' (got ' + a + ', want ' + b + ')'); }

/* ---- data schema (whatever data.js is present) ---- */
global.window = {};
eval(fs.readFileSync(path.join(__dirname, 'data.js'), 'utf8'));
const raw = global.window.QUIZ_DATA;
const data = C.normalizeData(raw);
ok(data.questions.length > 0, 'questions load');
ok(data.questions.every(q => q.choices.length === 4 && q.answer >= 0 && q.answer < 4), 'four choices, valid answer');
ok(data.questions.every(q => q.wrong.length === 4 && !q.wrong[q.answer] &&
  q.wrong.every((w, i) => i === q.answer || (typeof w === 'string' && w.trim()))),
  'why-wrong for every distractor, null at answer');
ok(new Set(data.questions.map(q => q.id)).size === data.questions.length, 'unique question ids');
ok(data.questions.every(q => C.LEVELS.includes(q.level)), 'levels valid');
ok(data.categories.length > 0 && data.glossary.length > 0, 'categories and glossary present');
ok(Array.isArray(data.reference) && Array.isArray(data.sources) && Array.isArray(data.flashcards), 'reference, sources, flashcards arrays');
ok(data.flashcards.every(c => c.id && c.front && c.back), 'flashcards shaped');
eq(new Set(data.flashcards.map(c => c.id)).size, data.flashcards.length, 'unique card ids');

/* Growth: new category, orphan category, missing flashcards */
const grown = C.normalizeData({ version: 1, categories: [{ id: 'vitals', title: 'Vitals' }],
  questions: [{ id: 'x1', category: 'brand-new', level: 'advanced', q: 'Q', choices: ['a','b','c','d'],
                answer: 0, why: 'w', wrong: [null,'1','2','3'] }], glossary: [] });
ok(grown.categories.some(c => c.id === 'brand-new'), 'orphan category gets a card, no engine change');
eq(grown.flashcards.length, 0, 'absent flashcards normalize to empty (tab hides)');
eq(C.poolForMode(grown, 'category', 'brand-new', [], 'all').length, 1, 'new category pool');
eq(C.poolForMode(grown, 'full', null, [], 'basics').length, 0, 'level filter excludes');
eq(C.poolForMode(grown, 'missed', null, ['x1', 'gone-forever'], 'basics').length, 1,
   'Retry Missed ignores level filter and unknown ids');

/* ---- economy ---- */
function run(pattern) {
  const s = C.defaultSave();
  let score = 0;
  pattern.forEach((right, i) => { if (right) score++; C.applyAnswer(s, !!right, 'q' + i, '2026-12-11'); });
  C.finishRoundRewards(s, score, pattern.length);
  return s;
}
eq(run([1,1,0,1,1,0,1,1,0,1]).coins, 49, 'Quick 10 at 7 of 10, no milestones, pays 49 coins');
eq(run(Array(10).fill(1)).coins, 89, 'perfect Quick 10 pays 89 coins');
const paid = C.SHOP_ITEMS.filter(i => i.price > 0).map(i => i.price);
ok(Math.min(...paid) <= 25, 'cheapest cosmetic affordable after one normal session');
ok(C.SHOP_ITEMS.length >= 70, 'at least 70 cosmetics: ' + C.SHOP_ITEMS.length);
eq(C.POWER_UPS.length, 8, 'eight power-ups');
ok(Math.min(...C.POWER_UPS.map(u => u.price)) <= 12, 'cheapest power-up 12 coins');
{
  const s = C.defaultSave(); s.lifetimeXP = 500; s.spendableXP = 500;
  const before = C.levelInfo(s.lifetimeXP).level;
  C.exchangeXP(s, 'all'); s.coins = 0;
  eq(C.levelInfo(s.lifetimeXP).level, before, 'spending never lowers level');
  eq(s.lifetimeXP, 500, 'lifetime XP untouched by exchange');
}

/* ---- power-ups ---- */
{
  const s = C.defaultSave(); s.coins = 7;
  ok(C.activatePowerUp(s, 'challenge').ok, 'challenge arms');
  const r = C.applyAnswer(s, false, 'q', '2026-12-11');
  eq(r.xp + r.coins, 0, 'failed challenge pays nothing for that question');
  eq(s.coins, 7, 'challenge never takes coins already owned');
  const s2 = C.defaultSave();
  const elim = C.useElimination(s2, 'fifty-fifty', 4, 2, [], () => 0.5);
  ok(elim.ok && elim.removed.length === 2 && !elim.removed.includes(2), '50/50 removes two wrong, never correct');
  ok(C.activatePowerUp(s2, 'double-xp').ok && !C.activatePowerUp(s2, 'xp-boost').ok,
     'one XP multiplier at a time');
  const s3 = C.defaultSave(); s3.streak = 4;
  C.activatePowerUp(s3, 'streak-shield');
  ok(C.applyAnswer(s3, false, 'q', '2026-12-11').shieldUsed && s3.streak === 4, 'streak shield holds streak');
}

/* ---- save migration, unknown ids, backup ---- */
{
  const s = C.sanitizeSave({ lifetimeXP: 120, missed: ['gone', 'gone', 42], ownedItems: ['nope'],
    equipped: { top: 'nope' }, cardMarks: { 'fc-x': 'known', 'fc-y': 'banana', 'fc-z': 'learning' },
    cardRewarded: ['fc-x', 'fc-x'], perQuestion: { gone: { right: 2, wrong: 1 } } });
  eq(s.equipped.top, C.DEFAULT_EQUIPPED.top, 'unknown equipped item falls back');
  eq(s.cardMarks['fc-x'], 'known', 'card marking kept for unknown card id');
  ok(!('fc-y' in s.cardMarks), 'invalid marking dropped');
  eq(s.cardRewarded.length, 1, 'rewarded list deduped');
  eq(C.cardStats([], s.cardMarks).known, 0, 'removed cards never crash or count in stats');
  const back = C.decodeBackup(C.encodeBackup(s));
  eq(back.cardMarks['fc-z'], 'learning', 'flashcard markings survive backup round trip');
  eq(back.lifetimeXP, 120, 'backup keeps XP');
  eq(C.decodeBackup('not a code'), null, 'bad backup rejected');
  ok(C.sanitizeSave(null).cardMarks && C.sanitizeSave('junk').coins === 0, 'junk save sanitizes');
}

/* ---- flashcards ---- */
const cards = [
  { id: 'a', category: 'vitals', level: 'basics', front: 'F', back: 'B', tag: '' },
  { id: 'b', category: 'labs', level: 'advanced', front: 'F', back: 'B', tag: '' },
  { id: 'c', category: 'vitals', level: 'advanced', front: 'F', back: 'B', tag: '' }];
{
  const s = C.defaultSave();
  eq(C.markCard(s, 'a', 'known', '2026-12-11').xp, 2, 'first known pays 2 XP');
  eq(s.coins, 0, 'flashcards never pay coins');
  s.cardMarks = {}; /* a markings reset */
  eq(C.markCard(s, 'a', 'known', '2026-12-11').xp, 0, 'no refarm after reset');
  C.markCard(s, 'b', 'learning', '2026-12-11');
  eq(C.filterFlashcards(cards, s.cardMarks, { category: 'vitals' }).length, 2, 'category filter');
  eq(C.filterFlashcards(cards, s.cardMarks, { level: 'advanced' }).length, 2, 'level filter');
  eq(C.filterFlashcards(cards, s.cardMarks, { onlyLearning: true }).map(c => c.id).join(), 'b', 'still-learning only');
  const st = C.cardStats(cards, s.cardMarks);
  ok(st.known === 1 && st.learning === 1 && st.unmarked === 1, 'known / learning / unmarked');
  ok(!C.markCard(s, 'a', 'banana').ok, 'invalid mark refused');
}

/* ---- tappable definitions without leaks ---- */
const glossary = [
  { id: 'g-oliguria', term: 'oliguria', aliases: ['oliguric'], def: 'Abnormally low urine output in an adult.' },
  { id: 'g-potassium', term: 'potassium', aliases: [], def: 'An electrolyte kept around 3.5 to 5.0 in blood.' },
  { id: 'g-tachy', term: 'tachycardia', aliases: [], def: 'A resting heart rate over 100 beats per minute.' },
  { id: 'g-brady', term: 'bradycardia', aliases: [], def: 'A resting heart rate under 60 beats per minute.' },
  { id: 'g-kidney', term: 'nephron', aliases: [], def: 'The tiny filtering unit inside a kidney.' }];
const idx = C.buildTermIndex(glossary), m = C.termMatcher(idx);
{
  /* Definition question: tested term must not link before answering */
  const q = { q: 'What does oliguria mean?', choices: ['No urine', 'Abnormally low urine output', 'Blood', 'Pain'], answer: 1 };
  const g = C.questionLeakGuard(q, idx, m);
  ok(!C.linkTerms(q.q, idx, m, g.suppressedStemIds).includes('data-action="term"'),
     'tested term NOT tappable in stem pre-answer');
  ok(C.linkTerms(q.q, idx, m).includes('data-action="term"'), 'same term tappable post-answer');
  /* Alias cannot sneak the same definition in */
  ok(!C.linkTerms('The patient is oliguric today', idx, m, g.suppressedStemIds).includes('data-action'),
     'alias of suppressed entry also suppressed');

  /* Choices holding terms: symmetric, no choice links pre-answer */
  const q2 = { q: 'A resting pulse of 130 is:', choices: ['Tachycardia', 'Bradycardia', 'Normal', 'Fever'], answer: 0 };
  eq(C.questionLeakGuard(q2, idx, m).linkChoices, false, 'no choice linked when any choice holds a term (no asymmetric clue)');
  ok(C.linkTerms('Tachycardia', idx, m).includes('data-action="term"'), 'choice terms link post-answer');

  /* Definition would hand over the number */
  const q3 = { q: 'Which serum potassium value is normal?', choices: ['2.1', '4.2 within 3.5 to 5.0', '6.8', '8.0'], answer: 1 };
  const g3 = C.questionLeakGuard(q3, idx, m);
  ok(!C.linkTerms(q3.q, idx, m, g3.suppressedStemIds).includes('data-action'),
     'stem term suppressed when its definition shares the answer numbers');

  /* Harmless stem term stays tappable */
  const q4 = { q: 'How many nephron units filter in each kidney, roughly?', choices: ['About a million', 'Ten', 'Five hundred', 'A billion'], answer: 0 };
  const g4 = C.questionLeakGuard(q4, idx, m);
  ok(C.linkTerms(q4.q, idx, m, g4.suppressedStemIds).includes('data-action="term"'),
     'harmless stem term stays tappable pre-answer');
  eq(g4.linkChoices, true, 'choices link when no choice holds a glossary term');

  /* Flashcard front is the term itself */
  const card = { front: 'Oliguria', back: 'Abnormally low urine output.' };
  ok(!C.linkTerms(card.front, idx, m, C.flashcardFrontGuard(card, idx, m)).includes('data-action'),
     'flashcard own term not tappable on front');
  ok(C.linkTerms('Oliguria means low output', idx, m).includes('data-action'), 'flashcard back links fully');

  /* Reference: bold plus definitions, and escaping */
  const html = C.richText('**Potassium:** 3.5 to 5.0 <script>', idx, m);
  ok(html.includes('<strong>') && html.includes('data-action="term"') && !html.includes('<script>'),
     'reference bold, tappable, escaped');
}

/* ---- character ---- */
{
  const svg = C.characterSVG(C.DEFAULT_EQUIPPED, { uid: 'test' });
  ok(svg.startsWith('<svg') && svg.includes('viewBox="0 0 320 480"'), 'tall nurse SVG renders');
  ok(C.SHOP_ITEMS.every(i => {
    const e = Object.assign({}, C.DEFAULT_EQUIPPED); e[i.slot] = i.id;
    return C.characterSVG(e, { uid: 't' }).length > 500;
  }), 'every shop item draws without crashing');
}

/* ---- character customization: free traits, exact default ---- */
{
  const sha = t => crypto.createHash('sha256').update(t).digest('hex');
  /* Hashes retaken Dec 11, 2026 after the deliberate realistic redraw
     (true head proportion, shaded skin and fabric, real face and
     trainers), and again the same day when the hero backgrounds became
     real rooms (headwall, monitor, IV pole, bed; no moon, sparkles or
     floating crosses), effects became light, and arms, hands, coat
     and badge were redrawn; before that they were the launch nurse. Identity
     geometry still emits no body transform, so the default nurse and
     every shop item on that nurse must stay byte-exact to the redraw,
     and old saves must still land on exactly this nurse. */
  eq(sha(C.characterSVG(C.DEFAULT_EQUIPPED, { uid: 'test' })),
     'c60c5971f3c3b265b118a2509df8ec39168aabfc6b3657acc02b1edbf99fec43',
     'default nurse byte-exact to the realistic redraw');
  eq(sha(C.SHOP_ITEMS.map(i => {
       const e = Object.assign({}, C.DEFAULT_EQUIPPED); e[i.slot] = i.id;
       return C.characterSVG(e, { uid: 't' });
     }).join('')),
     '3c56a26eb344131a2400142cb16f72ed44d43d734b393439a65d3f65d80abbb1',
     'all 76 shop items on the default nurse byte-exact');
  eq(sha(C.characterSVG(C.DEFAULT_EQUIPPED, { uid: 'test', appearance: C.DEFAULT_APPEARANCE })),
     'c60c5971f3c3b265b118a2509df8ec39168aabfc6b3657acc02b1edbf99fec43',
     'explicit default appearance is the same nurse');

  const O = C.APPEARANCE_OPTIONS, SL = C.APPEARANCE_SLIDERS;
  eq(O.skin.length, 8, 'eight skin shades');
  ok(O.skin.every(t => t.skin && t.shade && t.lip), 'every shade has its own shading and lip colour');
  eq(O.hairStyle.map(o => o.id).join(), 'short,curly,long,braids,bald,hijab', 'hair styles');
  ok(O.hairColor.length >= 8 && O.covering.length >= 6, 'hair and hijab colours');
  eq(O.body.map(o => o.id).join(), 'masculine,neutral,feminine', 'bodies');
  eq(O.facialHair.map(o => o.id).join(),
     'none,stubble,mustache,goatee,short-beard,full-beard', 'six facial hair choices');
  eq(Object.keys(SL).join(), 'bodyShape,build,height', 'shape, build and height sliders');
  ok(Object.values(SL).every(c => c.min === 0 && c.max === 100 && c.step === 5 &&
       c.label && c.low && c.high && c.help),
     'every slider 0 to 100 in steps of 5, with ends and help written out');
  ok(!('build' in O) && !('height' in O), 'the old build and height pills are gone');
  ok(!Object.keys(O).some(k => /race|ethnic|gender/i.test(k)) &&
     !Object.values(O).flat().some(o => /race|ethnic/i.test(o.label)),
     'traits only, no race or gender button');
  ok(C.appearanceSliderLabel('build', 100).includes('100') &&
     C.appearanceSliderLabel('height', 0).includes('Much shorter') &&
     C.appearanceSliderLabel('bodyShape', 60).includes('Clear'),
     'slider values carry a word and the number');

  /* Slider ranges, wider than the pills they replaced (build .92 to
     1.12, height .88 to 1), and every step moves the nurse. */
  const geo = a => C.appearanceGeometry(a);
  eq(geo({ build: 0 }).buildFactor, .88, 'build 0 is .88');
  eq(geo({ build: 40 }).buildFactor, 1, 'build 40 is the launch build');
  ok(Math.abs(geo({ build: 100 }).buildFactor - 1.24) < 1e-9, 'build 100 is 1.24, real size');
  eq(geo({ height: 0 }).height, .82, 'height 0 is .82');
  eq(geo({ height: 90 }).height, 1, 'height 90 is the launch height');
  ok(Math.abs(geo({ height: 100 }).height - 1.02) < 1e-9, 'height 100 is 1.02');
  const stops = Array.from({ length: 21 }, (v, i) => i * 5);
  ok(stops.every((v, i) => !i || geo({ build: v }).torso > geo({ build: v - 5 }).torso),
     'every build step is visibly wider than the last');
  ok(stops.every((v, i) => !i || geo({ height: v }).height > geo({ height: v - 5 }).height),
     'every height step is taller than the last');
  ok(new Set(stops.map(v => C.characterSVG(C.DEFAULT_EQUIPPED,
       { uid: 's', appearance: { build: v } }))).size === 21 &&
     new Set(stops.map(v => C.characterSVG(C.DEFAULT_EQUIPPED,
       { uid: 's', appearance: { height: v } }))).size === 21,
     'all 21 build and height stops draw a different nurse');

  /* The bodies are clearly different at the default shape 60, in the
     same modest scrubs: shoulders, chest, waist, hips, neck, jaw. */
  const M = geo({}).measures, N = geo({ body: 'neutral' }).measures,
        F = geo({ body: 'feminine' }).measures;
  ok(M.shoulder - F.shoulder > 9 && M.waist - F.waist > 16 && F.hip - M.hip > 5,
     'feminine: much narrower shoulders and waist, wider hips (' +
     [F.shoulder, F.waist, F.hip].map(v => Math.round(v)).join('/') + ' against ' +
     [M.shoulder, M.waist, M.hip].map(v => Math.round(v)).join('/') + ')');
  ok(F.chest - F.waist > 10, 'feminine chest curve is clear under loose scrubs');
  ok(F.neck < N.neck && N.neck < M.neck && F.jaw < N.jaw && N.jaw < M.jaw,
     'neck and jaw follow the body');
  ok(F.waist < N.waist && N.waist < M.waist && F.shoulder < N.shoulder &&
     N.shoulder < M.shoulder, 'neutral sits between, not on top of either');
  ok(stops.every((v, i) => !i ||
       geo({ body: 'feminine', bodyShape: v }).measures.waist <=
       geo({ body: 'feminine', bodyShape: v - 5 }).measures.waist + 1e-9) &&
     geo({ body: 'feminine', bodyShape: 100 }).measures.hip >
     geo({ body: 'feminine', bodyShape: 0 }).measures.hip + 8,
     'feminine shape slider: waist in, hips out, all the way');
  ok(geo({ bodyShape: 100 }).measures.shoulder > M.shoulder + 7 &&
     geo({ bodyShape: 100 }).measures.jaw > M.jaw &&
     geo({ bodyShape: 0 }).measures.shoulder < M.shoulder,
     'masculine shape slider: shoulders and jaw grow past the launch nurse');
  ok(geo({ body: 'feminine', bodyShape: 100 }).measures.waist > 36,
     'even the most pronounced waist keeps a loose scrubs drape, no caricature');

  /* Old save and old backup code: no appearance field at all */
  const old = C.sanitizeSave({ lifetimeXP: 340, coins: 57, missed: ['vitals-01'],
    cardMarks: { 'fc-x': 'known' } });
  eq(JSON.stringify(old.appearance), JSON.stringify(C.DEFAULT_APPEARANCE),
     'save from before customization loads as the exact original nurse');
  ok(old.lifetimeXP === 340 && old.coins === 57 && old.cardMarks['fc-x'] === 'known',
     'old save progress untouched');
  const codeOf = save => Buffer.from(JSON.stringify(
    { marker: 'healthcare-core-quiz-backup-v1', save }), 'utf8').toString('base64')
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const restored = C.decodeBackup(codeOf({ version: 1, lifetimeXP: 340, coins: 57,
    missed: ['vitals-01'], cardMarks: { 'fc-x': 'learning' }, ownedItems: ['top-mint'],
    equipped: { top: 'top-mint' } }));
  ok(restored && restored.lifetimeXP === 340 && restored.equipped.top === 'top-mint' &&
     restored.cardMarks['fc-x'] === 'learning', 'old backup code restores progress and outfit');
  eq(JSON.stringify(restored.appearance), JSON.stringify(C.DEFAULT_APPEARANCE),
     'old backup code restores the exact original nurse');

  /* The first customization version's pills, in saves and backup codes */
  [['slimmer', 15], ['average', 40], ['fuller', 70]].forEach(([pill, v]) =>
    eq(C.sanitizeAppearance({ build: pill }).build, v, 'old build pill ' + pill + ' is ' + v));
  [['shorter', 30], ['average', 60], ['taller', 90]].forEach(([pill, v]) =>
    eq(C.sanitizeAppearance({ height: pill }).height, v, 'old height pill ' + pill + ' is ' + v));
  eq(C.sanitizeAppearance({ facialHair: 'on' }).facialHair, 'short-beard',
     'facial hair on was the launch short beard');
  eq(C.sanitizeAppearance({ facialHair: 'off' }).facialHair, 'none', 'facial hair off is none');
  eq(sha(C.characterSVG(C.DEFAULT_EQUIPPED, { uid: 'test', appearance:
       { body: 'masculine', build: 'average', height: 'taller', facialHair: 'on' } })),
     'c60c5971f3c3b265b118a2509df8ec39168aabfc6b3657acc02b1edbf99fec43',
     'a default pill save is still byte-exact, not just close');
  const pillBackup = C.decodeBackup(codeOf({ version: 1, lifetimeXP: 99, coins: 12,
    appearance: { skin: 'tone-2', hairStyle: 'braids', hairColor: 'auburn',
                  covering: 'mint', body: 'feminine', build: 'fuller',
                  height: 'shorter', facialHair: 'off' } }));
  ok(pillBackup && pillBackup.lifetimeXP === 99 && pillBackup.appearance.build === 70 &&
     pillBackup.appearance.height === 30 && pillBackup.appearance.bodyShape === 60 &&
     pillBackup.appearance.facialHair === 'none' && pillBackup.appearance.hairStyle === 'braids',
     'pill backup code maps to sliders at the clear shape, progress kept');

  /* New choices: free, clamped, saved, in backup codes */
  const s = C.defaultSave(); s.coins = 33; s.spendableXP = 90;
  const ownedBefore = s.ownedItems.join();
  Object.keys(O).forEach(k => O[k].forEach(o =>
    ok(C.setAppearance(s, k, o.id).ok, 'free choice sets: ' + k + ' ' + o.id)));
  Object.keys(SL).forEach(k => ok(stops.every(v => C.setAppearance(s, k, v).ok &&
    s.appearance[k] === v), 'every ' + k + ' slider stop sets, free'));
  ok(s.coins === 33 && s.spendableXP === 90 && s.ownedItems.join() === ownedBefore,
     'every appearance choice is free (coins, points, items untouched)');
  ok(!C.setAppearance(s, 'skin', 'banana').ok && !C.setAppearance(s, 'nope', 'x').ok &&
     !C.setAppearance(s, 'build', 'banana').ok, 'unknown appearance refused');
  const picked = { skin: 'tone-2', hairStyle: 'hijab', hairColor: 'auburn', covering: 'mint',
                   body: 'feminine', bodyShape: 100, build: 100, height: 0,
                   facialHair: 'full-beard' };
  s.appearance = Object.assign({}, picked);
  eq(JSON.stringify(C.decodeBackup(C.encodeBackup(s)).appearance), JSON.stringify(picked),
     'slider extremes survive a backup round trip');
  const clamped = C.sanitizeAppearance({ build: 999, height: -20, bodyShape: 42 });
  ok(clamped.build === 100 && clamped.height === 0 && clamped.bodyShape === 40,
     'slider values clamp and round to a stop');
  const partial = C.sanitizeAppearance({ skin: 'tone-1', body: 'banana', build: 'banana',
                                         height: '80' });
  ok(partial.skin === 'tone-1' && partial.body === 'masculine' && partial.build === 40 &&
     partial.height === 80, 'a bad appearance field falls back on its own');

  /* Facial hair: six different drawings, hair colour, covered not erased */
  const beard = 'M132 96q6 14 28 16';
  const face = a => C.characterSVG(C.DEFAULT_EQUIPPED, { uid: 'h', appearance: a });
  eq(new Set(O.facialHair.map(o => face({ facialHair: o.id, hairStyle: 'bald' }))).size, 6,
     'all six facial hair choices draw differently');
  ok(O.facialHair.filter(o => o.id !== 'none').every(o =>
       face({ facialHair: o.id, hairStyle: 'bald', hairColor: 'rose' }).includes('#c45a80')),
     'facial hair follows the hair colour (bald, so only the beard can be rose)');
  ok(face({ facialHair: 'short-beard' }).includes(beard), 'short beard is the launch beard');
  eq(face({ hairStyle: 'hijab', facialHair: 'full-beard' }),
     face({ hairStyle: 'hijab', facialHair: 'none' }),
     'under a hijab facial hair is covered, drawing identical to none');
  eq(C.sanitizeAppearance(picked).facialHair, 'full-beard',
     'covered facial hair choice is kept');
  ok(face(picked).includes('fill-rule="evenodd"'), 'hijab still drawn at the extremes');
  ok(O.skin.every(t => face({ skin: t.id }).includes(t.skin)), 'every skin shade drawn');
  ok(O.hairColor.every(t => face({ hairColor: t.id, hairStyle: 'long' }).includes(t.c)),
     'every hair colour drawn');

  /* Live sliders in the page, not a render that would break a drag */
  const appSrc = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  ok(appSrc.includes('type="range"') && appSrc.includes('data-appearance-slider') &&
     appSrc.includes("addEventListener('input'") &&
     appSrc.includes('id="appearance-preview"') && appSrc.includes('<output'),
     'range sliders, value output, sticky live preview, input handler');
  ok(appSrc.includes('appearancePreviewBox(item.slot, save.appearance)'),
     'shop previews are refitted to the nurse');

  /* Bodies x shapes x builds x heights, sample outfits, and every shop
     item on extreme nurses: valid art, no NaN, shape rules. */
  let combos = 0, bad = [];
  const check = (svg, a, label) => {
    combos++;
    if (!svg.startsWith('<svg') || /NaN|undefined|Infinity/.test(svg) || svg.length < 500) bad.push(label);
    if (a.height !== 90 && !svg.includes('translate(160 456)')) bad.push(label + ' height');
    if (!(a.body === 'masculine' && a.bodyShape === 60) &&
        svg.includes('M104 118q56-18 112 0l10 132')) bad.push(label + ' launch rectangle leaked');
    if (a.hairStyle === 'hijab' && svg.includes(beard)) bad.push(label + ' beard through hijab');
  };
  O.body.forEach(b => [0, 60, 100].forEach(shape => [0, 40, 100].forEach(build =>
    [0, 90, 100].forEach(height => {
      const a = { body: b.id, bodyShape: shape, build, height,
                  hairStyle: O.hairStyle[combos % 6].id,
                  facialHair: O.facialHair[combos % 6].id };
      check(C.characterSVG(C.DEFAULT_EQUIPPED, { uid: 'c', appearance: a }),
            C.sanitizeAppearance(a), [b.id, shape, build, height].join('/'));
    }))));
  eq(combos, 81, 'every body x shape x build x height extreme rendered');
  const outfits = [
    { coat: 'coat-senior', accessory: 'kit-mint', head: 'head-heartbeat', bag: 'bag-pack' },
    { coat: 'coat-jacket', accessory: 'kit-clipboard', bag: 'bag-tote', top: 'top-mint',
      bottom: 'bottom-mint', shoes: 'shoes-mint' },
    { coat: 'coat-vest', accessory: 'kit-mentor', top: 'top-chart', bottom: 'bottom-chart',
      bag: 'bag-chart', head: 'head-chart' },
    { top: 'top-charge', bottom: 'bottom-charge', head: 'head-charge',
      shoes: 'shoes-charge', accessory: 'kit-premium' },
    { top: 'top-dawn', bottom: 'bottom-rose', head: 'head-band', bag: 'bag-satchel',
      accessory: 'kit-pens' },
    { top: 'top-monitor', bottom: 'bottom-piped', shoes: 'shoes-heartbeat',
      accessory: 'kit-rose', coat: 'coat-white' }];
  const extremes = [
    { bodyShape: 100, build: 100, height: 100 },
    { bodyShape: 100, build: 0, height: 0, hairStyle: 'braids' },
    { bodyShape: 0, build: 100, height: 0, hairStyle: 'hijab' }];
  outfits.forEach((outfit, i) => O.body.forEach(b => extremes.forEach((x, j) => {
    const a = Object.assign({ body: b.id, skin: O.skin[(i + j) % 8].id }, x);
    check(C.characterSVG(Object.assign({}, C.DEFAULT_EQUIPPED, outfit),
                         { uid: 'c', appearance: a }),
          C.sanitizeAppearance(a), 'outfit ' + i + ' ' + b.id + ' extreme ' + j);
  })));
  C.SHOP_ITEMS.forEach(item => O.body.forEach((b, j) => {
    const e = Object.assign({}, C.DEFAULT_EQUIPPED); e[item.slot] = item.id;
    const a = Object.assign({ body: b.id }, extremes[j]);
    check(C.characterSVG(e, { uid: 'c', appearance: a }), C.sanitizeAppearance(a),
          item.id + ' on extreme ' + b.id);
    const box = C.appearancePreviewBox(item.slot, a);
    if (box && box.split(' ').some(v => !isFinite(Number(v)))) bad.push(item.id + ' preview box');
  }));
  eq(bad.length, 0, 'all ' + combos + ' combinations valid art' +
     (bad.length ? ' (bad: ' + bad.slice(0, 4).join(', ') + ')' : ''));

  /* Fitting bounds from the same geometry the drawing uses, at every
     extreme and through the height scale: nothing clips the 320 by
     480 frame, the badge stays on the chest, feet stay at y 456. */
  O.body.forEach(b => [0, 60, 100].forEach(shape => [0, 40, 100].forEach(build =>
    [0, 90, 100].forEach(height => {
      const g = geo({ body: b.id, bodyShape: shape, build, height });
      const label = [b.id, shape, build, height].join('/');
      const X = x => 160 + (x - 160) * g.height;
      const edges = [160 - g.measures.arms, 160 + g.measures.arms,
                     160 - g.measures.hip, 160 + g.measures.hip,
                     308 + g.shift.tote, 268 + g.shift.pack,
                     35 + g.shift.clipboard, 230 + 36 * (g.legs - 1),
                     90 - 36 * (g.legs - 1), 219 + g.shift.chestpiece];
      ok(edges.every(x => X(x) >= 0 && X(x) <= 320) && 456 - (456 - 10) * g.height >= 0,
         label + ': arms, hips, tote, pack, clipboard, shoes and cap in frame');
      ok(222 + g.shift.badgeRight <= 160 + g.measures.chest + 6 &&
         102 + g.shift.badgeLeft >= 160 - g.measures.chest - 8,
         label + ': badge stays on the chest, both sides');
    }))));
  const shortCap = C.appearancePreviewBox('head', { height: 0 }).split(' ').map(Number);
  ok(shortCap[1] < 456 - 446 * .82 && shortCap[1] + shortCap[3] > 150,
     'a short nurse cap preview follows her head down, not empty ward');
  const largeBag = C.appearancePreviewBox('bag',
    { build: 100, height: 100, bodyShape: 100 }).split(' ').map(Number);
  eq(largeBag[0] + largeBag[2], 320, 'a large nurse bag preview widens to the whole frame');
  ok(['head','top','coat','accessory','bottom','shoes','bag'].every(slot =>
       extremes.every(x => { const v = C.appearancePreviewBox(slot, x).split(' ').map(Number);
         return v[0] >= 0 && v[1] >= 0 && v[0] + v[2] <= 320.1 && v[1] + v[3] <= 480.1; })),
     'every preview crop stays inside the drawing');
  const swSrc = fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8');
  ok(swSrc.includes('healthcare-core-quiz-v6'), 'service worker cache bumped for realistic pictures');
}

/* ---- diagrams: blank before answering, labelled after ---- */
{
  const visualsPath = path.join(__dirname, 'visuals.js');
  ok(fs.existsSync(visualsPath), 'visuals.js present (diagrams are required, not optional)');
  if (fs.existsSync(visualsPath)) {
    eval(fs.readFileSync(visualsPath, 'utf8'));
    eval(fs.readFileSync(path.join(__dirname, 'visual-map.js'), 'utf8'));
    const diagrams = (global.window.QUIZ_VISUALS || {}).diagrams || {};
    const map = global.window.QUIZ_VISUAL_MAP || { questions: {}, flashcards: {} };
    const EXPECTED = ['vitals','bp','bmi','systems','heartflow','alveoli','organs','kidney',
      'phscale','electrolytes','labs','fluids','infection','conversions','shock','acidbase',
      'wordparts','positions','redflags'];
    eq(Object.keys(diagrams).sort().join(), EXPECTED.slice().sort().join(),
       'exactly the 19 promised diagrams');
    EXPECTED.forEach(id => {
      const d = diagrams[id] || {};
      const blank = typeof d.svg === 'function' ? d.svg(false) : '';
      const labelled = typeof d.svg === 'function' ? d.svg(true) : '';
      ok(d.title && d.alt && d.blankAlt && d.caption, id + ': title, alt, blankAlt, caption');
      ok(!/<text[\s>]/.test(blank), id + ': blank version has zero text (no label leak)');
      ok(/<text[\s>]/.test(labelled), id + ': labelled version has text');
      ok(/viewBox=["']0 0 520 360["']/.test(blank) && /viewBox=["']0 0 520 360["']/.test(labelled),
         id + ': both versions 520 by 360');
    });
    [['questions', data.questions, 145], ['flashcards', data.flashcards, 148]].forEach(([kind, items, floor]) => {
      const ids = new Set(items.map(x => x.id));
      const mapped = Object.keys(map[kind]);
      ok(mapped.every(id => ids.has(id)), kind + ': every mapped id exists in data.js');
      ok(mapped.every(id => diagrams[map[kind][id].pre] && diagrams[map[kind][id].post]),
         kind + ': every mapped diagram id is valid');
      ok(mapped.length >= floor, kind + ' coverage at least ' + floor + ' (got ' + mapped.length +
         ' of ' + items.length + ')');
    });
    ok(EXPECTED.every(id => [...Object.values(map.questions), ...Object.values(map.flashcards)]
         .some(a => a.post === id)), 'every diagram is used somewhere');
    /* Reveal rule: only a truly revealed answer gets the labelled post
       diagram. In the quiz that flag is quiz.answered, which Second
       Chance returns before setting, so a caught first attempt stays
       blank; on cards it is the flip. */
    const pre = C.visualFor(map.questions, 'terminology-03', false);
    const post = C.visualFor(map.questions, 'terminology-03', true);
    ok(pre.diagram === 'wordparts' && pre.labeled === false,
       'nephr-itis before answering: generic blank word parts, no kidney shape leak');
    ok(post.diagram === 'kidney' && post.labeled === true, 'nephr-itis after answering: labelled kidney');
    eq(C.visualFor(map.questions, 'vitals-13', true), null, 'subjective pain stays text only');
    eq(C.visualFor(null, 'vitals-01', true), null, 'missing map renders nothing, never crashes');
    const appSrc = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
    ok(appSrc.includes('assignedVisual(VISUAL_MAP.questions, item.id, quiz.answered)'),
       'quiz diagram keyed to quiz.answered only (Second Chance stays blank)');
    ok(appSrc.indexOf('save.activeEffects.secondChance = false') <
       appSrc.indexOf('quiz.answered = true'),
       'Second Chance settles before any answer is recorded');
    const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
    ok(html.indexOf('data.js') < html.indexOf('visuals.js') &&
       html.indexOf('visuals.js') < html.indexOf('visual-map.js') &&
       html.indexOf('visual-map.js') < html.indexOf('app.js'),
       'script order data, visuals, visual-map, app');
    const sw = fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8');
    ok(sw.includes("'visuals.js'") && sw.includes("'visual-map.js'") &&
       !sw.includes('healthcare-core-quiz-v1'), 'service worker precaches diagrams, cache bumped');
    /* Study Guide title everywhere title-like; save key and ids fixed */
    const manifest = fs.readFileSync(path.join(__dirname, 'manifest.webmanifest'), 'utf8');
    ok(html.includes('<title>Healthcare Core Facts Study Guide</title>') &&
       manifest.includes('"name": "Healthcare Core Facts Study Guide"') &&
       appSrc.includes('<h1>Healthcare Core Facts Study Guide</h1>') &&
       !html.includes('Healthcare Core Facts Quiz') && html.includes('<span>Practice</span>'),
       'exact Study Guide title, Practice tab');
    eq(C.SAVE_KEY, 'healthcare-core-quiz-save-v1', 'save key unchanged by the rename');
    /* Realistic redraw guards: anatomical paint, no valentine heart,
       blank heart walls uniform and colourless, no dial needle blank */
    const visSrc = fs.readFileSync(visualsPath, 'utf8');
    ok(visSrc.includes('hcHeart') && visSrc.includes('aneroid') && visSrc.includes('oximeter') &&
       !visSrc.includes('M0 30 C-36 8'), 'clinical illustration, no valentine heart');
    ok(!diagrams.heartflow.svg(false).includes('#8e2f36') &&
       diagrams.heartflow.svg(true).includes('#8e2f36'),
       'blank heart has no oxygen colour or thick-wall giveaway');
    ok(!diagrams.bp.svg(false).includes('#b02a32') && diagrams.bp.svg(true).includes('#b02a32'),
       'blank dial has no needle');
  }
}

console.log(passed + ' passed, ' + failed + ' failed · ' + C.SHOP_ITEMS.length +
  ' cosmetics · ' + C.POWER_UPS.length + ' power-ups · ' + data.questions.length +
  ' questions · ' + data.flashcards.length + ' flashcards');
process.exit(failed ? 1 : 0);
