// PROGRESS6 probe (S602): why every upgrade now ends fights early - the bot's stamina reserve (BOT.reserve), the early-ending bar, Engine re-sized.
// On the card fight's own rules (no rule file edited: each man's dealt list / card copies set after newGame, as PROGRESS2 / 3 / 4 / 5;
// Engine's breath, the jab's pay and the -1 stamina step are added by this driver). BOT.reserve is the house bot's own switch - this driver
// sets it per decision (never in a rule file), so the control can hold everything still and switch the one suspect on and off.
//   node proto/twohands/tools/progress6/progress6_probe.mjs probe=trial [N=20]
//   node proto/twohands/tools/progress6/progress6_probe.mjs probe=one x=<spec> y=<spec> seed=<s> [n=120] [N=20] [nomirror=1] [res=<0|3|6|0v6>] [fp=<line>]
// specs: usable (the 10-card man), pickOver / pickRhook (the 9 cards without the other), cheap1_over (the Overhand -1 stamina, floor 1 -
//   PROGRESS4's passing lever, 57.0), engine<b> (+b stamina at each round break), jabpayR (a straight of his that LANDS clean gives 1 stamina
//   back once a round, capped at his tank - Sharp hands), heavy2c<d> (+d damage on the 2-stamina hooks: Left Hook, Check Hook, Left Body
//   Hook, Right Hook - Heavy hands).
// res: the BOT.reserve setting for the bout - a number (both corners) or 0v6 (corner A 0, corner B 6: the within-bout A/B, no upgrade).
// fp: a fixed plan (LINES) for the x corner; the y corner keeps the house odds bot. The fixed side carries the x spec.
// Population: the house men silk (out), iron (press), ghost (counter) - every ordered pair, corners swapped every bout; the two corners
// differ only in the one lever named by x / y (the same man in a mirror otherwise). nomirror=1 (the control rows): only pairs of
// DIFFERENT men. Both: the house odds bot, level 1 (the fixed-plan rows: the x corner plays the named fixed line instead).
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, setCorner, cornerAuto, POOL, CARDS, TUNE, BASICS, rngOf } from '../../core/fight4_rules.mjs';
import { oddsBot, BOT, LINES } from '../../core/fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
if (arg.N) BOT.N = +arg.N;
const N = +(arg.n || 120), IDS = ['silk', 'iron', 'ghost'], bot = oddsBot(1), t0 = Date.now(), NOMIRROR = arg.nomirror === '1';
const pairsFor = (nm) => IDS.flatMap((a) => IDS.map((b) => [a, b])).filter(([a, b]) => !nm || a !== b);
export const FULL10 = [...BASICS, 'stiff', 'check', 'over', 'upper', 'bhook', 'rhook'];
const base = (id) => String(id).replace('!', '').split('_')[0];
const isStraight = (id) => CARDS[base(id)].line === 'straight', isHook2 = (id) => CARDS[id].line === 'hook' && CARDS[id].cost === 2;
function card(id, tag, ch) { const nid = id + '_' + tag; CARDS[nid] = { ...CARDS[id], ...ch }; return nid; }
const fam = (tag, test, ch) => ({ list: FULL10.map((id) => (test(id) ? card(id, tag, ch(CARDS[id])) : id)) });
export function specOf(name) {
  if (name === 'usable') return { list: FULL10 };
  if (name === 'pickOver') return { list: FULL10.filter((x) => x !== 'rhook') };
  if (name === 'pickRhook') return { list: FULL10.filter((x) => x !== 'over') };
  if (name === 'jabpayR') return { list: FULL10, pay: 'round' };
  let m = /^cheap(\d)_(\w+)$/.exec(name); if (m) { const k = +m[1], id = m[2]; return { list: FULL10.map((x) => (x === id ? card(id, name, { cost: Math.max(1, CARDS[id].cost - k) }) : x)) }; }
  m = /^heavy2c(\d+)$/.exec(name); if (m) return fam(name, isHook2, (c) => ({ dmg: c.dmg + +m[1] }));
  m = /^engine(\d+)$/.exec(name); if (m) return { list: FULL10, engine: +m[1] };
  throw new Error('unknown spec ' + name); }
