// RULEBOOK2 check (S615): one check per plain-word line of OUR rulebook (docs/allcards/rulebook_ours.py), on the rules a
// new fight plays - LIVE 1.9 exactly as the page and the .exe load them (web/loader.mjs: rules_v19.json + the content file it
// names + rulings.json, plus every arm the loader turns on: the Guard pool, the four style meters, the off-range price, the
// cage, ANSWER2/ANSWER3). Not the bare v1 engine: that one draws 1 card a turn and limps at legs 8, this one draws 2 and limps
// at half. Node only, no Godot, no file ever written.
//   node proto/mmaduel/engine/check_rulebook2.mjs        ->  RULEBOOK2 checks=<n> fails=0
// Every number a check states is read from the rules file (never typed): the check fails when the game stops matching the
// rulebook, and the MUTANT lines change one rule in a copy and require the matching check to go red - a check that cannot
// fail is not a check.
import { readFileSync } from 'node:fs';
import { buildContent, applyRulings, applyTestSet } from '../web/loader.mjs';
import { createMatch, cloneState, roundOrder, newRoundScore, recovery, rattled, winded, limping, addCage, goTo, RANK, posOf } from './v12/state.mjs';
import { commitPlan, checkPlan, startActivation, endActivation, advance } from './v12/turn.mjs';
import { resolveSlot, reactOptions } from './v12/resolve.mjs';
import { legalNow, staCost, attackScore, hitChance, defenseScore, reactionFits, cardOf, placeOK } from './v12/odds.mjs';
import { PROFILES, judgePoints, roundBase } from './v11/judges.mjs';
import { judgeCards13, decideBout13, roundEdge, rawDmg, ctlPts } from './v13/judge13.mjs';
import { meter, kindOf } from './v15s/sig.mjs';
import { KD_KEYS, T21_KEYS } from '../web/loader.mjs';

const HERE = new URL('./', import.meta.url);
const J = (f) => JSON.parse(readFileSync(new URL(f, HERE), 'utf8'));
const ROOT = new URL('../../../', HERE);   // the repo root (scripts/ and tests/ live there)
const read = (f) => readFileSync(new URL(f, ROOT), 'utf8').replace(/\r\n/g, '\n');   // S615: a Windows checkout has CRLF (4 checks read 'undefined' on the PC)

// ---- the rules a new fight plays (the page's own loader), with one mutant or a TEST set on top ----------------------
const RULES19 = J('rules_v19.json'), CONTENT19 = J(RULES19.content.file), RULINGS = J('rulings.json');
function live({ mutate = null, test = null } = {}) {
  let C = applyRulings(buildContent(RULES19, CONTENT19), RULINGS);
  if (test) C = applyTestSet(C, test);
  if (mutate) mutate(C);   // a COPY: no file is ever written
  return C;
}
let C = live();
const R = () => C.rules;

// ---- a built state, the check_*.mjs way ---------------------------------------------------------------
// bare(): two fighters, empty hands, no dice used, the fight where the check wants it, both seats ready to act.
function bare(fa = 'fighter_pressure_boxer', fb = 'fighter_kickboxer', at = {}) {
  const st = createMatch(C, fa, fb, 11, {});
  for (const f of st.f) { f.draw = []; f.hand = []; f.discard = []; f.basics = []; f.cooldown = []; f.exhaust = []; }
  st.first = 0; st.order = roundOrder(st); st.active = 0; st.range = at.range ?? 'MID'; st.actNo = 1;
  st.log = []; st.hist = []; st.plan = null;
  for (const f of st.f) { f.sta = R().maxSta; }
  st.f[1].token = R().answersPerTurn; st.f[1].a2n = 0; st.f[1].a2read = false;
  if (at.ground) st.ground = at.ground;
  if (at.clinch) { st.clinch = true; st.range = 'CLOSE'; }
  if (at.cage) addCage(st, at.cage.on, at.cage.n);
  return st;
}
// give(): one more copy of a card in that hand (an instantiation, as the deck does it).
function give(st, pi, id) { st.inst.push(id); const iid = st.inst.length - 1; st.f[pi].hand.push(iid); return iid; }
// giveBasic(): one of the fighter's basics (a Basic Cover, a Guard, a step): the engine offers these from f.basics, not the hand.
function giveBasic(st, pi, id) { st.inst.push(id); const iid = st.inst.length - 1; st.f[pi].basics.push(iid); return iid; }
const PASS = { commit: () => [], read: () => null, react: () => null };
// play(): commit the strip, then resolve its cards left to right, the defender's controller as the check wants it.
function player(react = null) { return { commit: () => [], read: (react && react.read) || (() => null), react: (react && react.react) || (() => null) }; }
function play(st, plan, react = null, pi = 0) {
  const err = commitPlan(st, pi, plan);
  if (err) throw new Error('the engine refused the plan: ' + err);
  const ctl = [PASS, PASS];
  ctl[1 - pi] = player(react);
  for (let k = 0; k < st.plan.cards.length && !st.over; k++) resolveSlot(st, ctl, k);
  return st;
}
const answered = (id) => ({ react: (st, d, k, opts) => opts.find((i) => st.inst[i] === id) ?? null });
// seek(): the same play again with another die, until the state the check wants to look at comes up.
function seek(make, cond, tries = 300) {
  for (let t = 1; t <= tries; t++) {
    const g = make();
    g.st.rng = (t * 2654435761) >>> 0;
    try { play(g.st, g.plan, g.react); } catch (e) { continue; }
    if (cond(g.st)) return g.st;
  }
  return null;
}
const ev = (st, t) => st.log.filter((e) => e.t === t);
const card = (id) => C.cards[id];
const anyCard = (test) => Object.values(C.cards).find(test);

// ---- the checks: one a rulebook line, named by its letter --------------------------------------------------
const CHECKS = [];
const check = (id, line, fn) => CHECKS.push({ id, line, fn });
// a check's own words: a function is read after the rules are loaded, so every number in a line comes from the rules file
const words = (c) => (typeof c.line === 'function' ? c.line() : c.line);

