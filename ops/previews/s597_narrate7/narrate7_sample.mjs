import { newGame, setLead, setAnswer, react, setCorner, cornerAuto, rngOf, CARDS, TUNE } from '../../../proto/twohands/core/fight4_rules.mjs';
import { oddsBot } from '../../../proto/twohands/core/fight4_bots.mjs';
import * as M from '../../../proto/twohands/narrate4.js';
const s = +(process.argv[2] || 4242), [a, b] = (process.argv[3] || 'silk,iron').split(',');
const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)], bots = [oddsBot(1), oddsBot(1)]; let g = 0;
while (!G.over && g++ < 3000) { if (G.phase === 'lead') setLead(G, bots[G.lead].lead(G, r[G.lead])); else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bots[o].answer(G, r[o])); } else if (G.phase === 'react') { const w = G.win.who; react(G, bots[w].react(G, r[w])); } else for (const k of [0, 1]) if (G.cornerDone[k] === null) setCorner(G, k, cornerAuto(G, k)); }
const N = M.newNarrator({ ids: [a, b], names: G.f.map((f) => f.n), me: 0, CARDS, TUNE }); let acc = [];
for (const e of G.log) { if (e.round) { const x = M.onRound(N, e); console.log('BELL', M.plain(x.pbp.text), '\n   ' + x.story.map(M.plain).join('\n   ')); acc = []; continue; } if (e.end) { console.log('END', M.fightStory(N, e).lines.join(' / ')); continue; } if (e.corner != null) continue;
  acc.push(e); M.onLine(N, e); if (e.lead == null) { const p = M.onPartial(N, acc); if (p.why) console.log('   HURTWHY', p.why); continue; }
  const x = M.onExchange(N, acc); acc = []; console.log(`R${e.r} x${e.x} ${M.plain(x.pbp.text)}${x.pbp.hero ? '  //  ' + M.plain(x.pbp.hero) : ''}\n   ${M.plain(x.pbp.chain).split('\n').join(' | ')}\n   WHY ${x.an.text}${x.an.sub ? '\n   WH2 ' + x.an.sub : ''}\n   ${x.next} || ${x.rule} ${x.tag ? '[' + x.tag + ']' : ''}`); }
