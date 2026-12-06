// RING2D1 test harness. Run: node tools/ring2d_test.mjs
// Prints RING2D1_TEST PASS n=<count>, or the failing line. Never modifies the rules - it only drives them.
// Sections: (0) arm-0 parity ring2d v fight4, 200 seeded centre-line bouts, byte-identical logs;
// (1) geometry: nobody leaves the ring, ropes/corners as written, distances right;
// (2) fall-off: 1.0 at the sweet spot, monotone, floored, punches past reach illegal;
// (3) time budgets: every cap (floor 2 light actions, miss bonus <= 1, carry <= 1, answers never shortened);
// (4) same seed = same bout in every arm.
import fs from 'node:fs';
import { newGame as rNew, setLead, setAnswer, react, setRT, RT, fallOff, fallOffFor, timeOf, feintT, stepTimeOf, armOf, spotFor, anglePen, budgetOf, planTime, planWhy, ringPlansOf, spotOf, RPOOL, JOHN } from '../core/ring2d_rules.mjs';
import { CELL, PIN, W, LINE_Y, EPS, PX, PY, setP, tileOf, tileD, roped, cornered, roomCM, stepFit, applyStep, startPos, updateShim, distCM, makeWalker } from '../core/ring2d_geom.mjs';
import { newGame as fNew, setLead as f4Lead, setAnswer as f4Answer, react as fReact, rngOf, TUNE, CARDS, hurtHead, hurtBody } from '../core/fight4_rules.mjs';
import { oddsBot, randomBot, BOT } from '../core/fight4_bots.mjs';
import { HOUSE, hedger } from '../core/ring2d_bots.mjs';

const ok = [];
const pass = (name) => { ok.push(name); console.log(`PASS ${name}`); };
const near = (a, b, cm = 1) => Math.abs(a - b) <= cm;
const snap = (G) => JSON.stringify({ w: G.winner, how: G.how, sc: [...G.score], dealt: [G.f[0].dealt, G.f[1].dealt], kds: [...G.kds], pts: [...G.pts], rolls: G.rolls, log: G.log.map((l) => l.t) });
const IDS = Object.keys(RPOOL);

// ---- section 0: arm-0 parity, 200 seeded centre-line bouts (the SAME bot calls, the SAME dice order) ----
function run4(setup, s, bot) { const G = setup(), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let guard = 0;
  while (!G.over && guard++ < 4000) { if (G.phase === 'lead') f4Lead(G, bot.lead(G, r[G.lead])); else if (G.phase === 'answer') f4Answer(G, bot.answer(G, r[1 - G.cur.k])); else if (G.phase === 'react') fReact(G, bot.react(G, r[G.win.who])); }
  if (!G.over) throw new Error('f4 bout did not end, seed ' + s); return G; }
function runR(setup, s, bot) { const G = setup(), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let guard = 0;
  while (!G.over && guard++ < 4000) { if (G.phase === 'lead') setLead(G, bot.lead(G, r[G.lead])); else if (G.phase === 'answer') setAnswer(G, bot.answer(G, r[1 - G.cur.k])); else if (G.phase === 'react') react(G, bot.react(G, r[G.win.who])); }
  if (!G.over) throw new Error('ring bout did not end, seed ' + s); return G; }
function parity() { if (RT.spotOn !== 0) throw new Error('RT.spotOn must default to 0 (arm 0 = today\'s behaviour)'); const plan = []; const pairAt = (i) => [IDS[i % 3], IDS[Math.floor(i / 3) % 3]];
  for (let i = 0; i < 108; i++) { const [a, b] = pairAt(i); plan.push(['odds1', a, b, 1000 + i]); }
  for (let i = 0; i < 72; i++) { const [a, b] = pairAt(i); plan.push(['random', a, b, 2000 + i]); }
  for (let i = 0; i < 20; i++) { const [a, b] = pairAt(i); plan.push(['odds2', a, b, 3000 + i]); }
  const bots = { odds1: oddsBot(1), odds2: oddsBot(2), random: randomBot };
  let bad = 0; const t0 = Date.now();
  for (const [name, a, b, s] of plan) { BOT.N = 12;
    const F = run4(() => fNew(RPOOL[a], RPOOL[b], s), s, bots[name]);   // the same three ring men through fight4 itself
    const R = runR(() => rNew(RPOOL[a], RPOOL[b], s, { line: 1, turnMode: 'slots' }), s, bots[name]);
    if (snap(F) !== snap(R)) { bad++; if (bad <= 3) console.log(`MISMATCH ${name} ${a} v ${b} seed ${s}\n  f4 : ${snap(F).slice(0, 200)}\n  ring: ${snap(R).slice(0, 200)}`); } }
  if (bad || plan.length !== 200) throw new Error(`parity: ${plan.length - bad}/${plan.length} bouts identical, seed/order identical bots (want 200/200)`);
  pass(`parity 200/200 bouts (arm 0 = fight4, ${(Date.now() - t0) / 1000 | 0}s)`); }

