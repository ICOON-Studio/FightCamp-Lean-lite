// RING2D PROBE (RING2D1) - the arms, the metrics, the bars. Node only.
//   node proto/twohands/tools/ring2d_probe.mjs arm=f4 n=36 seed=1      writes docs/ring2d1/<arm>.json
//   node proto/twohands/tools/ring2d_probe.mjs arm=time n=36 seed=1    (arms: f4, slots, slotsA, time, timeA, carry, carryA)
//   node proto/twohands/tools/ring2d_probe.mjs agg                     merges every arm into docs/ring2d1/probe.json + prints the table
// Arms: f4 (fight4 today: its own engine, its own odds bot), slots / time / carry x angle 0 / 1 (the ring2d engine, the
// ring2d house bots). Every arm: the six ordered pairs of DIFFERENT men, corners swapped every bout, no mirrors.
// Per arm: style win shares, early-ending %, punches thrown/landed a round, distance-band shares, step-turn share,
// ropes share, mean cards/turn, thinking premium (house bot v hedger, both seats), the fixed-plan grid.
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import fs from 'node:fs';
import { rngOf, onRopes as f4Ropes } from '../core/fight4_rules.mjs';
import { newGame as rNew, setLead, setAnswer, react, setRT, RPOOL } from '../core/ring2d_rules.mjs';
import { newGame as fNew, setLead as fLead, setAnswer as fAnswer, react as fReact } from '../core/fight4_rules.mjs';
import { oddsBot, randomBot } from '../core/fight4_bots.mjs';
import { HOUSE, hedger, fixedBot } from '../core/ring2d_bots.mjs';

const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const RHOME = { chaser: 'chaser', outboxer: 'outboxer', reader: 'reader' };   /* the ring styles are the fighters */
const PAIRS = []; for (const a of Object.keys(RPOOL)) for (const b of Object.keys(RPOOL)) PAIRS.push([a, b]);   /* the three styles each way: mirrors included (scope decision), corners swapped, same three men in every arm */
const STYLE_KEYS = ['press', 'out', 'counter'];   /* the W table keys on the fighters' style names */

function drive(G, bots, r) { let guard = 0;   /* bots are indexed by FIGHTER: bots[0] = fighter 0's bot */
  while (!G.over && guard++ < 3000) {
    if (G.phase === 'lead') setLead(G, bots[G.lead].lead(G, r));
    else if (G.phase === 'answer') setAnswer(G, bots[1 - G.cur.k].answer(G, r));
    else if (G.phase === 'react') react(G, bots[G.win.who].react(G, r));
    else throw new Error('stuck in phase ' + G.phase); }
  if (!G.over) throw new Error('a bout did not end');
  return G; }
function drive4(G, r) { let guard = 0; const ob = oddsBot(1);
  while (!G.over && guard++ < 3000) {
    if (G.phase === 'lead') fLead(G, ob.lead(G, r));
    else if (G.phase === 'answer') fAnswer(G, ob.answer(G, r));
    else if (G.phase === 'react') fReact(G, ob.react(G, r));
    else throw new Error('stuck in phase ' + G.phase); }
  if (!G.over) throw new Error('a bout did not end');
  return G; }

function metricsOf(G) { const st = G.stats || {};
  return { how: G.how, winner: G.winner, score: [...G.score], styles: [G.f[0].style, G.f[1].style],
    dealt: [G.f[0].dealt, G.f[1].dealt], thrown: [G.f[0].thrownN, G.f[1].thrownN], landed: [G.f[0].landedN, G.f[1].landedN],
    band: [1, 2, 3, 4].map((b) => st['band' + b] || 0), stepTurn: st.leadStep || 0, turnUsed: st.leadTurn || 0, ropesEx: st.ropesEx || 0,
    cards: st.cardCount || 0, exch: st.exch || 0, rounds: G.round, kds: [...G.kds] }; }

