// PROGRESS3 runner: the probe queue, 2 jobs at a time, each (row, seed) its own process; ONE lines appended to docs/progress3/probe.jsonl
// as they land (a cut run keeps its rows; a rerun skips what is there).  node proto/twohands/tools/progress3/progress3_run.mjs [N=20] [jobs=2]
import fs from 'node:fs'; import { spawn } from 'node:child_process'; import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const OUT = 'docs/progress3/probe.jsonl', LOG = 'docs/progress3/runner.log', JOBS = Math.min(2, +(arg.jobs || 2)), BN = arg.N || '20';
fs.mkdirSync('docs/progress3', { recursive: true });
const ROWS = [];
for (const L of ['hit10', 'dmg1', 'crit5']) ROWS.push([`sharp_${L}_over`, 'usable'], ['cheap_over', `sharp_${L}_over`]);
for (const L of ['hit10', 'dmg1', 'crit5']) ROWS.push([`sharp_${L}_cross`, 'usable']);
ROWS.push(['pickOver', 'pickRhook']);
const done = new Set(fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').split('\n').filter((l) => l.startsWith('ONE ')).map((l) => { const r = JSON.parse(l.slice(4)); return `${r.x}|${r.y}|${r.seed}`; }) : []);
const Q = ROWS.flatMap(([x, y]) => [1, 2, 3, 4].map((s) => [x, y, s])).filter(([x, y, s]) => !done.has(`${x}|${y}|${s}`));
const log = (s) => fs.appendFileSync(LOG, new Date().toISOString() + ' ' + s + '\n');
log(`start: ${Q.length} jobs, ${JOBS} at a time, N=${BN}`);
function one([x, y, s]) { return new Promise((res) => { let out = '';
  const p = spawn(process.execPath, ['proto/twohands/tools/progress3/progress3_probe.mjs', 'probe=one', 'x=' + x, 'y=' + y, 'seed=' + s, 'n=120', 'N=' + BN]);
  p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (out += d));
  p.on('close', (c) => { const l = out.split('\n').find((t) => t.startsWith('ONE ')); if (l) fs.appendFileSync(OUT, l + '\n'); log(`${x} v ${y} seed ${s}: rc ${c} ${l ? 'row written' : 'NO ROW ' + out.slice(-300)}`); res(); }); }); }
let i = 0; await Promise.all(Array.from({ length: JOBS }, async () => { while (i < Q.length) await one(Q[i++]); }));
log('PROGRESS3 QUEUE DONE');
