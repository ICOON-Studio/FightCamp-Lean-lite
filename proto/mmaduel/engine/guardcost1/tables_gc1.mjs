// GUARDCOST1 tables from MMA_ROWS. Raw JSONL rows stay in ignored scratch storage; only these tables are committed.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { measureD2, gateTable, leverTable, fighterLine } from '../v14/tables14.mjs';
import { planTable, load, FIGHTERS, SHORT, pct } from '../v11/report.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ENGINE = dirname(HERE), ROOT = join(ENGINE, '..', '..', '..');
const ROWS = process.env.MMA_ROWS || join(ROOT, '.cache', 'guardcost1', 'rows');
const OUT = join(ROOT, 'docs', 'guardcost1');
const PATH = (mode, nm) => join(ROWS, mode + '_' + nm + '.jsonl');
const pct1 = (x) => (100 * x).toFixed(1);
const shortArm = (nm) => nm.replace(/^gc1_/, '');
const total = (xs) => xs.reduce((a, b) => a + b, 0);

export function guardSummary(nm) {
  const rows = load(PATH('pairs', nm));
  const by = Object.fromEntries(FIGHTERS.map((f) => [f, { bouts: 0, defTurns: 0, guardTurns: 0, sets: 0, offered: 0, best: 0, windows: 0, dmg: 0, ctrl: 0, paid: 0, due: 0, stuckES: 0, zero: 0, starts: 0 }]));
  let dmgTotal = 0, ctrlTotal = 0, paidTotal = 0, dueTotal = 0, stuckTotal = 0, zeroTotal = 0, turnsTotal = 0;
  for (const r of rows) {
    for (const [p, f] of [[0, r.fa], [1, r.fb]]) {
      const x = by[f], g = r.gc;
      x.bouts++; x.defTurns += g.defenseTurns[p]; x.guardTurns += g.guardTurns[p]; x.sets += g.guardSets[p];
      x.offered += g.guardOffered[p]; x.best += g.guardBest[p]; x.windows += g.guardWindows[p];
      x.dmg += g.damageSoaked[p]; x.ctrl += g.controlSoaked[p]; x.paid += g.feePaid[p]; x.due += g.feeDue[p];
      x.stuckES += g.stuckES[p]; x.zero += g.zeroBreathNoAttack[p]; x.starts += g.starts[p];
      dmgTotal += g.damageSoaked[p]; ctrlTotal += g.controlSoaked[p]; paidTotal += g.feePaid[p]; dueTotal += g.feeDue[p];
      stuckTotal += g.stuckES[p]; zeroTotal += g.zeroBreathNoAttack[p]; turnsTotal += g.starts[p];
    }
  }
  return { n: rows.length, by, dmgBout: dmgTotal / Math.max(1, rows.length), ctrlBout: ctrlTotal / Math.max(1, rows.length),
    paidBout: paidTotal / Math.max(1, rows.length), dueBout: dueTotal / Math.max(1, rows.length),
    stuckES: stuckTotal / Math.max(1, turnsTotal), stuckTotal, zero: zeroTotal / Math.max(1, turnsTotal), zeroTotal, turnsTotal };
}
function bestPlans(rows, exclude = []) {
  const t = planTable(rows), plans = Object.entries(t).filter(([p]) => !exclude.includes(p));
  const byF = {};
  for (const f of FIGHTERS) {
    const order = (a, b) => (Number.isFinite(b[1][f]) ? b[1][f] : -Infinity) - (Number.isFinite(a[1][f]) ? a[1][f] : -Infinity);
    const all = plans.filter(([p]) => p.split('/')[1] !== 'GUARD' || p.includes('/GUARD/')).sort(order)[0];
    const guard = plans.filter(([p]) => p.split('/')[1] === 'GUARD').sort(order)[0];
    byF[f] = { all, guard };
  }
  return { byF, t, count: Object.keys(t).length };
}
function fixedPlanRows(nm) {
  const gridRows = load(PATH('grid', nm)), grid = bestPlans(gridRows, ['LOOKAHEAD', 'GREEDY', 'LOOKAHEAD_NOREAD']);
  const topRows = load(PATH('top', nm)), top = planTable(topRows);
  const plans = Object.keys(grid.t), guardN = plans.filter((p) => p.split('/')[1] === 'GUARD').length;
  const o = ['| fighter | best fixed plan (full grid) | win share | best always-Guard plan (full grid) | win share | Guard gap to best | best plan is always Guard? | Guard plans / all grid plans |',
    '|---|---|---:|---|---:|---:|---|---:|'];
  for (const f of FIGHTERS) {
    const a = grid.byF[f].all, g = grid.byF[f].guard;
    o.push('| ' + SHORT[f] + ' | ' + (a ? a[0] : '-') + ' | ' + (a ? pct(a[1][f]) : '-') + ' | ' + (g ? g[0] : '-') + ' | ' + (g ? pct(g[1][f]) : '-')
      + ' | ' + (a && g ? (100 * (a[1][f] - g[1][f])).toFixed(1) + ' pp' : '-') + ' | ' + (a && g && a[0] === g[0] ? 'yes' : 'no') + ' | ' + guardN + '/' + plans.length + ' |');
  }
  const picks = Object.keys(top), pickedGuard = picks.filter((p) => p.split('/')[1] === 'GUARD').length;
  o.push('', 'Counts: grid ' + gridRows.length + ' bouts over ' + grid.count + ' plans (' + (gridRows.length / Math.max(1, grid.count)).toFixed(0) + ' bouts/plan total; 25 per plan/deck); selected fresh-seed rerun ' + topRows.length + ' bouts over ' + picks.length + ' picked plans (' + (topRows.length / Math.max(1, picks.length)).toFixed(0) + ' per plan total; 100 per plan/deck), including ' + pickedGuard + ' always-Guard plans.');
  const topPt = planTable(topRows), pickedBest = Object.entries(topPt).filter(([p]) => !['LOOKAHEAD', 'GREEDY', 'LOOKAHEAD_NOREAD'].includes(p)).map(([p, v]) => [p, Math.max(...FIGHTERS.map((f) => v[f]))]).sort((a, b) => b[1] - a[1])[0];
  const pickedGuardBest = Object.entries(topPt).filter(([p]) => p.split('/')[1] === 'GUARD').map(([p, v]) => [p, Math.max(...FIGHTERS.map((f) => v[f]))]).sort((a, b) => b[1] - a[1])[0];
  if (pickedBest) o.push('Fresh-seed selected-plan check: best ' + pickedBest[0] + ' ' + pct(pickedBest[1]) + '%; best always-Guard ' + (pickedGuardBest ? pickedGuardBest[0] + ' ' + pct(pickedGuardBest[1]) + '%' : 'not selected') + '.');
  return o.join('\n');
}
function guardTable(names) {
  const o = ['| ruleset / arm | fighter | Guard turns / defense turns | LOOKAHEAD Guard-best / legal Guard windows | Guard sets / fighter bouts | strike damage soaked / fighter bout | control soaked / fighter bout | breath paid / due per fighter bout | E+S stuck / own turns | zero-breath/no-attack / own turns |',
    '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|'];
  for (const nm of names) {
    const s = guardSummary(nm);
    for (const f of FIGHTERS) {
      const x = s.by[f], fBouts = Math.max(1, x.bouts);
      o.push('| ' + shortArm(nm) + ' | ' + SHORT[f] + ' | ' + x.guardTurns + '/' + x.defTurns + ' (' + pct1(x.guardTurns / Math.max(1, x.defTurns)) + '%) | '
        + x.best + '/' + x.offered + ' (' + pct1(x.best / Math.max(1, x.offered)) + '%) | ' + x.sets + '/' + x.bouts + ' (' + (x.sets / fBouts).toFixed(2) + ') | '
        + (x.dmg / fBouts).toFixed(2) + ' | ' + (x.ctrl / fBouts).toFixed(2) + ' | ' + (x.paid / fBouts).toFixed(2) + ' / ' + (x.due / fBouts).toFixed(2) + ' | '
        + x.stuckES + '/' + x.starts + ' (' + pct1(x.stuckES / Math.max(1, x.starts)) + '%) | ' + x.zero + '/' + x.starts + ' (' + pct1(x.zero / Math.max(1, x.starts)) + '%) |');
    }
    o.push('| ' + shortArm(nm) + ' | both | - | ' + total(FIGHTERS.map((f) => s.by[f].best)) + '/' + total(FIGHTERS.map((f) => s.by[f].offered)) + ' | '
      + total(FIGHTERS.map((f) => s.by[f].sets)) + '/' + total(FIGHTERS.map((f) => s.by[f].bouts)) + ' | ' + s.dmgBout.toFixed(2) + ' | ' + s.ctrlBout.toFixed(2) + ' | '
      + s.paidBout.toFixed(2) + ' / ' + s.dueBout.toFixed(2) + ' | ' + s.stuckTotal + '/' + s.turnsTotal + ' (' + pct1(s.stuckES) + '%) | '
      + s.zeroTotal + '/' + s.turnsTotal + ' (' + pct1(s.zero) + '%) |');
  }
  return o.join('\n');
}
function userBars(measures) {
  const byName = new Map(measures.map((x) => [x.nm, x]));
  const output = ['| ruleset / arm | pairs / premium / grid / top bouts | fighter win shares (Δ pp vs same-ruleset G0) | max fighter movement | LOOKAHEAD v GREEDY thinking premium (premium bouts) | Δ vs G0 | finishes (pairs) | max fighter E+S stuck (activation count) | max fighter zero-breath/no-attack | Guard 15–50% by fighter | fixed-plan gate | movement gate | thinking gate | stuck gate (<4%) | finish gate (≤60%) | Guard-use gate | all requested bars |',
    '|---|---:|---|---:|---:|---:|---:|---:|---:|---|---|---|---|---|---|---|'];
  for (const x of measures) {
    const nm = x.nm, [ruleset, arm] = nm.replace(/^gc1_/, '').split('_'), base = byName.get('gc1_' + ruleset + '_G0');
    const s = guardSummary(nm), win = x.g.ft.win;
    const deltas = FIGHTERS.map((f) => 100 * (win[f] - (base ? base.g.ft.win[f] : win[f])));
    const move = Math.max(...deltas.map(Math.abs)), premium = 100 * x.lg - 50, basePremium = base ? 100 * base.lg - 50 : premium, premiumDelta = premium - basePremium;
    const stuck = Math.max(...FIGHTERS.map((f) => 100 * s.by[f].stuckES / Math.max(1, s.by[f].starts)));
    const zero = Math.max(...FIGHTERS.map((f) => 100 * s.by[f].zero / Math.max(1, s.by[f].starts)));
    const guardRate = FIGHTERS.map((f) => s.by[f].guardTurns / Math.max(1, s.by[f].defTurns));
    const guardPass = guardRate.every((v) => v >= 0.15 && v <= 0.50);
    const planPass = x.g.bp.worst <= 0.60, movementPass = move <= 3 + 1e-9, thinkingPass = premiumDelta >= -1e-9;
    const stuckPass = stuck < 4, finishPass = x.g.fin.finish <= 0.60, allPass = guardPass && planPass && movementPass && thinkingPass && stuckPass && finishPass;
    const counts = x.n + ' / ' + x.R.prem.length + ' / ' + x.R.grid.length + ' / ' + x.R.top.length;
    const shares = FIGHTERS.map((f, i) => SHORT[f] + ' ' + pct(win[f]) + '% (' + (deltas[i] >= 0 ? '+' : '') + deltas[i].toFixed(1) + ')').join('; ');
    const gShare = FIGHTERS.map((f, i) => SHORT[f] + ' ' + pct1(guardRate[i]) + '%').join('; ');
    const status = (v) => v ? 'PASS' : 'FAIL';
    output.push('| ' + shortArm(nm) + ' | ' + counts + ' | ' + shares + ' | ' + move.toFixed(1) + ' pp | ' + premium.toFixed(1) + ' pp | '
      + (premiumDelta >= 0 ? '+' : '') + premiumDelta.toFixed(1) + ' pp | ' + pct(x.g.fin.finish) + '% | ' + stuck.toFixed(2) + '% | ' + zero.toFixed(2) + '% | '
      + gShare + ' | ' + status(planPass) + ' (' + pct(x.g.bp.worst) + '%) | ' + status(movementPass) + ' | ' + status(thinkingPass) + ' | '
      + status(stuckPass) + ' | ' + status(finishPass) + ' | ' + status(guardPass) + ' | **' + status(allPass) + '** |');
  }
  return output.join('\n');
}

