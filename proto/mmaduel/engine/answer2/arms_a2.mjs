// ANSWER2 arms: each is the base ruleset (rules_v14.json or rules_v15.json) + the owner's ruling slots 3 + the arm's keys.
export const ARMS = {
  CTL: {}, // today: one answer a turn
  A2: { answersPerTurn: 2 }, // two answers, the second free
  A2B1: { answersPerTurn: 2, answer2Cost: 1 }, // the second costs 1 breath
  A2BC: { answersPerTurn: 2, answer2Basic: 1 }, // the second may only be Basic Cover
  A2R: { answersPerTurn: 2, answer2Read: 1 }, // the second only after a Read on this turn
};
export const RULINGS = { slots: 3 }; // proto/mmaduel/engine/rulings.json (owner S607)
export function armRules(name) {
  if (!(name in ARMS)) throw new Error('no ANSWER2 arm ' + name);
  return { ...RULINGS, ...ARMS[name] };
}
