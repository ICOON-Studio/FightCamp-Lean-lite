// STRIP MODE probe (S576): every pool fighter v every other, both corners, strip bots (strip_mode.mjs planBot + changeBot).
// Reports what the owner's question asks of the test - balance first (each fighter's win rate, target 40-60%), then whether
// it gives more options: how many different cards a bout uses, how often each range is fought at, slots wasted (a card that
// could not be played when its slot came), and the changes used.
//   node proto/octagon/strip_sim.mjs [n=60] [seed=7] [kick=1] [change=0 = no change after a reveal] [<TUNE>=v]
import { newBout, CARDS, TUNE, RANGES } from './engine.mjs';
import { useV6 } from './cards_v6.mjs';
import { useKicks } from './kicks_v69.mjs';
import { POOL } from './fighters_v4.mjs';
import { useStrip, newStrip, fill, step, planBot, changeBot, SLOTS } from './strip_mode.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => x.split('='))), N = +(arg.n || 60);
useV6(); if (arg.kick === '1') useKicks(); useStrip();
for (const key of Object.keys(TUNE)) if (arg[key] !== undefined) TUNE[key] = +arg[key];
let seed = +(arg.seed || 7); const r = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; };
const ids = Object.keys(POOL), W = Object.fromEntries(ids.map((id) => [id, [0, 0]])), at = { long: 0, mid: 0, close: 0 };
let bouts = 0, fin = 0, exs = 0, fizz = 0, slots = 0, changes = 0, distinct = 0, moves = 0;
for (const a of ids) for (const b of ids) { if (a === b) continue;
  for (let i = 0; i < N; i++) { const S = newBout(Math.floor(r() * 1e9), a, b, [a, b]), G = newStrip(S), used = new Set();
    for (let g = 0; g < 40 && !S.over; g++) {
      for (const k of [0, 1]) if (!G.slots[k]) { const e = fill(G, k, planBot(G, k, r)); if (e) throw new Error(`${a} v ${b}: ${e}`); }
      if (S.ex > 1 && arg.change !== '0') for (const k of [0, 1]) { const before = G.slots[k].join(); changeBot(G, k, r); if (G.slots[k].join() !== before) changes++; }
      at[S.range]++; exs++; const { plans } = step(G); slots += 2; for (const p of plans) { if (p.fizzled) fizz++; if (CARDS[p.card] && CARDS[p.card].move) moves++; used.add(p.card); } }
    bouts++; distinct += used.size; const w = S.over ? S.over.winner : -1; W[a][1]++; W[b][1]++; if (w === 0) W[a][0]++; else if (w === 1) W[b][0]++; else { W[a][0] += 0.5; W[b][0] += 0.5; }
    if (S.over && /KO/.test(S.over.how)) fin++; } }
console.log(`STRIP_SIM ${bouts} bouts (${SLOTS} slots a round, change after a reveal: ${arg.change === '0' ? 'off' : 'on'}): finishes ${(100 * fin / bouts).toFixed(0)}%, different cards a bout ${(distinct / bouts).toFixed(1)}, slots wasted ${(100 * fizz / slots).toFixed(0)}%, moves ${(100 * moves / slots).toFixed(0)}% of slots, changes ${(changes / bouts).toFixed(1)} a bout, range long ${(100 * at.long / exs).toFixed(0)}% / mid ${(100 * at.mid / exs).toFixed(0)}% / close ${(100 * at.close / exs).toFixed(0)}%`);
for (const id of ids.sort((x, y) => W[y][0] / W[y][1] - W[x][0] / W[x][1])) console.log(`  ${id.padEnd(10)} ${(100 * W[id][0] / W[id][1]).toFixed(0)}%  (${POOL[id].style})`);
