// DEADTURN2 loader: LIVE 1.6 (rules_v16.json + content_v16.json) or TEST 1.7 (v17) + rulings.json the way the page applies it
// (web/loader.mjs applyRulings: rules.rulingsSkip keeps a key) + the arm. node only.
import { join } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { readJson } from '../v14/content14.mjs';
import { loadRulesV15, contentV15From } from '../v15/content15.mjs';
import { armOf, patchRaw } from './arms_d2.mjs';
export function rulingsOn(rules) {
  const rj = readJson('rulings.json'), keep = rules.rulingsSkip || [];
  return { ...rules, ...Object.fromEntries(Object.entries(rj.rules).filter(([k]) => !keep.includes(k))) };
}
export function loadD2(name, file = null) {
  const arm = armOf(name);
  const j = loadRulesV15(file || join(ENGINE, 'rules_' + arm.base + '.json'));
  const raw = patchRaw(readJson(j.content.file), arm);
  return contentV15From(raw, { ...rulingsOn(j.rules), ...arm.rules }, j.content.decks);
}
