// PROGRESS7 probe (S602): the two passing upgrades (Engine +3, Sharp hands) under a REAL fixed-plan grid search, with the no-upgrade control.
// Copied from PROGRESS6's probe (bout() unchanged: Engine's breath, the jab's pay, BOT.reserve set per decision; no rule file edited).
// A fixed plan = one lead combination + one step mode + one answer rule + one reaction rule, held all bout, by the x corner; the y corner
// (Usable) is the house odds bot at level lv (1 or 2), reserve 6. Plan string: <c1.c2.c3>_<in|back>_<answer>_<f|l>
//   lead: the cards in order (1-3, each once). in = the house lines' basic(): that combination, stepping in when it does not reach,
//         shorter when he cannot pay. back = at Close, step back to Mid first and throw it from there when that is legal; else as in.
//   answer: none | blockH | blockB | slip | roll | back | clinch | trade (his hardest affordable trade) | zone (block the zone of the
//         first punch he sees) | sr (slip a straight, roll a hook or uppercut). An answer he cannot pay is 'none'.
//   react: f = the window's first option (take the counter / press with his first punch), l = its last (stay / keep / bank).
//   node proto/twohands/tools/progress7/progress7_probe.mjs probe=trial
//   node proto/twohands/tools/progress7/progress7_probe.mjs probe=one x=<spec> y=usable seed=<s> n=<n> lv=<1|2> plan=<plan> [j0=<first bout index>] [fp=<LINES>] [nomirror=1] [res=6]
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, setCorner, cornerAuto, POOL, CARDS, TUNE, BASICS, rngOf } from '../../core/fight4_rules.mjs';
import { oddsBot, BOT, LINES } from '../../core/fight4_bots.mjs';
import { planLegal, answers, dist } from '../../core/fight4_rules.mjs';
/* LOCK2 copy (S603): a TUNE / BOT override from the environment, LOCK2_TUNE=k:v,..; nothing else changed */
for (const kv of (process.env.LOCK2_TUNE || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) BOT[k.slice(4)] = +v; else { if (!(k in TUNE)) throw new Error('no switch ' + k); TUNE[k] = +v; } }
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
BOT.N = +(arg.N || 20);   /* PROGRESS5 / 6 ran N=20 (the 2-CPU box): the default here, so the trial matches them */
const N = +(arg.n || 120), IDS = ['silk', 'iron', 'ghost'], LV = +(arg.lv || 1), J0 = +(arg.j0 || 0), bot = oddsBot(LV), t0 = Date.now(), NOMIRROR = arg.nomirror === '1';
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
const ANS = ['none', 'blockH', 'blockB', 'slip', 'roll', 'back', 'clinch', 'trade', 'zone', 'sr'];
function basicP(G, combo) { for (let n = combo.length; n > 0; n--) for (const step of ['none', 'in']) { const p = { step, combo: combo.slice(0, n) }; if (planLegal(G, p)) return p; } return planLegal(G, { step: 'in', combo: [] }) && dist(G) > 2 ? { step: 'in', combo: [] } : { step: 'none', combo: [] }; }   /* = fight4_bots basic() */
function ansOf(G, rule) { const A = answers(G), c0 = CARDS[G.cur.combo[0]], find = (t, z) => A.find((a) => a.t === t && (!z || a.zone === z));
  let a = null;
  if (rule === 'blockH') a = find('block', 'head'); else if (rule === 'blockB') a = find('block', 'body');
  else if (rule === 'zone') a = find('block', c0.zone === 'body' ? 'body' : 'head');
  else if (rule === 'sr') a = find(c0.line === 'straight' ? 'slip' : 'roll');
  else if (rule === 'trade') { const T = A.filter((x) => x.t === 'trade'); T.sort((p, q) => CARDS[q.id].dmg - CARDS[p.id].dmg || p.cost - q.cost); a = T[0]; }
  else if (rule !== 'none') { if (!ANS.includes(rule)) throw new Error('unknown answer ' + rule); a = find(rule); }
  return a ? (a.t === 'trade' ? { t: 'trade', id: a.id } : a.t === 'block' ? { t: 'block', zone: a.zone } : { t: a.t }) : { t: 'none' }; }
