// ANSWER2 tables: MMA_ROWS=E:/FightCamp/wt_tmp/ANSWER2 node answer2/tables_a2.mjs v14_CTL,v14_A2,... > docs/answer2/tables_<x>.md
// READCARD1's measure() (the release gates, the READCARD1 bar, plans, policies) + the ANSWER2 rows from the LOOKAHEAD v LOOKAHEAD
// pairs: answers per defended turn, second answers, and the attacker's 1st / 2nd / 3rd attack card: answered and landed.
import { measure, gateTable, leverTable, fighterLine, planBlock } from '../v14/tables14.mjs';
import { pct } from '../v11/report.mjs';

const sum = (a, f) => a.reduce((x, r) => x + f(r), 0);
export function a2Measure(nm) {
  const m = measure(nm);
  if (!m) return null;
  const P = m.R.pairs, A = (f) => sum(P, (r) => f(r.a2));
  const turns = A((a) => a.defTurns[0] + a.defTurns[1]);
  const h = [0, 1, 2].map((j) => A((a) => a.ansHist[0][j] + a.ansHist[1][j]));
  const k = [0, 1, 2].map((j) => ({ atk: A((a) => a.atk[0][j] + a.atk[1][j]), ans: A((a) => a.atkAns[0][j] + a.atkAns[1][j]), land: A((a) => a.atkLand[0][j] + a.atkLand[1][j]) }));
  const fin = m.g.fin;
  m.a2 = {
    perTurn: (h[1] + 2 * h[2]) / turns, two: h[2] / turns, zero: h[0] / turns, secondPerBout: A((a) => a.second[0] + a.second[1]) / P.length,
    secondCover: A((a) => a.secondCover[0] + a.secondCover[1]) / Math.max(1, A((a) => a.second[0] + a.second[1])),
    k, finish: fin.finish, round3: fin.round3, dec: fin.share.DECISION, draw: fin.share.DRAW,
    readsSpent: sum(P, (r) => r.reads[0] + r.reads[1]) / P.length, earned: sum(P, (r) => (r.earned ? r.earned[0] + r.earned[1] : 0)) / P.length,
    acts: sum(P, (r) => r.actNo) / P.length,
  };
  return m;
}
const f2 = (x) => (x == null || isNaN(x) ? '-' : x.toFixed(2));
export function a2Table(ms) {
  const o = ['| arm | release gates | Read premium | oracle v NOREAD | L v GREEDY (thinking) | best fixed plan (worst deck) | finishes | round 3 | decisions | draws | answers a defended turn | turns with 2 answers | second answers a bout (Basic Cover share) | Reads spent a bout | 3rd attack card: thrown a bout / answered / lands | 1st attack card lands | 2nd lands |',
    '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|---:|'];
  for (const m of ms) {
    const a = m.a2, n = m.R.pairs.length, kk = (j) => a.k[j];
    o.push('| ' + m.nm + ' | ' + m.g.nPass + '/' + m.g.nGates + ' | ' + (100 * m.rp - 50).toFixed(1) + ' | ' + pct(m.oracle) + ' | ' + pct(m.lg) + ' | ' + pct(m.worst) + ' | ' + pct(a.finish) + ' | ' + pct(a.round3) + ' | ' + pct(a.dec) + ' | ' + pct(a.draw)
      + ' | ' + f2(a.perTurn) + ' | ' + pct(a.two) + '% | ' + f2(a.secondPerBout) + ' (' + pct(a.secondCover) + '%) | ' + f2(a.readsSpent)
      + ' | ' + f2(kk(2).atk / n) + ' / ' + pct(kk(2).ans / Math.max(1, kk(2).atk)) + '% / ' + pct(kk(2).land / Math.max(1, kk(2).atk)) + '% | ' + pct(kk(0).land / Math.max(1, kk(0).atk)) + '% | ' + pct(kk(1).land / Math.max(1, kk(1).atk)) + '% |');
  }
  return o.join('\n');
}
export function policyTable(ms) {
  const pols = [...new Set(ms.flatMap((m) => m.R.pol.map((r) => r.pol)))];
  const o = ['| policy (score v LOOKAHEAD, seats swapped) | ' + ms.map((m) => m.nm).join(' | ') + ' |', '|---|' + ms.map(() => '---:').join('|') + '|'];
  for (const p of pols) o.push('| ' + p + ' | ' + ms.map((m) => { const rows = m.R.pol.filter((r) => r.pol === p); return rows.length ? pct(sum(rows, (r) => (r.winner === r.strongSeat ? 1 : r.winner < 0 ? 0.5 : 0)) / rows.length) : '-'; }).join(' | ') + ' |');
  return o.join('\n');
}
if (process.argv[1] && process.argv[1].endsWith('tables_a2.mjs')) {
  const ms = process.argv[2].split(',').map(a2Measure).filter(Boolean);
  const out = [];
  out.push('### The arms v the control (LOOKAHEAD v LOOKAHEAD pairs for the game numbers; n in the header of each file)\n', a2Table(ms));
  out.push('\n### The release gates side by side\n', gateTable(ms));
  out.push('\n### The READCARD1 bar\n', leverTable(ms));
  out.push('\n### Policies\n', policyTable(ms));
  out.push('\n### Fighters (row v column)\n', ms.map((m) => '- ' + fighterLine(m)).join('\n'));
  for (const m of ms) if (m.R.top.length) out.push('\n#### Fixed plans on ' + m.nm + ' (picked plans re-run on fresh seeds, v LOOKAHEAD)\n', planBlock(m, m.R.top));
  for (const m of ms) out.push('RESULT_ROW ' + m.nm + ' gates ' + m.g.nPass + '/' + m.g.nGates + ' finishes ' + pct(m.a2.finish) + ' premium ' + (100 * m.rp - 50).toFixed(1) + ' thinking ' + pct(m.lg));
  console.log(out.join('\n'));
}
