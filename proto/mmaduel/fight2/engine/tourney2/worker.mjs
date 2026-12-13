// Extended lane only for fixed plans and sequential run policies. Standard bouts use lab.mjs unchanged.
import { isMainThread, parentPort, workerData } from 'node:worker_threads';
import { bout } from '../sim.mjs';
import { fighter } from '../builds.mjs';
import * as bots from '../bots.mjs';
import { PLANS } from './plans.mjs';
import { BASE, PLAIN, side, laneRows, measure, pct, args, save, last } from './common.mjs';

export function play(j) {
  const { a, b, A, B, i, rules, pa = 'think', pb = 'think' } = j;
  const x = fighter(a, A), y = fighter(b, B), swap = i % 2, [p, q] = swap ? [y, x] : [x, y], [m, n] = swap ? [b, a] : [a, b];
  const f = name => PLANS[name] || bots[name] || (() => { throw new Error('unknown bot ' + name); });
  const s = bout(m, n, BASE + (i >> 1), f(swap ? pb : pa), f(swap ? pa : pb), { da: p.deck, db: q.deck, aa: p.attrs, ab: q.attrs, ka: p.perks, kb: q.perks, rules });
  const raw = s.log[0].first, first = s.over.w === null ? null : s.over.w === raw, starter = swap ? side(raw) : raw;
  if (swap) { s.over.w = side(s.over.w); for (const e of s.log) e.w = side(e.w); }
  return { first, starter, over: s.over, log: s.log.filter(e => ['end', 'play', 'hit', 'ground', 'down'].includes(e.t)) };
}
if (!isMainThread) {
  for (const j of workerData) {
    if (j.kind === 'run') { const { simulateRun } = await import('./run_played.mjs'); parentPort.postMessage({ row: j.row, s: simulateRun(j) }); }
    else parentPort.postMessage({ row: j.row, s: play(j) });
  }
} else if (process.argv[1]?.replace(/\\/g, '/').endsWith('/worker.mjs')) {
  const q = args(100), rows = [{ kind: 'bout', a: 'bjj', b: 'wres', A: PLAIN, B: PLAIN, pa: 'grounder', pb: 'think' }];
  const data = await laneRows(rows, q.n, { ...q, which: 'worker' }), m = measure(data[0]);
  await save(q.out || `results/worker-${q.n}.json`, { n: q.n, seed: q.seed, result: m });
  console.log(`worker: grounder BJJ vs thinking plain Wrestler ${pct(m)}; ${m.n} bouts`);
  last('worker', `${m.n} bouts; extended lane terminated; no engine edits`);
}