// ---- section 1: geometry ----
function chkPos(G, where) { for (const k of [0, 1]) { const x = PX(G, k), y = PY(G, k);
    if (!(x >= PIN - EPS && x <= W - PIN + EPS && y >= PIN - EPS && y <= W - PIN + EPS)) throw new Error(`${where}: fighter ${k} off the ring at (${x},${y})`);
    if (Math.round(x / CELL) * CELL !== x || Math.round(y / CELL) * CELL !== y) throw new Error(`${where}: fighter ${k} off the ${CELL}cm grid at (${x},${y})`);
    if (roped(G, k) !== (roomCM(G, k) < 60 - EPS)) throw new Error(`${where}: roped flag disagrees with room`);
    if (cornered(G, k) && !(roped(G, k) && stepFit(G, k, 'sideL', 1e9) < CELL && stepFit(G, k, 'sideR', 1e9) < CELL)) throw new Error(`${where}: cornered without two blocked sides`); }
  if (tileD(G) !== tileOf(distCM(G))) throw new Error(`${where}: tile distance wrong`);
  updateShim(G); const d = G.x[1] - G.x[0]; if (d !== tileD(G)) throw new Error(`${where}: fight4 tile-line shim reads ${d}, walker says ${tileD(G)}`); }
function driveChk(G, bots, r) { let guard = 0;
  while (!G.over && guard++ < 3000) { chkPos(G, 'pre-phase');
    if (G.phase === 'lead') setLead(G, bots[G.lead].lead(G, r)); else if (G.phase === 'answer') setAnswer(G, bots[1 - G.cur.k].answer(G, r)); else react(G, bots[G.win.who].react(G, r)); }
  chkPos(G, 'end'); if (!G.over) throw new Error('a bout did not end'); }
