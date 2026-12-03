import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, TUNE, POOL, rngOf, CARDS } from './fight4_rules.mjs';
import { oddsBot } from './fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); TUNE[k] = +v; }
const one = oddsBot(1), ids = Object.keys(POOL), n = +(arg.n || 5), seed = +(arg.seed || 1); const S = {}; let i = 0;
const add = (o, k, v) => { o[k] = (o[k] || 0) + v; };
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++; const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)];
  const P = [{}, {}];
  while (!G.over) { if (G.phase === 'lead') { const p = one.lead(G, r[G.lead]); if (p.combo.length) { add(P[G.lead], 'cards', 1); if (p.fd) { add(P[G.lead], 'fd', 1); add(P[G.lead], 'fd_' + p.combo[0], 1); } } setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k, a2 = one.answer(G, r[o]); add(P[o], (G.cur.fd ? 'blind_' : 'seen_') + a2.t, 1); const L0 = G.log.length; const fd = G.cur.fd, k = G.cur.k; setAnswer(G, a2); const res = G.log.slice(L0).find((l) => l.p); if (res) add(P[k], (fd ? 'fdres_' : 'res_') + (res.res || res.p), 1); }
    else react(G, one.react(G, r[G.win.who])); }
  for (const w of [0, 1]) { const key = G.f[w].id; S[key] ||= { bouts: 0 }; add(S[key], 'bouts', 1); add(S[key], 'win', G.winner === w ? 1 : G.winner < 0 ? 0.5 : 0); for (const [k2, v] of Object.entries(P[w])) add(S[key], k2, v); } } }
for (const [id, o] of Object.entries(S)) console.log(id, JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, +(v / o.bouts).toFixed(2)]))));
