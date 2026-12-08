// TOURNEY1 arms (S608): each is the base ruleset (rules_v15.json, the TEST 1.5 the page plays) + the owner's ruling slots 3 + the
// arm's rule keys + the arm's content patch (cards added as basics, for every fighter or as one fighter's kit). Off = today.
// The proposals come from Part A (docs/tourney1/) and REVIEW608; each names the problem it answers (docs/TOURNEY1_RESULT.md).
const STRIKERS = ['fighter_pressure_boxer', 'fighter_kickboxer'], GRAPPLERS = ['fighter_chain_wrestler', 'fighter_bjj_technician'];
// a card made from a deck card (same answers fit it), never a new effect
const from = (raw, id, over) => ({ ...JSON.parse(JSON.stringify(raw.cards.find((c) => c.id === id))), basic: true, src: 'TOURNEY1 ' + over.id, ...over });
export const CARDS = {
  // D1 (Part A: standing dead turns - a hand with no card for the range): a Jab every fighter always holds, weaker than the deck Jab
  basic_jab: (raw) => from(raw, 'jab', { id: 'basic_jab', name: 'Basic Jab', dmg: 1, hit_bonus: 0, cost_ap: 1, cost_stamina: 1 }),
  // D2 (critics: "a shot for a grappler on his feet"): the grapplers' own always-there takedown, weaker than Single Leg
  basic_shot: (raw) => from(raw, 'single_leg', { id: 'basic_shot', name: 'Basic Shot', control: 1, cost_ap: 2, cost_stamina: 3 }),
  // D3 (critics: "a striker held in a guard has nothing to do"): the strikers' stand-up from on top (Stand Away, the Wrestler's card)
  basic_stand_away: (raw) => from(raw, 'stand_away', { id: 'basic_stand_away', name: 'Stand Up From Top', cost_ap: 1, cost_stamina: 1 }),
  // D2b (Part A + engine: in a guard every fighter's only attack on top is the Basic Ground Strike; on the bottom of an open guard a
  // striker has none): a basic pass for the man on top, weaker than Guard Pass, and a strike from the bottom (elbows / up-kick)
  basic_pass: (raw) => from(raw, 'guard_pass', { id: 'basic_pass', name: 'Basic Pass', control: 1, cost_ap: 2, cost_stamina: 2 }),
  basic_upkick: (raw) => from(raw, 'ground_strike_basic', { id: 'basic_upkick', name: 'Strike From Guard', dmg: 1, control_side: 'BOTTOM',
    source_positions: ['OPEN_GUARD_BOTTOM', 'CLOSED_GUARD_BOTTOM', 'HALF_GUARD_BOTTOM'] }),
};
// arm = { rules, all: [card ids every fighter gets as a basic], kit: { fighter: [card ids] } }
const KIT_SHOT = Object.fromEntries(GRAPPLERS.map((f) => [f, ['basic_shot']]));
const KIT_STAND = Object.fromEntries(STRIKERS.map((f) => [f, ['basic_stand_away']]));
const KIT_BOTH = { ...KIT_SHOT, ...KIT_STAND };
// JAB for everyone made the strikers 62% (a jab adds to their own jabs): the grapplers alone get the jab, with the shot
const KIT_G = Object.fromEntries(GRAPPLERS.map((f) => [f, ['basic_jab', 'basic_shot']]));
export const ARMS = {
  CTL: {},
  JAB: { all: ['basic_jab'] },
  SHOT: { kit: KIT_SHOT },
  STAND: { kit: KIT_STAND },
  GROUND: { all: ['basic_pass', 'basic_upkick'] },          // D2b: a pass on top, a strike from the bottom
  NODEAD: { all: ['basic_jab', 'basic_pass', 'basic_upkick'], kit: KIT_BOTH }, // D1 + D2 + D3: the critics' "no dead turns"
  BAND: { rules: { tellBand: true } },                       // F1 a hint on each ?: the target band (head / body / legs / grapple) is public
  BANDK: { rules: { tellBand: 'kind' } },                    // F1b a lighter hint: the ? says STRIKE or GRAPPLE only (BAND halved the Read premium)
  UPKICK: { all: ['basic_upkick'] },                         // D2c the strike from the bottom alone (GROUND's pass made the Wrestler 59%)
  KITG: { kit: KIT_G },                                      // D1b the grapplers' feet kit: a jab and a shot
  NODEAD2: { all: ['basic_upkick'], kit: { ...KIT_G, ...KIT_STAND } }, // D1b + D2c + D3: the "no dead turns" set after the screen
  KITJ: { kit: Object.fromEntries(GRAPPLERS.map((f) => [f, ['basic_jab']])) }, // D1c the grapplers' jab alone (SHOT made the Wrestler 58%)
  FREEREAD: { rules: { readsPerRound: 1 } },                 // F2 a free Read a round (at each break)
  RESET: { rules: { resetStandingAtBreak: true } },          // F3 every round starts on the feet
  // TOURNEY1B: the owner's ANSWER3 rulings (rulings.json after S608: a Read earns a second answer + the Boxer fix BX2), as the page plays
  RUL: { rules: { answersPerTurn: 2, answer2Read: 1, answer2Feed: 1 } },
  RULNF: { rules: { answersPerTurn: 2, answer2Read: 1 } },   // the second answer without the Boxer fix BX2 (diagnosis)
};
export const RULINGS = { slots: 3 }; // proto/mmaduel/engine/rulings.json (owner S607)
// a combined arm: NAME+NAME (e.g. NODEAD+BAND)
export function armOf(name) {
  const parts = name.split('+'), out = { rules: { ...RULINGS }, all: [], kit: {} };
  for (const p of parts) {
    const a = ARMS[p];
    if (!a) throw new Error('no TOURNEY1 arm ' + p);
    Object.assign(out.rules, a.rules || {});
    for (const id of a.all || []) if (!out.all.includes(id)) out.all.push(id);
    for (const [f, ids] of Object.entries(a.kit || {})) out.kit[f] = [...new Set([...(out.kit[f] || []), ...ids])];
  }
  if (Object.keys(out.kit).length) out.rules.kit = out.kit;
  return out;
}
// the raw content with the arm's cards in (the "all" cards flagged basic; kit cards are added but not basic for everyone)
export function patchRaw(raw0, arm) {
  const raw = JSON.parse(JSON.stringify(raw0));
  const ids = new Set([...arm.all, ...Object.values(arm.kit).flat()]);
  for (const id of ids) {
    const c = CARDS[id](raw);
    if (!arm.all.includes(id)) c.kit = true; // a kit card: a basic (once a turn, public) of one fighter only, given by rules.kit at the match start
    raw.cards.push(c);
  }
  return raw;
}
export { STRIKERS, GRAPPLERS };
