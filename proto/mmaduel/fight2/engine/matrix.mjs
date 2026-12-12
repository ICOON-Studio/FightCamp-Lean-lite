// Every pairing of the four fighters in one table (lab.mjs does the playing, in its worker lanes).
//   node matrix.mjs 100 '{"rule":value}' [box-wres,kick-box,...] [l4|plain|both|skill]
// A% = how often the first-named man wins (a draw counts half). skill = the level 4 men, one side thinking against a careless one.
import { Worker } from 'node:worker_threads';
import os from 'node:os';
import { sum } from './sim.mjs';
import { BUILDS as BASE } from './builds.mjs';
const BUILDS = { ...BASE, ...JSON.parse(process.env.BUILD || '{}') };   // BUILD='{"kick":{"extra":[..],"attrs":{..},"perk":".."}}' tries another level 4 man

const PLAIN = { extra: [], attrs: {}, perk: null }, ALL = 'box-wres,kick-box,kick-wres,bjj-box,bjj-wres,kick-bjj';
const [n = '100', rj = '{}', pairs = ALL, what = 'both'] = process.argv.slice(2), N = +n, rules = JSON.parse(rj), rows = [];
for (const p of (pairs === 'all' ? ALL : pairs).split(',')) {
  const [a, b] = p.split('-');
  if (what !== 'plain' && what !== 'skill') rows.push({ a, b, name: `${a} v ${b}  level 4`, A: BUILDS[a], B: BUILDS[b] });
  if (what === 'plain' || what === 'both') rows.push({ a, b, name: `${a} v ${b}  plain`, A: PLAIN, B: PLAIN });
  if (what === 'skill') { rows.push({ a, b, name: `${a} thinks v ${b} quick`, A: BUILDS[a], B: BUILDS[b], pb: 'quick' }); rows.push({ a, b, name: `${a} quick v ${b} thinks`, A: BUILDS[a], B: BUILDS[b], pa: 'quick' }); }
}
const jobs = []; rows.forEach((r, k) => { for (let i = 0; i < N; i++) jobs.push({ row: k, a: r.a, b: r.b, A: r.A, B: r.B, pa: r.pa, pb: r.pb, i, rules }); });
const W = Math.min(+(process.env.LANES || 5), os.cpus().length), got = rows.map(() => []); let left = W; const t = Date.now();
for (let w = 0; w < W; w++) new Worker(new URL('./lab.mjs', import.meta.url), { workerData: jobs.filter((_, i) => i % W === w) }).on('message', m => got[m.row].push(m.s)).on('error', e => { throw e; }).on('exit', () => {
  if (--left) return;
  if (process.env.SHORT) { console.log(rows.map((r, k) => { const x = sum(got[k]); return `${r.name.replace(' v ', '-').replace(/  level 4| +plain/, '')}${/plain/.test(r.name) ? 'p' : ''} ${(x.winA + (100 - x.winA - x.winB) / 2).toFixed(0)}`; }).join(' | ')); return; }
  console.log(`${N} bouts a row, rules ${rj}`);
  rows.forEach((r, k) => { const x = sum(got[k]), how = {}, tops = { A: 0, B: 0 };
    for (const [h, c] of Object.entries(x.how)) how[h.trim()] = Math.round(100 * c / N);
    for (const s of got[k]) for (const e of s.log) if (e.t === 'ground' && ['shot', 'slam', 'trip', 'sprawl', 'pull', 'catch'].includes(e.why)) tops[e.w]++;
    console.log(r.name.padEnd(24), `A ${(x.winA + (100 - x.winA - x.winB) / 2).toFixed(0).padStart(3)}%`, `dmg ${x.dA}/${x.dB}`.padEnd(14), `turns ${x.turns}`.padEnd(11), `cards ${x.cardsATurn}  idle ${x.idle}%  downs ${(tops.A / N).toFixed(1)}/${(tops.B / N).toFixed(1)}`, JSON.stringify(how)); });
  console.log(((Date.now() - t) / 1000).toFixed(0) + ' s');
});
