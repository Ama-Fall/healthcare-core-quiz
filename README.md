# Healthcare Core Facts Quiz

A personal game-based study site: multiple choice quiz, flashcards of the
same facts, and a ward reference, with tappable definitions everywhere,
experience points, levels, streaks, coins, power-ups, and a shop for a
tall nurse character. Plain JavaScript, no dependencies, no external
fonts or images, works offline after the first visit. Progress saves on
the device under `healthcare-core-quiz-save-v1`.

Study only. Ranges are common adult study ranges, not clinical orders;
real ranges vary by laboratory, age, pregnancy, and patient.

## Design identity

"Night shift on the ward", original to this site: deep plum and
aubergine base, blush rose, periwinkle, soft mint and peach accents,
warm lamp glow, chart lines in the background, heartbeat-line and
clipboard motifs, Georgia display headings, clipboard-clipped
flashcards. Dark with balanced bright accents. Deliberately not the
NASM midnight indigo athlete, not the marketing green-black studio, not
the NHA teal clinic, and never dark and gold. The nurse is tall and
human-proportioned with detailed scrubs (V-neck band, seams, pockets,
drawstring, cargo pockets), coats, caps, stethoscopes, clipboard, bags,
shoes, ward scenes, auras and themes, all drawn as layered vector art.

## Content (real, v1, Dec 11 2026)

`data.js` holds the real content built from
`~/workspace/your_files/healthcare-core-facts.md`: 155 questions,
160 flashcards (90 facts + 64 terminology entries + 6 decode cards),
161 glossary entries, reference, 14 sources. `content-a.js`,
`content-b.js`, `content-flashcards.js` are the build sources; the
site loads only `data.js`. Schema:

```js
window.QUIZ_DATA = { version: 1,
  categories: [{id, title, blurb}],   // vitals, systems, organs, labs,
                                      // fluids, safety, conversions,
                                      // advanced, redflags, terminology
  questions: [{id, category, level: "basics"|"intermediate"|"advanced",
               q, choices: [4], answer, why, wrong: [4, null at answer]}],
  glossary: [{id, term, aliases, def}],
  reference: [{id, title, groups: [{title, items: [strings, **bold** ok]}]}],
  sources: [{label, url}],            // https only; others are dropped
  flashcards: [{id, category, level, front, back, tag}] }  // optional
```

Then run `node test-engine.js`. The tests check the schema, not counts,
so they should pass unchanged on the real file. No service worker
version bump is needed for data (network-first,
`healthcare-core-quiz-v3` since character customization);
bump it only if the precache list changes.
If `flashcards` is absent or empty, the Cards tab and card mode hide
themselves.

## Adding more information later

This is the expected path, and it needs no engine change:

1. Append questions, flashcards, glossary entries, or reference groups
   to `data.js`, or add a whole new category. Modes, category cards,
   filters, accuracy, card counts and Retry Missed all derive from the
   data; nothing hard-codes a count or a category list. A question in a
   category you forgot to list still gets a card.
2. **Keep identifiers stable forever.** Progress, missed lists, and
   flashcard markings are keyed by `id`. Never reuse an id for different
   content, and never renumber. New content gets new ids.
3. Removing content is safe: unknown ids in a save are ignored, never a
   crash, and stats only count what exists now.
4. Every question needs `wrong` reasons for all three distractors and
   `null` at the answer. Audit answer-length bias before shipping:
   the correct answer should be the longest choice only about as often
   as chance.
5. Run `node test-engine.js`, then deploy `data.js`. Network-first
   caching means the new content shows on the next online visit; never
   tell the learner to clear site data, the save lives there.

## Tappable definitions, and the leak guard

Standing rule: terminology is tappable on the same screen (a definition
sheet with the real glossary entry) in questions, answer choices,
explanations including why-wrong, flashcards front and back, and the
reference and glossary. The NASM site links every term everywhere with
no leak handling; this engine beats that. Before answering:

1. If **any** choice contains **any** glossary term, **no** choice is
   definition-linked. Symmetric, so a missing link can never point at
   the correct choice. (In practice choices therefore link after
   answering, which is the safe reading of the rule.)
2. In the stem, a term is suppressed when it appears in any choice,
   when the stem is definition-style ("what does X mean", "term for",
   "called", "known as", and friends), or when its glossary definition
   shares two or more content words, or any number, with the correct
   choice. Harmless stem terms stay tappable, so a hard word in the
   question can still be looked up.
3. Suppression is by glossary entry, so an alias cannot sneak the same
   definition in. Second Chance changes nothing on screen except
   crossing out the attempt, so it leaks no reason and no definition.

After answering, everything links everywhere. Flashcards: the back
links fully; on the front, the card's own term, terms that also appear
on the back, terms whose definition overlaps the back, and short
term-style fronts are suppressed, and the hidden face is `inert` so its
buttons cannot be tabbed to. Tapping a definition never flips a card
and never answers a question: definition buttons are handled before
panel taps. Reference text always links fully. All of this is covered
in `test-engine.js`.

One honest limit: the guard is a heuristic over glossary terms and word
overlap. A stem term whose definition helps by pure reasoning, with no
shared words or numbers, stays tappable. That is treated as studying,
not leaking.

## Diagrams

