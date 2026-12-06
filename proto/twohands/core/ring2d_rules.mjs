// RING2D RULES (RING2D1) - the card fight of fight4_rules on a REAL ring: positions on a 10 cm grid, sweet spots by
// distance, an angle that takes his rear hand out of line, and a turn whose size can change (RT.turnMode). Node only.
// LEAD-AND-ANSWER STAYS AS IN fight4_rules: the answerer sees the whole laid-out combination, its steps and where the
// leader will stand at each beat, before he picks. Everything here is NEW files; RT.turnMode 'slots' and the angle switch
// off are TODAY'S behaviour. The card numbers, odds, answers, corners and judging are fight4's, imported, not re-tuned:
// a bout played along the centre line with 'slots' is fight4's bout exactly (arm 0 of tools/ring2d_test.mjs proves it).
// Movement is geometry (ring2d_geom.mjs); the engine below is fight4's exchange with the tile line read off the positions.
import { CARDS, TUNE, POOL, BASICS, STYLES, RANGE_N, CHIP, rngOf, odds, hurtHead, hurtBody, backP, reaches, dmgOf, clinchP, clinchCostOf, fiOf, feintPrice, seenKey, ansKey, drainOf, cornerGives, cornerAuto, breathNow, clinchUpHit, gasExtra, punchesAt, mvOf, guardWhy, feintWhy, cdLeft, answers as f4answers } from './fight4_rules.mjs';
import { CELL, TILE, W, PX, PY, setP, distCM, tileOf, tileD, faceTo, angleOf, roomCM, roped, applyStep, cornered, LEN_OF, makeWalker, startPos, updateShim } from './ring2d_geom.mjs';

// RT - every new number of the ring, in one place. RT.nums picks the NUMBER SET the engine runs on:
//   'john' (default since RING2D2) - John's real numbers, ops/research/RINGNUM1_JOHN_JOHN.md, every row cited in
//     docs/RING2D2_RESULT.md. His distances are TOE OF THE LEAD FOOT TO THE TARGET; the engine measures between the
//     men's CENTRE points; JOHN.conv converts (stance 25 + torso 12, L - the conversion is written out in the result).
//   'r2d1' - RING2D1's first sizes (docs/RING2D1_RESULT.md), kept as a NAMED ARM for comparison (setRT({nums:'r2d1'})).
// The fall-off shape, the turn modes, the angle switch and the time caps behave identically under both; only the numbers differ.
export const R2D1 = {   /* RING2D1's sizes, byte-identical to the merged engine */
  spot: { jab: [150, 60], bjab: [150, 60], cross: [150, 60], stiff: [150, 60], check: [150, 60], over: [150, 60], bcross: [150, 60],
          hook: [60, 60], upper: [60, 60], bhook: [60, 60], rhook: [60, 60], knee: [60, 60], lowk: [120, 30], bodyk: [150, 60], headk: [150, 60], teep: [150, 60] },
  stepIn: 60, stepBack: 60, stepSide: 60, angleOff: 30, scaleReach: 0,   /* no reach scale: R2D1's spots were tile guesses, not arm-scaled */
  clock: 'cards', timeBudget: 5, feintT: 1, guardT: 1,   /* a card costs its weight (w), a feint 1, a step its length over stepUnit */
};
export const JOHN = {  /* RINGNUM1_JOHN_JOHN.md (6 Dec 2026). Rows cited in docs/RING2D2_RESULT.md; L rows marked there. */
  conv: 37,            /* toe -> centres: stance 25 (his lead toe sits ahead of his centre) + torso 12 (the target surface sits ahead of his centre). L */
  arm0: 67.6,          /* [A]: the study men's arm length, shoulder point to knuckle - the base the spots scale from */
  toe: {   /* [best toe cm, half-width toe cm]: best = John's Best row; width = half his Works range (the 1.0 window = best +- width) */
    jab: [56, 26],     /* Works 30-81, Best 56 (41-71 dominant) - M [A] */
    stiff: [70, 13],   /* Best 65-75 (L, the far end of the jab zone); Works 55-81 (L) */
    cross: [57, 26],   /* Works as the jab (M [A] pooled straights); Best 50-65 (L) */
    hook: [25, 30],    /* Works 0-61, Best 15-35 - M [A] (hooks dominate 0-41: all inside 1.0) */
    check: [25, 30], rhook: [25, 30],   /* the hook family rows */
    upper: [17, 30],   /* Works 0-61, Best 10-25 - M [A] (uppercuts live under 30: inside 1.0) */
    over: [50, 28],    /* Best 40-60 (L, between the cross and the hook); width between theirs (26 / 30) */
    bjab: [52, 26],    /* Best 45-60 (L, the jab minus about 10 for the bend); Works as the jab's */
    bhook: [22, 30],   /* Best 15-30 (L, as the head hook); Works as the hook's */
    knee: [15, 30], lowk: [50, 15], bodyk: [50, 15], headk: [50, 15], teep: [75, 20],   /* John's kick rows (section 5); widths L - no Works ranges were measured */
  },
  stepIn: 40, stepBack: 40, stepSide: 30,   /* step in / back 30-45 (L, about 0.2 x height) onto the 10 cm grid; side step: the measured 25.6 shift (M [H]) rounded up */
  angleOff: 20,        /* his angle answer: a 25 cm side step at 70 cm is about 20 degrees off line and clears a straight (L arctan, section 6) */
  scaleReach: 1,       /* [A] scales with arm length: his +10 cm rows (jab best +8, jab limit +12, hooks +2-3, uppercuts +1-2) are the one x1.148 scale of it */
  clock: 'ms',         /* a card costs John's ms over LIGHT (the jab, 405 [B]); a step its own ms */
  light: 405,          /* [B]: the jab, start to impact = one light action */
  timeOf: { jab: 1, bjab: 1, stiff: 1, cross: 1.22, bcross: 1.22, hook: 1.62, check: 1.62, rhook: 1.45, over: 1.45, upper: 1.5, bhook: 1.62,
            knee: 1.45, lowk: 1.45, bodyk: 1.45, headk: 1.62, teep: 1 },   /* [B] over 405: cross 495, lead hook 657, rear hook 586, rear uppercut 606; no row: L (the result lists each) */
  stepT: { in: 0.62, back: 0.62, sideL: 0.47, sideR: 0.47, circle: 0.62 },   /* 250 ms (the mid of 200-300 L for 30-40 cm); side 190 (L: 25.6 cm at 133 cm/s [H]) */
  feintT: 0.29,        /* 117 ms - [D] jab glove travel (a feint is a travel without the delivery) */
  guardT: 1,           /* no row: L, priced one light */
  timeBudget: 5,       /* RING2D1's turn size, kept (the 2-light floor and the caps are the task's mandate). In John's prices a light is the jab's 405 ms [B], so 5 lights = his typical flurry (4.1 punches [K]) plus the step that buys the distance; the entry itself (step + jab + cross) costs 2.84 */
};
export const RT = {
  nums: 'john',                 /* the engine ships John's numbers; 'r2d1' is the named comparison arm */
  toe: JOHN.toe, toeConv: JOHN.conv, light: JOHN.light,   /* John's rows in his own toe cm, always carried (the red test reads them) */
  turnMode: 'slots',            /* slots = today's rule (up to 4 cards, a step uses a slot); time; carry */
  stepIn: JOHN.stepIn, stepBack: JOHN.stepBack, stepSide: JOHN.stepSide,   /* a step card's own length, cm */
  spot: {},                     /* set from the number set below: [best cm between the centres, half-width cm] */
  fallFloor: 0.5,               /* the fall-off never goes below this while the punch still reaches */
  spotOn: 0,                    /* arm 0 (default): the fall-off is OFF - today's odds, fight4 parity; the ring arms switch it on */
  angleOff: JOHN.angleOff, angleHit: 10, turnFrac: 0.5,   /* past angleOff degrees his rear hand loses angleHit; a turn costs turnFrac of the step that carries it */
  clock: JOHN.clock, timeOf: JOHN.timeOf, stepT: JOHN.stepT, feintT: JOHN.feintT, guardT: JOHN.guardT,
  timeBudget: JOHN.timeBudget, timeFloor: 2, tiredTime: 1, hurtTime: 1, missBonus: 1, carryCap: 1, stepUnit: 60,   /* the caps are LIGHT actions in both clocks (the floor stays two lights) */
  scaleReach: JOHN.scaleReach,
  lunge: 0,                     /* THE RING2D2 FIX (0 = off; 50 / 60 / 70 = John's lunge row): the press style's step-in card moves RT.lunge cm - the trace's cause (the fight never reaches the pocket) is the ground war, and the pressure fighter's longer closing step is the pocket-maker. See docs/RING2D2_RESULT.md */
  backSurcharge: 0,             /* THE RING2D2 PRESS FIX (0 = off; 0.2 / 0.4 / 0.6 lights): backing up books extra time on the plan and the turn clock - the outboxer's escape is what starves the press style in time mode (no John row; the task's menu item, sizes tested). See docs/RING2D2_RESULT.md */
  missSlots: 0,                 /* THE RING2D2 EARLY FIX (0 = off; 1 / 2 / 3 combo slots): a lead whose punches were stopped earns extra slots on his re-lead - f4's volume engine (its bots defend 64%, miss ~48 a bout, the miss bonus grows the re-lead) has no slots-mode equivalent; the ring defends 26% and the fight drifts. See docs/RING2D2_RESULT.md */
  spotTax: 1,                   /* THE RING2D2 EARLY FIX (1 = today; 0.5; 0): how hard an off-spot punch's DAMAGE and CRIT are taxed (the hit chance always scales by the fall-off). The trace's arithmetic: the tax is exactly the 7.5 v 8.18 dmg/landed gap and it compounds into the KD chain (0.6 v 1.0). See docs/RING2D2_RESULT.md */
};
const NUMSETS = { r2d1: R2D1, john: JOHN };
export function applyNums(name) { const N = NUMSETS[name]; if (!N) throw new Error('no number set ' + name);
  RT.nums = name; RT.toe = N.toe || null; RT.toeConv = N.conv || 0; RT.light = N.light || 1;
  RT.spot = N.toe ? Object.fromEntries(Object.entries(N.toe).map(([id, t]) => [id, [t[0] + N.conv, t[1]]])) : JSON.parse(JSON.stringify(N.spot));
  RT.stepIn = N.stepIn; RT.stepBack = N.stepBack; RT.stepSide = N.stepSide; RT.angleOff = N.angleOff; RT.scaleReach = N.scaleReach;
  RT.clock = N.clock; RT.timeOf = N.timeOf || null; RT.stepT = N.stepT || null; RT.feintT = N.feintT; RT.guardT = N.guardT; RT.timeBudget = N.timeBudget; }
