// RTMIX4 (S600): THE LINE SEARCH IS A BAR. Critic A's harness (E:/FightCamp/wt_tmp/rtmix_crit_a: h.mjs, grid.mjs, confirm.mjs) brought in:
// a GRID of FIXED lines (one stance x one punch pattern x one defence rule, no memory of his habits) is played against the page's opponent,
// the top lines are confirmed at n=360, and a build passes only when none wins over 58%. Re-run on every rule set: the bar is the search.
// Population: Silk (boxer), Iron (slugger), Ghost (counter), every ordered pair of two DIFFERENT men, corners swapped every other cycle.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { D, FIGHTERS } from '../../rt/rt_data.mjs';
import { newGame, step, castInfo, canCast, hurt, blockUp } from '../../rt/rt_rules.mjs';
import { makeBot, BOT, PAGE, sitOf } from '../../rt/rt_bots.mjs';
export const KINDS = Object.keys(FIGHTERS), PAIRS = []; for (const a of KINDS) for (const b of KINDS) if (a !== b) PAIRS.push([a, b]);
// tune=hurt.dmg:30,F.slugger.power:1.08 (a trailing ! makes a number the data file does not hold yet); bot={json} sets every bot's defaults
export function applyArgs(arg) {
  if (arg.tune) for (const kv of arg.tune.split(',')) { const [path, v] = kv.split(':'), ks = path.split('.'); let o = ks[0] === 'F' ? (ks.shift(), FIGHTERS) : D;
    while (ks.length > 1) { const k = ks.shift(); if (!(k in o)) o[k] = {}; o = o[k]; } const key = ks[0].replace(/!$/, '');
    if (!(key in o) && key === ks[0]) throw new Error('tune: no such number ' + path); o[key] = isNaN(+v) ? v : +v; }
  if (arg.bot) Object.assign(BOT, JSON.parse(arg.bot));
  if (arg.page) Object.assign(PAGE, JSON.parse(arg.page));   // RTMIX4: page={json} adds options to the page's opponent only
}
export function play(seed, ka, ba, kb, bb) { const s = newGame(seed, ka, kb), bots = [ba, bb]; let g = 0;
  while (!s.over && g++ < 20000) step(s, [bots[0](s, 0), bots[1](s, 1)]); return s; }
// x v y over n bouts (mkX / mkY(seed) build policies); cells: x's win % by pair "Silk v Iron"; filter(ka, kb, me) keeps a bout
export function row(name, mkX, mkY, n, filter) {
  let w = 0, stop = 0, g = 0, len = 0, cl = 0, kdS = 0, dr = 0, rd = 0, ten = 0; const cw = {}, cg = {};
  for (let k = 0; k < n; k++) { const [ka, kb] = PAIRS[k % 6], seed = 1000 + k * 7919, me = Math.floor(k / 6) % 2;
    if (filter && !filter(ka, kb, me)) continue;
    const X = mkX(seed), Y = mkY(seed + 1), s = play(seed, ka, me ? Y : X, kb, me ? X : Y); g++;
    const c = FIGHTERS[me ? kb : ka].name + ' v ' + FIGHTERS[me ? ka : kb].name; cg[c] = (cg[c] || 0) + 1;
    if (s.over.winner === me || s.over.winner < 0) { const h = s.over.winner < 0 ? 0.5 : 1; w += h; cw[c] = (cw[c] || 0) + h; } if (s.over.how === 'stopped') { stop++; kdS += s.f[0].kd + s.f[1].kd; } len += s.t; cl += s.f[0].n.clinch || 0; cl += s.f[1].n.clinch || 0;
    if (s.over.winner < 0) dr++; for (const c of s.cards) { rd++; if (c[4]) ten++; } }   // RTMIX5: draws and 10-10 rounds
  const cells = Object.fromEntries(Object.keys(cg).map(c => [c, +(100 * (cw[c] || 0) / cg[c]).toFixed(1)]));
  return { row: name, n: g, win: +(100 * w / g).toFixed(1), stopped: +(100 * stop / g).toFixed(1), len: +(len / g).toFixed(0), clinches: +(cl / g).toFixed(1), kdPerStop: stop ? +(kdS / stop).toFixed(2) : 0, draws: +(100 * dr / g).toFixed(1), tens: +(100 * ten / Math.max(1, rd)).toFixed(1), cells };
}
// THE PAGE'S OPPONENT: rt_ui.js plays makeBot('reader', { react: 0.5 }) - PAGE holds those options; BOT (every bot's defaults) holds the rest
export const opp = (o = {}) => (seed) => makeBot('reader', { seed, ...PAGE, ...o });
export const PAT = { cross: ['cross'], cb: ['cross', 'bcross'], body: ['bcross', 'bhook'], heavy: ['overhand', 'hook', 'cross'], hooks: ['hook', 'bhook', 'cross'],
  all: ['cross', 'hook', 'bcross', 'bhook', 'upper', 'overhand'], heavyb: ['overhand', 'bhook', 'upper', 'hook', 'bcross'] };
