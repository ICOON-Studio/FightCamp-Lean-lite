// V15MIX1 fixed plans: v15g's always-Guard / always-Basic-Cover plans + v15s's "max the meter" plans + v14's grid.
import { parsePlan15 as parseG, GUARD_PLANS } from '../v15g/plans15.mjs';
import { parsePlan15 as parseS, METER_PLANS } from '../v15s/plans15.mjs';
export { GUARD_PLANS, METER_PLANS };
export const parsePlanV15 = (name) => (name.startsWith('METER/') ? parseS(name) : parseG(name));
