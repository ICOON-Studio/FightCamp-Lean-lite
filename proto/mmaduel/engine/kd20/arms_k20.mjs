// KD20 arms (S609, owner "Yes, make TEST 2.0"): LIVE 1.9 (rules_v19.json + content_v19.json + rulings.json, as the page plays it)
// + COMEBACK2's knockdown keys. Fighter stats, card damage, health and judge weights are never touched.
//   CTL   LIVE 1.9 as it is (the control)
//   BRM   + B+R+M = engine/kd_test.json (TEST 1.6kd's keys): the count costs (2 less breath, 2 places next turn), rattled (+1 a head hit
//         to the bell, -1 Read), momentum swings (the scorer +2 Momentum +1 Read, the downed man's Momentum gone)
//   BR    the lighter COMEBACK2 variant: B+R only
//   T     + KD3 (3 in a round / 4 in a bout = TKO) - only as a cap, joined by + (e.g. BRM+T)
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
export const KDT = JSON.parse(readFileSync(join(here, '..', 'kd_test.json'), 'utf8')).rules;
export const PARTS = {
  CTL: {},
  B: { kdBreath: 2, kdPlaces: 2 },
  R: { kdRattle: 1, kdReadLoss: 1 },
  M: { kdMomGain: 2, kdReadGain: 1, kdMomWipe: 1 },
  T: { kdTkoRound: 3, kdTkoBout: 4 },
  // S610 arms (the owner's asks):
  SND: { standNoDmg: 5 },                 // the owner's rule (S610): the referee stands them up after 5 turns in a row (either man's) with no damage
  SNP3: { standNoDmg: 3, standProg: 1 },  // Claude's first refinement (3 turns, progress counts) - replaced by his 5-turn rule
  NOS: { standAfter: 999 },               // the owner's other option (S610): no referee stand-up at all
  SNDDMG: { standNoDmg: 3 },              // his first wording (damage only): BJJ 33%, subs 12 -> 4.6%, gates 8/10 (rows k20_SNDDMG)
  FLR: { recFloor: 1 },                   // at least 1 breath back every turn (winded + the cage took it to 0 two turns running)
  BRE1: {},                               // BREATHE +1 (BRE +2: E+S 4.2% but 7/10 gates - grapplers stop gassing)
  FLS: { recFloor: 1, recFloorStanding: 1 },   // the floor only while standing (grapplers on the ground recover as today)
  BRE: {},                                // BREATHE as a basic for everyone (1 point, +2 breath, once a turn) - content, added by load_k20
};
PARTS.BRM = { ...PARTS.B, ...PARTS.R, ...PARTS.M };
PARTS.BR = { ...PARTS.B, ...PARTS.R };
export function armKeys(name) {
  const out = {};
  for (const p of name.split('+')) { if (!PARTS[p]) throw new Error('no KD20 arm ' + p); Object.assign(out, PARTS[p]); }
  return out;
}
