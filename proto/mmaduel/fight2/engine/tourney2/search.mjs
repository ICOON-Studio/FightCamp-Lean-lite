// 3. Random restarts + hill climbing over legal level-4 builds; fixed current opponents only. Found builds meet only after search.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { makeRng } from '../rng.mjs';
import { ARTS, PAIRS, BUILDS, GOOD, STATS, legalPerks, laneRows, measure, averageStats, args, save, fmt, pct, ci, last, HERE, pairName, key } from './common.mjs';

const pick = (rng, xs) => xs[rng.int(xs.length)];
const copy = b => ({ extra: [...b.extra], attrs: { ...b.attrs }, perk: b.perk });
function normalize(art, b) { return { extra: [...b.extra].sort((a, b) => GOOD[art].indexOf(a) - GOOD[art].indexOf(b)), attrs: Object.fromEntries(STATS.map(k => [k, b.attrs[k] || 0])), perk: b.perk }; }
function randomBuild(art, rng) {
  const pool = [...GOOD[art]], extra = []; while (extra.length < 3) extra.push(pool.splice(rng.int(pool.length), 1)[0]);
  const attrs = Object.fromEntries(STATS.map(k => [k, 0])); for (let i = 0; i < 6; i++) { const available = STATS.filter(k => attrs[k] < 6); attrs[pick(rng, available)]++; }
  return normalize(art, { extra, attrs, perk: pick(rng, legalPerks(art)) });
}
function mutate(art, b, type, rng) {
  const c = copy(b);
  if (type === 'card') { const pool = GOOD[art].filter(id => !c.extra.includes(id)); c.extra[rng.int(3)] = pick(rng, pool); }
  if (type === 'point') { const donors = STATS.filter(k => c.attrs[k] > 0), targets = STATS.filter(k => c.attrs[k] < 6); const from = pick(rng, donors), to = pick(rng, targets.filter(k => k !== from)); c.attrs[from]--; c.attrs[to]++; }
  if (type === 'perk') c.perk = pick(rng, legalPerks(art).filter(p => p !== c.perk));
  return normalize(art, c);
}
function validate(art, b) {
  if (b.extra.length !== 3 || new Set(b.extra).size !== 3 || b.extra.some(id => !GOOD[art].includes(id))) throw new Error(`${art}: illegal cards ${b.extra}`);
  if (Object.values(b.attrs).reduce((a, b) => a + b, 0) !== 6 || Object.values(b.attrs).some(x => x < 0 || x > 6)) throw new Error(`${art}: illegal points`);
  if (!legalPerks(art).includes(b.perk)) throw new Error(`${art}: illegal perk ${b.perk}`);
}
async function evaluate(art, b, n, opt) {
  validate(art, b); const rows = ARTS.filter(h => h !== art).map(him => ({ a: art, b: him, A: b, B: BUILDS[him] }));
  const data = await laneRows(rows, n, opt), cells = rows.map((r, i) => ({ him: r.b, ...measure(data[i]) }));
  return { field: averageStats(cells), cells };
}
async function baseline(n, opt) {
  try { const file = opt.baseline || path.join(HERE, 'results', `ladder-${n}.json`), x = JSON.parse(await readFile(file, 'utf8')); if (x.n === n && x.seed === (opt.seed || 1000)) return x.rows.filter(r => r.level === 3); } catch {}
  const rows = PAIRS.map(([a, b]) => ({ a, b, A: BUILDS[a], B: BUILDS[b] })), data = await laneRows(rows, n, opt);
  return rows.map((r, i) => ({ pair: pairName(r.a, r.b), a: r.a, b: r.b, level: 3, ...measure(data[i]) }));
}
function orientation(rows, art) {
  const out = [];
  for (const r of rows) if (r.a === art || r.b === art) {
    const him = r.a === art ? r.b : r.a, x = r.a === art ? r : { n: r.n, wins: r.losses, losses: r.wins, draws: r.draws };
    const s = x.rate === undefined ? { ...x, rate: 100 * (x.wins + x.draws / 2) / x.n, ci: ci(x.wins + x.draws / 2, x.n) } : x;
    out.push({ him, ...s });
  }
  return out;
}
export async function search(n, opt = {}) {
  const evalN = opt.eval || (n === 10 ? 10 : 60), restarts = opt.restarts || 2, steps = opt.steps || 4, evalSeed = opt.evalSeed || 4000;
  const trace = [], found = {};
  for (const art of opt.styles || ARTS) {
    const runs = [], seen = new Map(), rng = makeRng(62000 + ARTS.indexOf(art) * 1000);
    const evalBuild = async b => { const k = key(b); if (seen.has(k)) return seen.get(k); const x = await evaluate(art, b, evalN, { ...opt, seed: evalSeed }); seen.set(k, x); return x; };
    for (let restart = 0; restart < restarts; restart++) {
      let b = randomBuild(art, rng), score = await evalBuild(b); const moves = [{ type: 'start', build: b, score }];
      for (let step = 0; step < steps; step++) {
        const type = ['card', 'point', 'perk', 'card'][step % 4], c = mutate(art, b, type, rng), s = await evalBuild(c), accept = s.field.rate > score.field.rate;
        moves.push({ type, accepted: accept, build: c, score: s }); if (accept) { b = c; score = s; }
      }
      runs.push({ restart, final: b, score, moves });
    }
    runs.sort((a, b) => b.score.field.rate - a.score.field.rate || a.restart - b.restart); found[art] = runs[0].final; trace.push({ art, runs, candidates: seen.size });
  }
  const current = await baseline(n, opt), fixed = [];
  for (const art of opt.styles || ARTS) { const x = await evaluate(art, found[art], n, opt); const own = orientation(current, art); fixed.push({ art, build: found[art], field: x.field, cells: x.cells, current: averageStats(own), gap: x.field.rate - averageStats(own).rate }); }
  const foundRows = PAIRS.filter(([a, b]) => found[a] && found[b]).map(([a, b]) => ({ a, b, A: found[a], B: found[b] }));
  const data = await laneRows(foundRows, n, opt), vsFound = foundRows.map((r, i) => ({ pair: pairName(r.a, r.b), a: r.a, b: r.b, ...measure(data[i]) }));
  for (const r of fixed) { r.foundCells = orientation(vsFound, r.art); r.foundField = averageStats(r.foundCells); r.extremeFixed = r.cells.every(x => x.rate > 65) ? 'over65' : r.cells.every(x => x.rate < 35) ? 'under35' : null; r.extremeFound = r.foundCells.length === 3 && r.foundCells.every(x => x.rate > 65) ? 'over65' : r.foundCells.length === 3 && r.foundCells.every(x => x.rate < 35) ? 'under35' : null; }
  return { evalN, evalSeed, restarts, steps, found, trace, fixed, vsFound, current };
}
if (process.argv[1]?.replace(/\\/g, '/').endsWith('/search.mjs')) {
  const q = args(), x = await search(q.n, q);
  console.log(`Population: each found style vs three fixed current level-4 men; both think; ${x.evalN} per pairing for search, ${q.n} for confirmation/found-v-found; seeds shared, sides swapped.`);
  for (const r of x.fixed) console.log(`${r.art}: ${JSON.stringify(r.build)} fixed ${pct(r.field)} current ${pct(r.current)} gap ${fmt(r.gap)} found ${pct(r.foundField)} | ${r.cells.map(c => `${c.him} ${pct(c)}`).join(' | ')}`);
  for (const r of x.vsFound) console.log(`found ${r.pair} ${pct(r)}`);
  await save(q.out || `results/search-${q.n}.json`, { n: q.n, seed: q.seed, ...x });
  const bad = [...x.fixed.flatMap(r => r.cells), ...x.vsFound].filter(r => r.rate === 0 || r.rate === 100); if (bad.length) console.log('TRIAL EXTREMES: ' + bad.map(r => `${r.art || r.pair}:${r.him || ''}`).join(', '));
  last('search', `${Object.keys(x.found).length} builds; ${x.restarts} restarts × ${x.steps} moves; eval ${x.evalN}/pair; confirm ${q.n}/pair; ${bad.length} extreme confirmation cells`);
}