function geometry() { const G0 = rNew('chaser', 'reader', 5, { turnMode: 'time' });
  if (PY(G0, 0) !== LINE_Y || PY(G0, 1) !== LINE_Y) throw new Error(`start not on the centre line (${PY(G0, 0)}, ${PY(G0, 1)})`);
  if (!near(distCM(G0), (G0.x[1] - G0.x[0]) * 60, 1e-9)) throw new Error(`start distance ${distCM(G0)} != shim ${(G0.x[1] - G0.x[0]) * 60}`);
  if (tileD(G0) !== G0.startD) throw new Error(`start tile ${tileD(G0)} != startD ${G0.startD}`);
  // room to the ropes, exact to a mm: a fighter at x cm on the line has room x - PIN behind him
  const P = (x0, x1) => { const g = rNew('chaser', 'reader', 6, { turnMode: 'time' }); g.x[2] = x0; g.x[3] = LINE_Y; g.x[4] = x1; g.x[5] = LINE_Y; updateShim(g); return g; };
  for (const [x0, want] of [[100, 100], [50, 50], [PIN, 30]]) { const g = P(x0, 270); if (!near(roomCM(g, 0), want, 0.001)) throw new Error(`room behind x=${x0} is ${roomCM(g, 0)}, want ${want} (room is to the walls at 0 and ${W})`); if (roped(g, 0) !== (want < 60 - EPS)) throw new Error(`roped flag wrong at room ${want}`); }
  // the ropes eat a step back; a side step always fits unless cornered; the corner never blocks the exit
  const rope = P(PIN, 270); if (!roped(rope, 0)) throw new Error('a man pinned at PIN is not roped'); if (cornered(rope, 0)) throw new Error('a man on one rope is not cornered');
  if (stepFit(rope, 0, 'back', 60) !== 0) throw new Error(`a step back through the rope has fit ${stepFit(rope, 0, 'back', 60)}`);
  if (stepFit(rope, 0, 'sideL', 60) < CELL || stepFit(rope, 0, 'sideR', 60) < CELL) throw new Error('a side step along an open rope does not fit');
  const bx = PX(rope, 0), by = PY(rope, 0); applyStep(rope, 0, 'sideL', 60); const moved = Math.hypot(PX(rope, 0) - bx, PY(rope, 0) - by);
  if (!near(moved, 60, 1)) throw new Error(`a 60cm side step moved ${moved}cm`);
  const corner = P(PIN, 270); corner.x[3] = PIN; setP(corner, 0, PX(corner, 0), PY(corner, 0), Math.PI / 4); updateShim(corner);   // the south-west pocket, facing his man up the diagonal
  if (!roped(corner, 0)) throw new Error('a man in the pocket is not roped'); if (stepFit(corner, 0, 'back', 60) !== 0) throw new Error('the pocket let a step back through the ropes');
  if (cornered(corner, 0)) throw new Error('the pocket pinches both sides - but the side ways out are antiparallel, one always points into the ring');
  if (stepFit(corner, 0, 'in', 60) < CELL) throw new Error('the corner blocked the exit step');
  const r0 = applyStep(corner, 0, 'in', 60); if (r0 < CELL) throw new Error('the corner exit step did not move'); chkPos(corner, 'after corner exit');
  if (roped(corner, 0)) throw new Error('the corner exit did not come off the ropes');
  const mid = rNew('chaser', 'reader', 6, { turnMode: 'time' }); setP(mid, 0, 270, 270, 0); setP(mid, 1, 270 + 3 * 60, 270, Math.PI); updateShim(mid);   // open floor, facing east
  const mx = PX(mid, 0), my = PY(mid, 0), mv = applyStep(mid, 0, 'sideL', 60); if (!near(Math.hypot(PX(mid, 0) - mx, PY(mid, 0) - my), 60, 1)) throw new Error(`an open-floor 60cm side step moved ${Math.hypot(PX(mid, 0) - mx, PY(mid, 0) - my)}cm`); if (mv !== 60) throw new Error(`an open-floor side step returned ${mv}`);
  // live bouts: positions legal after every phase, in ring+time and ring+carry, house bots v hedger
  for (const mode of ['time', 'carry']) for (let s = 900; s < 904; s++) { const g = rNew('chaser', 'outboxer', s, { turnMode: mode });
    driveChk(g, [HOUSE[g.f[0].id], hedger], rngOf(s * 7 + 3)); }
  pass('geometry: ring, ropes, corners, distances (live bouts, 1 cm)'); }

// ---- section 2: fall-off ----
function falloff() { const ids = [...Object.keys(RT.spot), 'jab']; const seen = new Set();
  for (const id of ids) { const s = spotOf(id), key = s.join(','); if (seen.has(key)) continue; seen.add(key);
    if (fallOff(s[0], id) !== 1) throw new Error(`${id}: fall-off at the sweet spot is ${fallOff(s[0], id)}, want 1.0`);
    if (fallOff(s[0] + s[1], id) !== 1 || fallOff(s[0] - s[1], id) !== 1) throw new Error(`${id}: fall-off inside the spot is not 1.0`);
    let prev = 1; const pts = []; for (let cm = 0; cm <= W; cm += 5) pts.push([Math.abs(cm - s[0]), fallOff(cm, id)]);
    pts.sort((a, b) => a[0] - b[0]);
    for (const [d, v] of pts) { if (v > prev + 1e-12) throw new Error(`${id}: fall-off rises with distance (${v} after ${prev})`); prev = v;
      if (v < RT.fallFloor - 1e-12) throw new Error(`${id}: fall-off ${v} under the floor ${RT.fallFloor}`);
      if (Math.abs(d) / s[1] >= 2 - RT.fallFloor - 1e-9 && v !== RT.fallFloor) throw new Error(`${id}: past the floor the fall-off is ${v}, want the floor`); } }
  // past reach no fall-off matters: the engine rejects the punch - both at build time and at legality time
  const g = rNew('chaser', 'outboxer', 7, { turnMode: 'time' }); g.x[2] = PIN; g.x[4] = W - PIN; g.x[3] = g.x[5] = LINE_Y; updateShim(g);
  const far = ringPlansOf(g).filter((p) => p.combo && p.combo.length && p.mv.every((x) => !x.length));
  if (far.length) throw new Error(`bare combos were built at tile ${tileD(g)} - the reach gate missed them`);
  for (const id of ['jab', 'cross', 'hook']) for (const mv of [[], ['in']]) if (planWhy(g, { combo: [id], mv: [mv] }) === '') throw new Error(`a ${id} from tile ${tileD(g)} (even stepping in) was legal`);
  const mid = rNew('chaser', 'outboxer', 7, { turnMode: 'time' }); mid.x[2] = PIN + 2 * 60; mid.x[4] = PIN + 4 * 60; mid.x[3] = mid.x[5] = LINE_Y; updateShim(mid);   // tile 2: in reach
  if (planWhy(mid, { combo: ['jab'] }) !== '') throw new Error(`a jab at tile ${tileD(mid)} was refused: ${planWhy(mid, { combo: ['jab'] })}`);
  pass(`fall-off: 1.0 at best, monotone, floor ${RT.fallFloor}, 0 past reach (${seen.size} spot lines)`); }

