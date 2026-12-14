// CORNERPICK (S625): what one corner choice is worth, in wins. One man gets it after every round, the other gets nothing; every style gets it in
// turn against the three others; the same seeds with and without.   LANES=4 node cornerlab.mjs 100 '{"ice 4":["ice",4],...}'
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { bout } from './sim.mjs';
import { fighter, BUILDS } from './builds.mjs';
import * as bots from './bots.mjs';
const ARTS = ['box', 'kick', 'wres', 'bjj'];
function play({ a, b, i, c }) {
  const x = fighter(a, BUILDS[a]), y = fighter(b, BUILDS[b]), swap = i % 2, [p, q, m, n] = swap ? [y, x, b, a] : [x, y, a, b], A = swap ? 'B' : 'A';
  const s = bout(m, n, 7000 + (i >> 1), bots.think, bots.think, { da: p.deck, db: q.deck, aa: p.attrs, ab: q.attrs, ka: p.perks, kb: q.perks, rules: c ? { corner: { [A]: c } } : {} });
  // was he behind or ahead after round 1 (a comeback tool or a snowball?)
  const r1 = s.score[0] ? Math.sign((s.score[0][0] - s.score[0][1]) * (A === 'A' ? 1 : -1)) : null;
  return { win: s.over.w === null ? 0.5 : s.over.w === A ? 1 : 0, r1 };
}
if (!isMainThread) { for (const j of workerData) parentPort.postMessage({ k: j.k, r: play(j) }); } else {
  const N = +process.argv[2], arms = { nothing: null, ...JSON.parse(process.argv[3]) }, W = +(process.env.LANES || 4), jobs = [], got = {};
  for (const [name, c] of Object.entries(arms)) for (const a of ARTS) { const k = `${name}|${a}`; got[k] = []; for (const b of ARTS) if (b !== a) for (let i = 0; i < N; i++) jobs.push({ k, a, b, i, c }); }
  let left = W; for (let w = 0; w < W; w++) new Worker(new URL(import.meta.url), { workerData: jobs.filter((_, i) => i % W === w) }).on('message', m => got[m.k].push(m.r)).on('error', e => { throw e; }).on('exit', () => { if (--left) return;
    const av = l => (l.length ? (100 * l.reduce((x, r) => x + r.win, 0) / l.length) : NaN), f = n => n.toFixed(1).padStart(7), base = {};
    console.log(`level 4 men, think v think, ${N} bouts a pairing, ${3 * N} a style, ${12 * N} an arm (+-${(98 / Math.sqrt(12 * N)).toFixed(1)} on all); win % of the man whose corner works`);
    console.log('arm'.padEnd(14) + ARTS.map(a => a.padStart(7)).join('') + '    all   gain | lost round 1: win %, won it: win %');
    for (const n of Object.keys(arms)) { const all = ARTS.flatMap(a => got[`${n}|${a}`]), v = av(all); if (n === 'nothing') base.v = v;
      console.log(n.padEnd(14) + ARTS.map(a => f(av(got[`${n}|${a}`]))).join('') + f(v) + f(v - base.v) + ' | ' + f(av(all.filter(r => r.r1 === -1))) + f(av(all.filter(r => r.r1 === 1)))); }
  });
}
