// ALLCARDS1 (S612, owner: "make an excel with all our cards with their description"): our cards as the fight page words them.
//   node docs/allcards/dump_ours.mjs > docs/allcards/ours.json
import { readFileSync } from 'node:fs';
import * as W from '../../proto/mmaduel/web/words.mjs';
const FILE = new URL('../../proto/mmaduel/engine/content_v19.json', import.meta.url);   // LIVE 1.9's cards
const content = JSON.parse(readFileSync(FILE, 'utf8'));
const decks = Object.values(content.decks)[0] || {};
const out = [];
for (const c of content.cards) {
  let stops = '';
  if (c.reaction && c.reaction.answers) stops = W.answers({ narrow: false }, c).join(', ');   // every family the card can stop
  const inDecks = Object.entries(decks).filter(([f, ids]) => ids.includes(c.id)).map(([f, ids]) => (content.fighters[f]?.name || f) + ' x' + ids.filter((x) => x === c.id).length);
  out.push({ ...c, does: W.does(c), stops, in_decks: inDecks });
}
console.log(JSON.stringify({ rules_version: content.rules_version, note: content.note, fighters: content.fighters, cards: out }, null, 1));
