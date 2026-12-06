// PROGRESS6 runner: the probe queue, 2 jobs at a time, each (row, seed) its own process; ONE lines appended to docs/progress6/probe.jsonl
// as they land (a cut run keeps its rows; a rerun skips what is there). Stops taking jobs on a watchdog RED and waits for it to clear.
//   node proto/twohands/tools/progress6/progress6_run.mjs [set=ctl|lever|family|family2|fp|<x>:<y>:<nm>:<res>:<fp>] [N=20] [jobs=2] [seeds=1 2 3 4]
import fs from 'node:fs'; import { spawn, spawnSync } from 'node:child_process'; import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const OUT = 'docs/progress6/probe.jsonl', LOG = 'docs/progress6/runner.log', JOBS = Math.min(2, +(arg.jobs || 2)), BN = arg.N || '20';
fs.mkdirSync('docs/progress6', { recursive: true });
// [x, y, nomirror, res, fp, seeds] - the control sweep (reserve 0 / 3 / 6 / the within-bout 0v6, all Usable v Usable, different men),
// PROGRESS5's control pick (Overhand / Right Hook), the -1 stamina lever, and the four family rows of step 3.
const ROWS = {
  ctl: [['usable', 'usable', '1', '0', '', [1, 2]], ['usable', 'usable', '1', '3', '', [1, 2]], ['usable', 'usable', '1', '6', '', [1, 2, 3, 4]],
    ['usable', 'usable', '1', '0v6', '', [1, 2]], ['pickOver', 'pickRhook', '0', '6', '', [1, 2, 3, 4]]],
  lever: [['cheap1_over', 'usable', '0', '6', '', [1, 2, 3, 4]]],
  family: [['engine2', 'usable', '0', '6', '', [1, 2, 3, 4]], ['engine3', 'usable', '0', '6', '', [1, 2, 3, 4]], ['jabpayR', 'usable', '0', '6', '', [1, 2, 3, 4]], ['heavy2c1', 'usable', '0', '6', '', [1, 2, 3, 4]]],
  family2: [['engine2', 'usable', '0', '6', '', [5, 6, 7, 8]], ['engine3', 'usable', '0', '6', '', [5, 6, 7, 8]], ['jabpayR', 'usable', '0', '6', '', [5, 6, 7, 8]], ['heavy2c1', 'usable', '0', '6', '', [5, 6, 7, 8]]],
};
const SET = arg.set || 'ctl';
const ROWS_SET = SET in ROWS ? ROWS[SET] : SET.split(',').map((p) => { const q = p.split(':'); return [q[0], q[1], q[2] || '0', q[3] || '6', q[4] || '', (q[5] ? q[5].split(' ').map(Number) : [1, 2, 3, 4])]; });
const SEEDS = arg.seeds ? arg.seeds.split(' ').map(Number) : null;
const done = new Set(fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').split('\n').filter((l) => l.startsWith('ONE ')).map((l) => { const r = JSON.parse(l.slice(4)); return `${r.x}|${r.y}|${r.seed}|${r.N}|${r.res}|${r.fp}`; }) : []);
const Q = ROWS_SET.flatMap(([x, y, nm, res, fp, sd]) => (SEEDS || sd).map((s) => [x, y, nm, res, fp, s])).filter(([x, y, nm, res, fp, s]) => !done.has(`${x}|${y}|${s}|${BN}|${res}|${fp}`));
const log = (s) => fs.appendFileSync(LOG, new Date().toISOString() + ' ' + s + '\n');
const red = () => spawnSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'ops/Tools/pc_watchdog.ps1', '-Once'], { windowsHide: true }).status === 1;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
log(`start: set ${SET}, ${Q.length} jobs, ${JOBS} at a time, N=${BN}`);
function one([x, y, nm, res, fp, s]) { return new Promise((res2) => { let out = '';
  const p = spawn(process.execPath, ['proto/twohands/tools/progress6/progress6_probe.mjs', 'probe=one', 'x=' + x, 'y=' + y, 'seed=' + s, 'n=120', 'N=' + BN, 'nomirror=' + nm, 'res=' + res, ...(fp ? ['fp=' + fp] : [])], { windowsHide: true });
  p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (out += d));
  p.on('close', (c) => { const l = out.split('\n').find((t) => t.startsWith('ONE ')); if (l) fs.appendFileSync(OUT, l + '\n'); log(`${x} v ${y} seed ${s} N=${BN} res=${res}${fp ? ' fp=' + fp : ''}: rc ${c} ${l ? 'row written' : 'NO ROW ' + out.slice(-300)}`); res2(); }); }); }
let i = 0; await Promise.all(Array.from({ length: JOBS }, async () => { while (i < Q.length) { while (red()) { log('watchdog RED: waiting'); await sleep(120000); } await one(Q[i++]); } }));
log(`PROGRESS6 QUEUE DONE (set ${SET}, N=${BN})`);