function runArm(name, n, seed, opt) {
  const W = {}, agg = { early: 0, bouts: 0, stepTurn: 0, ropesEx: 0, cards: 0, exch: 0, turnUsed: 0, thrown: [0, 0], landed: [0, 0], rounds: 0, kds: [0, 0] };
  const bands = [0, 0, 0, 0]; let i = 0; const t0 = Date.now();
  for (const [a, b] of PAIRS) for (const corner of [0, 1]) for (let j = 0; j < n; j++) {
    const s = seed * 100000 + i++, A = corner ? b : a, B = corner ? a : b, kA = corner ? 1 : 0;
    let M;
    if (name === 'f4') { const G = fNew(RPOOL[A], RPOOL[B], s), r = rngOf(s * 7 + 3), ob = oddsBot(1);   /* the same three ring men through fight4's own engine */
      let ropes = 0; const band = [0, 0, 0, 0];
      let guard = 0; while (!G.over && guard++ < 3000) {
        if (G.phase === 'lead') { if (f4Ropes(G, 0) || f4Ropes(G, 1)) ropes++; const d = G.x[1] - G.x[0]; if (d >= 1 && d <= 4) band[d - 1]++;
          fLead(G, ob.lead(G, r)); }
        else if (G.phase === 'answer') fAnswer(G, ob.answer(G, r));
        else fReact(G, ob.react(G, r)); }
      const st = G.stats;
      M = { how: G.how, winner: G.winner, styles: [G.f[0].style, G.f[1].style], dealt: [G.f[0].dealt, G.f[1].dealt], thrown: [G.f[0].thrownN, G.f[1].thrownN], landed: [G.f[0].landedN, G.f[1].landedN], rounds: G.round, kds: [...G.kds],
        band, stepTurn: (st.mv_pre || 0) + (st.mv_mid || 0), ropesEx: ropes, cards: (st.mv_pre || 0) + (st.mv_mid || 0) + (st.thrownL || 0) + (st.guardL || 0), exch: st.exch || 0, turnUsed: 0 }; }
    else { const G = rNew(A, B, s, opt), r = rngOf(s * 7 + 3);
      drive(G, [HOUSE[G.f[0].id], HOUSE[G.f[1].id]], r); M = metricsOf(G); }
    agg.bouts++; if (!M.how.startsWith('the judges')) agg.early++;
    const w = M.winner < 0 ? 0.5 : M.winner === kA ? 1 : 0, stA = kA === 0 ? M.styles[0] : M.styles[1];
    (W[stA] ||= [0, 0]); W[stA][0] += w; W[stA][1]++;
    M.band.forEach((x, bi) => (bands[bi] += x)); agg.stepTurn += M.stepTurn; agg.ropesEx += M.ropesEx; agg.cards += M.cards; agg.exch += M.exch; agg.turnUsed += M.turnUsed || 0;
    agg.thrown[0] += M.thrown[kA]; agg.thrown[1] += M.thrown[1 - kA]; agg.landed[0] += M.landed[kA]; agg.landed[1] += M.landed[1 - kA];
    agg.rounds += M.rounds; agg.kds[0] += M.kds[kA]; agg.kds[1] += M.kds[1 - kA]; }
  const pc = (x, y) => Math.round((1000 * x) / Math.max(1, y)) / 10;
  return { arm: name, opt, bouts: agg.bouts, seed, secs: Math.round((Date.now() - t0) / 1000),
    styles: Object.fromEntries(Object.entries(W).map(([k, v]) => [k, pc(v[0], v[1])])),
    early: pc(agg.early, agg.bouts), bands: bands.map((x) => pc(x, agg.exch)), stepTurn: pc(agg.stepTurn, agg.exch), ropes: pc(agg.ropesEx, agg.exch),
    cards: Math.round((10 * agg.cards) / Math.max(1, agg.exch)) / 10, turnUsed: pc(agg.turnUsed, agg.exch),
    thrownAR: agg.thrown.map((x) => Math.round((10 * x) / agg.rounds) / 10), landedAR: agg.landed.map((x) => Math.round((10 * x) / agg.rounds) / 10),
    kdsAR: agg.kds.map((x) => Math.round((10 * x) / agg.rounds) / 10) }; }

