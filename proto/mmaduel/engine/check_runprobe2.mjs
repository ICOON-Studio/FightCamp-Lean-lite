// RUNPROBE2 checks: node proto/mmaduel/engine/check_runprobe2.mjs
//  Q1 every lever off = RUNPROBE1's run byte for byte (READER, 50 seeds: the same log lines and the same row)
//  Q2 every lever off = RUNPROBE1's drawn map byte for byte (1,000 seeds x 12-step and 14-step); with each lever on the
//     map still obeys the fork rule, and `hardSkipsHeal` on = no rest / doctor on any stop a hard fight leads to
//  Q3 `tourneyRoadBare` on = no place between the tournament and the country boss (1,000 maps x both step lists)
//  Q4 every top-level key of rp2_rules.json (and every lever) is described in keys
//  Q5 `placeCarry`: what a place gave (art points, perks) is in the bout content of EVERY later bout, champion included
//     (the engine already carries it - the check says so with a number)
//  Q6 `mouthguardHead`: the guard's + zones at the bell = the key (2 off, 1 on)
//  Q7 a run is reproducible from its seed, and the tournament entry fee is what the key says
//  Q8 with every lever on: no cap breached, health never under the floor, 8 bouts (9 with the tournament)
import { readFileSync } from 'node:fs';
import { loadK20 } from './kd20/load_k20.mjs';
import { hashSeed } from './rng.mjs';
import * as R from './run/run.mjs';
import { playRP } from './runprobe1/play.mjs';
import { drawMap as drawMap1 } from './runprobe1/map.mjs';
import { makeRouteBot as makeBot1 } from './runprobe1/bots.mjs';
import { modsOf, newRP } from './runprobe1/world.mjs';
import { drawMap2, checkMap2 } from './runprobe2/map2.mjs';
import { playRP2, mods2 } from './runprobe2/play2.mjs';
import { boutWith } from './runprobe1/bout.mjs';
import { makeRouteBot2, ROUTE_BOTS, worth2 } from './runprobe2/bots2.mjs';
import { makeLookahead } from './v12/bots.mjs';

const J = (u) => JSON.parse(readFileSync(new URL(u, import.meta.url), 'utf8'));
const RR = J('./run/run_rules.json'), W = J('./run/worth_v14.json').worth, RP1 = J('./runprobe1/rp_rules.json'), RP2 = J('./runprobe2/rp2_rules.json');
const C = loadK20(RP2.content), F = R.FIGHTERS, res = [];
const T = (id, name, fn) => { let ok, msg = ''; try { const r = fn(); ok = r === true || (r && r.ok); msg = r && r.msg ? r.msg : ''; } catch (e) { ok = false; msg = 'threw ' + e.message; } res.push([id, name, ok, msg]); };
const OFF = { ...RP2, levers: { hardSkipsHeal: false, tourneyRoadBare: false, tourneyEntry: 0, restHeal: 1, restOnePerMap: false, placeCarry: false, mouthguardHead: 2 }, reader: { ...RP2.reader, r1WinShort: 0, r1WinLong: 0, r1SemiLook: 0, carryFactor: 1 } };
const lev = (k, v) => ({ ...OFF, levers: { ...OFF.levers, [k]: v } });

