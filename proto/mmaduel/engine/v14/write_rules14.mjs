// Writes rules_v14.json (the READCARD1 final ruleset as data) and content_v14.json (the final cards and decks) from an arm.
// node v14/write_rules14.mjs <ARM+ARM...>   (the arm's content patches go to content_v14.json; every key is described once)
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { KEY_DOC } from '../v13/write_rules13.mjs';
import { ENGINE } from '../v13/content13.mjs';
import { arm14, ARMS14 } from './arms14.mjs';
import { build14, PATCHES } from './make_content14.mjs';

// the READCARD1 keys (MMAPORT and the web page read these names; keep them stable). Off = 0 in v12 / v13.
export const KEY_DOC14 = {
  ...KEY_DOC,
  readEarnLand: 'a landed strike earns its striker a Read: 0 off, 1 a FAST strike (jab, body jab, teep, ground strike), 2 any strike',
  readEarnFeint: 'a feint the opponent does not bite on earns the feinter a Read: 0 off, 1 on',
  readEarnStop: 'a FULL stop earns the defender a Read: 0 off, 1 by a specialist card, 2 by any reaction (Basic Cover too), 3 a specialist even when a Read made it sure; 1 and 2 never count a FULL a Read made sure',
  readEarnRound: 'Reads earned at the bell by the round\'s winner on the balanced card (must-score tiebreak); 0 off',
};
// fixed facts every earn source obeys (in the engine, not keys): one Read per source per activation, never above readsMax;
// the Read card is the basic study_him (content_v14.json, effect STUDY: +amount Reads).
export const NEW_KEY_DEFAULTS = { readEarnLand: 0, readEarnFeint: 0, readEarnStop: 0, readEarnRound: 0 };
if (process.argv[1] && process.argv[1].endsWith('write_rules14.mjs')) {
  const arm = process.argv[2], a = arm14(arm), rules = { ...NEW_KEY_DEFAULTS, ...a.rules };
  for (const k of Object.keys(rules)) if (!KEY_DOC14[k]) throw new Error('undocumented key ' + k);
  const out = {
    rules_version: '1.4', base: 'v13 (MMACORE4 final: rules_v13.json + content_v13.json) + READCARD1: Reads earned by play',
    arm, arm_notes: Object.fromEntries(arm.split('+').map((p) => [p, ARMS14[p].why])),
    content: { file: 'content_v14.json', decks: 'v14', from: 'content_v13.json', patches: a.patches },
    patch_notes: Object.fromEntries(a.patches.map((p) => [p, PATCHES[p].why])),
    fixed: 'every earn source gives at most one Read per activation and never above readsMax; the Read card is the basic study_him (effect STUDY)',
    keys: KEY_DOC14, rules,
  };
  writeFileSync(resolve(ENGINE, 'rules_v14.json'), JSON.stringify(out, null, 1) + '\n');
  writeFileSync(resolve(ENGINE, 'content_v14.json'), JSON.stringify(build14(a.patches), null, 1) + '\n');
  console.log('wrote rules_v14.json (' + Object.keys(rules).length + ' keys) and content_v14.json (' + a.patches.join('+') + ')');
}
