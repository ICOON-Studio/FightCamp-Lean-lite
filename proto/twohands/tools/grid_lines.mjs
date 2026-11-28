// GRID_LINES (S578; PCCRIT critics: "fixed-line bots must stay under 40%"): one simple line played every turn by one
// fighter against the mixed style bot (grid_rules.mjs botAction), every fighter v every other, both corners.
// A line that wins 40%+ is a solved line the fight must close.
//   node proto/twohands/tools/grid_lines.mjs [n=20] [seed=7] [only=turtle,rush]
import { newGame, act, why, botAction, CARDS, POOL, deck, dist, N, HOOK, intentTiles } from '../grid_rules.mjs';
import { smartIntent } from '../grid_bots.mjs';
import { TUNE } from '../grid_rules.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => x.split('=')));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); TUNE[k] = +v; }   /* tune=speedCounter:0,speedStepJab:1 */
const _a = arg, NB = +(arg.n || 20);
let seed = +(arg.seed || 7); const r = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; }; Math.random = r;   /* S579: the intent planner draws from Math.random - seed it too, or the same seed reads +-5% */
const ok = (G, card) => !why(G, { kind: 'card', card });
const step = (G, want) => { const k = G.turn, f = G.f[k], o = G.f[1 - k]; let best = null, bs = 1e9; for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const s = { kind: 'step', x: f.x + dx, y: f.y + dy }; if ((!dx && !dy) || why(G, s)) continue; const edge = Math.min(s.x, s.y, N - 1 - s.x, N - 1 - s.y), sc = Math.abs(dist(s, o) - want) * 10 - edge; if (sc < bs) { bs = sc; best = s; } } return best && Math.abs(dist(best, o) - want) < Math.abs(dist(f, o) - want) ? best : null; };
const bestHit = (G) => { const f = G.f[G.turn]; return deck(f).filter((c) => CARDS[c].type === 'A' && ok(G, c)).sort((a, b) => CARDS[b].dmg - CARDS[a].dmg)[0]; };
if (arg.opp === 'smart') HOOK.planIntent = smartIntent;   /* S579 GRIDLINES2: opp=smart = the thinking opponent (slow: ~1 s a bout) */
const red = (G) => { const k = G.turn, o = G.f[1 - k]; return o.intent ? intentTiles(G, 1 - k) : []; };
const inRed = (G, p) => red(G).some((t) => t.x === p.x && t.y === p.y);
export const LINES = {
  // S579: lines that READ his shown turn
  dodge: (G) => { const f = G.f[G.turn]; if (inRed(G, f)) { let best = null; for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const s = { kind: 'step', x: f.x + dx, y: f.y + dy }; if ((!dx && !dy) || why(G, s) || inRed(G, s)) continue; best = best || s; } if (best) return best; }
    const h = bestHit(G); return h ? { kind: 'card', card: h } : { kind: 'end' }; },   // step out of the red tiles, then hit
  answer: (G) => { const f = G.f[G.turn], o = G.f[1 - G.turn], it = o.intent, c = it && CARDS[it.act] ? { straight: 'slip', hook: 'pullc' }[CARDS[it.act].kind] : it && it.move === 'in' ? 'checkh' : null;
    if (c && !f.stance && deck(f).includes(c) && ok(G, c)) return { kind: 'card', card: c }; const h = !f.last && bestHit(G); return h ? { kind: 'card', card: h } : { kind: 'end' }; },   // set the counter his shown punch walks into, one punch, guard the rest
  turtle: () => ({ kind: 'end' }),                                                         // never act: all action points become guard
  rush: (G) => { const h = bestHit(G); if (h) return { kind: 'card', card: h }; return step(G, 1) || { kind: 'end' }; },   // walk in and throw everything
  kite: (G) => { const s = dist(G.f[0], G.f[1]) < 3 ? step(G, 4) : null; if (s) return s; if (!G.f[G.turn].last && ok(G, 'jab')) return { kind: 'card', card: 'jab' }; return { kind: 'end' }; },
  jabspam: (G) => { if (ok(G, 'jab')) return { kind: 'card', card: 'jab' }; return step(G, 2) || { kind: 'end' }; },
  counter: (G) => { const f = G.f[G.turn]; for (const c of ['pullc', 'slip', 'checkh']) if (deck(f).includes(c) && ok(G, c)) return { kind: 'card', card: c }; return step(G, 2) || { kind: 'end' }; },
  feint: (G) => (ok(G, 'feint') ? { kind: 'card', card: 'feint' } : step(G, 2) || { kind: 'end' }),
};
const only = arg.only ? arg.only.split(',') : Object.keys(LINES), ids = Object.keys(POOL);
for (const name of only) { let w = 0, n = 0, ko = 0; const per = {};
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (const lk of [0, 1]) for (let i = 0; i < NB; i++) { const G = newGame(lk ? b : a, lk ? a : b); let h = 0;
    while (!G.over && h++ < 400) { const x = G.turn === lk ? LINES[name](G, r) : botAction(G, r); const sig = () => [G.log.length, G.turn, G.f[G.turn].ap, G.f[G.turn].x, G.f[G.turn].y, G.half, G.round].join(), before = sig(); act(G, x); if (sig() === before && !G.over) act(G, { kind: 'end' });   /* a free step changes only the position */ }
    n++; if (G.winner === lk) { w++; per[a] = (per[a] || 0) + 1; if (G.how !== 'the judges') ko++; } else if (G.winner < 0) w += 0.5; } }
  const pct = Math.round((100 * w) / n); console.log(`${name.padEnd(8)} ${String(pct).padStart(3)}%  ${pct >= 40 ? 'SOLVED LINE (40%+)' : 'ok'}  (KO wins ${ko}; best fighter for it: ${Object.entries(per).sort((x, y) => y[1] - x[1])[0]?.[0] || '-'})`); }
