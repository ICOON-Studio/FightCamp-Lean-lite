// GRID SWEEP (S580, owner: "how can we speed up balancing with effectiveness ?"). Instead of one lever per round by hand:
// every candidate rule / attribute change is played fair v fair (the noisy look-ahead bot, both corners, every pair) on
// ALL cores at once (worker threads), every candidate on the SAME dice (bout i of a pairing always gets the same seed, so a
// difference between candidates is the change, not luck), and the candidates are ranked by the worst fighter's distance
// from 50%. Then check the top two on fresh seeds (seed=) before anything goes in.
//   node proto/twohands/tools/grid_sweep.mjs [n=10] [seed=7] [jobs=6] [tune=condition:1] [rock=off]
//        cand="base;truck.speed:5;ghost.speed:8;tune:ctrGuard:0"      ;-separated, each a ,-list of <id>.<attr>:<v> / tune:<k>:<v>
//        auto=1    adds every +-1 on every attribute of every fighter outside 45-55 in the base run
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

if (!isMainThread) {   // ---- a worker: play its share of bouts for one candidate
  const { newGame, act, POOL, TUNE, useKick } = await import('../grid_rules.mjs'), { fairAction, BOTCFG } = await import('../grid_bots.mjs');
  const { cand, base, jobs, me } = workerData; BOTCFG.info = 'none'; BOTCFG.reply = 'fair';
  if (base.kick) useKick(1); for (const [k, v] of Object.entries(base.tune)) TUNE[k] = v; for (const c of base.set) POOL[c.id].a[c.attr] = c.v; if (base.rock) TUNE.rockMode = base.rock;
  for (const c of cand.changes) { if (c.tune) TUNE[c.tune] = c.v; else POOL[c.id].a[c.attr] = c.v; }
  const ids = Object.keys(POOL), W = Object.fromEntries(ids.map((i) => [i, [0, 0]])); let t = 0, blue = 0, n = 0, ko = 0;
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let i = 0; i < base.n; i++) { if (t++ % jobs !== me) continue;
    let s = (base.seed * 2654435761 + ids.indexOf(a) * 97 + ids.indexOf(b) * 13 + i * 7919) >>> 0 || 1;   /* the same dice for this bout in every candidate */
    Math.random = () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
    const G = newGame(a, b); let h = 0; while (!G.over && h++ < 600) act(G, fairAction(G));
    for (const [k, id] of [[0, a], [1, b]]) { W[id][0] += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; } blue += G.winner === 0 ? 1 : G.winner < 0 ? 0.5 : 0; n++; if (G.how !== 'the judges') ko++; } }
  parentPort.postMessage({ W, blue, n, ko });
} else {   // ---- the main thread: candidates, workers, the ranking
  const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
  const JOBS = Math.min(+(arg.jobs || 6), os.cpus().length), base = { n: +(arg.n || 10), seed: +(arg.seed || 7), rock: arg.rock, kick: +(arg.kick || 0), tune: {}, set: [] };   /* set=iron.speed:6,ghost.cardio:6 - attribute changes in the base of every candidate (auto sweeps from there) */
  for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); base.tune[k] = +v; }
  for (const kv of (arg.set || '').split(',').filter(Boolean)) { const [ia, v] = kv.split(':'); const [id, attr] = ia.split('.'); base.set.push({ id, attr, v: +v }); }
  const parse = (txt) => ({ name: txt, changes: txt === 'base' ? [] : txt.split(',').map((c) => { const p = c.split(':'); return p[0] === 'tune' ? { tune: p[1], v: +p[2] } : { id: p[0].split('.')[0], attr: p[0].split('.')[1], v: +p[1] }; }) });
  const run = (cand) => Promise.all([...Array(JOBS).keys()].map((me) => new Promise((ok, bad) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: { cand, base, jobs: JOBS, me } }); w.on('message', ok); w.on('error', bad); })))
    .then((parts) => { const W = {}; let blue = 0, n = 0, ko = 0; for (const p of parts) { blue += p.blue; n += p.n; ko += p.ko; for (const [id, [w, m]] of Object.entries(p.W)) { W[id] ||= [0, 0]; W[id][0] += w; W[id][1] += m; } }
      const pct = Object.fromEntries(Object.entries(W).map(([id, [w, m]]) => [id, Math.round((100 * w) / m)])), dev = Object.values(pct).map((p) => Math.abs(p - 50));
      return { cand: cand.name, pct, worst: Math.max(...dev), mean: +(dev.reduce((a, b) => a + b, 0) / dev.length).toFixed(1), blue: Math.round((100 * blue) / n), stop: Math.round((100 * ko) / n), n }; });
  const t0 = Date.now(), res = [], show = (r) => console.log(`${r.cand.padEnd(34)} worst ${String(r.worst).padStart(2)}  mean ${String(r.mean).padStart(4)}  blue ${r.blue}  stop ${String(r.stop).padStart(2)}%  | ${Object.entries(r.pct).sort((a, b) => b[1] - a[1]).map(([id, p]) => `${id} ${p}`).join(', ')}`);
  console.log(`GRID_SWEEP n=${base.n} seed=${base.seed} jobs=${JOBS} set=${arg.set || '-'} tune=${arg.tune || '-'} rock=${arg.rock || '-'}`);
  const cands = (arg.cand || 'base').split(';').map((s) => s.trim()).filter(Boolean);
  if (!cands.includes('base')) cands.unshift('base');
  const r0 = await run(parse('base')); res.push(r0); show(r0);
  if (arg.auto) { const { POOL, useKick } = await import('../grid_rules.mjs'); if (base.kick) useKick(1); for (const c of base.set) POOL[c.id].a[c.attr] = c.v; for (const [id, p] of Object.entries(r0.pct)) { if (p >= 45 && p <= 55) continue;
    for (const [attr, v] of Object.entries(POOL[id].a)) for (const d of [-1, 1]) if (v + d >= 1 && v + d <= 10) cands.push(`${id}.${attr}:${v + d}`); } }
  for (const c of cands.filter((c) => c !== 'base')) { const r = await run(parse(c)); res.push(r); show(r); }
  console.log(`\nRANKED (worst fighter's distance from 50, then the mean) - ${((Date.now() - t0) / 1000).toFixed(0)} s, ${res.reduce((a, r) => a + r.n, 0)} bouts`);
  res.sort((a, b) => a.worst - b.worst || a.mean - b.mean).slice(0, 10).forEach(show);
}
