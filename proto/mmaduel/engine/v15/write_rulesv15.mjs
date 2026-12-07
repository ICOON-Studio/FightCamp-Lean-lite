// Writes rules_v15.json (V15MIX1: v14 + the Guard + the four style meters, every key described once) and content_v15.json
// (content_v14.json + the Guard card + fighter patches + signatures and traits): node v15/write_rulesv15.mjs <ARM+ARM...>
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { readJson } from '../v14/content14.mjs';
import { KEY_DOC15 as DOC_G } from '../v15g/write_rules15.mjs';
import { KEY_DOC15 as DOC_S, NOT_KEYS } from '../v15s/write_rules15.mjs';
import { PATCHES15 } from '../v15g/content15.mjs';
import { arm15, ARMS15 } from './arms15.mjs';
import { buildV15 } from './content15.mjs';

export const KEY_DOC_V15 = { ...readJson('rules_v14.json').keys, ...DOC_G, ...DOC_S };
export function rulesV15Json(arm) {
  const a = arm15(arm);
  for (const k of Object.keys(a.rules)) if (!KEY_DOC_V15[k]) throw new Error('undocumented key ' + k);
  const content = buildV15(a.rules, a.patches);
  const out = {
    rules_version: '1.5', base: 'v14 (READCARD1 final) + GUARDPOOL1 (rules_v15g.json: Guard as a pool) + SIGNATURE1 (rules_v15s.json: one signature meter per style)',
    arm, arm_notes: Object.fromEntries(arm.split('+').map((p) => [p, ARMS15[p].why])),
    from: { guard: readJson('rules_v15g.json').arm, meters: readJson('rules_v15s.json').arm },
    content: { file: 'content_v15.json', decks: 'v15', from: 'content_v14.json', guard_cards: content.cards.filter((c) => c.reaction && c.reaction.kind === 'GUARD').map((c) => c.id), patches: a.patches,
      adds: 'fighters[id].signature + fighters[id].traits' },
    patch_notes: Object.fromEntries(a.patches.map((p) => [p, PATCHES15[p].why])),
    not_keys: NOT_KEYS,
    fixed: 'a Guard is set by an answer (it uses the reaction token, no contest); it soaks landed strike damage after any block, before a knockdown is checked; every pool is lost when the attacker\'s turn ends. Every meter is capped. A Read + a fitting specialist stays a sure stop + hit back.',
    log: 'GUARD_SET {p, n, zone, by}; GUARD_SOAK {p, d, left, zone, pool}; METER {p, kind, v} on every meter change; METER_PAY {p, kind, what, n} on every effect a meter has',
    keys: Object.fromEntries(Object.keys(a.rules).map((k) => [k, KEY_DOC_V15[k]])), rules: a.rules,
  };
  return { out, content };
}
if (process.argv[1] && process.argv[1].endsWith('write_rulesv15.mjs')) {
  const arm = process.argv[2] || 'MIX', { out, content } = rulesV15Json(arm);
  writeFileSync(resolve(ENGINE, 'rules_v15.json'), JSON.stringify(out, null, 1) + '\n');
  writeFileSync(resolve(ENGINE, 'content_v15.json'), JSON.stringify(content, null, 1) + '\n');
  console.log('wrote rules_v15.json (' + Object.keys(out.rules).length + ' keys, arm ' + arm + ') and content_v15.json');
}
