// LIMB SCRIPT probe (S576): every pool fighter v every other, both corners, limb bots (limb_mode.mjs planBot).
// Balance first (each fighter's win rate, target 40-60%), then what the owner's idea adds: range spread, momentum, commits,
// combos that landed their follow-up, hard punches, actions that could not be played.
//   node proto/octagon/limb_sim.mjs [n=60] [seed=7] [kick=1] [<TUNE>=v]
import { newBout, TUNE } from './engine.mjs';
import { useV6 } from './cards_v6.mjs';
import { useKicks } from './kicks_v69.mjs';
import { POOL, profileOf } from './fighters_v4.mjs';
import { PROFILES } from './engine.mjs';
import { useLimb, newLimb, planBot, roll } from './limb_mode.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => x.split('='))), N = +(arg.n || 60);
useV6(); if (arg.kick === '1') useKicks(); useLimb();
for (const key of Object.keys(arg)) if (/^(limb|[a-z]+)/.test(key) && !['n', 'seed', 'kick'].includes(key)) TUNE[key] = +arg[key];
for (const key of Object.keys(arg)) if (key.includes('.')) { const [id, at] = key.split('.'); POOL[id].a[at] = +arg[key]; PROFILES[id] = profileOf(id); }
let seed = +(arg.seed || 7); const r = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; };
const ids = Object.keys(POOL), W = Object.fromEntries(ids.map((id) => [id, [0, 0]])), at = { long: 0, mid: 0, close: 0 }, T = { commits: 0, combos: 0, hard: 0, acts: 0, fizz: 0, momSum: 0 };
let bouts = 0, fin = 0, rolls = 0;
for (const a of ids) for (const b of ids) { if (a === b) continue;
  for (let i = 0; i < N; i++) { const S = newBout(Math.floor(r() * 1e9), a, b, [a, b]), G = newLimb(S);
    for (let g = 0; g < 40 && !S.over; g++) { planBot(G, 0, r); planBot(G, 1, r); at[S.range]++; rolls++; roll(G); }
    for (const x of Object.keys(T)) T[x] += G.stats[x];
    bouts++; const w = S.over ? S.over.winner : -1; W[a][1]++; W[b][1]++; if (w === 0) W[a][0]++; else if (w === 1) W[b][0]++; else { W[a][0] += 0.5; W[b][0] += 0.5; }
    if (S.over && /KO/.test(S.over.how)) fin++; } }
console.log(`LIMB_SIM ${bouts} bouts: finishes ${(100 * fin / bouts).toFixed(0)}%, range at a roll long ${(100 * at.long / rolls).toFixed(0)}% / mid ${(100 * at.mid / rolls).toFixed(0)}% / close ${(100 * at.close / rolls).toFixed(0)}%, momentum avg ${(T.momSum / T.acts).toFixed(2)}, commits ${(T.commits / bouts).toFixed(1)} a bout, combo follow-ups ${(T.combos / bouts).toFixed(1)} a bout, hard punches ${(T.hard / bouts).toFixed(1)} a bout, actions not playable ${(100 * T.fizz / T.acts).toFixed(0)}%`);
for (const id of ids.sort((x, y) => W[y][0] / W[y][1] - W[x][0] / W[x][1])) console.log(`  ${id.padEnd(10)} ${(100 * W[id][0] / W[id][1]).toFixed(0)}%  (${POOL[id].style})`);
