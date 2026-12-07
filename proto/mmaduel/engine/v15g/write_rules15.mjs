// Writes rules_v15g.json (the GUARDPOOL1 candidate ruleset as data: v14's keys + the Guard keys, every key described once) and
// content_v15g.json (content_v14.json + the Guard answer cards the rules use). node v15g/write_rules15.mjs <ARM+ARM...> [--extra JSON]
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { KEY_DOC14 } from '../v14/write_rules14.mjs';
import { ENGINE } from '../v13/content13.mjs';
import { loadRulesV14 } from '../v14/content14.mjs';
import { arm15, ARMS15 } from './arms15.mjs';
import { build15, PATCHES15 } from './content15.mjs';
import { KEYS15 } from './guard.mjs';

// the GUARDPOOL1 keys (MMAPORT and the web page read these names; keep them stable). Off = 0 in v12 / v13 / v14.
export const KEY_DOC15 = {
  ...KEY_DOC14,
  guardPool: 'the Guard answer (basic card guard, the reaction token): this many points on the whole body; each point stops one point of damage, hit by hit, through the attacker\'s whole turn; what is left is lost at turn end; 0 off (no Guard card)',
  guardZonePool: 'the zone Guard answers (guard_head / guard_body / guard_legs): this many points on one zone only, same rules as guardPool; 0 off',
  coverGuard: 'Basic Cover is no longer a contested block: it puts a Guard of this many points on the whole body (no contest, no FULL / PARTIAL); 0 off (Basic Cover as in v14)',
  guardPassive: 'a passive Guard of this many points every enemy turn that soaks only the hits the defender did not answer; lost at turn end; 0 off',
  rxBreathSpec: 'breath a specialist answer card costs the defender (it is not offered when he cannot pay); 0 off',
  rxBreathGuard: 'breath a Guard answer costs (guard, guard_<zone>, or Basic Cover under coverGuard); 0 off',
  rxBreathCover: 'breath Basic Cover costs when it is not a Guard; 0 off',
  guardPerHit: 'the Guard (guard / guard_<zone> / Basic Cover under coverGuard) soaks at most this many points of any one hit: many small hits drain it, one big shot only dents it; 0 no cap',
  guardCtrl: 'a control attack (takedown, clinch entry, ground advance, submission, any ATTACK that is not a strike) into a whole-body Guard with points left loses this much control score and uses one point; 0 off (the Guard stops damage only)',
};
export const KEY_DEFAULTS15 = Object.fromEntries(KEYS15.map((k) => [k, 0]));
if (process.argv[1] && process.argv[1].endsWith('write_rules15.mjs')) {
  const arm = process.argv[2], i = process.argv.indexOf('--extra'), extra = i > 0 ? JSON.parse(process.argv[i + 1]) : {};
  const a = arm15(arm, extra), j14 = loadRulesV14(), rules = { ...KEY_DEFAULTS15, ...a.rules };
  for (const k of Object.keys(rules)) if (!KEY_DOC15[k]) throw new Error('undocumented key ' + k);
  const content = build15(rules, a.patches), guards = content.cards.filter((c) => c.reaction && c.reaction.kind === 'GUARD').map((c) => c.id);
  const out = {
    rules_version: '1.5g', base: 'v14 (READCARD1 final: rules_v14.json + content_v14.json) + GUARDPOOL1: Guard as a pool',
    arm, extra, arm_notes: Object.fromEntries(arm.split('+').map((p) => [p, ARMS15[p].why])), v14_arm: j14.arm,
    content: { file: 'content_v15g.json', decks: 'v15g', from: 'content_v14.json', guard_cards: guards, patches: a.patches },
    patch_notes: Object.fromEntries(a.patches.map((p) => [p, PATCHES15[p].why])),
    fixed: 'a Guard is set by an answer (it uses the reaction token, no contest); it soaks landed strike damage only (never a takedown or a submission), after any block, before a knockdown is checked; every pool is lost when the attacker\'s turn ends; a Read + a fitting specialist stays a sure stop + hit back',
    log: 'GUARD_SET {p, n, zone, by} when a pool is set (by = the answer card or passive); GUARD_SOAK {p, d, left, zone, pool} for each hit it soaks; RX_BREATH {p, card, sta} when an answer costs breath',
    keys: KEY_DOC15, rules,
  };
  writeFileSync(resolve(ENGINE, 'rules_v15g.json'), JSON.stringify(out, null, 1) + '\n');
  writeFileSync(resolve(ENGINE, 'content_v15g.json'), JSON.stringify(content, null, 1) + '\n');
  console.log('wrote rules_v15g.json (' + Object.keys(rules).length + ' keys, arm ' + arm + ') and content_v15g.json (+' + (guards.join(',') || 'no Guard card') + ')');
}