export function planBot(s) { const [cs, step, rule, re] = s.split('_'), combo = cs.split('.');
  if (!combo.every((id) => FULL10.includes(id)) || new Set(combo).size !== combo.length || combo.length > 3 || !['in', 'back'].includes(step) || !ANS.includes(rule) || !['f', 'l'].includes(re)) throw new Error('bad plan ' + s);
  return { lead: (G) => { if (step === 'back' && dist(G) === 1) for (let n = combo.length; n > 0; n--) { const p = { step: 'back', combo: combo.slice(0, n) }; if (planLegal(G, p)) return p; } return basicP(G, combo); },
    answer: (G) => ansOf(G, rule), react: (G) => (re === 'f' ? G.win.opts[0] : G.win.opts[G.win.opts.length - 1]) }; }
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
function run(xn, yn, s, n, rounds, res = arg.res || '6', fp = arg.fp || '', nm = NOMIRROR ? 1 : 0, plan = arg.plan || '') { const x = specOf(xn), y = specOf(yn), same = xn === yn;
  const fixed = plan ? planBot(plan) : fp && LINES[fp]; if (fp && !fixed) throw new Error('unknown fixed plan ' + fp);
  const PAIRS = pairsFor(nm);
  let w = 0, early = 0, rds = 0, engX = 0, payX = 0, cards = 0; const thr = {}, byStyle = {}, byPair = {}, byMan = {}, earlyPair = {}, rdSt = {};
  for (let jj = 0; jj < n; jj++) { const j = jj + J0, [a, b] = PAIRS[j % PAIRS.length], flip = j % 2, seed = s * 100000 + j * 7 + 1;   /* J0 (PROGRESS7): the first bout's index - a short job can start at any pair */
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
  return { x: xn, y: yn, seed: s, rounds, n, nomirror: nm ? 1 : 0, res, fp, plan, lv: LV, j0: J0, w, early, rds, engX, payX, cards, rdSt, byStyle, byPair, byMan, earlyPair, thrown: thr, sec: Math.round((Date.now() - t0) / 1000), N: BOT.N }; }
const f1c = (v) => v.toFixed(1);
const P = arg.probe || 'trial';
if (P === 'one') console.log('ONE ' + JSON.stringify(run(arg.x, arg.y, +arg.seed, N, +(arg.rounds || 3))));
if (P === 'trial') { // the one-rep trial (PROGRESS7): (1) the 20-bout control block, PROGRESS6's control pick (Overhand / Right Hook), seed 1;
  // (2) the plan machinery against PROGRESS6's own fixed line: plan jab.cross.hook_in_blockH_f IS LINES.combo - one bout each way must match;
  // (3) one printed bout of every row kind and answer rule, all must end. The exact reproduction (seed 1, n=120) is run by progress7_run.mjs set=trial.
  const t0c = Date.now(), rc = run('pickOver', 'pickRhook', 1, 20, 3, '6', '', 0);
  console.log(`TRIAL CONTROL 20 bouts, pickOver v pickRhook, reserve 6, seed 1, L${LV}: x scored ${rc.w} of 20 (${f1c(100 * rc.w / 20)}%), early ${rc.early}, rounds ${rc.rds} (${((Date.now() - t0c) / 1000).toFixed(1)} s)`);
  for (let s = 1; s <= 3; s++) { const a = run('engine3', 'usable', s, 2, 3, '6', 'combo', 0, ''), b = run('engine3', 'usable', s, 2, 3, '6', '', 0, 'jab.cross.hook_in_blockH_f'); const same = a.w === b.w && a.early === b.early && a.rds === b.rds && a.cards === b.cards;
    console.log(`TRIAL LINES.combo v plan jab.cross.hook_in_blockH_f, seed ${s}, 2 bouts: w ${a.w}/${b.w} early ${a.early}/${b.early} rounds ${a.rds}/${b.rds} cards ${a.cards}/${b.cards}: ${same ? 'SAME' : 'DIFFERENT'}`); if (!same) throw new Error('plan machinery differs from LINES.combo'); }
  for (const [x, plan] of [['usable', 'jab_in_zone_f'], ['engine3', 'over.rhook_in_sr_l'], ['jabpayR', 'jab.cross_back_slip_f'], ['usable', 'cross.hook.upper_in_trade_f'], ['engine3', 'bjab_back_back_l'], ['jabpayR', 'stiff.check.over_in_clinch_f'], ['usable', 'hook_in_roll_f'], ['usable', 'bhook.rhook_in_blockB_l'], ['usable', 'check.cross_in_none_f'], ['usable', 'jab.bjab_in_blockH_f']]) {
    const t = Date.now(), rr = run(x, 'usable', 9, 1, 3, '6', '', 0, plan);
    console.log(`TRIAL ${x} plan ${plan} L${LV}: x scored ${rr.w} of 1, early ${rr.early}, rounds ${rr.rds}, x threw ${rr.cards} cards ${JSON.stringify(rr.thrown)} (${((Date.now() - t) / 1000).toFixed(1)} s)`); }
  console.log(`PROGRESS7 trial ok, N=${BOT.N}, L${LV} (${((Date.now() - t0) / 1000).toFixed(1)} s)`); }
