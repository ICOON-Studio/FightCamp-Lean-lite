// READSTRIP2 runner: node readstrip2_run.mjs <queue.txt> [jobs=2] [out=docs/readstrip2/probe.jsonl]. A queue line: cfg|arm|row|seed|n (# = comment).
// Each (cfg, row, seed) is its own node process, at most 2 at once; the watchdog before each start (exit 1 = RED: wait 5 min and ask again).
// Rows already in the out file are skipped (re-run safe). Logs: docs/readstrip2/logs/.
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import os from 'node:os'; try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch {}
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.resolve(here, '../../../..');
const opt = Object.fromEntries(process.argv.slice(3).map((x) => x.split('=')));
const out = path.resolve(repo, opt.out || 'docs/readstrip2/probe.jsonl'), logs = path.join(repo, 'docs/readstrip2/logs'), J = +(opt.jobs || 2);
const WD = fs.existsSync(path.join(repo, 'ops/Tools/pc_watchdog.ps1')) ? path.join(repo, 'ops/Tools/pc_watchdog.ps1') : 'E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1';
fs.mkdirSync(logs, { recursive: true });
const done = fs.existsSync(out) ? new Set(fs.readFileSync(out, 'utf8').split('\n').filter(Boolean).map((l) => { const o = JSON.parse(l); return o.cfg + '|' + o.name + '|' + o.seed; })) : new Set();
const jobs = fs.readFileSync(process.argv[2], 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l) => { const [cfg, arm, row, seed, n] = l.split('|'); return { cfg, arm, row, seed, n: n || '20' }; }).filter((j) => !done.has(j.cfg + '|' + j.row + '|' + j.seed));
const ts = () => new Date().toISOString().slice(11, 19);
const green = () => { try { execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', WD, '-Once'], { stdio: 'pipe', windowsHide: true }); return true; } catch (e) { console.log(ts() + ' WATCHDOG RED: ' + String(e.stdout || '').trim().slice(0, 200)); return false; } };
console.log(ts() + ' ' + jobs.length + ' jobs (' + done.size + ' rows already in ' + path.basename(out) + '), ' + J + ' at once');
let i = 0, live = 0, fail = 0;
await new Promise((resolve) => {
  const next = async () => {
    while (live < J && i < jobs.length) { if (!green()) { await new Promise((r) => setTimeout(r, 300000)); continue; }
      const j = jobs[i++]; live++; const name = j.cfg + '_' + j.row.replace(/[@:]/g, '-') + '_s' + j.seed, lf = fs.openSync(path.join(logs, name + '.log'), 'w'), t = Date.now();
      const p = spawn(process.execPath, [path.join(here, 'readstrip2_probe.mjs'), 'n=' + j.n, 'seed=' + j.seed, 'runs=' + j.row, 'name=' + j.cfg, 'arm=' + (j.arm === '-' ? '' : j.arm), 'out=' + out], { stdio: ['ignore', lf, lf], windowsHide: true });
      p.on('exit', (c) => { live--; if (c) fail++; console.log(ts() + ' ' + (c ? 'FAIL ' + c : 'ok') + ' ' + name + ' ' + ((Date.now() - t) / 1000).toFixed(0) + ' s (' + i + '/' + jobs.length + ')'); if (i >= jobs.length && !live) resolve(); else next(); }); }
    if (i >= jobs.length && !live) resolve(); };
  next(); });
console.log(ts() + ' RUNNER DONE ' + process.argv[2] + ' (' + fail + ' failed)');
