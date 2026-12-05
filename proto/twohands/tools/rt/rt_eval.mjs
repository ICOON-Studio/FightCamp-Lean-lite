// RTMIX4 (S600): every bar of ops/research/TASK_RTMIX4.md item 6 on one rule set (tune= / bot= as rt_probe.mjs), in worker threads.
// node rt_probe.mjs probe=set [tune=...] [bot={json}] [n=360] [jobs=4] [grid=1]. Population: Silk / Iron / Ghost, every ordered pair of two
// DIFFERENT men, corners swapped every other cycle (rt_grid.mjs row). "reader" = BOT defaults (a player who reads); "page" = the page's opponent.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { D } from '../../rt/rt_data.mjs';
import { castInfo } from '../../rt/rt_rules.mjs';
import { makeBot, PAGE } from '../../rt/rt_bots.mjs';
import { applyArgs, row, fixedLine, grid } from './rt_grid.mjs';
import { read } from './rt_probe3.mjs';
// a policy from a plain spec (so a worker thread can rebuild it): { bot: opts, page: true, stance: 'press', clinchAt: 13 } | { line: {...} }
export function mk(sp) {
  if (sp.line) return fixedLine(sp.line);
  return (seed) => { const b = makeBot((sp.bot && sp.bot.kind) || 'reader', { seed, ...(sp.page ? PAGE : {}), ...(sp.bot || {}) });
    if (!sp.stance && !sp.clinchAt) return b;
    return (s, i) => { const inp = b(s, i); if (sp.stance) inp.stance = sp.stance; const f = s.f[i], o = s.f[1 - i], ci = castInfo(s, o);
      if (sp.clinchAt && ci && ci.known && !f.cast && f.clinchLeft > 0 && s.band <= 1 && D.punches[ci.id].dmg >= sp.clinchAt && ci.el >= D.reveal * ci.dur + 0.45) return { stance: inp.stance, clinch: true };
      return inp; }; };
}
export const ROWS = [
  // the stance and clinch rows give BOTH men the page opponent's tools (a forced-stance man without the feint or clinch measures the
  // missing tools, not the stance); the plain-reader rows stay as information
  ['reader v page (info)', {}, { page: true }, [0, 100]],
  ['forced Press v page', { page: true, stance: 'press' }, { page: true }, [42, 58]],
  ['forced Hold v page', { page: true, stance: 'hold' }, { page: true }, [42, 58]],
  ['forced Box v page', { page: true, stance: 'box' }, { page: true }, [42, 58]],
  ['clinch on every seen heavy (13+) punch v page', { page: true, clinchAt: 13 }, { page: true }, [50, 56]],
  ['forced Press, plain reader v page (info)', { stance: 'press' }, { page: true }, [0, 100]],
  ['situation reader v never guesses', { bot: { sitRead: true } }, { bot: { noGuess: true } }, [60, 100]],
  ['oracle 0.7 v never guesses', { bot: { oracle: 0.7 } }, { bot: { noGuess: true } }, [60, 65]],
  ['oracle 0.6 v never guesses', { bot: { oracle: 0.6 } }, { bot: { noGuess: true } }, [0, 100]],
  ['oracle 0.5 v never guesses', { bot: { oracle: 0.5 } }, { bot: { noGuess: true } }, [0, 100]],
  ['habit reader v never guesses', {}, { bot: { noGuess: true } }, [0, 100]],
  ['reader v reader (early endings)', {}, {}, [42, 58], [8, 25]],
];
function runSpecs(specs, n, arg, jobs) {
  if (jobs <= 1) return Promise.resolve(specs.map(([nm, x, y]) => row(nm, mk(x), mk(y), n)));
  const parts = Array.from({ length: jobs }, (_, j) => specs.filter((_, i) => i % jobs === j)).filter(p => p.length);
  return Promise.all(parts.map(sp => new Promise((ok, no) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: { specs: sp, n, arg } });
    w.on('message', ok); w.on('error', no); }))).then(r => r.flat());
}
if (!isMainThread && workerData && workerData.specs) { applyArgs(workerData.arg); runSpecs(workerData.specs, workerData.n, workerData.arg, 1).then(r => parentPort.postMessage(r)); }
export async function evalSet(arg, log = console.log) {
  const n = +(arg.n || 360), jobs = +(arg.jobs || 4); let fails = 0; const bad = [];
  const chk = (what, v, [lo, hi]) => { const ok = v >= lo && v <= hi; if (!ok) { fails++; bad.push(what + ' ' + v); } log('SET ' + (ok ? 'PASS' : 'FAIL') + ' ' + what + ': ' + v + ' (bar ' + lo + '-' + hi + ')'); };
  log('SET tune=' + (arg.tune || '-') + ' bot=' + (arg.bot || '-') + ' n=' + n);
  const res = await runSpecs(ROWS, n, arg, jobs);
  for (const r of res) { const spec = ROWS.find(x => x[0] === r.row); log('  ' + JSON.stringify(r)); chk(r.row, r.win, spec[3]); if (spec[4]) chk(r.row + ' stopped', r.stopped, spec[4]); }
  const rr = read(Math.min(n, 180)); log('  in-time share by round ' + JSON.stringify(rr.inTimeByRound) + ' (reader v reader, n=' + rr.n + ', len ' + rr.len + ' s)');
  if (arg.grid !== '0') { const g = await grid(arg, log); chk('grid best fixed line ' + g.best.row + ' v page', g.best.win, [0, 58]);
    for (const [c, v] of Object.entries(g.best.cells)) chk('best line as ' + c, v, [40, 60]); }
  log('RTMIX4 SET fails=' + fails + (bad.length ? ' [' + bad.join('; ') + ']' : '')); return { fails, bad };
}
