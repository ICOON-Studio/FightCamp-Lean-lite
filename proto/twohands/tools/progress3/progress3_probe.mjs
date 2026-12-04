// PROGRESS3 probe (S599): the Sharp step resized, one lever at a time, on the card fight's own rules (no rule file edited:
// each man's dealt list / card stats set after newGame, as PROGRESS2). Levers: hit10 (+10 hit), dmg1 (+1 damage), crit5 (+5 crit);
// Cheaper = -1 stamina (cost) as today.
//   node proto/twohands/tools/progress3/progress3_probe.mjs probe=trial [N=20]
//   node proto/twohands/tools/progress3/progress3_probe.mjs probe=one x=<spec> y=<spec> seed=<s> [n=120] [N=20]
// specs: usable (the 10-card man), sharp_<lever>_<card>, cheap_<card>, pickOver / pickRhook (the 9 cards without the other one).
// Population: the house men silk (out), iron (press), ghost (counter) - every ordered pair, the mirror included, corners swapped
// every bout. Both corners: the house odds bot, level 1.
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, setCorner, cornerAuto, POOL, CARDS, TUNE, BASICS, rngOf } from '../../core/fight4_rules.mjs';
import { oddsBot, BOT } from '../../core/fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
if (arg.N) BOT.N = +arg.N;
const N = +(arg.n || 120), IDS = ['silk', 'iron', 'ghost'], bot = oddsBot(1), t0 = Date.now();
const PAIRS = IDS.flatMap((a) => IDS.map((b) => [a, b]));
export const FULL10 = [...BASICS, 'stiff', 'check', 'over', 'upper', 'bhook', 'rhook'];
export const LEVER = { hit10: (c) => ({ hit: c.hit + 10 }), dmg1: (c) => ({ dmg: c.dmg + 1 }), crit5: (c) => ({ crit: c.crit + 5 }), hit5: (c) => ({ hit: c.hit + 5 }) };
function card(id, tag, ch) { const nid = id + '_' + tag; CARDS[nid] = { ...CARDS[id], ...ch }; return nid; }
const swap = (list, id, nid) => list.map((x) => (x === id ? nid : x));
export function specOf(name) {
  if (name === 'usable') return { list: FULL10 };
  if (name === 'pickOver') return { list: FULL10.filter((x) => x !== 'rhook') };
  if (name === 'pickRhook') return { list: FULL10.filter((x) => x !== 'over') };
  let m = /^sharp_(\w+?)_(\w+)$/.exec(name); if (m) return { list: swap(FULL10, m[2], card(m[2], m[1], LEVER[m[1]](CARDS[m[2]]))) };
  m = /^cheap_(\w+)$/.exec(name); if (m) return { list: swap(FULL10, m[1], card(m[1], 'cheap', { cost: CARDS[m[1]].cost - 1 })) };
  throw new Error('unknown spec ' + name); }
function bout(ida, idb, sa, sb, seed, rounds) {
  const pa = { ...POOL[ida], id: 'A' }, pb = { ...POOL[idb], id: 'B' };
  const save = TUNE.rounds; TUNE.rounds = rounds; const G = newGame(pa, pb, seed); TUNE.rounds = save;
  if (sa.list) G.f[0].list = [...sa.list]; if (sb.list) G.f[1].list = [...sb.list];
  const r = [rngOf(seed * 7 + 3), rngOf(seed * 11 + 5)], thrown = [{}, {}]; let guard = 0;
  TUNE.rounds = rounds;
  try { while (!G.over && guard++ < 8000) {
    if (G.phase === 'lead') { const k = G.lead, p = bot.lead(G, r[k]); for (const id of p.combo) thrown[k][id] = (thrown[k][id] || 0) + 1; setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bot.answer(G, r[o])); }
    else if (G.phase === 'react') { const w = G.win.who; react(G, bot.react(G, r[w])); }
    else if (G.phase === 'corner') { for (const k of [0, 1]) if (G.cornerDone[k] === null) setCorner(G, k, cornerAuto(G, k)); }
    else throw new Error('stuck in ' + G.phase); } } finally { TUNE.rounds = save; }
  if (!G.over) throw new Error('bout did not end');
  return { G, thrown }; }
function run(xn, yn, s, n, rounds) { const x = specOf(xn), y = specOf(yn); let w = 0, early = 0; const thr = {};
  for (let j = 0; j < n; j++) { const [a, b] = PAIRS[j % PAIRS.length], flip = j % 2, seed = s * 100000 + j * 7 + 1;
    const { G, thrown } = flip ? bout(b, a, y, x, seed, rounds) : bout(a, b, x, y, seed, rounds), kx = flip ? 1 : 0;
    w += G.winner === kx ? 1 : G.winner < 0 ? 0.5 : 0; if (!String(G.how).startsWith('the judges')) early++;
    for (const [id, c] of Object.entries(thrown[kx])) thr[id] = (thr[id] || 0) + c; }
  return { x: xn, y: yn, seed: s, rounds, n, w, early, thrown: thr, sec: Math.round((Date.now() - t0) / 1000), N: BOT.N }; }
const P = arg.probe || 'trial';
if (P === 'one') console.log('ONE ' + JSON.stringify(run(arg.x, arg.y, +arg.seed, N, +(arg.rounds || 3))));
if (P === 'trial') { // the one-rep trial: one bout of each pairing kind, printed
  for (const [x, y] of [['sharp_hit10_over', 'usable'], ['sharp_dmg1_cross', 'usable'], ['cheap_over', 'sharp_crit5_over'], ['pickOver', 'pickRhook']]) {
    const t = Date.now(), r = run(x, y, 9, 2, 3); console.log(`TRIAL ${x} v ${y}: x scored ${r.w} of 2, early ${r.early}, x threw ${JSON.stringify(r.thrown)} (${((Date.now() - t) / 1000).toFixed(1)} s)`); }
  console.log(`PROGRESS3 trial ok, N=${BOT.N} (${((Date.now() - t0) / 1000).toFixed(1)} s)`); }
