// CORE v2 - STACKED PAIRS (S582, owner: "So let's say you can combine cards. Like you can add defense to an attacking card.")
// Both men plan in secret (as P1) a LINE of up to 4 slots; a slot is one card or a PAIR: a punch with a defence or a step
// stacked on it. The ORDER inside the pair is the meaning:
//   defence -> punch = a COUNTER: if his punch of that shape comes in that beat you dodge it and your punch lands +2;
//                      your punch is a beat slower (it waits).
//   punch -> defence = PUNCH AND COVER: your punch at its own speed, the defence covers his punches in that beat.
//   step -> punch    = an ENTRY (step in + jab = a step-in jab); punch -> step = HIT AND MOVE (the step after the punches).
// A BARE punch (nothing stacked) leaves you open that beat: his clean punches land +1. A guard alone in a slot holds from
// that beat to the end of the exchange; stacked, it covers its beat only. One STAMINA POOL for the bout. Step In / Step Back
// are your feet: always there (they cost 1). P1 (core_rules.mjs, 3 stamina a turn) stays as the measured base.
import { CARDS, RANGE_N, RING, rngOf } from './core_rules.mjs';
export { CARDS, RANGE_N, RING };
export const ROUNDS = 3, EXCH = 6, HAND = 7, SLOTS = 4, START_D = 3, FEET = ['stepin', 'stepout'];
// YOUR HANDS (owner S582: "why i have only right hand up option ?"): the four guards are always there, like the feet; the
// cards in the hand are what you TRAINED (punches, reads, feints, special moves). TUNE.hands switches it.
export const HANDS = ['high', 'low', 'rhand', 'lhand'];
export const always = () => (TUNE.hands ? [...FEET, ...HANDS] : FEET);
export const coversOf = (c) => c.covers || (c.zone === 'head' ? ['head:L', 'head:R'] : ['body:L', 'body:R']);
// COOLDOWN PILE (owner S582: "some shots should go to the cooldown pile ... how often should some punches be thrown"):
// a thrown punch rests that many exchanges before it can be drawn again. Real shares (Thomson & Lamb 2016, amateur, THROWN):
// jab 35%, lead hook 27%, cross 21%, rear hook 13%, uppercuts 7% (J27_FREQUENCIES_AND_THROW_DEFENCE.md).
export const COOL = { rhook: 1, upper: 2, over: 2 };   /* heavy shots only: a resting cross gutted the out-fighter (Silk 29-38) and is thrown constantly in real boxing (21%) */
export const TUNE = { handsBusy: 0, pivot: 0, busyWalk: 1, busyJab: 1, busyVs: 0,   /* milder forms of handsBusy: busyWalk 0 = Walk In keeps its cover while he punches; busyJab 0 = a jab is thrown from behind the guard (only his cross, hooks and heavy punches open him); busyVs 1 = only MY cross, hooks and heavy punches get through his busy side (a jab is still caught) */   /* S584 probes for the out-fighter on the stronger bot (Silk 31% v Iron, 30-39% v Ghost; 62-66% of his punches hit a guard HELD from beat 1 while the man steps in and punches). handsBusy: the hand that punches guards nothing that beat - a held guard does not cover the side of the punching hand (right hand punching = his left-hand punches get through). pivot: Circle Out on the ropes TURNS him - the two men swap places, he has the ropes behind him. jabStop 2: a jab stops a man stepping in even on his guard */
  kd: 0, kdWin: 3,   /* kd (S583, from the Boxing: the Game rulebook - probe): a heavy punch (speed 3) that LANDS in a beat where he also throws is a KNOCKDOWN: the round ends at once 10-8; kdWin knockdowns win the fight */
  coverLate: 1,   /* ON (S583 owner: 'make sure it plays role the order in the fight') - PUNCH, THEN GUARD: the guard goes up after your punch, so a punch of his that lands before yours is not blocked (guard, then punch = covered all beat, your punch one speed slower). Shape mode, off -> on: default bot seeds 310-312 Silk 46-52 -> 44-45, Iron 45-53 -> 49-58, Ghost 47-57 -> 48-56 (in the band); stronger bot N=200 seeds 320-321 Silk 30-37 -> 39-45, Iron 55-59 -> 56-64, Ghost 58-61 -> 48-49: neither state holds 42-58 there - Iron needs a lever on the stronger bot (ops/research/s583_core2) */
  longArms: 1,   /* ON (S582, the out-fighter): with long arms + Walk In 3 + Iron cardio 4, shape mode seeds 200-202 Silk 43 / Iron 56 / Ghost 52, lines 0-11% (Silk was 29) */
  jabStop: 0, shapeShow: 'one',   /* jabStop (S582, the out-fighter in shape mode): a jab that lands on a man stepping in that beat puts him back out a tile */
  shapeCoarse: 0,   /* shapeShow: all | one (one beat, a tell) | count (what, not when) */
  feintStep: 1, handGuard: 2,   /* ON (S582 owner: 'combining actions make sense'): a guard on a punch = the free hand up; seeds 170-172 Silk 44 / Iron 55 / Ghost 50, lines 0-31% */
  rock: 0, legs: 0, tired: 0, onetwo: 0, bareDmg: 0, bareHand: 0,   /* bareDmg (S582, owner: 'why would anyone prefer not to combine ?'): a punch thrown ALONE is thrown with full weight, +N damage */
  walkOnto: 2,   /* ON (S582): seeds 121/122/123 every style 41-58 (off 36-61); step-in spam still 0% */
  hands: 1,   /* walkOnto (S582, owner: 'what is the counter to spamming step-in, punch ?'): a clean punch on a man who stepped in that beat lands +N - the stop punch */
  cool: 1,   /* hands ON (S582): seeds 115/116/117 every style 44-55, draws 3-6, turtle line 29% */
  exitCatch: 0, liver: 0, stairs: 1,   /* cool ON (S582, owner 'Balance cooldowns first'): 3-seed means s101-106 Silk 56-59, Iron 51-54, Ghost 40-41; lines 0-5% */
    /* stairs ON (S582): seeds 88/89/90 every style 42-59 (sides alone 41-66) */
  catchPlus: 2, liverSt: 2, stairsPlus: 2, gmax: 6, regen: 3, regenIdle: 2, breakBack: 4, ctrPlus: 4, missPlus: 2, bare: 1, heavyWhiff: 2, crit: 1.5, interrupt: 1, openBody: 2, hp: 40, st0: 14, stCardio: 2, stBack: 3, stIdle: 2, stRound: 6 };
