// PROGRESS5 probe (S601): a third family that shows, Heavy hands capped, an honest read by style - on the card fight's own rules (no rule
// file edited: each man's dealt list / card copies set after newGame, as PROGRESS2 / 3 / 4; Engine's breath and the jab's pay added by this driver).
//   node proto/twohands/tools/progress5/progress5_probe.mjs probe=trial [N=20]
//   node proto/twohands/tools/progress5/progress5_probe.mjs probe=one x=<spec> y=<spec> seed=<s> [n=120] [N=20] [nomirror=1]
// specs: usable (the 10-card man), pickOver / pickRhook (the 9 cards without the other), engine<b> (+b stamina at each round break),
//   sting<d> (every straight he holds +d damage: Jab, Body Jab, Stiff Jab, Cross), jabpay / jabpayR (a straight of his that LANDS clean
//   gives 1 stamina back when the exchange resolves, at most once an exchange / once a round, capped at his tank),
//   heavy2c<d> (+d damage on the 2-stamina hooks: Left Hook, Check Hook, Left Body Hook, Right Hook), heavyh<d> (the same + the Overhand).
// Population: the house men silk (out), iron (press), ghost (counter) - every ordered pair, corners swapped every bout; the two corners
// differ only in the one lever named by x / y. nomirror=1 (the baseline row): only pairs of DIFFERENT men. Both: the house odds bot, level 1.
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, setCorner, cornerAuto, POOL, CARDS, TUNE, BASICS, rngOf } from '../../core/fight4_rules.mjs';
import { oddsBot, BOT } from '../../core/fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
if (arg.N) BOT.N = +arg.N;
const N = +(arg.n || 120), IDS = ['silk', 'iron', 'ghost'], bot = oddsBot(1), t0 = Date.now(), NOMIRROR = arg.nomirror === '1';
const PAIRS = IDS.flatMap((a) => IDS.map((b) => [a, b])).filter(([a, b]) => !NOMIRROR || a !== b);
export const FULL10 = [...BASICS, 'stiff', 'check', 'over', 'upper', 'bhook', 'rhook'];
const base = (id) => String(id).replace('!', '').split('_')[0];
const isStraight = (id) => CARDS[base(id)].line === 'straight', isHook2 = (id) => CARDS[id].line === 'hook' && CARDS[id].cost === 2, isHookLine = (id) => CARDS[id].line === 'hook';
function card(id, tag, ch) { const nid = id + '_' + tag; CARDS[nid] = { ...CARDS[id], ...ch }; return nid; }
const fam = (tag, test, ch) => ({ list: FULL10.map((id) => (test(id) ? card(id, tag, ch(CARDS[id])) : id)) });
export function specOf(name) {
  if (name === 'usable') return { list: FULL10 };
  if (name === 'pickOver') return { list: FULL10.filter((x) => x !== 'rhook') };
  if (name === 'pickRhook') return { list: FULL10.filter((x) => x !== 'over') };
  if (name === 'jabpay') return { list: FULL10, pay: 'ex' };
  if (name === 'jabpayR') return { list: FULL10, pay: 'round' };
  let m = /^sting(\d+)$/.exec(name); if (m) return fam(name, isStraight, (c) => ({ dmg: c.dmg + +m[1] }));
  m = /^heavy2c(\d+)$/.exec(name); if (m) return fam(name, isHook2, (c) => ({ dmg: c.dmg + +m[1] }));
  m = /^heavyh(\d+)$/.exec(name); if (m) return fam(name, isHookLine, (c) => ({ dmg: c.dmg + +m[1] }));
  m = /^engine(\d+)$/.exec(name); if (m) return { list: FULL10, engine: +m[1] };
  throw new Error('unknown spec ' + name); }
