// CAGE1 loader: TEST 1.8 (rules_v18.json + content_v18.json) + rulings.json the way the page applies it + the arm's rule keys. node only.
import { join } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { readJson } from '../v14/content14.mjs';
import { loadRulesV15, contentV15From } from '../v15/content15.mjs';
import { rulingsOn } from '../deadturn2/load_d2.mjs';
import { armOf } from './arms_c1.mjs';
export function loadC1(name, file = null) {
  const arm = armOf(name);
  const j = loadRulesV15(file || join(ENGINE, 'rules_v18.json'));
  const raw = readJson(j.content.file);
  return contentV15From(raw, { ...rulingsOn(j.rules), ...arm.rules }, j.content.decks);
}
