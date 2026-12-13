// 6. Round-1 starter from the same ladder seeds; no reroll, no extra bouts when the ladder is present.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { HERE, args, save, fmt, pct, ci, last } from './common.mjs';
import { ladder } from './ladder.mjs';

export async function first(n, opt = {}) {
  let rows;
  try { const file = opt.baseline || path.join(HERE, 'results', `ladder-${n}.json`), x = JSON.parse(await readFile(file, 'utf8')); if (x.seed === (opt.seed || 1000) && x.n === n) rows = x.rows; } catch {}
  if (!rows) rows = await ladder(n, opt);
  return rows.filter(r => r.level === 0 || r.level === 3).map(r => ({ pair: r.pair, level: r.level, n: r.n, first: r.first, gap: r.first.decidedRate - 50 }));
}
if (process.argv[1]?.replace(/\\/g, '/').endsWith('/first.mjs')) {
  const q = args(), rows = await first(q.n, q);
  console.log('Population: same six distinct pairings as ladder; plain/current level 4; thinking/thinking; seeds and corners shared. Starter wins among decisive bouts; draws half is shown separately.');
  for (const r of rows) console.log(`${r.level ? 'L4' : 'P '} ${r.pair.padEnd(10)} decisive ${fmt(r.first.decidedRate)}±${fmt(r.first.decidedCI.plus)} (${r.first.decided}/${r.n}) all ${pct(r.first)} corners ${r.first.corners.A}/${r.first.corners.B} gap ${fmt(r.gap)}`);
  for (const level of [0, 3]) { const rs = rows.filter(r => r.level === level), w = rs.reduce((a, r) => a + r.first.wins, 0), d = rs.reduce((a, r) => a + r.first.decided, 0); console.log(`${level ? 'L4' : 'P '} field ${fmt(100 * w / d)}±${fmt(ci(w, d).plus)} (${d})`); }
  await save(q.out || `results/first-${q.n}.json`, { n: q.n, seed: q.seed, rows });
  const bad = rows.filter(r => r.first.decidedRate === 0 || r.first.decidedRate === 100); if (bad.length) console.log('TRIAL EXTREMES: ' + bad.map(r => `${r.level}:${r.pair}`).join(', '));
  last('first', `${rows.length} cells; n=${q.n}; ${bad.length} extreme cells; ladder seeds reused`);
}
