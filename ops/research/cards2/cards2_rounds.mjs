// CARDS2 (S597): what decides the rounds - counts the criterion on each END OF ROUND line (the line names it when genTie is on).
//   node ops/research/cards2/cards2_rounds.mjs [n=10] [seed=1] [level=1] [tune=genTie:1,...]
import { newGame, setLead, setAnswer, react, TUNE, rngOf } from '../../../proto/twohands/core/fight4_rules.mjs';
import { oddsBot } from '../../../proto/twohands/core/fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); TUNE[k] = +v; }
const n = +(arg.n || 10), seed = +(arg.seed || 1), bot = oddsBot(+(arg.level || 1)), ids = ['silk', 'iron', 'ghost'], C = {}; let rounds = 0, i = 0, tenEight = 0, flips = 0;
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let g = 0;
  while (!G.over && g++ < 3000) { if (G.phase === 'lead') setLead(G, bot.lead(G, r[G.lead])); else if (G.phase === 'answer') setAnswer(G, bot.answer(G, r[1 - G.cur.k])); else if (G.phase === 'react') react(G, bot.react(G, r[G.win.who])); else throw new Error(G.phase); }
  for (const l of G.log) { const m = l.t.match(/^END OF ROUND \d+: (.*?) \((?:points|clean punches|damage) (\d+) v (\d+)/); if (!m) continue; rounds++;
    const cw = m[1].startsWith('level') ? 'level 10-10' : (m[1].match(/ on (.*)$/) || [0, 'the punches (switch off)'])[1]; C[cw] = (C[cw] || 0) + 1;
    if (/10-8/.test(m[1]) && !/knockdown/.test(m[1])) tenEight++;
    const p = [+m[2], +m[3]], wn = m[1].startsWith('level') ? -1 : m[1].startsWith(G.f[0].n) ? 0 : 1; if (wn >= 0 && p[wn] < p[1 - wn]) flips++; } } }
console.log(`CARDS2_ROUNDS n=${n} seed=${seed} level=${arg.level || 1} tune=${arg.tune || '-'} rounds=${rounds}`);
console.log(Object.entries(C).sort((x, y) => y[1] - x[1]).map(([k, c]) => `${k} ${((100 * c) / rounds).toFixed(1)}%`).join(', '));
console.log(`won with fewer points than the loser ${((100 * flips) / rounds).toFixed(1)}%, 10-8 without a knockdown ${((100 * tenEight) / rounds).toFixed(1)}%`);
