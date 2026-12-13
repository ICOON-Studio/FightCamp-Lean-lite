// TAPRULE (S624): what a submission costs the man who loses to one, arm by arm. Level 4 test fighters, both think, sides swap, the same
// seeds in every arm.   node taplab.mjs 200 '{"name":{rules},...}' [LANES=4]
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { bout } from './sim.mjs';
import { fighter, BUILDS } from './builds.mjs';
import * as bots from './bots.mjs';

const PAIRS = [['bjj', 'box'], ['bjj', 'wres'], ['bjj', 'kick'], ['wres', 'box'], ['wres', 'kick'], ['kick', 'box']];
function play({ a, b, i, rules }) {
  const x = fighter(a, BUILDS[a]), y = fighter(b, BUILDS[b]), swap = i % 2, [p, q, m, n] = swap ? [y, x, b, a] : [x, y, a, b];
  const s = bout(m, n, 5000 + (i >> 1), bots.think, bots.think, { da: p.deck, db: q.deck, aa: p.attrs, ab: q.attrs, ka: p.perks, kb: q.perks, rules });
  const A = swap ? 'B' : 'A', w = s.over.w, l = w === 'A' ? 'B' : 'A';
  let ground = null, holds = 0, lostHolds = 0; for (const e of s.log) { if (e.t === 'ground') ground = { top: e.w, place: e.place }; if (e.t === 'stand' || e.t === 'round') ground = null; if (e.t === 'play' && e.kind === 'hold') { holds++; if (ground && ground.top !== e.w && ground.place !== 'guard') lostHolds++; } }
  const at = ground && s.over.how === 'tap' ? (ground.top === w ? 'top ' : 'under ') + ground.place : null;
  return { win: w === null ? 0.5 : w === A ? 1 : 0, how: s.over.how, round: s.over.round, hp: w ? s.f[l].hp : 0, hpw: w ? s.f[w].hp : 0, at, holds, lostHolds };
}
if (!isMainThread) { for (const j of workerData) parentPort.postMessage({ k: j.k, r: play(j) }); } else {
  const N = +process.argv[2], arms = JSON.parse(process.argv[3]), W = +(process.env.LANES || 4), jobs = [], got = {};
  for (const [name, rules] of Object.entries(arms)) for (const [a, b] of PAIRS) { const k = `${name}|${a}-${b}`; got[k] = []; for (let i = 0; i < N; i++) jobs.push({ k, a, b, i, rules }); }
  let left = W; for (let w = 0; w < W; w++) new Worker(new URL(import.meta.url), { workerData: jobs.filter((_, i) => i % W === w) }).on('message', m => got[m.k].push(m.r)).on('error', e => { throw e; }).on('exit', () => { if (--left) return;
    const pc = (x, n) => (n ? (100 * x / n).toFixed(0) : '-').padStart(4);
    console.log(`${N} bouts a pairing, level 4, think v think; win % of the first man named (+-${(98 / Math.sqrt(N)).toFixed(0)})`);
    console.log('arm'.padEnd(22), PAIRS.map(p => p.join('-').padStart(9)).join(''), ' bjj all | taps%  KO%  pts% | taps: r1%  loser hp>24 %  mean hp  holds a bout (lost guard) | where');
    for (const name of Object.keys(arms)) { const all = PAIRS.flatMap(p => got[`${name}|${p.join('-')}`]), B = PAIRS.filter(p => p[0] === 'bjj').flatMap(p => got[`${name}|${p.join('-')}`]), T = all.filter(r => r.how === 'tap'), wh = {}; for (const r of T) wh[r.at] = (wh[r.at] || 0) + 1;
      console.log(name.padEnd(22), PAIRS.map(p => { const g = got[`${name}|${p.join('-')}`]; return pc(g.reduce((x, r) => x + r.win, 0), g.length).padStart(9); }).join(''), pc(B.reduce((x, r) => x + r.win, 0), B.length).padStart(8), '|', pc(T.length, all.length), pc(all.filter(r => ['ko', 'body', 'legs'].includes(r.how)).length, all.length), pc(all.filter(r => r.how === 'points').length, all.length), '|',
        pc(T.filter(r => r.round === 1).length, T.length), pc(T.filter(r => r.hp > 24).length, T.length).padStart(9), (T.reduce((x, r) => x + r.hp, 0) / Math.max(1, T.length)).toFixed(1).padStart(9), (B.reduce((x, r) => x + r.holds, 0) / B.length).toFixed(1).padStart(8), `(${(B.reduce((x, r) => x + r.lostHolds, 0) / B.length).toFixed(1)})`, '|', Object.entries(wh).sort((x, y) => y[1] - x[1]).map(([k, n]) => `${k} ${Math.round(100 * n / T.length)}`).join(', ')); }
  });
}
