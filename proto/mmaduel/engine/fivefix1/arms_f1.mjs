// FIVEFIX1 item 4 (S608): a DECK answer per striker for the standing dead turns (TOURNEY1: a striker at the wrong range holds one
// strike ~70% of turns; a free Jab for ALL made the strikers 62%). Each arm is one fighter's kit card (rules.kit, like TEST 1.6's
// grappler jab), made from a card of his own deck (same answers fit it), never a new effect. Added to tourney1/arms_t1.mjs's tables.
import { ARMS, CARDS } from '../tourney1/arms_t1.mjs';
const from = (raw, id, over) => ({ ...JSON.parse(JSON.stringify(raw.cards.find((c) => c.id === id))), basic: true, src: 'FIVEFIX1 ' + over.id, ...over });
const BX = 'fighter_pressure_boxer', KB = 'fighter_kickboxer';
Object.assign(CARDS, {
  // the Boxer at LONG has only the Teep: a jab that reaches from LONG (the Jab, weaker, LONG and MID)
  long_jab: (raw) => from(raw, 'jab', { id: 'long_jab', name: 'Long Jab', dmg: 1, hit_bonus: 0, legal_ranges: ['LONG', 'MID'] }),
  // the Kickboxer at CLOSE: a short knee to the body from the Low Kick (CLOSE only, weaker)
  short_knee: (raw) => from(raw, 'low_kick', { id: 'short_knee', name: 'Short Knee', dmg: 2, zones: ['BODY'], attack_family: { BODY: 'BODY_KICK' }, applies_status: [], legal_ranges: ['CLOSE'], cost_stamina: 1, crit_bonus: 0 }),
  // the Kickboxer at LONG: a long teep is in his deck already; a long low kick (LONG only, weaker)
  long_kick: (raw) => from(raw, 'low_kick', { id: 'long_kick', name: 'Long Low Kick', dmg: 2, legal_ranges: ['LONG'], applies_status: [], crit_bonus: 0 }),
  // a weaker long jab (SK made the Boxer beat all three: 55.9 v the Kickboxer): -1 to hit
  long_jab_w: (raw) => from(raw, 'jab', { id: 'long_jab_w', name: 'Long Jab', dmg: 1, hit_bonus: -1, legal_ranges: ['LONG'] }),
});
Object.assign(ARMS, {
  T16: { all: ['basic_upkick'], kit: { fighter_chain_wrestler: ['basic_jab'], fighter_bjj_technician: ['basic_jab'] }, rules: { tellBand: 'kind', answersPerTurn: 2, answer2Read: 1 } }, // TEST 1.6 as played (control)
  BXL: { kit: { [BX]: ['long_jab'] } },
  KBC: { kit: { [KB]: ['short_knee'] } },
  KBL: { kit: { [KB]: ['long_kick'] } },
  SJ: { kit: { [BX]: ['long_jab'], [KB]: ['long_jab'] } },      // the long jab for both strikers
  SK: { kit: { [BX]: ['long_jab'], [KB]: ['short_knee'] } },    // each striker his own range answer
  BXW: { kit: { [BX]: ['long_jab_w'] } },                         // the Boxer's weaker long jab (LONG only, -1 to hit)
  SKW: { kit: { [BX]: ['long_jab_w'], [KB]: ['short_knee'] } },  // each striker his own answer, the Boxer's weaker
});
export { ARMS, CARDS };