export function writeTables(names) {
  mkdirSync(OUT, { recursive: true });
  const ms = names.map((nm) => {
    const m = measureD2(nm);
    if (!m) throw new Error('missing GUARDCOST1 rows for ' + nm + ' under ' + ROWS);
    return m;
  });
  const samples = ms.map((m) => {
    const gs = guardSummary(m.nm), grid = load(PATH('grid', m.nm)), top = load(PATH('top', m.nm));
    return m.nm + ': pairs ' + m.R.pairs.length + ', premium ' + m.R.prem.length + ', grid ' + grid.length + ', selected top ' + top.length + ', pair turns ' + gs.turnsTotal;
  });
  const out = ['# GUARDCOST1 tables', '',
    'Rulesets: LIVE 1.9 is KD20 `CTL`; TEST 2.1 is the page loader composition BRM + SND + FLS + BRE + `test21.json`. G0/G1/G2 are run independently. Exact samples: ' + samples.join('; ') + '.',
    'KD20 release-gate and READCARD1 bar calculations use pairs, premium rows, and selected-top rows as in `v14/tables14.mjs`; the fixed-plan gate is evaluated on the fresh selected-top sample. The full-grid comparison below uses 25 bouts per plan/deck; selected plans use 100 fresh-seed bouts per plan/deck. Guard use, best-answer counts, soaked damage, and stuck-turn percentages use the pair rows only.',
    '', '## Ten KD20 gates, side by side', '', gateTable(ms), '', '## READCARD1 seven-bar result', '', leverTable(ms), '',
    '## User bars against G0 (per-fighter movement; LOOKAHEAD vs GREEDY thinking premium)', '', userBars(ms), '',
    'Guard-use gate is per fighter: Guard turns / defensive turns must be 15–50%. Stuck is reported two ways: DEADTURN2 E+S (EMPTY + SINGLE) is the historical stuck-turn bar; zero-breath/no-attack separately counts own activations that start at 0 stamina with no legal attack. The trial stop is 8% for either measure per fighter.',
    '', '## Guard use, LOOKAHEAD Guard-best choices, pools, breath and stuck turns', '', guardTable(names), '',
    '## Fixed plans: all-grid best and the always-Guard share', ''];
  for (const nm of names) out.push('### ' + shortArm(nm), '', fixedPlanRows(nm), '');
  out.push('## Exact `RESULT:` summaries');
  for (const m of ms) {
    const gs = guardSummary(m.nm), top = load(PATH('top', m.nm)), grid = load(PATH('grid', m.nm));
    const premium = (100 * m.rp - 50).toFixed(1), thinking = (100 * m.lg - 50).toFixed(1), finish = (100 * m.g.fin.finish).toFixed(1);
    out.push('RESULT: ' + m.nm + ' -> pairs ' + m.R.pairs.length + ', premium ' + m.R.prem.length + ', grid ' + grid.length + ', selected-top ' + top.length
      + ', ten KD20 gates ' + m.g.nPass + '/' + m.g.nGates + ', READCARD1 bar ' + m.nBar + '/7, Read premium ' + premium + ' pp, thinking premium LOOKAHEAD v GREEDY ' + thinking + ' pp'
      + ', finishes ' + finish + '% (' + m.R.pairs.length + ' pairs), Guard strike damage ' + gs.dmgBout.toFixed(2) + '/bout (' + m.R.pairs.length + ' pairs), E+S stuck ' + pct1(gs.stuckES) + '% (' + gs.stuckTotal + '/' + gs.turnsTotal + ' activations), zero-breath/no-attack ' + pct1(gs.zero) + '% (' + gs.zeroTotal + '/' + gs.turnsTotal + ' activations)');
  }
  const file = join(OUT, 'tables.md'); writeFileSync(file, out.join('\n') + '\n'); return file;
}

if (process.argv[1] && process.argv[1].endsWith('tables_gc1.mjs')) {
  const names = process.argv[2] ? process.argv[2].split(',') : [];
  if (!names.length) throw new Error('usage: node guardcost1/tables_gc1.mjs gc1_LIVE19_G0,...');
  console.log(writeTables(names));
}
