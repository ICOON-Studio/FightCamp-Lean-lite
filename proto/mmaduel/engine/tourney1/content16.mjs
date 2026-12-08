// TOURNEY1 loader for TEST 1.6: rules_v16.json + content_v16.json, the way loadV15 reads v15 (the same content builder).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { readJson } from '../v14/content14.mjs';
import { loadRulesV15, contentV15From } from '../v15/content15.mjs';
export const RULES_FILE_V16 = join(ENGINE, 'rules_v16.json');
export const hasV16 = () => existsSync(RULES_FILE_V16);
export function loadV16(file = RULES_FILE_V16, over = {}) {
  const j = loadRulesV15(file);
  return contentV15From(readJson(j.content.file), { ...j.rules, ...over }, j.content.decks);
}