export const setRT = (patch) => { if (patch.nums && patch.nums !== RT.nums) applyNums(patch.nums); Object.assign(RT, patch); syncLens(); };
applyNums('john');   /* the engine ships John's numbers */
export const syncLens = () => { LEN_OF.in = RT.stepIn; LEN_OF.back = RT.stepBack; LEN_OF.sideL = RT.stepSide; LEN_OF.sideR = RT.stepSide; LEN_OF.circle = RT.stepBack; };
syncLens();
export const spotOf = (id) => RT.spot[id] || [120, 60];
export const fallOff = (cm, id) => { const s = spotOf(id), x = Math.abs(cm - s[0]) / s[1]; return x <= 1 ? 1 : Math.max(RT.fallFloor, 2 - x); };   /* 1.0 inside the sweet spot, smooth, floored; 0 past reach (reach is the tile test) */
/* RING2D2: the reach shift. armOf reads his reach trait as +10 cm of ARM per unit (ARM0 = John's [A] men). The scale is
   the ONE multiplier behind all of John's reach rows: x1.148 per +10 cm arm = jab best +8, jab limit +12, hooks +2-3, uppercuts +1-2
   (his M row on [A]). It scales the TOE numbers only - the stance + torso conversion does not grow with the arm - so
   spotFor scales RT.toe by armOf/ARM0 and adds the conversion afterwards. */
export const ARM0 = JOHN.arm0;
export const armOf = (G, k) => { const f = G && G.f && G.f[k]; return ARM0 + 10 * ((f && f.a.reach) || 0); };
export const spotFor = (G, k, id) => { const t = RT.toe && RT.toe[id], s = spotOf(id);
  if (!RT.scaleReach || !t) return s;   /* r2d1's arm: its spots were tile guesses, never arm-scaled */
  const m = armOf(G, k) / ARM0; return [t[0] * m + RT.toeConv, t[1] * m]; };
export const fallOffFor = (G, k, cm, id) => { const s = spotFor(G, k, id), x = Math.abs(cm - s[0]) / s[1]; return x <= 1 ? 1 : Math.max(RT.fallFloor, 2 - x); };
export const anglePen = (G, k, c) => (G.angOn && c.hand === 'rear' && angleOf(G, k) > RT.angleOff ? RT.angleHit : 0);
export const budgetOf = (G, k) => { if (G.turnMode === 'slots') return 0; let b = RT.timeBudget; const f = G.f[k];
  if (f.st <= TUNE.tired) b -= RT.tiredTime; if (hurtHead(f) || hurtBody(f)) b -= RT.hurtTime;   /* the budget is smaller when tired or hurt */
  if (G['miss' + k]) b += Math.min(1, RT.missBonus); if (G.turnMode === 'carry') b += Math.min(RT.carryCap, G['carry' + k] || 0);
  return Math.max(RT.timeFloor, b); };   /* never below two light actions; the bonus never above one */
export const timeOf = (id) => (RT.clock === 'ms' && RT.timeOf ? (RT.timeOf[id] ?? CARDS[id].w) : CARDS[id].w);   /* the card's time: John's ms over LIGHT, or its weight (r2d1) */
export const feintT = () => RT.feintT;   /* the fake's time: [D] jab travel 117 ms (john) or 1 (r2d1) */
export const stepTimeOf = (st) => (RT.clock === 'ms' && RT.stepT ? (RT.stepT[st] ?? 0) : (LEN_OF[st] || 0) / RT.stepUnit) + (st === 'back' ? RT.backSurcharge : 0);   /* a step by its own time (john) or its length (r2d1); THE PRESS FIX: backing up costs extra in the plan and on the clock (0 = off) */
export const planTime = (plan) => { const c = plan.combo || [], mv = mvOf(plan), fi = fiOf(plan); let t = 0;
  for (let i = 0; i < c.length; i++) t += i === fi ? feintT() : timeOf(c[i]);   /* a jab short, an overhand long: the time is the card's */
  for (const slot of mv) for (const st of slot) t += stepTimeOf(st); if (plan.guard) t += RT.guardT; return t; };

// RPOOL - the probe's population: the three ring house styles as fighters, one stat line each, decks from fight4's own
// STYLES (out / press / counter). The SAME three men run in every arm - the f4 arm runs them through fight4_rules itself -
// so style shares, early endings and damage read side by side across arms. First sizes; a style off 45-55 gets at most
// three smaller retried sizes of its own numbers (the task's rule).
export const RPOOL = {   /* sizes 3 (retry 2 of the task's three): the chaser can finally keep up (speed 6, timing 6); the
  outboxer keeps the fastest feet and the long arms, the reader the best defence and timing. These three sizes were
  measured at n=120 an arm after the feint-pricing fix in the bots (see docs/RING2D1_RESULT.md). */
  chaser: { n: 'Chaser', id: 'chaser', style: 'press', a: { power: 7, speed: 6, timing: 6, defence: 6, chin: 7, body: 7, cardio: 6 } },
  outboxer: { n: 'Outboxer', id: 'outboxer', style: 'out', a: { power: 4, speed: 7, timing: 6, defence: 6, chin: 5, body: 4, cardio: 7, reach: 1 } },
  reader: { n: 'Reader', id: 'reader', style: 'counter', a: { power: 6, speed: 6, timing: 7, defence: 7, chin: 6, body: 5, cardio: 7 } },
};
const newHab = () => ({ ans: {}, n: 0, follow: {}, count: {}, see: {} });
function mkF(id) { const P = typeof id === 'string' ? (POOL[id] || RPOOL[id]) : id, a = P.a, pid = typeof id === 'string' ? id : P.id || 'you';
  const hm = 30 + 2 * a.chin + TUNE.hp, bm = 20 + 2 * a.body + TUNE.bp, sm = TUNE.st0 + TUNE.stCardio * a.cardio;
  return { id: pid, n: P.n, style: P.style, a, head: hm, headMax: hm, body: bm, bodyMax: bm, st: sm, stMax: sm, stMax0: sm, gm: TUNE.gmax, broken: 0, covered: 0, list: [...BASICS, ...(P.cards || STYLES[P.style]), ...(TUNE.outBody && P.style === 'out' && !P.cards ? ['bcross'] : [])], dealt: 0, clR: 0, leadStreak: 0, thrownN: 0, landedN: 0, crits: 0 }; }