export const STYLES = {
  out: ['jab', 'jab', 'jab', 'cross', 'cross', 'bjab', 'circle', 'slip', 'slip', 'high', 'feint', 'rhand'],
  press: ['jab', 'cross', 'hook', 'hook', 'rhook', 'bhook', 'upper', 'over', 'walkin', 'high', 'roll', 'relbow'],
  counter: ['jab', 'jab', 'cross', 'hook', 'hook', 'bhook', 'slip', 'slip', 'roll', 'lhand', 'rhand', 'relbow'],   /* more left hooks: the mix moves toward the real one (jab 35, lead hook 27, cross 21) */
};
// BASICS (owner S582: "you take an athlete who has no knowledge of moves only physical attributes ... starting with the basic
// moves available only (movement cards and basic attack and defence)"): the deck every untrained fighter starts with.
export const BASIC = ['jab', 'jab', 'jab', 'cross', 'cross', 'bjab', 'bjab', 'bjab', 'high', 'high', 'low', 'low'];   /* S582 basics test: no body punch = a guard-fest (69% blocked, 23% draws, the low guard dead); with 3 body jabs: seeds 110/111/113 every body 45-56%, the random player 4%, lines 0% */
export const POOL = {
  silk: { n: 'Silk', style: 'out', a: { power: 5, speed: 8, chin: 5, body: 5, cardio: 7, reach: 9 } },
  iron: { n: 'Iron', style: 'press', a: { power: 7, speed: 5, chin: 7, body: 7, cardio: 4 } },
  ghost: { n: 'Ghost', style: 'counter', a: { power: 5, speed: 8, chin: 6, body: 5, cardio: 7 } },
};
const shuffle = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const kind = (id) => { const t = CARDS[id].t; return t === 'S' || t === 'F' ? 'P' : t === 'M' ? 'M' : 'D'; };   /* P punch / feint, M step, D guard or read */