function bout(ida, idb, sa, sb, seed, rounds) {
  const pa = { ...POOL[ida], id: 'A' }, pb = { ...POOL[idb], id: 'B' }, sp = [sa, sb];
  const save = TUNE.rounds; TUNE.rounds = rounds; const G = newGame(pa, pb, seed); TUNE.rounds = save;
  G.f[0].list = [...sa.list]; G.f[1].list = [...sb.list];
  const r = [rngOf(seed * 7 + 3), rngOf(seed * 11 + 5)], thrown = [{}, {}]; let guard = 0, rd = G.round, eng = [0, 0], pay = [0, 0];
  const PAY = sp[0].pay || sp[1].pay; let rl = G.rl, seen = [0, 0], hit = [0, 0], paidRd = [-1, -1];   /* the jab's pay: read G.rl (what each man landed this round) */
  const key = () => G.round * 1000 + G.ex;
  TUNE.rounds = rounds;
  try { while (!G.over && guard++ < 8000) {
    const kb = key(), rdb = G.round;
    if (G.phase === 'lead') { const k = G.lead, p = bot.lead(G, r[k]); for (const id of p.combo) thrown[k][id] = (thrown[k][id] || 0) + 1; setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bot.answer(G, r[o])); }
    else if (G.phase === 'react') { const w = G.win.who; react(G, bot.react(G, r[w])); }
    else if (G.phase === 'corner') { for (const k of [0, 1]) if (G.cornerDone[k] === null) setCorner(G, k, cornerAuto(G, k)); }
    else throw new Error('stuck in ' + G.phase);
    if (PAY) { /* what landed in this step belongs to exchange kb; when the key moves on, exchange kb has resolved: pay it */
      const fresh = [[], []]; if (G.rl !== rl) { if (G.rlPrev === rl) for (const k of [0, 1]) fresh[k].push(...rl[k].slice(seen[k])); rl = G.rl; seen = [0, 0]; }
      for (const k of [0, 1]) { fresh[k].push(...rl[k].slice(seen[k])); seen[k] = rl[k].length; if (fresh[k].some(isStraight)) hit[k] = 1; }
      if (key() !== kb || G.over) for (const k of [0, 1]) { if (hit[k] && sp[k].pay && !G.over && !(sp[k].pay === 'round' && paidRd[k] === rdb)) { const f = G.f[k], was = f.st; f.st = Math.min(f.stMax, f.st + 1); pay[k] += f.st - was; paidRd[k] = rdb; } hit[k] = 0; } }
    if (G.round !== rd) { rd = G.round; if (!G.over) for (const k of [0, 1]) if (sp[k].engine) { const f = G.f[k], was = f.st; f.st = Math.min(f.stMax, f.st + sp[k].engine); eng[k] += f.st - was; } }   /* Engine: +b stamina back at each round break */
  } } finally { TUNE.rounds = save; }
  if (!G.over) throw new Error('bout did not end');
  return { G, thrown, eng, pay }; }
function run(xn, yn, s, n, rounds) { const x = specOf(xn), y = specOf(yn), same = xn === yn; let w = 0, early = 0, rds = 0, engX = 0, payX = 0, cards = 0; const thr = {}, byStyle = {}, byPair = {}, byMan = {}, earlyPair = {};
  for (let j = 0; j < n; j++) { const [a, b] = PAIRS[j % PAIRS.length], flip = j % 2, seed = s * 100000 + j * 7 + 1;
    const { G, thrown, eng, pay } = flip ? bout(b, a, y, x, seed, rounds) : bout(a, b, x, y, seed, rounds), kx = flip ? 1 : 0;
    const pts = G.winner === kx ? 1 : G.winner < 0 ? 0.5 : 0; w += pts;
    const st = (byStyle[a] ||= { w: 0, n: 0 }); st.w += pts; st.n++;   /* x is man a in every bout (corners swapped) */
    const pp = (byPair[a + '|' + b] ||= { w: 0, n: 0 }); pp.w += pts; pp.n++;
    const ma = (byMan[a] ||= { w: 0, n: 0 }); ma.w += pts; ma.n++; if (same && a !== b) { const mb = (byMan[b] ||= { w: 0, n: 0 }); mb.w += 1 - pts; mb.n++; }   /* baseline: both corners carry the same spec, so both men count */
    if (!String(G.how).startsWith('the judges')) { early++; earlyPair[a + '|' + b] = (earlyPair[a + '|' + b] || 0) + 1; } rds += G.round; engX += eng[kx]; payX += pay[kx];
    for (const [id, c] of Object.entries(thrown[kx])) { const bs = base(id); thr[bs] = (thr[bs] || 0) + c; cards += c; } }
  return { x: xn, y: yn, seed: s, rounds, n, nomirror: NOMIRROR ? 1 : 0, w, early, rds, engX, payX, cards, byStyle, byPair, byMan, earlyPair, thrown: thr, sec: Math.round((Date.now() - t0) / 1000), N: BOT.N }; }
const P = arg.probe || 'trial';
if (P === 'one') console.log('ONE ' + JSON.stringify(run(arg.x, arg.y, +arg.seed, N, +(arg.rounds || 3))));
if (P === 'trial') { // the one-rep trial: one printed bout of each new row kind (and the baseline / control kinds), all must end
  for (const [x, y] of [['usable', 'usable'], ['sting1', 'usable'], ['jabpay', 'usable'], ['jabpayR', 'usable'], ['heavy2c1', 'usable'], ['heavyh1', 'usable'], ['sting1', 'heavy2c1'], ['jabpay', 'engine2'], ['pickOver', 'pickRhook']]) {
    const t = Date.now(), r = run(x, y, 9, 1, 3); console.log(`TRIAL ${x} v ${y}: x scored ${r.w} of 1, early ${r.early}, rounds ${r.rds}, engine gave ${r.engX}, jab paid ${r.payX}, x threw ${r.cards} cards ${JSON.stringify(r.thrown)} (${((Date.now() - t) / 1000).toFixed(1)} s)`); }
  console.log(`PROGRESS5 trial ok, N=${BOT.N} (${((Date.now() - t0) / 1000).toFixed(1)} s)`); }
