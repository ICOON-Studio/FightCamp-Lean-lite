// READCARD1 fixed plans beyond v12's grid. FARM: never attacks - plays the Read card (Study Him) and Recover Breath when
// low, Reads the first attack shown and answers it with the card that fits (the "farm Reads, never fight" plan).
// STUDYHIT: Study Him first, then the best strikes (the SETUP offence already does this with any set-up card).
import { cardOf, reactionFits } from '../v12/odds.mjs';
import { enumeratePlans, stripPlan } from '../v12/sim.mjs';
import { makePlan, parsePlan } from '../v12/plans.mjs';

function farmCommit(st, pi) {
  let best = [], bv = 0;
  for (const p of enumeratePlans(st, pi)) {
    let v = 0;
    for (const x of p) {
      const c = cardOf(st, x.iid);
      if (c.tell === 'ATTACK') { v = -1e9; break; }
      if (c.effect_id === 'STUDY') v += 10;
      else if (c.kind === 'RECOVERY') v += st.f[pi].sta < 6 ? 5 : 0;
      else if (c.kind === 'ESCAPE' || c.kind === 'STANDUP') v += 3;
      else v -= 0.1;
    }
    if (v > bv) { bv = v; best = p; }
  }
  return stripPlan(best);
}
export function makeFarm(rx = 'FIRST') {
  const p = makePlan('PASSIVE', rx, 4, 'READ');
  return { ...p, name: 'FARM/' + rx + '/READ', commit: farmCommit };
}
export const EXTRA_PLANS = ['FARM/FIRST/READ', 'FARM/BLOCK/READ'];
export function parsePlan14(name) {
  if (name.startsWith('FARM/')) return makeFarm(name.split('/')[1]);
  return parsePlan(name);
}