function bout(ida, idb, sa, sb, seed, rounds, bots, res) { const pa = { ...POOL[ida], id: 'A' }, pb = { ...POOL[idb], id: 'B' }, sp = [sa, sb];
  const save = TUNE.rounds; TUNE.rounds = rounds; const G = newGame(pa, pb, seed); TUNE.rounds = save;
  G.f[0].list = [...sa.list]; G.f[1].list = [...sb.list];
  const r = [rngOf(seed * 7 + 3), rngOf(seed * 11 + 5)], thrown = [{}, {}]; let guard = 0, rd = G.round, eng = [0, 0], pay = [0, 0];
  const resOf = (k) => (res === '0v6' ? (k === 0 ? 0 : 6) : +res);
  const setRes = (k) => { BOT.reserve = resOf(k); };
  const PAY = sp[0].pay || sp[1].pay; let rl = G.rl, seen = [0, 0], hit = [0, 0], paidRd = [-1, -1];   /* the jab's pay: read G.rl (what each man landed this round) */
  const key = () => G.round * 1000 + G.ex;
  const rdSt = {};   /* the stamina left at the end of each round: one sample per round change and one at the end of the bout */
  const sample = () => { const rr = G.round; (rdSt[rr] ||= { a: 0, b: 0, n: 0 }); rdSt[rr].a += G.f[0].st; rdSt[rr].b += G.f[1].st; rdSt[rr].n++; };
  TUNE.rounds = rounds;
  try { while (!G.over && guard++ < 8000) {
    const kb = key(), rdb = G.round;
    if (G.phase === 'lead') { const k = G.lead; setRes(k); const p = bots[k].lead(G, r[k]); for (const id of p.combo) thrown[k][id] = (thrown[k][id] || 0) + 1; setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; setRes(o); setAnswer(G, bots[o].answer(G, r[o])); }
    else if (G.phase === 'react') { const w = G.win.who; setRes(w); react(G, bots[w].react(G, r[w])); }
    else if (G.phase === 'corner') { for (const k of [0, 1]) if (G.cornerDone[k] === null) setCorner(G, k, cornerAuto(G, k)); }
    else throw new Error('stuck in ' + G.phase);
    if (PAY) { /* what landed in this step belongs to exchange kb; when the key moves on, exchange kb has resolved: pay it */
      const fresh = [[], []]; if (G.rl !== rl) { if (G.rlPrev === rl) for (const k of [0, 1]) fresh[k].push(...rl[k].slice(seen[k])); rl = G.rl; seen = [0, 0]; }
      for (const k of [0, 1]) { fresh[k].push(...rl[k].slice(seen[k])); seen[k] = rl[k].length; if (fresh[k].some(isStraight)) hit[k] = 1; }
      if (key() !== kb || G.over) for (const k of [0, 1]) { if (hit[k] && sp[k].pay && !G.over && !(sp[k].pay === 'round' && paidRd[k] === rdb)) { const f = G.f[k], was = f.st; f.st = Math.min(f.stMax, f.st + 1); pay[k] += f.st - was; paidRd[k] = rdb; } hit[k] = 0; } }
    if (G.round !== rd) { rd = G.round; sample(); if (!G.over) for (const k of [0, 1]) if (sp[k].engine) { const f = G.f[k], was = f.st; f.st = Math.min(f.stMax, f.st + sp[k].engine); eng[k] += f.st - was; } }   /* Engine: +b stamina back at each round break */
  } } finally { TUNE.rounds = save; }
  if (!G.over) throw new Error('bout did not end');
  sample();   /* the last round: the stamina at the end of the bout (a bout ended early keeps the round it ended in) */
  return { G, thrown, eng, pay, rdSt }; }
