// CAGE1: write TEST 1.9 from the measured arm: node cage1/write_v19.mjs <ARM> -> rules_v19.json + content_v19.json (+ assets/data copies).
// rules_v19 = rules_v18 (TEST 1.8, untouched) + the arm's rule keys (rules.cage / rules.cageBite); content_v19 = content_v18 with only its
// version and note changed (no card, fighter or deck change). c1_changes names every change (check_cage1 holds the rest equal to v18).
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { armOf } from './arms_c1.mjs';

const name = process.argv[2];
const arm = armOf(name || '');
const r18 = JSON.parse(readFileSync(join(ENGINE, 'rules_v18.json'), 'utf8')), raw = JSON.parse(readFileSync(join(ENGINE, r18.content.file), 'utf8'));
raw.rules_version = '1.9';
raw.note = 'CAGE1 (S609): content_v18.json, no card change; the cage rule lives in rules_v19 (cage1/arms_c1.mjs arm ' + name + ').';
const KEY = arm.rules.cageBite ? { cageBite: 'CAGE1 (TEST 1.9): what each cage pressure point does to the man on the cage: hit = he is that much easier to hit a point; rec = that much less breath back at his turn start a point; esc = his step back / step-out costs that much more breath a point; ans = every answer costs that much more breath from ansAt points; w = the bots\' value of a point. The pin at 3 and every reset (Pivot Out, a knockdown, the ground, the bell) as before.' }
  : arm.rules.cage === false ? { cage: 'CAGE1 (TEST 1.9): cage pressure is OFF - no counter, Cage Cut is a step in (MID -> CLOSE on a won contest), no Pivot Out, the Teep does not push' } : {};
const out = { ...r18, rules_version: '1.9', base: 'rules_v18.json (TEST 1.8) + CAGE1 arm ' + name, arm: r18.arm + '+CAGE1-' + name,
  arm_notes: { ...r18.arm_notes, ['CAGE1-' + name]: JSON.stringify(arm.rules) }, content: { ...r18.content, file: 'content_v19.json', from: r18.content.file, adds: raw.note },
  rules: { ...r18.rules, ...arm.rules }, keys: { ...r18.keys, ...KEY }, c1_changes: { base: 'v18', rules: arm.rules } };
delete out.d2_changes;
writeFileSync(join(ENGINE, 'rules_v19.json'), JSON.stringify(out, null, 1) + '\n');
writeFileSync(join(ENGINE, 'content_v19.json'), JSON.stringify(raw, null, 1) + '\n');
const DATA = join(ENGINE, '..', '..', '..', 'assets', 'data');
copyFileSync(join(ENGINE, 'rules_v19.json'), join(DATA, 'mmaduel_rules_v19.json'));
copyFileSync(join(ENGINE, 'content_v19.json'), join(DATA, 'mmaduel_content_v19.json'));
console.log('wrote rules_v19.json + content_v19.json (+ assets/data copies) from v18 + ' + name);
