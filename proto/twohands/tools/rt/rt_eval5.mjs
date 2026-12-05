// RTMIX5 (S600): every bar of ops/research/TASK_RTMIX5.md item 6 on one rule set (tune= / bot= / page= as rt_probe.mjs), in worker threads.
// node rt_probe.mjs probe=set5 [tune=...] [bot={json}] [page={json}] [n=360] [jobs=4] [grid=1] [only=a,b]. Population: Silk / Iron / Ghost,
// every ordered pair of two DIFFERENT men, corners swapped every other cycle (rt_grid.mjs row). "reader" = BOT defaults; "page" = the page's opponent.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { FIGHTERS } from '../../rt/rt_data.mjs';
import { applyArgs, row, grid } from './rt_grid.mjs';
import { mk } from './rt_eval.mjs';
import { read } from './rt_probe3.mjs';
const KINDS = Object.keys(FIGHTERS), NM = k => FIGHTERS[k].name;
// [name, x spec, y spec, bar on win | null (printed only), { stopped, kdPerStop, draws, tens } bars, only = x's fighter]
export const ROWS5 = [
  ['reader v page (info)', {}, { page: true }, null],
  ['forced Press v page (printed: waits for the range rule)', { page: true, stance: 'press' }, { page: true }, null],
  ['forced Hold v page (printed)', { page: true, stance: 'hold' }, { page: true }, null],
  ['forced Box v page (printed)', { page: true, stance: 'box' }, { page: true }, null],
  ['clinch on every seen heavy (13+) punch v page', { page: true, clinchAt: 13 }, { page: true }, [45, 56]],
  ['guess 50% right v never guesses', { bot: { oracle: 0.5 } }, { bot: { noGuess: true } }, [46, 54]],
  ['guess 70% right v never guesses', { bot: { oracle: 0.7 } }, { bot: { noGuess: true } }, [60, 65]],
  ['guess 90% right v never guesses', { bot: { oracle: 0.9 } }, { bot: { noGuess: true } }, [0, 80]],
  ['situation reader v never guesses (his habits ON)', { bot: { sitRead: true, habits: false } }, { bot: { noGuess: true, habits: true } }, [60, 100]],
  ['CONTROL situation reader v never guesses with NO habits', { bot: { sitRead: true, habits: false } }, { bot: { noGuess: true, habits: false } }, [48, 54]],
  ['reader v reader (habits as set)', {}, {}, [42, 58], { stopped: [8, 25], kdPerStop: [2, 3.5], draws: [0, 12], tens: [0, 35] }],
  ['reader v reader, habits ON', { bot: { habits: true } }, { bot: { habits: true } }, [42, 58]],
  ...KINDS.flatMap(k => [[NM(k) + ' habits ON v plain reader', { bot: { habits: true } }, { bot: { habits: false } }, null, null, k],
    [NM(k) + ' habits OFF v plain reader', { bot: { habits: false } }, { bot: { habits: false } }, null, null, k]]),
];
function runSpecs(specs, n, arg, jobs) {
  const one = ([nm, x, y, , , only]) => row(nm, mk(x), mk(y), n * (only ? 3 : 1), only ? (ka, kb, me) => (me ? kb : ka) === only : undefined);
  if (jobs <= 1) return Promise.resolve(specs.map(one));
  const parts = Array.from({ length: jobs }, (_, j) => specs.filter((_, i) => i % jobs === j)).filter(p => p.length);
  return Promise.all(parts.map(sp => new Promise((ok, no) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: { specs5: sp, n, arg } });
    w.on('message', ok); w.on('error', no); }))).then(r => r.flat());
}
if (!isMainThread && workerData && workerData.specs5) { applyArgs(workerData.arg); runSpecs(workerData.specs5, workerData.n, workerData.arg, 1).then(r => parentPort.postMessage(r)); }
// a fighter's win % in a symmetric row from its cells ("Silk v Iron" = x Silk's win %)
const fighterWin = (cells, k) => { const v = []; for (const [c, w] of Object.entries(cells)) { const [a, b] = c.split(' v '); if (a === NM(k)) v.push(w); if (b === NM(k)) v.push(100 - w); }
  return +(v.reduce((x, y) => x + y, 0) / v.length).toFixed(1); };
export async function evalSet5(arg, log = console.log) {
  const n = +(arg.n || 360), jobs = +(arg.jobs || 4); let fails = 0; const bad = [], val = {};
  const chk = (what, v, [lo, hi]) => { const ok = v >= lo && v <= hi; if (!ok) { fails++; bad.push(what + ' ' + v); } log('SET5 ' + (ok ? 'PASS' : 'FAIL') + ' ' + what + ': ' + v + ' (bar ' + lo + '-' + hi + ')'); };
  log('SET5 tune=' + (arg.tune || '-') + ' bot=' + (arg.bot || '-') + ' page=' + (arg.page || '-') + ' n=' + n);
  const only = arg.only ? arg.only.split(',') : null, specs = ROWS5.filter((r, i) => !only || only.some(o => r[0].toLowerCase().includes(o.toLowerCase())));
  const res = await runSpecs(specs, n, arg, jobs);
  for (const r of res) { const sp = ROWS5.find(x => x[0] === r.row); val[r.row] = r; log('  ' + JSON.stringify(r));
    if (sp[3]) chk(r.row, r.win, sp[3]); if (sp[4]) for (const [k, b] of Object.entries(sp[4])) chk(r.row + ' ' + k, r[k], b); }
  const rr = val['reader v reader (habits as set)'], rh = val['reader v reader, habits ON'];
  if (rr) { for (const k of KINDS) chk('fighter ' + NM(k) + ', reader v reader', fighterWin(rr.cells, k), [42, 58]);
    chk('Silk v Iron, reader v reader', +((rr.cells['Silk v Iron'] + 100 - rr.cells['Iron v Silk']) / 2).toFixed(1), [38, 62]); }
  if (rh) for (const k of KINDS) chk('fighter ' + NM(k) + ', reader v reader with habits ON', fighterWin(rh.cells, k), [42, 58]);
  for (const k of KINDS) { const on = val[NM(k) + ' habits ON v plain reader'], off = val[NM(k) + ' habits OFF v plain reader'];
    if (on && off) chk(NM(k) + ' habits ON minus OFF v the plain reader', +(on.win - off.win).toFixed(1), [-3, 3]); }
  if (!only) { const r1 = read(Math.min(n, 180)); log('  in-time share by round ' + JSON.stringify(r1.inTimeByRound) + ' (reader v reader, n=' + r1.n + ', stopped ' + r1.stopped + ')');
    const r2 = read(Math.min(n, 180), { sitRead: true }, { habits: true, noGuess: true });
    log('  situation reader v never-guesser with habits: in-time by round ' + JSON.stringify(r2.x.inTimeByRound) + ' win ' + r2.x.win); }
  if (arg.grid !== '0' && !only) { const g = await grid(arg, log); chk('grid best fixed line ' + g.best.row + ' v page', g.best.win, [0, 58]);
    for (const [c, v] of Object.entries(g.best.cells)) chk('best line as ' + c, v, [40, 60]); }
  log('RTMIX5 SET fails=' + fails + (bad.length ? ' [' + bad.join('; ') + ']' : '')); return { fails, bad, val };
}