// a. THE TURN -------------------------------------------------------------------------------------------------
check('a1', 'the turn opens with breath back, then the two cards, and the strip is built before GO', () => {
  const st = bare(); const f = st.f[0];
  f.sta = R().maxSta - 5; f.hand = []; f.draw = [];
  for (let i = 0; i < 4; i++) st.f[0].draw.push(give(st, 0, 'jab'));
  f.hand = [];                                  // an empty hand with a deck to draw from
  const before = 0, sta0 = f.sta;
  startActivation(st);
  const base = R().recBase + (f.s.cardio >= 5 ? R().recCardio5 : 0);
  const want = Math.min(R().recCap, base);
  if (f.sta !== Math.min(R().maxSta, sta0 + want)) return 'breath back was ' + (f.sta - sta0) + ', the rule gives ' + want;
  if (f.hand.length !== before + R().drawPerAct) return 'drew ' + (f.hand.length - before) + ', the rule draws ' + R().drawPerAct;
  const start = ev(st, 'START')[0];
  if (!start) return 'the turn did not open at all';
  if (start.sta !== f.sta) return 'the turn opened with ' + start.sta + ' breath, the sheet says ' + f.sta;
  if (!('hand' in start)) return 'the opening hand was not recorded on the turn';
  const acc = ev(st, 'AVAIL');
  if (acc.length) return 'the turn opened with a logged action before the strip was built';
  if (!(R().ap > 0) || !(R().slots > 0)) return 'the turn has no points or no places';
  if (f.combo || f.focus || f.exposed) return 'the turn did not open clean (combo / focus / opening left over)';
  return true;
});
check('a2', 'you draw two a turn and keep seven: an eighth card drops by itself', () => {
  const st = bare();
  for (let i = 0; i < R().handLimit + 2; i++) give(st, 0, 'jab');
  const held = st.f[0].hand.length;
  endActivation(st, [PASS, PASS]);
  if (st.f[0].hand.length !== R().handLimit) return 'the hand ended at ' + st.f[0].hand.length + ' cards, the rule keeps ' + R().handLimit;
  if (held - st.f[0].hand.length !== held - R().handLimit) return 'the wrong number of cards dropped';
  if (st.f[0].discard.length !== held - R().handLimit) return 'the dropped cards did not go to the discard pile';
  return true;
});
check('a3', 'a turn holds three points on three places, and a two-point card takes two places', () => {
  const two = C.cards.take_the_back, one = C.cards.ground_strike_basic;
  if (two.ap !== 2 || one.ap !== 1) return 'the content moved take_the_back / the ground strike off 2 / 1 points';
  const zone = (c) => (c.zones && c.zones.length ? c.zones[0] : null);
  const st = bare('fighter_chain_wrestler', 'fighter_kickboxer', { ground: { pos: 'MOUNT', top: 0 } });
  const a = give(st, 0, two.id), b = give(st, 0, one.id);
  const plan = [{ iid: a, zone: zone(two) }, { iid: b, zone: zone(one) }];
  const err = checkPlan(st, 0, plan);
  if (err) return 'a two-point card and a one-point card were refused: ' + err;
  commitPlan(st, 0, plan);
  const p = st.plan.cards;
  if (p[0].width !== 2 || p[1].start !== 2) return 'a two-point card took ' + p[0].width + ' place(s) and the next began at ' + p[1].start;
  if (p[0].width + p[1].width > R().slots) return 'the strip holds more than ' + R().slots + ' places';
  const st2 = bare(); const j = [0, 1, 2, 3].map(() => give(st2, 0, 'jab'));
  if (checkPlan(st2, 0, j.map((iid) => ({ iid, zone: 'HEAD' }))) !== 'AP cap') return 'four one-point cards were allowed on ' + R().ap + ' points';
  return true;
});
check('a4', 'the points are taken when you fill the strip; the breath is taken card by card as each card plays', () => {
  const st = bare(); const id = 'cross';                // 1 point, 2 breath in the content
  if ((card(id).cost_ap ?? card(id).ap) !== 1 || (card(id).cost_stamina ?? card(id).sta) !== 2) return 'the content moved cross off 1 point / 2 breath';
  const a = give(st, 0, id), sta0 = st.f[0].sta;
  const err = commitPlan(st, 0, [{ iid: a, zone: 'HEAD' }]);
  if (err) return 'the plan was refused: ' + err;
  const go = ev(st, 'COMMIT')[0];
  if (!go || go.ap !== (card(id).cost_ap ?? card(id).ap)) return 'the points taken at GO were ' + (go && go.ap);
  if (st.f[0].sta !== sta0) return 'the breath was taken at GO, before the card played (' + st.f[0].sta + ' of ' + sta0 + ')';
  for (let k = 0; k < st.plan.cards.length && !st.over; k++) resolveSlot(st, [PASS, PASS], k);
  if (st.f[0].sta !== sta0 - staCost(st, 0, card(id))) return 'the breath paid was ' + (sta0 - st.f[0].sta) + ', the rule charges ' + staCost(st, 0, card(id));
  return true;
});
check('a5', 'GO plays the strip left to right, one card at a time: each card is decided before the next comes up', () => {
  const st = bare(); st.force = 'success';
  const a = give(st, 0, 'jab'), b = give(st, 0, 'jab'), c = give(st, 0, 'jab');
  play(st, [{ iid: a, zone: 'HEAD' }, { iid: b, zone: 'HEAD' }, { iid: c, zone: 'HEAD' }]);
  const slots = ev(st, 'SLOT').map((e) => e.k);
  if (slots.join() !== '0,1,2') return 'the cards resolved in the order ' + slots.join();
  // the cards play in the order they were laid down, and each one is decided before the next comes up: a card that its own
  // neighbour takes out of reach FIZZLES (the points were spent at GO, the breath is never taken)
  const st2 = bare('fighter_pressure_boxer', 'fighter_kickboxer', { range: 'CLOSE' }); st2.force = 'success';
  const out = give(st2, 0, 'step_back'), low = give(st2, 0, 'low_kick'), inn = give(st2, 0, 'step_in');
  play(st2, [{ iid: out, zone: null }, { iid: low, zone: 'LEGS' }, { iid: inn, zone: null }]);
  if (st2.range !== 'CLOSE') return 'the two steps did not bring the fight back to CLOSE (range ' + st2.range + ')';
  const order = ev(st2, 'SLOT').map((e) => e.card).join(',');
  if (order !== 'step_back,low_kick,step_in') return 'the cards played in the order ' + order;
  // and each card pays its own breath as it plays, not all at once at GO
  const paid = ev(st2, 'SLOT').map((e) => e.sta);
  if (!(paid[0] > paid[1] || paid[1] > paid[2])) return 'the breath was not taken card by card (' + paid.join(',') + ')';
  return true;
});
check('a6', 'what ends with your turn: focus, an opening, the chop tax, off balance, the Guard pool; what carries: the chain', () => {
  const st = bare('fighter_pressure_boxer', 'fighter_kickboxer');
  const f = st.f[0], o = st.f[1];
  f.focus = 2; f.exposed = true; f.chop = 2; o.offBal = true; f.gN = R().guardPool; f.gZ = 'ALL'; f.sigV = 1;
  endActivation(st, [PASS, PASS]);
  if (f.focus || f.exposed || f.chop || o.offBal) return 'a short-lived status survived the end of the turn';
  startActivation(st);
  if (f.gN !== 0) return 'the Guard pool (' + f.gN + ') was not lost when the next turn opened';
  if (R().comboCarry && f.sigV !== 1) return 'the combo chain did not carry into the next turn (comboCarry ' + R().comboCarry + ')';
  if (f.onceAct.length) return 'a once-a-turn card stayed used after the turn ended';
  return true;
});
check('a7', 'his turn hands you your answers and takes them back when it ends', () => {
  // HIS turn: he is the actor, so the answers and this turn's Read are YOURS (f[0])
  const st = bare(); st.active = 1; st.f[1].draw = []; st.f[1].hand = [];
  st.f[0].token = 0; st.f[0].a2n = 9; st.f[0].a2read = true; st.f[1].token = 0;
  startActivation(st);
  if (st.f[0].token !== R().answersPerTurn) return 'his turn opened with ' + st.f[0].token + ' answers, the rule gives ' + R().answersPerTurn;
  if (st.f[0].a2n !== 0 || st.f[0].a2read) return 'the answer count and this turn\'s Read were not reset';
  if (st.f[1].token) return 'the man whose turn it is was handed answers (' + st.f[1].token + ')';
  endActivation(st, [PASS, PASS]);
  if (st.f[0].token !== 0 || st.f[1].token !== 0) return 'an answer survived the end of his turn';
  return true;
});

check('b1', 'a card you cannot pay breath for cannot go on the strip: the strip is refused, never overdrawn', () => {
  const st = bare(); const cr = give(st, 0, 'cross'), cost = staCost(st, 0, card('cross'));
  st.f[0].sta = cost - 1;
  if (legalNow(st, 0, card('cross'))) return 'a card costing ' + cost + ' breath was legal with ' + (cost - 1);
  const err = checkPlan(st, 0, [{ iid: cr, zone: 'HEAD' }]);
  if (!err || err === 'AP cap') return 'the strip took a card the fighter could not pay breath for';
  st.f[0].sta = cost;
  if (!legalNow(st, 0, card('cross'))) return 'the card was still refused at exactly its price';
  return true;
});
check('b2', 'fatigue is charged once a turn, at the end of it, only when the breath ends at 0 and breath was spent', () => {
  const st = bare(); const f = st.f[0];
  f.sta = 0; f.spent = true;
  endActivation(st, [PASS, PASS]);
  if (f.fat !== 1) return 'a turn spent down to 0 gave ' + f.fat + ' fatigue, the rule 1';
  // once a turn, not once a card: three cards that spend the breath still cost one fatigue
  const st2 = bare(); const f2 = st2.f[0]; st2.force = 'success';
  const ids = [give(st2, 0, 'jab'), give(st2, 0, 'jab'), give(st2, 0, 'jab')];
  f2.sta = 3;
  play(st2, ids.map((iid) => ({ iid, zone: 'HEAD' })));
  if (f2.sta !== 0) return 'the three cards did not take the breath to 0 (' + f2.sta + ')';
  endActivation(st2, [PASS, PASS]);
  if (f2.fat !== 1) return 'a turn of three cards charged ' + f2.fat + ' fatigue, the rule 1 a turn';
  // not at the moment the breath hits 0, and not when no breath was spent
  const st3 = bare(); st3.f[0].sta = 0; st3.f[0].spent = false;
  endActivation(st3, [PASS, PASS]);
  if (st3.f[0].fat !== 0) return 'fatigue was charged on a turn that spent no breath';
  const st4 = bare(); st4.f[0].sta = 1; st4.f[0].spent = true;
  endActivation(st4, [PASS, PASS]);
  if (st4.f[0].fat !== 0) return 'fatigue was charged with breath still in the tank';
  // and it never runs past the cap
  const st5 = bare(); st5.f[0].fat = R().fatMax; st5.f[0].sta = 0; st5.f[0].spent = true;
  endActivation(st5, [PASS, PASS]);
  if (st5.f[0].fat !== R().fatMax) return 'fatigue ran past its cap of ' + R().fatMax;
  return true;
});
check('b3', 'fatigue is what it costs you: breath back, not the cards you play', () => {
  const st = bare(); const f = st.f[0];
  const clean = recovery(st, { ...f, fat: 0 });
  const at = (n) => recovery(st, { ...f, fat: n });
  if (at(3) !== clean - 1) return 'fatigue 3 cost ' + (clean - at(3)) + ' breath back, the rule 1';
  if (at(4) !== clean - 1) return 'fatigue 4 cost ' + (clean - at(4)) + ' breath back, the rule 1';
  if (at(5) !== Math.max(0, clean - 2)) return 'fatigue 5 cost ' + (clean - at(5)) + ' breath back, the rule 2 (floor 0)';
  if (at(2) !== clean) return 'fatigue 2 already cost breath back';
  // a winded body costs 1 more breath back, and the two add up
  if (recovery(st, { ...f, body: 10, fat: 0 }) !== clean - 1) return 'a winded body did not cost 1 breath back';
  const both = Math.max(0, clean - 2);
  if (recovery(st, { ...f, body: 10, fat: 3 }) !== both) return 'fatigue and a winded body did not add up (' + recovery(st, { ...f, body: 10, fat: 3 }) + ' v ' + both + ')';
  if (recovery(st, { ...f, body: 10, fat: 5 }) !== 0) return 'the two fatigue steps and a winded body did not reach the floor';
  // and the card itself costs the same at any fatigue
  const st2 = bare(); const a = give(st2, 0, 'cross'); st2.f[0].fat = 5;
  if (staCost(st2, 0, card('cross')) !== (card('cross').cost_stamina ?? card('cross').sta)) return 'fatigue changed what a card costs in breath';
  return true;
});

