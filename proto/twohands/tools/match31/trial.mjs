// MATCH31 one-rep trial: one printed bout per variant (A, B, C) - every chain with its match marks, the load line, every bust, every special.
//   node proto/twohands/tools/match31/trial.mjs [v=A,B,C] [seed=5971] > E:/FightCamp/wt_tmp/MATCH31/trial.log
import { newGame, setLead, setAnswer, react, CARDS, TUNE, rngOf, setVariant, matchOf, openRef, loadOf, fiOf, LOAD } from './fight4_rules.mjs';
import { oddsBot } from './fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const bot = oddsBot(1), s = +(arg.seed || 5971);
for (const v of (arg.v || 'A,B,C').split(',')) { setVariant(v); const G = newGame('silk', 'iron', s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let g = 0, seen = 0;
  console.log('=== variant ' + v + (TUNE.match ? ' | MATCH: zone or type, clean counter +' + TUNE.cMatch : '') + (TUNE.bust ? ' | BUST line ' + TUNE.line + ', +' + TUNE.bustBonus + '% at the line, strain +' + TUNE.strain : ''));
  while (!G.over && g++ < 3000) {
    if (G.phase === 'lead') { const k = G.lead, p = bot.lead(G, r[k]), fi = fiOf(p);
      if (p.combo.length) { let prev = openRef(G, k), named = '', load = 0; const parts = [];
        p.combo.forEach((id, j) => { if (j === fi) { parts.push('FAKE ' + CARDS[id].n + (TUNE.match ? ' (the 8: names ' + CARDS[id].zone.toUpperCase() + ')' : '')); named = CARDS[id].zone; return; }
          const m = named ? 'named zone' : matchOf(id, prev); load += LOAD[id]; parts.push(CARDS[id].n + ' [' + (TUNE.match ? m : '-') + (TUNE.bust ? ', load ' + load + ' / ' + TUNE.line : '') + ']'); prev = id; named = ''; });
        console.log('R' + G.round + '.' + (G.ex + 1) + ' ' + G.f[k].n + ' LEADS' + (TUNE.match ? ' on ' + (openRef(G, k) ? CARDS[openRef(G, k)].n : 'nothing (free)') : '') + ': ' + parts.join(' -> ')); }
      else console.log('R' + G.round + '.' + (G.ex + 1) + ' ' + G.f[k].n + ' ' + (p.mv && p.mv[0].length ? 'moves' : 'takes a breath') + ' (no punch)');
      const from = G.log.length; setLead(G, p); while (!G.over && G.phase !== 'lead') { if (G.phase === 'answer') setAnswer(G, bot.answer(G, r[1 - G.cur.k])); else react(G, bot.react(G, r[G.win.who])); }
      for (const l of G.log.slice(from)) if (/BUSTS|pins him|counters|answers|FEINT|CRIT|wins|END OF ROUND|the lead/.test(l.t)) console.log('    ' + l.t); } }
  console.log('  -> ' + (G.winner < 0 ? 'draw' : G.f[G.winner].n + ' wins by ' + G.how) + ' | stats ' + JSON.stringify(Object.fromEntries(['combos', 'bust', 'cleanCtr', 'sp7', 'sp8', 'sp9', 'open8'].map((x) => [x, G.stats[x] || 0])))); }