// ---- section 3: time budgets ----
function budgets() { const g = rNew('chaser', 'outboxer', 8, { turnMode: 'time' });
  if (budgetOf(g, 0) !== RT.timeBudget) throw new Error(`a fresh man has budget ${budgetOf(g, 0)}, want ${RT.timeBudget}`);
  if (g.turnMode === 'slots' || budgetOf({ ...g, turnMode: 'slots' }, 0) !== 0) throw new Error('slots mode still charges time');
  g.f[0].st = TUNE.tired; if (budgetOf(g, 0) !== RT.timeBudget - RT.tiredTime) throw new Error('tired did not shrink the budget by tiredTime');
  g.f[0].head = 1; if (!hurtHead(g.f[0])) throw new Error('head 1 is not hurt'); if (budgetOf(g, 0) !== RT.timeBudget - RT.tiredTime - RT.hurtTime) throw new Error('hurt did not shrink the budget');
  g.f[0].body = 1; g.f[0].st = 0; if (budgetOf(g, 0) < RT.timeFloor) throw new Error(`a wrecked man has budget ${budgetOf(g, 0)} under the floor`);
  const base = g.f[0]; for (const st of [0, 5, 20]) for (const head of [1, 10, 40]) for (const body of [1, 10, 30]) { base.st = st; base.head = head; base.body = body; if (budgetOf(g, 0) < RT.timeFloor) throw new Error(`budget ${budgetOf(g, 0)} under the ${RT.timeFloor}-light floor at st ${st} head ${head} body ${body}`); }
  g.f[0].st = g.f[0].stMax; g.f[0].head = g.f[0].headMax; g.f[0].body = g.f[0].bodyMax;
  g.miss0 = 1; if (budgetOf(g, 0) - RT.timeBudget > RT.missBonus + 1e-12) throw new Error(`the miss bonus paid ${budgetOf(g, 0) - RT.timeBudget}`);
  if (budgetOf(g, 0) !== RT.timeBudget + Math.min(1, RT.missBonus)) throw new Error('the miss bonus is not exactly min(1, missBonus)');
  g.miss0 = 0; const c = { ...g, turnMode: 'carry' }; c.carry0 = 99; if (budgetOf(c, 0) - RT.timeBudget > RT.carryCap) throw new Error(`carry paid ${budgetOf(c, 0) - RT.timeBudget} over cap ${RT.carryCap}`);
  // the answerer's answer is never shortened: at the floor budget he still answers, and no budget gate sits on the answer phase
  let answeredAtFloor = 0; for (let s = 950; s < 956; s++) { const b = rNew('chaser', 'reader', s, { turnMode: 'time' }), bots = [HOUSE[b.f[0].id], HOUSE[b.f[1].id]]; let guard = 0;
    while (!b.over && guard++ < 3000) { if (b.phase === 'lead') setLead(b, bots[b.lead].lead(b, rngOf(s * 13 + b.rolls)));
      else if (b.phase === 'answer') { const o = 1 - b.cur.k; b.f[o].st = 0; b.f[o].head = 1;   // wreck the answerer: tired AND hurt
        if (budgetOf(b, o) >= RT.timeBudget) throw new Error('wrecking the answerer did not shorten his budget');
        setAnswer(b, bots[o].answer(b, rngOf(s * 17 + b.rolls))); answeredAtFloor++; }   // the answer runs anyway: answers are never budget-gated
      else react(b, bots[b.win.who].react(b, rngOf(s * 19 + b.rolls))); } }
  if (!answeredAtFloor) throw new Error('no answer ever ran at the floor budget');
  pass(`budgets: base ${RT.timeBudget}, tired -${RT.tiredTime}, hurt -${RT.hurtTime}, miss +1, carry +${RT.carryCap}, floor ${RT.timeFloor}, answers never shortened`); }