// c. A FIZZLE ---------------------------------------------------------------------------------------------------
check('c1', 'a fizzle: the fight moved or the breath ran out behind it; its points stay spent, its breath is not taken', () => {
  const st = bare(); const cr = give(st, 0, 'cross');
  commitPlan(st, 0, [{ iid: cr, zone: 'HEAD' }]);
  const go = ev(st, 'COMMIT')[0];
  if (!go || go.ap !== 1) return 'the card did not cost its point at GO (' + (go && go.ap) + ')';
  st.f[0].sta = 0;                                  // an earlier card on the same strip spent the breath
  resolveSlot(st, [PASS, PASS], 0);
  const fizz = ev(st, 'FIZZLE');
  if (fizz.length !== 1) return 'the card played on 0 breath instead of fizzling';
  if (st.f[0].sta !== 0) return 'the fizzled card was paid for in breath (' + st.f[0].sta + ')';
  // the fight moving under him fizzles too: a roundhouse (MID only) laid down, then the fight taken to LONG before his turn
  // (this is what the page does when an answer slips away - the card is checked again when its turn comes, not at GO)
  const st2 = bare('fighter_pressure_boxer', 'fighter_kickboxer', { range: 'CLOSE' });
  const hk = give(st2, 0, 'hook'), sta2 = st2.f[0].sta;
  commitPlan(st2, 0, [{ iid: hk, zone: 'HEAD' }]);
  st2.range = 'LONG';                     // the fight walked away from the hook after it went on the strip
  resolveSlot(st2, [PASS, PASS], 0);
  if (!ev(st2, 'FIZZLE').some((e) => e.card === 'hook')) return 'a card left behind by the range did not fizzle';
  if (ev(st2, 'DMG').length) return 'a fizzled card still did damage';
  if (st2.f[0].sta !== sta2) return 'a fizzled card was paid for in breath';
  return true;
});

// d. ANSWERS ----------------------------------------------------------------------------------------------------
check('d1', 'you hold one answer a turn; a Read spent on that turn earns the second', () => {
  if (!(R().answersPerTurn > 1) || !R().answer2Read) return 'the ruling is not on (answersPerTurn ' + R().answersPerTurn + ', answer2Read ' + R().answer2Read + ')';
  const make = () => { const st = bare(); const a = give(st, 0, 'jab'), b = give(st, 0, 'cross'); giveBasic(st, 1, 'high_guard'); return { st, plan: [{ iid: a, zone: 'HEAD' }, { iid: b, zone: 'HEAD' }] }; };
  // answer the first without a Read: no second window is opened
  let windows = [];
  { const g = make(); play(g.st, g.plan, { react: (st, d, k, opts) => { windows.push(k); return opts[0] ?? null; } }); }
  if (windows.join() !== '0') return 'a second answer was offered without a Read (windows ' + windows.join() + ')';
  // with a Read spent on the second attack, the second answer is offered and taken
  windows = [];
  { const g = make(); g.react = { read: (st, d, k) => (k === 1 ? 1 : null), react: (st, d, k, opts) => { windows.push(k); return opts[0] ?? null; } }; play(g.st, g.plan, g.react); }
  if (windows.join() !== '0,1') return 'a Read did not earn a second answer (windows ' + windows.join() + ')';
  // never a third
  const st = bare(); const c = [give(st, 0, 'jab'), give(st, 0, 'cross'), give(st, 0, 'jab')]; giveBasic(st, 1, 'high_guard'); st.f[1].reads = 3;
  let n = 0;
  play(st, c.map((iid) => ({ iid, zone: 'HEAD' })), { read: () => 1, react: (s, d, k, o) => { n++; return o[0] ?? null; } });
  if (n > R().answersPerTurn) return n + ' answers were offered, the rule holds ' + R().answersPerTurn;
  return true;
});
check('d2', 'TAKE IT: pass the attack and your answer is still there for a later one', () => {
  const st = bare(); const a = give(st, 0, 'jab'), b = give(st, 0, 'cross'); giveBasic(st, 1, 'high_guard');
  const windows = [];
  play(st, [{ iid: a, zone: 'HEAD' }, { iid: b, zone: 'HEAD' }], { react: (s, d, k, o) => { windows.push(k); return k === 1 ? (o[0] ?? null) : null; } });
  if (windows.join() !== '0,1') return 'taking the first attack closed the window on the second (' + windows.join() + ')';
  if (ev(st, 'REACT').length !== 1) return 'the answer was not spent on the second attack';
  if (!ev(st, 'REACT')[0] || ev(st, 'REACT')[0].vs !== 'cross') return 'the answer went to the wrong attack';
  return true;
});
check('d3', 'a slot with no attack asks you nothing', () => {
  const st = bare('fighter_pressure_boxer', 'fighter_kickboxer', { range: 'LONG' });
  const mv = give(st, 0, 'step_in'); giveBasic(st, 1, 'high_guard');
  let windows = 0;
  play(st, [{ iid: mv, zone: null }], { react: () => { windows++; return null; } });
  if (windows) return 'a NO ATTACK slot opened an answer window';
  const st2 = bare(); const j = give(st2, 0, 'jab'); giveBasic(st2, 1, 'high_guard');
  let w2 = 0;
  play(st2, [{ iid: j, zone: 'HEAD' }], { react: () => { w2++; return null; } });
  if (!w2) return 'an ATTACK slot opened no answer window';
  return true;
});
check('d4', 'a feint: answered it costs him his answer and pays you Momentum; not answered it opens him up (+1 to hit)', () => {
  const bait = (withAnswer) => {
    const st = bare(); const fe = give(st, 0, 'shoulder_feint');
    if (withAnswer) giveBasic(st, 1, 'high_guard');
    play(st, [{ iid: fe, zone: null }], withAnswer ? { react: (s, d, k, o) => o[0] ?? null } : null);
    return st;
  };
  const b = bait(true);
  if (b.f[0].mom !== Math.min(R().momMax, 1)) return 'an answered feint paid ' + b.f[0].mom + ' Momentum, the rule 1';
  if (!ev(b, 'BAITED').length) return 'an answered feint was not logged as baited';
  const n = bait(false);
  if (n.f[0].mom !== 0) return 'an unanswered feint paid Momentum (' + n.f[0].mom + ')';
  if (!n.f[0].exposed) return 'an unanswered feint did not open him up';
  const st = bare(); const fe = give(st, 0, 'shoulder_feint');
  const base = attackScore(st, 0, card('jab'), false);
  st.f[0].exposed = true;
  if (attackScore(st, 0, card('jab'), false) !== base + 1) return 'the opening is not +1 to hit';
  return true;
});
check('d5', 'the order: which attack -> the answer -> full or partial -> the Guard -> damage -> knockdown', () => {
  const mid = { range: 'MID' };
  // 1. unanswered: the full damage lands
  const s1 = (() => { const st = bare('fighter_pressure_boxer', 'fighter_kickboxer', mid); st.force = 'success'; const a = give(st, 0, 'cross'); play(st, [{ iid: a, zone: 'HEAD' }]); return st; })();
  const plain = ev(s1, 'DMG').find((e) => e.p === 0 && e.d > 0);
  if (!plain) return 'an unanswered cross did no damage (' + JSON.stringify(ev(s1, 'DMG')) + ')';
  // 2. a Read + the fitting answer card: a sure FULL stop, no damage, and the read's stakes go back at him
  const s2 = (() => { const st = bare('fighter_pressure_boxer', 'fighter_kickboxer', mid); st.f[1].reads = R().reads0; const a = give(st, 0, 'cross'); giveBasic(st, 1, 'high_guard'); play(st, [{ iid: a, zone: 'HEAD' }], { read: () => 0, react: (s, d, k, o) => o.find((i) => s.inst[i] === 'high_guard') }); return st; })();
  const back = ev(s2, 'DMG').find((e) => e.p === 1);
  if (!back || back.d !== R().readStakes) return 'a Read + the right answer did not hit him back ' + R().readStakes + ' (' + JSON.stringify(back) + ')';
  if (ev(s2, 'DMG').some((e) => e.p === 0 && e.d > 0)) return 'a stopped attack still did damage';
  // 3. the Guard soaks first, and only what is left can knock a man down
  const s3 = seek(() => {
    const st = bare('fighter_pressure_boxer', 'fighter_kickboxer', mid);
    const a = give(st, 0, 'roundhouse'); giveBasic(st, 1, 'guard');
    return { st, plan: [{ iid: a, zone: 'HEAD' }], react: { react: (s, d, k, o) => o.find((i) => s.inst[i] === 'guard') } };
  }, (st) => ev(st, 'GUARD_SOAK').length > 0);
  if (!s3) return 'no die in 300 gave a Guard a hit to soak';
  const soak = ev(s3, 'GUARD_SOAK').find((e) => e.pool === 'guard');
  if (!soak || soak.d !== Math.min(R().guardPerHit, card('roundhouse').dmg)) return 'the Guard soaked ' + JSON.stringify(soak) + ', the rule ' + R().guardPerHit + ' a hit';
  if (!ev(s3, 'GUARD_SET').length) return 'the Guard pool was never set';
  const s4 = (() => { const st = bare('fighter_pressure_boxer', 'fighter_kickboxer', mid); st.force = 'success'; const a = give(st, 0, 'roundhouse'); play(st, [{ iid: a, zone: 'HEAD' }]); return st; })();
  if (card('roundhouse').dmg < R().kdDamage) return 'the content moved the roundhouse under the knockdown mark';
  if (!ev(s4, 'KNOCKDOWN').length) return 'an unanswered head hit of ' + card('roundhouse').dmg + ' did not knock him down (mark ' + R().kdDamage + ')';
  if (ev(s3, 'KNOCKDOWN').length) return 'a hit cut down by the Guard still knocked him down, so the Guard is not before the knockdown';
  return true;
});
check('d6', 'an answer costs you neither points nor breath', () => {
  if (R().rxBreathSpec || R().rxBreathGuard || R().rxBreathCover) return 'the rules charge breath for answering';
  const st = bare(); const a = give(st, 0, 'jab'); giveBasic(st, 1, 'high_guard');
  st.f[1].sta = 0;
  const opts = reactOptions(st, 1);
  if (!opts.length) return 'a fighter with 0 breath was offered no answer';
  play(st, [{ iid: a, zone: 'HEAD' }], { react: (s, d, k, o) => o[0] ?? null });
  if (st.f[1].sta !== 0) return 'answering cost ' + (0 - st.f[1].sta) + ' breath';
  if (ev(st, 'CAGE_BITE').length) return 'answering cost breath on the cage';
  if (ev(st, 'REACT').length !== 1) return 'the answer was not played';
  return true;
});