`visuals.js` holds 19 original diagrams (vitals, blood pressure, body
mass index, systems, heart flow, alveoli, organs, kidney, pH scale,
electrolytes, labs, fluids, infection, conversions, shock, acid-base,
word parts, positions, red flags), each with a blank version containing
zero text and a labelled version. `visual-map.js` assigns them by stable
id, in its own file so `data.js` content and ids never change for a
picture: 149 of 155 questions and 152 of 160 flashcards. Left as text
on purpose: subjective pain, two patient identifiers, negative
feedback, and a few terms no diagram honestly teaches
(contraindication, acute/chronic, benign/malignant, ambulate, nothing
by mouth, sedative). New content gets a line in the map when a picture
helps; unmapped items render text only, and a missing visuals file
renders nothing rather than breaking the quiz.

Leak rule: before answering and on a flashcard front, only the blank
diagram renders, with a generic "labels hidden" caption and the blank
alt text, never the title or caption. The labelled version, with
tappable definitions in its title and caption, appears only on a
recorded final answer, on a card back, and in the reference gallery.
Second Chance never sets `quiz.answered`, so a caught first attempt
re-renders the same blank diagram. A blank shape can still leak, so
decoding items whose organ is the answer (nephr-itis, bronchodilator)
show generic word parts first and the organ only after answering; poor
perfusion starts as a generic red flag, not the shock diagram. Only the
showing flashcard face carries a diagram, so the labelled drawing is
never in the page before the flip. Tapping a card picture flips it like
anywhere else on the card; definition taps in the caption do not.

## Flashcards

Cards tab: tap or space to flip (no flip animation under reduced
motion), category and level filters, shuffle and back-in-order,
previous and next with wrap, swipe on touch, "Card 12 of 154", Know it
and Still learning markings saved in the same save by stable card id
(so backup codes carry them and future cards preserve them),
still-learning-only review, known / learning / unmarked counts overall
and for the current filter, and a confirmed reset of markings.
Keyboard: space or enter on the card flips, arrows move, K marks Know
it, L marks Still learning.

Reward choice: the first time a card is ever marked Know it it pays 2
experience points and **no coins**, and the rewarded list survives a
markings reset, so cards cannot be farmed and the quiz economy stands.

## Economy

Correct answer 5 coins and 10 experience points (plus streak bonuses),
wrong 2 experience points, streak milestones 5 coins at 5 and 10 at
every 10, finishing a round of 5 or more 10 + 2 per full 5 questions,
perfect round of 5 or more +10. Spendable experience points exchange 5
for 1 coin; levels run on lifetime points and never drop. Quick 10 at
7 of 10 pays at least 49 coins, perfect Quick 10 pays 89. Paid
cosmetics start at 25 coins, power-ups at 12, so one normal session
always affords something. 76 cosmetics in 10 slots, 8 power-ups
(Double experience points, Night Shift Challenge, Narrow It Down
50/50, Hint, Streak Shield, Second Chance, Coin Rush, Experience
Points Boost), fixed prices, no real money, no random boxes. The
Challenge stakes only that question's payout; it never takes coins or
points already owned. Power-ups are the first shop tab and a visible
bar during every question.

## Your character (always free)

The shop's first tab, apart from the coin cosmetics: 8 skin shades,
each with its own shading and lip colour; short / fade, curly, long,
braids, bald, or a hijab (8 covering colours, scrubs caps and
headbands sit over it); 10 hair colours; masculine, neutral, or
feminine body; slimmer, average, or fuller build; shorter, average,
or taller; facial hair on or off. Traits a person picks, deliberately
no race or gender button and the same face for everyone; scrubs stay
modest on every body. Choices save in the same save and travel in
backup codes. The default is the launch nurse exactly (shade 7, short
black hair, facial hair on, masculine, average build, taller, because
the original tall figure fills the frame), and saves and backup codes
written before customization have no appearance field and load as
that nurse, byte-exact by test hash, every shop item included.

Fitting: garments were drawn once in absolute coordinates, so arms,
scrubs top and coat scale horizontally as one group about the centre
line, trousers scale on their own, shoes are shifted to the leg
stance without stretching, and kit and bag follow the torso at a
damped rate so a badge stays on the chest and a tote stays in frame.
Feminine also gets a shaped scrubs top (printed detail clipped to it)
and a hip curve in the trousers colour. Height is one uniform scale
about the soles, so a shorter nurse is smaller, never squashed, with
feet on the floor. Honest limits: this is a fit, not a tailor. A long
coat mostly hides the hips, kit circles (a stethoscope chestpiece) go
at most about 9 percent oval on the fullest build, a shorter nurse's
head is smaller too and sits lower in the cropped shop previews, and
facial hair is one beard shape, covered (not erased) under a hijab.

## Accessibility and offline

Phone first, large tap targets, focus rings, aria labels and live
teaching panel, answers marked in words as well as colour, reduced
motion respected from the system and an in-site toggle, definition
sheet returns focus. Manifest, generated icons, and a service worker
(network-first pages and data, cache-first icons) make it installable
and offline after the first visit.

## Tests

`node test-engine.js`: schema, growth with new and orphan categories,
economy numbers, power-ups, save migration and unknown ids, backup
round trip including card markings, flashcard filtering and anti-farm
reward, the definition leak guard, every shop item drawing, and the
character customization (launch-nurse hashes, old save and old
backup code, free choices, every body by build by height by hair,
sample outfits, every shop item on non-default bodies, fitting
bounds), and the diagrams: all 19 present, blank versions with zero text, labelled
versions with text, every mapped id and diagram valid, coverage
minimums, and the pre/post reveal rule.
