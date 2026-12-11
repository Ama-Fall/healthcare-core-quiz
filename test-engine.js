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
  /* Hashes taken from the site as it launched, before customization
     existed. Identity geometry emits no transform, so the default
     nurse and every shop item on that nurse must stay byte-exact. */
  eq(sha(C.characterSVG(C.DEFAULT_EQUIPPED, { uid: 'test' })),
     '9fc9718c85fe65bbdd4df0001c8b90a5b4dc760e5f20939e8c846980714e48cd',
     'default nurse byte-exact to the launch nurse');
  eq(sha(C.SHOP_ITEMS.map(i => {
       const e = Object.assign({}, C.DEFAULT_EQUIPPED); e[i.slot] = i.id;
       return C.characterSVG(e, { uid: 't' });
     }).join('')),
     'c7ca05c6fd0041c49ec24e48f6df717d6d71cc0b119762a591bf2b987d778a98',
     'all 76 shop items on the default nurse byte-exact');
  eq(sha(C.characterSVG(C.DEFAULT_EQUIPPED, { uid: 'test', appearance: C.DEFAULT_APPEARANCE })),
     '9fc9718c85fe65bbdd4df0001c8b90a5b4dc760e5f20939e8c846980714e48cd',
     'explicit default appearance is the same nurse');

  const O = C.APPEARANCE_OPTIONS;
  eq(O.skin.length, 8, 'eight skin shades');
  ok(O.skin.every(t => t.skin && t.shade && t.lip), 'every shade has its own shading and lip colour');
  eq(O.hairStyle.map(o => o.id).join(), 'short,curly,long,braids,bald,hijab', 'hair styles');
  ok(O.hairColor.length >= 8 && O.covering.length >= 6, 'hair and hijab colours');
  eq(O.body.map(o => o.id).join(), 'masculine,neutral,feminine', 'bodies');
  eq(O.build.length + O.height.length + O.facialHair.length, 8, 'build, height, facial hair');
  ok(!Object.keys(O).some(k => /race|ethnic|gender/i.test(k)) &&
     !Object.values(O).flat().some(o => /race|ethnic/i.test(o.label)),
     'traits only, no race or gender button');

  /* Old save and old backup code: no appearance field at all */
  const old = C.sanitizeSave({ lifetimeXP: 340, coins: 57, missed: ['vitals-01'],
    cardMarks: { 'fc-x': 'known' } });
  eq(JSON.stringify(old.appearance), JSON.stringify(C.DEFAULT_APPEARANCE),
     'save from before customization loads as the exact original nurse');
  ok(old.lifetimeXP === 340 && old.coins === 57 && old.cardMarks['fc-x'] === 'known',
     'old save progress untouched');
  const oldCode = Buffer.from(JSON.stringify({ marker: 'healthcare-core-quiz-backup-v1',
    save: { version: 1, lifetimeXP: 340, coins: 57, missed: ['vitals-01'],
            cardMarks: { 'fc-x': 'learning' }, ownedItems: ['top-mint'],
            equipped: { top: 'top-mint' } } }), 'utf8').toString('base64')
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const restored = C.decodeBackup(oldCode);
  ok(restored && restored.lifetimeXP === 340 && restored.equipped.top === 'top-mint' &&
     restored.cardMarks['fc-x'] === 'learning', 'old backup code restores progress and outfit');
  eq(JSON.stringify(restored.appearance), JSON.stringify(C.DEFAULT_APPEARANCE),
     'old backup code restores the exact original nurse');

  /* New choices: free, saved, in backup codes, bad fields fall back alone */
  const s = C.defaultSave(); s.coins = 33; s.spendableXP = 90;
  const ownedBefore = s.ownedItems.join();
  Object.keys(O).forEach(k => O[k].forEach(o =>
    ok(C.setAppearance(s, k, o.id).ok, 'free choice sets: ' + k + ' ' + o.id)));
  ok(s.coins === 33 && s.spendableXP === 90 && s.ownedItems.join() === ownedBefore,
     'every appearance choice is free (coins, points, items untouched)');
  ok(!C.setAppearance(s, 'skin', 'banana').ok && !C.setAppearance(s, 'nope', 'x').ok,
     'unknown appearance refused');
  const picked = { skin: 'tone-2', hairStyle: 'hijab', hairColor: 'auburn', covering: 'mint',
                   body: 'feminine', build: 'fuller', height: 'shorter', facialHair: 'on' };
  s.appearance = Object.assign({}, picked);
  eq(JSON.stringify(C.decodeBackup(C.encodeBackup(s)).appearance), JSON.stringify(picked),
     'appearance survives a backup round trip');
  const partial = C.sanitizeAppearance({ skin: 'tone-1', body: 'banana', height: 42 });
  ok(partial.skin === 'tone-1' && partial.body === 'masculine' && partial.height === 'taller',
     'a bad appearance field falls back on its own');
  const beard = 'M132 96q6 14 28 16';
  const hijabSVG = C.characterSVG(C.DEFAULT_EQUIPPED, { uid: 'h', appearance: picked });
  ok(hijabSVG.includes('fill-rule="evenodd"') && !hijabSVG.includes(beard),
     'hijab drawn, facial hair covered rather than drawn through it');
  eq(C.sanitizeAppearance(picked).facialHair, 'on', 'covered facial hair choice is kept');
  ok(!C.characterSVG(C.DEFAULT_EQUIPPED,
       { uid: 'h', appearance: { facialHair: 'off' } }).includes(beard), 'facial hair off');
  ok(O.skin.every(t => C.characterSVG(C.DEFAULT_EQUIPPED,
       { uid: 'h', appearance: { skin: t.id } }).includes(t.skin)), 'every skin shade drawn');
  ok(O.hairColor.every(t => C.characterSVG(C.DEFAULT_EQUIPPED,
       { uid: 'h', appearance: { hairColor: t.id, hairStyle: 'long' } }).includes(t.c)),
     'every hair colour drawn');

  /* Every body x build x height x hair, then sample outfits and every
     shop item on non-default bodies: valid art, no NaN, shape rules. */
  let combos = 0, bad = [];
  const check = (svg, a, label) => {
    combos++;
    if (!svg.startsWith('<svg') || /NaN|undefined|Infinity/.test(svg) || svg.length < 500) bad.push(label);
    if (a.height !== 'taller' && !svg.includes('translate(160 456)')) bad.push(label + ' height');
    if (a.body === 'feminine' && !svg.includes('M106 118q54-18')) bad.push(label + ' shaped top');
    if (a.hairStyle === 'hijab' && svg.includes(beard)) bad.push(label + ' beard through hijab');
  };
  O.body.forEach(b => O.build.forEach(bu => O.height.forEach(h => O.hairStyle.forEach(hs => {
    const a = { body: b.id, build: bu.id, height: h.id, hairStyle: hs.id };
    check(C.characterSVG(C.DEFAULT_EQUIPPED, { uid: 'c', appearance: a }),
          C.sanitizeAppearance(a), [b.id, bu.id, h.id, hs.id].join('/'));
  }))));
  eq(combos, 162, 'every body x build x height x hair combination rendered');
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
  outfits.forEach((outfit, i) => O.body.forEach(b => O.build.forEach(bu => O.height.forEach(h => {
    const a = { body: b.id, build: bu.id, height: h.id,
                hairStyle: O.hairStyle[(i + combos) % 6].id, skin: O.skin[combos % 8].id };
    check(C.characterSVG(Object.assign({}, C.DEFAULT_EQUIPPED, outfit),
                         { uid: 'c', appearance: a }),
          C.sanitizeAppearance(a), 'outfit ' + i + ' ' + b.id + '/' + bu.id + '/' + h.id);
  }))));
  C.SHOP_ITEMS.forEach(item => O.body.forEach(b => {
    const e = Object.assign({}, C.DEFAULT_EQUIPPED); e[item.slot] = item.id;
    const a = { body: b.id, build: b.id === 'feminine' ? 'slimmer' : 'fuller',
                height: 'shorter', hairStyle: 'braids' };
    check(C.characterSVG(e, { uid: 'c', appearance: a }), C.sanitizeAppearance(a),
          item.id + ' on ' + b.id);
  }));
  eq(bad.length, 0, 'all ' + combos + ' combinations valid art' +
     (bad.length ? ' (bad: ' + bad.slice(0, 4).join(', ') + ')' : ''));

  /* Fitting bounds from the same geometry the drawing uses */
  O.body.forEach(b => O.build.forEach(bu => O.height.forEach(h => {
    const g = C.appearanceGeometry({ body: b.id, build: bu.id, height: h.id });
    const label = b.id + '/' + bu.id + '/' + h.id;
    ok(160 + 148 * g.bag <= 320, label + ': tote stays in frame');
    ok(160 + 89 * g.torso <= 320 && 160 - 124 * g.kit >= 0, label + ': arms and clipboard in frame');
    ok(62 * g.kit <= 66 * g.torso + .001, label + ': badge stays on the scrubs');
    ok(g.height <= 1 && 456 - (456 - 10) * g.height >= 0, label + ': cap never clipped, feet at y 456');
    ok(Math.abs(g.torso - 1) < .15 && Math.abs(g.legs - 1) < .15,
       label + ': garment scale stays a fit, not a stretch');
  })));
  const swSrc = fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8');
  ok(swSrc.includes('healthcare-core-quiz-v3'), 'service worker cache bumped for customization');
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
  }
}

console.log(passed + ' passed, ' + failed + ' failed · ' + C.SHOP_ITEMS.length +
  ' cosmetics · ' + C.POWER_UPS.length + ' power-ups · ' + data.questions.length +
  ' questions · ' + data.flashcards.length + ' flashcards');
process.exit(failed ? 1 : 0);
