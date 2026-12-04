// HIDDEN1 one-rep trial: one bout per version, the first 8 answers - what the defender saw, his habit guess, what he answered.
//   node proto/twohands/tools/hidden1/trial.mjs
import { newGame, setLead, setAnswer, react, ansKey, CARDS, TUNE, rngOf, shownName, dist } from './fight4_rules.mjs';
import { oddsBot, firstWeights, hidFirst } from './fight4_bots.mjs';
const bot = oddsBot(1);
for (const show of [0, 1, 2, 3]) { TUNE.show = show; const s = 5971, G = newGame('silk', 'iron', s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let g = 0, shownN = 0;
  console.log('=== show ' + show + ' (' + ['FULL: the punch', 'A: the zone', 'B: the line', 'C: an attack'][show] + ')');
  while (!G.over && g++ < 3000) { if (G.phase === 'lead') setLead(G, bot.lead(G, r[G.lead]));
    else if (G.phase === 'answer') { const cur = G.cur, o = 1 - cur.k, real = cur.combo[0], seen = show ? shownName(real) : CARDS[real].n, W = hidFirst(G) ? firstWeights(G) : [], tot = W.reduce((t, x) => t + x[1], 0);
      const a = bot.answer(G, r[o]); if (shownN++ < 8) console.log('  R' + G.round + '.' + G.ex + ' ' + G.f[cur.k].n + ' at ' + dist(G) + ': sees "' + seen + '" + ' + (cur.combo.length - 1) + ' more | really ' + CARDS[real].n + (W.length ? ' | his guess ' + W.map(([id, w]) => CARDS[id].n + ' ' + Math.round(100 * w / tot) + '%').join(', ') : '') + ' | ' + G.f[o].n + ' answers ' + ansKey(a) + (a.id ? ' ' + a.id : ''));
      setAnswer(G, a); }
    else react(G, bot.react(G, r[G.win.who])); }
  console.log('  -> ' + (G.winner < 0 ? 'draw' : G.f[G.winner].n + ' wins by ' + G.how)); }
