// KD20 loader: LIVE 1.9 (rules_v19.json + content_v19.json) + rulings.json the way the page applies it (loader.mjs applyRulings,
// rules.rulingsSkip kept) + the arm's knockdown keys (loader.mjs applyTestSet order: after the rulings). node only.
import { join } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { readJson } from '../v14/content14.mjs';
import { loadRulesV15, contentV15From } from '../v15/content15.mjs';
import { rulingsOn } from '../deadturn2/load_d2.mjs';
import { armKeys } from './arms_k20.mjs';
export function loadK20(name, file = null) {
  const j = loadRulesV15(file || join(ENGINE, 'rules_v19.json'));
  const raw = readJson(j.content.file);
  const C = contentV15From(raw, { ...rulingsOn(j.rules), ...armKeys(name) }, j.content.decks);
  const parts = name.split('+'), bre = parts.includes('BRE') ? 2 : parts.includes('BRE1') ? 1 : 0; // S610: BRE1 = the +1 version (BRE +2 tipped it to the grapplers)
  if (bre) { // S610 (owner: "how come i dont have any options to rest on my turn ?"): one Recover Breath in 22-24 cards
    const rb = Object.values(C.cards).find((c) => c.kind === 'RECOVERY');
    C.cards.breathe_basic = { ...rb, id: 'breathe_basic', name: 'Breathe', basic: true, amount: bre };
    C.basics = C.basics.concat(['breathe_basic']);
  }
  return C;
}
