// PLANLAB (S626, owner: "it feels like you play whatever you have in hand without any real plan"): is there a plan to have?
// Five men with the same deck and the same defence (think): what they do with their OWN turn is all that differs. Foe: think 14, two turns ahead.
//   whatever  = any playable card by chance until nothing is left   keep2 = the same, but he stops at 2 breath
//   turn      = the best use of THIS turn only    two = his turn and the other man's (every bench)    four = two full turns each
// LANES=4 node tools/fight2/planlab.mjs 40 ['{"rules"}']
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { bout } from '../../proto/mmaduel/fight2/engine/sim.mjs';
import { options } from '../../proto/mmaduel/fight2/engine/fight.mjs';
import { RULES, fighter } from '../../proto/mmaduel/fight2/engine/twohands.mjs';
import * as bots from '../../proto/mmaduel/fight2/engine/bots.mjs';
const K = ['box', 'kick', 'wres', 'bjj'], n = +(process.env.DEEP || 24);
const any = keep => (s, rng) => { if (s.phase !== 'main') return bots.think(s, rng, { n }); const w = s.turn, o = options(s), c = o.filter(x => x.k === 'card'); if (s.f[w].breath <= keep || !c.length) return o.find(x => x.k === 'end') || o[o.length - 1]; return c[rng.int(c.length)]; };
const ahead = horizon => (s, rng) => bots.think(s, rng, s.phase === 'main' ? { n, horizon } : { n });
const MEN = { whatever: any(0), keep2: any(2), turn: ahead(1), two: ahead(2), four: ahead(4) };
if (!isMainThread) { for (const j of workerData.jobs) { const d = { extra: [], attrs: {} }, sw = j.i % 2, A = fighter(j.a, d), B = fighter(j.b, d), me = MEN[j.m], foe = (s, r) => bots.think(s, r), s = sw ? bout(j.b, j.a, 8000 + j.i, foe, me, { da: B.deck, db: A.deck, rules: workerData.rules }) : bout(j.a, j.b, 8000 + j.i, me, foe, { da: A.deck, db: B.deck, rules: workerData.rules }); parentPort.postMessage({ m: j.m, a: j.a, w: s.over.w ? ((s.over.w === 'A') !== !!sw ? 1 : 0) : 0.5 }); } }
else { const N = +(process.argv[2] || 40), rules = { ...RULES, ...JSON.parse(process.argv[3] || '{}') }, jobs = [], got = [], W = +(process.env.LANES || 4); let left = W;
  for (let i = 0; i < N; i++) for (const a of K) for (const b of K) if (a !== b) for (const m of Object.keys(MEN)) jobs.push({ a, b, m, i });
  for (let w = 0; w < W; w++) new Worker(new URL(import.meta.url), { workerData: { rules, jobs: jobs.filter((_, i) => i % W === w) } }).on('message', m => got.push(m)).on('error', e => { throw e; }).on('exit', () => { if (--left) return; const pc = L => (100 * L.reduce((x, y) => x + y.w, 0) / L.length).toFixed(0).padStart(3);
    console.log(`${N * 12} bouts a man, rules ${process.argv[3] || '{}'}`); for (const m of Object.keys(MEN)) { const g = got.filter(x => x.m === m); console.log(`  ${m.padEnd(9)} wins ${pc(g)}%   ${K.map(k => k + ' ' + pc(g.filter(x => x.a === k))).join('  ')}`); } }); }
