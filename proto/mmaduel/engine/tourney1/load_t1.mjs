// TOURNEY1 loader: the base rules file (v14 LIVE or v15 TEST) + the arm (rules keys, content patch). CTL = the base + slots 3.
import { loadRulesV14, contentFrom, readJson } from '../v14/content14.mjs';
import { loadRulesV15, contentV15From } from '../v15/content15.mjs';
import { armOf, patchRaw } from './arms_t1.mjs';

export function loadT1(base, name) {
  const arm = armOf(name);
  const j = base === 'v15' ? loadRulesV15() : loadRulesV14();
  const raw = patchRaw(readJson(j.content.file), arm);
  const rules = { ...j.rules, ...arm.rules };
  return base === 'v15' ? contentV15From(raw, rules, j.content.decks) : contentFrom(raw, j.content.decks, rules);
}
