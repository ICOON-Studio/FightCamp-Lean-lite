// RUNPROBE1 measurement (node, idle priority, pauses while the PC's RAM is above 80%). Modes:
//   node runprobe1/measure.mjs trial [--bot READER] [--seed 7] [--fighter 0]   ONE run walked step by step (read before any counted row)
//   node runprobe1/measure.mjs runs --bot READER [--n 300] [--lane 0/2] [--without gym] [--give gloves,guard] [--steps 14] [--finals 4] [--label x] --out f
//   node runprobe1/measure.mjs plain [--n 300] [--lane 0/2] --out f    run.mjs playRun (THIN) on TEST 2.1: the plain gauntlet's cuts
// One JSON line a run. Seeds: run k plays fighter k % 4 with seed hashSeed('rp1', k) - the same k for every bot (paired).
import { setPriority, freemem, totalmem } from 'node:os'; try { setPriority(19); } catch (e) { /* idle: the PC is his */ }
import { readFileSync, appendFileSync } from 'node:fs';
import { loadK20 } from '../kd20/load_k20.mjs';
import { hashSeed } from '../rng.mjs';
import { FIGHTERS } from '../run/run.mjs';
import { makePicker } from '../run/pickers.mjs';
import { playRun } from '../run/play_run.mjs';
import { playRP } from './play.mjs';
import { makeRouteBot } from './bots.mjs';

const J = (u) => JSON.parse(readFileSync(new URL(u, import.meta.url), 'utf8'));
export const RR = J('../run/run_rules.json'), W = J('../run/worth_v14.json').worth;
export const RP = process.env.RP_RULES ? JSON.parse(readFileSync(process.env.RP_RULES, 'utf8')) : J('./rp_rules.json');
export const C = loadK20(RP.content);
const args = process.argv.slice(2), mode = args[0], opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ramWait = async () => { while (1 - freemem() / totalmem() > 0.8) await sleep(30000); };
export const runSeed = (k) => hashSeed('rp1', k);
export function row(run, extra = {}) {
  return { ...extra, fid: run.fid, k: extra.k, wins: run.wins, champ: run.champ, champWon: run.champWon, cash: run.cash, h: +run.h.toFixed(3), floorAt: run.floorAt,
    art: run.art, artPlaces: run.artPlaces, artEvents: run.led.eventArt, perks: Object.keys(run.perks), items: run.items, trophy: run.trophy, tFinal: run.tFinal,
    cuts: run.removes, freeCuts: run.led.freeCuts, deck: run.deck.length, bouts: run.bouts, path: run.path, seen: Object.keys(run.seen || {}), led: run.led,
    teacher: [run.teacherTried, run.teacherPassed], belt: run.belt, camp: run.campCity, results: run.results.map((r) => (r.won ? 1 : 0)).join(''), hs: run.results.map((r) => r.h), kinds: run.results.map((r) => r.kind),
    offered: run.offered, placeOff: run.placeOff };
}
if (mode === 'trial') {
  const k = +opt('seed', 7), fid = FIGHTERS[+opt('fighter', k % 4)], bot = makeRouteBot(opt('bot', 'READER'), RP, k);
  const run = playRP(C, RR, RP, W, fid, runSeed(k), bot, { trial: true, steps: opt('steps') === '14' ? RP.steps14 : RP.steps });
  console.log('RUNPROBE1 TRIAL ' + bot.name + ' ' + fid + ' seed ' + k);
  for (const l of run.log) console.log(l);
  console.log(JSON.stringify(row(run, { k })));
}
if (mode === 'runs') {
  const n = +opt('n', 300), [lane, lanes] = opt('lane', '0/1').split('/').map(Number), out = opt('out'), botK = opt('bot', 'READER');
  const steps = opt('steps') === '14' ? RP.steps14 : RP.steps, without = opt('without', null), give = opt('give', null) ? opt('give').split(',') : null, finals = +opt('finals', RP.finals), label = opt('label', botK);
  for (let k = +opt('from', 0) + lane; k < n; k += lanes) {
    await ramWait();
    const fid = FIGHTERS[k % 4], run = playRP(C, RR, RP, W, fid, runSeed(k), makeRouteBot(botK, RP, k), { steps, without, finals, give });
    appendFileSync(out, JSON.stringify(row(run, { k, bot: botK, label, without, give })) + '\n');
  }
}
if (mode === 'plain') {
  const n = +opt('n', 300), [lane, lanes] = opt('lane', '0/1').split('/').map(Number), out = opt('out');
  for (let k = lane; k < n; k += lanes) {
    await ramWait();
    const fid = FIGHTERS[k % 4], run = playRun(C, RR, fid, runSeed(k), makePicker('THIN', W, runSeed(k)));
    appendFileSync(out, JSON.stringify({ k, fid, wins: run.wins, cuts: run.removes, cash: run.cash, deck: run.deck.length }) + '\n');
  }
}
