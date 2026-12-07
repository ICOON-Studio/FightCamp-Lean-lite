// SIGNATURE1 tables: node v15s/tables15.mjs <label,label,...> [--plans]   (MMA_ROWS = the rows folder)
// The READCARD1 bar + release gates (v14/tables14.mjs measure) + the SIGNATURE1 bar: each meter matters (mirror: his meter on
// beats himself with it off by 5+ points) and pays in 40%+ of his bouts; meter rows (highest value, pays a bout by kind).
import { join } from 'node:path';
import { existsSync } from 'node:fs';
import { measure, leverTable, gateTable, fighterLine, planBlock } from '../v14/tables14.mjs';
import { load, FIGHTERS, SHORT, pct, planTable, premium } from '../v11/report.mjs';

const D = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/SIGNATURE1';
const sc = (r, p) => (r.winner === p ? 1 : r.winner < 0 ? 0.5 : 0);
export const STYLE = { fighter_pressure_boxer: 'COMBO', fighter_kickboxer: 'CHOP', fighter_chain_wrestler: 'CONTROL', fighter_bjj_technician: 'THREAT' };
// mirror rows: the on-seat's score per fighter
export function mirror(nm) {
  const f = join(D, 'mirror_' + nm + '.jsonl');
  if (!existsSync(f)) return null;
  const rows = load(f), out = {};
  for (const x of FIGHTERS) {
    const R = rows.filter((r) => r.fa === x);
    if (!R.length) continue;
    const on = R.reduce((a, r) => a + sc(r, r.onSeat), 0) / R.length;
    const pays = R.filter((r) => r.mPaid[r.onSeat] > 0).length / R.length;
    out[x] = { n: R.length, on, pays, fin: R.filter((r) => !['DECISION', 'DRAW'].includes(r.method)).length / R.length };
  }
  return out;
}
// meter rows from the LOOKAHEAD v LOOKAHEAD pairs: per fighter with a meter on, the share of bouts it paid, its mean highest
// value, pays a bout by kind, and the Chop + LIMPING stack count
export function meters(m) {
  const out = {};
  for (const x of FIGHTERS) {
    const seats = [];
    for (const r of m.R.pairs) for (const p of [0, 1]) if ((p ? r.fb : r.fa) === x && r.mk && r.mk[p]) seats.push([r, p]);
    if (!seats.length) continue;
    const by = {};
    for (const [r, p] of seats) for (const [k, v] of Object.entries(r.mPay[p])) by[k] = (by[k] || 0) + v;
    out[x] = { n: seats.length, reach: seats.filter(([r, p]) => r.mPaid[p] > 0).length / seats.length, max: seats.reduce((a, [r, p]) => a + r.mMax[p], 0) / seats.length,
      full: seats.filter(([r, p]) => r.mMax[p] >= (r.mCap ? r.mCap[p] : 3)).length / seats.length, by: Object.fromEntries(Object.entries(by).map(([k, v]) => [k, v / seats.length])),
      limp: m.R.pairs.reduce((a, r) => a + (r.chopLimp || 0), 0) / m.R.pairs.length };
  }
  return out;
}
export function sigTable(names) {
  const o = ['| arm | fighter | meter on v off (mirror) >= 55 | pays in >= 40% of his bouts (pairs) | reaches the cap | mean highest | pays a bout, by kind | Chop+LIMPING steps a bout |', '|---|---|---:|---:|---:|---:|---|---:|'];
  for (const nm of names) {
    const mi = mirror(nm) || {}, m = measure(nm), me = m ? meters(m) : {};
    for (const x of FIGHTERS) {
      if (!mi[x] && !me[x]) continue;
      const a = mi[x], b = me[x];
      o.push('| ' + nm + ' | ' + SHORT[x] + ' ' + STYLE[x] + ' | ' + (a ? (a.on >= 0.55 ? 'ok ' : 'X ') + pct(a.on) : '-') + ' | ' + (b ? (b.reach >= 0.4 ? 'ok ' : 'X ') + pct(b.reach) : a ? '(mirror ' + pct(a.pays) + ')' : '-')
        + ' | ' + (b ? pct(b.full) : '-') + ' | ' + (b ? b.max.toFixed(2) : '-') + ' | ' + (b ? Object.entries(b.by).map(([k, v]) => k + ' ' + v.toFixed(2)).join(', ') : '-') + ' | ' + (b && STYLE[x] === 'CHOP' ? b.limp.toFixed(3) : '') + ' |');
    }
  }
  return o.join('\n');
}
// paired meter value: the on-seat score on an arm minus the on-seat score of the meters-off control on the same mirror seeds
export function pairedTable(nm, ctl) {
  const a = mirror(nm), b = mirror(ctl), o = ['| fighter | meter | n | his meter on v himself off | the same seeds, meters off (control) | meter value (paired) | meter value (raw: on - 50) | pays in the mirror | finishes in the mirror |', '|---|---|---:|---:|---:|---:|---:|---:|---:|'];
  for (const x of FIGHTERS) if (a && a[x]) o.push('| ' + SHORT[x] + ' | ' + STYLE[x] + ' | ' + a[x].n + ' | ' + pct(a[x].on) + ' | ' + (b && b[x] ? pct(b[x].on) : '-') + ' | ' + (b && b[x] ? (100 * (a[x].on - b[x].on)).toFixed(1) : '-') + ' | ' + (100 * a[x].on - 50).toFixed(1) + ' | ' + pct(a[x].pays) + ' | ' + pct(a[x].fin) + ' |');
  return o.join('\n');
}
function extraFinal(nm) {
  const m = measure(nm), out = [], F3 = String.fromCharCode(96).repeat(3);
  if (m.R.grid.length) {
    const gt = planTable(m.R.grid);
    out.push('\n## The whole fixed grid on ' + nm + ' (' + Object.keys(gt).length + ' plans, n=50 a deck v LOOKAHEAD; the 20 best by their best deck)\n', F3);
    for (const [name, v] of Object.entries(gt).sort((a, b) => Math.max(...Object.values(b[1])) - Math.max(...Object.values(a[1]))).slice(0, 20)) out.push(name.padEnd(24) + FIGHTERS.map((f) => SHORT[f] + ' ' + pct(v[f])).join('  ') + '  max ' + pct(Math.max(...Object.values(v))));
    out.push(F3);
  }
  if (m.R.pol.length) {
    const by = {};
    for (const r of m.R.pol) (by[r.pol] = by[r.pol] || []).push(r);
    out.push('\n## Policies on ' + nm + ' (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; the policy seat)\n', '| policy | score v LOOKAHEAD | Reads spent a bout | his meter paid in | his meter highest |', '|---|---:|---:|---:|---:|');
    for (const [k, rows] of Object.entries(by)) {
      const S = (r) => r.strongSeat, n = rows.length, av = (fn) => rows.reduce((a, r) => a + fn(r), 0) / n;
      out.push('| ' + k + ' | ' + pct(av((r) => (r.winner === S(r) ? 1 : r.winner < 0 ? 0.5 : 0))) + ' | ' + av((r) => r.reads[S(r)]).toFixed(2) + ' | ' + pct(av((r) => (r.mPaid[S(r)] > 0 ? 1 : 0))) + ' | ' + av((r) => r.mMax[S(r)]).toFixed(2) + ' |');
    }
  }
  const pr = premium(m.R.prem);
  out.push('\n## Skill rows on ' + nm + ' (seats swapped, 16 pairings x n=50; the first bot\'s score)\n', '| row | score |', '|---|---:|', ...Object.entries(pr).map(([k, v]) => '| ' + k + ' | ' + pct(v) + ' |'));
  return out.join('\n');
}
if (process.argv[1] && process.argv[1].endsWith('tables15.mjs') && process.argv[2] === '--final') {
  const nm = process.argv[3] || 'FINAL15', ctl = process.argv[4] || 'V14M', m = measure(nm), out = [];
  out.push('## Release gates and the bars on ' + nm + '\n', gateTable([m]), '\n## The bar row\n', leverTable([m]), '\n## Fighters (row v column)\n', '- ' + fighterLine(m));
  out.push('\n## The meters: each style v himself, his meter on in one seat (mirror, seats alternated)\n', pairedTable(nm, ctl), '\n\n## The meters in the four-fighter pairs\n', sigTable([nm]));
  if (m.R.top.length) out.push('\n## The picked plans re-run on fresh seeds (n=300 a deck v LOOKAHEAD)\n', planBlock(m, m.R.top));
  out.push(extraFinal(nm));
  console.log(out.join('\n'));
} else if (process.argv[1] && process.argv[1].endsWith('tables15.mjs')) {
  const names = process.argv[2].split(',');
  const ms = names.map(measure).filter(Boolean), out = [];
  if (ms.length) {
    out.push('### Bar (READCARD1 bar + release gates; rows ' + D + ')\n', leverTable(ms));
    out.push('\n### Release gates side by side\n', gateTable(ms));
    out.push('\n### Fighters (row v column)\n', ms.map((m) => '- ' + fighterLine(m)).join('\n'));
  }
  out.push('\n### The meters (SIGNATURE1 bar)\n', sigTable(names));
  if (process.argv.includes('--plans')) for (const m of ms) if (m.R.top.length) out.push('\n#### Fixed plans on ' + m.nm + ' (v LOOKAHEAD)\n', planBlock(m, m.R.top));
  console.log(out.join('\n'));
}
