// GUARDCOST1's G2 activation loop. It mirrors v12/turn.mjs playActivation, inserting only the G2 fee check after each resolved slot.
// G0 and G1 use the canonical runMatch directly, so the off path cannot perturb a log.
import { createMatch, logEv } from '../v12/state.mjs';
import { startActivation, availability, commitPlan, endActivation, advance, recording, scripted, defaultDiscard } from '../v12/turn.mjs';
import { resolveSlot } from '../v12/resolve.mjs';
import { cardOf } from '../v12/odds.mjs';
import { runMatch } from '../v12/turn.mjs';
import { G2_FEE_KEY, newSoakFeeState, applySoakFee } from './cost_gc1.mjs';

function playActivationGc2(st, ctl) {
  startActivation(st);
  const a = st.active;
  const av = st.log ? availability(st, a) : null;
  const plan = ctl[a].commit(st, a) || [];
  if (av) {
    const atk = plan.some((x) => { const c = cardOf(st, x.iid); return c.tell === 'ATTACK' && c.kind !== 'FEINT'; });
    const cls = !av.card && !av.basic ? 'forced_idle' : !plan.length ? 'voluntary_pass' : atk ? 'attack' : !av.attack ? 'no_attack' : 'chose_no_attack';
    logEv(st, 'AVAIL', { p: a, cls, card: av.card, basic: av.basic, attack: av.attack, basicOnly: plan.length > 0 && plan.every((x) => st.f[a].basics.includes(x.iid)) });
  }
  const err = commitPlan(st, a, plan);
  if (err) throw new Error('illegal plan by ' + a + ' (' + st.f[a].id + '): ' + err + ' ' + JSON.stringify(plan.map((x) => st.inst[x.iid])));
  const feeState = newSoakFeeState();
  const fee = st.rules[G2_FEE_KEY];
  for (let k = 0; k < st.plan.cards.length && !st.over; k++) {
    const from = st.log.length;
    resolveSlot(st, ctl, k);
    applySoakFee(st, feeState, st.log.slice(from), fee);
  }
  if (!st.over) endActivation(st, ctl);
  st.plan = null;
}

export function runMatchGc1(content, fA, fB, ctlA, ctlB, seed, opts = {}) {
  const fee = content.rules && content.rules[G2_FEE_KEY];
  if (!(fee > 0)) return runMatch(content, fA, fB, ctlA, ctlB, seed, opts);

  // Keep an internal event log for the conditional trigger. The canonical noLog option only suppresses returned events; it does not
  // affect resolution, so drop the log after the fight when requested.
  const st = createMatch(content, fA, fB, seed, opts.rules || {});
  const hideLog = !!opts.noLog;
  const cmds = [];
  const ctl = opts.replay ? scripted(opts.replay) : opts.record ? [recording(ctlA, cmds, 0), recording(ctlB, cmds, 1)] : [ctlA, ctlB];
  while (!st.over) { playActivationGc2(st, ctl); if (!st.over) advance(st); }
  if (hideLog) st.log = null;
  return { st, cmds };
}
