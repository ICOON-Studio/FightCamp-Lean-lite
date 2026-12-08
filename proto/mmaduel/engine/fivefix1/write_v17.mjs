// FIVEFIX1 item 4: write TEST 1.7 from a measured striker arm: node fivefix1/write_v17.mjs <ARM> -> rules_v17.json + content_v17.json
// (+ the game's copies in assets/data). rules_v17 = rules_v16.json (TEST 1.6, untouched) + the arm's kit cards merged into rules.kit;
// content_v17 = content_v16.json + the arm's cards (fivefix1/arms_f1.mjs CARDS, each a weaker copy of a card of the fighter's own deck).
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { ARMS, CARDS } from './arms_f1.mjs';

const name = process.argv[2];
const arm = ARMS[name];
if (!arm || !arm.kit) throw new Error('usage: write_v17.mjs <a FIVEFIX1 kit arm, e.g. SKW>');
const r16 = JSON.parse(readFileSync(join(ENGINE, 'rules_v16.json'), 'utf8')), raw = JSON.parse(readFileSync(join(ENGINE, 'content_v16.json'), 'utf8'));
const ids = [...new Set(Object.values(arm.kit).flat())];
for (const id of ids) { const c = CARDS[id](raw); c.kit = true; raw.cards.push(c); }
raw.rules_version = '1.7';
raw.note = 'FIVEFIX1 (S608): content_v16.json + ' + ids.join(', ') + ' (fivefix1/arms_f1.mjs CARDS).';
const rules = { ...r16.rules, kit: { ...r16.rules.kit } };
for (const [f, l] of Object.entries(arm.kit)) rules.kit[f] = [...new Set([...(rules.kit[f] || []), ...l])];
const out = { ...r16, rules_version: '1.7', base: 'v16 (rules_v16.json, TEST 1.6) + FIVEFIX1 arm ' + name, arm: r16.arm + '+' + name,
  arm_notes: { ...r16.arm_notes, [name]: JSON.stringify(arm) }, content: { ...r16.content, file: 'content_v17.json', from: 'content_v16.json', adds: raw.note }, rules };
writeFileSync(join(ENGINE, 'rules_v17.json'), JSON.stringify(out, null, 1) + '\n');
writeFileSync(join(ENGINE, 'content_v17.json'), JSON.stringify(raw, null, 1) + '\n');
const DATA = join(ENGINE, '..', '..', '..', 'assets', 'data');
copyFileSync(join(ENGINE, 'rules_v17.json'), join(DATA, 'mmaduel_rules_v17.json'));
copyFileSync(join(ENGINE, 'content_v17.json'), join(DATA, 'mmaduel_content_v17.json'));
console.log('wrote rules_v17.json + content_v17.json (+ assets/data copies) from TEST 1.6 + ' + name + ': ' + ids.join(', '));