// defences: none | head | late (block at the shown height) | evade | clinch<N> (clinch a shown punch of N+ damage, else late) | evheavy (evade 13+, else late)
// | evclinch (clinch 13+, evade the rest when it can, else late) - RTMIX4 adds clinch11/13/15, evheavy and evclinch so the search keeps up with a priced clinch
export const DEFS = ['none', 'head', 'late', 'evade', 'clinch11', 'clinch13', 'clinch15', 'evheavy', 'evclinch'];
export function fixedLine(o) { return () => { let idx = 0; const reserve = o.reserve ?? 22, react = o.react ?? 0.45;
  const cAt = /^clinch(\d+)$/.test(o.def) ? +o.def.slice(6) : o.def === 'evclinch' ? 13 : 0;
  return (s, i) => { const f = s.f[i], op = s.f[1 - i], inp = { stance: o.stance }; if (s.phase !== 'fight') return inp;
    const ci = castInfo(s, op), seen = ci && (o.blockAt ? ci.el >= o.blockAt * ci.dur : ci.el >= D.reveal * ci.dur + react);
    if (!f.cast) {
      if (o.def === 'head') inp.block = 'head';
      // RTMIX5 def 'habit': as his wind-up starts, block the height his habit table names for his situation (FIGHTERS.habits), else late
      if (o.def === 'habit' && ci && !seen) { const hb = op.p.habits && op.p.habits[sitOf(s, op, f)]; if (hb) inp.block = hb[1] >= 0.5 ? hb[0] : (hb[0] === 'head' ? 'body' : 'head'); }
      if (ci && seen) { const dmg = D.punches[ci.id].dmg, canEv = s.t >= f.evadeT && f.stam >= D.evade.cost, evNow = ci.el >= (1 - D.evade.window) * ci.dur + 0.1;
        if (o.def === 'late') inp.block = ci.h;
        else if (cAt && f.clinchLeft > 0 && s.band <= 1 && dmg >= cAt) inp.clinch = true;
        else if (o.def === 'evade' || o.def === 'evclinch' || (o.def === 'evheavy' && dmg >= 13)) { if (canEv && evNow) inp.evade = true; else if (!canEv) inp.block = ci.h; }
        else if (o.def !== 'none' && o.def !== 'head') inp.block = o.def === 'habit' && f.block ? f.block : ci.h; }
      if (o.def !== 'head' && (inp.block || inp.evade || inp.clinch)) return inp;
    }
    if (!f.cast) { const seq = PAT[o.pattern], chainOpen = s.band <= 1 && s.t < (f.chainT || 0);
      for (let t = 0; t < seq.length; t++) { const id = seq[(idx + t) % seq.length]; if (chainOpen && o.combo === false) break;
        if (canCast(s, f, id) === '' && (f.stam - D.punches[id].cost >= reserve || hurt(s, op))) { inp.cast = id; idx = (idx + t + 1) % seq.length; inp.block = null; break; } } }
    if (o.feintAny && f.cast && blockUp(s, op) && s.t - f.cast.t0 < D.feint.until * f.cast.dur - 0.03 && s.t >= f.feintT && f.stam >= D.feint.cost) inp.feint = true;
    return inp; }; }; }
export const LINES = []; for (const stance of ['press', 'hold', 'box']) for (const pattern of Object.keys(PAT)) for (const def of DEFS) LINES.push({ stance, pattern, def });
// RTMIX5: when the page's opponent has habits, the search also gets the lines that block by his habit table (21 more)
const linesNow = () => (PAGE.habits || BOT.habits) ? LINES.concat(['press', 'hold', 'box'].flatMap(stance => Object.keys(PAT).map(pattern => ({ stance, pattern, def: 'habit' })))) : LINES;
const nm = l => l.stance + '/' + l.pattern + '/' + l.def;
// the search, split over worker threads (jobs, default 4): every line at n, then the top `top` at nc
function runLines(lines, n, arg, jobs) {
  if (jobs <= 1) return Promise.resolve(lines.map(l => row(nm(l), fixedLine(l), opp(arg.opp ? JSON.parse(arg.opp) : {}), n)));
  const parts = Array.from({ length: jobs }, (_, j) => lines.filter((_, i) => i % jobs === j));
  return Promise.all(parts.map(ls => new Promise((ok, no) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: { lines: ls, n, arg } });
    w.on('message', ok); w.on('error', no); }))).then(r => r.flat());
}
if (!isMainThread && workerData && workerData.lines) { applyArgs(workerData.arg); runLines(workerData.lines, workerData.n, workerData.arg, 1).then(r => parentPort.postMessage(r)); }
export async function grid(arg, log = console.log) {
  const n = +(arg.gn || 120), nc = +(arg.n || 360), top = +(arg.top || 5), jobs = +(arg.jobs || 4);
  const ALL = linesNow(), screen = (await runLines(ALL, n, arg, jobs)).sort((a, b) => b.win - a.win);
  log('GRID screen n=' + n + ', ' + ALL.length + ' lines v the page opponent ' + JSON.stringify({ ...PAGE, ...BOT, ...(arg.opp ? JSON.parse(arg.opp) : {}) }));
  for (const r of screen.slice(0, top)) log('  ' + JSON.stringify({ row: r.row, win: r.win, stopped: r.stopped, clinches: r.clinches }));
  const byDef = {}, bySt = {}; for (const r of screen) { const [st, , df] = r.row.split('/'); (byDef[df] ??= []).push(r.win); (bySt[st] ??= []).push(r.win); }
  const mean = a => +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(1);
  log('  grid means by defence ' + JSON.stringify(Object.fromEntries(Object.entries(byDef).map(([k, v]) => [k, mean(v)]))) + ' by stance ' + JSON.stringify(Object.fromEntries(Object.entries(bySt).map(([k, v]) => [k, mean(v)]))));
  const cand = screen.slice(0, top).map(r => ALL.find(l => nm(l) === r.row));
  const conf = (await runLines(cand, nc, arg, Math.min(jobs, cand.length))).sort((a, b) => b.win - a.win);
  for (const r of conf) log('  confirm n=' + nc + ' ' + JSON.stringify(r));
  log('RTMIX4 GRID best=' + conf[0].row + ' ' + conf[0].win + '% (stopped ' + conf[0].stopped + '%, bar 58 or less)');
  return { screen, conf, best: conf[0], bestLine: cand.find(l => nm(l) === conf[0].row) };
}
