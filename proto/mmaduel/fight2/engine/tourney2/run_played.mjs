// 2. Actual sequential runs: fixed reward policies, opponent order from newRun, retries on loss/draw, and a no-retry path beside them.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { bout } from '../sim.mjs';
import * as bots from '../bots.mjs';
import { newRun, foe, man, result, take, spend, perk, ready, next, MIND, RANK, cutWhy } from '../run.mjs';
import { ARTS, BASE, BUILDS, STATS, TEXT, PLAIN, rung, mk, laneRows, args, save, simple, fmt, pct, last, HERE } from './common.mjs';
import { normalize } from './worth.mjs';

export const POLICIES = ['first', 'dearest', 'cut'];
export const MINDS = ['quick', 'think'];
export const ATTEMPTS = 3;
const fallback = { box: 'read-him', kick: 'read-him', wres: 'underhook', bjj: 'read-him' };
const cache = new Map();

export async function ranking(n, opt = {}) {
  if (opt.rank) return normalize(JSON.parse(await readFile(path.isAbsolute(opt.rank) ? opt.rank : path.join(HERE, opt.rank), 'utf8')).rows);
  const file = path.join(HERE, 'results', `worth-${n === 10 ? 10 : 100}.json`);
  try { return normalize(JSON.parse(await readFile(file, 'utf8')).rows); } catch { return null; }
}
function reward(r, policy, rank) {
  if (!r.owe?.card) return;
  if (policy === 'first') take(r, { k: 'card', id: r.owe.offer[0] });
  else if (policy === 'dearest') {
    const eligible = r.deck.map((c, i) => ({ ...c, i })).filter(c => !c.up && TEXT[c.id].type === 'Attack').sort((a, b) => TEXT[b.id].cost - TEXT[a.id].cost || a.i - b.i);
    if (eligible.length) take(r, { k: 'up', i: eligible[0].i }); else take(r, { k: 'skip' });
  } else if (policy === 'cut') {
    if (cutWhy(r)) take(r, { k: 'skip' });
    else { const order = rank?.find(x => x.me === r.me)?.order || [fallback[r.me], ...r.deck.map(c => c.id)]; const id = order.find(id => r.deck.some(c => c.id === id)); take(r, { k: 'cut', i: r.deck.findIndex(c => c.id === id) }); }
  }
  const target = rung(r.me, r.level - 1).attrs;
  for (const k of STATS) for (let i = r.attrs[k] || 0; i < (target[k] || 0); i++) { const e = spend(r, k); if (e) throw new Error(e); }
  if (r.owe.perk) { const e = perk(r, BUILDS[r.me].perk); if (e) throw new Error(e); }
  if (!ready(r)) throw new Error('run reward not ready'); next(r);
}
export function simulateRun(j) {
  const { art, policy, mind, i, rank } = j, runSeed = BASE + (i >> 1), r = newRun(art, runSeed), swap = i % 2, bouts = [];
  let clean = true;
  for (let k = 0; k < 4; k++) {
    const f = foe(r), A = man(r), B = mk(f.art, f.build), outcomes = [], entry = { bout: k + 1, foe: f.art, mind: f.mind, reached: true, first: false, won: false, attempts: 0, outcomes };
    for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
      const [p, q] = swap ? [B, A] : [A, B], [pa, pb] = swap ? [bots[f.mind], bots[mind]] : [bots[mind], bots[f.mind]];
      const ck = k === 0 ? JSON.stringify([art, mind, i, attempt, j.rules || {}]) : null; let x = ck && cache.get(ck);
      if (!x) { const s = bout(p.art, q.art, BASE + (i >> 1) + k * 1000 + attempt * 10000, pa, pb, { da: p.deck, db: q.deck, aa: p.attrs, ab: q.attrs, ka: p.perks, kb: q.perks, rules: j.rules || {} }); const w = swap ? (s.over.w === 'A' ? 'B' : s.over.w === 'B' ? 'A' : null) : s.over.w; x = { w, how: s.over.how }; if (ck) cache.set(ck, x); }
      const won = x.w === 'A'; outcomes.push(x); entry.attempts++; if (!attempt) entry.first = won; if (won) { entry.won = true; break; }
      result(r, false);
    }
    if (!entry.first) clean = false; if (entry.won) { result(r, true); if (k < 3) reward(r, policy, rank); }
    bouts.push(entry); if (!entry.won) break;
  }
  const independent = [];
  for (let k = 0; k < 4; k++) {
    if (bouts[k]) { independent.push({ bout: k + 1, foe: bouts[k].foe, won: bouts[k].first, how: bouts[k].outcomes[0].how }); continue; }
    const rr = newRun(art, runSeed); for (let j = 0; j < k; j++) { result(rr, true); if (j < 3) reward(rr, policy, rank); }
    const f = foe(rr), A = man(rr), B = mk(f.art, f.build), [p, q] = swap ? [B, A] : [A, B], [pa, pb] = swap ? [bots[f.mind], bots[mind]] : [bots[mind], bots[f.mind]];
    const s = bout(p.art, q.art, BASE + (i >> 1) + k * 1000, pa, pb, { da: p.deck, db: q.deck, aa: p.attrs, ab: q.attrs, ka: p.perks, kb: q.perks, rules: j.rules || {} });
    const w = swap ? (s.over.w === 'A' ? 'B' : s.over.w === 'B' ? 'A' : null) : s.over.w; independent.push({ bout: k + 1, foe: f.art, won: w === 'A', how: s.over.how });
  }
  return { art, policy, mind, runSeed, foes: r.foes.map(f => f.art), bouts, independent, clean, capped: r.done, lost: r.lost };
}
export function runRows(rank) { return ARTS.flatMap(art => POLICIES.flatMap(policy => MINDS.map(mind => ({ art, policy, mind, rank, kind: 'run' })))); }
function summary(data) {
  const n = data.length, bouts = [];
  for (let k = 0; k < 4; k++) {
    const reached = data.filter(r => r.bouts[k]?.reached), wins = reached.filter(r => r.bouts[k].first).length, capped = reached.filter(r => r.bouts[k].won).length;
    const path = data.filter(r => r.bouts.slice(0, k + 1).every(b => b.first) && r.bouts.length > k).length;
    const foes = {}; for (const r of reached) foes[r.bouts[k].foe] = (foes[r.bouts[k].foe] || 0) + 1;
    const independent = data.filter(r => r.independent[k].won).length;
    bouts.push({ bout: k + 1, rank: RANK[k], mind: MIND[k], reached: reached.length, independent: simple(independent, n), first: simple(wins, reached.length), path: simple(path, n), capped: simple(capped, reached.length), cumulative: simple(capped, n), attempts: reached.length ? reached.reduce((a, r) => a + r.bouts[k].attempts, 0) / reached.length : 0, foes });
  }
  return { n, bouts, whole: { clean: simple(data.filter(r => r.clean).length, n), capped: simple(data.filter(r => r.capped).length, n) }, lost: data.reduce((a, r) => a + r.lost, 0) / n };
}
export async function runs(n, opt = {}) {
  const rank = await ranking(n, opt), rows = runRows(rank), data = await laneRows(rows, n, { ...opt, which: 'worker' });
  const result = rows.map((r, i) => ({ art: r.art, policy: r.policy, mind: r.mind, ...summary(data[i]) }));
  const premiums = (opt.styles || ARTS).flatMap(art => POLICIES.map(policy => { const q = result.find(r => r.art === art && r.policy === policy && r.mind === 'quick'), t = result.find(r => r.art === art && r.policy === policy && r.mind === 'think'); return { art, policy, bouts: t.bouts.map((b, i) => b.independent.rate - q.bouts[i].independent.rate), whole: { clean: t.whole.clean.rate - q.whole.clean.rate, capped: t.whole.capped.rate - q.whole.capped.rate } }; }));
  const orders = (opt.styles || ARTS).map(art => { const samples = data[rows.findIndex(r => r.art === art && r.policy === 'first' && r.mind === 'quick')], counts = {}; for (const r of samples) { const key = r.foes.join(' > '); counts[key] = (counts[key] || 0) + 1; } return { art, first: samples.slice(0, 5).map(r => ({ seed: r.runSeed, foes: r.foes })), counts }; });
  return { rows: result, premiums, orders, rank: rank?.map(r => ({ art: r.me, order: r.order })) || 'fallback: prior RUN_S618 (read-him; Wrestler underhook)' };
}
if (process.argv[1]?.endsWith('/run_played.mjs')) {
  const q = args(), x = await runs(q.n, q);
  console.log('Population: each style/policy/mind; 200 runs in full, 10 in trial; opponent order is newRun; paired seeds and sides. Draw retries. Conditional first-attempt and whole clean/capped.');
  for (const r of x.rows) console.log(`${r.art.padEnd(4)} ${r.policy.padEnd(7)} ${r.mind.padEnd(5)} independent ${r.bouts.map(b => pct(b.independent)).join(' | ')} reached ${r.bouts.map(b => b.reached).join('/')} whole ${pct(r.whole.clean)} / ${pct(r.whole.capped)} attempts ${fmt(r.lost)}`);
  await save(q.out || `results/run-${q.n}.json`, { n: q.n, seed: q.seed, attempts: ATTEMPTS, ...x });
  const bad = x.rows.flatMap(r => r.bouts.filter(b => b.independent.rate === 0 || b.independent.rate === 100).map(b => `${r.art}:${r.policy}:${r.mind}:${b.bout}`));
  if (bad.length) console.log('TRIAL EXTREMES (independent bout): ' + bad.join(', '));
  last('run_played', `${x.rows.length} rows; n=${q.n}; ${ATTEMPTS} attempts/bout; ${bad.length} extreme independent bout cells`);
}
