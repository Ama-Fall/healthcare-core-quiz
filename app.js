'use strict';
/* Healthcare Core Facts: a game-based study quiz, flashcards, and ward
   reference. Plain JavaScript, no dependencies. Data-driven from
   window.QUIZ_DATA (data.js). Progress is keyed by stable question and
   card identifiers, so adding information later never wipes a save.

   Data contract:
     window.QUIZ_DATA = { version:1,
       categories:[{id,title,blurb}],
       questions:[{id,category,level:"basics"|"intermediate"|"advanced",
                   q,choices:[4],answer:index,why,wrong:[4, null at answer]}],
       glossary:[{id,term,aliases,def}],
       reference:[{id,title,groups:[{title,items:[strings, **bold** ok]}]}],
       sources:[{label,url}],
       flashcards:[{id,category,level,front,back,tag}] }   (optional)

   Engine patterns (levels, streaks, shop, power-ups, backup codes,
   why-wrong teaching) follow Amadou's earlier quiz sites, rebuilt here
   with an original "night shift on the ward" identity: deep plum and
   aubergine, blush rose, periwinkle, soft mint and peach. Tappable
   definitions add a leak guard the earlier sites do not have; see the
   terminology section and README.md. */
(function (root) {

  var SAVE_KEY = 'healthcare-core-quiz-save-v1';
  var BACKUP_MARKER = 'healthcare-core-quiz-backup-v1';
  var XP_CORRECT = 10, XP_WRONG = 2, COINS_PER_CORRECT = 5;
  var EXCHANGE_XP = 5;              /* 5 spendable experience points = 1 coin */
  var CHALLENGE_BONUS_COINS = 10;
  var COIN_RUSH_COINS = 4, COIN_RUSH_CORRECT = 5;   /* 20 coins at most */
  var XP_BOOST_QUESTIONS = 5;
  var HISTORY_LIMIT = 60;

  /* ================= levels, streaks, dates ================= */
  function int(v, fallback) {
    var n = Math.floor(Number(v));
    return isFinite(n) && n > 0 ? n : (fallback || 0);
  }
  function streakBonus(streak) {
    if (streak >= 10) return 10;
    if (streak >= 5) return 5;
    if (streak >= 3) return 3;
    return 0;
  }
  function streakMilestoneCoins(streak) {
    if (streak === 5) return 5;
    if (streak >= 10 && streak % 10 === 0) return 10;
    return 0;
  }
  /* Level n to n+1 takes 100 + (n-1)*50 lifetime experience points.
     Lifetime points never decrease, so spending can never lower a level. */
  function xpForNextLevel(level) { return 100 + (level - 1) * 50; }
  function levelInfo(lifetimeXP) {
    var xp = int(lifetimeXP), level = 1, floor = 0;
    while (xp >= floor + xpForNextLevel(level)) { floor += xpForNextLevel(level); level++; }
    var need = xpForNextLevel(level);
    return { level: level, intoLevel: xp - floor, needForNext: need,
             remaining: floor + need - xp, fraction: need ? (xp - floor) / need : 0 };
  }
  function localDateStr(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' +
           String(d.getDate()).padStart(2, '0');
  }
  function previousDateStr(dateStr) {
    var p = String(dateStr).split('-').map(Number);
    return localDateStr(new Date(p[0], p[1] - 1, p[2] - 1));
  }
  function updateDailyStreak(save, today) {
    today = today || localDateStr();
    if (save.lastPlayDate === today) return save;
    save.dailyStreak = save.lastPlayDate === previousDateStr(today) ? save.dailyStreak + 1 : 1;
    save.lastPlayDate = today;
    return save;
  }
  function effectiveDailyStreak(save, today) {
    today = today || localDateStr();
    return (save.lastPlayDate === today || save.lastPlayDate === previousDateStr(today))
      ? save.dailyStreak : 0;
  }

  /* ================= shop catalogue =================
     "Night shift on the ward": deep plum and aubergine, blush rose,
     periwinkle, soft mint and peach. Cosmetics only, fixed prices, no
     real money and no random boxes. Row shape:
     [id, name, price, rarity, main colour, second colour, art]
     Economy, from a streak of 0 with no boosts: a correct answer pays
     5 coins; finishing a round of 5 or more pays 10 + 2 per full 5
     questions; a perfect round of 5 or more adds 10. So a Quick 10 at
     7 of 10 pays at least 35 + 14 = 49 coins (more with streak
     milestones), and a perfect Quick 10 pays 89 coins. Paid cosmetics
     start at 25 coins and power-ups at 12, so one normal session always
     affords something meaningful. Spendable experience points can also
     be exchanged at 5 for 1 coin. Flashcards never pay coins. */
  var SLOT_LABELS = {
    top: 'Scrubs tops', bottom: 'Scrubs bottoms', coat: 'Coats and layers',
    head: 'Caps and headwear', accessory: 'Nurse kit', shoes: 'Shoes',
    bag: 'Bags', background: 'Ward scenes', effect: 'Auras and effects',
    theme: 'Themes'
  };
  var CATALOGUE = {
    top: [
      ['top-plum','Aubergine scrubs top',0,'Common','#5b3268','#ffb7c9','plain'],
      ['top-peri','Periwinkle scrubs top',25,'Common','#5563b8','#c9d2ff','plain'],
      ['top-rose','Blush rose scrubs top',35,'Common','#b84f72','#ffd9e2','plain'],
      ['top-mint','Soft mint scrubs top',40,'Common','#2e8a74','#c9f5e3','trim'],
      ['top-peach','Peach glow scrubs top',65,'Uncommon','#c2694a','#ffe0c7','trim'],
      ['top-heartbeat','Heartbeat line scrubs top',85,'Uncommon','#2c1a40','#ff9eb5','pulse'],
      ['top-chart','Chart grid scrubs top',130,'Rare','#43265a','#ffc4a3','geo'],
      ['top-dawn','End of shift sunrise top',170,'Rare','#8e3f66','#ffc4a3','dawn'],
      ['top-monitor','Ward monitor scrubs top',250,'Epic','#241332','#9fe8c9','monitor'],
      ['top-charge','Charge nurse honours top',380,'Legendary','#4a245e','#ffc4a3','honours']
    ],
    bottom: [
      ['bottom-plum','Aubergine scrubs trousers',0,'Common','#4c2a5a','#ffb7c9','plain'],
      ['bottom-peri','Periwinkle trousers',25,'Common','#46539e','#c9d2ff','plain'],
      ['bottom-slate','Slate drawstring trousers',35,'Common','#3b354d','#b9a8d9','plain'],
      ['bottom-mint','Mint cargo scrubs trousers',45,'Common','#26735f','#c9f5e3','cargo'],
      ['bottom-rose','Rose cargo scrubs trousers',70,'Uncommon','#8e3f66','#ffd9e2','cargo'],
      ['bottom-piped','Peach piped trousers',110,'Rare','#2c1a40','#ffb38a','piped'],
      ['bottom-chart','Chart grid trousers',180,'Rare','#38204e','#ffc4a3','geo'],
      ['bottom-charge','Charge nurse honours trousers',270,'Epic','#3d1e52','#ffc4a3','honours']
    ],
    coat: [
      ['coat-none','No coat or layer',0,'Common','#000000','#000000','none'],
      ['coat-white','White nurse coat',60,'Uncommon','#f7eef5','#8a4f7d','lab'],
      ['coat-vest','Plum fleece vest',80,'Uncommon','#3d214f','#ffb7c9','vest'],
      ['coat-jacket','Periwinkle warm up jacket',130,'Rare','#3f4a94','#ff9eb5','jacket'],
      ['coat-rose','Rose trimmed coat',190,'Rare','#f6e8ee','#b84f72','lab'],
      ['coat-senior','Senior nurse coat',300,'Epic','#efe4f2','#c2694a','senior']
    ],
    head: [
      ['head-none','No headwear',0,'Common','#000000','#000000','none'],
      ['head-plum','Plum scrub cap',25,'Common','#5b3268','#ffb7c9','cap'],
      ['head-rose','Blush scrub cap',35,'Common','#b84f72','#ffd9e2','cap'],
      ['head-band','Mint headband',45,'Common','#2e8a74','#ffffff','band'],
      ['head-chart','Chart grid scrub cap',90,'Uncommon','#43265a','#ffc4a3','geocap'],
      ['head-peach','Peach shift cap',140,'Rare','#c2694a','#ffe0c7','cap'],
      ['head-heartbeat','Heartbeat scrub cap',220,'Epic','#241332','#ff9eb5','pulsecap'],
      ['head-charge','Charge nurse honours cap',340,'Legendary','#4a245e','#ffc4a3','honourscap']
    ],
    accessory: [
      ['kit-badge','Nurse name badge',0,'Common','#f7eef5','#8a4f7d','badge'],
      ['kit-steth','Plum stethoscope',40,'Common','#6e3a7d','#d8cfe0','steth'],
      ['kit-rose','Rose stethoscope',70,'Uncommon','#c45a80','#f2e2e8','steth'],
      ['kit-pens','Badge, pen and penlight',90,'Uncommon','#ffb38a','#8a4f7d','pens'],
      ['kit-mint','Mint stethoscope and badge',140,'Rare','#2e8a74','#f7eef5','both'],
      ['kit-clipboard','Ward rounds clipboard',180,'Rare','#7a4a3a','#f7eef5','clipboard'],
      ['kit-premium','Cardiology stethoscope',260,'Epic','#241332','#9fe8c9','both'],
      ['kit-mentor','Mentor nurse kit',380,'Legendary','#4a245e','#ffc4a3','mentor']
    ],
    shoes: [
      ['shoes-white','White ward shoes',0,'Common','#efe6f0','#8a4f7d','plain'],
      ['shoes-mint','Mint shift shoes',30,'Common','#2e8a74','#ffffff','plain'],
      ['shoes-rose','Rose shift shoes',40,'Common','#b84f72','#ffffff','plain'],
      ['shoes-peri','Periwinkle cushioned shoes',65,'Uncommon','#5563b8','#c9d2ff','cushion'],
      ['shoes-peach','Peach cushioned shoes',95,'Uncommon','#c2694a','#ffe0c7','cushion'],
      ['shoes-chart','Chart grid shift shoes',150,'Rare','#43265a','#ffc4a3','geo'],
      ['shoes-heartbeat','Heartbeat line shoes',230,'Epic','#241332','#ff9eb5','pulse'],
      ['shoes-charge','Charge nurse honours shoes',340,'Legendary','#4a245e','#ffc4a3','honours']
    ],
    bag: [
      ['bag-none','No bag',0,'Common','#000000','#000000','none'],
      ['bag-tote','Canvas study tote',35,'Common','#d9c2b0','#8a4f7d','tote'],
      ['bag-pack','Plum backpack',60,'Uncommon','#3d214f','#ffb7c9','pack'],
      ['bag-satchel','Rounds satchel',95,'Uncommon','#6b4a2f','#d9c2b0','satchel'],
      ['bag-rose','Rose backpack',150,'Rare','#9c4468','#ffd9e2','pack'],
      ['bag-chart','Chart grid study backpack',210,'Epic','#43265a','#ffc4a3','geopack'],
      ['bag-mentor','Mentor rounds bag',320,'Legendary','#2c1a40','#ffc4a3','satchel']
    ],
    background: [
      ['bg-ward','Night ward, warm lamps',0,'Common','#3d214f','#ffb7c9','clinic'],
      ['bg-lab','Laboratory bench',45,'Common','#33204e','#a9b8ff','lab'],
      ['bg-monitor','Monitor wall',75,'Uncommon','#241332','#9fe8c9','monitor'],
      ['bg-library','Medical library',110,'Rare','#3a2347','#ffc4a3','library'],
      ['bg-garden','Hospital garden at dusk',150,'Rare','#22332e','#9fe8c9','garden'],
      ['bg-dawn','Shift change sunrise',200,'Epic','#4a2450','#ffb38a','dawn'],
      ['bg-night','City outside the ward',280,'Epic','#1a0f2a','#a9b8ff','night'],
      ['bg-hall','Ward corridor',400,'Legendary','#2a173d','#ff9eb5','hall']
    ],
    effect: [
      ['fx-spark','Rose key light',0,'Common','#ff9eb5','#a9b8ff','spark'],
      ['fx-rings','Periwinkle backlight',30,'Common','#a9b8ff','#9fe8c9','rings'],
      ['fx-burst','Peach window light',50,'Uncommon','#ffb38a','#ff9eb5','burst'],
      ['fx-confetti','Cool overhead light',85,'Uncommon','#ffc4a3','#ff9eb5','confetti'],
      ['fx-chart','Monitor glow',140,'Rare','#9fe8c9','#ffc4a3','geo'],
      ['fx-heartbeat','Rose practical light',210,'Epic','#ff9eb5','#9fe8c9','pulse'],
      ['fx-stars','Honours spotlight',320,'Legendary','#ffc4a3','#9fe8c9','stars']
    ],
    theme: [
      ['theme-plum','Night shift plum',0,'Common','#ff9eb5','#a9b8ff','plum'],
      ['theme-mint','Mint ward glow',60,'Uncommon','#9fe8c9','#ffc4a3','mint'],
      ['theme-rose','Blush rounds',90,'Uncommon','#ffb7c9','#9fe8c9','rose'],
      ['theme-peach','Peach lamp light',130,'Rare','#ffc4a3','#a9b8ff','peach'],
      ['theme-peri','Periwinkle night',190,'Rare','#a9b8ff','#ff9eb5','peri'],
      ['theme-dawn','Shift change dawn',280,'Epic','#ffb38a','#9fe8c9','dawn']
    ]
  };
  var SHOP_ITEMS = [], ITEM_BY_ID = {}, DEFAULT_EQUIPPED = {};
  Object.keys(CATALOGUE).forEach(function (slot) {
    CATALOGUE[slot].forEach(function (r, i) {
      var item = { slot: slot, id: r[0], name: r[1], price: r[2], rarity: r[3],
                   c1: r[4], c2: r[5], art: r[6] };
      SHOP_ITEMS.push(item); ITEM_BY_ID[item.id] = item;
      if (i === 0) DEFAULT_EQUIPPED[slot] = item.id;
    });
  });
  function freeItemIds() {
    return SHOP_ITEMS.filter(function (i) { return i.price === 0; }).map(function (i) { return i.id; });
  }
  function exchangeXP(save, amount) {
    var balance = int(save.spendableXP);
    var want = amount === 'all' ? balance : Math.floor(Number(amount));
    if (!isFinite(want) || want <= 0) return { ok: false, reason: 'amount', xp: 0, coins: 0 };
    if (want > balance) return { ok: false, reason: 'xp', need: want - balance, xp: 0, coins: 0 };
    var blocks = Math.floor(want / EXCHANGE_XP);
    if (blocks <= 0) return { ok: false, reason: 'xp', need: EXCHANGE_XP - balance, xp: 0, coins: 0 };
    save.spendableXP = balance - blocks * EXCHANGE_XP;
    save.coins = int(save.coins) + blocks;
    return { ok: true, xp: blocks * EXCHANGE_XP, coins: blocks };
  }
  function buyItem(save, id) {
    var item = ITEM_BY_ID[id];
    if (!item) return { ok: false, reason: 'unknown' };
    if (save.ownedItems.indexOf(id) >= 0) return { ok: false, reason: 'owned', item: item };
    if (int(save.coins) < item.price)
      return { ok: false, reason: 'coins', need: item.price - int(save.coins), item: item };
    save.coins = int(save.coins) - item.price;
    save.ownedItems.push(id);
    save.equipped[item.slot] = id;
    return { ok: true, item: item };
  }
  function toggleEquip(save, id) {
    var item = ITEM_BY_ID[id];
    if (!item || save.ownedItems.indexOf(id) < 0) return { ok: false, reason: 'unowned' };
    if (save.equipped[item.slot] === id && DEFAULT_EQUIPPED[item.slot] !== id) {
      save.equipped[item.slot] = DEFAULT_EQUIPPED[item.slot];
      return { ok: true, equipped: false, item: item };
    }
    save.equipped[item.slot] = id;
    return { ok: true, equipped: true, item: item };
  }

  /* ================= power-ups =================
     Deterministic study helpers. No timer, no opponent, nothing staked:
     the challenge never takes coins or points you already own, a wrong
     answer simply pays nothing for that question and uses the item up.
     One experience point multiplier at a time; one choice-removing
     helper per question; Second Chance catches a wrong attempt before
     Streak Shield ever matters. */
  var POWER_UPS = [
    { id: 'double-xp', name: 'Double experience points', price: 15, icon: '×2',
      short: 'Double points, next question',
      desc: 'Doubles the experience points from your next answered question, right or wrong.',
      earned: 'Reach a streak of 15.' },
    { id: 'challenge', name: 'Night Shift Challenge', price: 20, icon: '×3',
      short: 'Triple points plus 10 coins if right',
      desc: 'Next question: right pays triple experience points plus 10 bonus coins. Wrong pays no points and no coins for that question and uses the challenge up. In-game points only. You never stake or lose anything you already own.',
      earned: 'Finish a round of 20 or more at 80 percent or better.' },
    { id: 'fifty-fifty', name: 'Narrow It Down', price: 20, icon: '50/50',
      short: 'Removes 2 wrong choices',
      desc: 'Removes exactly two wrong choices from this question. It can never remove the correct one.',
      earned: 'Reach a streak of 30, and every 10 after that.' },
    { id: 'hint', name: 'Hint: Clear One', price: 12, icon: '?',
      short: 'Removes 1 wrong choice',
      desc: 'A small hint that removes one wrong choice from this question.',
      earned: 'Reach a streak of 5.' },
    { id: 'streak-shield', name: 'Streak Shield', price: 18, icon: '◈',
      short: 'One wrong keeps your streak',
      desc: 'Stays ready until a final wrong answer would end a streak, then keeps that streak instead.',
      earned: 'Reach a streak of 10.' },
    { id: 'second-chance', name: 'Second Chance', price: 25, icon: '↺',
      short: 'Retry one wrong attempt',
      desc: 'Stays ready until a wrong attempt. That attempt is not recorded, the choice is crossed out, and you answer the same question again.',
      earned: 'Reach a streak of 20.' },
    { id: 'coin-rush', name: 'Coin Rush', price: 24, icon: '●',
      short: 'Plus 4 coins, next 5 correct',
      desc: 'Adds 4 extra coins to each of your next 5 correct answers, 20 coins at most. The shop price is above that maximum on purpose, so it cannot be bought and farmed for a profit. Best earned.',
      earned: 'Finish a perfect round of 10 or more.' },
    { id: 'xp-boost', name: 'Experience Points Boost', price: 30, icon: '+50%',
      short: 'Plus 50 percent points, next 5 questions',
      desc: 'Adds 50 percent experience points, rounded up, to your next 5 answered questions.',
      earned: 'Finish a perfect round of 20 or more.' }
  ];
  var POWER_UP_BY_ID = {};
  POWER_UPS.forEach(function (u) { POWER_UP_BY_ID[u.id] = u; });
  var STARTER_POWER_UPS = { 'double-xp': 2, 'challenge': 1, 'fifty-fifty': 1, 'hint': 2,
                            'streak-shield': 1, 'second-chance': 1, 'coin-rush': 1, 'xp-boost': 1 };
  function defaultActive() {
    return { doubleXP: false, challenge: false, streakShield: false,
             secondChance: false, coinRushLeft: 0, xpBoostLeft: 0 };
  }
  function sanitizePowerUps(raw, present) {
    var out = {};
    POWER_UPS.forEach(function (u) {
      out[u.id] = present ? Math.min(999, int(raw && typeof raw === 'object' ? raw[u.id] : 0))
                          : STARTER_POWER_UPS[u.id];
    });
    return out;
  }
  function sanitizeActive(raw) {
    var out = defaultActive();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    ['doubleXP', 'challenge', 'streakShield', 'secondChance'].forEach(function (k) { out[k] = raw[k] === true; });
    out.coinRushLeft = Math.min(COIN_RUSH_CORRECT, int(raw.coinRushLeft));
    out.xpBoostLeft = Math.min(XP_BOOST_QUESTIONS, int(raw.xpBoostLeft));
    return out;
  }
  function ensurePowerUps(save) {
    save.powerUps = sanitizePowerUps(save.powerUps, 'powerUps' in save);
    save.activeEffects = sanitizeActive(save.activeEffects);
    if (typeof save.coins !== 'number' || !isFinite(save.coins)) save.coins = 0;
    return save;
  }
  function grantPowerUp(save, id) {
    if (!POWER_UP_BY_ID[id]) return null;
    ensurePowerUps(save);
    save.powerUps[id] = Math.min(999, save.powerUps[id] + 1);
    return id;
  }
  function buyPowerUp(save, id) {
    var item = POWER_UP_BY_ID[id];
    if (!item) return { ok: false, reason: 'unknown' };
    ensurePowerUps(save);
    if (int(save.coins) < item.price)
      return { ok: false, reason: 'coins', need: item.price - int(save.coins), item: item };
    save.coins = int(save.coins) - item.price;
    save.powerUps[id] = Math.min(999, save.powerUps[id] + 1);
    return { ok: true, item: item, count: save.powerUps[id] };
  }
  function multiplierArmed(a) { return !!(a.doubleXP || a.challenge || a.xpBoostLeft > 0); }
  /* Arm a lasting power-up. Choice-removing helpers go through
     useElimination instead, because they act on one question. */
  function activatePowerUp(save, id) {
    ensurePowerUps(save);
    var a = save.activeEffects;
    if (!POWER_UP_BY_ID[id] || id === 'hint' || id === 'fifty-fifty') return { ok: false, reason: 'unknown' };
    if (save.powerUps[id] <= 0) return { ok: false, reason: 'none' };
    if ((id === 'double-xp' && a.doubleXP) || (id === 'challenge' && a.challenge) ||
        (id === 'streak-shield' && a.streakShield) || (id === 'second-chance' && a.secondChance) ||
        (id === 'coin-rush' && a.coinRushLeft > 0) || (id === 'xp-boost' && a.xpBoostLeft > 0))
      return { ok: false, reason: 'armed' };
    if (['double-xp', 'challenge', 'xp-boost'].indexOf(id) >= 0 && multiplierArmed(a))
      return { ok: false, reason: 'multiplier' };
    save.powerUps[id]--;
    if (id === 'double-xp') a.doubleXP = true;
    if (id === 'challenge') a.challenge = true;
    if (id === 'streak-shield') a.streakShield = true;
    if (id === 'second-chance') a.secondChance = true;
    if (id === 'coin-rush') a.coinRushLeft = COIN_RUSH_CORRECT;
    if (id === 'xp-boost') a.xpBoostLeft = XP_BOOST_QUESTIONS;
    return { ok: true };
  }
  function shuffle(list, rng) {
    var out = list.slice(), r = rng || Math.random;
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1)), t = out[i]; out[i] = out[j]; out[j] = t;
    }
    return out;
  }
  /* Remove wrong displayed choices. Never the correct one, never one
     already removed or crossed out. Returns the newly removed indexes. */
  function useElimination(save, id, total, correctIndex, already, rng) {
    ensurePowerUps(save);
    if (id !== 'hint' && id !== 'fifty-fifty') return { ok: false, reason: 'unknown', removed: [] };
    if (save.powerUps[id] <= 0) return { ok: false, reason: 'none', removed: [] };
    var blocked = already || [];
    var pool = [];
    for (var i = 0; i < total; i++) if (i !== correctIndex && blocked.indexOf(i) < 0) pool.push(i);
    /* Always leave at least one wrong choice standing, even after a
       Second Chance has already crossed one out. */
    var want = Math.min(id === 'fifty-fifty' ? 2 : 1, pool.length - 1);
    if (want <= 0) return { ok: false, reason: 'nothing', removed: [] };
    save.powerUps[id]--;
    return { ok: true, removed: shuffle(pool, rng).slice(0, Math.min(want, pool.length)) };
  }
  function finishRoundRewards(save, score, total) {
    ensurePowerUps(save);
    var coins = 0, earned = [];
    if (total >= 5) {
      coins += 10 + Math.floor(total / 5) * 2;
      if (score === total) coins += 10;
    }
    if (total >= 10 && score === total) earned.push(grantPowerUp(save, 'coin-rush'));
    if (total >= 20 && score === total) earned.push(grantPowerUp(save, 'xp-boost'));
    if (total >= 20 && total && score / total >= 0.8) earned.push(grantPowerUp(save, 'challenge'));
    save.coins = int(save.coins) + coins;
    return { coins: coins, earned: earned.filter(Boolean) };
  }

  /* ================= character appearance =================
     Always free, never a shop purchase: who your nurse is should never
     cost coins. Traits a person picks for themselves (skin shade, hair,
     body, build, height, facial hair), deliberately no race button and
     no stereotyped faces or makeup; eyes, brows and mouth are the same
     for everyone, and the scrubs stay modest on every body. The default
     below is the nurse this site launched with, exactly: shade 7 with
     its original shading, short black hair, the original short beard,
     masculine body at shape 60, build 40, and height 90 (the original
     tall figure nearly fills the frame, so only a little headroom is
     left above it and most of the height range is below). Saves and
     backup codes written before customization have no appearance at
     all and sanitize to that exact default; the first version's pills
     map onto the sliders in sanitizeAppearance. */
  var APPEARANCE_OPTIONS = {
    skin: [
      { id: 'tone-1', label: 'Shade 1', skin: '#f7dbc8', shade: '#dda98f', lip: '#a96052' },
      { id: 'tone-2', label: 'Shade 2', skin: '#f0c5a3', shade: '#cb946e', lip: '#9e5546' },
      { id: 'tone-3', label: 'Shade 3', skin: '#e0aa7e', shade: '#b87e55', lip: '#8f4c3c' },
      { id: 'tone-4', label: 'Shade 4', skin: '#c98a5e', shade: '#9f683f', lip: '#7c4232' },
      { id: 'tone-5', label: 'Shade 5', skin: '#ab7146', shade: '#83532f', lip: '#683628' },
      { id: 'tone-6', label: 'Shade 6', skin: '#8a5836', shade: '#6b4024', lip: '#54301f' },
      { id: 'tone-7', label: 'Shade 7', skin: '#6e432b', shade: '#57331f', lip: '#3c2317' },
      { id: 'tone-8', label: 'Shade 8', skin: '#4f2f1f', shade: '#3a2115', lip: '#2b1810' }
    ],
    hairStyle: [
      { id: 'short', label: 'Short / fade' }, { id: 'curly', label: 'Curly' },
      { id: 'long', label: 'Long' }, { id: 'braids', label: 'Braids' },
      { id: 'bald', label: 'Bald' }, { id: 'hijab', label: 'Hijab' }
    ],
    hairColor: [
      { id: 'black', label: 'Black', c: '#17120f', dark: '#17120f' },
      { id: 'dark-brown', label: 'Dark brown', c: '#332016', dark: '#241610' },
      { id: 'brown', label: 'Brown', c: '#5b3822', dark: '#3f2716' },
      { id: 'auburn', label: 'Auburn', c: '#7c3b24', dark: '#572816' },
      { id: 'blonde', label: 'Blonde', c: '#d9b26a', dark: '#8a6a34' },
      { id: 'cream', label: 'Platinum', c: '#e8dcc8', dark: '#7a6a55' },
      { id: 'grey', label: 'Grey', c: '#b8b4bd', dark: '#6e6875' },
      { id: 'plum', label: 'Plum', c: '#6e3a7d', dark: '#4a245e' },
      { id: 'rose', label: 'Rose', c: '#c45a80', dark: '#8e3f66' },
      { id: 'mint', label: 'Mint', c: '#3fa58a', dark: '#26735f' }
    ],
    covering: [
      { id: 'plum', label: 'Plum', c: '#5b3268', dark: '#43234f' },
      { id: 'rose', label: 'Blush rose', c: '#b84f72', dark: '#8e3f66' },
      { id: 'mint', label: 'Soft mint', c: '#2e8a74', dark: '#1f6655' },
      { id: 'periwinkle', label: 'Periwinkle', c: '#5563b8', dark: '#3f4a94' },
      { id: 'peach', label: 'Peach', c: '#c2694a', dark: '#9a4f35' },
      { id: 'cream', label: 'Cream', c: '#e6d5bd', dark: '#c4ab8c' },
      { id: 'white', label: 'White', c: '#f2e9f0', dark: '#cbbccf' },
      { id: 'black', label: 'Black', c: '#2c2530', dark: '#1a151e' }
    ],
    body: [
      { id: 'masculine', label: 'Masculine' }, { id: 'neutral', label: 'Neutral' },
      { id: 'feminine', label: 'Feminine' }
    ],
    facialHair: [
      { id: 'none', label: 'None' }, { id: 'stubble', label: 'Light shadow' },
      { id: 'mustache', label: 'Mustache' }, { id: 'goatee', label: 'Goatee' },
      { id: 'short-beard', label: 'Short beard' }, { id: 'full-beard', label: 'Full beard' }
    ]
  };
  /* Three free sliders, all 0 to 100 in steps of 5. The numbers are
     positions, not a weight or a claimed measurement: height 90 is the
     launch figure, build 40 is its average build, and shape 60 is a
     clear but unexaggerated body. */
  var APPEARANCE_SLIDERS = {
    bodyShape: { label: 'Body shape', min: 0, max: 100, step: 5,
                 low: 'Subtle', high: 'Pronounced',
                 help: 'How clear the shoulders, chest, waist, hips, neck and jaw are.' },
    build: { label: 'Build / size', min: 0, max: 100, step: 5,
             low: 'Slimmer', high: 'Larger',
             help: 'Adds or takes away size all over. Scrubs, coats and kit are refitted as you drag.' },
    height: { label: 'Height', min: 0, max: 100, step: 5,
              low: 'Shorter', high: 'Taller',
              help: 'Feet stay on the floor, and even the tallest cap stays in the frame.' }
  };
  var DEFAULT_APPEARANCE = { skin: 'tone-7', hairStyle: 'short', hairColor: 'black',
    covering: 'plum', body: 'masculine', bodyShape: 60, build: 40, height: 90,
    facialHair: 'short-beard' };
  function sanitizeSlider(key, value) {
    var c = APPEARANCE_SLIDERS[key];
    if (typeof value === 'string' && value.trim() !== '') value = Number(value);
    if (typeof value !== 'number' || !isFinite(value)) return null;
    value = Math.min(c.max, Math.max(c.min, value));
    return Math.min(c.max, Math.max(c.min, Math.round(value / c.step) * c.step));
  }
  function appearanceSliderLabel(key, value) {
    var v = sanitizeSlider(key, value);
    if (v === null) v = DEFAULT_APPEARANCE[key];
    var words = {
      bodyShape: [[10, 'Very subtle'], [30, 'Subtle'], [50, 'Gentle'], [70, 'Clear'],
                  [90, 'Pronounced'], [100, 'Most pronounced']],
      build: [[10, 'Slimmest'], [25, 'Slimmer'], [50, 'Average'], [70, 'Fuller'],
              [90, 'Larger'], [100, 'Largest']],
      height: [[10, 'Much shorter'], [35, 'Shorter'], [65, 'Average'], [85, 'Tall'],
               [90, 'Taller'], [100, 'Tallest']]
    }[key] || [[100, '']];
    var word = words.filter(function (w) { return v <= w[0]; })[0][1];
    return word + ' \u00b7 ' + v;
  }
  function sanitizeAppearance(raw) {
    var out = Object.assign({}, DEFAULT_APPEARANCE);
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    /* The first customization version stored pills. Map them to the
       nearest slider stop, exactly where one exists: build slimmer 15
       (scale .925, was .92), average 40 (1), fuller 70 (1.12); height
       shorter 30 (.88), average 60 (.94, was .945), taller 90 (1);
       facial hair on was the original short beard, off is none. Those
       saves had no shape slider, so they take the clear default 60,
       which is the point of the change: a saved feminine or neutral
       nurse now reads clearly, while masculine at 60 is the untouched
       launch silhouette. */
    var legacy = { build: { slimmer: 15, average: 40, fuller: 70 },
                   height: { shorter: 30, average: 60, taller: 90 } };
    var picked = Object.assign({}, raw);
    if (picked.facialHair === 'on') picked.facialHair = 'short-beard';
    if (picked.facialHair === 'off') picked.facialHair = 'none';
    Object.keys(APPEARANCE_OPTIONS).forEach(function (key) {
      if (APPEARANCE_OPTIONS[key].some(function (o) { return o.id === picked[key]; }))
        out[key] = picked[key];
    });
    Object.keys(APPEARANCE_SLIDERS).forEach(function (key) {
      var value = (legacy[key] && typeof picked[key] === 'string' &&
                   picked[key] in legacy[key]) ? legacy[key][picked[key]]
                : sanitizeSlider(key, picked[key]);
      if (value !== null && value !== undefined) out[key] = value;
    });
    return out;
  }
  function appearanceOption(key, id) {
    return APPEARANCE_OPTIONS[key].filter(function (o) { return o.id === id; })[0] ||
           APPEARANCE_OPTIONS[key].filter(function (o) { return o.id === DEFAULT_APPEARANCE[key]; })[0];
  }
  /* Free by construction: this touches no coins, points, or owned items. */
  function setAppearance(save, key, value) {
    if (APPEARANCE_SLIDERS[key]) {
      value = sanitizeSlider(key, value);
      if (value === null) return { ok: false, reason: 'unknown' };
    } else if (!APPEARANCE_OPTIONS[key] ||
        !APPEARANCE_OPTIONS[key].some(function (o) { return o.id === value; }))
      return { ok: false, reason: 'unknown' };
    save.appearance = sanitizeAppearance(save.appearance);
    save.appearance[key] = value;
    return { ok: true, appearance: save.appearance };
  }
  /* How bodies and clothes fit.
     A body is a real silhouette now, not one squeeze of the launch
     nurse: shoulder, chest, waist, scrubs hem, hip, leg, neck, cheek,
     jaw, chin and arm offsets (in figure units from the centre line, x 160),
     read at shape 0, 60 and 100 and interpolated between, so the shape
     slider moves every one of them together. Masculine is broad in the
     shoulders and chest with a straighter waist and a wider neck and
     jaw; feminine has narrower shoulders, a modest chest curve under
     loose scrubs, a clear waist, wider hips and a slimmer neck and jaw;
     neutral sits between, with only a gentle waist. The V-neck depth,
     hem length and trousers length never change, so no body is less
     modest than another,
     and even shape 100 keeps the loose scrubs drape rather than a
     caricature. Masculine at the default shape 60 is flagged legacy:
     characterSVG draws the untouched launch paths, which is what keeps
     the default nurse byte-exact.
     Build scales arms, top and coat together about the centre line and
     trousers on their own (damped, so legs never balloon), never the
     head. Build 0 is .88, 40 is 1, 100 is 1.24, against the old pills'
     .92 to 1.12, with the extra range mostly on the larger side the
     slider was asked for. Kit and bags are carried, not stretched: a
     badge, pens, clipboard, backpack and tote translate with the torso
     (the tote is capped at the frame edge, so a large nurse carries it
     closer instead of losing it), only the stethoscope tubing follows
     the chest, and its chestpiece stays round. Shoes shift to the leg
     stance. Height is one uniform scale about the soles (y 456), .82
     at 0, 1 at 90, 1.02 at 100, against the old .88 to 1: the launch
     cap starts at y 10, so 1.02 still leaves it in the frame, and a
     shorter nurse is the same nurse smaller, never squashed. Identity
     scales and zero shifts emit no transform at all. */
  var BODY_PROFILES = {
    masculine: [
      { torso: .96, legs: .98, shoulder: 54, chest: 56, waist: 57, hem: 64, hip: 62,
        leg: 64, neck: 13, cheek: 33, jaw: 25, chin: 107, arm: 24 },
      { torso: 1, legs: 1, shoulder: 56, chest: 59, waist: 61, hem: 66, hip: 64,
        leg: 66, neck: 14, cheek: 34, jaw: 26, chin: 106, arm: 27 },
      { torso: 1.07, legs: 1.01, shoulder: 60, chest: 63, waist: 59, hem: 65, hip: 64,
        leg: 65, neck: 17, cheek: 35, jaw: 29, chin: 106, arm: 30 }],
    neutral: [
      { torso: .95, legs: .97, shoulder: 54, chest: 56, waist: 56, hem: 63, hip: 63,
        leg: 63, neck: 13, cheek: 33, jaw: 25, chin: 107, arm: 23 },
      { torso: .94, legs: .97, shoulder: 54, chest: 57, waist: 54, hem: 64, hip: 66,
        leg: 62, neck: 12, cheek: 33, jaw: 24, chin: 107, arm: 22 },
      { torso: .93, legs: .98, shoulder: 53, chest: 58, waist: 51, hem: 65, hip: 68,
        leg: 62, neck: 11.5, cheek: 32.5, jaw: 23, chin: 108, arm: 21 }],
    feminine: [
      { torso: .92, legs: .97, shoulder: 54, chest: 57, waist: 55, hem: 64, hip: 66,
        leg: 62, neck: 12, cheek: 33, jaw: 24, chin: 107, arm: 22 },
      { torso: .87, legs: .96, shoulder: 52, chest: 62, waist: 49, hem: 67, hip: 73,
        leg: 60, neck: 10.5, cheek: 32, jaw: 21.5, chin: 108, arm: 20 },
      { torso: .84, legs: .96, shoulder: 51, chest: 65, waist: 46, hem: 69, hip: 77,
        leg: 60, neck: 9.5, cheek: 31.5, jaw: 20, chin: 109, arm: 19 }]
  };
  function appearanceGeometry(raw) {
    var a = sanitizeAppearance(raw);
    var stops = BODY_PROFILES[a.body];
    var lo = a.bodyShape <= 60 ? stops[0] : stops[1];
    var hi = a.bodyShape <= 60 ? stops[1] : stops[2];
    var f = a.bodyShape <= 60 ? a.bodyShape / 60 : (a.bodyShape - 60) / 40;
    var profile = {};
    Object.keys(lo).forEach(function (k) { profile[k] = lo[k] + (hi[k] - lo[k]) * f; });
    var build = a.build <= 40 ? .88 + .003 * a.build : 1 + .004 * (a.build - 40);
    var torso = profile.torso * build;
    var legs = profile.legs * (1 + (build - 1) * .85);
    function carried(reach) { return reach * (torso - 1); }
    var legacy = a.body === 'masculine' && a.bodyShape === 60;
    return { appearance: a, profile: profile, buildFactor: build, legacy: legacy,
             torso: torso, legs: legs, height: .82 + .002 * a.height,
             kit: 1 + (torso - 1) * .8,
             shift: { badgeRight: carried(56), badgeLeft: -carried(56),
                      pens: -carried(42), clipboard: -carried(80),
                      pack: carried(90), tote: Math.min(carried(70), 6),
                      chestpiece: 42 * (torso - 1) * .8 },
             /* Final half-widths in the 320-wide frame, before height,
                so tests can check the bodies and the frame honestly. */
             measures: { shoulder: profile.shoulder * torso, chest: profile.chest * torso,
                         waist: profile.waist * torso, hem: profile.hem * torso,
                         hip: profile.hip * legs, neck: profile.neck, jaw: profile.jaw,
                         arms: (legacy ? 89 : profile.waist + profile.arm + 8) * torso } };
  }
  /* Shop preview crops, refitted to the nurse: the crop is widened in
     figure units for a larger build, then carried through the same
     height scale as the figure (about the soles), so a short nurse's
     cap preview shows her cap, not empty ward, and a large nurse's bag
     preview still shows the bag. Crops still crop on purpose; the full
     figure is the one that never clips. */
  function appearancePreviewBox(slot, raw) {
    var base = { head: [62, 0, 196, 196], top: [36, 58, 248, 232],
                 coat: [28, 58, 264, 286], accessory: [10, 64, 300, 272],
                 bottom: [44, 198, 232, 282], shoes: [32, 350, 256, 130],
                 bag: [4, 64, 312, 306] }[slot];
    if (!base) return null;
    var g = appearanceGeometry(raw);
    var extra = Math.max(0, (g.torso - 1) * 90, (g.legs - 1) * 70);
    var x = Math.max(0, base[0] - extra), right = Math.min(320, base[0] + base[2] + extra);
    var y = base[1], h = g.height;
    function n(v) { return Math.round(v * 10) / 10; }
    var left = Math.max(0, 160 + (x - 160) * h);
    var top = Math.max(0, 456 + (y - 456) * h);
    return [n(left), n(top), n(Math.min(320 - left, (right - x) * h)),
            n(Math.min(480 - top, base[3] * h))].join(' ');
  }

  /* ================= save shape ================= */
  function defaultSave() {
    return {
      version: 1, lifetimeXP: 0, spendableXP: 0, coins: 0,
      streak: 0, bestStreak: 0, dailyStreak: 0, lastPlayDate: '',
      totalAnswered: 0, totalCorrect: 0, missed: [], perQuestion: {},
      history: [], ownedItems: freeItemIds(),
      equipped: Object.assign({}, DEFAULT_EQUIPPED),
      powerUps: sanitizePowerUps(null, false), activeEffects: defaultActive(),
      reducedMotion: false, cardMarks: {}, cardRewarded: [],
      appearance: Object.assign({}, DEFAULT_APPEARANCE)
    };
  }
  function sanitizeSave(raw) {
    var save = defaultSave();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return save;
    ['lifetimeXP','spendableXP','coins','streak','bestStreak','dailyStreak',
     'totalAnswered','totalCorrect'].forEach(function (k) { save[k] = int(raw[k]); });
    save.lastPlayDate = /^\d{4}-\d{2}-\d{2}$/.test(raw.lastPlayDate || '') ? raw.lastPlayDate : '';
    save.missed = Array.isArray(raw.missed)
      ? Array.from(new Set(raw.missed.filter(function (x) { return typeof x === 'string' && x; }))) : [];
    if (raw.perQuestion && typeof raw.perQuestion === 'object' && !Array.isArray(raw.perQuestion)) {
      Object.keys(raw.perQuestion).forEach(function (id) {
        var p = raw.perQuestion[id] || {};
        save.perQuestion[id] = { right: int(p.right), wrong: int(p.wrong) };
      });
    }
    save.history = Array.isArray(raw.history) ? raw.history.filter(function (h) {
      return h && typeof h === 'object';
    }).slice(0, HISTORY_LIMIT).map(function (h) {
      return { mode: String(h.mode || 'Quiz'), score: int(h.score), total: int(h.total),
               xp: int(h.xp), coins: int(h.coins), date: String(h.date || '') };
    }) : [];
    var owned = Array.isArray(raw.ownedItems) ? raw.ownedItems.filter(function (id) { return ITEM_BY_ID[id]; }) : [];
    save.ownedItems = Array.from(new Set(freeItemIds().concat(owned)));
    Object.keys(DEFAULT_EQUIPPED).forEach(function (slot) {
      var id = raw.equipped && raw.equipped[slot];
      save.equipped[slot] = (ITEM_BY_ID[id] && ITEM_BY_ID[id].slot === slot &&
        save.ownedItems.indexOf(id) >= 0) ? id : DEFAULT_EQUIPPED[slot];
    });
    save.powerUps = sanitizePowerUps(raw.powerUps, 'powerUps' in raw);
    save.activeEffects = sanitizeActive(raw.activeEffects);
    save.reducedMotion = raw.reducedMotion === true;
    save.cardMarks = {};
    if (raw.cardMarks && typeof raw.cardMarks === 'object' && !Array.isArray(raw.cardMarks)) {
      Object.keys(raw.cardMarks).forEach(function (id) {
        if (raw.cardMarks[id] === 'known' || raw.cardMarks[id] === 'learning')
          save.cardMarks[id] = raw.cardMarks[id];
      });
    }
    save.cardRewarded = Array.isArray(raw.cardRewarded)
      ? Array.from(new Set(raw.cardRewarded.filter(function (x) { return typeof x === 'string' && x; }))) : [];
    /* Absent in every save and backup code written before character
       customization; sanitizeAppearance turns that into the exact
       original nurse, and a bad field falls back on its own. */
    save.appearance = sanitizeAppearance(raw.appearance);
    return save;
  }
  /* Record one final answer. Second Chance is settled by the screen
     before this runs, so a caught attempt never reaches the save. */
  function applyAnswer(save, correct, questionId, today) {
    ensurePowerUps(save);
    updateDailyStreak(save, today || localDateStr());
    var a = save.activeEffects, shieldUsed = false, earned = [];
    var before = levelInfo(save.lifetimeXP).level;
    if (correct) {
      save.streak += 1;
      save.bestStreak = Math.max(save.bestStreak, save.streak);
      save.totalCorrect += 1;
      save.missed = save.missed.filter(function (id) { return id !== questionId; });
    } else {
      if (a.streakShield && save.streak > 0) { a.streakShield = false; shieldUsed = true; }
      else save.streak = 0;
      if (questionId && save.missed.indexOf(questionId) < 0) save.missed.push(questionId);
    }
    save.totalAnswered += 1;
    if (questionId) {
      var p = save.perQuestion[questionId] || { right: 0, wrong: 0 };
      if (correct) p.right++; else p.wrong++;
      save.perQuestion[questionId] = p;
    }
    var xp = correct ? XP_CORRECT + streakBonus(save.streak) : XP_WRONG;
    var coins = correct ? COINS_PER_CORRECT + streakMilestoneCoins(save.streak) : 0;
    var challenge = a.challenge;
    if (challenge) {
      a.challenge = false;
      if (correct) { xp *= 3; coins += CHALLENGE_BONUS_COINS; } else { xp = 0; coins = 0; }
    } else if (a.doubleXP) { a.doubleXP = false; xp *= 2; }
    else if (a.xpBoostLeft > 0) { a.xpBoostLeft--; xp = Math.ceil(xp * 1.5); }
    if (correct && a.coinRushLeft > 0 && !(challenge && !correct)) {
      a.coinRushLeft--; coins += COIN_RUSH_COINS;
    }
    save.lifetimeXP = int(save.lifetimeXP) + xp;
    save.spendableXP = int(save.spendableXP) + xp;
    save.coins = int(save.coins) + coins;
    if (correct) {
      var s = save.streak;
      if (s === 5) earned.push(grantPowerUp(save, 'hint'));
      if (s === 10) earned.push(grantPowerUp(save, 'streak-shield'));
      if (s === 15) earned.push(grantPowerUp(save, 'double-xp'));
      if (s === 20) earned.push(grantPowerUp(save, 'second-chance'));
      if (s >= 30 && s % 10 === 0) earned.push(grantPowerUp(save, 'fifty-fifty'));
    }
    var after = levelInfo(save.lifetimeXP).level;
    return { xp: xp, coins: coins, shieldUsed: shieldUsed, challenge: challenge,
             earned: earned.filter(Boolean), levelUp: after > before ? after : 0 };
  }
  function recordHistory(save, mode, score, total, xp, coins, today) {
    save.history.unshift({ mode: String(mode), score: int(score), total: int(total),
      xp: int(xp), coins: int(coins), date: today || localDateStr() });
    save.history = save.history.slice(0, HISTORY_LIMIT);
    return save;
  }
  function encodeBackup(save) {
    var text = JSON.stringify({ marker: BACKUP_MARKER, save: sanitizeSave(save) });
    var bytes = new TextEncoder().encode(text), bin = '';
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decodeBackup(code) {
    try {
      var s = String(code || '').trim().replace(/-/g, '+').replace(/_/g, '/');
      while (s.length % 4) s += '=';
      var bin = atob(s), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var parsed = JSON.parse(new TextDecoder().decode(bytes));
      if (!parsed || parsed.marker !== BACKUP_MARKER) return null;
      return sanitizeSave(parsed.save);
    } catch (e) { return null; }
  }



  /* ================= data =================
     Everything derives from window.QUIZ_DATA. No count, category, or
     level is hard-coded into a mode, so adding questions, categories,
     flashcards, or reference sections later (with stable identifiers)
     needs no engine change and never breaks a save. Questions in a
     category the data forgot to list still get a card. */
  var LEVELS = ['basics', 'intermediate', 'advanced'];
  function validItem(q) {
    return q && q.id && Array.isArray(q.choices) && q.choices.length >= 2 &&
      Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length;
  }
  function cleanLevel(v) { return LEVELS.indexOf(v) >= 0 ? v : 'basics'; }
  function dedupe(list) {
    var seen = {};
    return list.filter(function (x) { if (seen[x.id]) return false; seen[x.id] = 1; return true; });
  }
  function normalizeData(raw) {
    var source = raw && typeof raw === 'object' ? raw : {};
    var questions = dedupe((Array.isArray(source.questions) ? source.questions : []).filter(validItem)
      .map(function (q) {
        return { id: String(q.id), category: String(q.category || 'general'), level: cleanLevel(q.level),
                 q: String(q.q || ''), choices: q.choices.map(String), answer: q.answer,
                 why: String(q.why || ''), wrong: Array.isArray(q.wrong) ? q.wrong : [] };
      }));
    var flashcards = dedupe((Array.isArray(source.flashcards) ? source.flashcards : [])
      .filter(function (c) { return c && c.id && c.front && c.back; })
      .map(function (c) {
        return { id: String(c.id), category: String(c.category || 'general'), level: cleanLevel(c.level),
                 front: String(c.front), back: String(c.back), tag: String(c.tag || '') };
      }));
    var categories = dedupe((Array.isArray(source.categories) ? source.categories : [])
      .filter(function (c) { return c && c.id; })
      .map(function (c) {
        return { id: String(c.id), title: String(c.title || c.id), blurb: String(c.blurb || '') };
      }));
    questions.concat(flashcards).forEach(function (x) {
      if (!categories.some(function (c) { return c.id === x.category; }))
        categories.push({ id: x.category, title: x.category.replace(/[-_]/g, ' '), blurb: '' });
    });
    var glossary = (Array.isArray(source.glossary) ? source.glossary : []).filter(function (g) {
      return g && g.term && g.def;
    }).map(function (g) {
      return { id: String(g.id || g.term), term: String(g.term),
               aliases: Array.isArray(g.aliases) ? g.aliases.map(String) : [],
               full: String(g.full || ''), def: String(g.def), example: String(g.example || '') };
    });
    var reference = (Array.isArray(source.reference) ? source.reference : [])
      .filter(function (r) { return r && r.title; })
      .map(function (r, i) {
        return { id: String(r.id || 'reference-' + i), title: String(r.title),
          groups: (Array.isArray(r.groups) ? r.groups : []).map(function (g) {
            return { title: String((g && g.title) || ''),
                     items: (g && Array.isArray(g.items) ? g.items : []).map(String) };
          }) };
      });
    var sources = (Array.isArray(source.sources) ? source.sources : [])
      .filter(function (s) { return s && s.label && /^https:\/\//.test(String(s.url || '')); })
      .map(function (s) { return { label: String(s.label), url: String(s.url) }; });
    return { version: source.version || 1, placeholder: source.placeholder === true,
             categories: categories, questions: questions, glossary: glossary,
             reference: reference, sources: sources, flashcards: flashcards };
  }
  /* levelFilter is 'all' or one of LEVELS. Retry Missed ignores it on
     purpose: a missed question should never hide behind a filter. */
  function poolForMode(data, mode, categoryId, missedIds, levelFilter) {
    var qs = data.questions;
    if (mode === 'missed') {
      var byId = {};
      qs.forEach(function (q) { byId[q.id] = q; });
      return (missedIds || []).map(function (id) { return byId[id]; }).filter(Boolean);
    }
    if (levelFilter && levelFilter !== 'all')
      qs = qs.filter(function (q) { return q.level === levelFilter; });
    if (mode === 'terminology') return qs.filter(function (q) { return q.category === 'terminology'; });
    if (mode === 'category') return qs.filter(function (q) { return q.category === categoryId; });
    return qs.slice();   /* quick and full */
  }
  function wrongReasonFor(item, originalIndex) {
    if (!item || originalIndex === item.answer) return '';
    var r = Array.isArray(item.wrong) ? item.wrong[originalIndex] : null;
    return typeof r === 'string' && r.trim() ? r.trim() : '';
  }

  /* ================= flashcards (pure logic) =================
     Markings live in the same save, keyed by stable card identifier, so
     future cards preserve old markings and removed cards never crash
     anything (stats only count cards that exist now). Reward choice:
     the first time a card is ever marked "Know it" it pays 2 experience
     points and no coins, and the rewarded list survives a markings
     reset, so flashcards cannot be farmed and the quiz economy stands. */
  function filterFlashcards(cards, marks, opts) {
    opts = opts || {}; marks = marks || {};
    return (cards || []).filter(function (c) {
      if (opts.category && opts.category !== 'all' && c.category !== opts.category) return false;
      if (opts.level && opts.level !== 'all' && c.level !== opts.level) return false;
      if (opts.onlyLearning && marks[c.id] !== 'learning') return false;
      return true;
    });
  }
  function cardStats(cards, marks) {
    marks = marks || {};
    var out = { total: (cards || []).length, known: 0, learning: 0, unmarked: 0 };
    (cards || []).forEach(function (c) {
      if (marks[c.id] === 'known') out.known++;
      else if (marks[c.id] === 'learning') out.learning++;
      else out.unmarked++;
    });
    return out;
  }
  function markCard(save, id, mark, today) {
    if (!id || (mark !== 'known' && mark !== 'learning')) return { ok: false, xp: 0 };
    if (!save.cardMarks || typeof save.cardMarks !== 'object') save.cardMarks = {};
    if (!Array.isArray(save.cardRewarded)) save.cardRewarded = [];
    updateDailyStreak(save, today || localDateStr());
    save.cardMarks[id] = mark;
    var xp = 0;
    if (mark === 'known' && save.cardRewarded.indexOf(id) < 0) {
      save.cardRewarded.push(id);
      xp = 2;
      save.lifetimeXP = int(save.lifetimeXP) + xp;
      save.spendableXP = int(save.spendableXP) + xp;
    }
    return { ok: true, xp: xp };
  }

  /* ================= tappable terminology, without leaks =================
     Standing rule: terminology is tappable on the same screen in
     questions, choices, explanations, flashcards, and the reference.
     The earlier NASM site links every term everywhere with no leak
     handling at all; this engine beats that. Before answering:
       1. If ANY choice contains ANY glossary term, NO choice is
          definition-linked. Symmetric, so the absence of a link can
          never point at the correct choice.
       2. In the stem, a term is suppressed when it appears in any
          choice, when the stem is definition-style ("what does X
          mean", "term for", "called", and friends), or when its
          glossary definition shares two or more content words (or any
          number) with the correct choice, because then the definition
          could hand over the answer. Other stem terms stay tappable.
     After answering, everything links everywhere. Flashcards: the back
     links fully; on the front, terms whose entry also appears on the
     back, whose definition overlaps the back, or that make up the
     front itself are suppressed, so a term card cannot give itself
     away. Reference and study text always links fully. Suppression is
     by glossary entry, so aliases cannot sneak the same definition in. */
  function escapeHtml(text) {
    return String(text == null ? '' : text).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function escapeRegExp(text) { return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function termKey(text) { return String(text || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function buildTermIndex(glossary) {
    var index = Object.create(null);
    (glossary || []).forEach(function (g) {
      [g.term].concat(g.aliases || []).forEach(function (name) {
        var k = termKey(name);
        if (k.length >= 3 && !index[k]) index[k] = g;
      });
    });
    return index;
  }
  /* Longest phrase first, boundaries without lookbehind (older Safari). */
  function termMatcher(index) {
    var keys = Object.keys(index || {}).filter(Boolean)
      .sort(function (a, b) { return b.length - a.length; });
    if (!keys.length) return null;
    var pattern = keys.map(function (k) { return escapeRegExp(k).replace(/\s+/g, '\\s+'); }).join('|');
    return new RegExp('(^|[^A-Za-z0-9_])(' + pattern + ')(?![A-Za-z0-9_])', 'gi');
  }
  function termEntriesIn(text, index, matcher) {
    var found = {}, plain = String(text == null ? '' : text);
    if (!matcher) return found;
    matcher.lastIndex = 0;
    var m;
    while ((m = matcher.exec(plain)) !== null) {
      var g = index[termKey(m[2])];
      if (g) found[g.id] = g;
      matcher.lastIndex = m.index + (m[1] || '').length + m[2].length;
      if (!m[2].length) matcher.lastIndex++;
    }
    return found;
  }
  var STOP_WORDS = {};
  ('the and for with that this from into are was were has have had not but or an of to in on at by is it as be ' +
   'a patient body blood level levels normal usually means mean when which than more less over under per day ' +
   'can may also one two its their they you your').split(' ').forEach(function (w) { STOP_WORDS[w] = 1; });
  function contentTokens(text) {
    var out = {};
    (String(text || '').toLowerCase().match(/[a-z][a-z-]{2,}|\d+(?:\.\d+)?/g) || []).forEach(function (w) {
      if (!STOP_WORDS[w]) out[w] = 1;
    });
    return out;
  }
  /* Would this definition give away that text? Any shared number, or
     two or more shared content words, counts as a leak. */
  function definitionLeaks(entry, text) {
    var def = contentTokens(entry.def), target = contentTokens(text), shared = 0;
    return Object.keys(target).some(function (w) {
      if (!def[w]) return false;
      if (/^\d/.test(w)) return true;
      return ++shared >= 2;
    });
  }
  var DEFINITION_STEM = /\b(what does|what is meant|meaning of|means\b|define|definition|term for|word for|called|known as|best describes|describes the|refers to|is the term|which term|what term)/i;
  /* Returns {linkChoices, suppressedStemIds} for the pre-answer screen. */
  function questionLeakGuard(q, index, matcher) {
    var inChoices = {};
    q.choices.forEach(function (c) {
      Object.assign(inChoices, termEntriesIn(c, index, matcher));
    });
    var suppressed = {};
    Object.keys(inChoices).forEach(function (id) { suppressed[id] = 1; });
    var stem = termEntriesIn(q.q, index, matcher);
    var definitionStyle = DEFINITION_STEM.test(q.q);
    Object.keys(stem).forEach(function (id) {
      if (definitionStyle || definitionLeaks(stem[id], q.choices[q.answer])) suppressed[id] = 1;
    });
    return { linkChoices: !Object.keys(inChoices).length, suppressedStemIds: suppressed };
  }
  /* Flashcard front: suppress the card's own term and anything whose
     definition would reveal the back. */
  function flashcardFrontGuard(card, index, matcher) {
    var suppressed = {};
    var back = termEntriesIn(card.back, index, matcher);
    var front = termEntriesIn(card.front, index, matcher);
    Object.keys(front).forEach(function (id) {
      var entry = front[id];
      if (back[id] || definitionLeaks(entry, card.back) ||
          termKey(card.front).replace(/[?.!:]+$/, '') === termKey(entry.term) ||
          card.front.trim().split(/\s+/).length <= 4) suppressed[id] = 1;
    });
    return suppressed;
  }
  /* Escape, then wrap known terms in real buttons. suppressedIds is a
     set of glossary entry identifiers to leave as plain text. */
  function linkTerms(text, index, matcher, suppressedIds) {
    var plain = String(text == null ? '' : text);
    if (!matcher) return escapeHtml(plain);
    matcher.lastIndex = 0;
    var out = '', last = 0, m;
    while ((m = matcher.exec(plain)) !== null) {
      var start = m.index + (m[1] || '').length, hit = m[2], key = termKey(hit);
      var entry = index[key];
      out += escapeHtml(plain.slice(last, start));
      if (entry && !(suppressedIds && suppressedIds[entry.id])) {
        out += '<button type="button" class="term" data-action="term" data-term="' +
          escapeHtml(key) + '" aria-label="What does ' + escapeHtml(entry.term) + ' mean?">' +
          escapeHtml(hit) + '</button>';
      } else out += escapeHtml(hit);
      last = start + hit.length;
      matcher.lastIndex = last;
      if (!hit.length) matcher.lastIndex++;
    }
    return out + escapeHtml(plain.slice(last));
  }
  /* Reference items may carry **bold**; link terms inside and outside. */
  function richText(text, index, matcher) {
    return String(text == null ? '' : text).split(/\*\*([^*]+)\*\*/g).map(function (part, i) {
      var html = linkTerms(part, index, matcher);
      return i % 2 ? '<strong>' + html + '</strong>' : html;
    }).join('');
  }

  /* Diagram assignment (visual-map.js). "revealed" must mean the answer
     is truly on screen: quiz.answered, which Second Chance never sets
     (a caught first attempt only crosses the choice out), or a flipped
     flashcard. Anything else gets the blank "pre" diagram. */
  function visualFor(map, id, revealed) {
    var a = map && map[id];
    if (!a) return null;
    return { diagram: revealed ? a.post : a.pre, labeled: !!revealed };
  }

  /* ================= character art =================
     Redrawn Dec 11, 2026 for realism: the head is scaled to true
     proportion about the neck, skin and fabric carry gradient volume,
     folds and seams, the face has sclera, iris, lids, nose and lips,
     and the trainers, badge and stethoscope are drawn as real objects.
     Every customization, slider, shop id and fitting rule is unchanged;
     it is an SVG illustration, not a photograph.
     One tall, human-proportioned nurse drawn as layered vector art:
     background, answer-effect aura, bag, scrubs trousers with drawstring
     and pockets, shoes, arms, V-neck scrubs top with seams and pockets,
     optional coat or layer, head and hair, cap, then nurse kit.
     Every shop item changes real drawn detail, not only a colour name. */
  function pulsePath(x, y, w, h) {
    var s = w / 100;
    return 'M' + x + ' ' + y + 'h' + 22*s + 'l' + 6*s + ' ' + (-h*.25) + 'l' + 6*s + ' ' + (h*.25) +
      'h' + 8*s + 'l' + 5*s + ' ' + (h*.18) + 'l' + 7*s + ' ' + (-h) + 'l' + 6*s + ' ' + (h*.82) +
      'h' + 9*s + 'l' + 7*s + ' ' + (-h*.3) + 'l' + 7*s + ' ' + (h*.3) + 'h' + 17*s;
  }
  function geoPattern(c, x, y, w, h, step) {
    var out = '', r, col;
    for (r = 0; r * step < h; r++) for (col = 0; col * step < w; col++) {
      var cx = x + col * step + (r % 2 ? step / 2 : 0), cy = y + r * step, d = step * .3;
      out += '<path d="M' + cx + ' ' + (cy-d) + 'l' + d + ' ' + d + 'l' + (-d) + ' ' + d + 'l' + (-d) + ' ' + (-d) +
             'z" fill="none" stroke="' + c + '" stroke-width="1.6" opacity=".55"/>';
    }
    return out;
  }
  /* Backgrounds redrawn as real places, not symbols: a dim patient
     room with a headwall unit, bedside monitor, IV pole and bed; a
     laboratory bench; an ICU monitor wall; library stacks; a hospital
     courtyard; a ward window at dawn or night; and a corridor in
     perspective. No moon discs, sparkles, floating crosses or arches.
     Equipment sits at the edges of the frame, where the nurse does not
     cover it, and every room shares the same vinyl floor, baseboard
     and ceiling light so the figure stands in the space. */
  function bgSVG(item, u) {
    var c1 = item.c1, c2 = item.c2, kind = item.art, i, j;
    function n(v) { return Math.round(v * 10) / 10; }
    function rect(x, y, w, h, f, r, o) {
      return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) +
        '"' + (r ? ' rx="' + r + '"' : '') + ' fill="' + f + '"' + (o != null ? ' opacity="' + o + '"' : '') + '/>';
    }
    function path(d, f, o) {
      return '<path d="' + d + '" fill="' + f + '"' + (o != null ? ' opacity="' + o + '"' : '') + '/>';
    }
    function line(d, c, w, o) {
      return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 2) +
        '" stroke-linecap="round" stroke-linejoin="round"' + (o != null ? ' opacity="' + o + '"' : '') + '/>';
    }
    function circ(x, y, r, f, o) {
      return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="' + f + '"' +
        (o != null ? ' opacity="' + o + '"' : '') + '/>';
    }
    function ell(x, y, rx, ry, f, o, rot) {
      return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' +
        (o != null ? ' opacity="' + o + '"' : '') +
        (rot ? ' transform="rotate(' + rot + ' ' + n(x) + ' ' + n(y) + ')"' : '') + '/>';
    }
    function txt(x, y, s, c, size) {
      return '<text x="' + x + '" y="' + y + '" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="' +
        (size || 10) + '" font-weight="600" fill="' + c + '">' + s + '</text>';
    }
    var defs = '<defs>' +
      '<linearGradient id="bg' + u + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#6a5f72"/><stop offset=".55" stop-color="#4c4257"/>' +
      '<stop offset="1" stop-color="#38303f"/></linearGradient>' +
      '<linearGradient id="fl' + u + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#57505c"/><stop offset=".35" stop-color="#403a47"/>' +
      '<stop offset="1" stop-color="#262129"/></linearGradient>' +
      '<linearGradient id="mt' + u + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#6e6876"/><stop offset=".35" stop-color="#c9c4cf"/>' +
      '<stop offset=".6" stop-color="#8d8794"/><stop offset="1" stop-color="#57525e"/></linearGradient>' +
      '<linearGradient id="gl' + u + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#1d2a44"/><stop offset=".7" stop-color="#2b3550"/>' +
      '<stop offset="1" stop-color="#3c3a4e"/></linearGradient>' +
      '<linearGradient id="sc' + u + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#16222b"/><stop offset=".5" stop-color="#0b141b"/>' +
      '<stop offset="1" stop-color="#101c24"/></linearGradient>' +
      '<linearGradient id="wd' + u + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#4c382a"/><stop offset=".5" stop-color="#6a4e38"/>' +
      '<stop offset="1" stop-color="#423023"/></linearGradient>' +
      '<linearGradient id="ln' + u + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#d9d3da"/><stop offset="1" stop-color="#9b93a2"/></linearGradient>' +
      '<radialGradient id="vig' + u + '" cx=".5" cy=".4" r=".82">' +
      '<stop offset="0" stop-color="#ffe4cf" stop-opacity=".1"/>' +
      '<stop offset=".58" stop-color="#000" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#000" stop-opacity=".4"/></radialGradient></defs>';
    /* Ceiling, wall and vinyl floor with tile perspective. */
    function room(tint) {
      var s = rect(0, 0, 320, 480, 'url(#bg' + u + ')') +
        (tint ? rect(0, 0, 320, 366, tint, 0, .34) : '') +
        path('M0 0h320l-26 30H26z', '#2e2836') +
        path('M0 0l26 30v336L0 392z', '#000', .2) + path('M320 0l-26 30v336l26 26z', '#000', .26) +
        path('M112 5h96l14 17H98z', '#17121d') +
        path('M116 7h88l11 13H105z', '#efe6d2') +
        path('M116 7h88l4 5H112z', '#fff8e8', .85) +
        ell(160, 34, 96, 20, '#ffe0bd', .13) +
        line('M26 30h268', '#1d1724', 2, .7);
      for (i = 1; i < 4; i++) s += line('M' + (26 + i * 67) + ' 30v326', '#000', 1.4, .16);
      s += rect(0, 366, 320, 114, 'url(#fl' + u + ')') +
        path('M0 366h320l0 14H0z', '#fff', .07);
      for (i = -4; i <= 4; i++)
        s += line('M' + (160 + i * 36) + ' 366L' + (160 + i * 74) + ' 480', '#17131c', 1.6, .5);
      [384, 408, 440].forEach(function (y) { s += line('M0 ' + y + 'h320', '#17131c', 1.6, .45); });
      return s + rect(0, 354, 320, 12, '#2a2331') + rect(0, 354, 320, 2.5, '#7b7184', 0, .55) +
        ell(160, 438, 128, 26, '#ffe0bd', .07);
    }
    /* Crash rail along the wall, with brackets. */
    function rail(y) {
      var s = rect(0, y + 7, 320, 5, '#000', 0, .28) + rect(0, y, 320, 9, '#7e6a72', 4) +
        rect(0, y, 320, 3, '#c4a9ae', 2, .8);
      [34, 118, 202, 286].forEach(function (x) { s += rect(x, y + 8, 6, 14, '#4c444f', 2); });
      return s;
    }
    /* Window with frame, sill and partly lowered venetian blinds. */
    function windowUnit(x, y, w, h, blind) {
      var s = rect(x - 4, y - 4, w + 8, h + 8, '#241d2b', 3) +
        rect(x, y, w, h, '#8a8090', 2) + rect(x + 5, y + 5, w - 10, h - 10, 'url(#gl' + u + ')');
      /* distant lit buildings behind the glass */
      for (i = 0; i < 6; i++) {
        var bw = w / 6, bh = h * (.3 + ((i * 37) % 34) / 100), bx = x + 5 + i * bw;
        s += rect(bx, y + h - 5 - bh, bw - 2, bh, '#141b2c', 0, .92);
        for (j = 0; j < 7; j++)
          if ((i * 5 + j * 3) % 4) s += rect(bx + 3 + (j % 3) * (bw / 3.4),
            y + h - bh + 4 + Math.floor(j / 3) * 13, 3, 4.5, '#e8c48d', 0, .8);
      }
      s += path('M' + (x + 5) + ' ' + (y + h - 5) + 'L' + (x + w * .55) + ' ' + (y + 5) +
        'h' + (w * .16) + 'L' + (x + w * .3) + ' ' + (y + h - 5) + 'z', '#dfe6f2', .07) +
        rect(x + w / 2 - 2.5, y, 5, h, '#7d7284');
      var bh2 = h * (blind == null ? .52 : blind);
      s += rect(x + 3, y + 3, w - 6, 9, '#5c5464', 3);
      for (i = 0; i * 6.5 < bh2; i++)
        s += rect(x + 6, y + 13 + i * 6.5, w - 12, 4.4, i % 2 ? '#a79cae' : '#b7adba', 2, .96);
      s += rect(x + 6, y + 13 + bh2, w - 12, 5, '#6c6274', 2.5) +
        line('M' + (x + w - 12) + ' ' + (y + 10) + 'v' + (bh2 + 34), '#cfc6d2', 1.6, .8) +
        circ(x + w - 12, y + 48 + bh2, 3, '#cfc6d2') +
        rect(x - 7, y + h + 3, w + 14, 7, '#6f6377', 3) + rect(x - 7, y + h + 9, w + 14, 5, '#000', 0, .3);
      return s;
    }
    /* Bedside monitor: housing, screen, ECG and SpO2 traces, numbers,
       soft keys and a wall arm. */
    function monitor(x, y, w, h, hr, spo2) {
      var sx = x + 6, sy = y + 6, sw = w - 12, sh = h - 17;
      var s = line('M' + (x + w / 2) + ' ' + (y + h) + 'l-6 20h-20', '#3c3544', 7) +
        rect(x + 3, y + 5, w, h, '#000', 7, .35) +
        rect(x, y, w, h, '#4a4450', 7) + rect(x, y, w, 5, '#7c7484', 4, .8) +
        rect(sx, sy, sw, sh, 'url(#sc' + u + ')', 3) +
        line(pulsePath(sx + 4, sy + sh * .34, sw * .58, sh * .42), '#57e08a', 1.9) +
        line('M' + (sx + 4) + ' ' + (sy + sh * .78) + 'q7-11 13 0t13 0t13 0t13 0', '#4fc6e8', 1.7, .92) +
        txt(sx + sw * .68, sy + sh * .42, hr, '#57e08a', Math.max(10, sh * .34)) +
        txt(sx + sw * .68, sy + sh * .84, spo2, '#4fc6e8', Math.max(9, sh * .28)) +
        path('M' + sx + ' ' + (sy + sh) + 'L' + (sx + sw * .42) + ' ' + sy + 'h' + (sw * .14) +
          'L' + (sx + sw * .2) + ' ' + (sy + sh) + 'z', '#cfe0ea', .08);
      for (i = 0; i < 5; i++) s += rect(x + 10 + i * ((w - 34) / 4), y + h - 8.5, 9, 3.6, '#2c2733', 1.8);
      return s + circ(x + w - 9, y + h - 6.5, 2.6, '#57e08a');
    }
    /* Headwall unit: rail, gas outlets, sockets, nurse call. */
    function headwall(x, y, w) {
      var s = rect(x, y + 4, w, 34, '#000', 5, .3) + rect(x, y, w, 34, '#8d8394', 5) +
        rect(x, y, w, 6, '#b3a8b8', 4) + rect(x + 5, y + 22, w - 10, 5, '#5c5466', 2.5);
      [['#3f9e6b', 14], ['#d8b64a', 34], ['#d9d3da', 54]].forEach(function (q) {
        if (q[1] < w - 8) s += circ(x + q[1], y + 14, 7.5, '#3a3342') +
          circ(x + q[1], y + 14, 5.4, q[0]) + circ(x + q[1], y + 14, 2.2, '#2b2531') +
          ell(x + q[1] - 2, y + 11, 2.4, 1.4, '#fff', .55, -30);
      });
      for (i = 0; i < 3; i++) {
        var px = x + w - 58 + i * 19;
        if (px > x + 66) s += rect(px, y + 7, 13, 14, '#cfc6d2', 2) +
          circ(px + 4, y + 12, 1.5, '#332b3a') + circ(px + 9, y + 12, 1.5, '#332b3a') +
          circ(px + 6.5, y + 17, 1.5, '#332b3a');
      }
      return s;
    }
    /* IV pole with bag, drip chamber, line and pump. */
    function ivPole(x, top, flip) {
      var d = flip ? -1 : 1, bx = x + d * 4;
      return ell(x, 438, 30, 6, '#000', .3) +
        line('M' + x + ' ' + top + 'v' + (424 - top), 'url(#mt' + u + ')', 4.5) +
        line('M' + (x - 17) + ' ' + (top + 4) + 'q17-9 34 0', '#a79cae', 3.4) +
        line('M' + (x - 17) + ' ' + (top + 4) + 'q-3 7 2 10M' + (x + 17) + ' ' + (top + 4) + 'q3 7-2 10', '#a79cae', 3) +
        /* translucent bag with fluid level, label and ports */
        path('M' + (bx - 15) + ' ' + (top + 16) + 'q0-6 7-7h16q7 1 7 7l2 46q0 9-9 11h-16q-9-2-9-11z', '#c8ccd2', .88) +
        path('M' + (bx - 12) + ' ' + (top + 34) + 'h26l1 28q0 7-7 8h-14q-7-1-7-8z', '#9fb4bc', .75) +
        line('M' + (bx - 12) + ' ' + (top + 34) + 'h26', '#e4ecee', 2, .8) +
        rect(bx - 9, top + 40, 18, 15, '#e6e1e6', 1.5, .92) +
        line('M' + (bx - 6) + ' ' + (top + 45) + 'h12M' + (bx - 6) + ' ' + (top + 50) + 'h9', '#7d7284', 1.6) +
        line('M' + (bx - 12) + ' ' + (top + 18) + 'q-2 24 1 48', '#fff', 3, .5) +
        rect(bx - 3, top + 72, 6, 9, '#8d8394', 2) +
        rect(bx - 4.5, top + 82, 9, 17, '#c8ccd2', 3.5, .9) +
        rect(bx - 3.5, top + 92, 7, 6, '#9fb4bc', 2) +
        line('M' + bx + ' ' + (top + 99) + 'q' + (d * 16) + ' 46 ' + (d * 6) + ' 96q' + (-d * 8) + ' 42 ' + (d * 14) + ' 76', '#c9cdd2', 1.8, .75) +
        /* pump clamped to the pole */
        rect(x - 19, top + 132, 40, 48, '#000', 6, .3) +
        rect(x - 21, top + 129, 40, 48, '#a79cae', 6) +
        rect(x - 21, top + 129, 40, 7, '#c9c0cc', 5) +
        rect(x - 16, top + 140, 30, 16, 'url(#sc' + u + ')', 2.5) +
        txt(x - 12, top + 152, '125', '#7fe0b0', 10) +
        circ(x - 11, top + 166, 3.4, '#4c4454') + circ(x + 1, top + 166, 3.4, '#4c4454') +
        circ(x + 12, top + 166, 3.4, '#3f9e6b') +
        /* five-star base with casters */
        line('M' + x + ' 424l-27 9M' + x + ' 424l27 9M' + x + ' 424l-12 13M' + x + ' 424l13 13', '#5c5466', 4.5) +
        circ(x - 28, 436, 5, '#2b2531') + circ(x + 28, 436, 5, '#2b2531') +
        circ(x - 13, 440, 5, '#2b2531') + circ(x + 14, 440, 5, '#2b2531');
    }
    /* Hospital bed seen from the side: headboard, mattress, pillow,
       folded blanket, side rail, lift base and casters. */
    function bed(x, y, w) {
      var s = ell(x + w / 2, y + 128, w * .52, 9, '#000', .34) +
        rect(x, y - 34, 13, 86, '#6f6377', 6) + rect(x + 2.5, y - 30, 8, 78, '#8d8094', 4) +
        rect(x + w - 11, y - 14, 11, 66, '#6f6377', 6) +
        /* deck and mattress in slight perspective */
        path('M' + (x + 8) + ' ' + y + 'L' + (x + w - 4) + ' ' + (y - 9) + 'l8 10L' + (x + 16) + ' ' + (y + 12) + 'z', '#e3dce2') +
        path('M' + (x + 16) + ' ' + (y + 12) + 'L' + (x + w + 4) + ' ' + (y + 1) + 'v13L' + (x + 16) + ' ' + (y + 26) + 'z', '#a79cae') +
        line('M' + (x + 16) + ' ' + (y + 12) + 'L' + (x + w + 4) + ' ' + (y + 1), '#6c6274', 2, .7) +
        /* sheet folds */
        line('M' + (x + 58) + ' ' + (y + 4) + 'q10 5 22 3M' + (x + 34) + ' ' + (y + 9) + 'q12 4 24 2', '#b3a8b8', 2, .8) +
        /* pillow with seam and shadow */
        path('M' + (x + 14) + ' ' + (y - 2) + 'q-3-17 12-20l34-4q14 0 15 10q1 12-12 14l-36 4q-12 1-13-4z', '#f0eaf0') +
        path('M' + (x + 18) + ' ' + (y - 5) + 'q0-13 11-15l30-3q10 0 11 7', '#fff', .0) +
        line('M' + (x + 19) + ' ' + (y - 4) + 'q-1-13 10-15l32-4q10 0 11 8', '#c4b8c6', 2) +
        line('M' + (x + 30) + ' ' + (y - 16) + 'q6 6 4 13', '#c4b8c6', 2, .8) +
        /* folded teal blanket over the foot half */
        path('M' + (x + w * .46) + ' ' + (y - 3) + 'L' + (x + w - 2) + ' ' + (y - 10) + 'l9 11v22q-4 6-12 6L' +
          (x + w * .5) + ' ' + (y + 34) + 'q-7 0-7-8z', '#35655f') +
        path('M' + (x + w * .46) + ' ' + (y - 3) + 'L' + (x + w - 2) + ' ' + (y - 10) + 'l9 11L' +
          (x + w * .5) + ' ' + (y + 8) + 'z', '#447a72') +
        line('M' + (x + w * .5) + ' ' + (y + 8) + 'L' + (x + w + 7) + ' ' + (y + 1), '#e3dce2', 4, .9) +
        line('M' + (x + w * .62) + ' ' + (y + 8) + 'q3 12 1 24M' + (x + w * .8) + ' ' + (y + 5) + 'q3 12 1 23', '#274d48', 2.6, .8) +
        /* side rail */
        line('M' + (x + 26) + ' ' + (y - 26) + 'h' + (w * .52), '#b7adba', 5) +
        line('M' + (x + 26) + ' ' + (y - 8) + 'h' + (w * .52), '#8d8094', 4);
      for (i = 0; i < 6; i++)
        s += line('M' + (x + 30 + i * w * .1) + ' ' + (y - 26) + 'v20', '#9b8fa2', 3.6);
      return s +
        /* lift columns, base and casters */
        rect(x + 30, y + 28, 14, 52, 'url(#mt' + u + ')', 3) +
        rect(x + w - 44, y + 24, 14, 56, 'url(#mt' + u + ')', 3) +
        path('M' + (x + 18) + ' ' + (y + 92) + 'h' + (w - 26) + 'l8 12H' + (x + 10) + 'z', '#4c4454') +
        rect(x + 10, y + 100, w - 8, 7, '#332b3a', 3) +
        circ(x + 26, y + 118, 10, '#241d2b') + circ(x + 26, y + 118, 4.5, '#6c6274') +
        circ(x + w - 18, y + 118, 10, '#241d2b') + circ(x + w - 18, y + 118, 4.5, '#6c6274') +
        line('M' + (x + w * .7) + ' ' + (y + 30) + 'q14 26 6 58', '#241d2b', 2.6, .8);
    }
    /* Bedside cabinet with drawer, door and a water cup. */
    function cabinet(x, y, w, h) {
      return ell(x + w / 2, y + h + 8, w * .58, 6, '#000', .32) +
        rect(x - 3, y - 6, w + 6, 9, '#8a7a74', 3) + rect(x, y, w, h, '#6b5d63', 3) +
        rect(x, y, 7, h, '#fff', 0, .1) + rect(x + w - 9, y, 9, h, '#000', 0, .24) +
        rect(x + 6, y + 8, w - 12, h * .3, '#7a6a6e', 3) +
        rect(x + 6, y + h * .42, w - 12, h * .5, '#756468', 3) +
        line('M' + (x + w / 2 - 11) + ' ' + (y + h * .2) + 'h22', '#c9c4cf', 4) +
        line('M' + (x + w - 14) + ' ' + (y + h * .52) + 'v16', '#c9c4cf', 4) +
        circ(x + 10, y + h + 5, 5, '#241d2b') + circ(x + w - 10, y + h + 5, 5, '#241d2b') +
        /* tissue box and cup on top */
        rect(x + 6, y - 20, 26, 14, '#7d8b9a', 2) +
        path('M' + (x + 14) + ' ' + (y - 20) + 'q3-10 7-11q2 6 6 5q-1 5-4 6z', '#ece6ec') +
        path('M' + (x + w - 18) + ' ' + (y - 22) + 'h13l-2 16h-9z', '#c8ccd2', .92) +
        line('M' + (x + w - 9) + ' ' + (y - 22) + 'l5-12', '#d8d2da', 2.4);
    }
    function clock(x, y, r) {
      var s = circ(x + 2, y + 3, r, '#000', .3) + circ(x, y, r, '#3a3342') + circ(x, y, r - 3, '#ddd6dc');
      for (i = 0; i < 12; i++) {
        var a = i * Math.PI / 6;
        s += line('M' + n(x + Math.sin(a) * (r - 7)) + ' ' + n(y - Math.cos(a) * (r - 7)) +
          'L' + n(x + Math.sin(a) * (r - 4.5)) + ' ' + n(y - Math.cos(a) * (r - 4.5)), '#4c4454', i % 3 ? 1.4 : 2.4);
      }
      return s + line('M' + x + ' ' + y + 'L' + (x - r * .42) + ' ' + (y - r * .3), '#2b2531', 3) +
        line('M' + x + ' ' + y + 'L' + (x + r * .18) + ' ' + (y - r * .72), '#2b2531', 2.2) +
        line('M' + x + ' ' + y + 'L' + (x + r * .62) + ' ' + (y + r * .3), '#b0524e', 1.4) +
        circ(x, y, 2.2, '#2b2531');
    }
    /* Whiteboard with faint marker writing and a tray. */
    function whiteboard(x, y, w, h) {
      var s = rect(x + 3, y + 4, w, h, '#000', 3, .3) + rect(x, y, w, h, '#8d8794', 3) +
        rect(x + 4, y + 4, w - 8, h - 8, '#d5d0d6') +
        path('M' + (x + 4) + ' ' + (y + h - 4) + 'L' + (x + w * .5) + ' ' + (y + 4) + 'h10L' +
          (x + w * .24) + ' ' + (y + h - 4) + 'z', '#fff', .16);
      for (i = 0; i < 6; i++)
        s += line('M' + (x + 10) + ' ' + (y + 15 + i * 12) + 'q8-3 15 0t15 0' +
          (i % 2 ? '' : 't13 0'), i === 0 ? '#8a4a5e' : '#4a5a74', 2, .75);
      return s + rect(x + 6, y + h + 1, w - 12, 4, '#6c6674', 2) +
        rect(x + 12, y + h - 3, 16, 4, '#4a5a74', 2) + rect(x + w - 30, y + h - 4, 14, 6, '#5c5466', 2);
    }
    function sanitizer(x, y) {
      return rect(x + 2, y + 3, 20, 34, '#000', 5, .3) + rect(x, y, 20, 34, '#c4bcc6', 5) +
        rect(x + 3, y + 6, 14, 13, '#7d9aa4', 2) + rect(x + 6, y + 34, 8, 6, '#6c6274', 2) +
        line('M' + (x + 5) + ' ' + (y + 24) + 'h10M' + (x + 5) + ' ' + (y + 28) + 'h8', '#8d8094', 1.8);
    }
    var s = '';
    if (kind === 'clinic') {
      s = room(c1) + windowUnit(9, 46, 72, 150, .5) + clock(104, 64, 16) +
        headwall(196, 138, 118) + monitor(232, 48, 82, 64, '72', '98') +
        whiteboard(252, 192, 62, 84) + sanitizer(222, 196) + rail(306) +
        ivPole(86, 74, 0) + bed(-10, 316, 172) + cabinet(262, 322, 54, 96);
    } else if (kind === 'monitor' || kind === 'hall') {
      if (kind === 'monitor') {
        s = room(c1) + headwall(4, 150, 112) + headwall(204, 150, 112) +
          monitor(6, 52, 92, 74, '68', '99') + monitor(222, 52, 92, 74, '81', '97') +
          clock(160, 58, 15) + rail(312) +
          /* syringe pump stack, left */
          line('M44 196v228', 'url(#mt' + u + ')', 5);
        for (i = 0; i < 3; i++) {
          var py = 202 + i * 46;
          s += rect(8, py + 3, 76, 40, '#000', 6, .3) + rect(6, py, 76, 40, '#a79cae', 6) +
            rect(6, py, 76, 7, '#c9c0cc', 5) + rect(12, py + 11, 34, 17, 'url(#sc' + u + ')', 2.5) +
            txt(16, py + 24, ['5.0', '12', '0.8'][i], '#7fe0b0', 11) +
            rect(50, py + 13, 26, 8, '#d5d8dc', 4, .95) + rect(50, py + 14.5, 17, 5, '#9fb4bc', 2.5) +
            circ(18, py + 34, 3, '#4c4454') + circ(30, py + 34, 3, '#4c4454') + circ(70, py + 33, 3.2, '#3f9e6b');
        }
        s += line('M44 424l-26 10M44 424l26 10', '#5c5466', 4.5) +
          circ(17, 438, 5.5, '#241d2b') + circ(71, 438, 5.5, '#241d2b') +
          /* ventilator, right: screen, bellows, corrugated circuit */
          rect(238, 206, 78, 58, '#4a4450', 7) + rect(244, 212, 66, 40, 'url(#sc' + u + ')', 3) +
          line('M248 240q8-20 16-20q7 0 7 20q8-20 15-20q7 0 7 20', '#e8c48d', 2) +
          line('M248 248h58', '#3d5a66', 1.6) + txt(288, 226, '14', '#e8c48d', 11) +
          rect(246, 270, 62, 74, '#8d8394', 6) + rect(254, 278, 28, 52, '#c8ccd2', 4, .9);
        for (i = 0; i < 7; i++) s += line('M256 ' + (284 + i * 7) + 'h24', '#8d97a0', 2.4);
        s += circ(296, 292, 9, '#4c4454') + circ(296, 292, 4, '#c9c4cf') +
          line('M296 270q26-16 22-52', '#c8ccd2', 6, .9) +
          line('M296 270q26-16 22-52', '#7d8790', 6, .55) +
          rect(240, 348, 74, 10, '#4c4454', 4) + line('M258 358v58M300 358v58', '#5c5466', 6) +
          circ(258, 424, 8, '#241d2b') + circ(300, 424, 8, '#241d2b') +
          bed(58, 356, 150);
      } else {
        /* Corridor in one-point perspective. */
        s = rect(0, 0, 320, 480, 'url(#bg' + u + ')') + rect(0, 0, 320, 480, c1, 0, .3) +
          path('M0 0h320L232 74H88z', '#2e2836') +
          path('M0 480l88-126h144l88 126z', 'url(#fl' + u + ')') +
          path('M0 0l88 74v280L0 480z', '#4a3f52') + path('M320 0l-88 74v280l88 126z', '#403646') +
          rect(88, 74, 144, 280, '#554a5e') +
          /* far doors and exit sign */
          rect(128, 150, 64, 204, '#3a3044') + rect(134, 156, 24, 198, '#6b5d6e') +
          rect(162, 156, 24, 198, '#645668') +
          rect(139, 172, 14, 62, 'url(#gl' + u + ')') + rect(167, 172, 14, 62, 'url(#gl' + u + ')') +
          line('M136 268h20M164 268h20', '#c9c4cf', 4) +
          rect(140, 116, 40, 16, '#1d3326', 3) + txt(148, 128, 'EXIT', '#57e08a', 10) +
          clock(104, 108, 12);
        /* ceiling lights shrinking to the vanishing point */
        [[118, 4, 84, 14], [134, 30, 52, 10], [146, 50, 28, 7]].forEach(function (q) {
          s += path('M' + q[0] + ' ' + q[1] + 'h' + q[2] + 'l10 ' + q[3] + 'H' + (q[0] - 10) + 'z', '#efe6d2') +
            ell(160, q[1] + q[3] + 8, q[2] * .7, 10, '#ffe0bd', .12);
        });
        /* side doors, handrails, floor tiles */
        [0, 1].forEach(function (side) {
          var m = side ? 1 : -1;
          function X(o) { return n(160 + m * o); }
          s += path('M' + X(160) + ' 74L' + X(112) + ' 108v238L' + X(160) + ' 402z', '#5d4f60') +
            path('M' + X(152) + ' 96L' + X(120) + ' 122v118L' + X(152) + ' 268z', 'url(#gl' + u + ')') +
            line('M' + X(158) + ' 286L' + X(116) + ' 272', '#c9c4cf', 5) +
            path('M' + X(104) + ' 122L' + X(80) + ' 140v196L' + X(104) + ' 360z', '#55475a') +
            path('M' + X(98) + ' 146L' + X(85) + ' 158v84L' + X(98) + ' 256z', 'url(#gl' + u + ')') +
            line('M' + X(160) + ' 318L' + X(72) + ' 292', '#7e6a72', 8) +
            line('M' + X(160) + ' 312L' + X(72) + ' 288', '#c4a9ae', 3) +
            line('M' + X(160) + ' 420L' + X(72) + ' 348', '#241d2b', 9);
        });
        for (i = -3; i <= 3; i++)
          s += line('M' + (160 + i * 20) + ' 354L' + (160 + i * 76) + ' 480', '#17131c', 1.8, .55);
        [372, 398, 434].forEach(function (y) {
          var w2 = 72 + (y - 354) * .7;
          s += line('M' + n(160 - w2) + ' ' + y + 'h' + n(w2 * 2), '#17131c', 1.8, .5);
        });
        s += sanitizer(288, 196) + rect(6, 176, 30, 44, '#332b3a', 3) +
          rect(10, 180, 22, 36, '#7d8b9a') + line('M14 190h14M14 198h14M14 206h10', '#3d4a58', 2);
      }
    } else if (kind === 'lab') {
      s = room(c1);
      /* wall cabinets with frosted glass, both sides */
      [4, 228].forEach(function (x) {
        s += rect(x, 42, 88, 104, '#3c3544', 4) + rect(x + 4, 46, 38, 96, '#5d6a72', 2) +
          rect(x + 46, 46, 38, 96, '#55636c', 2);
        for (i = 0; i < 3; i++) {
          s += line('M' + (x + 6) + ' ' + (78 + i * 32) + 'h76', '#2e2836', 3.5);
          for (j = 0; j < 6; j++)
            s += rect(x + 10 + j * 13, 58 + i * 32 - ((j + i) % 3) * 3, 8, 18 + ((j + i) % 3) * 3,
              ['#8aa4ac', '#a8b0a0', '#9a8fa8', '#b0a294'][(j + i) % 4], 2, .9) +
              rect(x + 12 + j * 13, 54 + i * 32 - ((j + i) % 3) * 3, 4, 5, '#3c3544');
        }
        s += line('M' + (x + 40) + ' 86v18M' + (x + 49) + ' 86v18', '#c9c4cf', 3.4) +
          rect(x, 146, 88, 6, '#efe6d2', 3, .9) + ell(x + 44, 164, 52, 12, '#ffe0bd', .12);
      });
      /* bench: worktop, cabinets, sink and gooseneck tap */
      s += rect(0, 322, 320, 12, '#2e2a33') + rect(0, 318, 320, 6, '#7d8790') +
        rect(0, 318, 320, 2, '#c8ccd2', 0, .8) + rect(4, 334, 312, 92, '#4c4654');
      for (i = 0; i < 5; i++) {
        var cx = 10 + i * 62;
        s += rect(cx, 340, 54, 26, '#5a5364', 3) + rect(cx, 372, 54, 48, '#554e5e', 3) +
          line('M' + (cx + 16) + ' ' + 350 + 'h22', '#c9c4cf', 3.6) +
          line('M' + (cx + 47) + ' 382v14', '#c9c4cf', 3.6);
      }
      s += line('M286 318v-44q0-16-16-16q-14 0-14 13', 'url(#mt' + u + ')', 5.5) +
        rect(250, 268, 11, 9, '#6c6674', 3) + circ(286, 300, 6, '#6c6674') +
        /* microscope, left */
        ell(42, 320, 34, 5, '#000', .35) +
        path('M14 318q0-10 12-11h34q12 1 12 11z', '#332e3a') +
        line('M58 310q10-34 2-66', '#3c3544', 11) +
        rect(8, 282, 58, 7, '#241f2b', 3) + rect(26, 277, 24, 5, '#c8ccd2', 1.5, .9) +
        line('M34 252l16-30', '#4c4454', 13) + line('M50 222l9-14', '#2b2531', 9) +
        circ(62, 205, 6.5, '#17131c') + circ(34, 258, 9, '#3c3544') +
        line('M28 262l-4 14M38 264l2 14M46 260l8 11', 'url(#mt' + u + ')', 5) +
        circ(66, 292, 8, '#241f2b') + circ(66, 292, 3.5, '#6c6274') +
        /* centrifuge, right */
        rect(232, 276, 66, 42, '#000', 9, .3) + rect(230, 272, 66, 42, '#9b93a2', 9) +
        path('M230 282q33-14 66 0v-4q0-6-8-7h-50q-8 1-8 7z', '#b7adba') +
        rect(276, 292, 15, 11, 'url(#sc' + u + ')', 2) + circ(248, 298, 7, '#4c4454') +
        circ(248, 298, 2.6, '#c9c4cf') + line('M234 286h58', '#6c6274', 2.4, .8);
      /* tube racks with capped sample tubes */
      [84, 196].forEach(function (x, k) {
        s += rect(x, 300, 52, 18, k ? '#5a6a74' : '#6e5a68', 3) +
          rect(x, 296, 52, 7, '#332b3a', 3);
        for (i = 0; i < 6; i++) {
          var tx = x + 5 + i * 8.4, cap = ['#7a4a68', '#4a6a8a', '#8a6a3a', '#4a7a62', '#6a4a7a', '#8a4a4a'][(i + k * 2) % 6];
          s += rect(tx, 272, 6.4, 30, '#c8ccd2', 3, .92) +
            rect(tx + 1, 284 + (i % 3) * 3, 4.4, 16 - (i % 3) * 3, i % 2 ? '#7a3a3e' : '#c0a878', 2, .9) +
            rect(tx - .8, 266, 8, 8, cap, 2);
        }
      });
      s += clock(160, 62, 15) + sanitizer(206, 190) +
        rect(96, 176, 44, 58, '#332b3a', 3) + rect(100, 180, 36, 50, '#a8b4ac') +
        line('M105 192h26M105 202h26M105 212h18', '#42524a', 2.4) +
        circ(118, 186, 4, '#3f6b52');
    } else if (kind === 'library') {
      s = rect(0, 0, 320, 480, '#33263a') + path('M0 0h320l-26 28H26z', '#241a2a') +
        path('M112 4h96l13 16H99z', '#efe6d2', .92) + ell(160, 30, 100, 18, '#ffe0bd', .13);
      /* full-height stacks: uprights, shelves, muted cloth spines */
      var spines = ['#5e4258', '#6e4a42', '#42526e', '#3f5c50', '#6a5a3a', '#54405e', '#704a52', '#3a4a5e'];
      [0, 82, 164, 240].forEach(function (x, bay) {
        var w = bay === 3 ? 80 : 80;
        s += rect(x, 28, w, 338, 'url(#wd' + u + ')') + rect(x + 5, 34, w - 10, 326, '#241a20');
        for (i = 0; i < 5; i++) {
          var sy = 40 + i * 66;
          s += rect(x + 5, sy + 54, w - 10, 7, 'url(#wd' + u + ')') +
            rect(x + 5, sy + 54, w - 10, 2, '#8a6a4c', 0, .8);
          var bx = x + 9;
          for (j = 0; bx < x + w - 14; j++) {
            var bw3 = 6 + ((j * 7 + i * 3 + bay) % 6), bh3 = 42 + ((j * 11 + i * 5) % 12);
            if ((j + i + bay) % 11 === 7) { bx += 7; continue; }
            s += rect(bx, sy + 54 - bh3, bw3, bh3, spines[(j + i * 3 + bay) % 8], 1.5) +
              rect(bx, sy + 54 - bh3, 2, bh3, '#fff', 0, .12) +
              line('M' + (bx + 1.5) + ' ' + (sy + 62 - bh3) + 'h' + (bw3 - 3), '#c8b48a', 1.6, .85) +
              line('M' + (bx + 1.5) + ' ' + (sy + 46) + 'h' + (bw3 - 3), '#c8b48a', 1.4, .7);
            bx += bw3 + 1.4;
          }
        }
        s += rect(x, 28, 6, 338, 'url(#wd' + u + ')') + rect(x + w - 6, 28, 6, 338, 'url(#wd' + u + ')');
      });
      s += rect(0, 366, 320, 114, 'url(#fl' + u + ')');
      for (i = -4; i <= 4; i++)
        s += line('M' + (160 + i * 36) + ' 366L' + (160 + i * 74) + ' 480', '#17131c', 1.6, .5);
      [388, 416, 448].forEach(function (y) { s += line('M0 ' + y + 'h320', '#17131c', 1.6, .45); });
      /* reading table and brass lamp at the left edge */
      s += ell(40, 442, 52, 7, '#000', .35) +
        path('M-6 356h86l10 12H-6z', '#6a4e38') + rect(-6, 366, 96, 7, '#423023') +
        rect(6, 373, 9, 62, '#4c382a') + rect(70, 373, 9, 62, '#4c382a') +
        rect(16, 340, 34, 9, '#54405e', 2) + rect(19, 332, 30, 9, '#3f5c50', 2) +
        path('M52 356q14-8 28-2v6q-14-5-28 1z', '#ddd6dc') +
        line('M86 356v-52q0-12-12-14', '#8a7248', 4.5) +
        path('M52 292q22-12 34 2l-6 12H58z', '#2f4a42') +
        ell(69, 308, 24, 7, '#ffe0bd', .9) + ell(69, 330, 40, 20, '#ffe0bd', .14) +
        /* book cart, right */
        rect(262, 318, 54, 7, '#5c5466', 3) + rect(262, 366, 54, 7, '#5c5466', 3) +
        line('M266 306v112M312 306v112', 'url(#mt' + u + ')', 5);
      for (i = 0; i < 6; i++)
        s += rect(268 + i * 8, 282 - (i % 3) * 3, 6.5, 36 + (i % 3) * 3, spines[i % 8], 1.5) +
             rect(268 + i * 8, 334 - (i % 2) * 4, 6.5, 32 + (i % 2) * 4, spines[(i + 3) % 8], 1.5);
      s += circ(270, 428, 8, '#241d2b') + circ(308, 428, 8, '#241d2b');
    } else if (kind === 'garden') {
      /* Hospital courtyard at dusk: facade, planters, bench, pavers. */
      s = '<defs><linearGradient id="sky' + u + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#2b3350"/><stop offset=".62" stop-color="#5a4a5e"/>' +
        '<stop offset="1" stop-color="#a8745e"/></linearGradient></defs>' +
        rect(0, 0, 320, 240, 'url(#sky' + u + ')') +
        rect(0, 62, 320, 178, '#463c4a') + rect(0, 62, 320, 8, '#5d5062');
      for (i = 0; i < 8; i++) for (j = 0; j < 3; j++) {
        var wx = 12 + i * 39, wy = 84 + j * 52, lit = (i * 3 + j * 5) % 4;
        s += rect(wx, wy, 26, 36, '#241d2b', 2) +
          rect(wx + 3, wy + 3, 20, 30, lit ? '#c9a06a' : '#232c42') +
          (lit ? rect(wx + 3, wy + 3, 20, 12, '#8a7a68', 0, .8) : '') +
          line('M' + (wx + 13) + ' ' + wy + 'v36', '#241d2b', 3);
      }
      s += rect(0, 240, 320, 240, '#2c332c') +
        path('M96 480l34-196h60l34 196z', '#57505a');
      for (i = 0; i < 7; i++) {
        var py2 = 300 + i * 28, pw = 34 + i * 7;
        s += line('M' + (160 - pw) + ' ' + py2 + 'h' + (pw * 2), '#332e38', 2.4, .8);
      }
      s += line('M160 284v196', '#332e38', 2.4, .7);
      /* shrubs: layered muted foliage, not lollipop plants */
      function shrub(x, y, w, h, seed) {
        var out = ell(x, y + h, w * .55, 8, '#000', .3);
        for (var k = 0; k < 78; k++) {
          var a = (k * 137 + seed * 40) % 360 * Math.PI / 180;
          var rr = .25 + ((k * 29 + seed) % 70) / 100;
          var lx = x + Math.cos(a) * w * .48 * rr, ly = y + h * .5 + Math.sin(a) * h * .48 * rr;
          out += ell(lx, ly, 6.5 + (k % 5) * 1.5, 3.6 + (k % 3) * 1.2,
            ['#1d2c22', '#243628', '#2b4030', '#22342a', '#314632'][k % 5], .97, (k * 47) % 150 - 75);
        }
        for (var k2 = 0; k2 < 14; k2++)
          out += ell(x - w * .34 + (k2 * 23 + seed * 7) % (w * .68), y + 8 + (k2 * 17) % (h * .5),
            5, 2.8, '#46583e', .75, (k2 * 61) % 120 - 60);
        return out;
      }
      s += shrub(38, 238, 104, 92, 3) + shrub(286, 232, 108, 98, 7) +
        shrub(96, 286, 74, 62, 11) + shrub(232, 290, 72, 60, 5) +
        /* small tree, left */
        line('M34 330q4-70-2-128', '#3a2e28', 9) +
        line('M32 240q-22-24-30-52M32 228q20-28 38-40M31 206q-4-30 6-52', '#3a2e28', 5) +
        shrub(36, 108, 118, 104, 13) +
        /* bench and lamp posts */
        line('M238 356h76M238 372h76M238 392h76', '#5d4632', 7) +
        line('M246 348v74M306 348v74', '#2b2531', 6) +
        line('M240 398h72', '#6a5138', 8) +
        line('M104 392V238', '#241d2b', 5) + path('M92 238h24l-4-16H96z', '#241d2b') +
        ell(104, 232, 9, 6, '#ffe0bd') + ell(104, 246, 34, 26, '#ffe0bd', .16) +
        line('M222 380V252', '#241d2b', 4.5) + path('M212 252h20l-3-13h-14z', '#241d2b') +
        ell(222, 247, 7.5, 5, '#ffe0bd') + ell(222, 260, 28, 20, '#ffe0bd', .14) +
        rect(0, 404, 96, 16, '#4a4250', 3) + rect(228, 404, 92, 16, '#4a4250', 3);
    } else {
      /* Dawn or night through the ward window: frame and mullions in
         front of a layered skyline, sill and floor inside. */
      var dawn = kind === 'dawn';
      s = '<defs><linearGradient id="sky' + u + '" x1="0" y1="0" x2="0" y2="1">' +
        (dawn
          ? '<stop offset="0" stop-color="#3a3a5e"/><stop offset=".52" stop-color="#8a5a62"/>' +
            '<stop offset=".8" stop-color="#d8906a"/><stop offset="1" stop-color="#eeb083"/>'
          : '<stop offset="0" stop-color="#10182c"/><stop offset=".65" stop-color="#1e2742"/>' +
            '<stop offset="1" stop-color="#3a3a50"/>') +
        '</linearGradient></defs>' + rect(0, 0, 320, 480, '#38303f') +
        rect(14, 26, 292, 322, 'url(#sky' + u + ')') +
        (dawn ? ell(212, 318, 130, 44, '#ffd9a8', .5) + ell(212, 326, 62, 20, '#fff0d0', .65)
              : ell(262, 74, 46, 30, '#cdd8ee', .1));
      if (!dawn) for (i = 0; i < 40; i++)
        s += circ(24 + (i * 53) % 272, 38 + (i * 29) % 150, .9 + (i % 3) * .5, '#dfe6f2', .35 + (i % 4) * .16);
      /* cloud banks */
      [[70, 92, 120], [226, 66, 140], [120, 158, 170], [262, 196, 110]].forEach(function (q, k) {
        s += ell(q[0], q[1], q[2] / 2, 9, dawn ? '#6a4a5e' : '#232c46', .42) +
             ell(q[0] + 18, q[1] - 7, q[2] / 3.2, 8, dawn ? '#7a5464' : '#28324e', .46) +
             ell(q[0] - 8, q[1] + 6, q[2] / 2.4, 5, dawn ? '#c98a72' : '#2e3854', .34);
      });
      /* two skyline layers with lit windows */
      [[ '#2c2c44', 196, .8], ['#191626', 238, 1]].forEach(function (layer, li) {
        for (i = 0; i < 9; i++) {
          var bw4 = 30 + ((i * 17 + li * 9) % 18), bx2 = 8 + i * 36 - li * 10;
          var bh4 = 348 - layer[1] - ((i * 43 + li * 27) % 74);
          s += rect(bx2, 348 - bh4, bw4, bh4, layer[0], 0, layer[2]) +
            rect(bx2 + bw4 * .3, 340 - bh4, bw4 * .34, 9, layer[0], 0, layer[2]);
          for (j = 0; j < 22; j++)
            if ((i * 7 + j * 5 + li) % 4)
              s += rect(bx2 + 4 + (j % 4) * (bw4 / 4.2), 356 - bh4 + Math.floor(j / 4) * 15,
                3.4, 5, dawn && li ? '#e8c48d' : '#e8c48d', 0, li ? .9 : .55);
        }
      });
      s += rect(14, 26, 292, 322, 'none') +
        /* frame, mullions, reflection, blinds at one side */
        path('M14 348L150 26h34L74 348z', '#dfe6f2', .06) +
        rect(6, 18, 308, 338, 'none') +
        '<rect x="8" y="20" width="304" height="334" fill="none" stroke="#4c4254" stroke-width="11"/>' +
        line('M110 26v322M212 26v322M14 150h292', '#4c4254', 7) +
        line('M110 26v322M212 26v322', '#7d7284', 2, .7) +
        rect(14, 26, 292, 13, '#5c5464', 3);
      for (i = 0; i < 7; i++)
        s += rect(16, 42 + i * 7, 90, 4.6, i % 2 ? '#a79cae' : '#b7adba', 2, .96);
      s += rect(0, 354, 320, 12, '#6f6377') + rect(0, 364, 320, 6, '#000', 0, .35) +
        rect(0, 370, 320, 110, 'url(#fl' + u + ')');
      for (i = -4; i <= 4; i++)
        s += line('M' + (160 + i * 36) + ' 370L' + (160 + i * 74) + ' 480', '#17131c', 1.6, .5);
      [392, 420, 452].forEach(function (y) { s += line('M0 ' + y + 'h320', '#17131c', 1.6, .45); });
      s += path('M60 370h180l34 110H26z', dawn ? '#eeb083' : '#8a9ac0', dawn ? .13 : .07) +
        /* radiator under the window and a chair at the edge */
        rect(226, 384, 82, 52, '#7d7284', 6);
      for (i = 0; i < 9; i++) s += rect(232 + i * 8.6, 388, 4.6, 44, '#5c5466', 2.3);
      s += line('M238 436v14M298 436v14', '#4c4454', 5) +
        path('M8 372q26-8 44 2l4 44H12z', '#4a5a62') + rect(6, 414, 58, 13, '#55666e', 6) +
        line('M14 427l-4 34M56 427l6 34', '#332e38', 6);
    }
    return defs + s +
      '<rect width="320" height="480" fill="url(#vig' + u + ')"/>' +
      '<ellipse cx="160" cy="458" rx="94" ry="11" fill="#000" opacity=".42"/>' +
      '<ellipse cx="160" cy="456" rx="62" ry="7" fill="#000" opacity=".35"/>';
  }
  /* Answer effects are light, not confetti: a key light, backlight,
     window light, monitor glow or a spotlight, in the item colours.
     Shop ids and prices are unchanged. */
  function effectSVG(item, u) {
    var id = 'fx' + u;
    function glow(cx, cy, r, c, o) {
      return '<defs><radialGradient id="' + id + c.replace('#', '') + '">' +
        '<stop offset="0" stop-color="' + c + '" stop-opacity="' + o + '"/>' +
        '<stop offset=".55" stop-color="' + c + '" stop-opacity="' + (o * .38) + '"/>' +
        '<stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient></defs>' +
        '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + (r * 1.25) +
        '" fill="url(#' + id + c.replace('#', '') + ')"/>';
    }
    if (item.art === 'rings')
      return glow(160, 238, 132, item.c1, .34) + glow(160, 452, 104, item.c2, .16);
    if (item.art === 'burst')
      return '<path d="M0 40h118L238 480H40z" fill="' + item.c1 + '" opacity=".13"/>' +
        '<path d="M0 96h74L168 480H84z" fill="' + item.c2 + '" opacity=".1"/>' +
        glow(72, 150, 118, item.c1, .3);
    if (item.art === 'confetti')
      return '<path d="M104 0h112l52 480H52z" fill="' + item.c1 + '" opacity=".1"/>' +
        glow(160, 120, 128, item.c1, .26) + glow(160, 456, 110, item.c2, .14);
    if (item.art === 'geo')
      return glow(292, 170, 112, item.c1, .32) + glow(30, 330, 92, item.c2, .15) +
        '<path d="M320 120L196 480h124z" fill="' + item.c1 + '" opacity=".08"/>';
    if (item.art === 'pulse')
      return glow(288, 150, 118, item.c1, .36) + glow(160, 458, 116, item.c1, .18) +
        '<path d="M320 96L206 480h114z" fill="' + item.c1 + '" opacity=".1"/>';
    if (item.art === 'stars')
      return '<path d="M126 0h68l76 480H50z" fill="' + item.c1 + '" opacity=".16"/>' +
        '<path d="M142 0h36l44 480H98z" fill="#fff2dc" opacity=".1"/>' +
        glow(160, 210, 124, item.c1, .3) + glow(160, 458, 108, item.c2, .18);
    /* default: a soft rose key light from the upper left */
    return glow(66, 128, 126, item.c1, .3) + glow(286, 300, 96, item.c2, .13) +
      '<path d="M0 30h92L196 480H30z" fill="' + item.c1 + '" opacity=".07"/>';
  }
  function topDetail(item, u, garment) {
    if (item.art === 'pulse' || item.art === 'monitor')
      return '<path d="' + pulsePath(112,196,96,34) + '" fill="none" stroke="' + item.c2 + '" stroke-width="3.4" stroke-linejoin="round"/>' +
             (item.art === 'monitor' ? '<rect x="108" y="166" width="104" height="52" rx="9" fill="none" stroke="' + item.c2 + '" stroke-width="2" opacity=".65"/>' : '');
    if (item.art === 'geo') return '<clipPath id="tc' + u + '"><path d="' + (garment || 'M104 118q56-18 112 0l10 132q-66 14-132 0z') + '"/></clipPath><g clip-path="url(#tc' + u + ')">' + geoPattern(item.c2, 96, 126, 140, 130, 24) + '</g>';
    if (item.art === 'dawn')
      return '<circle cx="160" cy="202" r="25" fill="' + item.c2 + '"/><path d="M104 228q28-18 56 0t56 0v22q-56 12-112 0z" fill="#33204a" opacity=".75"/>';
    if (item.art === 'honours')
      return geoPattern(item.c2, 112, 150, 100, 92, 26) +
        '<path d="M160 158l5 11 12 1.4-9 8 2.6 11.8L160 184l-10.6 6.2L152 178.4l-9-8 12-1.4z" fill="' + item.c2 + '"/>';
    if (item.art === 'trim')
      return '<path d="M100 238q60 13 120 0" fill="none" stroke="' + item.c2 + '" stroke-width="5"/>';
    return '';
  }
  /* Hair and covering, drawn over the same face for everyone. Short is
     the original launch shape untouched. Long hair and braids fall in
     front of the shoulders (the head is drawn after the coat), a scrub
     cap sits over any of them including the hijab, and the hijab covers
     hair, ears and neck and drapes to the chest, with its own colours so
     a mint covering never means mint eyebrows. */
  function hairSVG(a, hairOpt, coveringOpt) {
    var c = hairOpt.c, d = hairOpt.dark, out = '';
    if (a.hairStyle === 'short')
      return '<path d="M124 52q-4-36 36-38q40 2 36 38q-4-18-16-22q-20-7-40 0q-12 4-16 22z" fill="' + c + '"/>' +
        '<path d="M132 34q6-12 18-15M146 28q8-7 20-6M170 24q12 2 18 12M128 46q2-12 10-19M186 34q6 6 7 15" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".18"/>' +
        '<path d="M126 52q6-16 16-20q18-7 36 0q10 4 16 20q-8-12-18-15q-16-5-32 0q-10 3-18 15z" fill="#000" opacity=".28"/>';
    if (a.hairStyle === 'bald')
      return '<ellipse cx="147" cy="33" rx="17" ry="8" fill="#fff" opacity=".14" transform="rotate(-16 147 33)"/>';
    if (a.hairStyle === 'curly') {
      out = '<path d="M122 60q-8-42 38-44q46 2 38 44q-6-18-18-23q-20-6-40 0q-12 5-18 23z" fill="' + c + '"/>';
      [[124,50,10],[128,35,11],[140,25,11],[156,21,11],[172,22,11],[186,28,11],
       [194,41,10],[196,58,9],[124,64,8]].forEach(function (q) {
        out += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="' + c + '"/>' +
               '<path d="M' + (q[0]-5) + ' ' + (q[1]+2) + 'q5-7 11-3" fill="none" stroke="#fff" ' +
               'stroke-width="2.2" stroke-linecap="round" opacity=".16"/>';
      });
      return out;
    }
    if (a.hairStyle === 'long')
      return '<path d="M130 28q-18 8-18 44l2 104q0 14 9 20q5-9 11-10q5 7 11 8q-5-44-3-86q2-42-4-66q-3-10-8-14z" fill="' + c + '"/>' +
        '<path d="M190 28q18 8 18 44l-2 104q0 14-9 20q-5-9-11-10q-5 7-11 8q5-44 3-86q-2-42 4-66q3-10 8-14z" fill="' + c + '"/>' +
        '<path d="M124 60q2 60 4 118M133 52q2 66 6 128M196 60q-2 60-4 118M187 52q-2 66-6 128" fill="none" stroke="' + d + '" stroke-width="3" opacity=".55"/>' +
        '<path d="M122 56q-6-42 38-44q44 2 38 44q-5-20-17-26q-21-8-42 0q-12 6-17 26z" fill="' + c + '"/>' +
        '<path d="M160 13q-2 9 0 17" fill="none" stroke="' + d + '" stroke-width="3" stroke-linecap="round"/>';
    if (a.hairStyle === 'braids') {
      /* Three braids a side: a thick strand with darker segments laid
         over it, lengths varied so they read as braids, not a helmet. */
      [[118,178],[127,194],[136,170],[202,178],[193,194],[184,170]].forEach(function (q) {
        var x = q[0], end = q[1], bend = x < 160 ? -5 : 5;
        var strand = 'M' + x + ' 46q' + bend + ' 44 ' + (bend/2) + ' 82q' + (-bend/2) + ' 30 0 ' + (end-128);
        out += '<path d="' + strand + '" fill="none" stroke="' + c + '" stroke-width="9.5" stroke-linecap="round"/>' +
               '<path d="' + strand + '" fill="none" stroke="#000" stroke-width="9.5" stroke-dasharray="3.2 8.8" opacity=".34"/>' +
               '<path d="' + strand + '" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2.4 9.6" stroke-dashoffset="6" opacity=".22"/>' +
               '<circle cx="' + x + '" cy="' + end + '" r="4" fill="' + d + '"/>';
      });
      return out +
        '<path d="M122 56q-6-42 38-44q44 2 38 44q-5-20-17-26q-21-8-42 0q-12 6-17 26z" fill="' + c + '"/>' +
        '<path d="M136 20q-6 12-5 26M160 14v20M184 20q6 12 5 26M148 16q-3 10-2 20M172 16q3 10 2 20" fill="none" stroke="' + d + '" stroke-width="3" opacity=".65"/>';
    }
    /* Hijab: one even-odd shape (outer drape, face opening), an undercap
       band, and soft folds. The opening clears the brows and ends at
       the chin, so the same face shows through. */
    var hc = coveringOpt.c, hd = coveringOpt.dark;
    return '<path fill-rule="evenodd" d="M160 10q42 0 46 44q3 32-2 56q11 16 9 34q-2 12-17 16q-36 8-72 0q-15-4-17-16q-2-18 9-34q-5-24-2-56q4-44 46-44z' +
      'M160 30q28 0 30 32q1 26-9 38q-8 8-21 8t-21-8q-10-12-9-38q2-32 30-32z" fill="' + hc + '"/>' +
      '<path d="M133 46q5-18 27-18q22 0 27 18q-13-9-27-9t-27 9z" fill="' + hd + '"/>' +
      '<path d="M121 102q9 24 5 48M199 102q-9 24-5 48M139 124q21 9 42 0" fill="none" stroke="' + hd + '" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M116 58q-2 30 3 52" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".14"/>' +
      '<path d="M196 44q8 34 2 66q8 18 6 34q-8 10-22 13q14-24 12-52q-2-34 2-61z" fill="#000" opacity=".2"/>' +
      '<path d="M128 116q-4 20 2 38M188 114q6 20 2 38M146 138q14 6 28 0" fill="none" stroke="' + hd + '" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>';
  }
  function characterSVG(equipped, opts) {
    opts = opts || {};
    var u = String(opts.uid || Math.random().toString(36).slice(2, 8)).replace(/[^A-Za-z0-9]/g, '');
    function it(slot) { return ITEM_BY_ID[equipped[slot]] || ITEM_BY_ID[DEFAULT_EQUIPPED[slot]]; }
    var top = it('top'), bot = it('bottom'), coat = it('coat'), head = it('head'),
        kit = it('accessory'), shoes = it('shoes'), bag = it('bag');
    var geo = appearanceGeometry(opts.appearance), a = geo.appearance;
    var tone = appearanceOption('skin', a.skin), hairOpt = appearanceOption('hairColor', a.hairColor);
    var skin = tone.skin, skinD = tone.shade, hair = hairOpt.c;
    var P = geo.profile;
    function num(v) { return Math.round(v * 1000) / 1000; }
    /* Identity emits no wrapper at all: that is what keeps the default
       nurse, and every shop item on that nurse, byte-exact. */
    function scaleX(content, sx) {
      return !content || sx === 1 ? content
        : '<g transform="translate(160 0) scale(' + num(sx) + ' 1) translate(-160 0)">' + content + '</g>';
    }
    /* Carried kit and bags translate; they are never stretched wide. */
    function shifted(content, dx) {
      return !content || !dx ? content
        : '<g transform="translate(' + num(dx) + ' 0)">' + content + '</g>';
    }
    function n1(v) { return Math.round(v * 10) / 10; }
    /* A point by signed offset from the centre line, for silhouettes. */
    function at(offset, y) { return n1(160 + offset) + ' ' + y; }
    var s = bgSVG(it('background'), u) + effectSVG(it('effect'), u) +
      '<defs><linearGradient id="sh' + u + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#000" stop-opacity=".38"/>' +
      '<stop offset=".2" stop-color="#fff" stop-opacity=".22"/>' +
      '<stop offset=".38" stop-color="#fff" stop-opacity=".06"/>' +
      '<stop offset=".52" stop-color="#000" stop-opacity="0"/>' +
      '<stop offset=".82" stop-color="#000" stop-opacity=".16"/>' +
      '<stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient>' +
      '<linearGradient id="sk' + u + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#000" stop-opacity=".3"/>' +
      '<stop offset=".3" stop-color="#fff" stop-opacity=".16"/>' +
      '<stop offset=".72" stop-color="#000" stop-opacity=".05"/>' +
      '<stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient>' +
      '<linearGradient id="sv' + u + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".12"/>' +
      '<stop offset=".45" stop-color="#000" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#000" stop-opacity=".26"/></linearGradient></defs>';
    /* Gradient volume clipped to a garment, plus soft fabric folds. */
    function shade(id, path, x, y, w, h, folds) {
      return '<clipPath id="' + id + u + '"><path d="' + path + '"/></clipPath>' +
        '<g clip-path="url(#' + id + u + ')"><rect x="' + x + '" y="' + y + '" width="' + w +
        '" height="' + h + '" fill="url(#sh' + u + ')"/>' +
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
        '" fill="url(#sv' + u + ')"/>' + (folds || '') + '</g>';
    }
    var foldDark = ' fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" opacity=".2"/>';
    var foldLite = ' fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".16"/>';
    var fig = '', part = '';

    /* bag behind the body */
    if (bag.art === 'pack' || bag.art === 'geopack')
      part += '<rect x="206" y="128" width="58" height="118" rx="24" fill="' + bag.c1 + '"/>' +
        '<rect x="216" y="176" width="38" height="48" rx="12" fill="#000" opacity=".18"/>' +
        '<path d="M216 176h38" stroke="' + bag.c2 + '" stroke-width="4"/>' +
        (bag.art === 'geopack' ? geoPattern(bag.c2, 214, 140, 48, 96, 20) : '') +
        '<rect x="228" y="112" width="20" height="24" rx="10" fill="none" stroke="' + bag.c1 + '" stroke-width="7"/>';
    if (bag.art === 'tote' || bag.art === 'satchel')
      part += '<path d="M232 252l8 92q1 12 14 12h34q13 0 14-12l6-92z" fill="' + bag.c1 + '"/>' +
        '<path d="M232 252h76l-4 30h-68z" fill="#000" opacity=".16"/>' +
        '<rect x="256" y="274" width="22" height="14" rx="4" fill="' + bag.c2 + '"/>' +
        /* The launch strap ends where the launch shoulder is. On any
           other body it is rerouted to that shoulder (in bag-local
           units, before the bag shift), so it never floats in the ward
           beside a slimmer nurse. */
        (geo.legacy && geo.torso === 1
          ? '<path d="M244 252q-8-70 24-118" fill="none" stroke="' + bag.c1 + '" stroke-width="8"/>'
          : '<path d="M244 252Q' + n1(178 + (P.shoulder + 16) * geo.torso - geo.shift.tote) +
            ' 190 ' + n1(160 + (P.shoulder + 10) * geo.torso - geo.shift.tote) +
            ' 126" fill="none" stroke="' + bag.c1 + '" stroke-width="8"/>');

    fig += shifted(part, (bag.art === 'pack' || bag.art === 'geopack')
                         ? geo.shift.pack : geo.shift.tote); part = '';

    /* Scrubs trousers: waistband, drawstring, pockets, seams, cuffs.
       Off the launch silhouette the whole leg is redrawn from the
       profile, hip through thigh to ankle, so wider hips taper into
       the trousers instead of sitting on them as a patch, and the gap
       between the legs (crotch y 307) is never filled. */
    var trousers = geo.legacy
      ? 'M102 238h116l8 196q0 10-11 10h-34q-9 0-10-9l-11-128-11 128q-1 9-10 9h-34q-11 0-11-10z'
      : 'M102 238h116C' + at(63, 250) + ' ' + at(P.hip, 262) + ' ' + at(P.hip, 286) +
        'C' + at(P.hip, 314) + ' ' + at(P.leg + 5, 344) + ' ' + at(P.leg + 2, 382) +
        'L' + at(P.leg, 434) + 'q0 10-11 10H181q-9 0-10-9L160 307L149 435q-1 9-10 9H' +
        n1(171 - P.leg) + 'q-11 0-11-10L' + at(-P.leg - 2, 382) +
        'C' + at(-P.leg - 5, 344) + ' ' + at(-P.hip, 314) + ' ' + at(-P.hip, 286) +
        'C' + at(-P.hip, 262) + ' ' + at(-63, 250) + ' 102 238z';
    part += '<path d="' + trousers + '" fill="' + bot.c1 + '"/>' +
      shade('tr', trousers, 78, 232, 164, 216,
        '<path d="M124 286q-4 60-2 140M196 286q4 60 2 140M112 300q14 8 30 4M208 300q-14 8-30 4M118 398q12 6 26 2M202 398q-12 6-26 2"' + foldDark +
        '<path d="M130 288q-3 58-1 136M190 288q3 58 1 136"' + foldLite +
        '<path d="M160 300q-6 60-8 140h16q-2-80-8-140z" fill="#000" opacity=".3"/>') +
      '<path d="M160 238v70' + (geo.legacy ? 'M102 258h116'
        : 'M' + at(5 - P.hip, 258) + 'H' + n1(155 + P.hip)) +
      '" stroke="#000" stroke-width="3" opacity=".22"/>' +
      '<path d="M150 248q10 8 20 0M156 252l-5 24M165 252l6 22" fill="none" stroke="' + bot.c2 + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle cx="151" cy="279" r="3.4" fill="' + bot.c2 + '"/><circle cx="171" cy="277" r="3.4" fill="' + bot.c2 + '"/>' +
      '<path d="M106 262q20 4 24 22l-4 26q-14 2-24-4zM214 262q-20 4-24 22l4 26q14 2 24-4z" fill="#000" opacity=".14"/>' +
      '<path d="M106 262q20 4 24 22M214 262q-20 4-24 22" fill="none" stroke="#000" stroke-width="3" opacity=".28"/>' +
      '<path d="' + (geo.legacy ? 'M96 424h52M172 424h52'
        : 'M' + at(2 - P.leg, 424) + 'H148M172 424H' + n1(158 + P.leg)) +
      '" stroke="#000" stroke-width="4" opacity=".2"/>';
    if (bot.art === 'cargo' || bot.art === 'honours')
      part += '<rect x="98" y="326" width="38" height="48" rx="7" fill="#000" opacity=".16"/><rect x="184" y="326" width="38" height="48" rx="7" fill="#000" opacity=".16"/>' +
        '<path d="M98 342h38M184 342h38" stroke="' + bot.c2 + '" stroke-width="3.4"/>' +
        '<circle cx="117" cy="350" r="3.4" fill="' + bot.c2 + '"/><circle cx="203" cy="350" r="3.4" fill="' + bot.c2 + '"/>';
    if (bot.art === 'piped' || bot.art === 'honours')
      part += geo.legacy
        ? '<path d="M100 252l-4 178M220 252l4 178" stroke="' + bot.c2 + '" stroke-width="5"/>'
        : '<path d="M' + at(-60, 252) + 'C' + at(6 - P.hip, 266) + ' ' + at(6 - P.hip, 300) + ' ' +
          at(2 - P.leg, 360) + 'L' + at(5 - P.leg, 430) +
          'M' + at(60, 252) + 'C' + at(P.hip - 6, 266) + ' ' + at(P.hip - 6, 300) + ' ' +
          at(P.leg - 2, 360) + 'L' + at(P.leg - 5, 430) +
        '" fill="none" stroke="' + bot.c2 + '" stroke-width="5"/>';
    if (bot.art === 'geo') part += geoPattern(bot.c2, 108, 280, 108, 140, 26);

    fig += scaleX(part, geo.legs); part = '';

    /* shoes: shifted to the leg stance, never stretched with it */
    [0, 1].forEach(function (side) {
      var x = side ? 168 : 96, dir = side ? 1 : -1, shoe = '';
      /* Low trainer: mesh upper, toe cap, laces, midsole and outsole. */
      shoe += '<ellipse cx="' + (x+30) + '" cy="457" rx="30" ry="4.5" fill="#000" opacity=".4"/>' +
        '<path d="M' + (x+7) + ' 446q-1-13 7-17q5-5 14-5l7 2q13 3 19 10q4 5 1 10z" fill="' + shoes.c1 + '"/>' +
        '<path d="M' + (x+6) + ' 446q-2-16 8-20q2 10 2 20zM' + (x+38) + ' 428q12 4 18 10q3 5 0 8h-14q2-10-4-18z" fill="#000" opacity=".24"/>' +
        '<path d="M' + (x+16) + ' 426q8-3 15 0l-2 5h-11z" fill="#000" opacity=".42"/>' +
        '<path d="M' + (x+12) + ' 432q10 6 12 14M' + (x+40) + ' 430q6 7 6 16" fill="none" stroke="#000" stroke-width="2" opacity=".22"/>' +
        '<path d="M' + (x+18) + ' 430l14 3M' + (x+19) + ' 436l14 2M' + (x+20) + ' 441l13 2" stroke="' + shoes.c2 + '" stroke-width="2.3" stroke-linecap="round"/>' +
        '<path d="M' + (x+10) + ' 430q4 8 4 16" fill="none" stroke="#fff" stroke-width="3" opacity=".35"/>' +
        '<path d="M' + (x+3) + ' 446h54q3 0 3 4q0 5-6 5H' + (x+8) + 'q-6 0-6-5q0-4 4-4z" fill="#ece8f0"/>' +
        '<path d="M' + (x+3) + ' 452h56" stroke="#8d8698" stroke-width="3" stroke-linecap="round"/>';
      if (shoes.art === 'cushion' || shoes.art === 'honours')
        shoe += '<path d="M' + (x+6) + ' 446h48" stroke="' + shoes.c2 + '" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 6"/>';
      if (shoes.art === 'pulse')
        shoe += '<path d="' + pulsePath(x+8, 440, 44, 13) + '" fill="none" stroke="' + shoes.c2 + '" stroke-width="2.6"/>';
      var dx = dir * 36 * (geo.legs - 1);
      part += dx === 0 ? shoe : '<g transform="translate(' + num(dx) + ' 0)">' + shoe + '</g>';
    });

    fig += part; part = '';

    /* Arms: scrub sleeves at the shoulder, forearms, hands. Absolute
       mirrored points, so both sides match exactly. Off the launch
       silhouette the arm is redrawn from the profile and hangs clear
       of the waist: the launch forearm is a thick slab against the
       body, and leaving it there would hide the very waist the shape
       slider is for. Arm width follows the body too. */
    [0, 1].forEach(function (side) {
      var m = side ? 1 : -1;
      function X(o) { return n1(160 + m * o); }
      function poly(points, fill) {
        return '<path d="M' + points.map(function (q) { return X(q[0]) + ' ' + q[1]; }).join('L') +
               'Z" fill="' + fill + '" stroke="' + fill + '" stroke-width="10" stroke-linejoin="round"/>';
      }
      /* Tapered forearm (elbow, muscle belly, narrow wrist) with
         form shading, and a hand with palm, thumb and four fingers. */
      function forearm(inner, outer) {
        var w = outer - inner;
        return '<path d="M' + X(inner) + ' 188C' + X(inner + 1) + ' 218 ' + X(inner + w * .2) +
          ' 250 ' + X(inner + w * .26) + ' 283L' + X(outer - w * .2) + ' 284C' +
          X(outer - 1) + ' 250 ' + X(outer) + ' 216 ' + X(outer - 2) + ' 184Z" fill="' + skin + '"/>' +
          '<path d="M' + X(outer - w * .3) + ' 186C' + X(outer - w * .18) + ' 220 ' +
          X(outer - w * .22) + ' 252 ' + X(outer - w * .2) + ' 284L' + X(outer - w * .2) +
          ' 284C' + X(outer - 1) + ' 250 ' + X(outer) + ' 216 ' + X(outer - 2) +
          ' 184Z" fill="#000" opacity=".3"/>' +
          '<path d="M' + X(inner + w * .3) + ' 190C' + X(inner + w * .34) + ' 224 ' +
          X(inner + w * .4) + ' 254 ' + X(inner + w * .42) + ' 280" fill="none" stroke="#fff" ' +
          'stroke-width="6" stroke-linecap="round" opacity=".17"/>' +
          '<path d="M' + X(inner + 3) + ' 230q' + (m * w * .4) + ' 7 ' + (m * (w - 7)) +
          ' 2" fill="none" stroke="' + skinD + '" stroke-width="2.4" opacity=".55"/>' +
          '<path d="M' + X(inner + w * .3) + ' 276h' + (m * w * .44) +
          '" stroke="' + skinD + '" stroke-width="2" opacity=".45"/>';
      }
      function handArt(c) {
        var out = '<path d="M' + X(c - 9) + ' 282q-2 16 1 26l16 1q4-12 2-27z" fill="' + skin + '"/>' +
          '<path d="M' + X(c + 3) + ' 282q5 12 4 27l3-1q3-13 0-26z" fill="#000" opacity=".26"/>' +
          /* thumb on the inner side */
          '<path d="M' + X(c - 8) + ' 292q' + (-m * 8) + ' 4 ' + (-m * 7) + ' 14" fill="none" stroke="' +
          skin + '" stroke-width="6.5" stroke-linecap="round"/>';
        [[-6.5, 320], [-2.2, 324], [2.2, 322], [6.5, 315]].forEach(function (q) {
          out += '<path d="M' + X(c + q[0]) + ' 304v' + (q[1] - 304) + '" stroke="' + skin +
            '" stroke-width="5.4" stroke-linecap="round"/>' +
            '<path d="M' + X(c + q[0] + 1.6) + ' 306v' + (q[1] - 308) +
            '" stroke="#000" stroke-width="1.8" stroke-linecap="round" opacity=".22"/>';
        });
        return out + '<path d="M' + X(c - 6) + ' 296q6 4 12 1" fill="none" stroke="' + skinD +
          '" stroke-width="1.8" opacity=".5"/>';
      }
      function sleeveShade(inner, outer) {
        return '<path d="M' + X(outer - 12) + ' 132C' + X(outer - 4) + ' 152 ' + X(outer - 2) +
          ' 170 ' + X(outer) + ' 188L' + X(outer - 13) + ' 190C' + X(outer - 15) +
          ' 168 ' + X(outer - 15) + ' 150 ' + X(outer - 12) + ' 132Z" fill="#000" opacity=".3"/>' +
          '<path d="M' + X(inner + 8) + ' 128C' + X(inner + 4) + ' 150 ' + X(inner + 4) +
          ' 170 ' + X(inner + 7) + ' 190" fill="none" stroke="#fff" stroke-width="5" ' +
          'stroke-linecap="round" opacity=".15"/>' +
          '<path d="M' + X(inner + 2) + ' 186L' + X(outer) + ' 180" stroke="#000" stroke-width="2" ' +
          'stroke-dasharray="3.5 3" opacity=".35"/>';
      }
      var longSleeve = coat.art === 'lab' || coat.art === 'senior' || coat.art === 'jacket';
      if (geo.legacy) {
        part += forearm(48, 84) + handArt(71) +
          poly([[34,114],[58,118],[73,140],[79,188],[45,195],[37,142]], longSleeve ? coat.c1 : top.c1) +
          sleeveShade(42, 82) +
          '<path d="M' + X(45) + ' 192L' + X(79) + ' 186" stroke="#000" stroke-width="3" opacity=".22"/>';
        if (longSleeve)
          part += poly([[48,188],[78,184],[84,272],[60,280]], coat.c1) +
               '<path d="M' + X(60) + ' 272L' + X(84) + ' 266" stroke="' + coat.c2 + '" stroke-width="4"/>';
        return;
      }
      /* Poly points sit 5 units inside the drawn edge (the 10-wide
         round stroke), so the forearm itself starts 4 units clear of
         the waist and is profile.arm wide. */
      var inner = P.waist + 9, outer = P.waist + P.arm - 1;
      var hand = P.waist + 4 + P.arm / 2;
      part += forearm(inner - 2, outer + 3) + handArt(hand) +
        poly([[P.shoulder-20,114],[P.shoulder+2,118],[P.shoulder+15,140],[outer+4,188],
              [inner-5,195],[P.shoulder-17,142]], longSleeve ? coat.c1 : top.c1) +
        sleeveShade(inner - 6, outer + 6) +
        '<path d="M' + X(inner-5) + ' 192L' + X(outer+4) + ' 186" stroke="#000" stroke-width="3" opacity=".22"/>';
      if (longSleeve)
        part += poly([[inner-2,188],[outer+1,184],[outer+3,272],[inner+4,280]], coat.c1) +
             '<path d="M' + X(inner+4) + ' 272L' + X(outer+3) + ' 266" stroke="' + coat.c2 + '" stroke-width="4"/>';
    });

    /* Scrubs top: shoulders, V-neck band, seams, patch pockets. Off the
       launch silhouette the outline runs shoulder, chest, waist, hem
       from the profile, with princess seams following the same line,
       patch pockets moved in to the waist, and printed detail clipped
       to the garment so a chart grid or sunrise cannot float off it.
       The V-neck and hem are the launch ones on every body. */
    var topPath = geo.legacy ? 'M104 118q56-18 112 0l10 132q-66 14-132 0z'
      : 'M' + at(-P.shoulder, 118) + 'q' + n1(P.shoulder) + ' -18 ' + n1(2 * P.shoulder) + ' 0' +
        'C' + at(P.shoulder + 4, 136) + ' ' + at(P.chest, 144) + ' ' + at(P.chest, 162) +
        'C' + at(P.chest, 180) + ' ' + at(P.waist + 2, 188) + ' ' + at(P.waist, 202) +
        'C' + at(P.waist + 3, 224) + ' ' + at(P.hem - 2, 236) + ' ' + at(P.hem, 250) +
        'q' + n1(-P.hem) + ' 14 ' + n1(-2 * P.hem) + ' 0' +
        'C' + at(2 - P.hem, 236) + ' ' + at(-P.waist - 3, 224) + ' ' + at(-P.waist, 202) +
        'C' + at(-P.waist - 2, 188) + ' ' + at(-P.chest, 180) + ' ' + at(-P.chest, 162) +
        'C' + at(-P.chest, 144) + ' ' + at(-P.shoulder - 4, 136) + ' ' + at(-P.shoulder, 118) + 'z';
    var detail = topDetail(top, u, topPath);
    if (!geo.legacy && detail)
      detail = '<clipPath id="sc' + u + '"><path d="' + topPath + '"/></clipPath>' +
               '<g clip-path="url(#sc' + u + ')">' + detail + '</g>';
    function seam(side) {
      return 'M' + at(side * (P.shoulder - 12), 122) +
        'C' + at(side * (P.chest - 13), 146) + ' ' + at(side * (P.chest - 14), 168) + ' ' +
        at(side * (P.waist - 12), 200) +
        'C' + at(side * (P.waist - 9), 224) + ' ' + at(side * (P.hem - 15), 238) + ' ' +
        at(side * (P.hem - 14), 248);
    }
    var pocketOuter = Math.min(52, P.waist + 1);
    var pockets = geo.legacy
      ? '<rect x="112" y="206" width="36" height="38" rx="6" fill="#000" opacity=".15"/>' +
        '<rect x="176" y="206" width="36" height="38" rx="6" fill="#000" opacity=".15"/>' +
        '<path d="M112 206h36M176 206h36" stroke="#000" stroke-width="3" opacity=".3"/>' +
        '<path d="M118 244v-32M206 244v-32" stroke="#fff" stroke-width="1.8" opacity=".35" stroke-dasharray="4 4"/>'
      : '<rect x="' + n1(160 - pocketOuter) + '" y="208" width="35" height="37" rx="6" fill="#000" opacity=".15"/>' +
        '<rect x="' + n1(125 + pocketOuter) + '" y="208" width="35" height="37" rx="6" fill="#000" opacity=".15"/>' +
        '<path d="M' + n1(160 - pocketOuter) + ' 208h35M' + n1(125 + pocketOuter) +
        ' 208h35" stroke="#000" stroke-width="3" opacity=".3"/>' +
        '<path d="M' + n1(166 - pocketOuter) + ' 245v-31M' + n1(154 + pocketOuter) +
        ' 245v-31" stroke="#fff" stroke-width="1.8" opacity=".35" stroke-dasharray="4 4"/>';
    part += '<path d="' + topPath + '" fill="' + top.c1 + '"/>' +
      shade('tp', topPath, 82, 100, 156, 162,
        '<path d="M118 150q6 40 2 92M202 150q-6 40-2 92M132 196q12 8 26 6M188 196q-12 8-26 6M124 232q16 8 34 5M196 232q-16 8-34 5"' + foldDark +
        '<path d="M126 152q5 38 2 88M194 152q-5 38-2 88"' + foldLite) +
      '<path d="' + (geo.legacy ? 'M104 118q10 66 4 132M216 118q-10 66-4 132'
                                : seam(-1) + seam(1)) +
      '" fill="none" stroke="#000" stroke-width="3" opacity=".18"/>' +
      '<path d="M132 108l28 38 28-38q-28-10-56 0z" fill="' + skin + '"/>' +
      '<path d="M140 104q20 9 40 0l-6 12q-14 6-28 0z" fill="' + skinD + '" opacity=".6"/>' +
      '<path d="M138 122q10-4 18 1M182 122q-10-4-18 1" fill="none" stroke="' + skinD + '" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>' +
      '<path d="M128 106l32 44 32-44" fill="none" stroke="' + top.c2 + '" stroke-width="5.5" stroke-linejoin="round"/>' +
      '<path d="M128 106l32 44 32-44" fill="none" stroke="#000" stroke-width="2" opacity=".22" stroke-linejoin="round"/>' +
      detail + pockets;

    /* Coat or layer, worn open over the scrubs. Off the launch
       silhouette each panel is cut to the same profile with a loose
       margin, so a coat follows the waist and drapes over the hips
       instead of hanging as a rectangle that hides the body. */
    function panel(side, long) {
      var hemY = long ? 312 : 258, inner = long ? 18 : 14;
      var margin = long ? 9 : 5;
      return 'M' + at(side * (long ? 28 : 30), long ? 104 : 106) +
        'L' + at(side * (P.shoulder + (long ? 7 : 6)), long ? 116 : 118) +
        'C' + at(side * (P.chest + 8), 140) + ' ' + at(side * (P.chest + 6), 150) + ' ' +
        at(side * (P.chest + 6), 168) +
        'C' + at(side * (P.chest + 6), 190) + ' ' + at(side * (P.waist + 10), 196) + ' ' +
        at(side * (P.waist + margin), 214) +
        'C' + at(side * (P.waist + 10), long ? 252 : 232) + ' ' +
        at(side * (P.hem + margin - 1), long ? 282 : 246) + ' ' +
        at(side * (P.hem + margin), hemY) +
        'Q' + at(side * (P.hem - 10), hemY + 9) + ' ' + at(side * inner, hemY + 6) +
        (long ? 'L' + at(side * 12, 168) + 'L' + at(side * 34, 130) + 'z'
              : 'L' + at(side * 10, 158) + 'L' + at(side * 34, 124) + 'z');
    }
    if (coat.art === 'lab' || coat.art === 'senior') {
      part += (geo.legacy
        ? '<path d="M132 104l-34 12-8 196q26 10 52 6l6-150-22-38z" fill="' + coat.c1 + '"/>' +
          '<path d="M188 104l34 12 8 196q-26 10-52 6l-6-150 22-38z" fill="' + coat.c1 + '"/>'
        : '<path d="' + panel(-1, true) + '" fill="' + coat.c1 + '"/>' +
          '<path d="' + panel(1, true) + '" fill="' + coat.c1 + '"/>') +
        '<path d="M132 104l-6 26 22 38-14-58zM188 104l6 26-22 38 14-58z" fill="#e6d9e8"/>' +
        '<path d="M126 130l22 38M194 130l-22 38" fill="none" stroke="' + coat.c2 + '" stroke-width="3.4"/>' +
        '<rect x="98" y="252" width="38" height="44" rx="6" fill="#000" opacity=".08"/>' +
        '<rect x="186" y="252" width="38" height="44" rx="6" fill="#000" opacity=".08"/>' +
        '<path d="M98 252h38M186 252h38" stroke="#b8a6c2" stroke-width="3.4"/>' +
        '<circle cx="150" cy="210" r="4" fill="' + coat.c2 + '"/><circle cx="150" cy="244" r="4" fill="' + coat.c2 + '"/><circle cx="150" cy="278" r="4" fill="' + coat.c2 + '"/>';
      if (coat.art === 'senior')
        part += '<path d="M104 150h24M192 150h24" stroke="' + coat.c2 + '" stroke-width="5"/>' +
             '<circle cx="206" cy="176" r="10" fill="' + coat.c2 + '"/><path d="M206 170v12M200 176h12" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>';
    } else if (coat.art === 'vest' || coat.art === 'jacket') {
      part += (geo.legacy
        ? '<path d="M130 106l-32 12-6 140q28 10 54 4l4-104-24-34z" fill="' + coat.c1 + '"/>' +
          '<path d="M190 106l32 12 6 140q-28 10-54 4l-4-104 24-34z" fill="' + coat.c1 + '"/>'
        : '<path d="' + panel(-1, false) + '" fill="' + coat.c1 + '"/>' +
          '<path d="' + panel(1, false) + '" fill="' + coat.c1 + '"/>') +
        '<path d="M150 158l-4 104M170 158l4 104" stroke="' + coat.c2 + '" stroke-width="4" stroke-dasharray="6 5"/>' +
        '<rect x="128" y="176" width="7" height="16" rx="3" fill="' + coat.c2 + '"/>' +
        '<path d="M104 226l30-10M216 226l-30-10" stroke="#000" stroke-width="4" opacity=".25"/>' +
        '<path d="M126 104q34-14 68 0l-8 18q-26-10-52 0z" fill="' + coat.c1 + '"/>';
    }

    if (coat.art !== 'none')
      /* Coat volume: shadowed outer edges, lit fronts, the drop
         shadow each panel casts on the scrubs, hem and pocket shade. */
      part += '<path d="M90 122q-6 90-2 188l16 4q-6-96-2-190zM230 122q6 90 2 188l-16 4q6-96 2-190z" fill="#000" opacity=".24"/>' +
              '<path d="M108 126q-4 88 0 182" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".2"/>' +
              '<path d="M196 126q4 88 0 182" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".1"/>' +
              '<path d="M148 168l-4 148 10 2 2-148zM172 168l4 148-10 2-2-148z" fill="#000" opacity=".2"/>' +
              '<path d="M112 150q-4 46 0 96M208 150q4 46 0 96M128 186q-2 30 2 62M192 186q2 30-2 62M104 262q10 8 24 6M216 262q-10 8-24 6M118 300q14 6 28 4M202 300q-14 6-28 4"' + foldDark +
              '<path d="M120 152q-3 44 0 92M200 152q3 44 0 92"' + foldLite +
              '<path d="M98 296h38M186 296h38" stroke="#000" stroke-width="3" opacity=".18"/>';
    fig += scaleX(part, geo.torso); part = '';

    /* Neck, head, hair, face. Eyes, brows, nose and mouth never change;
       off the launch silhouette only the neck width, cheek, jaw and
       chin follow the profile. Under a hijab the face is kept wide
       enough to fill the opening, and the covering hides the neck. */
    var cheek = a.hairStyle === 'hijab' ? Math.max(P.cheek, 33) : P.cheek;
    var jaw = a.hairStyle === 'hijab' ? Math.max(P.jaw, 23) : P.jaw;
    var headBase = geo.legacy
      ? '<rect x="146" y="82" width="28" height="34" rx="10" fill="' + skin + '"/>' +
        '<path d="M146 92q14 10 28 0v14q-14 8-28 0z" fill="' + skinD + '" opacity=".55"/>' +
        '<ellipse cx="124" cy="66" rx="7" ry="11" fill="' + skin + '"/><ellipse cx="196" cy="66" rx="7" ry="11" fill="' + skin + '"/>' +
        '<path d="M126 44q0-24 34-24t34 24q2 34-10 50q-10 12-24 12t-24-12q-12-16-10-50z" fill="' + skin + '"/>'
      : '<rect x="' + n1(160 - P.neck) + '" y="82" width="' + n1(2 * P.neck) +
        '" height="34" rx="10" fill="' + skin + '"/>' +
        '<path d="M' + n1(160 - P.neck) + ' 92q' + n1(P.neck) + ' 10 ' + n1(2 * P.neck) +
        ' 0v14q' + n1(-P.neck) + ' 8 ' + n1(-2 * P.neck) + ' 0z" fill="' + skinD + '" opacity=".55"/>' +
        '<ellipse cx="' + n1(158 - cheek) + '" cy="66" rx="7" ry="11" fill="' + skin +
        '"/><ellipse cx="' + n1(162 + cheek) + '" cy="66" rx="7" ry="11" fill="' + skin + '"/>' +
        '<path d="M160 20C' + at(cheek - 6, 20) + ' ' + at(cheek, 30) + ' ' + at(cheek, 48) +
        'C' + at(cheek, 70) + ' ' + at(jaw + 5, 86) + ' ' + at(jaw, 97) +
        'C' + at(jaw - 4, 104) + ' ' + at(12, P.chin) + ' 160 ' + P.chin +
        'C' + at(-12, P.chin) + ' ' + at(4 - jaw, 104) + ' ' + at(-jaw, 97) +
        'C' + at(-jaw - 5, 86) + ' ' + at(-cheek, 70) + ' ' + at(-cheek, 48) +
        'C' + at(-cheek, 30) + ' ' + at(6 - cheek, 20) + ' 160 20z" fill="' + skin + '"/>';
    /* Facial hair, in the hair colour, fitted to the jaw: none, a light
       shadow, a mustache, a goatee, the launch short beard, or a full
       beard with sideburns and mustache. A free choice on any body;
       under a hijab it is covered rather than drawn, and the stored
       choice returns when the hair changes. */
    function facialHairSVG() {
      if (a.facialHair === 'none' || a.hairStyle === 'hijab') return '';
      var mustache = '<path d="M141 90q9-7 19-2q10-5 19 2q-3 8-11 7q-5-1-8-4q-3 3-8 4q-8 1-11-7z" fill="' + hair + '"/>';
      var shortBeard = '<path d="M132 96q6 14 28 16q22-2 28-16q-4 20-28 21q-24-1-28-21z" fill="' + hair + '" opacity=".88"/>';
      var art = {
        stubble: '<path d="M129 74q-1 30 8 42q9 10 23 11q14-1 23-11q9-12 8-42q-6 17-14 21q-6 3-17 3q-11 0-17-3q-8-4-14-21z" fill="' + hair + '" opacity=".3"/>' +
                 '<path d="M143 90q8-5 17-1q9-4 17 1q-4 6-10 5q-4-1-7-3q-3 2-7 3q-6 1-10-5z" fill="' + hair + '" opacity=".3"/>',
        mustache: mustache,
        goatee: mustache +
                '<path d="M147 99q13 6 26 0q0 16-13 19q-13-3-13-19z" fill="' + hair + '"/>',
        'short-beard': shortBeard,
        'full-beard': '<path d="M128 70q-2 32 8 46q9 12 24 13q15-1 24-13q10-14 8-46q-7 20-16 24q-5 3-16 3q-11 0-16-3q-9-4-16-24z" fill="' + hair + '"/>' +
                      mustache +
                      '<path d="M140 112q4 8 10 11M160 114v12M180 112q-4 8-10 11" fill="none" stroke="#000" stroke-width="2.4" stroke-linecap="round" opacity=".22"/>'
      }[a.facialHair] || '';
      return scaleX(art, jaw / 26);
    }
    part += headBase +
      hairSVG(a, hairOpt, appearanceOption('covering', a.covering)) +
      /* Face volume: temple and cheek shade, lit brow and nose bridge */
      '<path d="M128 48q-2 30 8 48q-8-6-10-22q-2-14 2-26zM192 48q2 30-8 48q8-6 10-22q2-14-2-26z" fill="' + skinD + '" opacity=".34"/>' +
      '<ellipse cx="160" cy="44" rx="20" ry="12" fill="#fff" opacity=".13"/>' +
      '<path d="M186 40q8 30-2 58q-4 8-12 10q10-34 6-68z" fill="#000" opacity=".16"/>' +
      '<ellipse cx="141" cy="80" rx="10" ry="6" fill="#fff" opacity=".12" transform="rotate(-18 141 80)"/>' +
      '<path d="M146 104q14 6 28 0q-4 6-14 7q-10-1-14-7z" fill="' + skinD + '" opacity=".4"/>' +
      '<path d="M134 78q8 6 16 5M186 78q-8 6-16 5" fill="none" stroke="' + skinD + '" stroke-width="3" stroke-linecap="round" opacity=".4"/>' +
      '<path d="M135 58q9-6 18-2M167 56q9-4 18 2" fill="none" stroke="' + hairOpt.dark + '" stroke-width="3.6" stroke-linecap="round"/>' +
      /* eyes: sclera, iris, pupil, catchlight, upper lid and lash line */
      '<path d="M137 68q7-5.5 14 0q-7 4.6-14 0zM169 68q7-5.5 14 0q-7 4.6-14 0z" fill="#e9e0d8"/>' +
      '<circle cx="144" cy="68" r="3.7" fill="#3a2415"/><circle cx="176" cy="68" r="3.7" fill="#3a2415"/>' +
      '<circle cx="144" cy="68" r="1.8" fill="#120a06"/><circle cx="176" cy="68" r="1.8" fill="#120a06"/>' +
      '<circle cx="145.6" cy="66.2" r="1.3" fill="#fff"/><circle cx="177.6" cy="66.2" r="1.3" fill="#fff"/>' +
      '<path d="M136 68q8-6.5 16 0M168 68q8-6.5 16 0" fill="none" stroke="#2a1810" stroke-width="2.3" stroke-linecap="round"/>' +
      '<path d="M139 73q5 2.5 10 0M171 73q5 2.5 10 0" fill="none" stroke="' + skinD + '" stroke-width="1.7" opacity=".55"/>' +
      '<path d="M137 63q7-4 14-1M169 62q7-3 14 1" fill="none" stroke="' + skinD + '" stroke-width="2" opacity=".65"/>' +
      /* nose: bridge light, side shade, tip and nostrils */
      '<path d="M160 64q2 10 3 16" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".22"/>' +
      '<path d="M164 68q4 8 2 14q-1 4-6 4M152 84q3-3 7-2q6-1 9 2" fill="none" stroke="' + skinD + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<ellipse cx="154" cy="85" rx="2.6" ry="1.7" fill="' + skinD + '"/><ellipse cx="166" cy="85" rx="2.6" ry="1.7" fill="' + skinD + '"/>' +
      /* lips with a centre line, not a cartoon smile stroke */
      '<path d="M146 95q7-5 14-2q7-3 14 2q-4 8-14 8q-10 0-14-8z" fill="' + tone.lip + '"/>' +
      '<path d="M146 95q14 5 28 0" fill="none" stroke="#000" stroke-width="1.8" opacity=".4"/>' +
      '<path d="M152 100q8 3 16 0" fill="none" stroke="#fff" stroke-width="2" opacity=".3"/>' +
      facialHairSVG();

    /* caps and headwear */
    if (head.art === 'band')
      part += '<path d="M124 50q36-20 72 0l-2 15q-34-16-68 0z" fill="' + head.c1 + '"/>' +
           '<path d="M126 56q34-17 68 0" fill="none" stroke="' + head.c2 + '" stroke-width="3.4"/>';
    else if (head.art !== 'none') {
      part += '<path d="M120 54q-2-42 40-44q42 2 40 44q-40-14-80 0z" fill="' + head.c1 + '"/>' +
        '<path d="M120 54q40-14 80 0l-2 12q-38-12-76 0z" fill="#000" opacity=".2"/>' +
        '<path d="M196 48q18 4 14 24M198 42q16-2 20 12" fill="none" stroke="' + head.c1 + '" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M160 12v34M132 18q6 14 4 30M188 18q-6 14-4 30" fill="none" stroke="#000" stroke-width="2.4" opacity=".2"/>';
      if (head.art === 'geocap' || head.art === 'honourscap') part += geoPattern(head.c2, 132, 22, 58, 26, 18);
      if (head.art === 'pulsecap') part += '<path d="' + pulsePath(128,36,64,20) + '" fill="none" stroke="' + head.c2 + '" stroke-width="3"/>';
      if (head.art === 'honourscap') part += '<circle cx="160" cy="34" r="9" fill="' + head.c2 + '"/><path d="M160 29v10M155 34h10" stroke="#2a173d" stroke-width="3" stroke-linecap="round"/>';
    }

    /* True head proportion: the whole head, hair and cap group is
       scaled about the base of the neck, so every style, covering and
       cap keeps its fit and the figure reads about six heads tall
       instead of five. */
    fig += '<g transform="translate(160 116) scale(.84) translate(-160 -116)">' + part + '</g>'; part = '';

    /* nurse kit: badge, pens, stethoscope, clipboard */
    function badge(x, y) {
      return '<rect x="' + (x+3) + '" y="' + (y+4) + '" width="34" height="46" rx="6" fill="#000" opacity=".3"/>' +
        '<rect x="' + (x+12) + '" y="' + (y-14) + '" width="8" height="16" rx="3" fill="#b9a8d9"/>' +
        '<rect x="' + x + '" y="' + y + '" width="34" height="46" rx="6" fill="#f8eff6"/>' +
        '<rect x="' + x + '" y="' + y + '" width="34" height="11" rx="5" fill="#8a4f7d"/>' +
        '<rect x="' + (x+5) + '" y="' + (y+14) + '" width="15" height="19" rx="2" fill="#7d8b9a"/>' +
        '<circle cx="' + (x+12.5) + '" cy="' + (y+21) + '" r="4.6" fill="' + skin + '"/>' +
        '<path d="M' + (x+6) + ' ' + (y+33) + 'q1-7 6.5-7q5.5 0 6.5 7z" fill="#4c3a5e"/>' +
        '<path d="M' + (x+23) + ' ' + (y+19) + 'h7M' + (x+23) + ' ' + (y+24) + 'h7M' + (x+23) + ' ' + (y+29) + 'h5" stroke="#8d8094" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M' + (x+7) + ' ' + (y+36) + 'h20M' + (x+10) + ' ' + (y+42) + 'h14" stroke="#a88bb0" stroke-width="3" stroke-linecap="round"/>';
    }
    function stethoscope(c, metal) {
      /* Tubing follows the chest; the chestpiece is carried round. */
      return scaleX('<path d="M140 110q-10 52 8 80q8 13 22 14" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M180 110q8 40-2 68q-4 12-14 20" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M166 204q14 8 24 2" fill="none" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M140 110l-6 22M180 110l6 22" stroke="' + metal + '" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="133" cy="136" r="5" fill="' + metal + '"/><circle cx="187" cy="136" r="5" fill="' + metal + '"/>',
        geo.kit) +
        shifted('<circle cx="202" cy="206" r="17" fill="' + metal + '"/><circle cx="202" cy="206" r="12" fill="#453257"/>' +
        '<circle cx="202" cy="206" r="6" fill="' + c + '"/>' +
        '<path d="M191 197q6-6 14-6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>', geo.shift.chestpiece);
    }
    if (kit.art === 'badge') part += shifted(badge(188, 158), geo.shift.badgeRight);
    if (kit.art === 'steth') part += stethoscope(kit.c1, kit.c2);
    if (kit.art === 'both' || kit.art === 'mentor')
      part += stethoscope(kit.c1, '#d8cfe0') + shifted(badge(102, 164), geo.shift.badgeLeft);
    if (kit.art === 'pens' || kit.art === 'mentor')
      part += (kit.art === 'pens' ? shifted(badge(188, 158), geo.shift.badgeRight) : '') +
        shifted('<rect x="118" y="182" width="6" height="34" rx="3" fill="#5a6fc0" transform="rotate(-7 121 199)"/>' +
        '<rect x="130" y="180" width="6" height="36" rx="3" fill="' + kit.c1 + '" transform="rotate(5 133 198)"/>' +
        '<rect x="141" y="184" width="7" height="30" rx="3.5" fill="#f8eff6"/>' +
        '<circle cx="144.5" cy="182" r="4.4" fill="#ffc4a3"/>', geo.shift.pens);
    if (kit.art === 'clipboard' || kit.art === 'mentor')
      part += shifted('<g transform="rotate(-7 76 286)"><rect x="42" y="228" width="68" height="112" rx="8" fill="' + (kit.art==='clipboard'?kit.c1:'#33204a') + '"/>' +
        '<rect x="50" y="240" width="52" height="92" rx="4" fill="#f8eff6"/>' +
        '<rect x="64" y="222" width="24" height="16" rx="6" fill="#b9a8d9"/>' +
        '<path d="M57 258h38M57 274h38M57 290h26" stroke="#a88bb0" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="' + pulsePath(55,318,42,20) + '" fill="none" stroke="#8a4f7d" stroke-width="3"/></g>',
        geo.shift.clipboard);
    fig += part; part = '';
    if (bag.art === 'pack' || bag.art === 'geopack')
      part += '<path d="M204 118q22 42 10 104" fill="none" stroke="' + bag.c1 + '" stroke-width="13"/>' +
           '<path d="M204 118q22 42 10 104" fill="none" stroke="' + bag.c2 + '" stroke-width="3.4" stroke-dasharray="8 7"/>';

    fig += scaleX(part, geo.torso);
    /* Height: one uniform scale about the soles, so a shorter nurse is
       the same nurse smaller, never a squashed one, feet on the floor. */
    s += geo.height === 1 ? fig
      : '<g transform="translate(160 456) scale(' + num(geo.height) + ') translate(-160 -456)">' + fig + '</g>';
    return '<svg viewBox="' + (opts.viewBox || '0 0 320 480') + '" role="img" aria-label="' +
      escapeHtml(opts.label || 'Your nurse in scrubs') + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  var CORE = {
    SAVE_KEY: SAVE_KEY, SHOP_ITEMS: SHOP_ITEMS, ITEM_BY_ID: ITEM_BY_ID, POWER_UPS: POWER_UPS,
    SLOT_LABELS: SLOT_LABELS, DEFAULT_EQUIPPED: DEFAULT_EQUIPPED, LEVELS: LEVELS,
    levelInfo: levelInfo, streakBonus: streakBonus, streakMilestoneCoins: streakMilestoneCoins,
    defaultSave: defaultSave, sanitizeSave: sanitizeSave, applyAnswer: applyAnswer,
    finishRoundRewards: finishRoundRewards, recordHistory: recordHistory,
    buyItem: buyItem, toggleEquip: toggleEquip, buyPowerUp: buyPowerUp,
    activatePowerUp: activatePowerUp, useElimination: useElimination, exchangeXP: exchangeXP,
    encodeBackup: encodeBackup, decodeBackup: decodeBackup,
    normalizeData: normalizeData, poolForMode: poolForMode,
    filterFlashcards: filterFlashcards, cardStats: cardStats, markCard: markCard,
    wrongReasonFor: wrongReasonFor, buildTermIndex: buildTermIndex, termMatcher: termMatcher,
    linkTerms: linkTerms, richText: richText, questionLeakGuard: questionLeakGuard,
    flashcardFrontGuard: flashcardFrontGuard, definitionLeaks: definitionLeaks,
    escapeHtml: escapeHtml, characterSVG: characterSVG, visualFor: visualFor,
    APPEARANCE_OPTIONS: APPEARANCE_OPTIONS, DEFAULT_APPEARANCE: DEFAULT_APPEARANCE,
    sanitizeAppearance: sanitizeAppearance, setAppearance: setAppearance,
    appearanceGeometry: appearanceGeometry, APPEARANCE_SLIDERS: APPEARANCE_SLIDERS,
    appearanceSliderLabel: appearanceSliderLabel,
    appearancePreviewBox: appearancePreviewBox,
    effectiveDailyStreak: effectiveDailyStreak, shuffle: shuffle
  };
  root.QuizCore = CORE;
  if (typeof module !== 'undefined' && module.exports) module.exports = CORE;
  if (typeof document === 'undefined') return;

  /* ================= browser screen ================= */
  var DATA = normalizeData(root.QUIZ_DATA);
  var VISUALS = root.QUIZ_VISUALS || { diagrams: {} };
  var VISUAL_MAP = root.QUIZ_VISUAL_MAP || { questions: {}, flashcards: {} };
  var TERM_INDEX = buildTermIndex(DATA.glossary);
  var MATCHER = termMatcher(TERM_INDEX);
  var app = document.getElementById('app');
  var screen = 'home', quiz = null, shopSlot = 'top', lastRound = null, levelFilter = 'all';
  var fc = { category: 'all', level: 'all', onlyLearning: false, shuffled: false,
             order: null, index: 0, flipped: false };
  var ACCENTS = ['#ff9eb5', '#a9b8ff', '#9fe8c9', '#ffc4a3', '#ffb7c9', '#c5b3ff'];

  function loadSave() {
    try { return sanitizeSave(JSON.parse(localStorage.getItem(SAVE_KEY) || 'null')); }
    catch (e) { return defaultSave(); }
  }
  var save = loadSave();
  function persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* private mode: play on */ }
  }
  function terms(text, suppressed) { return linkTerms(text, TERM_INDEX, MATCHER, suppressed); }
  function rich(text) { return richText(text, TERM_INDEX, MATCHER); }
  function esc(text) { return escapeHtml(text); }

  /* Original diagrams (visuals.js), assigned in visual-map.js. Leak
     rule, same spirit as the definition guard: before answering and on
     a flashcard front only the blank version is rendered (zero text in
     the drawing, a generic caption, and the diagram's blankAlt, never
     its title or caption). The labelled version, with tappable
     definitions in its title and caption, appears only once the answer
     is revealed, on a card back, and in the reference gallery. A
     missing visuals.js or mapping simply renders nothing, so the quiz
     never depends on a picture to work. */
  function visualFigure(diagramId, labeled, note) {
    var d = VISUALS.diagrams && VISUALS.diagrams[diagramId];
    if (!d || typeof d.svg !== 'function') return '';
    return '<figure class="quiz-visual' + (labeled ? ' labelled' : ' blank') + '">' +
      '<div class="quiz-visual-art" role="img" aria-label="' +
      esc(labeled ? d.alt : d.blankAlt) + '">' + d.svg(!!labeled) + '</div>' +
      '<figcaption>' + (labeled
        ? '<strong>' + terms(String(d.title || '').replace(/\.$/, '')) + '.</strong> ' + terms(d.caption)
        : esc(note || 'Diagram with its labels hidden. The labelled version appears after you answer.')) +
      '</figcaption></figure>';
  }
  function assignedVisual(map, id, revealed, note) {
    var v = visualFor(map, id, revealed);
    return v ? visualFigure(v.diagram, v.labeled, note) : '';
  }
  function categoryById(id) { return DATA.categories.filter(function (c) { return c.id === id; })[0]; }
  function levelLabel(l) { return l.charAt(0).toUpperCase() + l.slice(1); }
  function reducedMotion() {
    return save.reducedMotion || (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function toast(text) {
    var el = document.getElementById('toast');
    el.textContent = text; el.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { el.hidden = true; }, 3200);
  }
  function applyTheme() {
    var theme = ITEM_BY_ID[save.equipped.theme] || ITEM_BY_ID[DEFAULT_EQUIPPED.theme];
    document.documentElement.style.setProperty('--accent', theme.c1);
    document.documentElement.style.setProperty('--accent-2', theme.c2);
    document.body.classList.toggle('reduced-motion', reducedMotion());
  }
  function renderHeader() {
    var header = document.querySelector('.site-header');
    if (header) document.documentElement.style.setProperty(
      '--header-height', header.offsetHeight + 'px');
    var li = levelInfo(save.lifetimeXP);
    document.getElementById('stats').innerHTML =
      '<span class="stat stat-level"><span class="stat-label">Level</span>' + li.level + '</span>' +
      '<span class="stat stat-xp" title="Lifetime experience points"><span class="stat-label">Experience points</span>' + save.lifetimeXP + '</span>' +
      '<span class="stat stat-coins"><span class="stat-label">Coins</span>' + save.coins + '</span>' +
      '<span class="stat stat-streak"><span class="stat-label">Streak</span>' + save.streak + '</span>' +
      '<span class="stat stat-days"><span class="stat-label">Days</span>' + effectiveDailyStreak(save) + '</span>';
    document.getElementById('level-fill').style.width = Math.round(li.fraction * 100) + '%';
    var cardsTab = document.getElementById('tab-cards');
    if (cardsTab) cardsTab.hidden = !DATA.flashcards.length;
    ['home', 'cards', 'reference', 'shop', 'profile'].forEach(function (name) {
      var tab = document.getElementById('tab-' + name);
      if (!tab) return;
      var on = screen === name || (name === 'home' && (screen === 'quiz' || screen === 'results'));
      tab.classList.toggle('active', on);
      if (on) tab.setAttribute('aria-current', 'page'); else tab.removeAttribute('aria-current');
    });
  }

  function modeCard(mode, title, desc, count, accent, categoryId) {
    return '<button type="button" class="mode-card" style="--card-accent:' + accent + '" data-action="start" data-mode="' +
      mode + '"' + (categoryId ? ' data-category="' + esc(categoryId) + '"' : '') + (count ? '' : ' disabled') + '>' +
      '<span class="mode-title">' + esc(title) + '</span><span class="mode-desc">' + esc(desc) + '</span>' +
      '<span class="mode-count">' + (count ? count + (count === 1 ? ' question' : ' questions') : 'Nothing here yet') + '</span></button>';
  }
  function levelChips(current, action) {
    return '<div class="chip-row" role="group" aria-label="Level filter">' +
      ['all'].concat(LEVELS).map(function (l) {
        return '<button type="button" class="chip' + (current === l ? ' active' : '') + '" data-action="' +
          action + '" data-level="' + l + '" aria-pressed="' + (current === l) + '">' +
          (l === 'all' ? 'All levels' : levelLabel(l)) + '</button>';
      }).join('') + '</div>';
  }
  function renderHome() {
    var li = levelInfo(save.lifetimeXP);
    var all = poolForMode(DATA, 'full', null, save.missed, levelFilter).length;
    var terminology = poolForMode(DATA, 'terminology', null, save.missed, levelFilter).length;
    var missed = poolForMode(DATA, 'missed', null, save.missed).length;
    var html = '';
    if (DATA.placeholder)
      html += '<p class="notice"><strong>Placeholder questions.</strong> The real question file has not been dropped in yet, so these are only here to test the site.</p>';
    html += '<section class="hero"><div class="hero-copy">' +
      '<p class="eyebrow">Night shift on the ward</p>' +
      '<h1>Healthcare Core Facts Study Guide</h1>' +
      '<p class="muted">Vitals, labs, organ systems, safety, red flags and medical terminology, with tappable definitions, flashcards, a study reference, experience points (XP), levels, streaks, coins, and a shop for your nurse. Progress saves on this device.</p>' +
      '<div class="level-card"><div><strong>Level ' + li.level + '</strong><span class="muted"> · ' + li.intoLevel + ' of ' + li.needForNext +
      ' experience points to the next level</span></div><div class="bar"><span style="width:' + Math.round(li.fraction * 100) + '%"></span></div>' +
      '<p class="small muted">' + save.totalAnswered + ' answered · ' +
      (save.totalAnswered ? Math.round(save.totalCorrect / save.totalAnswered * 100) : 0) +
      ' percent correct · best streak ' + save.bestStreak + ' · ' + save.coins + ' coins</p></div></div>' +
      '<div class="hero-art">' + characterSVG(save.equipped, { uid: 'hero', appearance: save.appearance }) + '</div></section>';

    html += '<section class="section"><h2>Choose a round</h2>' + levelChips(levelFilter, 'level-filter') +
      '<p class="small muted">The level filter shapes every round below except Retry Missed, which always includes everything you have missed.</p>' +
      '<div class="mode-grid">' +
      modeCard('quick', 'Quick 10', 'Ten mixed questions. The normal daily session.', Math.min(10, all), '#ffc4a3') +
      modeCard('full', 'Full Run', 'Every question at this level, shuffled. A long shift.', all, '#ff9eb5') +
      modeCard('terminology', 'Terminology', 'Medical words, prefixes, suffixes and what they really mean.', terminology, '#a9b8ff') +
      modeCard('missed', 'Retry Missed', 'Only questions you have missed. Get one right and it leaves the list.', missed, '#9fe8c9') +
      (DATA.flashcards.length
        ? '<button type="button" class="mode-card" style="--card-accent:#c5b3ff" data-action="nav" data-screen="cards">' +
          '<span class="mode-title">Flashcards</span><span class="mode-desc">The same facts as flip cards. Mark what you know and what you are still learning.</span>' +
          '<span class="mode-count">' + DATA.flashcards.length + ' cards</span></button>' : '') +
      '</div></section>';

    html += '<section class="section"><h2>Practice by category</h2><div class="module-grid">';
    DATA.categories.forEach(function (c, i) {
      var qs = poolForMode(DATA, 'category', c.id, save.missed, levelFilter);
      var everything = poolForMode(DATA, 'category', c.id, save.missed, 'all');
      if (!everything.length) return;
      var right = 0, seen = 0;
      everything.forEach(function (q) {
        var p = save.perQuestion[q.id];
        if (p && (p.right || p.wrong)) { seen++; if (p.right) right++; }
      });
      html += '<button type="button" class="module-card" style="--card-accent:' + ACCENTS[i % ACCENTS.length] +
        '" data-action="start" data-mode="category" data-category="' + esc(c.id) + '"' + (qs.length ? '' : ' disabled') + '>' +
        '<span class="module-kicker">Category</span>' +
        '<span class="module-title">' + esc(c.title) + '</span>' +
        (c.blurb ? '<span class="mode-desc">' + esc(c.blurb) + '</span>' : '') +
        '<span class="mode-count">' + qs.length + ' questions' +
        (seen ? ' · ' + right + ' of ' + seen + ' seen answered right at least once' : '') + '</span>' +
        '<span class="bar small-bar"><span style="width:' + (everything.length ? Math.round(right / everything.length * 100) : 0) + '%"></span></span></button>';
    });
    html += '</div></section>';
    if (!DATA.questions.length)
      html += '<p class="notice">No questions loaded. Check that data.js sits beside this page and sets window.QUIZ_DATA.</p>';
    return html;
  }

  function startQuiz(mode, categoryId) {
    var pool = poolForMode(DATA, mode, categoryId, save.missed, levelFilter);
    if (!pool.length) { toast('Nothing to play in that round yet.'); return; }
    pool = shuffle(pool);
    if (mode === 'quick') pool = pool.slice(0, 10);
    var category = categoryById(categoryId);
    var labels = { quick: 'Quick 10', full: 'Full Run', terminology: 'Terminology',
                   missed: 'Retry Missed', category: category ? category.title : 'Category practice' };
    quiz = {
      mode: mode, label: labels[mode] || 'Quiz', categoryId: categoryId || '',
      items: pool.map(function (item) {
        return { item: item, guard: questionLeakGuard(item, TERM_INDEX, MATCHER),
                 order: shuffle(item.choices.map(function (_, i) { return i; })) };
      }),
      index: 0, score: 0, answered: false, chosen: -1, result: null,
      removed: [], crossed: [], eliminationUsed: false, message: '',
      xpEarned: 0, coinsEarned: 0, earned: [], finished: false
    };
    screen = 'quiz';
    render();
  }
  function current() { return quiz.items[quiz.index]; }
  function correctDisplay(entry) { return entry.order.indexOf(entry.item.answer); }

  function powerUpBar() {
    var a = save.activeEffects;
    var armed = { 'double-xp': a.doubleXP, 'challenge': a.challenge, 'streak-shield': a.streakShield,
                  'second-chance': a.secondChance, 'coin-rush': a.coinRushLeft > 0, 'xp-boost': a.xpBoostLeft > 0 };
    var html = '<div class="power-bar" aria-label="Power-ups"><p class="power-label">Power-ups</p><div class="power-chips">';
    POWER_UPS.forEach(function (u) {
      var count = save.powerUps[u.id];
      var elimination = u.id === 'hint' || u.id === 'fifty-fifty';
      var disabled = quiz.answered || (!armed[u.id] && count <= 0) ||
                     (elimination && quiz.eliminationUsed) || !!armed[u.id];
      var note = armed[u.id] ? (u.id === 'coin-rush' ? a.coinRushLeft + ' left'
                              : u.id === 'xp-boost' ? a.xpBoostLeft + ' left' : 'Ready') : '×' + count;
      html += '<button type="button" class="power-chip' + (armed[u.id] ? ' armed' : '') +
        '" data-action="power" data-id="' + u.id + '" title="' + esc(u.desc) + '" aria-label="' +
        esc(u.name + '. ' + u.desc + ' You have ' + count + '.') + '"' + (disabled ? ' disabled' : '') + '>' +
        '<span class="power-icon" aria-hidden="true">' + esc(u.icon) + '</span>' +
        '<span class="power-name">' + esc(u.name) + '</span><span class="power-note">' + esc(note) + '</span></button>';
    });
    return html + '</div></div>';
  }
  function answerTeaching(entry) {
    var item = entry.item, chosenOriginal = entry.order[quiz.chosen];
    var correct = chosenOriginal === item.answer;
    var html = '<div class="teaching ' + (correct ? 'good' : 'bad') + '" aria-live="polite">' +
      '<h3>' + (correct ? 'Correct' : 'Not quite') + '</h3>';
    if (!correct) {
      var reason = wrongReasonFor(item, chosenOriginal);
      html += '<p><strong>Why your answer is wrong:</strong> ' +
        (reason ? terms(reason) : 'It does not match the standard facts for this question.') + '</p>';
    }
    html += '<p><strong>Why the correct answer is right:</strong> ' + terms(item.why) + '</p>';
    var others = entry.order.filter(function (orig) {
      return orig !== item.answer && orig !== chosenOriginal && wrongReasonFor(item, orig);
    });
    if (others.length) {
      html += '<details class="others"><summary>Why the other choices are wrong</summary><ul>';
      others.forEach(function (orig) {
        html += '<li><strong>' + terms(item.choices[orig]) + ':</strong> ' + terms(wrongReasonFor(item, orig)) + '</li>';
      });
      html += '</ul></details>';
    }
    var r = quiz.result || {};
    html += '<p class="reward-line">+' + (r.xp || 0) + ' experience points · +' + (r.coins || 0) + ' coins' +
      (r.shieldUsed ? ' · Streak Shield kept your streak' : '') +
      (r.levelUp ? ' · Level ' + r.levelUp + ' reached' : '') +
      ((r.earned || []).length ? ' · Earned: ' + r.earned.map(function (id) { return POWER_UP_BY_ID[id].name; }).join(', ') : '') +
      '</p></div>';
    return html;
  }
  function renderQuiz() {
    var entry = current(), item = entry.item;
    var category = categoryById(item.category);
    var kicker = (category ? category.title : item.category) + ' · ' + levelLabel(item.level);
    var html = '<section class="quiz-head"><button type="button" class="btn btn-ghost" data-action="quit">Leave round</button>' +
      '<p class="muted">' + esc(quiz.label) + ' · question ' + (quiz.index + 1) + ' of ' + quiz.items.length +
      ' · score ' + quiz.score + '</p></section>' +
      '<div class="bar quiz-bar"><span style="width:' + Math.round(quiz.index / quiz.items.length * 100) + '%"></span></div>' +
      '<article class="card question-card"><p class="eyebrow">' + esc(kicker) + '</p>' +
      '<h2 class="question">' +
      (quiz.answered ? terms(item.q) : terms(item.q, entry.guard.suppressedStemIds)) + '</h2>' +
      /* quiz.answered is set only on a recorded final answer. Second
         Chance returns before setting it, so a caught first attempt
         re-renders this same blank diagram and reveals no labels. */
      assignedVisual(VISUAL_MAP.questions, item.id, quiz.answered);
    if (quiz.message) html += '<p class="notice" aria-live="polite">' + esc(quiz.message) + '</p>';
    html += '<div class="choices">';
    entry.order.forEach(function (orig, display) {
      var removed = quiz.removed.indexOf(display) >= 0;
      var crossed = quiz.crossed.indexOf(display) >= 0;
      var cls = 'choice', mark = '';
      if (quiz.answered && orig === item.answer) { cls += ' correct'; mark = 'Correct answer'; }
      else if (quiz.answered && display === quiz.chosen) { cls += ' wrong'; mark = 'Your answer'; }
      if (removed) cls += ' removed';
      if (crossed) cls += ' crossed';
      var inactive = quiz.answered || removed || crossed;
      /* A choice is a panel, not a button, so tappable definition buttons
         can live inside it. The letter is the real keyboard button;
         tapping anywhere else on the panel answers too. Before
         answering, choices link only when no choice holds a glossary
         term at all (see the leak guard); after, everything links. */
      html += '<div class="' + cls + (inactive ? ' inactive' : '') + '" data-choice="' + display + '">' +
        '<button type="button" class="choice-letter" data-action="answer" data-index="' + display +
        '" aria-label="Answer ' + 'ABCD'[display] + ': ' + esc(item.choices[orig]) + '"' +
        (inactive ? ' disabled' : '') + '>' + 'ABCD'[display] + '</button>' +
        '<span class="choice-text">' +
        ((quiz.answered || entry.guard.linkChoices) ? terms(item.choices[orig]) : esc(item.choices[orig])) +
        '</span>' +
        (mark ? '<span class="choice-mark">' + mark + '</span>' : '') +
        (removed ? '<span class="choice-mark">Removed</span>' : '') +
        (crossed && !quiz.answered ? '<span class="choice-mark">Crossed out</span>' : '') + '</div>';
    });
    html += '</div>';
    if (quiz.answered) {
      html += answerTeaching(entry) +
        '<button type="button" class="btn btn-primary btn-wide" data-action="next">' +
        (quiz.index + 1 >= quiz.items.length ? 'See results' : 'Next question') + '</button>';
    } else {
      html += powerUpBar();
    }
    return html + '</article>';
  }
  function answerChoice(display) {
    if (!quiz || quiz.answered) return;
    var entry = current();
    if (quiz.removed.indexOf(display) >= 0 || quiz.crossed.indexOf(display) >= 0) return;
    var correct = display === correctDisplay(entry);
    if (!correct && save.activeEffects.secondChance) {
      /* No reason, no correct answer, no definition change: the guard
         stays exactly as it was, so nothing leaks before the retry. */
      save.activeEffects.secondChance = false;
      quiz.crossed.push(display);
      quiz.message = 'Second Chance caught that attempt. It was not recorded. Answer the same question again.';
      persist(); render(); return;
    }
    quiz.answered = true; quiz.chosen = display; quiz.message = '';
    if (correct) quiz.score++;
    quiz.result = applyAnswer(save, correct, entry.item.id);
    quiz.xpEarned += quiz.result.xp;
    quiz.coinsEarned += quiz.result.coins;
    quiz.earned = quiz.earned.concat(quiz.result.earned);
    persist(); render();
    if (correct) celebrate();
  }
  function nextQuestion() {
    if (quiz.index + 1 < quiz.items.length) {
      quiz.index++; quiz.answered = false; quiz.chosen = -1; quiz.result = null;
      quiz.removed = []; quiz.crossed = []; quiz.eliminationUsed = false; quiz.message = '';
      render(); root.scrollTo(0, 0); return;
    }
    if (!quiz.finished) {
      quiz.finished = true;
      var bonus = finishRoundRewards(save, quiz.score, quiz.items.length);
      quiz.coinsEarned += bonus.coins;
      quiz.earned = quiz.earned.concat(bonus.earned);
      recordHistory(save, quiz.label, quiz.score, quiz.items.length, quiz.xpEarned, quiz.coinsEarned);
      lastRound = { mode: quiz.mode, label: quiz.label, categoryId: quiz.categoryId,
                    score: quiz.score, total: quiz.items.length, xp: quiz.xpEarned,
                    coins: quiz.coinsEarned, earned: quiz.earned };
      persist();
    }
    screen = 'results'; render(); root.scrollTo(0, 0);
  }
  function renderResults() {
    var r = lastRound || { label: 'Quiz', score: 0, total: 0, xp: 0, coins: 0, earned: [] };
    var pct = r.total ? Math.round(r.score / r.total * 100) : 0;
    return '<section class="hero"><div class="hero-copy"><p class="eyebrow">Round finished</p>' +
      '<h1>' + r.score + ' of ' + r.total + ' · ' + pct + ' percent</h1>' +
      '<p class="muted">' + esc(r.label) + '. You earned ' + r.xp + ' experience points and ' + r.coins +
      ' coins, finishing bonus included. You now have ' + save.coins + ' coins.</p>' +
      (r.earned.length ? '<p><strong>Power-ups earned:</strong> ' +
        r.earned.map(function (id) { return POWER_UP_BY_ID[id] ? POWER_UP_BY_ID[id].name : id; }).join(', ') + '</p>' : '') +
      '<div class="button-row">' +
      '<button type="button" class="btn btn-primary" data-action="again">Play this round again</button>' +
      '<button type="button" class="btn btn-ghost" data-action="nav" data-screen="shop">Open the shop</button>' +
      '<button type="button" class="btn btn-ghost" data-action="nav" data-screen="home">All rounds</button></div></div>' +
      '<div class="hero-art">' + characterSVG(save.equipped, { uid: 'results', appearance: save.appearance }) + '</div></section>';
  }

  /* ================= flashcards screen ================= */
  function fcDeck() {
    var deck = filterFlashcards(DATA.flashcards, save.cardMarks, fc);
    if (fc.shuffled && fc.order) {
      var byId = {};
      deck.forEach(function (c) { byId[c.id] = c; });
      var ordered = fc.order.map(function (id) { return byId[id]; }).filter(Boolean);
      deck.forEach(function (c) { if (fc.order.indexOf(c.id) < 0) ordered.push(c); });
      deck = ordered;
    }
    fc.index = Math.max(0, Math.min(fc.index, Math.max(0, deck.length - 1)));
    return deck;
  }
  function fcMove(step) {
    var deck = fcDeck();
    if (!deck.length) return;
    fc.index = (fc.index + step + deck.length) % deck.length;
    fc.flipped = false;
    render();
  }
  function renderCards() {
    var deck = fcDeck();
    var overall = cardStats(DATA.flashcards, save.cardMarks);
    var inFilter = cardStats(filterFlashcards(DATA.flashcards, save.cardMarks,
      { category: fc.category, level: fc.level }), save.cardMarks);
    var html = '<p class="eyebrow">Flashcards</p><h1>The facts, as cards.</h1>' +
      '<p class="muted">Tap a card to flip it. Dotted words open their definition without flipping. ' +
      'Keyboard: space flips, arrow keys move, K marks Know it, L marks Still learning.</p>' +
      '<p class="fc-stats"><strong>' + overall.known + ' known</strong> · ' + overall.learning +
      ' still learning · ' + overall.unmarked + ' unmarked, of ' + overall.total + ' cards' +
      (fc.category !== 'all' || fc.level !== 'all'
        ? ' <span class="muted">(this filter: ' + inFilter.known + ' known, ' + inFilter.learning +
          ' still learning, ' + inFilter.unmarked + ' unmarked)</span>' : '') + '</p>' +
      '<div class="fc-filters"><label>Category <select id="fc-category">' +
      '<option value="all">All categories</option>' +
      DATA.categories.filter(function (c) {
        return DATA.flashcards.some(function (x) { return x.category === c.id; });
      }).map(function (c) {
        return '<option value="' + esc(c.id) + '"' + (fc.category === c.id ? ' selected' : '') + '>' + esc(c.title) + '</option>';
      }).join('') + '</select></label>' +
      levelChips(fc.level, 'fc-level') +
      '<div class="chip-row">' +
      '<button type="button" class="chip' + (fc.onlyLearning ? ' active' : '') + '" data-action="fc-learning" aria-pressed="' +
      fc.onlyLearning + '">Still learning only</button>' +
      '<button type="button" class="chip' + (fc.shuffled ? ' active' : '') + '" data-action="fc-shuffle" aria-pressed="' +
      fc.shuffled + '">' + (fc.shuffled ? 'Shuffled · shuffle again' : 'Shuffle') + '</button>' +
      (fc.shuffled ? '<button type="button" class="chip" data-action="fc-unshuffle">Back in order</button>' : '') +
      '</div></div>';
    if (!deck.length) {
      return html + '<p class="notice">' + (fc.onlyLearning
        ? 'Nothing marked Still learning in this filter. Either it is all known, or nothing is marked yet.'
        : 'No cards in this filter yet.') + '</p>' + fcResetRow();
    }
    var card = deck[fc.index];
    var category = categoryById(card.category);
    /* Both faces sit in the page for the flip, so only the face now
       showing gets a diagram: blank on the front, labelled on the back,
       and the labelled drawing is never in the page before the flip.
       Tapping the picture flips like tapping anywhere else on the card;
       definition buttons in the caption carry data-action, so they open
       the definition without flipping, exactly as in the card text. */
    var cardVisual = assignedVisual(VISUAL_MAP.flashcards, card.id, fc.flipped,
      'Diagram with its labels hidden. Flip the card for the labelled version.');
    var mark = save.cardMarks[card.id];
    html += '<p class="fc-position">Card ' + (fc.index + 1) + ' of ' + deck.length +
      (mark ? ' · <span class="fc-mark fc-mark-' + mark + '">' + (mark === 'known' ? 'Know it' : 'Still learning') + '</span>' : '') + '</p>' +
      '<div class="bar fc-bar"><span style="width:' + Math.round((fc.index + 1) / deck.length * 100) + '%"></span></div>' +
      '<div class="flashcard' + (fc.flipped ? ' flipped' : '') + (cardVisual ? ' has-visual' : '') +
      '" id="flashcard" tabindex="0" role="button" ' +
      'aria-label="' + (fc.flipped ? 'Card back. Activate to see the front.' : 'Card front. Activate to flip and see the answer.') + '">' +
      '<div class="flashcard-inner">' +
      '<div class="flashcard-face flashcard-front" ' + (fc.flipped ? 'aria-hidden="true" inert' : '') + '>' +
        '<p class="fc-kicker">' + esc((category ? category.title : card.category) + ' · ' + levelLabel(card.level) +
          (card.tag ? ' · ' + card.tag : '')) + '</p>' +
        '<p class="fc-front-text">' + terms(card.front, flashcardFrontGuard(card, TERM_INDEX, MATCHER)) + '</p>' +
        (fc.flipped ? '' : cardVisual) +
        '<p class="fc-hint">Tap to flip</p></div>' +
      '<div class="flashcard-face flashcard-back" ' + (fc.flipped ? '' : 'aria-hidden="true" inert') + '>' +
        '<p class="fc-kicker">Answer' + (card.tag ? ' · ' + esc(card.tag) : '') + '</p>' +
        '<p class="fc-back-text">' + terms(card.back) + '</p>' +
        (fc.flipped ? cardVisual : '') +
        '<p class="fc-hint">Tap to flip back</p></div>' +
      '</div></div>' +
      '<div class="fc-actions">' +
      '<button type="button" class="btn btn-ghost" data-action="fc-prev" aria-label="Previous card">← Previous</button>' +
      '<button type="button" class="btn btn-learning" data-action="fc-mark" data-mark="learning">Still learning</button>' +
      '<button type="button" class="btn btn-primary" data-action="fc-mark" data-mark="known">Know it</button>' +
      '<button type="button" class="btn btn-ghost" data-action="fc-next" aria-label="Next card">Next →</button></div>' +
      '<p class="small muted">Marking a card moves to the next one. The first time a card is ever marked Know it, it pays 2 experience points. Cards never pay coins, so practice stays the way to earn the shop.</p>';
    return html + fcResetRow();
  }
  function fcResetRow() {
    return '<div class="button-row"><button type="button" class="btn btn-danger" data-action="fc-reset">Reset flashcard markings</button></div>';
  }
  function wireCards() {
    var select = document.getElementById('fc-category');
    if (select) select.addEventListener('change', function () {
      fc.category = select.value; fc.index = 0; fc.flipped = false; render();
    });
    var card = document.getElementById('flashcard');
    if (!card) return;
    var startX = null;
    card.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    card.addEventListener('pointerup', function (e) {
      if (startX == null) return;
      var dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 64 && !e.target.closest('.term')) {
        card.dataset.swiped = '1';
        fcMove(dx < 0 ? 1 : -1);
      }
    });
  }

  /* ================= reference screen ================= */
  function renderReference() {
    var html = '<p class="eyebrow">Study reference</p><h1>The ward chart.</h1>' +
      '<p class="notice"><strong>Study ranges, not clinical orders.</strong> These are common adult study ranges for learning. Real ranges vary by laboratory, age, pregnancy, and the patient in front of you, so always follow your laboratory, employer, and clinician instructions in real care.</p>' +
      '<p class="muted">Dotted words are tappable definitions, here and everywhere else on this site.</p>';
    var diagramIds = Object.keys(VISUALS.diagrams || {});
    if (diagramIds.length) {
      html += '<section class="section diagram-section"><h2>Diagrams</h2>' +
        '<p class="muted">' + diagramIds.length + ' original diagrams, all labelled here. ' +
        'In practice and on a flashcard front the same pictures appear with their labels ' +
        'hidden, and the labelled version waits until you have answered or flipped. ' +
        'Dotted words in the captions are tappable definitions.</p>' +
        '<div class="diagram-grid">' +
        diagramIds.map(function (id) { return visualFigure(id, true); }).join('') +
        '</div></section>';
    }
    if (!DATA.reference.length) html += '<p class="muted">No reference sections in the data yet.</p>';
    DATA.reference.forEach(function (section, i) {
      html += '<section class="section reference-section" style="--card-accent:' + ACCENTS[i % ACCENTS.length] +
        '"><h2>' + terms(section.title) + '</h2><div class="card">';
      section.groups.forEach(function (g) {
        if (g.title) html += '<h3 class="reference-group">' + terms(g.title) + '</h3>';
        html += '<ul class="reference-items">' + g.items.map(function (item) {
          return '<li>' + rich(item) + '</li>';
        }).join('') + '</ul>';
      });
      html += '</div></section>';
    });
    if (DATA.glossary.length) {
      html += '<section class="section"><h2>Glossary</h2><div class="card"><dl class="glossary">' +
        DATA.glossary.map(function (g) {
          return '<div><dt>' + esc(g.term) + '</dt><dd>' + terms(g.def) + '</dd></div>';
        }).join('') + '</dl></div></section>';
    }
    if (DATA.sources.length) {
      html += '<section class="section"><h2>Sources</h2><div class="card"><ul class="reference-items">' +
        DATA.sources.map(function (s) {
          return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + '</a></li>';
        }).join('') + '</ul></div></section>';
    }
    return html;
  }

  function itemPreview(item) {
    if (item.slot === 'theme')
      return '<div class="theme-preview" style="--p1:' + item.c1 + ';--p2:' + item.c2 + '" aria-hidden="true">' +
             '<span></span><span></span><span></span></div>';
    var equipped = Object.assign({}, save.equipped);
    equipped[item.slot] = item.id;
    return characterSVG(equipped, { uid: 'p' + item.id.replace(/-/g, ''),
                                     viewBox: appearancePreviewBox(item.slot, save.appearance),
                                     appearance: save.appearance,
                                     label: 'Preview of ' + item.name + ' on your nurse' });
  }
  /* Who the nurse is, always free and kept apart from the coin shop:
     traits a person picks, no race button. The preview sticks beside
     the controls (above them on a phone) and redraws on every slider
     step, so size and height are judged on the nurse, not the number.
     Choices save on this device and travel in backup codes. */
  function renderCharacterPanel() {
    var a = sanitizeAppearance(save.appearance);
    function chips(key, title) {
      var html = '<div class="appearance-group" role="group" aria-label="' + esc(title) + '">' +
        '<h3>' + esc(title) + '</h3><div class="chip-row">';
      APPEARANCE_OPTIONS[key].forEach(function (o) {
        var swatch = o.skin || o.c;
        html += '<button type="button" class="chip' + (a[key] === o.id ? ' active' : '') +
          '" aria-pressed="' + (a[key] === o.id) + '" data-action="appearance" data-key="' + key +
          '" data-id="' + o.id + '">' +
          (swatch ? '<span class="swatch" aria-hidden="true" style="background:' + swatch + '"></span>' : '') +
          esc(o.label) + '</button>';
      });
      html += '</div>';
      if (key === 'facialHair' && a.hairStyle === 'hijab')
        html += '<p class="small muted">Covered while the hijab is on. Your choice is kept for when you change the hair.</p>';
      return html + '</div>';
    }
    function slider(key) {
      var c = APPEARANCE_SLIDERS[key], id = 'appearance-' + key;
      return '<div class="appearance-group appearance-slider">' +
        '<div class="slider-head"><h3><label for="' + id + '">' + esc(c.label) + '</label></h3>' +
        '<output id="' + id + '-value" for="' + id + '">' +
        esc(appearanceSliderLabel(key, a[key])) + '</output></div>' +
        '<input type="range" id="' + id + '" min="' + c.min + '" max="' + c.max +
        '" step="' + c.step + '" value="' + a[key] + '" data-appearance-slider="' + key +
        '" aria-describedby="' + id + '-help">' +
        '<div class="slider-ends" aria-hidden="true"><span>' + esc(c.low) + '</span><span>' +
        esc(c.high) + '</span></div>' +
        '<p class="small muted" id="' + id + '-help">' + esc(c.help) + '</p></div>';
    }
    var controls = chips('skin', 'Skin tone') + chips('hairStyle', 'Hair or covering') +
      chips('hairColor', 'Hair colour') +
      (a.hairStyle === 'hijab' ? chips('covering', 'Hijab colour') : '') +
      chips('body', 'Body') + slider('bodyShape') + slider('build') + slider('height') +
      chips('facialHair', 'Facial hair');
    return '<section class="card appearance"><h2>Your character, always free</h2>' +
      '<p class="muted">Skin tone, hair, body, shape, build, height and facial hair cost no coins, ever. ' +
      'Drag a slider and the nurse changes with it. Your choices save on this device and travel in your ' +
      'backup code, and every scrubs top, coat, cap and bag in the shop is fitted to the nurse you pick.</p>' +
      '<div class="appearance-layout"><div class="appearance-preview" id="appearance-preview">' +
      characterSVG(save.equipped, { uid: 'character', appearance: save.appearance }) + '</div>' +
      '<div class="appearance-controls">' + controls +
      '<div class="button-row"><button type="button" class="btn btn-ghost" ' +
      'data-action="reset-appearance">Back to the original nurse</button></div>' +
      '</div></div></section>';
  }
  function renderShop() {
    var html = '<section class="shop-top"><div class="shop-art">' + characterSVG(save.equipped, { uid: 'shop', appearance: save.appearance }) + '</div>' +
      '<div><p class="eyebrow">Shop</p><h1>Dress your nurse for the night shift.</h1>' +
      '<p class="muted">' + SHOP_ITEMS.length + ' cosmetics and ' + POWER_UPS.length +
      ' power-ups, every one at a fixed coin price. Who your nurse is (the Your character tab) is always free. No real money, no random boxes. A correct answer pays 5 coins, finishing a round pays more, and spendable experience points exchange at 5 for 1 coin. Your level runs on lifetime points, so spending never lowers it.</p>' +
      '<p><strong>' + save.coins + ' coins</strong> · ' + save.spendableXP + ' spendable experience points</p>' +
      '<div class="button-row"><button type="button" class="btn btn-ghost" data-action="exchange" data-amount="50">Exchange 50 experience points for 10 coins</button>' +
      '<button type="button" class="btn btn-ghost" data-action="exchange" data-amount="all">Exchange all</button></div></div></section>';
    html += '<div class="slot-tabs" role="tablist" aria-label="Shop sections">';
    ['character', 'powerups'].concat(Object.keys(SLOT_LABELS)).forEach(function (slot) {
      html += '<button type="button" role="tab" aria-selected="' + (shopSlot === slot) +
        '" class="slot-tab' + (shopSlot === slot ? ' active' : '') + '\" data-action=\"slot\" data-slot=\"' + slot + '\">' +
        esc(slot === 'character' ? 'Your character · Free' : slot === 'powerups' ? 'Power-ups' : SLOT_LABELS[slot]) + '</button>';
    });
    html += '</div>';
    if (shopSlot === 'character') return html + renderCharacterPanel();
    if (shopSlot === 'powerups') {
      html += '<div class="shop-grid">';
      POWER_UPS.forEach(function (u) {
        html += '<article class="shop-card"><div class="power-big" aria-hidden="true">' + esc(u.icon) + '</div>' +
          '<p class="rarity">You have ' + save.powerUps[u.id] + '</p><h3>' + esc(u.name) + '</h3>' +
          '<p class="small muted">' + esc(u.desc) + '</p><p class="small muted"><strong>Earn it:</strong> ' + esc(u.earned) + '</p>' +
          '<button type="button" class="btn ' + (save.coins >= u.price ? 'btn-primary' : 'btn-ghost') +
          '" data-action="buy-power" data-id="' + u.id + '"' + (save.coins >= u.price ? '' : ' disabled') + '>' +
          (save.coins >= u.price ? 'Buy for ' + u.price + ' coins' : u.price + ' coins · need ' + (u.price - save.coins) + ' more') +
          '</button></article>';
      });
      return html + '</div>';
    }
    html += '<div class="shop-grid">';
    SHOP_ITEMS.filter(function (i) { return i.slot === shopSlot; }).forEach(function (item) {
      var owned = save.ownedItems.indexOf(item.id) >= 0;
      var on = save.equipped[item.slot] === item.id;
      html += '<article class="shop-card rarity-' + item.rarity.toLowerCase() + '">' +
        '<div class="shop-preview">' + itemPreview(item) + '</div>' +
        '<p class="rarity">' + esc(item.rarity) + (item.price ? ' · ' + item.price + ' coins' : ' · Free') + '</p>' +
        '<h3>' + esc(item.name) + '</h3>';
      if (owned)
        html += '<button type="button" class="btn ' + (on ? 'btn-ghost' : 'btn-primary') +
          '" data-action="equip" data-id="' + item.id + '">' + (on ? 'Wearing it now' : 'Wear it') + '</button>';
      else
        html += '<button type="button" class="btn ' + (save.coins >= item.price ? 'btn-primary' : 'btn-ghost') +
          '" data-action="buy" data-id="' + item.id + '"' + (save.coins >= item.price ? '' : ' disabled') + '>' +
          (save.coins >= item.price ? 'Buy for ' + item.price + ' coins' : 'Need ' + (item.price - save.coins) + ' more coins') + '</button>';
      html += '</article>';
    });
    return html + '</div>';
  }

  function renderProfile() {
    var li = levelInfo(save.lifetimeXP);
    var cards = cardStats(DATA.flashcards, save.cardMarks);
    var html = '<p class="eyebrow">Progress</p><h1>Your shift record</h1>' +
      '<div class="stats-grid">' +
      [['Level', li.level], ['Lifetime experience points', save.lifetimeXP],
       ['Spendable experience points', save.spendableXP], ['Coins', save.coins],
       ['Answered', save.totalAnswered],
       ['Correct', save.totalAnswered ? Math.round(save.totalCorrect / save.totalAnswered * 100) + ' percent' : '0 percent'],
       ['Current streak', save.streak], ['Best streak', save.bestStreak],
       ['Day streak', effectiveDailyStreak(save)],
       ['Missed waiting', poolForMode(DATA, 'missed', null, save.missed).length],
       ['Flashcards known', cards.known + ' of ' + cards.total],
       ['Still learning', cards.learning]
      ].map(function (r) {
        return '<div class="stat-card"><span>' + esc(r[0]) + '</span><strong>' + esc(r[1]) + '</strong></div>';
      }).join('') + '</div>';
    html += '<section class="section"><h2>Category accuracy</h2><div class="card">';
    DATA.categories.forEach(function (c) {
      var qs = poolForMode(DATA, 'category', c.id, save.missed, 'all');
      if (!qs.length) return;
      var right = 0, wrong = 0;
      qs.forEach(function (q) {
        var p = save.perQuestion[q.id] || {}; right += p.right || 0; wrong += p.wrong || 0;
      });
      var total = right + wrong;
      html += '<div class="accuracy-row"><div><strong>' + esc(c.title) + '</strong></div><span>' +
        (total ? Math.round(right / total * 100) + ' percent of ' + total + ' answers' : 'Not started') + '</span>' +
        '<span class="bar small-bar"><span style="width:' + (total ? Math.round(right / total * 100) : 0) + '%"></span></span></div>';
    });
    html += '</div></section><section class="section"><h2>Recent rounds</h2><div class="card">' +
      (save.history.length ? '<ul class="history">' + save.history.slice(0, 15).map(function (h) {
        return '<li><strong>' + esc(h.mode) + '</strong><span>' + h.score + ' of ' + h.total + ' · +' + h.xp +
          ' experience points · +' + h.coins + ' coins · ' + esc(h.date) + '</span></li>';
      }).join('') + '</ul>' : '<p class="muted">No rounds finished yet. A Quick 10 is a good first shift.</p>') +
      '</div></section>';
    html += '<section class="section"><h2>Settings and backup</h2><div class="card">' +
      '<label class="check-row"><input type="checkbox" id="reduced-motion"' + (save.reducedMotion ? ' checked' : '') +
      '> Reduce motion and celebration effects</label>' +
      '<p class="muted">Progress, flashcard markings included, saves in this browser on this device only. Copy a backup code before clearing site data or moving devices, then paste it here to restore.</p>' +
      '<label for="backup-out"><strong>Your backup code</strong></label>' +
      '<textarea id="backup-out" readonly rows="4">' + esc(encodeBackup(save)) + '</textarea>' +
      '<div class="button-row"><button type="button" class="btn btn-ghost" data-action="copy-backup">Copy backup code</button></div>' +
      '<label for="backup-in"><strong>Restore a backup code</strong></label>' +
      '<textarea id="backup-in" rows="4" placeholder="Paste a backup code from this study guide"></textarea>' +
      '<div class="button-row"><button type="button" class="btn btn-primary" data-action="import-backup">Restore backup</button>' +
      '<button type="button" class="btn btn-danger" data-action="reset">Erase progress on this device</button></div>' +
      '</div></section>';
    return html;
  }

  function celebrate() {
    if (reducedMotion()) return;
    var fx = ITEM_BY_ID[save.equipped.effect] || ITEM_BY_ID[DEFAULT_EQUIPPED.effect];
    var layer = document.createElement('div');
    layer.className = 'celebration'; layer.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 34; i++) {
      var p = document.createElement('span');
      p.className = 'particle fx-' + fx.art;
      p.style.background = i % 2 ? fx.c2 : fx.c1;
      p.style.left = (8 + Math.random() * 84) + 'vw';
      p.style.animationDelay = (Math.random() * .18) + 's';
      p.style.setProperty('--drift', (Math.random() * 140 - 70) + 'px');
      p.style.setProperty('--spin', (Math.random() * 540 - 270) + 'deg');
      layer.appendChild(p);
    }
    document.body.appendChild(layer);
    setTimeout(function () { layer.remove(); }, 1600);
  }

  function render() {
    applyTheme();
    app.innerHTML = screen === 'shop' ? renderShop()
      : screen === 'profile' ? renderProfile()
      : screen === 'cards' && DATA.flashcards.length ? renderCards()
      : screen === 'reference' ? renderReference()
      : screen === 'quiz' && quiz ? renderQuiz()
      : screen === 'results' ? renderResults() : renderHome();
    renderHeader();
    wireCards();
    var rm = document.getElementById('reduced-motion');
    if (rm) rm.addEventListener('change', function () {
      save.reducedMotion = rm.checked; persist(); applyTheme();
      toast(rm.checked ? 'Motion reduced.' : 'Motion back on.');
    });
  }
  function go(next) { screen = next; render(); root.scrollTo(0, 0); }

  var lastTermFocus = null;
  function openTerm(key, trigger) {
    var g = TERM_INDEX[key];
    if (!g) return;
    lastTermFocus = trigger || null;
    document.getElementById('term-title').textContent = g.term;
    var full = document.getElementById('term-full');
    full.textContent = g.full || ''; full.hidden = !g.full;
    document.getElementById('term-def').textContent = g.def;
    document.getElementById('term-example').textContent = g.example || '';
    document.getElementById('term-example-wrap').hidden = !g.example;
    document.getElementById('term-panel').hidden = false;
    document.getElementById('term-scrim').hidden = false;
    document.getElementById('term-close').focus();
  }
  function closeTerm() {
    document.getElementById('term-panel').hidden = true;
    document.getElementById('term-scrim').hidden = true;
    if (lastTermFocus && document.contains(lastTermFocus)) lastTermFocus.focus();
    lastTermFocus = null;
  }
  function fcMark(mark) {
    var deck = fcDeck();
    if (!deck.length) return;
    var card = deck[fc.index];
    var result = markCard(save, card.id, mark);
    persist();
    var after = fcDeck();
    /* If the card left the deck (Still learning only, marked known),
       this index already points at the next card. Otherwise advance,
       stopping at the end rather than wrapping silently. */
    if (after.length && after[fc.index] && after[fc.index].id === card.id && fc.index < after.length - 1)
      fc.index++;
    fc.flipped = false;
    render();
    if (result.xp) toast('Know it. +' + result.xp + ' experience points, first time for this card.');
  }

  document.addEventListener('click', function (e) {
    if (e.target.id === 'term-scrim') { closeTerm(); return; }
    var el = e.target.closest('[data-action]');
    if (!el) {
      /* Panel taps: a choice answers, a flashcard flips. Definition
         buttons carry data-action, so they never reach this branch and
         can never answer or flip by accident. */
      var panel = e.target.closest('[data-choice]');
      if (panel && screen === 'quiz') { answerChoice(Number(panel.dataset.choice)); return; }
      var card = e.target.closest('#flashcard');
      if (card && screen === 'cards') {
        if (card.dataset.swiped) { delete card.dataset.swiped; return; }
        fc.flipped = !fc.flipped; render();
        var again = document.getElementById('flashcard');
        if (again) again.focus({ preventScroll: true });
      }
      return;
    }
    if (el.disabled) return;
    var action = el.dataset.action, id = el.dataset.id, result;
    if (action === 'nav') go(el.dataset.screen);
    else if (action === 'start') startQuiz(el.dataset.mode, el.dataset.category);
    else if (action === 'again' && lastRound) startQuiz(lastRound.mode, lastRound.categoryId);
    else if (action === 'quit') { quiz = null; go('home'); }
    else if (action === 'answer') answerChoice(Number(el.dataset.index));
    else if (action === 'next') nextQuestion();
    else if (action === 'term') openTerm(el.dataset.term, el);
    else if (action === 'close-term') closeTerm();
    else if (action === 'level-filter') { levelFilter = el.dataset.level; render(); }
    else if (action === 'fc-level') { fc.level = el.dataset.level; fc.index = 0; fc.flipped = false; render(); }
    else if (action === 'fc-learning') { fc.onlyLearning = !fc.onlyLearning; fc.index = 0; fc.flipped = false; render(); }
    else if (action === 'fc-shuffle') {
      fc.shuffled = true;
      fc.order = shuffle(DATA.flashcards.map(function (c) { return c.id; }));
      fc.index = 0; fc.flipped = false; render();
    }
    else if (action === 'fc-unshuffle') { fc.shuffled = false; fc.order = null; fc.index = 0; fc.flipped = false; render(); }
    else if (action === 'fc-prev') fcMove(-1);
    else if (action === 'fc-next') fcMove(1);
    else if (action === 'fc-mark') fcMark(el.dataset.mark);
    else if (action === 'fc-reset') {
      if (!root.confirm('Reset every flashcard marking? Practice progress, coins, and levels stay. Cards already rewarded will not pay experience points again.')) return;
      save.cardMarks = {}; fc.index = 0; fc.flipped = false; persist(); render();
      toast('Flashcard markings reset.');
    }
    else if (action === 'slot') { shopSlot = el.dataset.slot; render(); }
    else if (action === 'appearance') {
      if (!setAppearance(save, el.dataset.key, id).ok) return;
      persist(); render();
      var again = document.querySelector('[data-action="appearance"][data-key="' + el.dataset.key +
                                         '"][data-id="' + id + '"]');
      if (again) again.focus({ preventScroll: true });
    }
    else if (action === 'reset-appearance') {
      save.appearance = Object.assign({}, DEFAULT_APPEARANCE);
      persist(); render(); toast('Back to the original nurse.');
    }
    else if (action === 'power') {
      if (id === 'hint' || id === 'fifty-fifty') {
        var entry = current();
        result = useElimination(save, id, entry.order.length, correctDisplay(entry),
                                quiz.removed.concat(quiz.crossed));
        if (result.ok) { quiz.removed = quiz.removed.concat(result.removed); quiz.eliminationUsed = true; }
        else toast('That helper cannot be used here.');
      } else {
        result = activatePowerUp(save, id);
        if (!result.ok)
          toast(result.reason === 'multiplier'
            ? 'One experience point multiplier at a time. Finish the one already ready first.'
            : 'That power-up is not available right now.');
        else toast(POWER_UP_BY_ID[id].name + ' is ready.');
      }
      persist(); render();
    }
    else if (action === 'buy') {
      result = buyItem(save, id);
      toast(result.ok ? result.item.name + ' bought and worn.' : 'Not enough coins yet.');
      persist(); render();
    }
    else if (action === 'equip') { toggleEquip(save, id); persist(); render(); }
    else if (action === 'buy-power') {
      result = buyPowerUp(save, id);
      toast(result.ok ? result.item.name + ' added. You have ' + result.count + '.' : 'Not enough coins yet.');
      persist(); render();
    }
    else if (action === 'exchange') {
      result = exchangeXP(save, el.dataset.amount === 'all' ? 'all' : Number(el.dataset.amount));
      toast(result.ok ? 'Exchanged ' + result.xp + ' experience points for ' + result.coins + ' coins.'
                      : 'Not enough spendable experience points for that exchange.');
      persist(); render();
    }
    else if (action === 'copy-backup') {
      var box = document.getElementById('backup-out');
      box.select();
      if (navigator.clipboard) navigator.clipboard.writeText(box.value).then(
        function () { toast('Backup code copied.'); }, function () { toast('Code selected. Copy it now.'); });
      else toast('Code selected. Copy it now.');
    }
    else if (action === 'import-backup') {
      var restored = decodeBackup(document.getElementById('backup-in').value);
      if (!restored) { toast('That is not a backup code from this study guide. Nothing changed.'); return; }
      save = restored; quiz = null; persist(); go('profile'); toast('Backup restored.');
    }
    else if (action === 'reset') {
      if (!root.confirm('Erase all progress for this study guide on this device? A backup code can restore it later.')) return;
      save = defaultSave(); quiz = null; lastRound = null; persist(); go('home');
    }
  });
  /* Slider drags redraw only the two nurse previews and the value, with
     no full render, so the drag (and keyboard focus) is never broken.
     Every step saves, so a closed tab mid-drag keeps the nurse shown. */
  document.addEventListener('input', function (e) {
    var key = e.target && e.target.dataset && e.target.dataset.appearanceSlider;
    if (!key || !setAppearance(save, key, Number(e.target.value)).ok) return;
    persist();
    var value = document.getElementById('appearance-' + key + '-value');
    if (value) value.textContent = appearanceSliderLabel(key, save.appearance[key]);
    var preview = document.getElementById('appearance-preview');
    if (preview) preview.innerHTML =
      characterSVG(save.equipped, { uid: 'character', appearance: save.appearance });
    var shopArt = document.querySelector('.shop-art');
    if (shopArt) shopArt.innerHTML =
      characterSVG(save.equipped, { uid: 'shop', appearance: save.appearance });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeTerm(); return; }
    if (screen !== 'cards') return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'SELECT' || tag === 'TEXTAREA' || tag === 'INPUT') return;
    if (e.key === 'ArrowRight') { e.preventDefault(); fcMove(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); fcMove(-1); }
    else if ((e.key === ' ' || e.key === 'Enter') && e.target.id === 'flashcard') {
      e.preventDefault(); fc.flipped = !fc.flipped; render();
      var card = document.getElementById('flashcard');
      if (card) card.focus({ preventScroll: true });
    }
    else if ((e.key === 'k' || e.key === 'K') && tag !== 'BUTTON') fcMark('known');
    else if ((e.key === 'l' || e.key === 'L') && tag !== 'BUTTON') fcMark('learning');
  });

  render();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol))
    navigator.serviceWorker.register('sw.js').catch(function () { /* offline copy is a bonus */ });
})(typeof window !== 'undefined' ? window : globalThis);