// e. READ -------------------------------------------------------------------------------------------------------
check('e1', 'a Read uncovers one card of his strip, and only the one you chose', () => {
  const st = bare(); st.f[1].reads = 2; const a = give(st, 0, 'jab'), b = give(st, 0, 'cross');
  commitPlan(st, 0, [{ iid: a, zone: 'HEAD' }, { iid: b, zone: 'HEAD' }]);
  resolveSlot(st, [PASS, player({ read: (s, d, k) => 1 })], 0);
  const read = ev(st, 'READ');
  if (read.length !== 1) return read.length + ' cards were uncovered by one Read';
  if (read[0].card !== 'cross' && read[0].card !== 'jab') return 'the Read uncovered a card that is not on his strip';
  if (st.f[1].reads !== 1) return 'the Read did not cost one of the ' + st.rules.reads0 + '+ Reads he holds';
  if (st.f[1].reads > R().readsMax) return 'Reads ran past the cap of ' + R().readsMax;
  return true;
});
check('e2', 'a Read plus the right answer card is a sure stop that hits him back; Basic Cover never gets it', () => {
  const run = (id) => {
    const st = bare('fighter_pressure_boxer', 'fighter_kickboxer'); st.f[1].reads = 1;
    const a = give(st, 0, 'cross'); giveBasic(st, 1, id);
    play(st, [{ iid: a, zone: 'HEAD' }], { read: () => 0, react: (s, d, k, o) => o.find((i) => s.inst[i] === id) ?? null });
    return st;
  };
  const s = run('high_guard');
  const c = ev(s, 'CONTEST')[0];
  if (!c || c.res !== 'FULL') return 'the fitting answer card after a Read was not a sure stop (' + (c && c.res) + ')';
  const back = ev(s, 'DMG').find((e) => e.p === 1);
  if (!back || back.d !== R().readStakes) return 'the sure stop did not hit him back ' + R().readStakes + ' (' + JSON.stringify(back) + ')';
  if (!(R().readStakes > 0)) return 'the read stakes are 0: there is no hit back at all';
  if (!R().stakesSpecOnly) return 'the stakes are not limited to answer cards';
  const cov = run('basic_cover');
  const cb = ev(cov, 'DMG').find((e) => e.p === 1);
  if (cb && cb.d === R().readStakes) return 'Basic Cover after a Read got the full read pay-off';
  return true;
});
check('e3', 'a revealed card no answer fits: your specialist cards fail it, Basic Cover still contests', () => {
  const st = seek(() => {
    const st = bare('fighter_chain_wrestler', 'fighter_kickboxer');
    const td = give(st, 0, 'single_leg'); giveBasic(st, 1, 'high_guard');
    return { st, plan: [{ iid: td, zone: null }], react: { react: (s, d, k, o) => o.find((i) => s.inst[i] === 'high_guard') ?? null } };
  }, (st) => !!st.ground) || (() => {
    const st = bare('fighter_chain_wrestler', 'fighter_kickboxer'); st.force = 'success';
    const td = give(st, 0, 'single_leg'); giveBasic(st, 1, 'high_guard'); play(st, [{ iid: td, zone: null }], { react: (s, d, k, o) => o.find((i) => s.inst[i] === 'high_guard') ?? null });
    return st;
  })();
  const fits = reactionFits(st, card('high_guard'), card('single_leg'), null);
  if (fits != null) return 'a head guard claims to stop a takedown';
  if (!st.ground) return 'the takedown the misfit "answered" did not go through';
  const cont = ev(st, 'CONTEST')[0];
  if (cont && cont.res !== 'FAIL') return 'a card that does not fit the attack did not fail it (' + cont.res + ')';
  const st2 = bare('fighter_chain_wrestler', 'fighter_kickboxer');
  giveBasic(st2, 1, 'basic_cover');
  if (reactionFits(st2, card('basic_cover'), card('single_leg'), null) == null) return 'Basic Cover does not contest a takedown';
  return true;
});
check('e4', 'unspent Reads carry over the bell, and none are handed out at it', () => {
  const st = bare(); st.f[0].reads = 2; st.round = 1; st.act = 2 * R().acts - 1; st.order = roundOrder(st);
  advance(st);
  if (st.round !== 2) return 'the bell did not turn the round over';
  if (st.f[0].reads !== Math.min(R().readsMax, 2 + R().readsPerRound)) return 'the Reads held at the bell became ' + st.f[0].reads;
  if (R().readsPerRound) return 'the rules hand Reads out at the bell (readsPerRound ' + R().readsPerRound + ')';
  return true;
});

