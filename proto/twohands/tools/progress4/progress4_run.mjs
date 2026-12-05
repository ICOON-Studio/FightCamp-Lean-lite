// PROGRESS4 runner: the probe queue, 2 jobs at a time, each (row, seed) its own process; ONE lines appended to docs/progress4/probe.jsonl
// as they land (a cut run keeps its rows; a rerun skips what is there). Stops taking jobs on a watchdog RED and waits for it to clear.
//   node proto/twohands/tools/progress4/progress4_run.mjs [set=main|n60|<x>:<y>,<x>:<y>] [N=20] [jobs=2]
import fs from 'node:fs'; import { spawn, spawnSync } from 'node:child_process'; import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const OUT = 'docs/progress4/probe.jsonl', LOG = 'docs/progress4/runner.log', JOBS = Math.min(2, +(arg.jobs || 2)), BN = arg.N || '20', SET = arg.set || 'main';
fs.mkdirSync('docs/progress4', { recursive: true });
const MAIN = [['cheap1_over', 'usable'], ['cheap1_cross', 'usable'], ['cheap1_hook', 'usable'], ['sharp5', 'usable'], ['heavy1', 'usable'], ['engine1', 'usable'],
  ['sharp5', 'heavy1'], ['sharp5', 'engine1'], ['heavy1', 'engine1'], ['pickOver', 'pickRhook']];
const ROWS = SET === 'main' ? MAIN : SET === 'n60' ? [['cheap1_over', 'usable']] : SET.split(',').map((p) => p.split(':'));
const done = new Set(fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').split('\n').filter((l) => l.startsWith('ONE ')).map((l) => { const r = JSON.parse(l.slice(4)); return `${r.x}|${r.y}|${r.seed}|${r.N}`; }) : []);
const Q = ROWS.flatMap(([x, y]) => [1, 2, 3, 4].map((s) => [x, y, s])).filter(([x, y, s]) => !done.has(`${x}|${y}|${s}|${BN}`));
const log = (s) => fs.appendFileSync(LOG, new Date().toISOString() + ' ' + s + '\n');
const red = () => spawnSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'ops/Tools/pc_watchdog.ps1', '-Once'], { windowsHide: true }).status === 1;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
log(`start: set ${SET}, ${Q.length} jobs, ${JOBS} at a time, N=${BN}`);
function one([x, y, s]) { return new Promise((res) => { let out = '';
  const p = spawn(process.execPath, ['proto/twohands/tools/progress4/progress4_probe.mjs', 'probe=one', 'x=' + x, 'y=' + y, 'seed=' + s, 'n=120', 'N=' + BN], { windowsHide: true });
  p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (out += d));
  p.on('close', (c) => { const l = out.split('\n').find((t) => t.startsWith('ONE ')); if (l) fs.appendFileSync(OUT, l + '\n'); log(`${x} v ${y} seed ${s} N=${BN}: rc ${c} ${l ? 'row written' : 'NO ROW ' + out.slice(-300)}`); res(); }); }); }
let i = 0; await Promise.all(Array.from({ length: JOBS }, async () => { while (i < Q.length) { while (red()) { log('watchdog RED: waiting'); await sleep(120000); } await one(Q[i++]); } }));
log(`PROGRESS4 QUEUE DONE (set ${SET}, N=${BN})`);