function mkF(id, r) { const P = typeof id === 'string' ? POOL[id] : id, a = P.a; id = typeof id === 'string' ? id : P.id || 'you'; const list = (P.deck || STYLES[P.style]).filter((x) => !(TUNE.hands && HANDS.includes(x)));
  const   hm = 30 + 2 * a.chin + TUNE.hp, bm = 20 + 2 * a.body + Math.round(TUNE.hp / 2), sm = TUNE.st0 + TUNE.stCardio * a.cardio;
  const f = { id, n: P.n, style: P.style, a, head: hm, headMax: hm, body: bm, bodyMax: bm, st: sm, stMax: sm, gm: TUNE.gmax, broken: 0, deck: shuffle([...list], r), list, sharp: P.sharp || {}, disc: [], hand: [], dealt: 0 };
  draw(f, r); return f; }
export function coolDown(f) { const back = []; f.cool = (f.cool || []).filter((c) => (--c.n > 0 ? true : (back.push(c.id), false))); f.disc.push(...back); }
export function draw(f, r) { while (f.hand.length < HAND) { if (!f.deck.length) { if (!f.disc.length) break; f.deck = shuffle(f.disc, r); f.disc = []; } f.hand.push(f.deck.pop()); } }
export function newGame(a, b, seed = 1) { const r = rngOf(seed); return { r, f: [mkF(a, r), mkF(b, r)], d: START_D, x: [2, 2 + START_D], round: 1, ex: 0, score: [0, 0], kds: [0, 0], roundDealt: [0, 0], log: [], over: false, winner: -1, how: '', stats: {} }; }

// a slot: [card] or [card, card] - a pair is one punch with one defence or one step (either order), or a step and a guard / read
// S582 owner: "how can high guard and cross be combined in one beat ?" - they cannot: a guard needs the hand. A punch combines
// only with the guard of the OTHER hand (the cross with the left hand up); High / Low Guard use both hands (a step only).
export const GUARD_HAND = { high: 'both', low: 'both', rhand: 'R', lhand: 'L', relbow: 'R' };
export const freeGuard = (punchId) => (CARDS[punchId].hand === 'R' ? 'lhand' : 'rhand');
export function handsOk(s) { if (TUNE.handGuard !== 1 || s.length < 2) return true; const pu = s.find((id) => CARDS[id].t === 'S'), gd = s.find((id) => CARDS[id].t === 'D');
  if (!pu || !gd) return true; const g = GUARD_HAND[gd]; return g !== 'both' && g !== CARDS[pu].hand; }
CARDS.walkin.cost = 3;   /* S582: Walk In 3 stamina in the stacked-pairs core (core.html v1 keeps 2 - it does not load this file) */
export function shapeOf(slot) { const t = slot.map((id) => CARDS[id].t), atk = t.some((x) => x === 'S' || x === 'F'), mv = t.includes('M'), df = t.some((x) => x === 'D' || x === 'R');
  if (TUNE.shapeCoarse && atk) return 'A';   /* coarse: only Attack / Defence / Step are shown */
  return atk && mv ? 'AS' : atk && df ? 'AG' : atk ? 'A' : mv ? 'S' : 'D'; }
export const shapeLine = (plan) => plan.map(shapeOf);
export const SHAPE_N = { A: 'Attack', AG: 'Attack + guard', AS: 'Attack + step', D: 'Defence', S: 'Step' };
export function slotOk(s) { if (!handsOk(s)) return false; if (TUNE.feintStep && s.length === 2 && s.includes('feint') && !s.some((id) => CARDS[id].t === 'M')) return false;   /* a feint combines only with a step */
  if (!s.length || s.length > 2) return false; if (s.length === 1) return true; const k = s.map(kind); return k[0] !== k[1] && (k.includes('P') || (k.includes('M') && k.includes('D'))); }
export const costOf = (plan) => plan.flat().reduce((t, id) => t + CARDS[id].cost, 0);
export function legal(G, k, plan) { if (plan.length > SLOTS || !plan.every(slotOk)) return false; const h = [...G.f[k].hand];
  for (const id of plan.flat()) { const i = h.indexOf(id); if (i >= 0) h.splice(i, 1); else if (!always().includes(id)) return false; } return costOf(plan) <= G.f[k].st; }

