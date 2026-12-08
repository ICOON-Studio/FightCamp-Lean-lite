// ANSWER3 arms (S608): the base ruleset (rules_v14.json / rules_v15.json) + the owner's ruling slots 3 + the arm's keys.
// A2R = ANSWER2's "a Read earns a second answer"; BX1 / BX2 / BX3 = A2R + the Boxer fix (answer2/a2.mjs).
export const A2R = { answersPerTurn: 2, answer2Read: 1 };
export const ARMS = {
  CTL: {}, // today: one answer a turn
  A2R: { ...A2R }, // the second answer only after a Read this turn (ANSWER2)
  BX1: { ...A2R, answer2Chain: 1 }, // + the second answer cannot touch a chained punch
  BX2: { ...A2R, answer2Feed: 1 }, // + a Read spent against the Boxer adds a link to his chain
  BX3: { ...A2R, answer2Chain: 1, answer2Feed: 1 }, // both
  BX5: { ...A2R, answer2Keep: 1 }, // + a second answer stops his punch but not his chain
  BX4: { ...A2R, answer2Chain: 2 }, // + no second answer at all while his chain holds a link (the public meter; hides nothing)
};
export const RULINGS = { slots: 3 }; // proto/mmaduel/engine/rulings.json before ANSWER3 (owner S607)
export function armRules(name) {
  if (!(name in ARMS)) throw new Error('no ANSWER3 arm ' + name);
  return { ...RULINGS, ...ARMS[name] };
}
