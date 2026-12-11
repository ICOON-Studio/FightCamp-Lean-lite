// GUARDCOST1 arms. G0 is the unchanged ruleset; G1 uses the existing rxBreathGuard key; G2 is charged only after a real pool soak.
export const ARMS = ['G0', 'G1', 'G2'];
export const RULESETS = ['LIVE19', 'TEST21'];
export const G2_FEE_KEY = 'gc1BreathGuardOnSoak';

export function applyGuardCostArm(content, arm) {
  if (!ARMS.includes(arm)) throw new Error('GUARDCOST1: unknown arm ' + arm);
  if (arm === 'G0') return content;
  const rules = { ...content.rules };
  if (arm === 'G1') {
    // GUARDPOOL1's afterReact/filterOpts/botCost hook charges this when a Guard is selected/set.
    rules.rxBreathGuard = 1;
    delete rules[G2_FEE_KEY];
  } else {
    // G2 has a different trigger. Do not let the existing key charge at set time.
    rules.rxBreathGuard = 0;
    rules[G2_FEE_KEY] = 1;
  }
  return { ...content, rules };
}
