// DEADTURN2: write TEST 1.8 from a measured arm: node deadturn2/write_v18.mjs <ARM> -> rules_v18.json + content_v18.json (+ assets/data copies).
// rules_v18 = the arm's base (rules_v16 LIVE 1.6 or rules_v17 TEST 1.7, untouched) + the arm's rule keys; content_v18 = its content + the arm's card fields.
// d2_changes names every change (check_deadturn2 D4 holds the rest equal to v16). The hand swap lives in the bots' wrapper only: not writable.
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { armOf, patchRaw } from './arms_d2.mjs';

const name = process.argv[2];
const arm = armOf(name || '');
if (arm.rules.swap || arm.band) throw new Error('write_v18: an arm of card reach and / or rangeCost only (the swap lives in the bots, the bands were not picked)');
const B = arm.base, r16 = JSON.parse(readFileSync(join(ENGINE, 'rules_' + B + '.json'), 'utf8')), raw = patchRaw(JSON.parse(readFileSync(join(ENGINE, r16.content.file), 'utf8')), arm);   // r16 = the base set (v16 LIVE or v17 TEST)
raw.rules_version = '1.8';
raw.note = 'DEADTURN2 (S609): ' + r16.content.file + ' + ' + (Object.keys(arm.cards).map((id) => id + ' ' + JSON.stringify(arm.cards[id])).join('; ') || 'no card change') + ' (deadturn2/arms_d2.mjs).';
const out = { ...r16, rules_version: '1.8', base: 'rules_' + B + '.json (' + (B === 'v16' ? 'LIVE 1.6' : 'TEST 1.7 = LIVE 1.6 + the FIVEFIX1 kit') + ') + DEADTURN2 arm ' + name, arm: r16.arm + '+' + name,
  arm_notes: { ...r16.arm_notes, [name]: JSON.stringify(arm) }, content: { ...r16.content, file: 'content_v18.json', from: r16.content.file, adds: raw.note },
  rules: { ...r16.rules, ...arm.rules },
  keys: { ...r16.keys, ...(arm.rules.rangeCost ? { rangeCost: 'DEADTURN2 (TEST 1.8): a strike may be thrown one range outside its band (LONG-MID-CLOSE, one step; never a grapple) for +sta breath and -hit to hit, shown on the card before it goes on the strip' } : {}) }, d2_changes: { base: B, rules: arm.rules, cards: Object.fromEntries(Object.entries(arm.cards).map(([id, o]) => [id, Object.fromEntries(Object.keys(o).map((k) => [k, true]))])) } };
writeFileSync(join(ENGINE, 'rules_v18.json'), JSON.stringify(out, null, 1) + '\n');
writeFileSync(join(ENGINE, 'content_v18.json'), JSON.stringify(raw, null, 1) + '\n');
const DATA = join(ENGINE, '..', '..', '..', 'assets', 'data');
copyFileSync(join(ENGINE, 'rules_v18.json'), join(DATA, 'mmaduel_rules_v18.json'));
copyFileSync(join(ENGINE, 'content_v18.json'), join(DATA, 'mmaduel_content_v18.json'));
console.log('wrote rules_v18.json + content_v18.json (+ assets/data copies) from ' + B + ' + ' + name);