export function newGame(a, b, seed = 1, opt = {}) { const r = rngOf(seed), f = [mkF(a), mkF(b)], s = (i) => f[i].a.speed * 100 + f[i].a.timing;
  const G = { r, f, x: [0, 0, 0, 0, 0, 0, 0, 0], round: 1, ex: 0, score: [0, 0], kds: [0, 0], kdR: [0, 0], roundDealt: [0, 0], pts: [0, 0], rl: [[], []], rlPrev: [[], []], log: [], stats: {}, hab: [newHab(), newHab()], over: false, winner: -1, how: '', rolls: 0, newEx: 1, phase: 'lead', lead: s(0) === s(1) ? (r() < 0.5 ? 0 : 1) : s(0) > s(1) ? 0 : 1, cur: null, win: null,
    turnMode: opt.turnMode || RT.turnMode, angOn: opt.angle ? 1 : 0, line: opt.line ? 1 : 0, startD: TUNE.startD, miss0: 0, miss1: 0, carry0: 0, carry1: 0, bud0: 0, bud1: 0, turned: 0 };
  startPos(G); updateShim(G); return G; }
export const dist = (G) => G.x[1] - G.x[0];   /* the tile line, as fight4's functions read it */
const say = (G, t, meta) => { if (G.sim) return; const e = { r: G.round, x: G.ex + 1, t, d: Math.round(distCM(G) * 10) / 10, tile: tileD(G), pos: [PX(G, 0), PY(G, 0), PX(G, 1), PY(G, 1)], v: { lead: G.lead, score: [...G.score], rd: [...G.roundDealt], kds: [...G.kds] }, ...meta };
  if (G.turnMode !== 'slots' && G.cur) e.tl = Math.max(0, Math.round((G.cur.bud - G.cur.spent) * 10) / 10);   /* what a screen needs: time left on the turn */
  if (G.newEx) { e.start = 1; G.newEx = 0; } G.log.push(e); };
const stat = (G, key, n = 1) => { if (!G.sim) G.stats[key] = (G.stats[key] || 0) + n; };
function roll(G) { G.rolls++; if (G.flipAt === G.rolls) { if (G.flipSeed) G.r = rngOf(G.flipSeed); return G.flipTo; } return Math.floor(G.r() * 100) + 1; }
const mvLen = (G, st) => (G && G.line ? TILE : LEN_OF[st] || 0);   /* line mode is fight4's tile world: a step card is one tile there (arm 0 parity), the ring steps its own length */
export const stepLenFor = (G, k) => (st) => (RT.lunge && !G.line && G.f[k] && G.f[k].style === 'press' && st === 'in' ? RT.lunge : 0);   /* THE FIX: the pressure fighter closes with John's lunge (0 = no override) */
function ringMove(G, k, st, ride) { const base = stepLenFor(G, k)(st) || mvLen(G, st); const len = ride ? Math.max(CELL, Math.round(base * (1 - RT.turnFrac))) : base;
  const m = applyStep(G, k, st, len, (!G.angOn || ride) ? 'auto' : undefined); updateShim(G); return m; }
const stepText = (st, m) => (st === 'in' ? 'steps in' : st === 'back' ? (m ? 'steps back' : 'steps back - the ropes hold him') : st === 'sideL' ? 'steps left' : st === 'sideR' ? 'steps right' : 'circles off the ropes');
/* fight4's exact log line for in / back / circle (line mode); a side step is ring2d's own (it has no fight4 text) */
const preMoveText = (G, k, st, m) => (G.line && st !== 'sideL' && st !== 'sideR' ? (st === 'in' ? 'steps in' : st === 'back' ? 'steps back' : `circles out: ${G.f[1 - k].n} has the ropes behind him`) : stepText(st, m));
// THE PLAN: combo + a move list (before each punch and after the last) + guard / feint / turn. planWhy is THE legality.
export function planLegal(G, plan) { return planWhy(G, plan) === ''; }
export function planWhy(G, plan) { if (G.phase !== 'lead') return 'not your lead'; const k = G.lead, f = G.f[k], c = plan.combo || [], mv = mvOf(plan);
  if (mv.length !== c.length + 1) return 'not a legal combination';
  const ff = plan.feint && TUNE.feintFree ? 1 : 0, fi = fiOf(plan), fa = plan.feint && TUNE.feintAgain ? 1 : 0;
  const msEx = G['miss' + k] && RT.missSlots ? RT.missSlots : 0;   /* THE RING2D2 FIX: he made him miss - the re-lead earns extra combo slots (f4's miss bonus in the ring's currency; 0 = off) */
  if (c.length > TUNE.comboMax + ff + msEx) return `${TUNE.comboMax} punches at most`;
  if (new Set(fa ? c.filter((_, j) => j !== fi) : c).size !== c.length - fa) return 'each card once a combination';
  const g = plan.guard ? 1 : 0;
  if (g && (!TUNE.leadGuard || !c.length || f.broken || f.gm <= 0 || (TUNE.guardP && c.length > TUNE.guardP) || (TUNE.guardLead && c.some((id) => CARDS[id].hand === 'rear')))) return guardWhy(f, c);
  if (plan.feint && (!TUNE.feint || c.length < 2 || (TUNE.feintCap && (f.feintR || 0) >= TUNE.feintCap) || (fi > 0 && !TUNE.feintAny) || fi > c.length - 2 || fi < 0 || fi !== Math.floor(fi))) return feintWhy(f, c, fi);
  if (plan.turn && !G.angOn) return 'no turning here'; if (plan.turn && mv.every((x) => !x.length)) return 'a turn rides a step';
  const w = makeWalker(G, k, RT.turnFrac, stepLenFor(G, k));
  for (let i = 0; i < mv.length; i++) { for (const st of mv[i]) { const e = w.step(st, plan.turn && !w.rodeNow()); if (e) return e; } if (i < c.length) w.beat(); }
  let cost = mv.reduce((t, x) => t + x.length, 0) + g * TUNE.guardCost;   /* a step uses a slot - and a point of stamina, as today */
  for (let i = 0; i < c.length; i++) { const id = c[i], b = w.beats[i];
    if (!f.list.includes(id)) return 'not in your hand'; if (cdLeft(f, id)) return `back in ${cdLeft(f, id)}`;
    if (!reaches(f, CARDS[id], b.tile)) return `${CARDS[id].n} does not reach from ${b.tile >= 4 || b.tile < 1 ? 'that far away' : RANGE_N[b.tile]}`;
    cost += i === fi ? feintPrice(c[i]) : CARDS[id].cost; }
  if (G.turnMode === 'slots') { const nm = mv.reduce((t, x) => t + x.length, 0); if (nm > TUNE.moves) return `${TUNE.moves} moves at most`; if (nm + c.length - ff + g > TUNE.seqMax + msEx) return `${TUNE.seqMax} cards at most`; }
  else { const t = planTime(plan); if (t > budgetOf(G, k) + 1e-9) return `needs ${Math.round(t * 10) / 10} time, the turn has ${budgetOf(G, k)}`; }
  return cost <= f.st ? '' : `needs ${cost} stamina, you have ${Math.max(0, f.st)}`; }
