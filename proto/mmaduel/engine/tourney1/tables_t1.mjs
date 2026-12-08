// TOURNEY1 tables: MMA_ROWS=E:/FightCamp/wt_tmp/TOURNEY1/rows node tourney1/tables_t1.mjs v15_CTL,v15_JAB,... > docs/tourney1/tables.md
// READCARD1's measure() (the release gates, the READCARD1 bar, plans) + the DEAD TURNS (dead_t1.mjs) from the LOOKAHEAD v LOOKAHEAD pairs.
import { measure, gateTable, leverTable, fighterLine } from '../v14/tables14.mjs';
import { pct } from '../v11/report.mjs';

const F = ['pressure_boxer', 'kickboxer', 'chain_wrestler', 'bjj_technician'];
export function deadOf(rows) {
  const t = { turns: 0, dead: 0, zero: 0, nochoice: 0, f: {}, ground: [0, 0], standing: [0, 0], bouts: rows.length };
  for (const r of rows) {
    const d = r.dt;
    for (const s of [0, 1]) { t.turns += d.turns[s]; t.dead += d.dead[s]; t.zero += d.zero[s]; t.nochoice += d.nochoice[s]; }
    for (const [k, [n, dd]] of Object.entries(d.where)) {
      const [f, p] = k.split('|'), x = t.f[f] || (t.f[f] = [0, 0]); x[0] += n; x[1] += dd;
      const g = /^STANDING|CLINCH/.test(p) ? t.standing : t.ground; g[0] += n; g[1] += dd;
    }
  }
  return { ...t, rate: t.dead / t.turns, zeroRate: t.zero / t.turns, noChoice: t.nochoice / t.turns, perBout: t.dead / t.bouts,
    byF: Object.fromEntries(F.map((f) => [f, t.f[f] ? t.f[f][1] / t.f[f][0] : NaN])), gRate: t.ground[1] / t.ground[0], sRate: t.standing[1] / t.standing[0] };
}
export function deadTable(ms) {
  const o = ['| arm | dead turns (0-1 attacks) | a bout | no attack at all | <= 1 card of any kind | standing / clinch | ground | ' + F.map((f) => f.split('_').pop()).join(' | ') + ' | release gates | finishes | Read premium | L v GREEDY |',
    '|---|---:|---:|---:|---:|---:|---:|' + F.map(() => '---:').join('|') + '|---:|---:|---:|---:|'];
  for (const m of ms) {
    const d = m.dead;
    o.push('| ' + m.nm + ' | ' + pct(d.rate) + ' | ' + d.perBout.toFixed(1) + ' | ' + pct(d.zeroRate) + ' | ' + pct(d.noChoice) + ' | ' + pct(d.sRate) + ' | ' + pct(d.gRate) + ' | ' + F.map((f) => pct(d.byF[f])).join(' | ')
      + ' | ' + m.g.nPass + '/' + m.g.nGates + ' | ' + pct(m.g.fin.finish) + ' | ' + (100 * m.rp - 50).toFixed(1) + ' | ' + pct(m.lg) + ' |');
  }
  return o.join('\n');
}
if (process.argv[1] && process.argv[1].endsWith('tables_t1.mjs')) {
  const ms = process.argv[2].split(',').map((nm) => { const m = measure(nm); if (m) m.dead = deadOf(m.R.pairs); return m; }).filter(Boolean);
  const out = [];
  out.push('### Dead turns and the headline numbers (LOOKAHEAD v LOOKAHEAD pairs, n=300 a pairing; premium rows n=50)\n', deadTable(ms));
  out.push('\n### The release gates side by side\n', gateTable(ms));
  out.push('\n### The READCARD1 bar\n', leverTable(ms));
  out.push('\n### Fighters (row v column)\n', ms.map((m) => '- ' + fighterLine(m)).join('\n'));
  for (const m of ms) out.push('RESULT_ROW ' + m.nm + ' gates ' + m.g.nPass + '/' + m.g.nGates + ' dead ' + pct(m.dead.rate) + ' noattack ' + pct(m.dead.zeroRate) + ' finishes ' + pct(m.g.fin.finish) + ' premium ' + (100 * m.rp - 50).toFixed(1) + ' thinking ' + pct(m.lg));
  console.log(out.join('\n'));
}
