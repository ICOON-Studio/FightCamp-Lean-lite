// SIMGRID1 sweep: both-plan-at-once bouts, every pairing both corners, seeded; win % per fighter.
//   node proto/twohands/tools/grid_simul_sweep.mjs [n=4] [seed=21] [tune=k:v,...]
const R = await import('../grid_rules.mjs'), S = await import('../grid_simul.mjs'), B = await import('../grid_bots.mjs');
const arg = Object.fromEntries(process.argv.slice(2).map((x) => x.split('=')));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); R.TUNE[k] = +v; }
B.BOTCFG.reply = 'fair'; const n = +(arg.n || 4), seed = +(arg.seed || 21), ids = Object.keys(R.POOL), W = {}; let ko = 0, bouts = 0, t0 = Date.now();
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let i = 0; i < n; i++) {
  let s = (seed * 2654435761 + ids.indexOf(a) * 97 + ids.indexOf(b) * 13 + i * 7919) >>> 0 || 1; Math.random = () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  const G = S.simBout(R.newGame(a, b)); bouts++; if (G.how && G.how !== 'the judges') ko++;
  for (const [k, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; } } }
console.log(`SIMGRID1 n=${n} seed=${seed} bouts=${bouts} stoppages=${Math.round(100 * ko / bouts)}% ${((Date.now() - t0) / 1000).toFixed(0)}s | ` + Object.entries(W).map(([id, [w, m]]) => [id, Math.round(100 * w / m)]).sort((x, y) => y[1] - x[1]).map(([id, p]) => `${id} ${p}`).join(', '));