// every legal ring plan: pre-moves (in, back, sides, pairs), punches that reach from each beat, an exit step, guard, feint, turn.
// The movement is walked ONCE per shape; the punch / cost / budget checks run inline, so no plan is re-walked (speed).
export function ringPlansOf(G) { const k = G.lead, f = G.f[k], out = []; const sides = G.line ? [] : ['sideL', 'sideR'], kinds = ['in', 'back', ...sides];
  const pres = [[]]; if (f.st >= 1) { for (const s1 of kinds) pres.push([s1]); if (f.st >= 2 && !G.line) for (const pr of [['in', 'in'], ['back', 'back'], ['sideL', 'sideL'], ['sideR', 'sideR'], ['in', 'sideL'], ['in', 'sideR'], ['back', 'sideL'], ['back', 'sideR']]) pres.push(pr); else if (f.st >= 2) pres.push(['in', 'in']); }
  const exits = [[], ['back'], ...sides.map((s) => [s])];
  const bud = G.turnMode === 'slots' ? 0 : budgetOf(G, k), ff = TUNE.feintFree ? 1 : 0;
  for (const pre of pres) for (const ex of exits) { const w = makeWalker(G, k, RT.turnFrac, stepLenFor(G, k)); let bad = '';
    for (const st of pre) { bad = w.step(st, false); if (bad) break; } if (bad) continue; w.beat(); const tile = w.beats[0].tile;
    const preLen = pre.length, exLen = ex.length, mvCost = preLen + exLen;
    const mvTime = pre.reduce((t, s) => t + stepTimeOf(s), 0) + ex.reduce((t, s) => t + stepTimeOf(s), 0);
    /* mv: the moves before each punch, and after the last - fight4's shape: exactly combo.length + 1 slots */
    const rec = (combo, cost, time) => {
      const msEx = G['miss' + k] && RT.missSlots ? RT.missSlots : 0;   /* the same earned slots the plan check grants */
      if (G.turnMode === 'slots') { if (mvCost > TUNE.moves || mvCost + combo.length > TUNE.seqMax + msEx) return; }
      else if (time > bud + 1e-9) return;
      const bt = new Array(combo.length + 1).fill(tile);   /* every punch (and any fake) shows from the beat tile: the enumeration puts no moves between punches */
      if (cost <= f.st) out.push({ step: pre[0] || 'none', combo: [...combo], mv: combo.length ? [pre, ...Array(combo.length - 1).fill([]), ex] : [[...pre, ...ex]], bt });
      if (combo.length < TUNE.comboMax + (G['miss' + k] && RT.missSlots ? RT.missSlots : 0)) for (const id of f.list) { if (combo.includes(id) || cdLeft(f, id)) continue; const C = CARDS[id];
        if (!reaches(f, C, tile)) continue; const c2 = cost + C.cost, t2 = time + C.w; if (c2 > f.st) continue; if (G.turnMode !== 'slots' && t2 > bud + 1e-9) continue; rec([...combo, id], c2, t2); } };
    rec([], mvCost, mvTime); }
  const guardOk = TUNE.leadGuard && f.gm > 0 && !f.broken;
  const base = out.slice();
  const mvCount = (q) => q.mv.reduce((t, x) => t + x.length, 0);
  for (const q of base) { const clen = q.combo.length; if (!clen) continue;
    if (guardOk && clen <= (TUNE.guardP || 99) && !(TUNE.guardLead && q.combo.some((id) => CARDS[id].hand === 'rear'))) {
      const c = q.combo.reduce((t, id) => t + CARDS[id].cost, 0) + mvCount(q) + TUNE.guardCost;
      if (c <= f.st && (G.turnMode === 'slots' ? mvCount(q) + clen + 1 <= TUNE.seqMax : planTime({ ...q, guard: 1 }) <= bud + 1e-9)) out.push({ ...q, guard: 1 }); } }
  if (TUNE.feint && !(TUNE.feintCap && (f.feintR || 0) >= TUNE.feintCap)) for (const q of base) { const clen = q.combo.length; if (clen < 1 || clen > 2) continue;   /* the fake goes into a short combination (the enumeration cost of faking 3s is not worth it) */
    for (let fi = 0; fi < clen; fi++) {   /* the fake is inserted here; it may not be the last card of the longer plan */
      const mv2 = [...q.mv.slice(0, fi + 1), [], ...q.mv.slice(fi + 1)];   /* the fake takes a slot of its own in the move list */
      const v = { ...q, combo: [...q.combo.slice(0, fi), null, ...q.combo.slice(fi)], mv: mv2 };
      for (const fake of f.list) { if (q.combo.includes(fake)) continue;   /* each card once: the fake is a card he is not already throwing */
        if (!reaches(f, CARDS[fake], q.bt ? q.bt[Math.min(fi, q.bt.length - 1)] : tileD(G))) continue;   /* the lie must be a punch he could throw from there */
        v.combo[fi] = fake; const plan = { ...v, combo: [...v.combo], feint: 1, fi };
        if (plan.combo.length > TUNE.comboMax + ff) continue;
        const c = plan.combo.reduce((t, id, i) => t + (i === fi ? feintPrice(id) : CARDS[id].cost), 0) + mvCount(plan);
        if (c > f.st) continue;
        if (G.turnMode === 'slots' ? mvCount(plan) + plan.combo.length - ff > TUNE.seqMax : planTime(plan) > bud + 1e-9) continue;
        out.push(plan); } } }
  if (G.angOn && angleOf(G, k) > RT.angleOff) for (const q of out.filter((p) => !p.feint && p.mv.some((x) => x.length) && p.combo.length))
    if (planLegal(G, { ...q, turn: 1 })) out.push({ ...q, turn: 1 });   /* the turn rides the step: the walk is checked again with the shorter ride */
  const seen = new Set(), ded = [];
  for (const p of out) { const key = JSON.stringify([p.combo, p.mv, p.feint || 0, p.fi ?? -1, p.guard || 0, p.turn || 0]); if (seen.has(key)) continue; seen.add(key); ded.push(p); }
  return ded.map((p) => { delete p.bt; return p; }); }
// THE LEAD: he lays out the whole combination, its steps and where he will stand at each beat; the answerer sees all of it.
export function setLead(G, plan) { if (!planLegal(G, plan)) throw new Error('illegal plan ' + JSON.stringify(plan)); const k = G.lead, f = G.f[k];
  const mv = mvOf(plan), bud = budgetOf(G, k); G['miss' + k] = 0; G['bud' + k] = bud; G.d0 = tileD(G);   /* the bonus is spent when he leads */
  if (!G.sim) { stat(G, 'band' + Math.min(4, Math.max(1, G.d0))); if (roped(G, 0) || roped(G, 1)) stat(G, 'ropesEx');
    const nCards = plan.combo.length + mv.reduce((t, x) => t + x.length, 0) + (plan.guard ? 1 : 0) + (plan.feint ? 1 : 0);
    stat(G, 'cardCount', nCards);
    { const late = (G.round - 1) * TUNE.exch + G.ex >= Math.round((2 * TUNE.rounds * TUNE.exch) / 3);   /* turn sizes late in fights (the feedback loop prints them) */
      stat(G, late ? 'cardsLateC' : 'cardsEarlyC'); stat(G, late ? 'cardsLateN' : 'cardsEarlyN', nCards); }
    if (mv.reduce((t, x) => t + x.length, 0)) stat(G, 'leadStep'); if (plan.turn) stat(G, 'leadTurn'); }
  G.cur = { k, step: mv[0][0] || 'none', mv, mvDone: 1, guard: plan.guard ? 1 : 0, combo: [...plan.combo], i: 0, ans: null, thrown: [], landed: [0, 0], lastCrit: -1, stopped: 0, blocked: 0, dmgX: [0, 0], win: 0, ended: '', tradeDone: 0, tradeLate: 0, clinchDone: 0, heavyMiss: 0, countered: 0, jabLead: 0, tradeLanded: 0, kd: -1, broke: 0, madeHurt: 0, justHurt: 0, lastLead: '', prevJab: [0, 0], bodyHit: [0, 0], bud, spent: 0, turn: plan.turn ? 1 : 0, turnRode: 0, ...(plan.feint ? { feint: 1, fi: fiOf(plan) } : {}) };
  let rode = false; for (const st of mv[0]) { f.st -= 1; const ride = plan.turn && !rode; const m = ringMove(G, k, st, ride); if (ride) G.cur.turnRode = 1; rode = true; G.cur.spent += stepTimeOf(st);
    say(G, `${f.n} ${preMoveText(G, k, st, m)}${G.line ? ` - ${RANGE_N[dist(G)]}` : ''}`, { step: st, k, note: 1 }); stat(G, 'mv_pre'); }
  if (!plan.combo.length) { if (!mv[0].length) { f.st = Math.min(f.stMax, f.st + TUNE.breathe); say(G, `${f.n} takes a breath (+${TUNE.breathe} stamina)`, { note: 1 }); stat(G, 'breath'); } return finish(G); }
  if (G.cur.guard) { f.st -= TUNE.guardCost; G.cur.spent += TUNE.guardCost; stat(G, 'guardL'); }
  if (TUNE.feint && plan.combo.length > 1) { const h = G.sim ? {} : G.hab[k]; h.leads2 = (h.leads2 || 0) + 1; if (plan.feint) { const fi = fiOf(plan); if (!fi) { f.st -= feintPrice(plan.combo[fi]); G.cur.spent += feintT(); }   /* a later fake is paid when it is shown (FEINTANY1) */
    f.feintR = (f.feintR || 0) + 1; h.feints = (h.feints || 0) + 1; h['fs' + fi] = (h['fs' + fi] || 0) + 1; stat(G, 'feint'); stat(G, 'feint_s' + (fi + 1)); if (plan.combo.length === 3) stat(G, 'feint3_s' + (fi + 1)); } }
  say(G, `${f.n} leads: ${CARDS[plan.combo[0]].n}${plan.combo.length > 1 ? ` and ${plan.combo.length - 1} more` : ''}${G.cur.guard ? ', his guard up' : ''}${plan.turn && !G.line ? ', turning to face' : ''}`, { combo: [...plan.combo], fk: plan.feint ? 1 : 0, ...(plan.feint && TUNE.feintAny ? { fi: fiOf(plan) } : {}), lk: k });
  G.phase = 'answer'; updateShim(G); return G; }
