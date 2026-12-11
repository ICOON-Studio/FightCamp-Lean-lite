// RUNPROBE2 measurement (node). Modes:
//   node runprobe2/measure2.mjs trial [--bot READER] [--seed 7] [--fighter 0] [--arm kept]   ONE run walked step by step
//   node runprobe2/measure2.mjs runs --bot READER [--n 40] [--arm kept|off|...] [--without gym] [--give gloves,guard]
//        [--steps 14] [--finals 4] [--label x] [--tourney take|avoid] [--reader '{"r1WinShort":1.5}'] --out f   one JSON line a run
//   node runprobe2/measure2.mjs plain [--n 40] --out f                      run.mjs playRun (THIN): the plain gauntlet's cuts
// Seeds: run k plays fighter k % 4 with seed hashSeed('rp1', k) - the same k for every bot and every arm (paired).
// Arms: off (every lever off: RUNPROBE1), kept (rp2_rules.json as committed), and any --levers '{"hardSkipsHeal":true}'.
import { setPriority } from 'node:os';
try { setPriority(19); } catch (e) { /* idle */ }
import { readFileSync, appendFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { loadK20 } from '../kd20/load_k20.mjs';
import { hashSeed } from '../rng.mjs';
import { FIGHTERS } from '../run/run.mjs';
import { makePicker } from '../run/pickers.mjs';
import { playRun } from '../run/play_run.mjs';
import { playRP2 } from './play2.mjs';
import { makeRouteBot2, ROUTE_BOTS } from './bots2.mjs';

const J = (u) => JSON.parse(readFileSync(new URL(u, import.meta.url), 'utf8'));
export const RR = J('../run/run_rules.json'), W = J('../run/worth_v14.json').worth;
export const RP1 = J('../runprobe1/rp_rules.json');
export const RP2 = process.env.RP2_RULES ? JSON.parse(readFileSync(process.env.RP2_RULES, 'utf8')) : J('./rp2_rules.json');
export const C = loadK20(RP2.content);
const args = process.argv.slice(2), mode = args[0], opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
export const runSeed = (k) => hashSeed('rp1', k);
const OFF = { ...RP2, levers: { hardSkipsHeal: false, tourneyRoadBare: false, tourneyEntry: 0, restHeal: 1, restOnePerMap: false, placeCarry: false, mouthguardHead: 2 }, reader: { ...RP2.reader, r1WinShort: 0, r1WinLong: 0, r1SemiLook: 0, carryFactor: 1 } };
export function arm(name) {
  if (!name || name === 'kept') return RP2;
  if (name === 'off') return OFF;
  const add = name.split('+').filter(Boolean);
  const L = { ...OFF.levers }, R = { ...OFF.reader };
  for (const a of add) {
    const [k, v] = a.split('=');
    const val = v === undefined ? true : /^-?\d+(\.\d+)?$/.test(v) ? +v : v === 'true' ? true : v === 'false' ? false : v;
    if (k in L) L[k] = val; else if (k in R) R[k] = val; else throw new Error('unknown arm key ' + k);
  }
  return { ...OFF, levers: L, reader: R };
}
export function row(run, extra = {}) {
  return { ...extra, fid: run.fid, k: extra.k, wins: run.wins, champ: run.champ, champWon: run.champWon, cash: run.cash, h: +run.h.toFixed(3), floorAt: run.floorAt,
    art: run.art, artPlaces: run.artPlaces, artEvents: run.led.eventArt, perks: Object.keys(run.perks), items: run.items, trophy: run.trophy, tFinal: run.tFinal, tEntry: run.tEntry || 0,
    cuts: run.removes, freeCuts: run.led.freeCuts, deck: run.deck.length, bouts: run.bouts, path: run.path, seen: Object.keys(run.seen || {}), led: run.led,
    teacher: [run.teacherTried, run.teacherPassed], belt: run.belt, camp: run.campCity, results: run.results.map((r) => (r.won ? 1 : 0)).join(''), hs: run.results.map((r) => r.h), kinds: run.results.map((r) => r.kind),
    offered: run.offered, placeOff: run.placeOff };
}
const play = (RP, fid, seed, bot, o) => playRP2(C, RR, RP, W, fid, seed, bot, o);

if (mode === 'trial') {
  const k = +opt('seed', 7), fid = FIGHTERS[+opt('fighter', k % 4)], RP = arm(opt('arm', 'kept')), bot = opt('bot', 'READER');
  const run = play(RP, fid, runSeed(k), makeRouteBot2(bot, RP, k), { trial: true, steps: opt('steps') === '14' ? RP.steps14 : RP.steps });
  console.log('RUNPROBE2 TRIAL ' + bot + ' ' + fid + ' seed ' + k + ' arm ' + opt('arm', 'kept') + ' levers ' + JSON.stringify(RP.levers));
  for (const l of run.log) console.log(l);
  console.log(JSON.stringify(row(run, { k })));
}
if (mode === 'runs') {
  const n = +opt('n', 40), out = opt('out'), botK = opt('bot', 'READER'), RP = arm(opt('arm', 'kept'));
  if (!RP.levers || !RP.steps) throw new Error('no arm');
  const steps = opt('steps') === '14' ? RP.steps14 : RP.steps, without = opt('without', null), give = opt('give', null) ? opt('give').split(',') : null, finals = +opt('finals', RP.finals), label = opt('label', botK), from = +opt('from', 0), tourney = opt('tourney', null);
  for (let k = from; k < n; k++) {
    const red = opt('reader', null) ? JSON.parse(opt('reader')) : null;
    const fid = FIGHTERS[k % 4], run = play(RP, fid, runSeed(k), makeRouteBot2(botK, RP, k, { tourney, reader: red }), { steps, without, finals, give });
    appendFileSync(out, JSON.stringify(row(run, { k, bot: botK, label, without, give, arm: opt('arm', 'kept'), tourney, reader: opt('reader', null) })) + '\n');
  }
}
if (mode === 'plain') {
  const n = +opt('n', 40), out = opt('out');
  for (let k = 0; k < n; k++) {
    const fid = FIGHTERS[k % 4], run = playRun(C, RR, fid, runSeed(k), makePicker('THIN', W, runSeed(k)));
    appendFileSync(out, JSON.stringify({ k, fid, wins: run.wins, cuts: run.removes, cash: run.cash, deck: run.deck.length }) + '\n');
  }
}
