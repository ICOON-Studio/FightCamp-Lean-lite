// PIVOT1: the copy with TUNE.pivot 0 plays the live rules exactly - 50 seeded bouts, level-1 bots, every log line compared.
//   node proto/twohands/tools/pivot1/zero_diff.mjs [n=50]
import * as L from '../../core/fight4_rules.mjs'; import * as LB from '../../core/fight4_bots.mjs';
import * as P from './fight4_rules_pivot.mjs'; import * as PB from './fight4_bots_pivot.mjs';
const n = +(process.argv.find((x) => x.startsWith('n=')) || 'n=50').slice(2);
P.TUNE.pivot = 0;
function bout(M, MB, a, b, s) { const G = M.newGame(a, b, s), r = [M.rngOf(s * 7 + 3), M.rngOf(s * 11 + 5)], bot = MB.oddsBot(1); let g = 0;
  while (!G.over && g++ < 3000) { if (G.phase === 'lead') M.setLead(G, bot.lead(G, r[G.lead])); else if (G.phase === 'answer') M.setAnswer(G, bot.answer(G, r[1 - G.cur.k])); else M.react(G, bot.react(G, r[G.win.who])); }
  return JSON.stringify([G.log, G.winner, G.how, G.score, G.stats]); }
const ids = Object.keys(L.POOL); let same = 0, diff = 0, i = 0;
for (let j = 0; j < n; j++) { const a = ids[j % 3], b = ids[(j + 1 + (j % 2)) % 3], s = 7000 + i++; if (bout(L, LB, a, b, s) === bout(P, PB, a, b, s)) same++; else { diff++; console.log('DIFF bout', j, a, b, s); } }
console.log(`PIVOT1_ZERO_DIFF bouts=${n} same=${same} diff=${diff}`); if (diff) process.exit(1);
