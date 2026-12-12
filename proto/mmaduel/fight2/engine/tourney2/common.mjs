// Shared tournament population, seed lanes and reporting. Node only; no engine edits.
import { Worker } from 'node:worker_threads';
import os from 'node:os';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { BUILDS, STATS, fighter } from '../builds.mjs';
import { deckOf } from '../decks.mjs';
import { TEXT, PERKS } from '../cards_text.mjs';
import { GOOD, rung } from '../run.mjs';
import { randInt } from '../rng.mjs';

export { BUILDS, STATS, fighter, deckOf, TEXT, PERKS, GOOD, rung };
export const ARTS = ['box', 'kick', 'wres', 'bjj'];
export const PAIRS = [['box', 'wres'], ['kick', 'box'], ['kick', 'wres'], ['bjj', 'box'], ['bjj', 'wres'], ['kick', 'bjj']];
export const PLAIN = { extra: [], attrs: {}, perk: null };
export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const RESULTS = path.join(HERE, 'results');
export const BASE = 1000;
export const names = { box: 'Boxer', kick: 'Kickboxer', wres: 'Wrestler', bjj: 'BJJ' };
export const pairName = (a, b) => `${a}-${b}`;
export const side = w => w === 'A' ? 'B' : w === 'B' ? 'A' : w;
export const clone = x => JSON.parse(JSON.stringify(x));

export function args(def = 200) {
  const a = process.argv.slice(2), out = { n: def, seed: BASE, lanes: Math.min(+(process.env.LANES || 2), os.cpus().length), rules: JSON.parse(process.env.RULES || '{}') };
  if (a[0] && !a[0].startsWith('--')) out.n = +a.shift();
  for (let i = 0; i < a.length; i++) {
    const key = a[i].replace(/^--/, ''); if (key === 'out') out.out = a[++i];
    else if (key === 'seed') out.seed = +a[++i]; else if (key === 'lanes') out.lanes = +a[++i];
    else if (key === 'rules') out.rules = JSON.parse(a[++i]); else if (key === 'arm') (out.arms ||= []).push(a[++i]);
    else if (key === 'list') out.list = true; else if (key === 'rank') out.rank = a[++i];
    else if (key === 'baseline') out.baseline = a[++i]; else if (key === 'eval') out.eval = +a[++i];
    else if (key === 'restarts') out.restarts = +a[++i]; else if (key === 'steps') out.steps = +a[++i];
    else if (key === 'eval-seed') out.evalSeed = +a[++i]; else if (key === 'plan') (out.plans ||= []).push(a[++i]);
    else if (key === 'style') (out.styles ||= []).push(a[++i]); else if (key === 'size') (out.sizes ||= []).push(+a[++i]);
    else if (key === 'rank-only') out.rankOnly = true; else if (key === 'adaptive') out.adaptive = true; else if (key === 'check') out.check = true;
    else if (key === 'help') out.help = true; else throw new Error('unknown option: ' + a[i]);
  }
  if (!Number.isInteger(out.n) || out.n < 1) throw new Error('bout count must be a positive integer');
  if (!Number.isInteger(out.lanes) || out.lanes < 1) throw new Error('lanes must be positive');
  return out;
}

export function lane(which = 'lab') { return new URL(which === 'lab' ? '../lab.mjs' : which === 'runlab' ? '../runlab.mjs' : './worker.mjs', import.meta.url); }
export function runJobs(jobs, which = 'lab', lanes = 2) {
  if (!jobs.length) return Promise.resolve([]);
  const W = Math.min(lanes, jobs.length), got = new Array(jobs.length); let left = W;
  return new Promise((resolve, reject) => {
    for (let w = 0; w < W; w++) {
      const worker = new Worker(lane(which), { workerData: jobs.map((j, index) => ({ ...j, _index: index })).filter((_, i) => i % W === w) });
      worker.on('message', m => { got[m.index ?? m.row] = m.s; });
      worker.on('error', reject);
      worker.on('exit', code => { if (code) { reject(new Error(`${which} worker exited ${code}`)); return; } if (!--left) resolve(got); });
    }
  });
}
// lab.mjs's worker returns j.row, so standard rows use an integer global job index in row.
export function labJobs(rows, n, seed = BASE, rules = {}) {
  return rows.flatMap((r, k) => Array.from({ length: n }, (_, i) => ({ ...r, row: k * n + i, a: r.a, b: r.b, A: r.A, B: r.B, i: i + (seed - BASE) * 2, rules })));
}
export async function matrix(rows, n, seed = BASE, lanes = 2, rules = {}) {
  return laneRows(rows, n, { seed, lanes, rules });
}
export async function laneRows(rows, n, { seed = BASE, lanes = 2, rules = {}, which = 'lab' } = {}) {
  const jobs = rows.flatMap((r, k) => Array.from({ length: n }, (_, i) => ({ ...r, row: k * n + i, i: i + (seed - BASE) * 2, rules })));
  const got = await runJobs(jobs, which, lanes);
  if (which === 'lab') for (let k = 0; k < jobs.length; k++) {
    const j = jobs[k], raw = randInt({ rng: BASE + (j.i >> 1) }, 2) ? 'A' : 'B';
    got[k].starter = j.i % 2 ? side(raw) : raw;
  }
  return rows.map((_, k) => got.slice(k * n, (k + 1) * n));
}