// ---- section 4: same seed = same bout, in every arm ----
function determinism() { for (const mode of ['slots', 'slotsA', 'time', 'timeA', 'carry', 'carryA']) {
    const opt = { turnMode: mode.replace('A', ''), angle: mode.endsWith('A') ? 1 : 0 };
    const run1 = (seed) => { const g = rNew('chaser', 'reader', seed, opt); driveChk(g, [HOUSE[g.f[0].id], HOUSE[g.f[1].id]], rngOf(seed * 7 + 3)); return snap(g); };
    const a = run1(777), b = run1(777), c = run1(778);
    if (a !== b) throw new Error(`arm ${mode}: the same seed played two different bouts`);
    if (a === c) throw new Error(`arm ${mode}: seeds 777 and 778 played identical bouts (suspicious)`);
    if (opt.angle) setRT({ turnMode: opt.turnMode }); }
  pass('determinism: same seed = same bout in all six arms'); }

// ---- section 5 (RING2D2): each of John's numbers is the one the engine uses (RED: RING2D1's guesses) ----
// ops/research/RINGNUM1_JOHN_JOHN.md is the source of every row; the conversion (toe of the lead foot to target ->
// between the men's centre points) and the mapping rule (1.0 window = Best +- half the Works range) are written out in
// docs/RING2D2_RESULT.md. RED means: an engine running R2D1's guessed spots (150/60), guessed steps (60), guessed card
// times (the weights), its 30-degree angle and its flat 5-light budget FAILS these lines.
function johnNumbers() { const tol = (v, want, t, label) => { if (Math.abs(v - want) > (t || 1e-9)) throw new Error(`${label || 'value'}: got ${v}, want ${want}`); };
  if (RT.nums !== 'john') throw new Error(`the engine's numbers are ${RT.nums}, want john (RING2D2 ships John's numbers; 'r2d1' is the named comparison arm)`);
  // the conversion and the toe rows, in John's own cm (toe of the lead foot to the target)
  tol(RT.toeConv, 37, 1e-9, 'toeConv'); tol(JOHN.arm0, 67.6, 1e-9, 'ARM0');
  const TOE = { jab: [56, 26], stiff: [70, 13], cross: [57, 26], hook: [25, 30], check: [25, 30], rhook: [25, 30], upper: [17, 30], over: [50, 28], bjab: [52, 26], bhook: [22, 30], knee: [15, 30], lowk: [50, 15], bodyk: [50, 15], headk: [50, 15], teep: [75, 20] };
  for (const id in TOE) { if (!RT.toe[id]) throw new Error(`no toe row for ${id}`); tol(RT.toe[id][0], TOE[id][0], 1e-9, `${id} best`); tol(RT.toe[id][1], TOE[id][1], 1e-9); }
  // the spots the engine computes: toe + the conversion (RED: R2D1's 150 / 60 guesses)
  const wantSpot = { jab: [93, 26], cross: [94, 26], stiff: [107, 13], hook: [62, 30], check: [62, 30], rhook: [62, 30], upper: [54, 30], bjab: [89, 26], bhook: [59, 30] };
  for (const id in wantSpot) { tol(RT.spot[id][0], wantSpot[id][0], 1e-9, `${id} spot best`); tol(RT.spot[id][1], wantSpot[id][1], 1e-9); }
  if (fallOff(150, 'jab') >= 1) throw new Error(`a jab at 150 cm is still on R2D1's guessed spot - John's best is 93`);   // RED: r2d1 gives 1.0
  if (fallOff(93, 'jab') !== 1 || fallOff(62, 'hook') !== 1 || fallOff(54, 'upper') !== 1) throw new Error('the engine is not on John\'s best distances');
  // the steps (RED: 60 / 60 / 60)
  tol(RT.stepIn, 40, 1e-9); tol(RT.stepBack, 40, 1e-9); tol(RT.stepSide, 30, 1e-9);
  const g0 = rNew('chaser', 'outboxer', 11, { turnMode: 'time' });   // 120 cm apart at the bell (tile 2)
  const w0 = makeWalker(g0, 0, 0); if (w0.step('in')) throw new Error('the ring walker refused a step in');
  w0.beat(); tol(w0.beats[0].d, 80, 1e-9);   // a 40 cm step in: 120 -> 80 (RED: R2D1's 60 cm step would stand at 60)
  const gl = rNew('chaser', 'outboxer', 11, { line: 1, turnMode: 'slots' });   // line mode stays fight4's tile world (arm-0 parity)
  const wl = makeWalker(gl, 0, 0); if (wl.step('in')) throw new Error('the line walker refused a step in');
  wl.beat(); tol(wl.beats[0].d, 60, 1e-9);   // a line step is ONE TILE, exactly fight4's
  // the card times (RED: the weights - cross 2, hook 2, feint 1, a step 1 light)
  tol(timeOf('jab'), 1, 1e-9); tol(timeOf('cross'), 1.22, 1e-9); tol(timeOf('hook'), 1.62, 1e-9); tol(timeOf('upper'), 1.5, 1e-9);
  tol(feintT(), 0.29, 1e-9); tol(stepTimeOf('in'), 0.62, 1e-9); tol(stepTimeOf('sideL'), 0.47, 1e-9);
  tol(planTime({ combo: ['cross'], mv: [[], []] }), 1.22, 1e-9);   // the engine prices the cross at John's 495/405 (RED: 2)
  tol(planTime({ combo: ['jab'], mv: [['in'], []] }), 1.62, 1e-9);   // a jab plus the 40 cm step that buys it (RED: 2)
  // the budget: RING2D1's turn size (5 lights, the floor and the caps kept) - what John's prices change is what a light buys
  tol(RT.timeBudget, 5, 1e-9); tol(budgetOf({ ...g0 }, 0), 5, 1e-9);
  tol(planTime({ combo: ['jab', 'cross'], mv: [['in'], [], []] }), 2.84, 1e-9);   // the entry in John's ms: 250 + 405 + 495 over 405 (RED: r2d1's 4)
  if (planWhy({ ...g0 }, { combo: ['jab', 'cross'], mv: [['in'], [], []] }) !== '') throw new Error(`the anchor plan does not fit John's turn: ${planWhy({ ...g0 }, { combo: ['jab', 'cross'], mv: [['in'], [], []] })}`);
  if (planWhy({ ...g0 }, { combo: ['jab', 'cross', 'hook'], mv: [['in'], [], [], []] }) !== '') throw new Error(`a step plus a three-punch flurry (4.46 lights) does not fit a John turn: ${planWhy({ ...g0 }, { combo: ['jab', 'cross', 'hook'], mv: [['in'], [], [], []] })}`);
  // the angle: John's arctan row - a 25 cm side step at 70 cm is about 20 degrees and clears a straight (RED: 30)
  tol(RT.angleOff, 20, 1e-9);
  const ga = rNew('chaser', 'reader', 12, { turnMode: 'slots', angle: 1 }); setP(ga, 0, 270, 270, 0); setP(ga, 1, 340, 270, Math.PI); updateShim(ga);
  ga.angOn = 1; const cross = CARDS.cross; setP(ga, 0, 270, 270, 15 * Math.PI / 180); updateShim(ga);
  if (anglePen(ga, 0, cross) !== 0) throw new Error('a 15 degree facing already penalised the rear hand (John: 20 degrees clears)');
  setP(ga, 0, 270, 270, 25 * Math.PI / 180); updateShim(ga);
  if (anglePen(ga, 0, cross) !== RT.angleHit) throw new Error(`a 25 degree facing did not take the rear hand off line (got ${anglePen(ga, 0, cross)})`);
  // the reach shift: +10 cm of arm a reach unit, scaling the TOE rows (RED: R2D1's spots never scaled)
  const gc = rNew('chaser', 'chaser', 13, {}), go = rNew('chaser', 'outboxer', 13, {});   // chaser arms 67.6, outboxer 77.6 (his reach:1)
  tol(armOf(gc, 0), 67.6, 1e-9); tol(armOf(go, 1), 77.6, 1e-9);
  const sc = spotFor(gc, 0, 'jab'), so = spotFor(go, 1, 'jab');
  tol((so[0] - RT.toeConv) - RT.toe.jab[0], 8, 0.5);   // John: jab best +8 per +10 cm arm
  tol((so[0] + so[1] - RT.toeConv) - (RT.toe.jab[0] + RT.toe.jab[1]), 12, 1);   // John: jab limit +12
  tol(sc[0], RT.spot.jab[0], 1e-9);   // the base-armed man stands on the plain spot
  if (so[0] === sc[0] * (armOf(go, 1) / armOf(gc, 0))) throw new Error('the reach shift scaled the conversion too - the stance and torso do not grow with the arm');
  if (fallOffFor(gc, 0, 130, 'jab') === 1 || fallOffFor(go, 1, 130, 'jab') !== 1) throw new Error(`the reach shift is not live at 130 cm (chaser ${fallOffFor(gc, 0, 130, 'jab')}, outboxer ${fallOffFor(go, 1, 130, 'jab')})`);
  if (fallOffFor(go, 1, so[0], 'jab') !== 1) throw new Error('the outboxer is not on his own scaled best');
  // the named r2d1 arm still loads, byte-true to the merged RING2D1 (the comparison arm)
  setRT({ nums: 'r2d1' });
  tol(RT.spot.jab[0], 150, 1e-9); tol(RT.spot.hook[1], 60, 1e-9); tol(RT.stepIn, 60, 1e-9); tol(RT.angleOff, 30, 1e-9);
  tol(timeOf('cross'), 2, 1e-9); tol(RT.timeBudget, 5, 1e-9); tol(feintT(), 1, 1e-9); tol(stepTimeOf('in'), 1, 1e-9);
  if (planWhy({ ...g0 }, { combo: ['jab', 'cross', 'hook'], mv: [['in'], [], [], []] }) === '') throw new Error('the same step + flurry plan is legal on R2D1\'s guessed weights (6 lights against a 5-light turn) - the John clock is not live');   // RED check: the guesses refuse what John's times allow
  if (RT.scaleReach) throw new Error('the r2d1 arm must not scale its spots by arm');
  setRT({ nums: 'john' });
  pass(`John's numbers: conv 37, spots toe+37 (jab 93, hooks 62, uppercut 54), steps 40/40/30, times 1/1.22/1.62 (feint 0.29, steps 0.62/0.47), the entry at 2.84 of the 5-light turn, angle 20, reach +10 cm arm scales the toe rows (+8 best / +12 limit), line steps stay one tile; r2d1 arm loads`); }

// ---- file-length cap on the three new core files ----
function lengths() { for (const f of ['ring2d_rules.mjs', 'ring2d_geom.mjs', 'ring2d_bots.mjs']) { const n = fs.readFileSync(new URL('../core/' + f, import.meta.url), 'utf8').split('\n').length;
    if (n > 500) throw new Error(`${f} is ${n} lines over the 500 cap`); }
  pass('file lengths: rules/geom/bots all under 500 lines'); }

const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const RT0 = JSON.parse(JSON.stringify(RT));
try { if (!arg.skipParity) parity(); else console.log('SKIP parity (skipParity=1)'); setRT(RT0); setRT({ spotOn: 1 }); geometry(); falloff(); budgets(); determinism(); johnNumbers(); setRT(RT0); lengths();   /* the ring sections play as the ring arms ship: sweet spots on; johnNumbers runs on the engine's shipped numbers */
  console.log(`RING2D1_TEST PASS n=200`); } catch (e) { console.log(`RING2D1_TEST FAIL: ${e.message}`); console.log(e.stack.split('\n').slice(1, 4).join('\n')); process.exit(1); }
