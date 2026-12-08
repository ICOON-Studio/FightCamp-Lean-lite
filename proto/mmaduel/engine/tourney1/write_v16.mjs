// TOURNEY1: write TEST 1.6 from a measured arm: node tourney1/write_v16.mjs <ARM> -> rules_v16.json + content_v16.json (+ the
// port's copies in assets/data). rules_v16 = rules_v15.json + the arm's keys (slots stays as v15; the owner's ruling slots 3 is
// rulings.json, applied on top by the page and the game). content_v16 = content_v15.json + the arm's cards (basics for all; kit
// cards are one fighter's basics through rules.kit).
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { armOf, patchRaw, ARMS } from './arms_t1.mjs';

const name = process.argv[2];
if (!name) throw new Error('usage: write_v16.mjs <ARM>');
const arm = armOf(name), r15 = JSON.parse(readFileSync(join(ENGINE, 'rules_v15.json'), 'utf8'));
const raw = patchRaw(JSON.parse(readFileSync(join(ENGINE, 'content_v15.json'), 'utf8')), arm);
raw.rules_version = '1.6';
raw.note = 'TOURNEY1 (S608): content_v15.json + ' + [...new Set([...arm.all, ...Object.values(arm.kit).flat()])].join(', ') + ' (tourney1/arms_t1.mjs CARDS).';
const rules = { ...r15.rules };
for (const [k, v] of Object.entries(arm.rules)) if (k !== 'slots') rules[k] = v;
// TOURNEY1B: TEST 1.6 plays the owner's second answer (rulings.json) without the Boxer fix BX2 - with the jab kit and the strike from
// the bottom the Boxer no longer needs it (with BX2: strikers 54.5%, Boxer v Wrestler 58.3%; docs/TOURNEY1B_RESULT.md)
rules.answer2Feed = 0; rules.rulingsSkip = ['answer2Feed'];
const KEYS = { rulingsSkip: 'ruling keys (rulings.json) this rules file keeps for itself (TOURNEY1B: answer2Feed 0 on TEST 1.6)', answer2Feed: 'ANSWER3 BX2: a Read spent against a Combo-chain fighter adds a link to his chain (0 = off)', kit: 'fighter id -> his own basic cards (always in his hand, like the basics; TOURNEY1)', tellBand: r15.keys.tellBand + "; 'kind' = only STRIKE or GRAPPLE (TOURNEY1 BANDK)" };
const keys = { ...r15.keys }; for (const k of [...Object.keys(arm.rules), 'rulingsSkip', 'answer2Feed']) if (KEYS[k]) keys[k] = KEYS[k];
const parts = name.split('+');
const out = {
  rules_version: '1.6', base: 'v15 (rules_v15.json, TEST 1.5) + TOURNEY1 arm ' + name, arm: name,
  arm_notes: Object.fromEntries(parts.map((p) => [p, JSON.stringify(ARMS[p])])),
  from: r15.from, content: { file: 'content_v16.json', decks: r15.content.decks, from: 'content_v15.json', guard_cards: r15.content.guard_cards, patches: [], adds: 'TOURNEY1 cards: ' + raw.note },
  patch_notes: {}, not_keys: r15.not_keys, fixed: r15.fixed, log: r15.log, keys, rules,
};
writeFileSync(join(ENGINE, 'rules_v16.json'), JSON.stringify(out, null, 1) + '\n');
writeFileSync(join(ENGINE, 'content_v16.json'), JSON.stringify(raw, null, 1) + '\n');
const DATA = join(ENGINE, '..', '..', '..', 'assets', 'data');
copyFileSync(join(ENGINE, 'rules_v16.json'), join(DATA, 'mmaduel_rules_v16.json'));
copyFileSync(join(ENGINE, 'content_v16.json'), join(DATA, 'mmaduel_content_v16.json'));
console.log('wrote rules_v16.json + content_v16.json (+ assets/data copies) from ' + name);
