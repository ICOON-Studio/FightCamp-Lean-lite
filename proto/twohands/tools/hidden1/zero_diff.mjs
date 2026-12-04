// HIDDEN1: show 0 on the copy = today, 0-diff. 50 seeded bouts (level-1 bots both sides, every pairing): the live rules + bots v the copy, log line by line.
//   node proto/twohands/tools/hidden1/zero_diff.mjs [n=50]  ->  HIDDEN1_ZERODIFF bouts=50 same=50 diff=0
import * as L from '../../core/fight4_rules.mjs'; import * as LB from '../../core/fight4_bots.mjs';
import * as C from './fight4_rules.mjs'; import * as CB from './fight4_bots.mjs';
const n = +((process.argv.find((x) => x.startsWith('n=')) || 'n=50').slice(2)); C.TUNE.show = 0;
function run(R, B, a, b, s) { const G = R.newGame(a, b, s), r = [R.rngOf(s * 7 + 3), R.rngOf(s * 11 + 5)], bot = B.oddsBot(1); let g = 0;
  while (!G.over && g++ < 3000) { if (G.phase === 'lead') R.setLead(G, bot.lead(G, r[G.lead])); else if (G.phase === 'answer') R.setAnswer(G, bot.answer(G, r[1 - G.cur.k])); else R.react(G, bot.react(G, r[G.win.who])); }
  return G.log.map((l) => l.t).join('\n') + '\nWIN ' + G.winner + ' ' + G.how; }
const ids = Object.keys(L.POOL); let i = 0, same = 0, diff = 0;
outer: for (;;) for (const a of ids) for (const b of ids) { if (a === b) continue; if (i >= n) break outer; const s = 5970 + i++, x = run(L, LB, a, b, s), y = run(C, CB, a, b, s); if (x === y) same++; else { diff++; const xl = x.split('\n'), yl = y.split('\n'), j = xl.findIndex((t, q) => t !== yl[q]); console.log('DIFF seed ' + s + ' line ' + j + ': ' + xl[j] + ' | ' + yl[j]); } }
console.log('HIDDEN1_ZERODIFF bouts=' + (same + diff) + ' same=' + same + ' diff=' + diff); process.exit(diff ? 1 : 0);
