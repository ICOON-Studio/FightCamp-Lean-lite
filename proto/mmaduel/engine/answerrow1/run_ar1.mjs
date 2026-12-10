// ANSWERROW1 runner = KD20's (kd20/run_k20.mjs: modes, seeds, bots, seat swaps, dt + t2 + cg + cb + k2 + kx) on an ANSWERROW1 arm
// (answerrow1/load_ar1.mjs) + ar: answers dropped, the row let go, trades, rests, tie-ups, basics used, second answers.
// The trade policy (every bot the same, as DEADTURN2's swap): trade when the turn holds at most 1 legal attack; put back the cards that
// cannot be played where he stands (range / position) and are worth less than an answer to him (his ground cards stay with a grappler).
// node answerrow1/run_ar1.mjs <onerep|pairs|premium|policies|grid|top> --arm CTL+AR [--n N]   (rows: MMA_ROWS, default E:/FightCamp/wt_tmp/ANSWERROW1/rows)
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setPriority } from 'node:os';
try { setPriority(19); } catch (e) { /* idle priority: the PC is his */ }
import { EXTRA_PLANS } from '../v14/plans14.mjs';
import { parsePlanV15, GUARD_PLANS, METER_PLANS } from '../v15/plans15.mjs';
import { summarizeV15 } from '../v15/stats15.mjs';
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead, makeGreedy, makeRandom, makeAttackNoDef, makeDefend, makeReactive } from '../v12/bots.mjs';
import { allPlans, planName } from '../v12/plans.mjs';
import { hashSeed } from '../rng.mjs';
import { loadAR1 } from './load_ar1.mjs';
import { arWrap, newAr, arFields } from './stats_ar1.mjs';
import { newCg, wrapCg, finishCg } from '../cage1/cg_c1.mjs';
import { cbFields } from '../comeback1/stats_cb.mjs';
import { k2Fields } from '../comeback2/stats_k2.mjs';
import { kxFields } from '../kd20/stats_k20.mjs';
import { newDt, counted } from '../tourney1/dead_t1.mjs';
import { newT2, counted2, BUCKETS } from '../deadturn2/taxo_d2.mjs';

const args = process.argv.slice(2);
const mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const baseSet = 'v15', armName = opt('arm', 'CTL');   // baseSet: the v15 plan parser and row summary (v16 / v17 are v15 + keys)
const C = loadAR1(armName);
const label = opt('label', 'ar1_' + armName.replace(/\+/g, '-'));
const seedName = 'ALL3_SPEC';
const OUT = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/ANSWERROW1/rows';
mkdirSync(OUT, { recursive: true });
const n = +opt('n', 200), seedBase = +opt('seedbase', 1);
export const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const outFile = join(OUT, opt('out', mode + '_' + label) + '.jsonl');
if (mode !== 'onerep') writeFileSync(outFile, '');
const parse = parsePlanV15;
function bot(kind, seed) {
  switch (kind) {
    case 'LOOKAHEAD': return makeLookahead(seed);
    case 'LOOKAHEAD_NOREAD': return makeLookahead(seed, { reads: false, readW: 0 });
    case 'LOOKAHEAD_ORACLE': return makeLookahead(seed, { oracle: true });
    case 'LOOKAHEAD_NOREACT': return makeLookahead(seed, { react: false, readW: 0 });
    case 'GREEDY': return makeGreedy();
    case 'REACTIVE': return makeReactive();
    case 'RANDOM': return makeRandom(seed);
    case 'ATTACK_NODEF': return makeAttackNoDef();
    case 'DEFEND': return makeDefend();
  }
  return parse(kind);
}
const summ = summarizeV15;
function bout(fa, fb, ka, kb, seed, meta, keep = false) {
  const dt = newDt(), t2 = newT2(), cg = newCg(), ar = newAr();
  const A = wrapCg(arWrap(counted2(counted(bot(ka, hashSeed(seed, 'a')), dt), t2, { kind: ka, seat: 0 }), ar), cg), B = wrapCg(arWrap(counted2(counted(bot(kb, hashSeed(seed, 'b')), dt), t2, { kind: kb, seat: 1 }), ar), cg);
  const { st } = runMatch(C, fa, fb, A, B, seed, {});
  delete t2.last;
  const row = { ...summ(st, { fa, fb, ka, kb, seed, rules: 'v19', arm: label, ...meta }), dt, t2, cg: finishCg(st, cg), cb: cbFields(st), k2: k2Fields(st), kx: kxFields(st), ar: arFields(st, ar) };
  if (keep) return { row, st };
  appendFileSync(outFile, JSON.stringify(row) + '\n');
  return row;
}
const t0 = Date.now();
let count = 0;
const tick = () => { if (++count % 1000 === 0) console.log(count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's'); };