T('Q1', 'every lever off = RUNPROBE1 run, log and row byte for byte (READER, 50 seeds)', () => {
  let same = 0; const bad = [];
  for (let k = 0; k < 50; k++) {
    const fid = F[k % 4], seed = hashSeed('rp1', k);
    const a = playRP(C, RR, RP1, W, fid, seed, makeBot1('READER', RP1, k), { trial: true, finals: 1 });
    const b = playRP2(C, RR, OFF, W, fid, seed, makeRouteBot2('READER', OFF, k), { trial: true, finals: 1 });
    const x = JSON.stringify([a.log, a.path, a.results, a.deck, a.cash, a.h, a.art, a.items, a.led]), y = JSON.stringify([b.log, b.path, b.results, b.deck, b.cash, b.h, b.art, b.items, b.led]);
    if (x === y) same++; else bad.push(k);
  }
  return { ok: same === 50, msg: same + '/50 runs equal' + (bad.length ? ' first ' + bad[0] : '') };
});
const N_MAP = +(process.env.Q_MAPS || 1000);
let nMap = 0, bare12 = 0, bare14 = 0;
T('Q2', 'every lever off = RUNPROBE1 map byte for byte; every lever keeps the fork rule and its own guarantee (' + N_MAP + ' seeds x 2 step lists)', () => {
  const bad = [], left = { n: 0 };
  const ARMS = { hardSkipsHeal: true, tourneyRoadBare: true, restOnePerMap: true, tourneyEntry: 0.5, restHeal: 0.9, placeCarry: true, mouthguardHead: 1 };
  const ALLON = { hardSkipsHeal: true, tourneyRoadBare: true, restOnePerMap: true, tourneyEntry: 0.75, restHeal: 0.8, placeCarry: true, mouthguardHead: 1 };
  const trials = Object.entries(ARMS).map(([k, v]) => [k, lev(k, v)]).concat([['all on', { ...RP2, levers: ALLON }]]);
  for (let s = 0; s < N_MAP; s++) for (const st of [RP2.steps, RP2.steps14]) {
    const seed = hashSeed('p2', s), fid = F[s % 4];
    nMap++;
    const OFFM = drawMap1(RP1, seed, fid, st);
    if (JSON.stringify(drawMap2(OFF, seed, fid, st)) !== JSON.stringify(OFFM)) bad.push('off map ' + s);
    for (const [nm, RP] of trials) {
      const M = drawMap2(RP, seed, fid, st);
      const b = checkMap2(RP, M, st);
      if (b.length) bad.push(nm + ' ' + s + ': ' + b[0]);
      // the 12-step run draws the tournament stop as the step before the boss: the lever changes no map there
      if (nm === 'tourneyRoadBare' && st === RP2.steps) { if (JSON.stringify(M) !== JSON.stringify(OFFM)) bad.push('bare changed the 12-step map ' + s); bare12++; }
      // a hard fight's road moved off the heal or (a step of two heals) left as drawn - COUNTED, never silent
      if (nm === 'hardSkipsHeal' && JSON.stringify(M) === JSON.stringify(OFFM)) left.n++;   // no hard road reached a heal
    }
  }
  return { ok: !bad.length, msg: nMap + ' maps x ' + trials.length + ' arms, ' + bare12 + ' 12-step maps unchanged by tourneyRoadBare, ' + left.n + ' maps where a hard road reached no heal, ' + bad.length + ' broken ' + bad.slice(0, 2).join(' ') };
});
T('Q3', 'hardSkipsHeal on = no rest / doctor on any stop a hard fight leads to (1,000 drawn maps)', () => {
  let n = 0, hard = 0; const bad = [];
  const ON = lev('hardSkipsHeal', true);
  for (let s = 0; s < 1000; s++) for (const st of [ON.steps, ON.steps14]) {
    const M = drawMap2(ON, hashSeed('q3', s), F[s % 4], st);
    M.forEach((x, si) => x.stops.forEach((t, i) => {
      if (t.kind !== 'hard') return;
      hard++;
      for (const j of x.links[i]) { n++; if (['rest', 'doctor'].includes(M[si + 1].stops[j].kind)) bad.push(s + '.' + si + '.' + i + ' -> ' + M[si + 1].stops[j].kind); }
    }));
  }
  return { ok: !bad.length && hard > 1000, msg: hard + ' hard roads, ' + n + ' stops reached, ' + bad.length + ' heals ' + bad.slice(0, 2).join(' ') };
});
T('Q4', 'every rule key and every lever is described', () => {
  const und = Object.keys(RP2).filter((k) => !['about', 'keys'].includes(k) && !RP2.keys[k]);
  const unl = Object.keys(RP2.levers).filter((k) => !(RP2.keys.levers || '').includes(k));
  return { ok: !und.length && !unl.length, msg: und.concat(unl).join(',') };
});
T('Q5', 'placeCarry: what a place gave is in the bout content of every later bout, champion included', () => {
  // the ENGINE: three art points and a teacher's perk are in the mods of an early bout and of the champion bout alike
  const run = newRP(C, RR, RP1, F[1], 11);
  run.art = 3; run.perks = { IQ4: 1 }; run.h = 0.9;
  const early = modsOf(RP1, run, false), champ = modsOf(RP1, run, true);
  const engine = early.art === 3 && champ.art === 3 && early.thr.IQ4 === 1 && champ.thr.IQ4 === 1;
  // and the BOUT: the same seed with and without the carried art gives a different log (art is really spent in the bout)
  const opp = { fid: F[0], boosters: { health: 0, breath: 0, reads: 0 } }, sd = hashSeed('q5', 1);
  const rNo = { ...newRP(C, RR, RP1, F[1], 11), h: 0.9 };
  const a = boutWith(C, run, opp, makeLookahead(hashSeed(sd, 'a')), makeLookahead(hashSeed(sd, 'b')), sd, early).log;
  const b = boutWith(C, rNo, opp, makeLookahead(hashSeed(sd, 'a')), makeLookahead(hashSeed(sd, 'b')), sd, modsOf(RP1, rNo, false)).log;
  // the READER's key: placeCarry 3 multiplies the plan's edge by 3, placeCarry 0 is RUNPROBE1's model
  const r0 = { ...newRP(C, RR, RP1, F[1], 11), art: 2, cash: 100, h: 0.9 };
  const w0 = worth2({ ...OFF, levers: { ...OFF.levers, placeCarry: 0 } }, r0, 5), w3 = worth2({ ...OFF, levers: { ...OFF.levers, placeCarry: 3 } }, r0, 5);
  return { ok: engine && JSON.stringify(a) !== JSON.stringify(b) && w3 > w0, msg: 'art ' + early.art + '/' + champ.art + ' perk ' + early.thr.IQ4 + '/' + champ.thr.IQ4 + '; the bout log changes with art; reader worth ' + Math.round(w0) + ' -> ' + Math.round(w3) };
});
T('Q6', 'mouthguardHead: the guard is +2 head off, +1 head on', () => {
  const mk = (RP) => { const run = newRP(C, RR, RP, F[0], 12); run.items = ['guard']; return mods2(RP, run, false).zones.head; };
  const off = mk(OFF), on = mk(lev('mouthguardHead', 1));
  return { ok: off === 2 && on === 1, msg: off + ' head off, ' + on + ' head on' };
});
T('Q7', 'a run is reproducible from its seed; the tournament entry fee is the key share of the purse', () => {
  const f = (s, RP) => { const r = playRP2(C, RR, RP, W, F[2], s, makeRouteBot2('READER', RP, 3), { finals: 1 }); return JSON.stringify([r.path, r.results, r.deck, r.cash, r.h, r.tEntry || 0]); };
  const a = f(4242, OFF), b = f(4242, OFF), c = f(4243, OFF);
  const P = lev('tourneyEntry', 0.5); let fee = 0, n = 0;
  for (let k = 0; k < 12; k++) { const r = playRP2(C, RR, P, W, F[k % 4], hashSeed('q7', k), makeRouteBot2('RANDOM', P, k), { finals: 1 }); if (r.path.includes('tourney')) { n++; fee = r.tEntry; } }
  return { ok: a === b && a !== c && n > 0 && fee === Math.round(0.5 * OFF.tournament.purse), msg: 'entry $' + fee + ' on ' + n + '/12 runs' };
});
T('Q8', 'every lever on: no cap breached, no health under the floor, 8 bouts (9 with the tournament)', () => {
  const ALL = { ...RP2, levers: { hardSkipsHeal: true, tourneyRoadBare: true, tourneyEntry: 0.5, restHeal: 0.9, restOnePerMap: true, placeCarry: true, mouthguardHead: 1 }, reader: { ...RP2.reader, r1WinShort: 1.5, r1WinLong: 1.5, carryFactor: 3 } };
  const bad = [];
  for (const b of ROUTE_BOTS.concat(['CASHMAX'])) for (let k = 0; k < 2; k++) {
    const r = playRP2(C, RR, ALL, W, F[k % 4], hashSeed('q8', b, k), makeRouteBot2(b, ALL, k), { finals: 1 });
    const L = r.led, K = RP2.caps;
    if (L.events > K.events || L.gambles > K.gambles || L.eventCash > K.eventCash || L.eventArt > K.eventArt || L.freeCuts > K.freeCuts || L.heal > K.healOutsideRest + 1e-9 || L.outside > K.outsideCash) bad.push(b + ' cap');
    if (r.h < RP2.health.floor - 1e-9) bad.push(b + ' health ' + r.h);
    if (r.bouts !== 8 + (r.path.includes('tourney') ? 1 : 0)) bad.push(b + ' bouts ' + r.bouts);
  }
  return { ok: !bad.length, msg: (ROUTE_BOTS.length + 1) * 2 + ' runs ' + bad.slice(0, 3).join(' ') };
});
let pass = 0;
for (const [id, name, ok, msg] of res) { if (ok) pass++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? '  [' + msg + ']' : '')); }
console.log('RUNPROBE2 CHECK: ' + pass + '/' + res.length);
process.exitCode = pass === res.length ? 0 : 1;
