// COMEBACK1 tables: MMA_ROWS=E:/FightCamp/wt_tmp/COMEBACK1 node comeback1/tables_cb.mjs v15_CTL,v15_CBKA,... > docs/comeback1/tables_<x>.md
// READCARD1's measure() (the release gates, the READCARD1 bar, plans, policies) + the comeback's own numbers from the LOOKAHEAD v
// LOOKAHEAD pairs. The control has no chance; its "would have armed" moments (the same rule read off the same bars, stats_cb.mjs v / vu)
// are the baseline for how often a fighter that far behind wins anyway.
import { measure, gateTable, leverTable, fighterLine, planBlock } from '../v14/tables14.mjs';
import { pct } from '../v11/report.mjs';
import { policyTable } from '../answer2/tables_a2.mjs';
import { ARMS, TA, TB } from './arms_cb.mjs';

const sum = (a, f) => a.reduce((x, r) => x + f(r), 0);
const armOf = (nm) => ARMS[nm.split('_')[1]] || {};
// the first activation at which fighter s is "behind" by the rule of arm key (kd: T points; unlock: a zone at half)
const behindAt = (r, rule, s) => (rule.comeback === 'unlock' ? r.cb.vu[s] : r.cb.v[rule.comebackBehind][s]);
export function cbMeasure(nm, ruleFor) {
  const m = measure(nm);
  if (!m) return null;
  const P = m.R.pairs, n = P.length, rule = ruleFor || armOf(nm), live = !!armOf(nm).comeback;
  let armB = 0, fireB = 0, armF = 0, armWon = 0, fireF = 0, fireWon = 0, landF = 0, kdF = 0, robbed = 0, quiet = 0, quietWon = 0, fireNoLand = 0, fireNoLandWon = 0, landWon = 0;
  let behindF = 0, behindWon = 0, kdAll = 0, fireRound = [0, 0, 0, 0], armR = [0, 0, 0, 0];
  for (const r of P) {
    let ab = false, fb = false;
    kdAll += r.cb.kd[0] + r.cb.kd[1];
    for (const s of [0, 1]) {
      const won = r.winner === s;
      const b = behindAt(r, rule, s);
      if (b >= 0) { behindF++; if (won) behindWon++; }
      const a = live ? r.cb.arm[s] : b; // the control: the would-arm moment
      if (a < 0) continue;
      ab = true; armF++; if (won) armWon++; armR[Math.min(3, Math.ceil(a / 8))]++;
      if (!live) continue;
      if (r.cb.fire[s] > 0) {
        fb = true; fireF++; if (won) fireWon++; fireRound[Math.min(3, Math.ceil(r.cb.fireAct[s] / 8))]++;
        const hit = rule.comeback === 'kd' ? r.cb.cbkd[s] > 0 : r.cb.land[s] > 0;
        if (r.cb.land[s] > 0) landF++;
        if (r.cb.cbkd[s] > 0) kdF++;
        // robbed: the chance did its work, the firer won, and before it fired he had trailed by A's threshold or more on the bars
        // (so the other man was clearly winning) - one rule for every arm, so the unlock arm is read on the same scale
        const clear = r.cb.v[TA][s] >= 0 && r.cb.v[TA][s] <= r.cb.fireAct[s];
        if (hit) { if (won) { landWon++; if (clear) robbed++; } } else { fireNoLand++; if (won) fireNoLandWon++; }
      } else { quiet++; if (won) quietWon++; }
    }
    if (ab) armB++; if (fb) fireB++;
  }
  m.cb = { n, live, rule, armB: armB / n, fireB: fireB / n, armF, armWon: armWon / Math.max(1, armF), fireF, fireOfArmed: fireF / Math.max(1, armF), fireWon: fireWon / Math.max(1, fireF),
    landOfFired: landF / Math.max(1, fireF), kdOfFired: kdF / Math.max(1, fireF), robbed: robbed / n, quietWon: quietWon / Math.max(1, quiet), quiet,
    noLandWon: fireNoLandWon / Math.max(1, fireNoLand), landWon: landWon / Math.max(1, fireF - fireNoLand), behindWon: behindWon / Math.max(1, behindF), kdPerBout: kdAll / n,
    armR: armR.slice(1).map((x) => x / Math.max(1, armF)), fireR: fireRound.slice(1).map((x) => x / Math.max(1, fireF)),
    finish: m.g.fin.finish, round3: m.g.fin.round3, dec: m.g.fin.share.DECISION, draw: m.g.fin.share.DRAW };
  return m;
}
export function cbTable(ms) {
  const o = ['| arm | release gates | Read premium | oracle v NOREAD | L v GREEDY (thinking) | best fixed plan (worst deck) | finishes | round 3 | decisions | knockdowns a bout | arms (bouts) | fires (bouts) | fired / armed fighter | lands / KD of fired | armed fighter wins (control: would-arm) | fired: firer wins (turns) | lit, never fired: wins | robbed (bouts) |',
    '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|'];
  for (const m of ms) {
    const c = m.cb, L = c.live;
    o.push('| ' + m.nm + ' | ' + m.g.nPass + '/' + m.g.nGates + ' | ' + (100 * m.rp - 50).toFixed(1) + ' | ' + pct(m.oracle) + ' | ' + pct(m.lg) + ' | ' + pct(m.worst) + ' | ' + pct(c.finish) + ' | ' + pct(c.round3) + ' | ' + pct(c.dec) + ' | ' + c.kdPerBout.toFixed(2)
      + ' | ' + pct(c.armB) + ' | ' + (L ? pct(c.fireB) : '-') + ' | ' + (L ? pct(c.fireOfArmed) : '-') + ' | ' + (L ? pct(c.landOfFired) + ' / ' + pct(c.kdOfFired) : '-') + ' | ' + pct(c.armWon)
      + ' | ' + (L ? pct(c.fireWon) : '-') + ' | ' + (L ? pct(c.quietWon) : '-') + ' | ' + (L ? pct(c.robbed) : '-') + ' |');
  }
  return o.join('\n');
}
// the sandbag plans (grid rows, plan seat = fa): his score v LOOKAHEAD by deck
export function sandbag(m) {
  const o = [];
  for (const p of ['SANDBAG/FIRST', 'SANDBAG/LOOK', 'HEAD/FIRST/rec4', 'LOOKAHEAD']) {
    const rows = m.R.grid.filter((r) => r.plan === p);
    if (!rows.length) continue;
    const by = {};
    for (const r of rows) { const k = r.fa.replace('fighter_', ''); by[k] = by[k] || [0, 0, 0]; by[k][0]++; by[k][1] += r.winner === 0 ? 1 : r.winner < 0 ? 0.5 : 0; if (r.cb && r.cb.fire[0] > 0) by[k][2]++; }
    o.push('- ' + m.nm + ' ' + p + ': ' + Object.entries(by).map(([k, v]) => k + ' ' + pct(v[1] / v[0]) + ' (fired ' + pct(v[2] / v[0]) + ')').join(', '));
  }
  return o.join('\n');
}
if (process.argv[1] && process.argv[1].endsWith('tables_cb.mjs')) {
  const names = process.argv[2].split(',');
  // the control is read under every live arm's rule, so its would-arm baseline matches each arm's threshold
  const ms = [];
  for (const nm of names) {
    if (armOf(nm).comeback) { ms.push(cbMeasure(nm)); continue; }
    for (const [k, rule] of [['A', ARMS.CBKA], ['B', ARMS.CBKB], ['U', ARMS.CBKU]]) { const m = cbMeasure(nm, rule); if (m) { m.nm = nm + ' (as ' + k + ')'; ms.push(m); } }
  }
  const real = ms.filter(Boolean);
  const out = [];
  out.push('### The arms v the control (LOOKAHEAD v LOOKAHEAD pairs for the game and comeback numbers; thresholds A ' + TA + ', B ' + TB + ' points, U a zone at half)\n', cbTable(real));
  const uniq = real.filter((m, i) => !/\(as [BU]\)/.test(m.nm));
  out.push('\n### The release gates side by side\n', gateTable(uniq));
  out.push('\n### The READCARD1 bar\n', leverTable(uniq));
  out.push('\n### Policies\n', policyTable(uniq));
  out.push('\n### Fighters (row v column)\n', uniq.map((m) => '- ' + fighterLine(m)).join('\n'));
  out.push('\n### Sandbag plans (grid, n=25 a deck; score v LOOKAHEAD)\n', uniq.map(sandbag).filter(Boolean).join('\n'));
  out.push('\n### When it arms / fires (share of armed fighters by round of arming; of fired chances by round)\n', real.map((m) => '- ' + m.nm + ': armed in R1/R2/R3 ' + m.cb.armR.map(pct).join(' / ') + (m.cb.live ? '; fired in R1/R2/R3 ' + m.cb.fireR.map(pct).join(' / ') + '; landed-and-won ' + pct(m.cb.landWon) + ', fired-not-landed won ' + pct(m.cb.noLandWon) : '') + '; any fighter behind by the rule wins ' + pct(m.cb.behindWon)).join('\n'));
  for (const m of uniq) if (m.R.top.length) out.push('\n#### Fixed plans on ' + m.nm + ' (picked plans re-run on fresh seeds, v LOOKAHEAD)\n', planBlock(m, m.R.top));
  for (const m of real) out.push('RESULT_ROW ' + m.nm + ' gates ' + m.g.nPass + '/' + m.g.nGates + ' arms ' + pct(m.cb.armB) + ' fires ' + (m.cb.live ? pct(m.cb.fireB) : '-') + ' turns ' + (m.cb.live ? pct(m.cb.fireWon) : '-') + ' robbed ' + (m.cb.live ? pct(m.cb.robbed) : '-') + ' finishes ' + pct(m.cb.finish) + ' premium ' + (100 * m.rp - 50).toFixed(1) + ' thinking ' + pct(m.lg));
  console.log(out.join('\n'));
}
