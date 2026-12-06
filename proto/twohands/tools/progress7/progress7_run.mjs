// PROGRESS7 runner: the staged fixed-plan grid, 2 node jobs at a time (each job its own process), ONE lines appended to
// docs/progress7/probe.jsonl as they land (a cut run keeps its rows; a rerun skips what is there). The watchdog is read before a job starts
// (at most once a minute); on RED no job starts until it clears.
//   node proto/twohands/tools/progress7/progress7_run.mjs stage=<trial|s1|s1b|s2|react|conf1|conf2|l2a|l2b|auto> [jobs=2]
// Stages (per row: usable = the control, engine3 = Engine +3, jabpayR = Sharp hands; y = Usable, the house odds bot, reserve 6):
//   s1    THE LEAD SCREEN, pooled over the rows: every lead (276) with the answer 'zone', react f, level 1, seed 1, 3 bouts a row (j0 0 / 3 / 6:
//         the 9 ordered pairs once over the three rows) - 9 bouts a lead
//   s1b   per row, the top 20 leads of s1, seed 2, 18 bouts (every pair twice)
//   s2    THE COARSE GRID, per row: the top 3 leads of s1b x every answer rule (10), react f, level 1, seed 3, 48 bouts a plan
//   react the top 8 coarse plans with react l, seed 3, 48 bouts
//   conf1 the top 8 coarse plans (s2 + react), fresh seeds 11 / 12, 240 bouts; conf2 the top 5 of conf1, seeds 13 / 14 (480 a plan)
//   l2a   the top 3 at n=480 (level 1) against the level-2 bot, seeds 11 / 12 (240); l2b the top 1 of l2a, seeds 13 / 14 (480)
import fs from 'node:fs'; import { spawn, spawnSync } from 'node:child_process'; import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const OUT = 'docs/progress7/probe.jsonl', LOG = 'docs/progress7/runner.log', JOBS = Math.min(2, +(arg.jobs || 2));
fs.mkdirSync('docs/progress7', { recursive: true });
export const ROWS = ['usable', 'engine3', 'jabpayR'];
export const FULL10 = ['jab', 'bjab', 'cross', 'hook', 'stiff', 'check', 'over', 'upper', 'bhook', 'rhook'];
export const ANS = ['none', 'blockH', 'blockB', 'slip', 'roll', 'back', 'clinch', 'trade', 'zone', 'sr'];
const REACH = { jab: 2, bjab: 2, cross: 2, hook: 1, stiff: 2, check: 2, over: 2, upper: 1, bhook: 1, rhook: 1 }, COST = { jab: 1, bjab: 1, cross: 2, hook: 2, stiff: 1, check: 2, over: 3, upper: 3, bhook: 2, rhook: 2 };
// every lead: 1 card (10), 2 cards in both orders (90), 3 cards (120 sets, one order: the longest reach first, then the cheapest, so the
// opener reaches from Mid and is the one he can still pay) - all with step mode 'in'; and the same with step mode 'back' when every card reaches Mid (56).
export function leads() { const canon = (s) => [...s].sort((a, b) => REACH[b] - REACH[a] || COST[a] - COST[b] || FULL10.indexOf(a) - FULL10.indexOf(b)), L = [];
  for (const a of FULL10) L.push([a]); for (const a of FULL10) for (const b of FULL10) if (a !== b) L.push([a, b]);
  for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) for (let k = j + 1; k < 10; k++) L.push(canon([FULL10[i], FULL10[j], FULL10[k]]));
  const out = L.map((c) => c.join('.') + '_in'); for (const c of L) if (c.every((id) => REACH[id] === 2)) out.push(c.join('.') + '_back'); return out; }
