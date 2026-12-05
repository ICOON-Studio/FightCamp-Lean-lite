// PROGRESS4 probe (S599): an upgrade you can feel - the stamina step and the family pick, on the card fight's own rules (no rule
// file edited: each man's dealt list / card copies set after newGame, as PROGRESS2 / 3; Engine's breath added by this driver at the round break).
//   node proto/twohands/tools/progress4/progress4_probe.mjs probe=trial [N=20]
//   node proto/twohands/tools/progress4/progress4_probe.mjs probe=one x=<spec> y=<spec> seed=<s> [n=120] [N=20]
// specs: usable (the 10-card man), cheap<k>_<card> (that card -k stamina, floor 1), pickOver / pickRhook (the 9 cards without the other),
//   sharp<h> (every straight he holds +h hit: Jab, Body Jab, Stiff Jab, Cross; Body Cross is not in the 10), heavy<d> (every hook and
//   uppercut +d damage: Left Hook, Check Hook, Overhand, Uppercut, Left Body Hook, Right Hook), engine<b> (+b stamina at each round break).
// Population: the house men silk (out), iron (press), ghost (counter) - every ordered pair, the mirror included, corners swapped every
// bout; the two corners differ only in the one lever named by x / y (the same man in a mirror otherwise). Both: the house odds bot, level 1.
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, setCorner, cornerAuto, POOL, CARDS, TUNE, BASICS, rngOf } from '../../core/fight4_rules.mjs';
import { oddsBot, BOT } from '../../core/fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
if (arg.N) BOT.N = +arg.N;
const N = +(arg.n || 120), IDS = ['silk', 'iron', 'ghost'], bot = oddsBot(1), t0 = Date.now();
const PAIRS = IDS.flatMap((a) => IDS.map((b) => [a, b]));
export const FULL10 = [...BASICS, 'stiff', 'check', 'over', 'upper', 'bhook', 'rhook'];
const isStraight = (id) => CARDS[id].line === 'straight', isHookUp = (id) => CARDS[id].line === 'hook' || CARDS[id].line === 'up';
function card(id, tag, ch) { const nid = id + '_' + tag; CARDS[nid] = { ...CARDS[id], ...ch }; return nid; }
const fam = (tag, test, ch) => ({ list: FULL10.map((id) => (test(id) ? card(id, tag, ch(CARDS[id])) : id)) });
export function specOf(name) {
  if (name === 'usable') return { list: FULL10 };
  if (name === 'pickOver') return { list: FULL10.filter((x) => x !== 'rhook') };
  if (name === 'pickRhook') return { list: FULL10.filter((x) => x !== 'over') };
  let m = /^cheap(\d)_(\w+)$/.exec(name); if (m) { const k = +m[1], id = m[2]; return { list: FULL10.map((x) => (x === id ? card(id, name, { cost: Math.max(1, CARDS[id].cost - k) }) : x)) }; }
  m = /^sharp(\d+)$/.exec(name); if (m) return fam(name, isStraight, (c) => ({ hit: c.hit + +m[1] }));
  m = /^heavy(\d+)$/.exec(name); if (m) return fam(name, isHookUp, (c) => ({ dmg: c.dmg + +m[1] }));
  m = /^engine(\d+)$/.exec(name); if (m) return { list: FULL10, engine: +m[1] };
  throw new Error('unknown spec ' + name); }
function bout(ida, idb, sa, sb, seed, rounds) {
  const pa = { ...POOL[ida], id: 'A' }, pb = { ...POOL[idb], id: 'B' }, sp = [sa, sb];
  const save = TUNE.rounds; TUNE.rounds = rounds; const G = newGame(pa, pb, seed); TUNE.rounds = save;
  G.f[0].list = [...sa.list]; G.f[1].list = [...sb.list];
  const r = [rngOf(seed * 7 + 3), rngOf(seed * 11 + 5)], thrown = [{}, {}]; let guard = 0, rd = G.round, eng = [0, 0];
  TUNE.rounds = rounds;
  try { while (!G.over && guard++ < 8000) {
    if (G.phase === 'lead') { const k = G.lead, p = bot.lead(G, r[k]); for (const id of p.combo) thrown[k][id] = (thrown[k][id] || 0) + 1; setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bot.answer(G, r[o])); }
    else if (G.phase === 'react') { const w = G.win.who; react(G, bot.react(G, r[w])); }
    else if (G.phase === 'corner') { for (const k of [0, 1]) if (G.cornerDone[k] === null) setCorner(G, k, cornerAuto(G, k)); }
    else throw new Error('stuck in ' + G.phase);
    if (G.round !== rd) { rd = G.round; if (!G.over) for (const k of [0, 1]) if (sp[k].engine) { const f = G.f[k], was = f.st; f.st = Math.min(f.stMax, f.st + sp[k].engine); eng[k] += f.st - was; } }   /* Engine: +b stamina back at each round break */
  } } finally { TUNE.rounds = save; }
  if (!G.over) throw new Error('bout did not end');
  return { G, thrown, eng }; }
function run(xn, yn, s, n, rounds) { const x = specOf(xn), y = specOf(yn); let w = 0, early = 0, rds = 0, engX = 0; const thr = {}, byStyle = {};
  for (let j = 0; j < n; j++) { const [a, b] = PAIRS[j % PAIRS.length], flip = j % 2, seed = s * 100000 + j * 7 + 1;
    const { G, thrown, eng } = flip ? bout(b, a, y, x, seed, rounds) : bout(a, b, x, y, seed, rounds), kx = flip ? 1 : 0;
    const pts = G.winner === kx ? 1 : G.winner < 0 ? 0.5 : 0; w += pts; const st = (byStyle[a] ||= { w: 0, n: 0 }); st.w += pts; st.n++;   /* x is man a in every bout (corners swapped) */
    if (!String(G.how).startsWith('the judges')) early++; rds += G.round; engX += eng[kx];
    for (const [id, c] of Object.entries(thrown[kx])) { const base = id.split('_')[0]; thr[base] = (thr[base] || 0) + c; } }
  return { x: xn, y: yn, seed: s, rounds, n, w, early, rds, engX, byStyle, thrown: thr, sec: Math.round((Date.now() - t0) / 1000), N: BOT.N }; }
const P = arg.probe || 'trial';
if (P === 'one') console.log('ONE ' + JSON.stringify(run(arg.x, arg.y, +arg.seed, N, +(arg.rounds || 3))));
if (P === 'trial') { // the one-rep trial: one bout of each row kind, printed
  for (const [x, y] of [['cheap1_over', 'usable'], ['sharp5', 'usable'], ['heavy1', 'usable'], ['engine1', 'usable'], ['sharp5', 'heavy1'], ['pickOver', 'pickRhook']]) {
    const t = Date.now(), r = run(x, y, 9, 2, 3); console.log(`TRIAL ${x} v ${y}: x scored ${r.w} of 2, early ${r.early}, rounds ${r.rds}, engine gave ${r.engX}, x threw ${JSON.stringify(r.thrown)} (${((Date.now() - t) / 1000).toFixed(1)} s)`); }
  console.log(`PROGRESS4 trial ok, N=${BOT.N} (${((Date.now() - t0) / 1000).toFixed(1)} s)`); }
