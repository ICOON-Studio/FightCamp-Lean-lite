// QFORMAT1 runner (lock3_run.mjs, ONE process): a queue file of jobs, 2 node processes at most, the watchdog (ops/Tools/pc_watchdog.ps1 -Once) before each start
// (read at most once a minute; RED = no start until it clears). Each job's ONE line goes to docs/qformat1/probe.jsonl with its name; a rerun skips
// the jobs already there. Queue line: <name> <probe args...>   (e.g. "bf12 mode=plan plan=bjab.bhook.rhook_in_zone_f lv=1 seed=11 n=120 tune=blockFade:12")
//   node proto/twohands/tools/lock3/lock3_run.mjs queue=docs/qformat1/queueA.txt [jobs=2]
import fs from 'node:fs'; import { spawn, spawnSync } from 'node:child_process'; import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const OUT = arg.out || 'docs/qformat1/probe.jsonl', LOG = 'docs/qformat1/runner.log', JOBS = 1;
const Q0 = fs.readFileSync(arg.queue, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
const keyOf = (l) => l.replace(/\s+/g, ' ');
const done = new Set(fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l).job) : []);
const Q = Q0.filter((l) => !done.has(keyOf(l)));
const log = (s) => fs.appendFileSync(LOG, new Date().toISOString() + ' ' + s + '\n');
let wdAt = 0, wdRed = false;
const red = () => { if (Date.now() - wdAt > 60000) { wdAt = Date.now(); wdRed = spawnSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'ops/Tools/pc_watchdog.ps1', '-Once'], { windowsHide: true }).status === 1; } return wdRed; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function one(line) { return new Promise((res) => { let out = ''; const [name, ...args] = line.split(/\s+/);
  const p = spawn(process.execPath, ['proto/twohands/tools/qformat1/qformat1_probe.mjs', ...args], { windowsHide: true });
  p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (out += d));
  p.on('close', (c) => { const l = out.split('\n').find((t) => t.startsWith('ONE ')); if (l) fs.appendFileSync(OUT, JSON.stringify({ job: keyOf(line), name, ...JSON.parse(l.slice(4)) }) + '\n');
    log(line + ': rc ' + c + (l ? ' row written' : ' NO ROW ' + out.slice(-400))); res(); }); }); }
log('start ' + arg.queue + ': ' + Q.length + ' jobs (' + (Q0.length - Q.length) + ' already done), ' + JOBS + ' at a time'); let i = 0;
await Promise.all(Array.from({ length: JOBS }, async () => { while (i < Q.length) { while (red()) { log('watchdog RED: waiting'); await sleep(300000); wdAt = 0; } await one(Q[i++]); } }));
log('QUEUE DONE ' + arg.queue);