export const answers = f4answers;   /* fight4's answer set, read off the tile-line shim: block high/low, slip, roll, back, trades, clinch */
export function setAnswer(G, ans) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], a = answers(G).find((x) => x.t === ans.t && (x.zone || '') === (ans.zone || '') && (x.id || '') === (ans.id || ''));
  if (G.phase !== 'answer' || !a) throw new Error('illegal answer ' + JSON.stringify(ans));
  f.st -= a.cost; cur.ans = { ...a }; cur.ans0 = ansKey(a);
  if (!G.sim) { const h = G.hab[o]; h.ans[ansKey(a)] = (h.ans[ansKey(a)] || 0) + 1; h.n++; { const sk = TUNE.feintSee && cur.feint ? 'feint:feint' : seenKey(cur.combo[0]); h.see[sk] ||= {}; h.see[sk][ansKey(a)] = (h.see[sk][ansKey(a)] || 0) + 1; } stat(G, 'ans_' + a.t); }
  if (a.t === 'back') { const p = backP(f), r = roll(G); if (r <= p) { const m = ringMove(G, o, 'back'); say(G, `${f.n} steps back (rolled ${r} under ${p}%)${G.line ? ` - ${RANGE_N[dist(G)]}` : m ? '' : ' - the ropes hold him'}`, { step: 'back', k: o, note: 1 }); }
    else { cur.ans = { t: 'none', failed: 'back' }; say(G, `${f.n} is caught stepping back (rolled ${r} over ${p}%)`, { note: 1 }); } }
  else say(G, `${f.n} answers: ${a.t === 'block' ? 'Block ' + (a.zone === 'head' ? 'high' : 'low') : a.t === 'trade' ? 'Trade, ' + CARDS[a.id].n : a.t === 'none' ? 'takes it' : a.t[0].toUpperCase() + a.t.slice(1)}`, { note: 1, k: o });
  G.phase = 'run'; return advance(G); }
function knockdown(G, k, note = '') { const f = G.f[k], o = G.f[1 - k], cur = G.cur; G.kds[k]++; G.kdR[k]++; o.covered = 1; cur.kd = k; cur.ended = 'kd'; stat(G, 'kd');
  say(G, `KNOCKDOWN: a crit on a hurt head - ${o.n} is down${note}`, { kd: 1, k });
  if (G.kds[k] >= TUNE.kdWin) { G.over = true; G.winner = k; G.how = `${TUNE.kdWin} knockdowns`; say(G, `${f.n} wins by ${G.how}`, { end: 1 }); } }
// one punch, dice in view. The sweet spot and the angle are ring2d's own numbers on top of fight4's card odds.
function punch(G, k, id, ctx = {}) { const f = G.f[k], o = G.f[1 - k], c = CARDS[id], cur = G.cur, me = k === cur.k ? 'L' : 'D';
  updateShim(G);
  const od = oddsWrap(G, k, id, ctx);
  const sp = RT.spotOn ? od.spot : fallOffFor(G, k, distCM(G), id);   /* the punch's true spot state, even with the fall-off switched off (the TRACE reads it; no dice) */
  if (!ctx.paid) f.st = Math.max(0, f.st - c.cost - (ctx.press ? TUNE.pressCost : 0)); cur.prevJab[k] = 0; cur.justHurt = 0;
  if (k === cur.k) cur.spent += timeOf(id);
  stat(G, 'thrown' + me); f.thrownN++;
  let res, note = '', dealt = 0;
  if (!od.reach) res = 'short';
  else { const nm = od.how === 'blocked' ? 'block' : c.line === 'hook' ? 'roll' : 'slip';
    let r = od.stop ? roll(G) : 0;
    if (od.stop && r <= od.stop) { res = od.how; note = `his ${nm} ${od.stop}%: rolled ${r}`; }
    else { const pre = od.stop ? `his ${nm} ${od.stop}%: rolled ${r}, it comes through; ` : ''; r = roll(G); res = r <= od.crit ? 'crit' : r <= od.hit ? 'hit' : 'miss'; note = pre + (res === 'crit' ? `rolled ${r} under crit ${od.crit}% (${od.parts.crit.map((p) => `${p[1] > 0 ? '+' : ''}${p[1]} ${p[0]}`).join(', ')})` : `rolled ${r} ${res === 'hit' ? 'under' : 'over'} ${od.hit}%`); } }
  stat(G, res + me); if (k === cur.k && cur.ans0) { stat(G, 'lt_' + cur.ans0); if (res === 'hit' || res === 'crit') stat(G, 'll_' + cur.ans0); }   /* FEINTANY1 probe: the leader's punches that land, by the answer he met */
  if (res === 'blocked') { o.gm -= CHIP[c.w]; f.st = Math.max(0, f.st - TUNE.blockTax); if (c.w >= 2 && TUNE.blockPay) o.st = Math.max(0, o.st - TUNE.blockPay); if (k === cur.k) { cur.stopped++; cur.blocked++; } else stat(G, 'guardStop'); if (o.gm <= 0) { o.gm = 0; o.broken = 1 + TUNE.breakStay; if (k === cur.k) cur.broke = 1; note += ' - HIS GUARD BREAKS'; stat(G, 'breaks'); } }
  else if (res === 'slipped') cur.stopped++;
  else if (res === 'hit' || res === 'crit') { const dmg = res === 'crit' ? od.critDmg : od.dmg, was = c.zone === 'head' ? hurtHead(o) : hurtBody(o);
    o[c.zone] -= dmg; dealt = dmg; f.dealt += dmg;
    { const pt = TUNE.judge > 1 ? c.w + (res === 'crit' ? 1 : 0) : TUNE.judge ? (res === 'crit' ? 2 : 1) : dmg; G.roundDealt[k] += pt; G.pts[k] += pt;
      if (TUNE.genTie) { const _lead = k === cur.k ? TUNE.aggrLead : 0, _rp = roped(G, 1 - k) ? TUNE.aggrRopes : 0; if (_lead + _rp) f.aggR = (f.aggR || 0) + _lead + _rp; } }
    if (!G.sim) G.rl = G.rl.map((x, i) => (i === k ? [...x, id + (res === 'crit' ? '!' : '')] : x));   /* the round card (S590) */
    cur.landed[k]++; cur.dmgX = cur.dmgX.map((v, i) => (i === k ? v + dmg : v));
    note += ` - ${dmg} to the ${c.zone}${od.wrong ? ` (he moved into it: +${TUNE.wrongDmg})` : ''}`;
    if (od.spot < 1) note += ` (off the sweet spot: x${od.spot.toFixed(2)})`; if (od.angPen) note += ` (out of line: -${od.angPen} hit)`;
    if (c.jab) cur.prevJab[k] = 1; if (c.zone === 'body') cur.bodyHit[k] = 1;
    if (!was && (c.zone === 'head' ? hurtHead(o) : hurtBody(o))) { if (k === cur.k) { cur.madeHurt = 1; cur.justHurt = 1; } note += ` - ${o.n}'s ${c.zone} is HURT`; }
    f.landedN++; if (res === 'crit') { cur.lastCrit = k; f.crits++; }
    { const dr = drainOf(f, c, res); if (dr > 0) { o.st = Math.max(0, o.st - dr); stat(G, 'drain', dr); note += ` - it takes ${dr} stamina`; } }
    if (c.push && !roped(G, 1 - k) && tileD(G) < 4) { ringMove(G, 1 - k, 'back'); note += G.line ? ` - pushed back to ${RANGE_N[dist(G)]}` : ' - pushed back'; } }
  else if (c.w === 3 && k === cur.k) cur.heavyMiss = 1;
  if (res === 'slipped' && c.w === 3) cur.heavyMiss = 1;
  if (!G.sim) { const off = sp < 1 - 1e-9; stat(G, off ? 'offspot' : 'onspot');   /* the trace's per-punch spot split */
    if (res === 'hit' || res === 'crit') stat(G, off ? 'offLand' : 'onLand'); if (dealt) stat(G, off ? 'dmgOff' : 'dmgOn', dealt); }
  say(G, `${f.n}'s ${c.n}: ${res === 'short' ? 'FALLS SHORT' : res.toUpperCase()}${note ? ' (' + note + ')' : ''}`, { p: 1, k, id, res, dmg: dealt });
  cur.thrown.push(ctx.counter ? { k, id, res, how: 'counter' } : { k, id, res }); if (k === cur.k) cur.lastLead = res;
  if (res === 'hit' || res === 'crit') { if (o.head <= 0 || o.body <= 0) { G.over = true; G.winner = k; G.how = o.head <= 0 ? 'knockout' : 'body shot'; cur.ended = 'ko'; say(G, `${f.n} wins by ${G.how}`, { end: 1 }); }
    else if (res === 'crit' && c.zone === 'head' && hurtHead(o) && (TUNE.kdLight || c.w > 1)) { const hold = TUNE.kdChin * o.a.chin, r = hold ? roll(G) : 101; if (r <= hold) { stat(G, 'chinHeld'); say(G, `${o.n} is rocked but his chin holds (rolled ${r} under ${hold}%)`, { note: 1 }); } else knockdown(G, k, hold ? ` (his chin ${hold}%: rolled ${r})` : ''); } }
  return res; }