export const effective = a => a.wins + a.draws / 2;
export function rate(a) { return a.n ? 100 * effective(a) / a.n : 0; }
export function ci(w, n) {
  if (!n) return { low: 0, high: 0, plus: 0 };
  const z = 1.959963984540054, p = w / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
  const low = Math.max(0, c - h), high = Math.min(1, c + h);
  return { low: 100 * low, high: 100 * high, plus: 100 * Math.max(p - low, high - p) };
}
export function stat(list, pick = s => s.over.w === 'A' ? 1 : s.over.w === 'B' ? 0 : .5) {
  const a = { n: list.length, wins: 0, losses: 0, draws: 0, rate: 0, ci: null };
  for (const s of list) { const x = pick(s); if (x === 1) a.wins++; else if (x === 0) a.losses++; else if (x === .5) a.draws++; else throw new Error('invalid outcome ' + x); }
  a.rate = rate(a); a.ci = ci(effective(a), a.n); return a;
}
export function fmt(n, digits = 1) { return (+n).toFixed(digits); }
export function pct(a) { return `${fmt(a.rate)}±${fmt(a.ci.plus)}`; }
export function pctN(a) { return `${pct(a)} (${a.n})`; }
export function simple(w, n) { const a = { n, wins: w, losses: n - w, draws: 0 }; a.rate = rate(a); a.ci = ci(w, n); return a; }
export function howCode(h) { return ['ko', 'body', 'legs'].includes(h) ? 'ko' : h; }
export function measure(list) {
  const s = stat(list), how = { tap: 0, ko: 0, points: 0, draw: 0 }, detail = {}, idle = { A: 0, B: 0 }, turns = { A: 0, B: 0 };
  let firstA = 0, firstB = 0, firstWins = 0, firstLosses = 0, firstDraws = 0, starterWinsA = 0, starterWinsB = 0, totalTurns = 0, idleTurns = 0;
  for (const b of list) {
    const h = howCode(b.over.how); how[h] = (how[h] || 0) + 1; detail[b.over.how] = (detail[b.over.how] || 0) + 1;
    const es = b.log.filter(e => e.t === 'end'); totalTurns += es.length;
    for (const e of es) { turns[e.w]++; if (!e.cards) { idleTurns++; idle[e.w]++; } }
    if (b.first === true) firstWins++; else if (b.first === false) firstLosses++; else firstDraws++;
    if (b.starter === 'A') firstA++; if (b.starter === 'B') firstB++;
    if (b.starter && b.over.w === b.starter) { if (b.starter === 'A') starterWinsA++; else starterWinsB++; }
  }
  const d = firstWins + firstLosses, all = { n: list.length, wins: firstWins, losses: firstLosses, draws: firstDraws };
  all.rate = rate(all); all.ci = ci(effective(all), all.n);
  return { ...s, how, detail, turns: totalTurns / list.length, turnsA: turns.A / list.length, turnsB: turns.B / list.length, idlePct: 100 * idleTurns / totalTurns, idleA: idle.A / list.length, idleB: idle.B / list.length, idleAPct: 100 * idle.A / turns.A, idleBPct: 100 * idle.B / turns.B, first: { ...all, decided: d, decidedRate: d ? 100 * firstWins / d : 0, decidedCI: ci(firstWins, d), corners: { A: firstA, B: firstB }, starterWins: { A: starterWinsA, B: starterWinsB } } };
}
export function counts(h, n) { return ['tap', 'ko', 'points', 'draw'].map(k => fmt(100 * (h[k] || 0) / n)).join('/'); }
export function avg(values) { return values.reduce((a, b) => a + b, 0) / values.length; }
export function averageStats(values) {
  const n = values.reduce((a, x) => a + x.n, 0), wins = values.reduce((a, x) => a + x.wins, 0), losses = values.reduce((a, x) => a + x.losses, 0), draws = values.reduce((a, x) => a + x.draws, 0);
  return { n, wins, losses, draws, rate: n ? 100 * (wins + draws / 2) / n : 0, ci: ci(wins + draws / 2, n) };
}
export function legalPerks(art) { return PERKS.filter(p => p[1] === 'Any' || p[1].split(', ').includes({ box: 'Boxing', kick: 'Kickboxing', wres: 'Wrestling', bjj: 'BJJ' }[art])).map(p => p[0]); }
export function canonical(b) { return { extra: [...b.extra].sort(), attrs: Object.fromEntries(STATS.map(k => [k, b.attrs[k] || 0])), perk: b.perk }; }
export function key(b) { return JSON.stringify(canonical(b)); }
export function buildFromRun(art, i) { return rung(art, i); }
export function mk(art, b, deck) { return { art, deck: deck || [...deckOf(art), ...b.extra], attrs: Object.fromEntries(STATS.map(k => [k, 4 + (b.attrs[k] || 0)])), perks: b.perk ? [b.perk] : [] }; }
export async function save(file, data) { if (!file) return; const p = path.isAbsolute(file) ? file : path.join(HERE, file); await mkdir(path.dirname(p), { recursive: true }); await writeFile(p, JSON.stringify(data, null, 2) + '\n'); }
export function output(file, n) { return file || path.join(RESULTS, `${n}.json`); }
export function last(name, text) { console.log(`${name}: ${text}`); }
export function main(moduleURL) { return import.meta.url === pathToFileURL(process.argv[1] || '').href && moduleURL === import.meta.url; }

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const q = args(); const a = simple(q.n / 2, q.n); console.log(`common: ${PAIRS.length} distinct pairings; ${q.n} bouts/cell; seeds ${q.seed} + floor(i/2); Wilson ±${fmt(a.ci.plus)}`);
}
