// MMCPLAY1 (our code): does their AI's PREDICTION (a block played before it sees the attack) match the attack's line
// (head / body / legs) more often than a blind guess could? AI v AI bouts; per prediction: the attack's line, the
// line the predicted card covers, and whether the attack card was already on the table when it predicted.
//   node peek_check.mjs [bouts=9]
import * as E from './engine.mjs';
import { allLinks } from './report.mjs';
const N = +(process.argv[2] || 9), decks = E.deckNames();
const LINES = ['head', 'body', 'legs'];
let total = 0, match = 0, after = 0; const attackLine = { head: 0, body: 0, legs: 0 }, predLine = {}; let attacks = 0;
const say = console.log;
for (let b = 0; b < N; b++) {
  const comms = E.makeComms(); const g = E.makeGame({ deck1: decks[b % 3], deck2: decks[Math.floor(b / 3) % 3], ai1: 'hard', ai2: 'hard' });
  console.log = () => {}; console.warn = () => {};
  await E.startGame(comms, g);
  for (let i = 0; i < 20000 && !g.winner; i++) { await E.tick(comms, g); await E.advance(200); }
  console.log = say;
  for (const { link } of allLinks(g)) {
    const st = link.playStack || []; const ai = st.findIndex((p) => p.playerId === link.initiatorId && (p.card?.tags || []).includes('attack'));
    if (ai < 0) continue; const atk = st[ai].card; const al = LINES.find((l) => atk.tags.includes(l)); attacks++; if (al) attackLine[al]++;
    st.forEach((p, k) => {
      const isPred = p.playerId === link.responderId && (p.phase === 'choose-attack+predict' || p.phase === 'responder-predict');
      if (!isPred) return; const covers = LINES.filter((l) => (p.card?.tags || []).includes(l));
      if (!covers.length || covers.length === 3) return;   // a card that covers every line tells nothing
      total++; if (k > ai) after++; if (al && covers.includes(al)) match++;
      const key = covers.join('+'); predLine[key] = (predLine[key] || 0) + 1;
    });
  }
}
const pct = (a, b) => (b ? Math.round((100 * a) / b) + '%' : '-');
say(`${N} AI v AI bouts: ${attacks} attacks by line ${JSON.stringify(attackLine)}`);
say(`predictions that cover one or two lines: ${total}; played after the attack card was on the table: ${pct(after, total)}`);
say(`prediction covers the attack's line: ${match}/${total} = ${pct(match, total)}; lines predicted ${JSON.stringify(predLine)}`);
const blind = Object.entries(predLine).reduce((a, [k, n]) => a + n * k.split('+').reduce((s, l) => s + (attackLine[l] || 0), 0) / Math.max(1, attacks), 0);
say(`a blind guesser with the same mix of predictions would cover the line ${pct(blind, total)} of the time`);
