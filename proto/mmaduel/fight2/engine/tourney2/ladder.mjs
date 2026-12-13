// 1. Six distinct pairings, each at the same rung(art,i); lab.mjs supplies the worker and exact matrix control.
import { PAIRS, PLAIN, BUILDS, rung, laneRows, measure, args, save, counts, pct, fmt, last, pairName } from './common.mjs';
import { sum } from '../sim.mjs';

export function ladderRows() {
  return [0, 1, 2, 3].flatMap(level => PAIRS.map(([a, b]) => ({ a, b, level, A: rung(a, level), B: rung(b, level) })));
}
export async function ladder(n, opt = {}) {
  const rows = ladderRows(), data = await laneRows(rows, n, opt);
  return rows.map((r, i) => ({ ...r, pair: pairName(r.a, r.b), ...measure(data[i]), matrix: (() => { const x = sum(data[i]); return { winA: x.winA, winB: x.winB, turns: x.turns, idle: x.idle, how: x.how }; })() }));
}
export function printLadder(rows) {
  console.log('Population: four distinct styles; same rung both sides; thinking/ thinking; sides swapped; paired seeds. A = first named. Draw = half.');
  console.log('level pair         A% ±95       tap/KO/pts/draw %   turns  idle%  idle A/B per bout');
  for (const r of rows) console.log(`${r.level + 1}  ${r.pair.padEnd(12)} ${pct(r).padEnd(14)} ${counts(r.how, r.n).padEnd(20)} ${fmt(r.turns)}   ${fmt(r.idlePct)}    ${fmt(r.idleA)}/${fmt(r.idleB)}`);
}
if (process.argv[1]?.replace(/\\/g, '/').endsWith('/ladder.mjs')) {
  const q = args(), rows = await ladder(q.n, q); printLadder(rows);
  await save(q.out || `results/ladder-${q.n}.json`, { n: q.n, seed: q.seed, rules: q.rules, rows });
  const bad = rows.filter(r => r.rate === 0 || r.rate === 100); if (bad.length) console.log('TRIAL EXTREMES: ' + bad.map(r => `${r.level + 1}:${r.pair}`).join(', '));
  last('ladder', `${rows.length} cells; n=${q.n}; ${q.seed}+floor(i/2); ${bad.length} extreme cells; ${rows.filter(r => r.level === 0 || r.level === 3).length} plain/level-4 matrix controls`);
}