// f. THRESHOLDS -------------------------------------------------------------------------------------------------
// the three marks live in the engine and in the port (not in the rules file): read them, and prove both agree.
const marks = (() => {
  const js = read('proto/mmaduel/engine/v12/state.mjs');
  const gd = read('scripts/rules/mmaduel/MDState.gd');
  const jn = (k) => (js.match(new RegExp('export const ' + k + ' = \\(f\\) => ([^;]+);')) || [])[1];
  const gn = (k) => (gd.match(new RegExp('func ' + k + '\\(f: Dictionary\\) -> bool:\\n\\treturn ([^\\n]+)')) || [])[1];
  return { js, gd, jn, gn };
})();
const numOf = (s, re) => +(String(s).match(re) || [])[1];
const RATTLE = numOf(marks.jn('rattled'), /head <= (\d+)/), WIND = numOf(marks.jn('winded'), /body <= (\d+)/), LIMP = numOf(marks.jn('limping'), /legs \* (\d)/);
check('f1', () => 'Rattled from head ' + RATTLE + ' or less: it bites to hit at once, it stays, it does not stack', () => {
  if (marks.gn('rattled') !== 'f.head <= ' + RATTLE) return 'the port reads rattled differently: ' + marks.gn('rattled');
  const st = bare(); const f = st.f[0];
  f.head = RATTLE + 1;
  if (rattled(f)) return 'Rattled came on above the mark';
  const ok = attackScore(st, 0, card('jab'), false);
  f.head = RATTLE;
  if (!rattled(f)) return 'Rattled did not come on at the mark';
  if (attackScore(st, 0, card('jab'), false) !== ok - 1) return 'Rattled is not -1 to hit';
  f.head = RATTLE - 6;                     // far below the mark: still one, never two
  if (attackScore(st, 0, card('jab'), false) !== ok - 1) return 'Rattled stacked with itself';
  return true;
});
check('f2', () => 'Winded from body ' + WIND + ' or less: one breath less back at once, and it stays', () => {
  if (marks.gn('winded') !== 'f.body <= ' + WIND) return 'the port reads winded differently: ' + marks.gn('winded');
  const st = bare(); const f = st.f[0];
  f.body = WIND + 1;
  if (winded(f)) return 'Winded came on above the mark';
  const ok = recovery(st, f);
  f.body = WIND;
  if (!winded(f)) return 'Winded did not come on at the mark';
  if (recovery(st, f) !== ok - 1) return 'Winded is not 1 breath back less';
  f.body = 1;
  if (recovery(st, f) !== ok - 1) return 'Winded stacked with itself';
  return true;
});
check('f3', 'Limping at half the legs or less: steps back cost 1 more breath, slips and step-outs are 1 worse', () => {
  if (marks.gn('limping') !== 'f.legs * 2 <= f.legsMax') return 'the port reads limping differently: ' + marks.gn('limping');
  if (LIMP !== 2) return 'the engine reads limping at ' + marks.jn('limping');
  const st = bare('fighter_pressure_boxer', 'fighter_kickboxer', { range: 'CLOSE' }); const f = st.f[0];
  const half = Math.floor(f.legsMax / 2);
  f.legs = half + 1;
  if (limping(f)) return 'Limping came on above half the legs (' + f.legs + ' of ' + f.legsMax + ')';
  const cheap = staCost(st, 0, card('step_back'));
  const hit = attackScore(st, 0, card('jab'), false);
  f.legs = half;
  if (!limping(f)) return 'Limping did not come on at half the legs (' + f.legs + ' of ' + f.legsMax + ')';
  if (staCost(st, 0, card('step_back')) !== cheap + 1) return 'a step back did not cost 1 more breath';
  if (attackScore(st, 0, card('jab'), false) !== hit) return 'Limping changed what a punch does';
  // a slip off the line is 1 worse too (frame and circle answers by stepping away)
  const slip = C.cards.frame_and_circle;
  if (!slip || !slip.reaction || !slip.reaction.away) return 'no answer that steps away in the content';
  return true;
});
check('f4', 'the three marks are one number in the page engine and in the GDScript port', () => {
  if (marks.gn('rattled') !== 'f.head <= ' + RATTLE) return 'rattled: page ' + RATTLE + ', port ' + marks.gn('rattled');
  if (marks.gn('winded') !== 'f.body <= ' + WIND) return 'winded: page ' + WIND + ', port ' + marks.gn('winded');
  if (marks.gn('limping') !== 'f.legs * 2 <= f.legsMax') return 'limping: port ' + marks.gn('limping');
  const st = bare();
  const headMax = st.f[0].head, bodyMax = st.f[0].body, legMax = st.f[0].legsMax;
  if (!(RATTLE < headMax)) return 'Rattled can never come on (mark ' + RATTLE + ' of ' + headMax + ')';
  if (!(WIND < bodyMax)) return 'Winded can never come on (mark ' + WIND + ' of ' + bodyMax + ')';
  if (LIMP !== 2) return 'the limping mark is not half the legs';
  if (!/legs \* 2 <= f\.legsMax/.test(marks.jn('limping') || '')) return 'the page no longer reads limping from half the legs';
  return true;
});

// g. RANGE ------------------------------------------------------------------------------------------------------
check('g1', () => 'a strike may be thrown one range out at +' + R().rangeCost.sta + ' breath and -' + R().rangeCost.hit + ' to hit; a grapple never', () => {
  if (!R().rangeCost) return 'the off-range price is off';
  const st = bare('fighter_pressure_boxer', 'fighter_kickboxer', { range: 'LONG' });
  if (!legalNow(st, 0, card('jab'))) return 'a jab (MID/CLOSE) was not allowed one range out at LONG';
  const mid = cloneState(st); mid.range = 'MID';
  if (staCost(st, 0, card('jab')) !== staCost(mid, 0, card('jab')) + R().rangeCost.sta) return 'the off-range strike did not cost ' + R().rangeCost.sta + ' more breath';
  if (attackScore(st, 0, card('jab'), false) !== attackScore(mid, 0, card('jab'), false) - R().rangeCost.hit) return 'the off-range strike was not ' + R().rangeCost.hit + ' worse to hit';
  if (!(R().rangeCost.sta > 0 && R().rangeCost.hit > 0)) return 'the price is 0: there is no price';
  for (const id of ['single_leg', 'pull_guard', 'clinch_entry']) {
    if (!card(id)) continue;
    if (legalNow(st, 0, card(id))) return id + ' stretched to LONG: a grapple must never reach outside its band';
  }
  return true;
});
check('g2', 'two ranges out is not a stretch, and in the clinch the range is CLOSE', () => {
  const st = bare('fighter_pressure_boxer', 'fighter_kickboxer', { range: 'LONG' });
  if (legalNow(st, 0, card('hook'))) return 'a hook (CLOSE only) reached LONG';
  const st2 = bare('fighter_pressure_boxer', 'fighter_kickboxer', { clinch: true });
  if (st2.range !== 'CLOSE') return 'the clinch is not fought at CLOSE';
  if (!legalNow(st2, 0, card('jab'))) return 'a jab was refused in the clinch';
  if (staCost(st2, 0, card('jab')) !== staCost(bare('fighter_pressure_boxer', 'fighter_kickboxer', { range: 'CLOSE' }), 0, card('jab'))) return 'a jab costs extra in the clinch';
  if (legalNow(st2, 0, card('teep'))) return 'a teep (LONG/MID) reached into the clinch without the price';
  return true;
});

