// Writes rules_v15s.json (the SIGNATURE1 candidate ruleset as data) and content_v15s.json (the v14 cards + each fighter's meter
// and traits) from an arm: node v15s/write_rules15.mjs <ARM+ARM...>   (every key is described once in "keys")
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { loadRulesV14 } from '../v14/content14.mjs';
import { arm15, ARMS15, SIG_DEFAULTS } from './arms15.mjs';
import { build15 } from './make_content15.mjs';

// the SIGNATURE1 keys (the page and MMAPORT read these names; keep them stable). Every switch is 0 = off in v14.
export const KEY_DOC15 = {
  sigCombo: 'Pressure Boxer COMBO CHAIN on (1) / off (0)',
  comboMax: 'the most links the chain holds',
  comboDmg: 'extra damage each link gives a punch that lands',
  comboCarry: '1: the chain carries into his next turn (a miss, a FULL stop or the bell breaks it); 0: it ends with his turn',
  comboRhythm: '1: a full chain at the end of his turn gives +1 point next turn (Rhythm; tested, see the result)',
  sigChop: 'Range Kickboxer CHOP on (1) / off (0)',
  chopMax: 'the most Chop the opponent can carry',
  chopAt: 'the Chop at which the tax starts',
  chopCost: 'extra breath for each of his steps (MOVE cards) and slips (EVADE answers) from chopAt',
  chopStack: '0: a limping fighter retreating pays max(LIMPING, Chop), never both; 1: both stack',
  chopKick: 'breath the kickboxer saves on his own leg kicks from chopAt (Arena; 0 off)',
  chopBreak: 'Chop taken off at each round break (0: it stays)',
  chopFrom: '0: only a landed leg kick builds Chop; 1: any landed kick',
  chopHis: 'extra breath for each of HIS kicks from chopAt (his chopped leg)',
  chopRec: 'breath he loses at the start of each of his turns from chopAt (heavy legs)',
  sigControl: 'Chain Wrestler CONTROL on (1) / off (0)',
  ctlMax: 'the most Control the wrestler holds',
  ctlStep: 'Control levels per extra breath on the opponent\'s escapes / stand-ups (and pivots / retreats off the cage)',
  ctlCostMax: 'the most extra breath an escape can cost',
  ctlDrain: 'breath the opponent loses at the start of his turn while under (on his back, or his back on the cage) from ctlDrainAt (Ride)',
  ctlDrainAt: 'the Control at which the drain starts',
  ctlClear: 'Control a successful escape / stand-up takes off',
  ctlBreak: 'Control taken off at each round break',
  ctlGuard: 'N (0 off): inside his own open / closed guard the opponent counts as under (taxed, drained) only from Control N',
  ctlStall: 'from ctlStallAt the referee waits this many more stalled turns before he stands them up (the wrestler rides longer)',
  ctlStallAt: 'the Control at which the referee waits longer',
  sigThreat: 'BJJ Technician SUBMISSION THREAT on (1) / off (0)',
  thrMax: 'the threat at which his next submission pays (and the most it holds)',
  thrDouble: 'the submission progress multiplier at full threat',
  thrNoCover: '1: Basic Cover cannot answer the full-threat submission',
  thrPull: '1: a guard pull and a submission that does not finish also build the threat (besides a pass, a sweep, the back take, a failed submission)',
  sigW: 'the bots\' value of a held meter (sim evaluation weight; 0 = they ignore it)',
};
export const NOT_KEYS = { sigStyle: 'read from content_v15s.json: fighter id -> the meter he builds', sigMask: 'test only (the mirror seats)' };
if (process.argv[1] && process.argv[1].endsWith('write_rules15.mjs')) {
  const arm = process.argv[2], a = arm15(arm), j14 = loadRulesV14();
  for (const k of Object.keys(SIG_DEFAULTS)) if (!KEY_DOC15[k]) throw new Error('undocumented key ' + k);
  const out = {
    rules_version: '1.5s', base: 'v14 (READCARD1 final: rules_v14.json + content_v14.json) + SIGNATURE1: one signature meter per style',
    arm, arm_notes: Object.fromEntries(arm.split('+').map((p) => [p, ARMS15[p].why])),
    content: { file: 'content_v15s.json', decks: 'v15s', from: 'content_v14.json', adds: 'fighters[id].signature + fighters[id].traits' },
    fixed: 'every meter is capped; every change is logged METER {p, kind, v}; every effect it has is logged METER_PAY {p, kind, what, n}',
    keys: { ...j14.keys, ...KEY_DOC15 }, rules: a.rules,
  };
  writeFileSync(resolve(ENGINE, 'rules_v15s.json'), JSON.stringify(out, null, 1) + '\n');
  writeFileSync(resolve(ENGINE, 'content_v15s.json'), JSON.stringify(build15(), null, 1) + '\n');
  console.log('wrote rules_v15s.json (' + Object.keys(a.rules).length + ' keys, arm ' + arm + ') and content_v15s.json');
}