function oddsWrap(G, k, id, ctx) { const c = CARDS[id], cur = G.cur;
  const od = odds(G, k, id, { ...ctx, ...(k !== cur.k && cur.guard && !ctx.counter && !ctx.def ? { def: { t: 'cover', lead: 1 } } : {}), prevJab: cur.prevJab[k], bodyHit: cur.bodyHit[k] });
  od.spot = RT.spotOn ? fallOffFor(G, k, distCM(G), id) : 1; od.angPen = anglePen(G, k, c);   /* the fall-off only when the ring arms switch it on (arm 0 = today's odds); the spots scale with his arm (John's reach rows) */
  if (od.reach) { if (od.angPen) { od.hit = Math.max(5, od.hit - od.angPen); od.crit = Math.min(od.crit, od.hit); }
    if (od.spot < 1) { const tax = 1 - (1 - od.spot) * RT.spotTax;   /* the hit chance always pays the full fall-off; the damage and the crit pay the tax (1 = today, 0 = no tax) */
      od.hit = Math.max(5, Math.round(od.hit * od.spot)); od.crit = Math.max(0, Math.min(Math.round(od.crit * tax), od.hit)); od.dmg = Math.max(1, Math.round(od.dmg * tax)); od.critDmg = Math.max(od.dmg, Math.round(od.critDmg * tax)); } }
  return od; }
function midMove(G, k, st, key = 'mv_mid') { const f = G.f[k], d = dist(G);   /* fight4's mid-move: skipped silently when he cannot pay or there is no room */
  if (f.st < 1 || (st === 'in' ? d <= 1 : st === 'back' ? (roped(G, k) || d >= 4) : st === 'circle' ? !roped(G, k) : false)) return;
  f.st -= 1; const ride = G.cur && G.cur.turn && !G.cur.turnRode; const m = ringMove(G, k, st, ride); if (G.cur) { if (ride) G.cur.turnRode = 1; G.cur.spent += stepTimeOf(st); }
  stat(G, key); say(G, `${f.n} ${preMoveText(G, k, st, m)}${G.line ? ` - ${RANGE_N[dist(G)]}` : ''}`, { step: st, k, note: 1 }); }
function tryClinch(G) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], r = roll(G); cur.clinchDone = 1;
  if (TUNE.feintRefund && cur.feint && !cur.feintDone) { const L = G.f[cur.k]; if (!cur.fi) L.st = Math.min(L.stMax, L.st + feintPrice(cur.combo[0])); L.feintR = Math.max(0, (L.feintR || 0) - 1); cur.feint = 0; }
  const cp = clinchP(f, G); if (!G.sim && clinchUpHit(G)) stat(G, 'clinch_up');
  if (r <= cp) { cur.ended = 'clinch'; f.clR++; if (TUNE.clinchHead) f.head = Math.min(f.headMax, f.head + TUNE.clinchHead);
    for (const x of G.f) if (!(TUNE.clinchNoBack === 1 && x === f) && !(TUNE.clinchNoBack === 2 && x !== f)) x.st = Math.min(x.stMax, x.st + TUNE.clinchBack);
    while (tileD(G) < 2) { if (!roped(G, cur.k)) ringMove(G, cur.k, 'back'); else ringMove(G, o, 'back'); }
    stat(G, 'clinch'); say(G, `${f.n} ties him up (rolled ${r} under ${cp}%): the referee breaks them at Mid`, { clinch: 1, k: o, note: 1 });
    if (TUNE.holdWarn) { if (f.clR >= TUNE.holdWarn) { G.dedR ||= [0, 0]; G.dedR[o]++; G.dedT ||= [0, 0]; G.dedT[o]++; stat(G, 'holdPoint'); say(G, `the referee takes a point from ${f.n} for holding`, { note: 1, k: o, warn: 2 }); } else if (f.clR === TUNE.holdWarn - 1) say(G, `the referee warns ${f.n} for holding`, { note: 1, k: o, warn: 1 }); } }
  else { cur.ans = { t: 'none', failed: 'clinch' }; say(G, `${f.n} cannot tie him up (rolled ${r} over ${cp}%)`, { note: 1 }); } }
function tradePunch(G) { const cur = G.cur, o = 1 - cur.k, a = cur.ans; cur.tradeDone = 1; const res = punch(G, o, a.id, { paid: 1 });
  if ((res === 'hit' || res === 'crit') && !G.over && !cur.ended) { cur.tradeLanded = 1; if (cur.i < cur.combo.length) say(G, `it stops ${G.f[cur.k].n}'s combination`, { note: 1 }); cur.ended = 'stopped'; if (CARDS[a.id].jab && G.f[o].style === 'out' && TUNE.jabLead) cur.jabLead = 1; } }
function feintBeat(G) { const cur = G.cur, k = cur.k, o = 1 - k, a = cur.ans, fi = cur.fi || 0, id = cur.combo[fi]; cur.i = fi + 1; cur.feintDone = 1;
  if (fi) { G.f[k].st = Math.max(0, G.f[k].st - feintPrice(id)); G.cur.spent += feintT(); }
  if (a && (a.t === 'slip' || a.t === 'roll')) { if (TUNE.feintOpen === 2) cur.feintPen = fi && TUNE.feintLatePen ? TUNE.feintLatePen : TUNE.feintPen; else cur.ans = { t: 'none', bit: 'feint' }; stat(G, 'feint_bit');
    say(G, `${G.f[k].n}'s ${CARDS[id].n} was a FEINT: ${G.f[o].n}'s ${a.t} goes on empty air`, { note: 1, k, feint: 1, id, bit: 1 }); }
  else { stat(G, 'feint_held'); say(G, `${G.f[k].n}'s ${CARDS[id].n} was a FEINT: ${G.f[o].n} did not bite`, { note: 1, k, feint: 1, id });
    if (TUNE.feintPunish && a && a.t === 'block') { const opts = payable(G, o).filter((x) => CARDS[x].w === 1).map((x) => ({ t: 'counter', id: x })); if (opts.length) { cur.feintPunish = 1; stat(G, 'feint_punish'); openWindow(G, o, 'counter', [...opts, { t: 'stay' }]); } } } }