const say = (G, t) => G.log.push({ r: G.round, x: G.ex, b: G.beat ?? -1, t });
function hurt(G, k, zone, d, what) { const o = G.f[k], att = G.f[1 - k]; d = Math.max(0, Math.round(d)); if (!d) return;
  if (TUNE.rock && zone === 'head' && d >= rockAt(o) && !o.rockNext) { o.rockNext = 1; G.stats.rocks = (G.stats.rocks || 0) + 1; G.log.push({ r: G.round, x: G.ex, b: G.beat ?? -1, t: `${o.n} is ROCKED by the ${what}` }); } o[zone] = Math.max(0, o[zone] - d); att.dealt += d; G.roundDealt[1 - k] += d;
  if (zone === 'body') o.st = Math.max(0, o.st - Math.ceil(d / 3));   /* body shots take his breath */
  say(G, `${att.n}: ${what} lands ${d} to the ${zone}`); if (o[zone] <= 0) { G.over = true; G.winner = 1 - k; G.how = zone === 'head' ? 'KO' : 'KO to the body'; say(G, `${att.n} wins by ${G.how}`); } }
function step(G, k, c) { const x = G.x, F = G.f, dir = Math.sign(x[1 - k] - x[k]) || 1;
  if (c.d === 0) { const mid = (RING - 1) / 2, sh = Math.sign(mid - x[k]); if (x[k] === 0 || x[k] === RING - 1) { if (TUNE.pivot) { [x[k], x[1 - k]] = [x[1 - k], x[k]]; G.stats.pivot = (G.stats.pivot || 0) + 1; say(G, `${F[k].n} turns him: ${F[1 - k].n} has the ropes behind him now`); } else { x[k] += sh; x[1 - k] = Math.max(0, Math.min(RING - 1, x[1 - k] + sh)); } } }
  else if (c.d < 0) { for (let s = 0; s < -c.d; s++) if (Math.abs(x[1 - k] - x[k]) > 1) x[k] += dir; }
  else { const nx = x[k] - dir; if (nx >= 0 && nx < RING) x[k] = nx; else { say(G, `${F[k].n} is on the ropes: no room to step back`); G.stats.ropes = (G.stats.ropes || 0) + 1; } }
  G.d = Math.min(4, Math.abs(x[1] - x[0])); }

// what one slot means this beat
function readSlot(s) { if (!s) return null; if (TUNE.handGuard === 2 && s.length === 2) { const pu = s.find((id) => CARDS[id].t === 'S'), gd = s.find((id) => CARDS[id].t === 'D'); if (pu && gd) s = s.map((id) => (id === gd ? freeGuard(pu) : id)); }
  const ks = s.map(kind), pi = ks.indexOf('P'), di = ks.indexOf('D'), mi = ks.indexOf('M');
  return { punch: pi >= 0 ? s[pi] : null, def: di >= 0 ? s[di] : null, move: mi >= 0 ? s[mi] : null, counter: di === 0 && pi === 1, cover: pi === 0 && di === 1, moveFirst: mi === 0, bare: s.length === 1 && pi === 0 && CARDS[s[0]].t === 'S' ? CARDS[s[0]].hand : 0, alone: s.length === 1 }; }

