// CLINCH1: the LOOKAHEAD bot's one-sample simulation with the clinch values (v12/sim.mjs simulate + CL.value); blind = the
// control arm LOOKAHEAD_CLBLIND (core3_skill-style information arm): it does not SEE the grip or the cuts - its simulations run as if
// nobody held a grip (OPEN TIE in the clinch) and nobody were cut, and it values neither. sim.mjs itself is untouched.
import { determinize, fastCommit, evaluate } from '../v12/sim.mjs';
import { resolveSlot } from '../v12/resolve.mjs';
import { endActivation } from '../v12/turn.mjs';
import { value } from './cl.mjs';
export function simulateCL(st, me, plan, rng, defender, readW, blind) {
  const s = determinize(st, me, rng);
  s.log = null;
  if (readW != null) s.readW = readW;
  s.clBlind = blind ? 1 : 0;
  if (blind && s.cl) { s.cl.grip = s.clinch ? { who: -1, kind: 'TIE', age: 0 } : null; s.cl.cut = [0, 0]; s.cl.setup = [0, 0]; }
  const o = 1 - me; // CLINCH1B 2b (trapHidden): his face-down setup is dealt in the sample - an armed Elbow or a Frame Fake, even odds
  if (s.cl && s.cl.face && s.cl.face[o]) { const t = rng.int(2); s.cl.trap[o] = t; s.cl.fake[o] = 1 - t; }
  fastCommit(s, me, plan);
  const ctl = []; ctl[1 - me] = defender; ctl[me] = { read: () => null, react: () => null };
  for (let k = 0; k < s.plan.cards.length && !s.over; k++) resolveSlot(s, ctl, k);
  if (!s.over) endActivation(s, null);
  s.plan = null;
  const v = evaluate(s, me);
  return s.over || blind ? v : v + value(s, me);
}