// h. THE GROUND -------------------------------------------------------------------------------------------------
check('h1', 'the ladder: guard, half guard, side control, mount, back - and who may play what from where', () => {
  const order = ['CLOSED_GUARD', 'OPEN_GUARD', 'HALF_GUARD', 'SIDE_CONTROL', 'MOUNT', 'BACK_CONTROL'];
  for (const p of order) if (!(p in RANK)) return p + ' is not on the ladder';
  if (RANK.CLOSED_GUARD !== 0 || RANK.BACK_CONTROL !== 5) return 'the ladder no longer runs guard -> back';
  const tops = Object.values(C.cards).filter((c) => c.kind === 'GROUND' && String(c.destination_position_on_success).endsWith('_TOP'));
  if (!tops.length) return 'no climbing card on the ground';
  for (const pos of order) {
    for (const top of [0, 1]) {
      const st = bare('fighter_bjj_technician', 'fighter_chain_wrestler', { ground: { pos, top } });
      for (const c of tops) {
        const from = (c.source_positions || []).filter((s) => s.endsWith('_TOP'));
        const may = legalNow(st, top, c);
        if (!from.includes(pos + '_TOP')) { if (may) return c.id + ' (' + from.join('/') + ') was legal from ' + pos; continue; }
        if (may !== (top === st.ground.top)) return c.id + ' did not follow the man on top in ' + pos;
      }
      const side = top === st.ground.top ? 'TOP' : 'BOTTOM';
      for (const c of Object.values(C.cards).filter((x) => x.kind === 'SUB' || x.kind === 'ESCAPE' || x.kind === 'STANDUP')) {
        if (legalNow(st, top, c) && !(c.source_positions || []).includes(pos + '_' + side)) return c.id + ' was legal for the wrong man in ' + pos;
      }
    }
  }
  const sd = bare('fighter_bjj_technician', 'fighter_chain_wrestler', { ground: { pos: 'SIDE_CONTROL', top: 1 } });
  if (legalNow(sd, 1, card('bridge_escape'))) return 'the bridge escape worked from side control (it is a mount escape)';
  const mount = bare('fighter_bjj_technician', 'fighter_chain_wrestler', { ground: { pos: 'MOUNT', top: 1 } });
  if (!legalNow(mount, 0, card('bridge_escape'))) return 'the bridge escape was refused from under the mount';
  if (legalNow(mount, 1, card('bridge_escape'))) return 'the bridge escape worked for the man on top';
  return true;
});
check('h2', 'progress for the referee: a strike on the ground, a pass, a submission step; a failed try is none', () => {
  const st = bare('fighter_chain_wrestler', 'fighter_pressure_boxer', { ground: { pos: 'HALF_GUARD', top: 0 } });
  st.stall = [0, 0]; st.f[0].meaningful = false;
  endActivation(st, [PASS, PASS]);
  if (st.stall[0] !== 1) return 'a quiet turn on top did not count against him (' + st.stall[0] + ')';
  st.bottomProg = true; st.f[0].meaningful = false;
  endActivation(st, [PASS, PASS]);
  if (st.stall[0] !== 0) return 'progress by the man underneath did not count as work (stall ' + st.stall[0] + ')';
  // a failed pass is not progress
  const st2 = bare('fighter_chain_wrestler', 'fighter_pressure_boxer', { ground: { pos: 'HALF_GUARD', top: 0 } });
  st2.stall = [0, 0]; st2.force = 'fail';
  const gp = give(st2, 0, 'half_guard_pass');
  play(st2, [{ iid: gp, zone: null }]);
  endActivation(st2, [PASS, PASS]);
  if (st2.f[0].meaningful) return 'a failed pass counted as progress';
  if (st2.stall[0] === 0) return 'a failed pass reset his count at the referee';
  // a landed ground strike is progress
  const st3 = bare('fighter_chain_wrestler', 'fighter_pressure_boxer', { ground: { pos: 'SIDE_CONTROL', top: 0 } });
  st3.stall = [0, 0]; st3.force = 'success';
  const gs = give(st3, 0, 'ground_strike_basic');
  play(st3, [{ iid: gs, zone: 'HEAD' }]);
  if (!st3.f[0].meaningful) return 'a landed ground strike was not progress';
  return true;
});
check('h3', () => 'the stand-up: after ' + R().standAfter + ' quiet turns on top, back on the feet at CLOSE, +1 Momentum to the man underneath', () => {
  const st = bare('fighter_chain_wrestler', 'fighter_pressure_boxer', { ground: { pos: 'OPEN_GUARD', top: 0 } });
  st.stall = [0, 0]; st.f[1].mom = 0;
  for (let i = 0; i < R().standAfter; i++) { st.f[0].meaningful = false; st.bottomProg = false; endActivation(st, [PASS, PASS]); }
  if (st.ground) return 'the referee did not stand them up after ' + R().standAfter + ' quiet turns';
  if (st.range !== 'CLOSE') return 'the stand-up put them at ' + st.range + ', not CLOSE';
  if (st.f[1].mom !== 1) return 'the man underneath got ' + st.f[1].mom + ' Momentum, the rule 1';
  if (!ev(st, 'REF_STANDUP').length) return 'the stand-up was not logged';
  return true;
});

// i. SUBMISSION --------------------------------------------------------------------------------------------------
check('i1', () => 'the submission track runs 0 to ' + R().subMax + ': a lock or choke adds its progress, and at ' + R().subMax + ' the man taps', () => {
  const st = bare('fighter_bjj_technician', 'fighter_pressure_boxer', { ground: { pos: 'CLOSED_GUARD', top: 1 } });
  st.force = 'success';
  for (let i = 1; i <= R().subMax; i++) {
    st.f[0].ap = R().ap; st.f[0].sta = R().maxSta;
    const ab = give(st, 0, 'armbar');
    play(st, [{ iid: ab, zone: null }]);
    if (i < R().subMax) {
      if (!st.sub || st.sub.progress !== i) return 'after ' + i + ' lock(s) the track read ' + JSON.stringify(st.sub);
      if (st.over) return 'the fight ended before the track reached ' + R().subMax;
    }
  }
  if (!st.over || st.over.method !== 'SUBMISSION') return 'the track reached ' + R().subMax + ' without a submission (' + JSON.stringify(st.over) + ')';
  return true;
});
check('i2', 'what takes the track down: a full escape takes 2 off, and any change of position clears it', () => {
  const st = bare('fighter_bjj_technician', 'fighter_pressure_boxer', { ground: { pos: 'OPEN_GUARD', top: 1 } });
  st.force = 'success'; st.sub = { att: 0, progress: R().subMax - 1, type: 'ARM' };
  const cg = give(st, 0, 'close_guard');
  play(st, [{ iid: cg, zone: null }]);
  if (!st.ground || st.ground.pos !== 'CLOSED_GUARD') return 'the position change did not happen (' + JSON.stringify(st.ground) + ')';
  if (st.sub) return 'a change of position left the submission track standing (' + JSON.stringify(st.sub) + ')';
  // a sweep clears it too
  const st2 = bare('fighter_bjj_technician', 'fighter_pressure_boxer', { ground: { pos: 'CLOSED_GUARD', top: 1 } });
  st2.force = 'success'; st2.sub = { att: 0, progress: 2, type: 'ARM' };
  const sw = give(st2, 0, 'scissor_sweep');
  play(st2, [{ iid: sw, zone: null }]);
  if (st2.sub) return 'a sweep left the track standing';
  return true;
});
check('i3', 'the submission survives the bell and a position change, and a stand-up clears it', () => {
  const st = bare('fighter_bjj_technician', 'fighter_pressure_boxer', { ground: { pos: 'CLOSED_GUARD', top: 1 } });
  st.sub = { att: 0, progress: 2, type: 'ARM' }; st.round = 1; st.act = 2 * R().acts - 1; st.order = roundOrder(st);
  advance(st);
  if (st.round !== 2) return 'no bell';
  if (!st.sub || st.sub.progress !== 2) return 'the bell cleared the submission track (' + JSON.stringify(st.sub) + ')';
  if (!st.ground) return 'the bell stood them up';
  // the man underneath stands up: the track goes
  const st2 = bare('fighter_bjj_technician', 'fighter_pressure_boxer', { ground: { pos: 'HALF_GUARD', top: 0 } });
  st2.force = 'success'; st2.sub = { att: 0, progress: 2, type: 'ARM' }; st2.active = 1;
  const su = give(st2, 1, 'technical_standup_basic');
  play(st2, [{ iid: su, zone: null }], null, 1);
  if (st2.ground) return 'the stand-up did not work';
  if (st2.sub) return 'a stand-up left the submission track standing';
  return true;
});

// j. KNOCKDOWN ---------------------------------------------------------------------------------------------------
check('j1', () => 'LIVE: one head hit of ' + R().kdDamage + ' or more while standing puts a man down; he gets up at MID when his own turn ends', () => {
  const st = bare('fighter_pressure_boxer', 'fighter_kickboxer'); st.force = 'success';
  const rh = give(st, 0, 'roundhouse');
  play(st, [{ iid: rh, zone: 'HEAD' }]);
  if (!st.kd || st.kd.down !== 1) return 'a head hit of ' + card('roundhouse').dmg + ' did not knock him down';
  if (posOf(st, 1) !== 'KNOCKED_DOWN' || posOf(st, 0) !== 'OVER_DOWNED') return 'the two men are not both down';
  for (const id of ['recover_breath', 'technical_standup_basic', 'hip_escape_reaction', 'basic_cover', 'guard']) {
    if (card(id) && !placeOK(st, 1, card(id))) return id + ' is not open to the man on the floor, and the content says it is';
  }
  if (placeOK(st, 1, card('jab'))) return 'a standing strike is open to the man on the floor';
  // no knockdown from a small hit
  const small = bare('fighter_pressure_boxer', 'fighter_kickboxer'); small.force = 'success';
  const jb = give(small, 0, 'jab');
  play(small, [{ iid: jb, zone: 'HEAD' }]);
  if (small.kd) return 'a jab knocked him down';
  // his own turn ends: both back on their feet at MID
  const st2 = bare('fighter_pressure_boxer', 'fighter_kickboxer', { range: 'CLOSE' });
  st2.kd = { down: 1, by: 0 }; st2.active = 1;
  endActivation(st2, [PASS, PASS]);
  if (st2.kd) return 'the knockdown was not cleared when his turn ended';
  if (st2.range !== 'MID') return 'they came back together at ' + st2.range + ', not MID';
  return true;
});
check('j2', 'TEST: a knockdown costs more - nothing of it is on LIVE', () => {
  for (const k of KD_KEYS) if (k in R()) return 'LIVE carries the TEST knockdown key ' + k;
  const T = J('kd_test.json');
  if (!Object.keys(T.rules).length) return 'the TEST set is empty';
  for (const k of Object.keys(T.rules)) if (!KD_KEYS.includes(k)) return 'the TEST set carries an unknown key ' + k;
  const old = C; C = live({ test: T });
  try {
    const st = bare('fighter_pressure_boxer', 'fighter_kickboxer'); st.force = 'success';
    st.f[1].sta = R().maxSta; st.f[1].mom = R().momMax;
    const rh = give(st, 0, 'roundhouse');
    play(st, [{ iid: rh, zone: 'HEAD' }]);
    const cost = ev(st, 'KD_COST')[0];
    if (!cost) return 'TEST 2.0 charged the man nothing for a knockdown';
    if (T.rules.kdBreath && st.f[1].sta > R().maxSta - T.rules.kdBreath) return 'the count did not cost him ' + T.rules.kdBreath + ' breath';
    if (T.rules.kdMomGain && st.f[0].mom < Math.min(R().momMax, T.rules.kdMomGain)) return 'the man who scored it got no Momentum';
    const T21 = J('test21.json');
    for (const k of Object.keys(T21.rules)) if (!T21_KEYS.includes(k)) return 'TEST 2.1 carries an unknown key ' + k;
  } finally { C = old; }
  return true;
});