// REACH (S582, the out-fighter): a long-armed fighter's straight punches (jab, cross, body jab) land one tile further out
export const reaches = (f, c, d) => c.reach.includes(d) || (!!TUNE.longArms && (f.a.reach || 0) >= 8 && c.line === 'straight' && d === Math.max(...c.reach) + 1);
export const rockAt = (f) => 4 + Math.ceil(f.a.chin / 2);
export const legsOf = (f) => (TUNE.legs ? Math.min(2, Math.floor((f.bodyMax - f.body) / 8)) : 0);
export const isTired = (f) => !!TUNE.tired && f.st < f.stMax / 4;
export function exchange(G, plans) { if (G.over) return; const F = G.f, st = G.stats;
  for (const k of [0, 1]) if (F[k].rocked) { plans[k] = plans[k].slice(0, 3); F[k].gm = Math.floor(F[k].gm / 2); say(G, `${F[k].n} is still rocked: 3 beats at most, half his guard`); st.rockedEx = (st.rockedEx || 0) + 1; }
  for (const k of [0, 1]) { if (!legal(G, k, plans[k])) throw new Error(`illegal plan ${k}: ${JSON.stringify(plans[k])} hand ${F[k].hand} st ${F[k].st}`); const f = F[k]; f.st -= costOf(plans[k]); { const L2 = legsOf(f), steps = plans[k].flat().filter((id) => CARDS[id].t === 'M').length; if (L2 && steps) { f.st = Math.max(0, f.st - L2 * steps); st.legsPaid = (st.legsPaid || 0) + L2 * steps; } } f.jabAt = -9; f.held = {}; f.threw = 0; f.critTaken = 0; f.folded = 0; f.stairs = 0; }
  for (let beat = 0; beat < SLOTS && !G.over; beat++) { G.beat = beat; const S = [0, 1].map((k) => readSlot(plans[k][beat]));
    if (!S[0] && !S[1]) break;
    const bd = { a: G.d, p: G.d, z: G.d }; if (beat === 0) G.beatD = []; G.beatD[beat] = bd;   /* S584, for the page's pictures: the distance at the start of the beat, at its punches, at its end */
    for (const k of [0, 1]) { const f = F[k], s = S[k]; f.beatG = {}; f.beatLate = {}; f.punched = 0; f.read = null; f.ctrPlus = 0; f.bare = s ? s.bare : 0; f.catchPlus = 0; f.cameIn = 0; f.punchHand = s && s.punch && CARDS[s.punch].t === 'S' && (TUNE.busyJab || CARDS[s.punch].spd > 1) && (TUNE.busyWalk || !(s.move && CARDS[s.move].guard)) ? CARDS[s.punch].hand : 0;
      if (!s) continue; if (s.move && CARDS[s.move].guard) for (const key of coversOf({ zone: CARDS[s.move].guard })) f.beatG[key] = 1;   /* Walk In: in behind a high guard, that beat (held all exchange: Iron 75-77) */
      if (s.def) { const c = CARDS[s.def]; if (c.t === 'D') { for (const key of coversOf(c)) { if (s.alone || (s.move && !s.punch)) f.held[key] = 1; else if (TUNE.coverLate && s.cover) f.beatLate[key] = 1; else f.beatG[key] = 1; } } else { f.read = c.beats; f.readCtr = s.counter; } } }
    // CAUGHT ON THE WAY OUT (owner: "jab then step out which can be countered by step-in body hook"): he steps in with a punch the
    // beat you hit and step back - he follows you: your step back is lost and his punch lands +2
    for (const k of [0, 1]) { const a = S[k], b = S[1 - k]; if (TUNE.exitCatch && a && b && a.move && !a.moveFirst && CARDS[a.move].d > 0 && b.move && b.moveFirst && CARDS[b.move].d < 0 && b.punch) { a.move = null; F[1 - k].catchPlus = TUNE.catchPlus; st.caught = (st.caught || 0) + 1; say(G, `${F[1 - k].n} follows him out: caught on the way out`); } }
    for (const k of [0, 1]) if (S[k] && S[k].move && S[k].moveFirst) { const d0 = G.d; step(G, k, CARDS[S[k].move]); if (G.d < d0) F[k].cameIn = 1; }
    bd.p = bd.z = G.d;
    const hits = [0, 1].filter((k) => S[k] && S[k].punch).map((k) => ({ k, id: S[k].punch, c: CARDS[S[k].punch], slow: S[k].counter ? 1 : 0, out: 0 }))
      .sort((x, y) => x.c.spd + x.slow - (y.c.spd + y.slow) || F[y.k].a.speed - F[x.k].a.speed || (G.r() < 0.5 ? -1 : 1));
    for (const h of hits) { if (G.over || G.kdNow != null) break; F[h.k].punched = 1; if (!h.out && F[h.k].folded && CARDS[h.id].t === 'S') { h.out = 1; F[h.k].folded = 0; say(G, `${F[h.k].n} is folded over: his ${h.c.n} never comes`); continue; } if (h.out) { say(G, `${F[h.k].n}: his ${h.c.n} is beaten to it`); continue; } strike(G, h, hits); }
    for (const k of [0, 1]) if (!G.over && G.kdNow == null && S[k] && S[k].move && !S[k].moveFirst) step(G, k, CARDS[S[k].move]);
    bd.z = G.d;
    if (G.kdNow != null) break; }
  G.beat = -1;
  // the exchange ends: breath back, guard meters back, hands drawn up to 7
  for (const f of F) { const tiredNow = isTired(f); f.rocked = f.rockNext || 0; f.rockNext = 0; f.st = Math.min(f.stMax, f.st + TUNE.stBack + (f.threw ? 0 : TUNE.stIdle)); if (f.broken) { f.broken = 0; f.gm = TUNE.breakBack; } else f.gm = Math.min(TUNE.gmax, f.gm + (tiredNow ? 1 : TUNE.regen + (f.threw ? 0 : TUNE.regenIdle))); }
  for (const k of [0, 1]) { const f = F[k]; if (TUNE.cool) coolDown(f); for (const id of plans[k].flat()) { const i = f.hand.indexOf(id); if (i < 0) continue; f.hand.splice(i, 1); if (TUNE.cool && COOL[id]) { f.cool = f.cool || []; f.cool.push({ id, n: COOL[id] + 1 }); } else f.disc.push(id); } draw(f, G.r); }
  if (G.over) return; G.ex++;
  const kd = G.kdNow; G.kdNow = null;
  if (kd != null || G.ex >= EXCH) { const r = G.roundDealt, w = kd != null ? kd : r[0] === r[1] ? -1 : r[0] > r[1] ? 0 : 1; if (w >= 0) { G.score[w] += 10; G.score[1 - w] += kd != null ? 8 : 9; } else { G.score[0] += 10; G.score[1] += 10; }
    say(G, kd != null ? `Round ${G.round} to ${F[w].n}, 10-8 (the knockdown)` : `Round ${G.round} to ${w < 0 ? 'nobody' : F[w].n} (${r[0]}-${r[1]})`); G.roundDealt = [0, 0]; G.ex = 0; G.d = START_D; G.x = [2, 2 + START_D];
    if (G.round >= ROUNDS) { G.over = true; G.winner = G.score[0] === G.score[1] ? -1 : G.score[0] > G.score[1] ? 0 : 1; G.how = 'the judges'; return; }
    G.round++; for (const f of F) { f.gm = TUNE.gmax; f.st = Math.min(f.stMax, f.st + TUNE.stRound); } } }

