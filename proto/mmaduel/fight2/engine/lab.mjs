// The measuring bench: many bouts over several cores. Both sides think, sides swap, seeds are shared by every row of a table.
//   node lab.mjs vs box wres 200 '{"rules"}'           the level 4 test fighters and the plain starting decks
//   node lab.mjs add box wres 100 '{"rules"}' [nums|cards]  what one number, perk or won card adds to a plain deck (the foe stays plain)
//   node lab.mjs out box wres 100 '{"rules"}'          the level 4 fighter with one piece taken away
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import os from 'node:os';
import { bout, sum } from './sim.mjs';
import { fighter, BUILDS } from './builds.mjs';
import * as bots from './bots.mjs';
import { TEXT, PERKS } from './cards_text.mjs';

export const PLAIN = { extra: [], attrs: {}, perk: null };
function play({ a, b, A, B, i, rules, pa = 'think', pb = 'think' }) { // a is always "our" man; he sits in either corner
  const x = fighter(a, A), y = fighter(b, B), swap = i % 2, [p, q] = swap ? [y, x] : [x, y], [m, n] = swap ? [b, a] : [a, b];
  const s = bout(m, n, 1000 + (i >> 1), bots[swap ? pb : pa], bots[swap ? pa : pb], { da: p.deck, db: q.deck, aa: p.attrs, ab: q.attrs, ka: p.perks, kb: q.perks, rules });
  const went = s.log[0].first; let first = s.over.w === null ? null : s.over.w === went;
  if (swap) { const f = w => (w === 'A' ? 'B' : w === 'B' ? 'A' : w); s.over.w = f(s.over.w); for (const e of s.log) e.w = f(e.w); }
  return { first, over: s.over, log: s.log.filter(e => ['end', 'play', 'hit', 'ground', 'down'].includes(e.t)) };
}
if (!isMainThread) { for (const j of workerData) parentPort.postMessage({ row: j.row, s: play(j) }); } else if (process.argv[2]) {
  const [mode, a = 'box', b = 'wres', n = '100', rj = '{}', part = 'all'] = process.argv.slice(2), N = +n, rules = JSON.parse(rj), rows = [];
  const row = (name, A, B, o = {}) => rows.push({ name, A, B, ...o });
  if (mode === 'vs') {
    row('level 4 v level 4', BUILDS[a], BUILDS[b]); row('plain v plain', PLAIN, PLAIN); row('level 4 v plain', BUILDS[a], PLAIN); row('plain v level 4', PLAIN, BUILDS[b]);
    row('level 4, thinks v quick', BUILDS[a], BUILDS[b], { pb: 'quick' }); row('level 4, quick v thinks', BUILDS[a], BUILDS[b], { pa: 'quick' });
  } else if (mode === 'add') {
    row('plain', PLAIN, PLAIN);
    if (part !== 'cards') { for (const k of ['power', 'speed', 'tech', 'iq', 'cond']) row('+6 ' + k, { ...PLAIN, attrs: { [k]: 6 } }, PLAIN); for (const q of PERKS) if (/Any/.test(q[1]) || q[1].includes({ box: 'Boxing', kick: 'Kickboxing', wres: 'Wrestling', bjj: 'BJJ' }[a])) row(q[0], { ...PLAIN, perk: q[0] }, PLAIN); }
    if (part !== 'nums') for (const id of Object.keys(TEXT)) if (!TEXT[id].start && [a, 'any'].includes(TEXT[id].art)) row('+ ' + TEXT[id].name, { ...PLAIN, extra: [id] }, PLAIN);
  } else { const F = BUILDS[a]; row('whole', F, BUILDS[b]); for (const id of F.extra) row('no ' + id, { ...F, extra: F.extra.filter(x => x !== id) }, BUILDS[b]); for (const k of Object.keys(F.attrs)) if (F.attrs[k]) row('no ' + k, { ...F, attrs: { ...F.attrs, [k]: 0 } }, BUILDS[b]); row('no perk', { ...F, perk: null }, BUILDS[b]); }
  const jobs = []; rows.forEach((r, k) => { for (let i = 0; i < N; i++) jobs.push({ row: k, a, b, A: r.A, B: r.B, pa: r.pa, pb: r.pb, i, rules }); });
  const W = Math.min(+(process.env.LANES || 5), os.cpus().length), got = rows.map(() => []); let left = W; const t = Date.now();
  for (let w = 0; w < W; w++) new Worker(new URL(import.meta.url), { workerData: jobs.filter((_, i) => i % W === w) }).on('message', m => got[m.row].push(m.s)).on('error', e => { throw e; }).on('exit', () => { if (--left) return;
    console.log(`${a} (A) v ${b} (B), ${N} bouts a row, rules ${rj}`);
    rows.forEach((r, k) => { const x = sum(got[k]), tops = { A: 0, B: 0 }; for (const s of got[k]) for (const e of s.log) if (e.t === 'ground' && ['shot', 'slam', 'trip', 'sprawl'].includes(e.why)) tops[e.w]++;
      const how = {}; for (const [h, c] of Object.entries(x.how)) how[h.trim()] = Math.round(100 * c / N);
      console.log(r.name.padEnd(26), `A ${(x.winA + (100 - x.winA - x.winB) / 2).toFixed(0).padStart(3)}%`, `dmg ${x.dA}/${x.dB}`.padEnd(15), `turns ${x.turns}`.padEnd(11), `first wins ${(100 * got[k].filter(s => s.first).length / Math.max(1, got[k].filter(s => s.first !== null).length)).toFixed(0)}%  cards ${x.cardsATurn}  6+ ${x.turnsOf6}%  most ${x.biggest}  idle ${x.idle}%  stopped ${x.stoppedTurns}%  takedowns ${(tops.A / N).toFixed(1)}/${(tops.B / N).toFixed(1)}`, JSON.stringify(how)); });
    console.log(((Date.now() - t) / 1000).toFixed(0) + ' s'); });
}
