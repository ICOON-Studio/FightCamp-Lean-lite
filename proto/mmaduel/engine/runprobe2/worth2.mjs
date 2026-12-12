// RUNPROBE2: what the STATE-READER's own model thinks the tournament is worth, at the forks where it is open - the number the
// task's item 2 asks to check against the arm's measured worth (champion wins, entering v avoiding).
//   node runprobe2/worth2.mjs [--n 300] [--arm kept]
// For every run seed: walk that run's drawn map in the reader's own plan (no bouts played) and at the step holding the
// tournament record the model's points for the tournament stop and for the best other open road.
import { readFileSync } from 'node:fs';
import { loadK20 } from '../kd20/load_k20.mjs';
import { hashSeed } from '../rng.mjs';
import { FIGHTERS } from '../run/run.mjs';
import { newRP } from '../runprobe1/world.mjs';
import { predict2, worth2, makeRouteBot2 } from './bots2.mjs';
import { drawMap2 } from './map2.mjs';
const J = (u) => JSON.parse(readFileSync(new URL(u, import.meta.url), 'utf8'));
const RR = J('../run/run_rules.json'), W = J('../run/worth_v14.json').worth, RP2 = J('./rp2_rules.json');
const C = loadK20(RP2.content);
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const n = +opt('n', 300), armName = opt('arm', 'kept');
const OFF = { ...RP2, levers: { hardSkipsHeal: false, tourneyRoadBare: false, tourneyEntry: 0, restHeal: 1, restOnePerMap: false, placeCarry: 0, mouthguardHead: 2 }, reader: { ...RP2.reader, r1WinShort: 0, r1WinLong: 0, r1SemiLook: 0, carryFactor: 1 } };
const RP = armName === 'off' ? OFF : RP2;
const seedOf = (k) => hashSeed('rp1', k);
let nFork = 0, sumT = 0, sumOther = 0, sumDiff = 0, chose = 0;
for (let k = 0; k < n; k++) {
  const fid = FIGHTERS[k % 4], seed = seedOf(k), M = drawMap2(RP, seed, fid, RP.steps);
  const run = newRP(C, RR, RP, fid, seed);
  const s = M.findIndex((x) => x.stops.some((q) => q.kind === 'tourney'));
  if (s < 0) continue;
  const open = M[s].stops.map((_, i) => i);
  if (open.length < 2) continue;
  const ctx = { M, s, open, RP, RR, C, steps: RP.steps };
  const t = M[s].stops.findIndex((q) => q.kind === 'tourney');
  const vals = open.map((i) => ({ i, kind: M[s].stops[i].kind, v: predict2(RP, RR, ctx, run, M[s].stops[i], s).pts }));
  const tv = vals.find((q) => q.i === t).v, other = Math.max(...vals.filter((q) => q.i !== t).map((q) => q.v));
  nFork++; sumT += tv; sumOther += other; sumDiff += tv - other;
  if (tv >= other) chose++;
}
const avg = (x) => Math.round(10 * x / Math.max(1, nFork)) / 10;
console.log(JSON.stringify({ arm: armName, forks: nFork, tourney: avg(sumT), bestOther: avg(sumOther), diff: avg(sumDiff), readerWouldEnter: Math.round(100 * chose / Math.max(1, nFork)), reader: RP.reader, levers: RP.levers }, null, 1));
