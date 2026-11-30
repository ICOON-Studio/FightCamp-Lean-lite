// CORE P1 sim (S582): the fair bot against itself (every pairing, both corners) and the fixed lines against it.
//   node proto/twohands/core/core_sim.mjs [n=4] [seed=1] [lines=1] [tune=k:v,..] [log=1]
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);   /* the PC is shared */
import { newGame, exchange, POOL, CARDS, TUNE, STYLES, rngOf } from './core_rules.mjs';
import { fairPlan, LINES, BOT } from './core_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = +v; }   /* hook.cost:1 changes a card */
for (const ch of (arg.deck || '').split(',').filter(Boolean)) { const [st, ops] = ch.split(':'); for (const m of ops.match(/[+-][a-z]+/g)) { if (m[0] === '+') STYLES[st].push(m.slice(1)); else STYLES[st].splice(STYLES[st].indexOf(m.slice(1)), 1); } }   /* deck=press:-cross+cutoff */
if (arg.level) BOT.level = +arg.level;
const n = +(arg.n || 4), seed = +(arg.seed || 1), ids = Object.keys(POOL), t0 = Date.now();

function bout(a, b, s, who = [null, null]) { const G = newGame(a, b, s), r = rngOf(s * 7 + 3), use = {}; let h = 0;
  while (!G.over && h++ < 40) { const plans = [0, 1].map((k) => (who[k] ? LINES[who[k]](G, k) : fairPlan(G, k, r)));
    for (const k of [0, 1]) if (!who[k]) for (const id of plans[k]) use[id] = (use[id] || 0) + 1;
    exchange(G, plans); }
  if (arg.log && s === seed * 1000) console.log(G.log.map((l) => `  R${l.r}.${l.x} ${l.t}`).join('\n'));
  return { G, use }; }

const W = {}, S = { bouts: 0, ko: 0, draws: 0, use: {}, st: {} }; let i = 0;
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++; const { G, use } = bout(a, b, s);
  S.bouts++; if (G.how !== 'the judges') S.ko++; if (G.winner < 0) S.draws++;
  for (const [k, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
  for (const [id, c] of Object.entries(use)) S.use[id] = (S.use[id] || 0) + c;
  for (const [k, v] of Object.entries(G.stats)) { if (typeof v === 'number') S.st[k] = (S.st[k] || 0) + v; else { S.st[k] ||= {}; for (const [z, x] of Object.entries(v)) S.st[k][z] = (S.st[k][z] || 0) + x; } } } }
const pc = (x, y) => `${Math.round((100 * x) / Math.max(1, y))}%`;
console.log(`CORE_SIM n=${n} seed=${seed} tune=${arg.tune || '-'} bouts=${S.bouts} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
console.log(`win %: ${Object.entries(W).map(([id, [w, m]]) => `${id} ${pc(w, m)}`).join(', ')}; stoppages ${pc(S.ko, S.bouts)}, draws ${pc(S.draws, S.bouts)}`);
const st = S.st, z = st.zone || { head: 0, body: 0 };
console.log(`thrown ${st.thrown || 0}: blocked ${pc(st.blocked || 0, st.thrown)}, whiffed ${pc(st.whiff || 0, st.thrown)}; guard breaks ${st.breaks || 0}, crits ${st.crits || 0}; reads: dodged ${st.dodge || 0} / wrong ${st.misread || 0} / spent by a feint ${st.feintSpent || 0} -> right ${pc(st.dodge || 0, (st.dodge || 0) + (st.misread || 0) + (st.feintSpent || 0))}; counters ${st.ctr || 0}; heavy stopped ${st.interrupt || 0}; body ${pc(z.body, z.body + z.head)} of the damage`);
const def = ['high', 'low', 'slip', 'roll', 'stepout'], dsum = def.reduce((s, id) => s + (S.use[id] || 0), 0);
console.log(`defence played (share of defences): ${def.map((id) => `${CARDS[id].n} ${pc(S.use[id] || 0, dsum)}`).join(', ')}`);
console.log(`cards a bout: ${Object.entries(S.use).sort((x, y) => y[1] - x[1]).map(([id, c]) => `${id} ${(c / S.bouts / 2).toFixed(1)}`).join(', ')}`);
if (+(arg.lines ?? 1)) for (const L of Object.keys(LINES)) { let w = 0, m = 0;
  for (const a of ids) for (const b of ids) for (let j = 0; j < Math.max(1, n / 2); j++) { const s = seed * 5000 + i++, k = j % 2, who = k ? [null, L] : [L, null], pair = k ? [b, a] : [a, b]; const { G } = bout(pair[0], pair[1], s, who); w += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; m++; }
  console.log(`LINE ${L}: wins ${pc(w, m)} of ${m} v the fair bot`); }
console.log(`(${((Date.now() - t0) / 1000).toFixed(0)} s)`);
