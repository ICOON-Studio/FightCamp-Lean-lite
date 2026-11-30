// CORE v3 - HOW MUCH IS THINKING WORTH, AND HOW MUCH IS INFORMATION WORTH (S585, the owner: "it is too much based on luck
// guessing, how can we make it so player needs to think more for the right actions").
// Side A (the arm) v side B (the base), every style v every style (mirrors too), both corners. A's share of the bouts.
//   node proto/twohands/core/core3_skill.mjs [n=4] [seed=1] [a=N:200] [b=N:30] [tune=...]
// a / b: N:<lines sampled>, level:<1|2>, memory:<0|1>, show:<none|one|all|first|cards>
//   show = what he sees of the other line before step 2: none; the KIND of one beat (the game today); the kind of
//   every beat; first = the CARDS of the other man's first beat; cards = the whole line (the ceiling).
// 50% = the arm is worth nothing. Population: Silk, Iron, Ghost (POOL), core3 rules as they stand.
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, exchange, POOL, CARDS, TUNE, shapeLine, rngOf } from './core3_rules.mjs';
import { fairPlan, BOT } from './core3_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = isNaN(+v) ? v : +v; }
const BASE = { N: 90, level: 2, memory: 1, show: 'one' };
const cfgOf = (s) => { const c = { ...BASE }; for (const kv of (s || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); c[k] = isNaN(+v) ? v : +v; } return c; };
const A = cfgOf(arg.a), B = cfgOf(arg.b), n = +(arg.n || 4), seed = +(arg.seed || 1), ids = Object.keys(POOL), t0 = Date.now();
const set = (c) => { BOT.N = c.N; BOT.level = c.level; BOT.memory = c.memory; };

function bout(a, b, s, cfg) { const G = newGame(a, b, s), r = rngOf(s * 7 + 3); let h = 0;
  while (!G.over && h++ < 120) { const p1 = [0, 1].map((k) => { set(cfg[k]); return fairPlan(G, k, r); }), sh = p1.map(shapeLine), p2 = [null, null];
    const seen = (k) => { const o = sh[1 - k], show = cfg[k].show; if (show === 'all') return o; if (show === 'one') { const i = Math.floor(r() * o.length); return o.map((x, j) => (j === i ? x : null)); } return o.map(() => null); };
    const order = [0, 1].sort((x, y) => (cfg[x].show === 'cards' || cfg[x].show === 'first' ? 1 : 0) - (cfg[y].show === 'cards' || cfg[y].show === 'first' ? 1 : 0));   /* the man who sees cards answers the other man's FINAL line */
    for (const k of order) { set(cfg[k]); const show = cfg[k].show, o = p2[1 - k] || p1[1 - k];
      if (show === 'cards') p2[k] = fairPlan(G, k, r, { mine: sh[k], know: o, base: p1[k] });
      else if (show === 'first') { /* he knows beat 1 exactly: his guesses of the rest keep the kinds he would see with 'one' */ p2[k] = fairPlan(G, k, r, { mine: sh[k], his: seen(k), base: p1[k], first: o[0] }); }
      else p2[k] = fairPlan(G, k, r, { mine: sh[k], his: seen(k), base: p1[k] }); }
    exchange(G, p2); }
  return G; }

const W = { all: [0, 0] }; let i = 0, ko = 0, dr = 0;
for (const a of ids) for (const b of ids) for (let j = 0; j < n; j++) for (const corner of [0, 1]) { const s = seed * 1000 + i++, cfg = corner ? [B, A] : [A, B], G = bout(corner ? b : a, corner ? a : b, s, cfg), kA = corner ? 1 : 0;
  const w = G.winner === kA ? 1 : G.winner < 0 ? 0.5 : 0; W.all[0] += w; W.all[1]++; W[a] ||= [0, 0]; W[a][0] += w; W[a][1]++; if (!G.how.startsWith('the judges')) ko++; if (G.winner < 0) dr++; }
const pc = (x, y) => `${Math.round((100 * x) / Math.max(1, y))}%`;
console.log(`CORE3_SKILL n=${n} seed=${seed} a=${arg.a || '-'} b=${arg.b || '-'} tune=${arg.tune || '-'} bouts=${W.all[1]} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
console.log(`A wins ${pc(W.all[0], W.all[1])} of ${W.all[1]}; as ${ids.map((id) => `${id} ${pc(W[id][0], W[id][1])}`).join(', ')}; early ${pc(ko, W.all[1])}, draws ${pc(dr, W.all[1])}`);