export const readRows = (f = OUT) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter((l) => l.startsWith('ONE ')).map((l) => JSON.parse(l.slice(4))) : []);
export function sum(rows, f) { const m = {}; for (const r of rows) if (f(r)) { const o = (m[r.plan] ||= { plan: r.plan, w: 0, n: 0, early: 0, rds: 0, cards: 0 }); o.w += r.w; o.n += r.n; o.early += r.early; o.rds += r.rds; o.cards += r.cards; } return Object.values(m).sort((a, b) => b.w / b.n - a.w / a.n || (a.plan < b.plan ? -1 : 1)); }
const leadOf = (p) => p.split('_').slice(0, 2).join('_');
export function jobsFor(stage, R) { const J = [];
  const add = (x, plan, seed, n, lv = 1, y = 'usable', j0 = 0) => J.push({ st: stage, x, y, plan, seed, n, lv, j0 });
  if (stage === 'trial') { add('pickOver', '', 1, 120, 1, 'pickRhook'); add('engine3', 'jab.cross.hook_in_blockH_f', 1, 120); return J; }
  for (const x of ROWS) { const mine = (st, lv = 1) => (r) => r.x === x && r.st === st && r.lv === lv;
    if (stage === 's1') for (const l of leads()) add(x, l + '_zone_f', 1, 3, 1, 'usable', 3 * ROWS.indexOf(x));
    if (stage === 's1b') for (const p of sum(R, (r) => r.st === 's1').slice(0, 20)) add(x, p.plan, 2, 18);
    const top3 = () => sum(R, mine('s1b')).slice(0, 3).map((p) => leadOf(p.plan));
    if (stage === 's2') for (const l of top3()) for (const a of ANS) add(x, l + '_' + a + '_f', 3, 48);
    const coarse = () => sum(R, (r) => r.x === x && (r.st === 's2' || r.st === 'react') && r.lv === 1);
    if (stage === 'react') for (const p of coarse().filter((p) => p.plan.endsWith('_f')).slice(0, 8)) add(x, p.plan.replace(/_f$/, '_l'), 3, 48);
    const conf = (st, k) => sum(R, (r) => r.x === x && r.lv === 1 && (r.st === 'conf1' || r.st === 'conf2')).slice(0, k);
    if (stage === 'conf1') for (const p of coarse().slice(0, 8)) for (const s of [11, 12]) add(x, p.plan, s, 120);
    if (stage === 'conf2') for (const p of conf('conf1', 5)) for (const s of [13, 14]) add(x, p.plan, s, 120);
    if (stage === 'l2a') { const c2 = new Set(R.filter((r) => r.x === x && r.st === 'conf2').map((r) => r.plan)); for (const p of sum(R, (r) => r.x === x && r.lv === 1 && (r.st === 'conf1' || r.st === 'conf2') && c2.has(r.plan)).slice(0, 3)) for (const s of [11, 12]) add(x, p.plan, s, 120, 2); }
    if (stage === 'l2b') for (const p of sum(R, (r) => r.x === x && r.lv === 2 && r.st === 'l2a').slice(0, 1)) for (const s of [13, 14]) add(x, p.plan, s, 120, 2); }
  return J; }
const key = (j) => [j.x, j.y, j.lv, j.plan, j.seed, j.n, j.j0 || 0].join('|');
const log = (s) => fs.appendFileSync(LOG, new Date().toISOString() + ' ' + s + '\n');
let wdAt = 0, wdRed = false;
const red = () => { if (Date.now() - wdAt > 60000) { wdAt = Date.now(); wdRed = spawnSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'ops/Tools/pc_watchdog.ps1', '-Once'], { windowsHide: true }).status === 1; } return wdRed; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function one(j) { return new Promise((res) => { let out = '';
  const p = spawn(process.execPath, ['proto/twohands/tools/progress7/progress7_probe.mjs', 'probe=one', 'x=' + j.x, 'y=' + j.y, 'seed=' + j.seed, 'n=' + j.n, 'lv=' + j.lv, 'j0=' + (j.j0 || 0), 'N=20', 'res=6', ...(j.plan ? ['plan=' + j.plan] : [])], { windowsHide: true });
  p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (out += d));
  p.on('close', (c) => { const l = out.split('\n').find((t) => t.startsWith('ONE ')); if (l) fs.appendFileSync(OUT, 'ONE ' + JSON.stringify({ st: j.st, ...JSON.parse(l.slice(4)) }) + '\n');
    log(`${j.st} ${j.x} v ${j.y} L${j.lv} ${j.plan || '-'} seed ${j.seed} n=${j.n}: rc ${c} ${l ? 'row written' : 'NO ROW ' + out.slice(-300)}`); res(); }); }); }
async function runStage(stage) { const done = new Set(readRows().map(key)), Q = jobsFor(stage, readRows()).filter((j) => !done.has(key(j)));
  log(`start: stage ${stage}, ${Q.length} jobs, ${JOBS} at a time`); let i = 0;
  await Promise.all(Array.from({ length: JOBS }, async () => { while (i < Q.length) { while (red()) { log('watchdog RED: waiting'); await sleep(120000); wdAt = 0; } await one(Q[i++]); } }));
  log(`stage ${stage} done`); }
if (process.argv[1] && process.argv[1].endsWith('progress7_run.mjs')) {
  const ST = arg.stage || 'trial', ALL = ['s1', 's1b', 's2', 'react', 'conf1', 'conf2', 'l2a', 'l2b'];
  for (const s of ST === 'auto' ? ALL : ST.split(',')) await runStage(s);
  log(`PROGRESS7 QUEUE DONE (stage ${ST})`); }
