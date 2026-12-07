// Writes rules_v13.json (the final ruleset as data) and content_v13.json (the final decks), from an arm and content patches.
// node v13/write_rules13.mjs <ARM+ARM...> <PATCH+PATCH...>
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { RULES_V12 } from '../v12/content.mjs';
import { armRules } from './arms.mjs';
import { build, PATCHES } from './make_content13.mjs';
import { ENGINE } from './content13.mjs';

// every key the final ruleset carries, with what it does (MMAPORT1 reads these names; keep them stable)
export const KEY_DOC = {
  rounds: 'rounds a bout', acts: 'activations a fighter a round', ap: 'action points a plan', slots: 'slots on the strip', hand0: 'opening hand',
  handLimit: 'hand limit at the end of an activation', head: 'head health before hpScale', body: 'body health before hpScale', legs: 'leg health before hpScale',
  maxSta: 'stamina cap', sta0: 'opening stamina', momMax: 'momentum cap', fatMax: 'fatigue cap', breakSta: 'stamina back at the round break',
  breakFat: 'fatigue off at the break', breakMom: 'momentum lost at the break', reads0: 'Read tokens at the start', readsMax: 'Read tokens held at most',
  readsPerRound: 'Read tokens gained at each round break', recBase: 'stamina recovery an activation', recCardio5: 'extra recovery at Cardio 5',
  recCap: 'recovery cap', subMax: 'submission progress that finishes', subMinus: 'submission chance penalty', standAfter: 'top activations with no progress before the referee stands them up',
  tenEightMargin: 'judge point gap for a 10-8', kdDamage: 'head damage in one hit that knocks down', initiative: 'who acts first', resetStandingAtBreak: 'the break stands them up',
  edges: 'v1.0 edge rule (off)', coach: 'coach rule (off)', drawPerAct: 'cards drawn at the start of an activation', hpScale: 'health multiplier',
  readStakes: 'a Read + a fitting specialist answer: sure FULL and this much head damage back', stallBoth: 'bottom progress also resets the referee count',
  basics: 'the basic actions are on', cage: 'CAGE_PRESSURE is on', edgeFarm: 'a ground edge scores once a sequence', exactPositions: 'fighter-relative positions',
  narrow: 'a specialist answers only its first family', stakesSpecOnly: 'the Read payoff never applies to Basic Cover',
  tellHide: 'the ? strip shows attack or not, never the timing class', specCounter: 'a FULL by a fitting specialist card hits back this much to the head, Read or not',
  coverCap: 'Basic Cover PARTIAL at best', coverPerRound: 'Basic Cover uses a round (0 = no limit)', coverMinus: 'Basic Cover contest penalty',
  specBonus: 'a specialist bonus against its own family', misfitPunish: 'a misfitting specialist: the attack gets this much damage / control',
  tellBand: 'the tell names the target band', mustScore: 'a level round is broken by raw damage, then control, then momentum',
  boutTiebreak: 'a level bout goes to raw damage, then control',
};
if (process.argv[1] && process.argv[1].endsWith('write_rules13.mjs')) {
  const arm = process.argv[2], patches = (process.argv[3] || '').split('+').filter(Boolean);
  const rules = { ...RULES_V12, coverCap: false, coverPerRound: 0, coverMinus: 0, specBonus: 0, misfitPunish: 0, tellBand: false, tellHide: false, specCounter: 0, mustScore: false, boutTiebreak: false, ...armRules(arm) };
  for (const k of Object.keys(rules)) if (!KEY_DOC[k]) throw new Error('undocumented key ' + k);
  const out = {
    rules_version: '1.3', base: 'v12 (MMACORE3) + ALL3_SPEC + MMACORE4 levers', arm, content: { file: 'content_v13.json', decks: 'v13', patches },
    patch_notes: Object.fromEntries(patches.map((p) => [p, PATCHES[p].why])), keys: KEY_DOC, rules,
  };
  writeFileSync(resolve(ENGINE, 'rules_v13.json'), JSON.stringify(out, null, 1) + '\n');
  writeFileSync(resolve(ENGINE, 'content_v13.json'), JSON.stringify(build(patches), null, 1) + '\n');
  console.log('wrote rules_v13.json (' + Object.keys(rules).length + ' keys) and content_v13.json (' + patches.join('+') + ')');
}
