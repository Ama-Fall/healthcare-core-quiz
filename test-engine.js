'use strict';
/* Node tests for the DOM-free engine. Run: node test-engine.js
   Written against the schema, not the placeholder counts, so they keep
   passing when the real data.js lands and when content grows later. */
const fs = require('fs');
const path = require('path');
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

console.log(passed + ' passed, ' + failed + ' failed · ' + C.SHOP_ITEMS.length +
  ' cosmetics · ' + C.POWER_UPS.length + ' power-ups · ' + data.questions.length +
  ' questions · ' + data.flashcards.length + ' flashcards');
process.exit(failed ? 1 : 0);
