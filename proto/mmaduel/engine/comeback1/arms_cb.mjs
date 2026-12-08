// COMEBACK1 arms: each is the base ruleset (rules_v14.json or rules_v15.json) + the owner's ruling slots 3 + the arm's keys.
// The thresholds A and B were picked on the control's own logs (v15, slots 3, LOOKAHEAD v LOOKAHEAD pairs): A arms in about 1 bout
// of 3, B in about 1 of 6 (docs/COMEBACK1_RESULT.md, "Picking the thresholds").
export const TA = 9, TB = 11; // v15 control: 9+ points behind at a turn start in 30.1% of bouts, 11+ in 17.1%
export const ARMS = {
  CTL: {}, // today: no comeback rule
  CBKA: { comeback: 'kd', comebackBehind: TA, comebackUses: 1 }, // Fable / Ludo, well behind
  CBKB: { comeback: 'kd', comebackBehind: TB, comebackUses: 1 }, // the same, only when far behind
  CBKU: { comeback: 'unlock', comebackBehind: 0.5, comebackUses: 1 }, // Arena: a costly technique unlocks at a zone at half
};
export const RULINGS = { slots: 3 }; // proto/mmaduel/engine/rulings.json (owner S607)
export function armRules(name) {
  if (!(name in ARMS)) throw new Error('no COMEBACK1 arm ' + name);
  return { ...RULINGS, ...ARMS[name] };
}
