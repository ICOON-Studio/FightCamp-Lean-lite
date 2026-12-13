// S625: cards drawn DURING a man's own turn (not the refill at its start), by style and by the card that drew them
import { bout } from '../../proto/mmaduel/fight2/engine/sim.mjs';
import { fighter, BUILDS } from '../../proto/mmaduel/fight2/engine/builds.mjs';
import * as bots from '../../proto/mmaduel/fight2/engine/bots.mjs';
const arts = Object.keys(BUILDS), N = +process.argv[2] || 25, rules = { mixShot: 0, slBack: 0, chainHit: 0, grit: 0, shell: 0 };
for (const a of arts) { let turns = 0, played = 0, drawn = 0, big = 0, worst = [0, 0], by = {}, left = 0, full = 0;
  for (const b of arts) if (b !== a) for (let i = 0; i < N; i++) { const x = fighter(a, BUILDS[a]), y = fighter(b, BUILDS[b]);
    const s = bout(a, b, 9500 + i, bots.think, bots.think, { da: x.deck, db: y.deck, aa: x.attrs, ab: y.attrs, ka: x.perks, kb: y.perks, rules });
    let on = false, p = 0, d = 0, last = null, first = false;
    for (const e of s.log) { if (e.t === 'turn') { on = e.w === 'A'; p = d = 0; last = null; first = true; continue; } if (!on) continue;
      if (e.t === 'play' && e.w === 'A') { p++; last = e.id; first = false; }
      if (e.t === 'draw' && e.w === 'A' && !first) { d += e.n; by[last] = (by[last] || 0) + e.n; }
      if (e.t === 'end' && e.w === 'A') { turns++; played += p; drawn += d; if (d >= 4) big++; if (d >= p && p >= 2) full++; if (d > worst[1]) worst = [p, d]; on = false; } } }
  console.log(a.padEnd(5), `turns ${turns}  played ${(played / turns).toFixed(1)}  drawn mid-turn ${(drawn / turns).toFixed(1)}  4+ drawn ${(100 * big / turns).toFixed(0)}%  hand never shrinks ${(100 * full / turns).toFixed(0)}%  worst: played ${worst[0]} drew ${worst[1]}  |`, Object.entries(by).sort((p, q) => q[1] - p[1]).slice(0, 6).map(([k, v]) => `${k} ${(v / turns).toFixed(2)}`).join(', ')); }
