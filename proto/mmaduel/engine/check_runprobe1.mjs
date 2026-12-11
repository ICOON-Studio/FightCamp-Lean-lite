// RUNPROBE1 checks: node proto/mmaduel/engine/check_runprobe1.mjs [--rows <cashmax rows.jsonl>]
//  P1 layer off = run.mjs: boutWith with nothing carried gives runBout's event log byte for byte (8 bouts, 4 fighters)
//  P2 every drawn map (12-step and 14-step) obeys the fork rule and rule 7's guarantees on 1,000 seeds
//  P3 every road has exactly 8 bouts (9 with the tournament) - every route of every map of P2 enumerated
//  P4 no cap breached by the cash-maximising bot (8 runs here; + the 1,000-run rows when --rows is given)
//  P5 every top-level key of rp_rules.json is described in keys
//  P6 health never under the floor, healing outside rest inside its cap, events inside their caps (the P4 runs + every route bot once)
//  P7 a run is reproducible from its seed (same bot, same seed: same road, results, deck, cash)
import { readFileSync, existsSync } from 'node:fs';
import { loadK20 } from './kd20/load_k20.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { hashSeed } from './rng.mjs';
import * as R from './run/run.mjs';
import { boutWith } from './runprobe1/bout.mjs';
import { drawMap, checkMap, routes, boutsOf } from './runprobe1/map.mjs';
import { playRP } from './runprobe1/play.mjs';
import { makeRouteBot, ROUTE_BOTS } from './runprobe1/bots.mjs';

const J = (u) => JSON.parse(readFileSync(new URL(u, import.meta.url), 'utf8'));
const RR = J('./run/run_rules.json'), W = J('./run/worth_v14.json').worth, RP = J('./runprobe1/rp_rules.json');
const C = loadK20(RP.content), F = R.FIGHTERS, res = [];
const args = process.argv.slice(2), rowsFile = args.includes('--rows') ? args[args.indexOf('--rows') + 1] : null;
const T = (id, name, fn) => { let ok, msg = ''; try { const r = fn(); ok = r === true || (r && r.ok); msg = r && r.msg ? r.msg : ''; } catch (e) { ok = false; msg = 'threw ' + e.message; } res.push([id, name, ok, msg]); };

T('P1', 'layer off = run.mjs runBout, log byte for byte', () => {
  let same = 0;
  for (let i = 0; i < 8; i++) {
    const run = R.newRun(C, RR, F[i % 4], 300 + i), opp = R.opponent(run, RR, i), bs = hashSeed('p1', i);
    const a = R.runBout(C, run, opp, makeLookahead(hashSeed(bs, 'a')), makeLookahead(hashSeed(bs, 'b')), bs).log;
    const b = boutWith(C, run, opp, makeLookahead(hashSeed(bs, 'a')), makeLookahead(hashSeed(bs, 'b')), bs, {}).log;
    if (JSON.stringify(a) === JSON.stringify(b)) same++;
  }
  return { ok: same === 8, msg: same + '/8 logs equal' };
});
let nRoutes = 0, nMaps = 0;
T('P2', 'every map obeys the fork rule and its guarantees (1,000 seeds x 12-step and 14-step)', () => {
  const bad = [];
  for (let s = 0; s < 1000; s++) for (const st of [RP.steps, RP.steps14]) { const M = drawMap(RP, hashSeed('p2', s), F[s % 4], st); nMaps++; const b = checkMap(RP, M, st); if (b.length) bad.push(s + ':' + b[0]); }
  return { ok: !bad.length, msg: nMaps + ' maps, ' + bad.length + ' broken ' + bad.slice(0, 3).join(' ') };
});
T('P3', 'every road: 8 bouts, 9 with the tournament', () => {
  let bad = 0;
  for (let s = 0; s < 1000; s++) for (const st of [RP.steps, RP.steps14]) {
    const M = drawMap(RP, hashSeed('p2', s), F[s % 4], st);
    for (const r of routes(M)) { nRoutes++; const t = r.some((i, k) => M[k].stops[i].kind === 'tourney'); if (boutsOf(M, r) !== 8 + (t ? 1 : 0)) bad++; }
  }
  return { ok: bad === 0 && nRoutes > 1000, msg: nRoutes + ' roads, ' + bad + ' wrong' };
});
const capBreaches = (r) => {
  const L = r.led, K = RP.caps, out = [];
  if (L.events > K.events) out.push('events ' + L.events);
  if (L.gambles > K.gambles) out.push('gambles ' + L.gambles);
  if (L.eventCash > K.eventCash) out.push('event cash ' + L.eventCash);
  if (L.eventArt > K.eventArt) out.push('event art ' + L.eventArt);
  if (L.freeCuts > K.freeCuts) out.push('free cuts ' + L.freeCuts);
  if (L.heal > K.healOutsideRest + 1e-9) out.push('heal ' + L.heal);
  if (L.outside > K.outsideCash) out.push('outside cash ' + L.outside);
  if (r.h < RP.health.floor - 1e-9) out.push('health ' + r.h);
  return out;
};
const runs = [];
T('P4', 'the cash-maximising bot breaches no cap', () => {
  const bad = [];
  for (let k = 0; k < 8; k++) { const r = playRP(C, RR, RP, W, F[k % 4], hashSeed('p4', k), makeRouteBot('CASHMAX', RP, k), { finals: 1 }); runs.push(r); const b = capBreaches(r); if (b.length) bad.push(k + ':' + b.join(',')); }
  let n = 0;
  if (rowsFile && existsSync(rowsFile)) for (const l of readFileSync(rowsFile, 'utf8').trim().split('\n')) { const r = JSON.parse(l); n++; const b = capBreaches(r); if (b.length) bad.push('row ' + r.k + ':' + b.join(',')); }
  return { ok: !bad.length, msg: (8 + n) + ' runs, ' + bad.length + ' breaches ' + bad.slice(0, 3).join(' ') };
});
T('P5', 'every rule key is described', () => { const und = Object.keys(RP).filter((k) => !['about', 'keys'].includes(k) && !RP.keys[k]); return { ok: !und.length, msg: und.join(',') }; });
T('P6', 'health never under the floor, healing and events inside their caps (every route bot once + P4)', () => {
  const bad = [];
  for (const b of ROUTE_BOTS) { const r = playRP(C, RR, RP, W, F[1], hashSeed('p6', b), makeRouteBot(b, RP, 6), { finals: 1 }); runs.push(r); }
  for (const r of runs) { const x = capBreaches(r); if (x.length) bad.push(x.join(',')); if (r.bouts !== 8 + (r.path.includes('tourney') ? 1 : 0)) bad.push('bouts ' + r.bouts); }
  return { ok: !bad.length, msg: runs.length + ' runs ' + bad.slice(0, 3).join(' ') };
});
T('P7', 'a run is reproducible from its seed', () => {
  const f = (s) => { const r = playRP(C, RR, RP, W, F[2], s, makeRouteBot('READER', RP, 3), { finals: 1 }); return JSON.stringify([r.path, r.results, r.deck, r.cash, r.h]); };
  const a = f(4242), b = f(4242), c = f(4243);
  return { ok: a === b && a !== c, msg: a.length + ' chars' };
});
let pass = 0;
for (const [id, name, ok, msg] of res) { if (ok) pass++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? '  [' + msg + ']' : '')); }
console.log('RUNPROBE1 CHECK: ' + pass + '/' + res.length);
process.exitCode = pass === res.length ? 0 : 1;