const payable = (G, k, extra = 0) => punchesAt(G, k, tileD(G)).filter((id) => CARDS[id].cost + extra <= G.f[k].st).sort((x, y) => dmgOf(G.f[k], CARDS[y]) * CARDS[y].hit - dmgOf(G.f[k], CARDS[x]) * CARDS[x].hit);
function openWindow(G, who, kind, opts) { G.cur.win = 1; G.win = { who, kind, opts }; G.phase = 'react'; stat(G, 'win_' + kind); return G; }
export function advance(G) { const cur = G.cur, k = cur.k, o = 1 - k;
  while (!G.over && !cur.ended) { const a = cur.ans;
    if (a.t === 'trade' && !cur.tradeDone && cur.i >= 1) { const next = cur.combo[cur.i]; if (!next || cur.tradeLate || CARDS[a.id].w <= CARDS[next].w) { tradePunch(G); continue; } cur.tradeLate = 1; }
    if (a.t === 'clinch' && !cur.clinchDone && (cur.i >= 1 || tileD(G) <= 1)) { tryClinch(G); continue; }
    if (cur.i >= cur.combo.length) break;
    while (cur.mvDone <= cur.i) { for (const st of cur.mv[cur.mvDone]) midMove(G, k, st); cur.mvDone++; }
    if (cur.feint && !cur.feintDone && cur.i === (cur.fi || 0)) { feintBeat(G); if (G.phase === 'react') return G; continue; }
    const id = cur.combo[cur.i]; if (CARDS[id].cost > G.f[k].st) { say(G, `${G.f[k].n} is too tired to go on`, { note: 1 }); break; }
    cur.i++; const res = punch(G, k, id, { def: a, first: cur.i === 1 }); if (G.over || cur.ended || cur.win) continue;
    const more = cur.i < cur.combo.length, fo = G.f[o];
    if (res === 'slipped' && CARDS[id].w >= TUNE.counterMinW) { if (TUNE.slipEnd) cur.slipEnded = 1; const opts = payable(G, o).filter((x) => CARDS[x].w <= TUNE.counterW).map((x) => ({ t: 'counter', id: x }));
      if (opts.length) return openWindow(G, o, 'counter', [...opts, { t: 'stay' }]); if (cur.slipEnded) { cur.ended = 'slip'; if (more) say(G, `${fo.n} made him miss: the combination is over`, { note: 1 }); } }
    else if ((res === 'crit' || cur.justHurt) && more) { const opts = [];
      if (fo.st >= 1 && !fo.broken && fo.gm > 0 && a.t !== 'cover') opts.push({ t: 'cover' }); if (tileD(G) <= 2 && fo.st >= clinchCostOf(fo) && a.t !== 'clinch') opts.push({ t: 'clinch' });
      if (a.t !== 'trade') for (const x of payable(G, o).slice(0, 3)) opts.push({ t: 'fire', id: x });
      if (opts.length) return openWindow(G, o, 'hurt', [...opts, { t: 'keep' }]); } }
  if (!G.over && !cur.ended && !cur.win && cur.combo.length && (cur.broke || cur.madeHurt || cur.lastLead === 'crit')) { const opts = payable(G, k, TUNE.pressCost).map((x) => ({ t: 'press', id: x })); if (opts.length) return openWindow(G, k, 'press', [...opts, { t: 'bank' }]); }
  return finish(G); }
export function react(G, ch) { const w = G.win, cur = G.cur, c = w && w.opts.find((x) => x.t === ch.t && (x.zone || '') === (ch.zone || '') && (x.id || '') === (ch.id || ''));
  if (G.phase !== 'react' || !c) throw new Error('illegal reaction ' + JSON.stringify(ch)); const who = w.who, f = G.f[who]; G.win = null; G.phase = 'run'; if (!G.sim) stat(G, 're_' + c.t);
  if (c.t === 'counter') { G.f[cur.k].ctrR = (G.f[cur.k].ctrR || 0) + 1; say(G, `${f.n} counters`, { note: 1, k: who }); punch(G, who, c.id, { counter: 1 }); cur.countered = 1; if (!cur.ended) cur.ended = 'counter'; }
  else if (c.t === 'cover') { f.st -= 1; cur.ans = { t: 'cover' }; say(G, `${f.n} covers up`, { note: 1, k: who }); }
  else if (c.t === 'clinch') { f.st -= clinchCostOf(f); cur.ans = { t: 'clinch' }; tryClinch(G); }
  else if (c.t === 'fire') { f.st -= CARDS[c.id].cost; cur.ans = { t: 'trade', id: c.id }; cur.tradeDone = 0; cur.tradeLate = 0; say(G, `${f.n} fires back`, { note: 1, k: who }); }
  else if (c.t === 'press') { say(G, `${f.n} presses`, { note: 1, k: who }); punch(G, who, c.id, { press: 1 }); if (!cur.ended) cur.ended = 'press'; }
  else if (c.t === 'bank') { f.st = Math.min(f.stMax, f.st + TUNE.bank); cur.ended = 'bank'; }
  if (cur.slipEnded && !cur.ended) { cur.ended = 'slip'; if (cur.i < cur.combo.length) say(G, `${f.n} made him miss: the combination is over`, { note: 1 }); }
  return advance(G); }