// the thinking premium: the house bot (the planner) v the hedger, both seats, same population
function runPremium(name, n, seed, opt) { let wA = 0, tot = 0, i = 0; const ob = oddsBot(1);
  for (const [a, b] of PAIRS) for (const corner of [0, 1]) for (let j = 0; j < n; j++) {
    const s = seed * 100000 + 500000 + i++, A = corner ? b : a, B = corner ? a : b, kA = corner ? 1 : 0;
    let w;
    if (name === 'f4') { const G = fNew(RPOOL[A], RPOOL[B], s), r = rngOf(s * 7 + 3);
      const bots = kA === 0 ? [ob, randomBot] : [randomBot, ob]; let guard = 0;
      while (!G.over && guard++ < 3000) { if (G.phase === 'lead') fLead(G, bots[G.lead].lead(G, r)); else if (G.phase === 'answer') fAnswer(G, bots[1 - G.cur.k].answer(G, r)); else fReact(G, bots[G.win.who].react(G, r)); }
      w = G.winner < 0 ? 0.5 : G.winner === kA ? 1 : 0; }
    else { const G = rNew(A, B, s, opt), r = rngOf(s * 7 + 3);
      const hb = HOUSE[G.f[kA].id], bots = kA === 0 ? [hb, hedger] : [hedger, hb];
      drive(G, bots, r); w = G.winner < 0 ? 0.5 : G.winner === kA ? 1 : 0; }
    wA += w; tot++; }
  return Math.round((1000 * wA) / Math.max(1, tot)) / 10; }

// the fixed-plan grid: one combination, one answer, one standing distance, held all bout, v the house bots (a ring2d bar)
const GRID = [
  { step: 'in', combo: ['jab', 'cross'], answer: { t: 'block', zone: 'head' } },
  { step: 'in', combo: ['jab'], answer: { t: 'none' } },
  { step: 'none', combo: ['jab'], answer: { t: 'block', zone: 'head' } },
  { step: 'none', combo: ['jab', 'cross'], answer: { t: 'slip' } },
  { step: 'in', combo: ['bjab', 'cross'], answer: { t: 'block', zone: 'body' } },
  { step: 'none', combo: ['cross'], answer: { t: 'trade', id: 'cross' } },
  { step: 'in', combo: ['hook', 'cross'], answer: { t: 'roll' } },
  { step: 'none', combo: ['jab'], answer: { t: 'back' } },
];
const wantTxt = (cfg) => (cfg.answer.t === 'block' ? `block ${cfg.answer.zone}` : cfg.answer.t === 'trade' ? `trade ${cfg.answer.id}` : cfg.answer.t);
function runGrid(n, seed, opt) { const rows = []; let ci = 0;
  for (const cfg of GRID) { let w = 0, tot = 0;
    for (const [a, b] of PAIRS) for (const corner of [0, 1]) for (let j = 0; j < n; j++) {
      const s = seed * 100000 + 900000 + ci * 10000 + j * 2 + corner, A = corner ? b : a, B = corner ? a : b, kA = corner ? 1 : 0;
      const G = rNew(A, B, s, opt), r = rngOf(s * 7 + 3), fb = fixedBot(cfg), hb = HOUSE[G.f[1 - kA].id];
      drive(G, kA === 0 ? [fb, hb] : [hb, fb], r); w += G.winner < 0 ? 0.5 : G.winner === kA ? 1 : 0; tot++; }
    rows.push({ cfg: `${cfg.step} ${cfg.combo.join('+')} / ${wantTxt(cfg)}`, share: Math.round((1000 * w) / Math.max(1, tot)) / 10 }); ci++; }
  return rows; }