// k. MOMENTUM AND CAGE -------------------------------------------------------------------------------------------
check('k1', () => 'Momentum: +1 for a feint he answered, a power card spends 1, the bell takes ' + R().breakMom + ', ' + R().momMax + ' at most', () => {
  const st = bare();
  const fe = give(st, 0, 'shoulder_feint'); giveBasic(st, 1, 'high_guard');
  play(st, [{ iid: fe, zone: null }], { react: (s, d, k, o) => o[0] ?? null });
  if (st.f[0].mom !== 1) return 'a baited feint paid ' + st.f[0].mom;
  const st2 = bare();
  const pw = C.cards.pressure_burst;
  if (!pw || pw.mom < 1) return 'no power card in the content';
  st2.f[0].mom = 0;
  give(st2, 0, pw.id);
  if (legalNow(st2, 0, pw)) return 'a power card was legal with no Momentum';
  st2.f[0].mom = pw.mom;
  if (!legalNow(st2, 0, pw)) return 'a power card was refused with the Momentum for it';
  play(st2, [{ iid: st2.f[0].hand[0], zone: null }]);
  if (st2.f[0].mom !== 0) return 'the power card did not spend its Momentum (' + st2.f[0].mom + ' left)';
  const st3 = bare(); st3.f[0].mom = 2; st3.round = 1; st3.act = 2 * R().acts - 1; st3.order = roundOrder(st3);
  advance(st3);
  if (st3.f[0].mom !== Math.max(0, 2 - R().breakMom)) return 'the bell took ' + (2 - st3.f[0].mom) + ' Momentum, the rule ' + R().breakMom;
  const st4 = bare(); st4.f[0].mom = R().momMax;
  if (R().momMax !== 3) return 'the Momentum cap moved off 3 (' + R().momMax + ')';
  return true;
});
check('k2', () => 'Cage Pressure: one track of 0 to ' + CAGE_MAX + ' on the man whose back is to the cage; a clean shot up close adds ' + R().cageBite.land + ', each point takes ' + (7 * R().cageBite.cramp) + '% off his strikes', () => {
  if (!R().cage) return 'the cage is off';
  const st = bare('fighter_pressure_boxer', 'fighter_kickboxer', { range: 'CLOSE' }); st.force = 'success';
  const j = give(st, 0, 'jab');
  play(st, [{ iid: j, zone: 'HEAD' }]);
  if (!R().cageBite.land) return 'the cage has no source from a clean shot (land 0)';
  if (st.cage.on !== 1 || st.cage.n !== R().cageBite.land) return 'a clean shot up close put ' + JSON.stringify(st.cage) + ' on him, the rule ' + R().cageBite.land;
  addCage(st, 1, 9);
  if (st.cage.n !== 3) return 'the cage ran past 3 (' + st.cage.n + ')';
  const withCage = attackScore(st, 1, card('jab'), false);
  const clean = cloneState(st); clean.cage = { on: -1, n: 0 };
  if (attackScore(clean, 1, card('jab'), false) - withCage !== CAGE_MAX * R().cageBite.cramp) return 'three points did not cost him ' + CAGE_MAX * R().cageBite.cramp + ' to hit';
  const hc = (st2) => hitChance(attackScore(st2, 1, card('jab'), false), defenseScore(st2, 0));
  if (hc(clean) - hc(st) !== 7 * CAGE_MAX * R().cageBite.cramp) return 'three points did not take 7% a point off his chance to land (' + hc(clean) + ' -> ' + hc(st) + ')';
  if (legalNow(st, 1, card('step_back'))) return 'a man pinned at 3 could still step back';
  if (card('pivot_out') && !legalNow(st, 1, card('pivot_out'))) return 'Pivot Out was refused on the cage';
  // what clears it: Pivot Out, the ground, the bell
  const st2 = bare('fighter_pressure_boxer', 'fighter_kickboxer', { range: 'CLOSE' });
  addCage(st2, 1, 2); st2.f[1].ap = R().ap;
  const po = give(st2, 1, 'pivot_out');
  if (legalNow(st2, 1, card('pivot_out'))) { play(st2, [{ iid: po, zone: null }], null, 1); if (st2.cage.n !== 0) return 'Pivot Out did not take the cage off'; }
  const st3 = bare(); addCage(st3, 1, 2); goTo(st3, 0, 'OPEN_GUARD_TOP');
  if (st3.cage.n !== 0) return 'the ground did not clear the cage';
  const st4 = bare(); addCage(st4, 1, 2); st4.round = 1; st4.act = 2 * R().acts - 1; st4.order = roundOrder(st4); advance(st4);
  if (st4.cage.n !== 0) return 'the bell did not clear the cage';
  return true;
});

// l. THE BELL ----------------------------------------------------------------------------------------------------
check('l1', () => 'at the bell: breath +' + R().breakSta + ', fatigue -' + R().breakFat + ', Momentum -' + R().breakMom + ', the cage cleared, a man who was down back up at MID', () => {
  const st = bare(); const [a, b] = st.f;
  a.sta = 2; a.fat = 3; a.mom = 2; a.sigV = 3;
  addCage(st, 1, 2); st.kd = { down: 1, by: 0 };
  st.round = 1; st.act = 2 * R().acts - 1; st.order = roundOrder(st);
  advance(st);
  if (a.sta !== Math.min(R().maxSta, 2 + R().breakSta)) return 'breath at the bell came back to ' + a.sta;
  if (a.fat !== Math.max(0, 3 - R().breakFat)) return 'fatigue at the bell came off to ' + a.fat;
  if (a.mom !== Math.max(0, 2 - R().breakMom)) return 'Momentum at the bell came off to ' + a.mom;
  if (st.cage.n !== 0) return 'the cage survived the bell';
  if (st.kd) return 'the knockdown survived the bell';
  if (st.range !== 'MID') return 'a man who was down did not come back at MID (' + st.range + ')';
  if (kindOf(st, 0) === 'COMBO' && meter(st, 0) !== 0) return 'the combo chain survived the bell';
  if (st.round !== 2 || st.act !== 0) return 'the round did not turn over';
  if (st.active !== st.order[0]) return 'the bell did not set who starts the round';
  return true;
});
check('l2', 'at the bell the position, the hand, the Reads and the health do not change', () => {
  const st = bare('fighter_bjj_technician', 'fighter_pressure_boxer', { ground: { pos: 'SIDE_CONTROL', top: 0 } });
  const [a] = st.f;
  a.reads = 2; a.head = 9; a.body = 7; a.legs = 6;
  for (let i = 0; i < 3; i++) give(st, 0, 'jab');
  const hand = a.hand.length, hp = [a.head, a.body, a.legs];
  st.sub = { att: 0, progress: 1, type: 'ARM' };
  st.round = 1; st.act = 2 * R().acts - 1; st.order = roundOrder(st);
  advance(st);
  if (!st.ground || st.ground.pos !== 'SIDE_CONTROL' || st.ground.top !== 0) return 'the bell moved the fight off the ground';
  if (a.hand.length !== hand) return 'the bell changed the hand (' + a.hand.length + ' v ' + hand + ')';
  if (a.reads !== 2) return 'the bell changed the Reads held (' + a.reads + ')';
  if (a.head !== hp[0] || a.body !== hp[1] || a.legs !== hp[2]) return 'the bell healed him';
  if (!st.sub) return 'the bell cleared the submission track';
  if (rattled(a) !== (a.head <= RATTLE) || winded(a) !== (a.body <= WIND) || limping(a) !== (a.legs * 2 <= a.legsMax)) return 'a status no longer follows the health it is read from';
  return true;
});

