import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, TUNE, POOL, rngOf, CARDS } from './fight4_rules.mjs';
import { oddsBot } from './fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); TUNE[k] = +v; }
const one = oddsBot(1), bank = { ...one, lead: (G, r) => (G.cardsT >= 1 ? { step: 'none', combo: [] } : one.lead(G, r)) };
const ids = Object.keys(POOL), n = +(arg.n || 5), seed = +(arg.seed || 1); const S = { hab: {}, pl: {} }; let i = 0;
const add = (o, k, v) => { o[k] = (o[k] || 0) + v; };
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, h = j % 2, bots = h ? [one, bank] : [bank, one]; const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)];
  const stealBy = [0, 0], ctrBy = [0, 0];
  while (!G.over) { if (G.phase === 'lead') { const before = G.ctrNext; setLead(G, bots[G.lead].lead(G, r[G.lead])); if (G.cur && G.cur.ctr) ctrBy[G.cur.k]++; }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; const k = G.cur.k; setAnswer(G, bots[o].answer(G, r[o])); }
    else if (G.phase === 'react') react(G, bots[G.win.who].react(G, r[G.win.who])); }
  for (const [who, key] of [[h, 'hab'], [1 - h, 'pl']]) { const f = G.f[who], o = G.f[1 - who]; add(S[key], 'thrown', f.thrownN || 0); add(S[key], 'landed', f.landedN || 0); add(S[key], 'crits', f.crits || 0); add(S[key], 'pts', G.pts[who]); add(S[key], 'kds', G.kds[who]); add(S[key], 'counters', ctrBy[who]); add(S[key], 'win', G.winner === who ? 1 : G.winner < 0 ? 0.5 : 0); add(S[key], 'stEnd', f.st); add(S[key], 'bouts', 1); } } }
for (const key of ['hab', 'pl']) { const o = S[key], m = o.bouts; console.log(key, Object.fromEntries(Object.entries(o).map(([k, v]) => [k, +(v / m).toFixed(2)]))); }