function run(xn, yn, s, n, rounds, res = arg.res || '6', fp = arg.fp || '', nm = NOMIRROR ? 1 : 0) { const x = specOf(xn), y = specOf(yn), same = xn === yn;
  const fixed = fp && LINES[fp]; if (fp && !fixed) throw new Error('unknown fixed plan ' + fp);
  const PAIRS = pairsFor(nm);
  let w = 0, early = 0, rds = 0, engX = 0, payX = 0, cards = 0; const thr = {}, byStyle = {}, byPair = {}, byMan = {}, earlyPair = {}, rdSt = {};
  for (let j = 0; j < n; j++) { const [a, b] = PAIRS[j % PAIRS.length], flip = j % 2, seed = s * 100000 + j * 7 + 1;
    const bots = fixed ? (flip ? [bot, fixed] : [fixed, bot]) : [bot, bot];
    const { G, thrown, eng, pay, rdSt: rs } = flip ? bout(b, a, y, x, seed, rounds, bots, res) : bout(a, b, x, y, seed, rounds, bots, res), kx = flip ? 1 : 0;
    const pts = G.winner === kx ? 1 : G.winner < 0 ? 0.5 : 0; w += pts;
    const st = (byStyle[a] ||= { w: 0, n: 0 }); st.w += pts; st.n++;   /* x is man a in every bout (corners swapped) */
    const pp = (byPair[a + '|' + b] ||= { w: 0, n: 0 }); pp.w += pts; pp.n++;
    const ma = (byMan[a] ||= { w: 0, n: 0 }); ma.w += pts; ma.n++; if (same && a !== b) { const mb = (byMan[b] ||= { w: 0, n: 0 }); mb.w += 1 - pts; mb.n++; }   /* baseline: both corners carry the same spec, so both men count */
    if (!String(G.how).startsWith('the judges')) { early++; earlyPair[a + '|' + b] = (earlyPair[a + '|' + b] || 0) + 1; } rds += G.round; engX += eng[kx]; payX += pay[kx];
    for (const [id, c] of Object.entries(thrown[kx])) { const bs = base(id); thr[bs] = (thr[bs] || 0) + c; cards += c; }
    for (const rr in rs) { (rdSt[rr] ||= { a: 0, b: 0, n: 0 }); rdSt[rr].a += rs[rr].a; rdSt[rr].b += rs[rr].b; rdSt[rr].n += rs[rr].n; } }
  for (const rr in rdSt) { const o = rdSt[rr]; o.a = +(o.a / o.n).toFixed(1); o.b = +(o.b / o.n).toFixed(1); }
  return { x: xn, y: yn, seed: s, rounds, n, nomirror: nm ? 1 : 0, res, fp, w, early, rds, engX, payX, cards, rdSt, byStyle, byPair, byMan, earlyPair, thrown: thr, sec: Math.round((Date.now() - t0) / 1000), N: BOT.N }; }
const f1c = (v) => v.toFixed(1);
const P = arg.probe || 'trial';
if (P === 'one') console.log('ONE ' + JSON.stringify(run(arg.x, arg.y, +arg.seed, N, +(arg.rounds || 3))));
if (P === 'trial') { // the one-rep trial: a 20-bout control block (reserve 6) first - it must reproduce PROGRESS5's baseline within the noise -
  // then one printed bout of each row kind (the control kinds and every new row kind), all must end.
  const t0c = Date.now(), rc = run('usable', 'usable', 9, 20, 3, '6', '', 1);
  console.log(`TRIAL CONTROL 20 bouts, usable v usable, reserve 6, different men: x scored ${rc.w} of 20 (${f1c(100 * rc.w / 20)}%), early ${rc.early} (${f1c(100 * rc.early / 20)}%), rounds ${rc.rds}, end-of-round stamina ${JSON.stringify(rc.rdSt)} (${((Date.now() - t0c) / 1000).toFixed(1)} s)`);
  for (const [x, y, r, f, nm] of [['usable', 'usable', '6', '', '1'], ['pickOver', 'pickRhook', '6', '', '0'], ['usable', 'usable', '0', '', '1'], ['usable', 'usable', '3', '', '1'], ['usable', 'usable', '0v6', '', '1'],
    ['cheap1_over', 'usable', '6', '', '0'], ['engine2', 'usable', '6', '', '0'], ['engine3', 'usable', '6', '', '0'], ['jabpayR', 'usable', '6', '', '0'], ['heavy2c1', 'usable', '6', '', '0'], ['jabpayR', 'usable', '6', 'combo', '0']]) {
    const t = Date.now(), rr = run(x, y, 9, 1, 3, r, f, +nm);
    console.log(`TRIAL ${x} v ${y} res=${r}${f ? ' fp=' + f : ''}${nm === '1' ? ' nomirror' : ''}: x scored ${rr.w} of 1, early ${rr.early}, rounds ${rr.rds}, engine gave ${rr.engX}, jab paid ${rr.payX}, x threw ${rr.cards} cards, end-of-round stamina ${JSON.stringify(rr.rdSt)} (${((Date.now() - t) / 1000).toFixed(1)} s)`); }
  console.log(`PROGRESS6 trial ok, N=${BOT.N} (${((Date.now() - t0) / 1000).toFixed(1)} s)`); }