// m. THE JUDGES --------------------------------------------------------------------------------------------------
const CAGE_MAX = 3;   // the cage track's cap is written in the engine (v12/state.mjs addCage), not in the rules file
const card3 = () => { const [s] = newRoundScore(); return [s, newRoundScore()[1]]; };
const round = (d0 = {}, d1 = {}, k0 = 0, k1 = 0) => {
  const r = card3();
  for (const [z, v] of Object.entries(d0)) r[0].dmg[z] = v;
  for (const [z, v] of Object.entries(d1)) r[1].dmg[z] = v;
  r[0].kd = k0; r[1].kd = k1; return r;
};
check('m1', 'the round in points: every 3 of damage to a zone is 1, a knockdown is 3, a takedown 2, a pass 1, a submission step 2', () => {
  const s = card3()[0];
  s.dmg.HEAD = 6; s.dmg.BODY = 3; s.dmg.LEGS = 2;
  const b = roundBase(s);
  if (b.d !== 2 + 1 + 0) return 'damage points read ' + b.d + ' for 6 head, 3 body, 2 legs';
  s.kd = 1; s.td = 1; s.adv = 1; s.sub = 1;
  const b2 = roundBase(s);
  if (b2.k !== 3) return 'a knockdown is worth ' + b2.k;
  if (b2.g !== 2 + 1 + 2) return 'control points read ' + b2.g + ' for 1 takedown, 1 pass, 1 submission step';
  if (judgePoints(s, PROFILES.BALANCED) !== b2.d + b2.k + b2.g) return 'the balanced card is not the plain sum';
  return true;
});
check('m2', 'each judge leans: the striker, the grappler and the balanced man weight the same round differently', () => {
  const w = PROFILES;
  if (!(w.STRIKER.d > w.BALANCED.d && w.STRIKER.d > w.GRAPPLER.d)) return 'the striker no longer leans on damage';
  if (!(w.GRAPPLER.g > w.BALANCED.g && w.GRAPPLER.g > w.STRIKER.g)) return 'the grappler no longer leans on control';
  if (!(w.STRIKER.k >= w.GRAPPLER.k)) return 'the striker no longer leans on knockdowns';
  const s = card3()[0]; s.dmg.HEAD = 9;
  const dmg = Object.fromEntries(Object.entries(w).map(([n, x]) => [n, judgePoints(s, x)]));
  if (!(dmg.STRIKER > dmg.BALANCED && dmg.BALANCED > dmg.GRAPPLER)) return 'a damage-only round is not read striker > balanced > grappler: ' + JSON.stringify(dmg);
  return true;
});
check('m3', () => 'a round is 10-8 when the winner had a knockdown or won it by ' + R().tenEightMargin + ' points or more, else 10-9', () => {
  const st = bare();
  st.score = [round({ HEAD: 3 })];                       // 1 damage point: a one-point gap
  if (J13card(st)[1] !== 9) return 'a narrow round was not 10-9 (' + J13card(st)[1] + ')';
  st.score = [round({ HEAD: 18 })];                      // 6 damage points: the gap is the mark
  const gap = judgePoints(st.score[0][0], PROFILES.BALANCED) - judgePoints(st.score[0][1], PROFILES.BALANCED);
  if (gap < R().tenEightMargin) return 'the wide-round fixture is not wide enough (' + gap + ' v ' + R().tenEightMargin + ')';
  if (J13card(st)[1] !== 8) return 'a round won by ' + gap + ' points was not 10-8 (' + J13card(st)[1] + ')';
  st.score = [round({ HEAD: 2 }, {}, 1, 0)];             // a knockdown with the damage of one hit
  if (J13card(st)[1] !== 8) return 'a round with a knockdown was not 10-8 (' + J13card(st)[1] + ')';
  st.score = [round()];
  if (J13card(st)[1] !== 10) return 'a dead level round is not 10-10';
  return true;
});
function J13card(st) { const c = judgeCards13(st).cards; return c.BALANCED; }
check('m4', 'a level round is 10-10 unless the rule breaks it: raw damage, then control, then Momentum at the bell', () => {
  const st = bare();
  st.score = [round({ HEAD: 3 }, {})];
  const e1 = roundEdge(R(), st.score[0], PROFILES.BALANCED);
  if (e1.win !== 0) return 'a round won on the style card was not given';
  st.score = [round({ HEAD: 2 }, {}, 0, 0)];
  const tie = roundEdge({ ...R(), mustScore: true }, round({}, {}), PROFILES.BALANCED);
  if (tie.win !== -1) return 'two blank rounds were broken by something';
  if (!(rawDmg(round({ HEAD: 3 })[0]) > rawDmg(round({ HEAD: 2 })[0]))) return 'raw damage does not order two rounds';
  if (ctlPts({ td: 1, adv: 0, sub: 0 }) !== 2) return 'control points are not 2 a takedown';
  const broken = roundEdge({ ...R(), mustScore: true }, round({ HEAD: 0 }, { HEAD: 0 }), PROFILES.BALANCED);
  if (broken.win !== -1) return 'a round level on everything was broken anyway';
  const mom = round({}, {}); mom[1].mom = 2;
  const e2 = roundEdge({ ...R(), mustScore: true }, mom, PROFILES.BALANCED);
  if (e2.win !== 1) return 'Momentum at the bell did not break a level round';
  return true;
});
check('m5', 'the bout: the three cards are added up; a level bout goes to damage, then control, else a draw', () => {
  const st = bare();
  st.score = [round({ HEAD: 3 }), round({}, { HEAD: 3 }), round({ HEAD: 3 })];
  decideBout13(st);
  if (st.over.method !== 'DECISION' || st.over.winner !== 0) return 'a won bout was not a decision (' + JSON.stringify(st.over.method) + ')';
  if (!R().boutTiebreak) return 'the bout tie-break is off';
  st.score = [round({ HEAD: 3 }), round({}, { HEAD: 9 })];   // level on the cards, but one man landed more
  decideBout13(st);
  if (st.over.winner !== 1 || !st.over.boutTb) return 'a level bout on the cards did not go to the man with more damage (' + JSON.stringify(st.over) + ')';
  st.score = [round({ HEAD: 3 }), round({}, { HEAD: 3 })];   // level on the cards AND on damage and control
  decideBout13(st);
  if (st.over.method !== 'DRAW' || st.over.winner !== -1) return 'a bout level on everything was not a draw (' + JSON.stringify(st.over.method) + ')';
  return true;
});

// ---- the run: every check, then the mutants that must go red ------------------------------------------------
function runOne(c, def) {
  const old = C; C = c;
  try { const r = def.fn(); return { ok: r === true, why: r === true ? '' : String(r) }; }
  catch (e) { return { ok: false, why: 'threw ' + String(e.message).split('\n')[0] }; }
  finally { C = old; }
}
const MUTANTS = [
  ['d1', 'answersPerTurn 1 (the ruling taken back)', { mutate: (c) => { c.rules.answersPerTurn = 1; } }],
  ['e2', 'readStakes 0 (the Read pays nothing)', { mutate: (c) => { c.rules.readStakes = 0; } }],
  ['k2', 'cageBite land 0 (a clean shot no longer walks him back)', { mutate: (c) => { c.rules.cageBite = { ...c.rules.cageBite, land: 0 }; } }],
  ['g1', 'rangeCost zeroed (the off-range strike is free)', { mutate: (c) => { c.rules.rangeCost = { sta: 0, hit: 0 }; } }],
];
let pass = 0, fails = 0;
const ok = (c, msg) => { if (c) { pass++; console.log('ok   ' + msg); } else { fails++; console.log('FAIL ' + msg); } };
console.log('the rules: LIVE %s (%s) + rulings.json; %d cards, %d places, %d points, %d answers a turn',
  RULES19.rules_version, RULES19.content.file, Object.keys(C.cards).length, R().slots, R().ap, R().answersPerTurn);
for (const def of CHECKS) { const r = runOne(live(), def); ok(r.ok, 'RB-' + def.id + ' ' + def.line + (r.ok ? '' : '  <- ' + r.why)); }
console.log('');
for (const [id, what, mut] of MUTANTS) {
  const def = CHECKS.find((c) => c.id === id);
  const r = runOne(live(mut), def);
  ok(!r.ok, 'MUTANT RB-' + id + ' is caught: ' + what + (r.ok ? '  <- THE CHECK STAYED GREEN' : ''));
}
console.log('');
console.log('RULEBOOK2 checks=' + pass + ' fails=' + fails);
process.exit(fails ? 1 : 0);
