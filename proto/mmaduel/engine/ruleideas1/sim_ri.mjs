// RULEIDEAS1 A: the LOOKAHEAD bot's one-sample simulation (v12/sim.mjs simulate, CLINCH1's sim_cl.mjs pattern) + the value of the kept
// counters he holds after the turn (RI.keptValue): without it a one-turn look sees only the card's cost, never the later payoff, and the
// bots play the four counter cards about 0.3 times a bout. sim.mjs itself is untouched.
import { determinize, fastCommit, evaluate } from '../v12/sim.mjs';
import { resolveSlot } from '../v12/resolve.mjs';
import { endActivation } from '../v12/turn.mjs';
import { keptValue } from './ri.mjs';
export function simulateRI(st, me, plan, rng, defender, readW) {
  const s = determinize(st, me, rng);
  s.log = null;
  if (readW != null) s.readW = readW;
  fastCommit(s, me, plan);
  const ctl = []; ctl[1 - me] = defender; ctl[me] = { read: () => null, react: () => null };
  for (let k = 0; k < s.plan.cards.length && !s.over; k++) resolveSlot(s, ctl, k);
  if (!s.over) endActivation(s, null);
  s.plan = null;
  const v = evaluate(s, me);
  return s.over ? v : v + keptValue(s, me) - keptValue(s, 1 - me);
}
