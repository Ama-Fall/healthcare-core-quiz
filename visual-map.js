'use strict';
/* Which diagram (visuals.js) goes with which question and flashcard.
   Kept in its own file so data.js content and stable ids never change
   for the sake of a picture: adding or remapping a visual cannot touch
   progress, missed lists, or card markings. New content simply gets a
   line here when a picture helps; unmapped items render text only.

   Each entry is { pre, post }. "pre" is drawn blank (zero text) before
   answering or on a flashcard front; "post" is drawn labelled only
   after the answer is truly revealed or the card is flipped.

   Leak care beyond blank labels: a blank shape can still give an answer
   away, so decoding and term-meaning items whose organ IS the answer
   (nephr-itis, bronchodilator, diuretic) show the generic word-parts
   diagram first and the specific organ only after answering. Poor
   perfusion likewise starts as a generic red flag, not the shock
   diagram. Left as text on purpose, because no diagram honestly helps:
   subjective pain reporting, two patient identifiers, negative
   feedback, contraindication, acute/chronic, benign/malignant,
   ambulate, nothing by mouth / as needed, and sedative.

   Works in the browser (window) and in Node tests (globalThis). */
(function (root) {
  var questions = {}, flashcards = {};

  /* ids is a space separated list; pre and post are diagram ids from
     visuals.js. Omit post when the same diagram serves both sides. */
  function add(map, pre, post, ids) {
    if (!ids) { ids = post; post = pre; }
    ids.split(/\s+/).forEach(function (id) {
      if (map[id]) throw new Error('visual-map.js: ' + id + ' mapped twice');
      map[id] = { pre: pre, post: post };
    });
  }
  function q(pre, post, ids) { add(questions, pre, post, ids); }
  function f(pre, post, ids) { add(flashcards, pre, post, ids); }

  /* ================= questions ================= */
  q('vitals', 'vitals-01 vitals-02 vitals-03 vitals-04 vitals-05 vitals-11 vitals-12 ' +
    'redflags-08 redflags-09 terminology-41 terminology-49 terminology-52');
  q('bp', 'vitals-06 vitals-07 vitals-08 vitals-09 vitals-10 advanced-11 advanced-12');
  q('bmi', 'vitals-14 vitals-15');
  q('systems', 'systems-01 systems-02 systems-03 systems-04 systems-05 systems-06 ' +
    'systems-07 systems-08 systems-09 systems-10 systems-11 advanced-01');
  q('heartflow', 'organs-01 organs-02 organs-03 organs-05 advanced-07 advanced-08 ' +
    'advanced-09 advanced-10 terminology-17');
  q('alveoli', 'organs-04 terminology-18 terminology-20 terminology-23 terminology-48');
  q('organs', 'organs-06 organs-08 organs-09 organs-10 organs-11 terminology-39');
  q('kidney', 'organs-07 labs-09 labs-10 advanced-14');
  q('phscale', 'labs-01');
  q('acidbase', 'labs-02 labs-03 advanced-03 advanced-04 advanced-05 advanced-06');
  q('electrolytes', 'labs-06 labs-07 labs-08');
  q('labs', 'labs-04 labs-05 labs-11 labs-12 labs-13 labs-14');
  q('fluids', 'fluids-01 fluids-02 fluids-03 fluids-04 fluids-05 fluids-06 fluids-07 ' +
    'fluids-08 terminology-47');
  q('infection', 'safety-01 safety-02 safety-03 safety-04 safety-05 safety-06 safety-07 ' +
    'terminology-24');
  q('conversions', 'conversions-01 conversions-02 conversions-03 conversions-04 ' +
    'conversions-05 conversions-06 conversions-07 conversions-08 conversions-09 conversions-10');
  q('shock', 'advanced-13 terminology-19');
  q('redflags', 'shock', 'redflags-05');            /* poor perfusion cluster */
  q('bp', 'shock', 'terminology-50');               /* perfusion is more than a number */
  q('redflags', 'redflags-01 redflags-02 redflags-03 redflags-04 redflags-06 redflags-07 ' +
    'redflags-10 redflags-11 redflags-12 terminology-38 terminology-40 terminology-51');
  q('positions', 'terminology-25 terminology-26 terminology-27 terminology-28 ' +
    'terminology-29 terminology-30');
  q('wordparts', 'terminology-01 terminology-05 terminology-09 terminology-14 ' +
    'terminology-21 terminology-22 terminology-32 terminology-33 terminology-45');
  /* Decoding and term-meaning: generic word parts first, the organ or
     system the word names only after answering. */
  q('wordparts', 'vitals', 'terminology-02 terminology-11 terminology-31');
  q('wordparts', 'kidney', 'terminology-03 terminology-08 terminology-12 terminology-36 terminology-37');
  q('wordparts', 'labs', 'terminology-04 terminology-07 terminology-13 terminology-46');
  q('wordparts', 'heartflow', 'terminology-06 terminology-15 terminology-16');
  q('wordparts', 'organs', 'terminology-10');
  q('wordparts', 'alveoli', 'terminology-34');
  q('wordparts', 'infection', 'terminology-35');

  /* ================= flashcards ================= */
  f('vitals', 'fc-vitals-01 fc-vitals-02 fc-vitals-03 fc-vitals-04 fc-vitals-05 ' +
    'fc-vitals-11 fc-vitals-12 fc-redflags-08 fc-terminology-59');
  f('bp', 'fc-vitals-06 fc-vitals-07 fc-vitals-08 fc-vitals-09 fc-vitals-10 fc-advanced-07');
  f('bmi', 'fc-vitals-14 fc-vitals-15');
  f('systems', 'fc-systems-01 fc-systems-02 fc-systems-03 fc-systems-04 fc-systems-05 ' +
    'fc-systems-06 fc-systems-07 fc-systems-08 fc-systems-09 fc-systems-10 fc-systems-11 ' +
    'fc-advanced-01');
  f('heartflow', 'fc-organs-01 fc-organs-02 fc-organs-03 fc-organs-05 fc-advanced-05 fc-advanced-06');
  f('alveoli', 'fc-organs-04');
  f('organs', 'fc-organs-06 fc-organs-08 fc-organs-09 fc-organs-10 fc-organs-11 fc-terminology-32');
  f('kidney', 'fc-organs-07 fc-labs-09 fc-labs-10 fc-advanced-09');
  f('phscale', 'fc-labs-01');
  f('acidbase', 'fc-labs-02 fc-labs-03 fc-advanced-02 fc-advanced-03 fc-advanced-04');
  f('electrolytes', 'fc-labs-06 fc-labs-07 fc-labs-08');
  f('labs', 'fc-labs-04 fc-labs-05 fc-labs-11 fc-labs-12 fc-labs-13 fc-labs-14');
  f('fluids', 'fc-fluids-01 fc-fluids-02 fc-fluids-03 fc-fluids-04 fc-fluids-05 fc-fluids-06 ' +
    'fc-fluids-07 fc-fluids-08');
  f('infection', 'fc-safety-01 fc-safety-02 fc-safety-03 fc-safety-04 fc-safety-05 ' +
    'fc-safety-06 fc-safety-07 fc-terminology-55');
  f('conversions', 'fc-conversions-01 fc-conversions-02 fc-conversions-03 fc-conversions-04 ' +
    'fc-conversions-05 fc-conversions-06');
  f('shock', 'fc-advanced-08');
  f('redflags', 'shock', 'fc-redflags-05');
  f('redflags', 'alveoli', 'fc-terminology-31');    /* cyanosis */
  f('redflags', 'fc-redflags-01 fc-redflags-02 fc-redflags-03 fc-redflags-04 fc-redflags-06 ' +
    'fc-redflags-07 fc-terminology-29 fc-terminology-30 fc-terminology-33 fc-terminology-58');
  f('positions', 'fc-terminology-19 fc-terminology-20 fc-terminology-21 fc-terminology-22 ' +
    'fc-terminology-23 fc-terminology-24 fc-terminology-25');
  f('wordparts', 'fc-terminology-01 fc-terminology-02 fc-terminology-07 fc-terminology-08 ' +
    'fc-terminology-09 fc-terminology-10 fc-terminology-11 fc-terminology-12 fc-terminology-13 ' +
    'fc-terminology-14 fc-terminology-15 fc-terminology-16 fc-terminology-17 fc-terminology-57 ' +
    'fc-terminology-63 fc-terminology-67');
  /* A card front is often the bare term, so the specific diagram waits
     for the back; the front gets the generic word-parts picture. */
  f('wordparts', 'vitals', 'fc-terminology-03 fc-terminology-28 fc-terminology-46 ' +
    'fc-terminology-56 fc-terminology-64');
  f('wordparts', 'kidney', 'fc-terminology-04 fc-terminology-06 fc-terminology-34 ' +
    'fc-terminology-35 fc-terminology-37 fc-terminology-38 fc-terminology-39 fc-terminology-40');
  f('wordparts', 'labs', 'fc-terminology-05 fc-terminology-49 fc-terminology-50 ' +
    'fc-terminology-51 fc-terminology-65');
  f('wordparts', 'organs', 'fc-terminology-18');
  f('wordparts', 'fluids', 'fc-terminology-36 fc-terminology-41');
  f('wordparts', 'alveoli', 'fc-terminology-42 fc-terminology-43 fc-terminology-48 fc-terminology-69');
  f('wordparts', 'shock', 'fc-terminology-44 fc-terminology-47');
  f('wordparts', 'heartflow', 'fc-terminology-45 fc-terminology-52');
  f('wordparts', 'redflags', 'fc-terminology-53 fc-terminology-54');
  f('wordparts', 'bp', 'fc-terminology-66');
  f('wordparts', 'infection', 'fc-terminology-68');

  root.QUIZ_VISUAL_MAP = { questions: questions, flashcards: flashcards };
})(typeof window !== 'undefined' ? window : globalThis);