function strike(G, h, hits) { const F = G.f, k = h.k, f = F[k], o = F[1 - k], c = h.c, st = G.stats;
  if (c.t === 'F') { if (G.d <= 3 && o.read) { say(G, `${f.n}: Feint - ${o.n}'s ${o.read === 'straight' ? 'Slip' : 'Roll'} goes on empty air`); o.read = null; st.feintSpent = (st.feintSpent || 0) + 1; } return; }
  f.threw = 1; st.thrown = (st.thrown || 0) + 1;
  if (!reaches(f, c, G.d)) { say(G, `${f.n}: ${c.n} falls short (${RANGE_N[G.d]})`); if (c.spd === 3) f.gm = Math.max(0, f.gm - TUNE.heavyWhiff); st.whiff = (st.whiff || 0) + 1; return; }
  let dmg = (isTired(f) ? -1 : 0) + c.dmg + (c.spd === 3 && f.a.power >= 8 ? 1 : 0) + (TUNE.bareDmg && f.bare ? TUNE.bareDmg : 0) + ((f.sharp || {})[h.id] || 0) + f.ctrPlus + f.catchPlus,   /* sharp: a punch trained to level 4 */
  plus = 0; if (f.catchPlus) f.catchPlus = 0;
  if (TUNE.onetwo && c.hand === 'R' && f.jabAt === G.beat - 1) { plus += TUNE.onetwo; st.onetwo = (st.onetwo || 0) + 1; say(G, `${f.n}: the 1-2 - the jab set it up`); }
  if (o.read) { const read = o.read, ctr = o.readCtr; o.read = null;
    if (read === c.line) { st.dodge = (st.dodge || 0) + 1; say(G, `${o.n} ${read === 'straight' ? 'slips' : 'rolls under'} the ${c.n}${ctr ? ' - and counters' : ''}`); if (ctr) { o.ctrPlus = TUNE.ctrPlus; st.ctrSet = (st.ctrSet || 0) + 1; } return; }
    st.misread = (st.misread || 0) + 1; plus = TUNE.missPlus; say(G, `${o.n} reads it wrong: moves into the ${c.n}`); }
  const key = `${c.zone}:${c.hand}`, late = o.punched ? o.beatLate || {} : {}, busy = TUNE.handsBusy && o.punchHand && (!TUNE.busyVs || c.spd > 1) ? (o.punchHand === 'R' ? 'L' : 'R') : '',   /* his punching hand cannot catch the punches of my hand on that side */
    cov = (z, hh) => hh !== busy && (o.held[`${z}:${hh}`] || o.beatG[`${z}:${hh}`] || late[`${z}:${hh}`]), guarded = cov(c.zone, c.hand) && !o.broken;
  if (busy === c.hand && !o.broken && (o.held[key] || o.beatG[key] || late[key])) { st.busyOpen = (st.busyOpen || 0) + 1; say(G, `${o.n}'s ${o.punchHand === 'R' ? 'right' : 'left'} hand is punching: nothing is there for the ${c.n}`); }
  if (!plus && guarded) { o.gm -= c.chip; st.blocked = (st.blocked || 0) + 1; say(G, `${o.n}'s guard takes the ${c.n} (guard ${Math.max(0, o.gm)})`);
    if (TUNE.jabStop >= 2 && h.id === 'jab' && o.cameIn) { const x = G.x, away = Math.sign(x[1 - k] - x[k]) || 1, nx = x[1 - k] + away; if (nx >= 0 && nx < RING) { x[1 - k] = nx; G.d = Math.min(4, Math.abs(x[1] - x[0])); o.cameIn = 0; st.jabStop = (st.jabStop || 0) + 1; say(G, `the jab on his gloves stops ${o.n} at the door: he is back out`); } }
    if (o.gm <= 0) { o.gm = 0; o.broken = 1; st.breaks = (st.breaks || 0) + 1; say(G, `GUARD BREAK: ${o.n} is wide open`); } return; }
  const has = (z) => ['L', 'R'].some((hh) => cov(z, hh));
  if (TUNE.stairs && c.zone === 'head' && f.stairs) { plus += TUNE.stairsPlus; f.stairs = 0; st.stairs = (st.stairs || 0) + 1; say(G, `the head follows the body: his elbow dropped`); }
  if (TUNE.openBody && c.zone === 'body' && has('head') && !has('body')) { plus += TUNE.openBody; st.openBody = (st.openBody || 0) + 1; }
  if (TUNE.walkOnto && o.cameIn) { plus += TUNE.walkOnto; st.walkOnto = (st.walkOnto || 0) + 1; say(G, `${o.n} walks onto it`); }
  if (o.bare && (!TUNE.bareHand || (c.zone === 'head' && c.hand !== o.bare))) { plus += TUNE.bare; st.bareHit = (st.bareHit || 0) + 1; }
  if (o.broken && !o.critTaken) { o.critTaken = 1; dmg *= TUNE.crit; st.crits = (st.crits || 0) + 1; }
  if (f.ctrPlus) { st.ctr = (st.ctr || 0) + 1; f.ctrPlus = 0; }
  if (TUNE.interrupt) { const his = hits.find((x) => x.k === 1 - k && !x.out && x.c.t === 'S' && x.c.spd === 3); if (his && c.spd < 3 && hits.indexOf(his) > hits.indexOf(h)) { his.out = 1; st.interrupt = (st.interrupt || 0) + 1; } }
  st.zone = st.zone || { head: 0, body: 0 }; st.zone[c.zone] += Math.round(dmg + plus); hurt(G, 1 - k, c.zone, dmg + plus, c.n); if (h.id === 'jab') { f.jabAt = G.beat; if (TUNE.jabStop && o.cameIn && !G.over) { const x = G.x, away = Math.sign(x[1 - k] - x[k]) || 1, nx = x[1 - k] + away; if (nx >= 0 && nx < RING) { x[1 - k] = nx; G.d = Math.min(4, Math.abs(x[1] - x[0])); o.cameIn = 0; st.jabStop = (st.jabStop || 0) + 1; say(G, `the jab stops ${o.n} at the door: he is back out`); } } }
  if (TUNE.kd && !G.over && c.spd === 3 && hits.some((x) => x.k === 1 - k && x.c.t === 'S')) { G.kds[k]++; G.kdNow = k; st.kd = (st.kd || 0) + 1; say(G, `KNOCKDOWN: ${o.n} walked onto the ${c.n} - the round ends 10-8`); if (G.kds[k] >= TUNE.kdWin) { G.over = true; G.winner = k; G.how = `${TUNE.kdWin} knockdowns`; say(G, `${f.n} wins by ${G.how}`); } }
  if (c.zone === 'body') f.stairs = 1;
  if (TUNE.liver && c.zone === 'body' && c.hand === 'L' && c.line === 'hook' && !G.over) { o.st = Math.max(0, o.st - TUNE.liverSt); o.folded = 1; st.liver = (st.liver || 0) + 1; say(G, `the liver: ${o.n} folds - his next punch will not come`); } }