function finish(G) { const cur = G.cur, k = cur.k, o = 1 - k, F = G.f, was = G.lead; let nl = k, why = 'he keeps it';
  if (cur.feint && cur.fi && !cur.feintDone) G.f[k].feintR = Math.max(0, (G.f[k].feintR || 0) - 1);
  if (cur.kd >= 0) { nl = cur.kd; why = 'the knockdown'; } else if (cur.lastCrit >= 0) { nl = cur.lastCrit; why = 'the critical hit'; }
  else if (cur.countered) { if (TUNE.counterLead) { nl = o; why = 'made him miss and countered'; } }
  else if (cur.slipEnded) { nl = o; why = 'he made him miss'; }
  else if (cur.ended === 'clinch') { if (TUNE.clinchLead) { const s = (i) => F[i].a.speed; nl = s(0) === s(1) ? k : s(0) > s(1) ? 0 : 1; why = 'the faster man after the break'; } }
  else if (TUNE.tradeLead && cur.landed[k] > 0 && cur.landed[o] > 0) { const a = cur.dmgX[k], b = cur.dmgX[o]; nl = b > a ? o : k; why = b > a ? 'his trade landed harder' : a > b ? 'his punches landed harder' : 'level trade: he keeps it'; }
  else if (TUNE.breakLead && cur.broke) { nl = k; why = 'he broke the guard'; }
  else if (TUNE.shortLead && cur.combo.length && cur.thrown.filter((x) => x.k === k).every((x) => x.res === 'short')) { nl = o; why = 'he hit air'; }
  else if (cur.jabLead) { nl = o; why = 'his jab won it'; } else if (cur.heavyMiss && TUNE.heavyMiss) { nl = o; why = 'a missed heavy punch'; }
  else if (TUNE.leadMore && cur.combo.length) { const a = cur.landed[k], b = cur.landed[o]; nl = a > b ? k : o; why = a > b ? 'he landed more' : a < b ? 'he landed more' : 'level: it changes hands'; }
  else if (cur.landed[k] > 0) { nl = k; why = 'a clean punch landed'; } else if (!cur.combo.length) { nl = o; why = 'he threw nothing'; }
  else if (TUNE.blockKeep && !cur.landed[o] && cur.stopped > 0 && cur.blocked === cur.stopped) { why = 'a block does not take the lead'; }
  else if (cur.stopped > 0 || cur.landed[o] > 0) { nl = o; why = cur.stopped ? 'every punch was stopped' : 'the trade landed'; }
  if (!G.sim && cur.combo.length) { const h = G.hab[k], th = cur.thrown.filter((t) => t.k === k).map((t) => t.id); h.count[cur.combo.length] = (h.count[cur.combo.length] || 0) + 1;
    th.forEach((id, i) => { const p = i ? th[i - 1] : '^'; h.follow[p] ||= {}; h.follow[p][id] = (h.follow[p][id] || 0) + 1; }); }
  if (cur.combo.length && cur.i >= cur.combo.length && cur.mvDone <= cur.combo.length && !G.over && (!cur.ended || cur.ended === 'press' || cur.ended === 'bank')) { for (const st of cur.mv[cur.combo.length]) midMove(G, k, st, 'mv_exit'); cur.mvDone = cur.combo.length + 1; }   /* the step after the last punch: lost when the combination was stopped, countered or tied up */
  if (TUNE.walkThrough && F[o].style === 'press' && cur.blocked && tileD(G) > 1 && cur.ended !== 'clinch' && !G.over) { ringMove(G, o, 'in'); say(G, `${F[o].n} walks through it${G.line ? ` - ${RANGE_N[dist(G)]}` : ''}`, { step: 'in', k: o, note: 1 }); }
  if (G.over) { G.phase = 'over'; G.cur = null; return G; }
  if ((TUNE.slipTire || TUNE.slipDull) && cur.ans0) F[o].slipRun = cur.ans0 === 'slip' || cur.ans0 === 'roll' ? (F[o].slipRun || 0) + 1 : 0;
  if (TUNE.cd || TUNE.cdAns) for (const i of [0, 1]) { const f = F[i], cd = {}, cdA = {};   /* COOLDOWN1: the clocks tick, then what was used this exchange starts its own */
    for (const id in f.cd || {}) if (f.cd[id] > 1) cd[id] = f.cd[id] - 1; for (const a in f.cdA || {}) if (f.cdA[a] > 1) cdA[a] = f.cdA[a] - 1;
    if (TUNE.cd) for (const t of cur.thrown) if (t.k === i) { const n = cdFor(f, t.id, t.how); if (n > 0) cd[t.id] = Math.max(cd[t.id] || 0, n); }
    if (TUNE.cdAns && i === o && cur.ans0 && cur.ans0 !== 'none' && cur.ans0 !== 'trade') cdA[cur.ans0] = TUNE.cdAns;
    f.cd = cd; f.cdA = cdA; }
  for (const f of F) { f.st = Math.max(0, Math.min(f.stMax, f.st + TUNE.stBack + breathNow(G, f) - (hurtBody(f) ? 1 : 0))); if (f.broken) { f.broken--; if (!f.broken) f.gm = TUNE.breakBack; } else f.gm = Math.min(TUNE.gmax, f.gm + TUNE.regen); }
  if (TUNE.genTie) { for (const i of [0, 1]) { let g = roped(G, 1 - i) ? TUNE.genRopes : 0; if (i === k && G.d0 !== undefined && tileD(G) < G.d0) g += TUNE.genPush; if (g) F[i].genR = (F[i].genR || 0) + g; } }
  if (!G.sim && G.turnMode !== 'slots') { const late = (G.round - 1) * TUNE.exch + G.ex >= Math.round((2 * TUNE.rounds * TUNE.exch) / 3);   /* the time the turn actually spent, early v late (the feedback loop) */
    stat(G, late ? 'spentLateC' : 'spentEarlyC'); stat(G, late ? 'spentLateN' : 'spentEarlyN', Math.round(cur.spent * 100) / 100); }
  if (G.turnMode !== 'slots') G['carry' + k] = Math.max(0, Math.min(RT.carryCap, G['bud' + k] - cur.spent));   /* carry: unspent time kept for his next turn, capped at one light action */
  if (cur.slipEnded || cur.countered) G['miss' + o] = 1;   /* the man who just made the other miss */
  G.lead = nl; F[0].leadStreak = nl === 0 ? F[0].leadStreak + 1 : 0; F[1].leadStreak = nl === 1 ? F[1].leadStreak + 1 : 0;
  if (nl !== was) stat(G, 'leadChange'); stat(G, 'exch');
  say(G, `${F[nl].n} has the lead (${why})`, { lead: nl, why, was, lk: k, left: cur.combo.slice(cur.i), ended: cur.ended });
  G.ex++; G.cur = null; G.phase = 'lead'; G.newEx = 1;
  if (G.ex >= TUNE.exch) { const r = G.roundDealt, q = G.kdR; let w, cw = TUNE.judge > 1 ? 'points' : 'clean punches';
    if (q[0] !== q[1]) { w = q[0] > q[1] ? 0 : 1; cw = 'the knockdown'; }
    else if (TUNE.genTie && Math.abs(r[0] - r[1]) <= TUNE.genClose) { const gn = [F[0].genR || 0, F[1].genR || 0], ag = [(F[0].aggR || 0) - TUNE.aggrHold * (F[0].clR || 0), (F[1].aggR || 0) - TUNE.aggrHold * (F[1].clR || 0)];
      if (gn[0] !== gn[1]) { w = gn[0] > gn[1] ? 0 : 1; cw = 'ring generalship'; }
      else if (ag[0] !== ag[1]) { w = ag[0] > ag[1] ? 0 : 1; cw = 'effective aggression'; }
      else if (r[0] !== r[1]) { w = r[0] > r[1] ? 0 : 1; cw = 'the closer work'; } else w = -1; }
    else if (r[0] === r[1]) w = -1; else w = r[0] > r[1] ? 0 : 1;
    const gap = w >= 0 ? Math.abs(q[0] - q[1]) : 0;
    if (w < 0) { G.score[0] += 10; G.score[1] += 10; } else { G.score[w] += 10; G.score[1 - w] += 9 - Math.min(2, gap); }
    if (G.dedR) { for (const i of [0, 1]) G.score[i] -= G.dedR[i]; G.dedR = [0, 0]; }
    G.ex = TUNE.exch - 1; say(G, `END OF ROUND ${G.round}: ${w < 0 ? 'level 10-10' : `${F[w].n} 10-${9 - Math.min(2, gap)}${TUNE.genTie ? ` on ${cw}` : ''}`} (${TUNE.judge > 1 ? 'points' : TUNE.judge ? 'clean punches' : 'damage'} ${r[0]} v ${r[1]}${TUNE.genTie ? ` | ring ${F[0].genR || 0}-${F[1].genR || 0} | aggression ${F[0].aggR || 0}-${F[1].aggR || 0}` : ''}) - cards ${G.score[0]}-${G.score[1]}`, { round: 1 });
    if (G.round < TUNE.rounds) { G.rlPrev = G.rl; G.rl = [[], []]; G.roundDealt = [0, 0]; G.kdR = [0, 0]; G.ex = 0; }   /* the last round keeps its numbers on the screen under the result */
    if (G.round >= TUNE.rounds) { G.over = true; G.phase = 'over'; G.winner = G.score[0] === G.score[1] ? -1 : G.score[0] > G.score[1] ? 0 : 1; G.how = 'the judges';
      if (G.winner < 0 && TUNE.tie > 1 && G.pts[0] !== G.pts[1]) { G.winner = G.pts[0] > G.pts[1] ? 0 : 1; G.how = 'the judges (level on rounds: more points over the bout)'; }
      if (G.winner < 0 && TUNE.tie && F[0].dealt !== F[1].dealt) { G.winner = F[0].dealt > F[1].dealt ? 0 : 1; G.how = 'the judges (level on rounds: more damage done)'; }
      say(G, G.winner < 0 ? 'A draw' : `${F[G.winner].n} wins by ${G.how}`, { end: 1 }); return G; }
    G.round++; startPos(G); updateShim(G);
    for (const f of F) { if (f.feintR) f.feintR = 0; if (f.ctrR) f.ctrR = 0; if (f.breathR) f.breathR = 0; if (f.slipRun) f.slipRun = 0; if (f.genR) f.genR = 0; if (f.aggR) f.aggR = 0; f.gm = TUNE.gmax; f.broken = 0; f.covered = 0; f.clR = 0; f.st = Math.min(f.stMax, f.st + TUNE.stRound + TUNE.stRoundC * f.a.cardio); }
    if (TUNE.corner) { G.cornerDone = [null, null]; for (const kk of [0, 1]) if (!(G.askCorner && G.askCorner[kk])) doCorner(G, kk, (G.cornerOf && G.cornerOf[kk] ? G.cornerOf[kk] : cornerAuto)(G, kk)); if (G.cornerDone.includes(null)) G.phase = 'corner'; } }
  return G; }
function doCorner(G, k, pick) { const f = G.f[k], n = cornerGives(f, pick); if (!['legs', 'body', 'cut'].includes(pick)) throw new Error('corner pick ' + pick);
  if (pick === 'legs') f.st += n; else if (pick === 'body') { f.body += n; if (TUNE.cornerBreath) f.breathR = TUNE.cornerBreath; } else f.head += n;
  G.cornerDone = G.cornerDone.map((x, i) => (i === k ? pick : x)); stat(G, 'corner_' + pick); say(G, `${f.n}'s corner: ${pick === 'legs' ? `his legs, +${n} stamina` : pick === 'body' ? `his body, +${n}` : `his head, +${n}`}`, { corner: k, pick, n }); }
export { W, TILE, CELL, PX, PY, distCM, tileD, tileOf, angleOf, roomCM, roped, cornered, updateShim, mvOf, punchesAt, gasExtra, clinchUpHit };