if (mode === 'onerep') {
  // the brief's one-rep trial: n bouts on one pair (Boxer v Wrestler), LOOKAHEAD v LOOKAHEAD; stop on a bout that does not end within
  // its activations (3 x 4 x 2 = 24) or a fighter with 0 legal cards (dt.nochoice counts <= 1; a turn with 0 is checked here)
  let maxAct = 0, fin = 0, turns = 0, dead = 0, zero = 0, bad = [];
  const ROWS = [];
  const SPL = BUCKETS.map(() => 0);
  const pair = (opt('pair', 'boxer,kickboxer')).split(',').map((s) => F.find((f) => f.includes(s)));
  for (let i = 0; i < n; i++) {
    const { row, st } = bout(pair[0], pair[1], 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('onerepK20', i), {}, true);
    ROWS.push(row); maxAct = Math.max(maxAct, st.actNo);
    if (row.method !== 'DECISION' && row.method !== 'DRAW') fin++;
    turns += row.dt.turns[0] + row.dt.turns[1]; dead += row.dt.dead[0] + row.dt.dead[1]; zero += row.dt.zero[0] + row.dt.zero[1];
    if (st.actNo > 24) bad.push('act' + i);
    for (const v of Object.values(row.t2.k)) v.forEach((x, j) => { SPL[j] += x; });
  }
  const CG = { ev: 0, pres: 0, acts: 0, piv: 0, eps: 0, esc: 0, r3: 0, runMax: 0 };
  for (const r of ROWS) { const c = r.cg; CG.ev += c.ev; CG.pres += c.pres[0] + c.pres[1]; CG.acts += c.acts; CG.piv += c.piv[0] + c.piv[1]; CG.eps += c.eps; CG.esc += (c.end.pivot || 0) + (c.end.step || 0); CG.r3 += c.reach3; CG.runMax = Math.max(CG.runMax, c.runMax); for (const [k, v] of Object.entries(c.end)) CG['e_' + k] = (CG['e_' + k] || 0) + v; }
  console.log('CAGE events/bout ' + (CG.ev / n).toFixed(2) + ' pressured acts ' + (100 * CG.pres / CG.acts).toFixed(1) + '% pivots/bout ' + (CG.piv / n).toFixed(2) + ' episodes/bout ' + (CG.eps / n).toFixed(2) + ' escaped ' + (100 * CG.esc / Math.max(1, CG.eps)).toFixed(0) + '% reach3 ' + (100 * CG.r3 / Math.max(1, CG.eps)).toFixed(0) + '% longest run ' + CG.runMax + ' ends ' + Object.entries(CG).filter(([k]) => k.startsWith('e_')).map(([k, v]) => k.slice(2) + ' ' + v).join(' '));
  const ST = SPL.reduce((a, b) => a + b, 0);
  console.log('SPLIT ' + BUCKETS.map((b, j) => b + ' ' + (100 * SPL[j] / ST).toFixed(1)).join(' ') + ' (sum ' + ST + ' = turns ' + turns + ')');
  let kds = 0, maxDown = 0, firstN = 0, firstWon = 0, tko = 0;
  for (const r of ROWS) { kds += r.k2.kd[0] + r.k2.kd[1]; maxDown = Math.max(maxDown, r.k2.maxDown); if (r.method === 'TKO_KD') tko++; if (r.k2.first >= 0) { firstN++; if (r.winner === r.k2.first) firstWon++; } if (r.k2.maxDown > 6) bad.push('down'); }
  console.log('KD ' + kds + ' (' + (kds / n).toFixed(2) + ' a bout) first-KD scorer won ' + firstWon + '/' + firstN + ' most down ' + maxDown + ' TKO_KD ' + tko);
  const AR = { drop: 0, rowGo: 0, tr: 0, trTurns: 0, rest: 0, tie: 0, a2: 0, a2s: 0, hand: 0, trRun: 0 };
  for (const r of ROWS) { const x = r.ar; AR.drop += x.drop[0] + x.drop[1]; AR.rowGo += x.rowGo[0] + x.rowGo[1]; AR.tr += x.trades[0] + x.trades[1]; AR.rest += x.rest[0] + x.rest[1]; AR.tie += x.tie[0] + x.tie[1]; AR.a2 += x.a2[0] + x.a2[1]; AR.a2s += x.a2s[0] + x.a2s[1]; AR.hand = Math.max(AR.hand, x.handMax); AR.trRun = Math.max(AR.trRun, x.trRun); }
  console.log('AR answers dropped by the hand limit ' + AR.drop + ' (' + (AR.drop / n).toFixed(2) + ' a bout), let go from the row ' + (AR.rowGo / n).toFixed(2) + ' a bout, trades ' + (AR.tr / n).toFixed(2) + ' a bout (' + (100 * AR.tr / turns).toFixed(1) + '% of turns, longest run ' + AR.trRun + '), rests ' + (AR.rest / n).toFixed(2) + ', tie-ups ' + (AR.tie / n).toFixed(2) + ', second answers ' + (AR.a2 / n).toFixed(2) + ' (specialist ' + (100 * AR.a2s / Math.max(1, AR.a2)).toFixed(0) + '%), biggest hand ' + AR.hand);
  if (AR.trRun >= 8) bad.push('tradeloop'); if (AR.hand > 12) bad.push('hand');
  console.log('ONEREP ' + label + ' ' + pair.join(' v ') + ' bouts ' + n + ' finishes ' + fin + '/' + n + ' dead turns ' + (100 * dead / turns).toFixed(1) + '% (no attack ' + (100 * zero / turns).toFixed(1) + '%) most activations ' + maxAct + (bad.length ? ' BAD ' + bad.slice(0, 10).join(',') : ' ok'));
} else if (mode === 'pairs') {
  for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    bout(fa, fb, 'LOOKAHEAD', 'LOOKAHEAD', hashSeed('pairs', seedBase, fa, fb, i, seedName), { set: 'pairs', seedSet: seedBase }); tick();
  }
} else if (mode === 'grid' || mode === 'top') {
  const plans = opt('plans') ? opt('plans').split(',') : allPlans().map(planName).concat(EXTRA_PLANS, baseSet === 'v15' ? [...GUARD_PLANS, ...METER_PLANS] : []);
  for (const plan of plans) for (const fa of F) for (let i = 0; i < n; i++) {
    bout(fa, F[i % 4], plan, 'LOOKAHEAD', hashSeed(mode, seedBase, plan, fa, i, seedName), { set: mode, plan }); tick();
  }
} else if (mode === 'policies') {
  const pols = (opt('pols', 'HEAD/NEVER/rec4,GREEDY,REACTIVE,LOOKAHEAD,FARM/FIRST/READ,PASSIVE/FIRST/rec4/READ')).split(',');
  for (const pol of pols) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(fa, fb, swap ? 'LOOKAHEAD' : pol, swap ? pol : 'LOOKAHEAD', hashSeed('policies', seedBase, fa, fb, i), { set: 'policies', strong: pol, weak: 'LOOKAHEAD', strongSeat: swap ? 1 : 0, pol }); tick();
  }
} else if (mode === 'premium') {
  const pairs = (opt('pairs', 'LOOKAHEAD:LOOKAHEAD_NOREAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,LOOKAHEAD:GREEDY')).split(',').map((x) => x.split(':'));
  for (const [a, b] of pairs) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    bout(fa, fb, swap ? b : a, swap ? a : b, hashSeed('premium', seedBase, a, b, fa, fb, i), { set: 'premium', strong: a, weak: b, strongSeat: swap ? 1 : 0 }); tick();
  }
}
console.log('DONE', mode, label, count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's', outFile);
