// LOCK1A runner: node lock1a_run.mjs <queue.txt> [jobs=2]. A queue line: cfg|tune|row|seed|n (# = comment). Each (row, seed) is its own node process, at most 2 at once;
// the watchdog before each start (exit 1 = RED: wait 5 min and ask again). Every finished row is appended to docs/lock1a/probe.jsonl by the probe itself.
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import os from 'node:os'; try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch {}
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.resolve(here, '../../../..'), out = path.join(repo, 'docs/lock1a/probe.jsonl'), logs = path.join(repo, 'docs/lock1a/logs');
fs.mkdirSync(logs, { recursive: true });
const q = process.argv[2], J = +((process.argv.find((x) => x.startsWith('jobs=')) || 'jobs=2').slice(5));
const done = fs.existsSync(out) ? new Set(fs.readFileSync(out, 'utf8').split('\n').filter(Boolean).map((l) => { const o = JSON.parse(l); return o.cfg + '|' + o.name + '|' + o.seed; })) : new Set();
const jobs = fs.readFileSync(q, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l) => { const [cfg, tune, row, seed, n] = l.split('|'); return { cfg, tune, row, seed, n: n || '20' }; }).filter((j) => !done.has(j.cfg + '|' + j.row + '|' + j.seed));
const ts = () => new Date().toISOString().slice(11, 19);
const green = () => { try { execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(repo, 'ops/Tools/pc_watchdog.ps1'), '-Once'], { stdio: 'pipe', windowsHide: true }); return true; } catch (e) { console.log(ts() + ' WATCHDOG RED: ' + String(e.stdout || '').trim().slice(0, 300)); return false; } };
console.log(ts() + ' ' + jobs.length + ' jobs (' + (done.size) + ' rows already in probe.jsonl), ' + J + ' at once');
let i = 0, live = 0, fail = 0;
await new Promise((resolve) => {
  const next = async () => {
    while (live < J && i < jobs.length) { if (!green()) { await new Promise((r) => setTimeout(r, 300000)); continue; }
      const j = jobs[i++]; live++; const name = j.cfg + '_' + j.row.replace('@', '-at-') + '_s' + j.seed, lf = fs.openSync(path.join(logs, name + '.log'), 'w'), t = Date.now();
      const p = spawn(process.execPath, [path.join(here, 'lock1a_probe.mjs'), 'n=' + j.n, 'seed=' + j.seed, 'runs=' + j.row, 'name=' + j.cfg, ...(j.tune && j.tune !== '-' ? ['tune=' + j.tune] : []), 'out=' + out], { stdio: ['ignore', lf, lf], windowsHide: true });
      p.on('exit', (c) => { live--; if (c) fail++; console.log(ts() + ' ' + (c ? 'FAIL ' + c : 'ok') + ' ' + name + ' ' + ((Date.now() - t) / 1000).toFixed(0) + ' s (' + i + '/' + jobs.length + ')'); if (i >= jobs.length && !live) resolve(); else next(); }); }
    if (i >= jobs.length && !live) resolve(); };
  next(); });
console.log(ts() + ' RUNNER DONE ' + q + ' (' + fail + ' failed)');
