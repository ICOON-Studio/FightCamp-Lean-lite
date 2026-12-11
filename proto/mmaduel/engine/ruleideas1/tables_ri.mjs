// RULEIDEAS1 tables: MMA_ROWS=E:/FightCamp/wt_tmp/RULEIDEAS1/rows node ruleideas1/tables_ri.mjs ri_OFF,ri_A,ri_B,ri_C,ri_D [--a ri_A] [--a0 ri_A0]
//   [--b B] [--c ri_C] [--d ri_D] > docs/ruleideas1/tables.md
// The ten release gates side by side (KD20 / DEADTURN2's measureD2) + the READCARD1 bar, then each key's own bars from its rows.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { gateTable, leverTable } from '../v14/tables14.mjs';
import { measureD2, balTable, readTable } from '../deadturn2/tables_d2.mjs';
import { load, premium, fighterTable, FIGHTERS, SHORT } from '../v11/report.mjs';
const D = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/RULEIDEAS1/rows';
const L = (f) => (existsSync(join(D, f + '.jsonl')) ? load(join(D, f + '.jsonl')) : []);
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const p1 = (x) => (x == null || isNaN(x) ? '-' : (100 * x).toFixed(1));
const f2 = (x) => (x == null || isNaN(x) ? '-' : x.toFixed(2));
const PF = (b) => (b ? 'PASS' : 'FAIL');
const out = [], res = [];
const OWN = { pw: 'fighter_pressure_boxer', rib: 'fighter_pressure_boxer', chop: 'fighter_kickboxer', tape: 'fighter_kickboxer' };
const NAME = { pw: 'Pressure Wave', tape: 'Read the Tape', chop: 'Chop Down', rib: 'Rib Tax' };
const side = (r, p) => (p === 0 ? r.fa : r.fb);
export function kcNumbers(rows) {
  const o = {};
  for (const k of Object.keys(OWN)) o[k] = { n: 0, fire: 0, arm: 0, armedBouts: 0 };
  for (const r of rows) for (const p of [0, 1]) for (const k of Object.keys(OWN)) if (side(r, p) === OWN[k]) {
    const x = o[k], t = r.ri.t; x.n++; x.fire += t[p + ':fire_' + k] || 0; x.arm += t[p + ':arm_' + k] || 0; if (t[p + ':arm_' + k]) x.armedBouts++;
  }
  return o;
}
const winOf = (rows) => fighterTable(rows).win;
// ---- the gates
const labels = (args[0] || 'ri_OFF').split(',');
const ms = labels.map((nm) => measureD2(nm)).filter(Boolean);
if (ms.length) {
  out.push('### Release gates side by side\n', gateTable(ms), '\n### The READCARD1 bar\n', leverTable(ms), '\n### Balance\n', balTable(ms), '\n### Reads and finishes\n', readTable(ms), '');
  for (const m of ms) res.push('RESULT: ' + m.nm + ' -> gates ' + m.g.nPass + '/' + m.g.nGates + ', bar ' + m.nBar + '/7, finishes ' + p1(m.g.fin.finish) + '%, Read premium ' + (100 * m.rp - 50).toFixed(1) + ', fighters ' + FIGHTERS.map((f) => SHORT[f] + ' ' + p1(m.g.ft.win[f])).join(' / ') + ', beats all three ' + (m.g.ft.beatsAll.length ? m.g.ft.beatsAll.map((f) => SHORT[f] || f).join(',') : 'none'));
}
const off = L('pairs_ri_OFF'), wOff = off.length ? winOf(off) : null;
// ---- A
const aL = opt('a'), a0L = opt('a0', 'ri_A0');
if (aL) {
  const A = L('pairs_' + aL), A0 = L('pairs_' + a0L);
  if (A.length) {
    const k = kcNumbers(A), k0 = A0.length ? kcNumbers(A0) : null, wA = winOf(A), wA0 = A0.length ? winOf(A0) : null;
    out.push('### A kept counters (' + aL + ', ' + A.length + ' LOOKAHEAD v LOOKAHEAD bouts; today = ' + a0L + ', the same cards in the decks, key off)\n');
    out.push('| card (owner) | today: fires a bout where it is in the deck | kept: fires a bout | bar 0.3-1.5 | played a bout today / kept | bouts it was played, kept |', '|---|---:|---:|---|---:|---:|');
    for (const c of Object.keys(OWN)) { const x = k[c], y = k0 && k0[c], v = x.fire / x.n;
      out.push('| ' + NAME[c] + ' (' + SHORT[OWN[c]] + ') | ' + (y ? f2(y.fire / y.n) : '-') + ' | ' + f2(v) + ' | ' + PF(v >= 0.3 && v <= 1.5) + ' | ' + (y ? f2(y.arm / y.n) : '-') + ' / ' + f2(x.arm / x.n) + ' | ' + p1(x.armedBouts / x.n) + '% |');
      res.push('RESULT: A ' + aL + ' ' + NAME[c] + ' -> fires ' + f2(v) + ' a bout (today ' + (y ? f2(y.fire / y.n) : '-') + ') ' + PF(v >= 0.3 && v <= 1.5)); }
    out.push('', '| owner | OFF (no cards) | today (cards, key off) | kept | kept - today | bar: gains no more than 3 |', '|---|---:|---:|---:|---:|---|');
    for (const f of ['fighter_pressure_boxer', 'fighter_kickboxer']) { const g = wA0 ? 100 * (wA[f] - wA0[f]) : NaN;
      out.push('| ' + SHORT[f] + ' | ' + (wOff ? p1(wOff[f]) : '-') + ' | ' + (wA0 ? p1(wA0[f]) : '-') + ' | ' + p1(wA[f]) + ' | ' + f2(g) + ' | ' + PF(g <= 3) + ' |');
      res.push('RESULT: A ' + aL + ' ' + SHORT[f] + ' gains ' + f2(g) + ' points (kept v today) ' + PF(g <= 3)); }
    out.push('');
  }
}
// ---- B
const bL = opt('b');
if (bL) {
  out.push('### B pair returns (solo swing: the owner v the three others, the same seeds with and without his pair card, 600 bouts an owner)\n');
  out.push('| owner | pair card | without | with | swing (points) | bar +1 to +4 | returns a bout (where played) | returns that brought a card back | ... played again in his next turn | bar >= 40% |', '|---|---|---:|---:|---:|---|---:|---:|---:|---|');
  const CARD = { boxer: 'One-Two (Jab + Cross)', kickboxer: 'Chop and Push (Low Kick + Teep)', wrestler: 'Shot and Pound (Single Leg + Ground Pound)', bjj: 'Guard Trap (Pull Guard + Armbar)' };
  const sc = (r) => (r.winner === r.ownerSeat ? 1 : r.winner < 0 ? 0.5 : 0);
  for (const f of ['boxer', 'kickboxer', 'wrestler', 'bjj']) {
    const w0 = L('swing_ri_OFF_' + f), w1 = L('swing_' + bL + '_' + f);
    if (!w0.length || !w1.length) continue;
    const a = w0.reduce((s, r) => s + sc(r), 0) / w0.length, b = w1.reduce((s, r) => s + sc(r), 0) / w1.length, sw = 100 * (b - a);
    let ret = 0, back = 0, again = 0, played = 0;
    for (const r of w1) { const p = r.ownerSeat, x = r.ri.pair[p]; ret += x[0]; back += x[3] || 0; again += x[2]; if (x[0]) played++; }
    const share = again / Math.max(1, back);
    out.push('| ' + f + ' | ' + CARD[f] + ' | ' + p1(a) + ' | ' + p1(b) + ' | ' + f2(sw) + ' | ' + PF(sw >= 1 && sw <= 4) + ' | ' + f2(ret / Math.max(1, played)) + ' (' + p1(played / w1.length) + '% of bouts) | ' + back + ' | ' + p1(share) + '% | ' + PF(share >= 0.4) + ' |');
    res.push('RESULT: B ' + f + ' ' + CARD[f] + ' -> swing ' + f2(sw) + ' points ' + PF(sw >= 1 && sw <= 4) + ', played again next turn ' + p1(share) + '% ' + PF(share >= 0.4));
  }
  out.push('');
}
// ---- C
const cL = opt('c');
if (cL) {
  const P = L('pairs_' + cL), prem = premium(L('prem_' + cL)), prem2 = premium(L('prem2_' + cL)), best = L('cornerbest_' + cL);
  const pk = { WATER: 0, ADVICE: 0, PLAN: 0 }, byF = {};
  for (const r of P) for (const p of [0, 1]) for (const [k, v] of Object.entries(r.ri.corner[p])) { pk[k] += v; const f = SHORT[side(r, p)]; byF[f] = byF[f] || { WATER: 0, ADVICE: 0, PLAN: 0 }; byF[f][k] += v; }
  const tot = pk.WATER + pk.ADVICE + pk.PLAN;
  out.push('### C the corner at the bell (' + cL + ')\n', '| pick | taken by the state bot | bar: no pick above 70% | the best pick (played out to the bell, ' + best.length + ' bells x 3 picks x k) | bar >= 15% |', '|---|---:|---|---:|---|');
  const bs = { WATER: 0, ADVICE: 0, PLAN: 0 };
  for (const b of best) { const m = Math.max(...Object.values(b.wins)), top = Object.keys(b.wins).filter((k) => b.wins[k] === m); for (const k of top) bs[k] += 1 / top.length; }
  for (const k of ['WATER', 'ADVICE', 'PLAN']) { const s = pk[k] / Math.max(1, tot), bb = bs[k] / Math.max(1, best.length);
    out.push('| ' + k + ' | ' + p1(s) + '% | ' + PF(s <= 0.7) + ' | ' + p1(bb) + '% | ' + PF(bb >= 0.15) + ' |');
    res.push('RESULT: C ' + k + ' -> taken ' + p1(s) + '% ' + PF(s <= 0.7) + ', best ' + p1(bb) + '% ' + PF(bb >= 0.15)); }
  const took = best.length ? best.filter((b) => { const m = Math.max(...Object.values(b.wins)); return b.wins[b.took] === m; }).length / best.length : NaN;
  out.push('', 'By fighter (WATER / ADVICE / PLAN): ' + Object.entries(byF).map(([f, v]) => f + ' ' + ['WATER', 'ADVICE', 'PLAN'].map((k) => p1(v[k] / Math.max(1, v.WATER + v.ADVICE + v.PLAN))).join(' / ')).join('; ') + '. The state bot took a best pick at ' + p1(took) + '% of the played-out bells.');
  const aw = prem2['LOOKAHEAD_CA v LOOKAHEAD_CW'], gw = prem2['LOOKAHEAD_CG v LOOKAHEAD_CW'], ag = prem2['LOOKAHEAD_CA v LOOKAHEAD_CG'], sa = prem2['LOOKAHEAD v LOOKAHEAD_CA'], rp = prem['LOOKAHEAD v LOOKAHEAD_NOREAD'];
  out.push('', '| head to head (800 bouts each, seats alternate) | strong side wins | bar |', '|---|---:|---|');
  out.push('| always ADVICE v always WATER | ' + p1(aw) + '% | ' + PF(100 * aw - 50 <= 4) + ' (no more than +4) |');
  out.push('| always GAME PLAN v always WATER | ' + p1(gw) + '% | - |', '| always ADVICE v always GAME PLAN | ' + p1(ag) + '% | - |', '| state pick v always ADVICE | ' + p1(sa) + '% | - |');
  out.push('| Read premium (LOOKAHEAD v NOREAD) | ' + f2(100 * rp - 50) + ' | ' + PF(100 * rp - 50 < 20) + ' (under 20) |', '');
  res.push('RESULT: C always-ADVICE v always-WATER ' + p1(aw) + '% ' + PF(100 * aw - 50 <= 4) + ', Read premium ' + f2(100 * rp - 50) + ' ' + PF(100 * rp - 50 < 20));
}
// ---- D
const dL = opt('d');
if (dL) {
  const P = L('pairs_' + dL), prem2 = premium(L('prem2_' + dL));
  const rep = (rows) => { let a = 0, b = 0, s = 0; for (const r of rows) for (const p of [0, 1]) { a += r.ri.rep[p][0]; b += r.ri.rep[p][1]; s += r.ri.seen[p]; } return { a, b, s, n: rows.length }; };
  const r0 = rep(off), r1 = rep(P), w1 = winOf(P), tp = 100 * prem2['LOOKAHEAD v LOOKAHEAD_SEENBLIND'] - 50;
  const bx = 'fighter_pressure_boxer', bxd = wOff ? 100 * (w1[bx] - wOff[bx]) : NaN;
  out.push('### D Seen it (' + dL + ')\n', '| bar | number | |', '|---|---:|---|');
  out.push('| thinking premium: LOOKAHEAD v the same bot blind to Seen it (' + L('prem2_' + dL).length + ' bouts) | ' + f2(tp) + ' | ' + PF(tp >= 2) + ' (+2 or more) |');
  out.push('| the Boxer overall | ' + p1(w1[bx]) + '% (OFF ' + (wOff ? p1(wOff[bx]) : '-') + ', ' + f2(bxd) + ') | ' + PF(w1[bx] >= 0.45 && w1[bx] <= 0.55 && bxd >= -3) + ' (45-55, loses no more than 3) |');
  out.push('| plays of a card that had landed unanswered on him earlier that round: before (OFF) | ' + p1(r0.a / Math.max(1, r0.b)) + '% (' + f2(r0.a / Math.max(1, r0.n)) + ' a bout) | - |');
  out.push('| ... after (Seen it) | ' + p1(r1.a / Math.max(1, r1.b)) + '% (' + f2(r1.a / Math.max(1, r1.n)) + ' a bout) | - |');
  out.push('| cards shown face up by Seen it, a bout | ' + f2(r1.s / Math.max(1, r1.n)) + ' | - |', '');
  res.push('RESULT: D thinking premium ' + f2(tp) + ' ' + PF(tp >= 2) + ', Boxer ' + p1(w1[bx]) + '% (' + f2(bxd) + ') ' + PF(w1[bx] >= 0.45 && w1[bx] <= 0.55 && bxd >= -3) + ', repeats ' + p1(r0.a / Math.max(1, r0.b)) + '% -> ' + p1(r1.a / Math.max(1, r1.b)) + '%, shown ' + f2(r1.s / Math.max(1, r1.n)) + ' a bout');
}
console.log(out.concat(res).join('\n'));