if (arg.agg) { const dir = 'docs/ring2d1', arms = fs.readdirSync(dir).filter((f) => f.endsWith('.json') && f !== 'probe.json').map((f) => JSON.parse(fs.readFileSync(`${dir}/${f}`)));
  arms.sort((a, b) => (a.arm > b.arm ? 1 : -1));
  const f4 = arms.find((x) => x.arm === 'f4'), pc = (x) => `${x}%`;
  console.log(`RING2D1 PROBE - ${arms.reduce((t, a) => t + a.bouts, 0)} bouts (${arms.map((a) => `${a.arm} ${a.bouts}`).join(', ')})`);
  console.log('arm           styles press/out/counter   early   bands 1/2/3/4           step   ropes  cards  thr/land a round  premium  grid max');
  for (const a of arms) { const gmax = a.grid ? Math.max(...a.grid.map((g) => g.share)) : null;
    console.log(`${a.arm.padEnd(13)} ${STYLE_KEYS.map((k) => pc(a.styles[k] ?? 0)).join('/').padEnd(22)} ${pc(a.early).padEnd(7)} ${a.bands.map((x) => pc(x)).join('/').padEnd(22)} ${pc(a.stepTurn).padEnd(6)} ${pc(a.ropes).padEnd(6)} ${String(a.cards).padEnd(6)} ${a.thrownAR.map((x) => Math.round(x)).join('/')}/${a.landedAR.map((x) => Math.round(x)).join('/')}      ${a.premium != null ? pc(a.premium) : '-'.padEnd(7)} ${gmax != null ? pc(gmax) : '-'}`); }
  const bars = arms.filter((a) => a.arm !== 'f4').map((a) => { const gmax = a.grid ? Math.max(...a.grid.map((g) => g.share)) : 0;
    return `${a.arm}: grid ${pc(gmax)} (bar 60) | early ${pc(a.early)} v f4 ${pc(f4.early)} (bar +-5) | styles ${STYLE_KEYS.map((k) => pc(a.styles[k] ?? 0)).join('/')} (bar 45-55) | premium ${pc(a.premium)} v f4 ${pc(f4.premium)} | max band ${pc(Math.max(...a.bands))} (bar 70)`; });
  console.log('\nBARS\n' + bars.join('\n'));
  fs.writeFileSync(`${dir}/probe.json`, JSON.stringify({ arms, bars }, null, 1));
  console.log(`\nwrote ${dir}/probe.json`); process.exit(0); }

const arm = arg.arm || 'slots', n = +(arg.n || 36), seed = +(arg.seed || 1);
const rot = { slots: { turnMode: 'slots', angle: 0 }, slotsA: { turnMode: 'slots', angle: 1 }, time: { turnMode: 'time', angle: 0 }, timeA: { turnMode: 'time', angle: 1 }, carry: { turnMode: 'carry', angle: 0 }, carryA: { turnMode: 'carry', angle: 1 } };
if (arm !== 'f4' && !rot[arm]) throw new Error('no arm ' + arm);
const opt = rot[arm] || {}; if (opt.turnMode) setRT({ turnMode: opt.turnMode });
if (arm !== 'f4') setRT({ spotOn: 1 });   /* the ring arms play with the sweet spots on (RT.spotOn defaults 0 = today's behaviour) */
if (arg.premOnly) { const dir = 'docs/ring2d1', p = `${dir}/${arm}.json`, res = JSON.parse(fs.readFileSync(p));   /* fill the thinking premium into a previously run arm JSON without redoing the bouts */
  res.premium = runPremium(arm, 16, seed, opt); fs.writeFileSync(p, JSON.stringify(res, null, 1));
  console.log(`RING2D1 PREM ${arm} ${res.premium}% (planner v hedger, both seats, 108 bouts) -> ${p}`); process.exit(0); }
const res = runArm(arm, n, seed, opt);
if (!arg.skipPrem) res.premium = runPremium(arm, Math.max(6, Math.round(n / 3)), seed, opt);
if (arm !== 'f4') res.grid = runGrid(Math.max(4, Math.round(n / 8)), seed, opt);
const dir = 'docs/ring2d1'; fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(`${dir}/${arm}.json`, JSON.stringify(res, null, 1));
console.log(`RING2D1 ARM ${arm} n=${n} bouts=${res.bouts} (${res.secs}s): styles ${Object.entries(res.styles).map(([k, v]) => `${k} ${v}%`).join(', ')}; early ${res.early}%; bands ${res.bands.join('/')}; step ${res.stepTurn}% ropes ${res.ropes}% cards ${res.cards}; premium ${res.premium ?? '-'}%`);
if (res.grid) console.log('grid: ' + res.grid.map((g) => `${g.cfg} ${g.share}%`).join(' | '));
