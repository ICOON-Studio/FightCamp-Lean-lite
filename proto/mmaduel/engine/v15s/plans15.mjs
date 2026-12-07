// SIGNATURE1 fixed plans: METER/<reaction>/rec<n>[/READ] = "max the meter, ignore the rest": the offence scores only the
// cards that build this fighter's meter (or spend it), plus Recover Breath when low; reactions and Reads as v12's grid.
import { cardOf } from '../v12/odds.mjs';
import { enumeratePlans, stripPlan } from '../v12/sim.mjs';
import { makePlan } from '../v12/plans.mjs';
import { parsePlan14 } from '../v14/plans14.mjs';
import { kindOf } from './sig.mjs';

const SCORE = {
  COMBO: (c) => (c.kind === 'STRIKE' && c.family === 'PUNCH' ? 10 - c.sta : c.kind === 'MOVE' && c.dir === 'CLOSER' ? 1 : 0),
  CHOP: (c, z) => (c.kind === 'STRIKE' && z === 'LEGS' ? 10 : c.kind === 'MOVE' && c.dir === 'CLOSER' ? 1 : 0),
  CONTROL: (c) => ({ TAKEDOWN: 10, GROUND: 6, FOLLOW: 6, CAGE: 8, CLINCH: 4 }[c.kind] || (c.family === 'GROUND_STRIKE' ? 2 : 0)),
  THREAT: (c) => ({ GROUND: 10, FOLLOW: 6, PULL_GUARD: 8, TAKEDOWN: 6, SUB: 5 }[c.kind] || 0),
};
function meterCommit(st, pi, rec) {
  const k = kindOf(st, pi) || st.rules.sigStyle?.[st.f[pi].id];
  const sc = SCORE[k] || (() => 0), low = rec && st.f[pi].sta < rec;
  let best = [], bv = 0, bs = 0;
  for (const p of enumeratePlans(st, pi)) {
    let v = 0, sta = 0;
    for (const x of p) {
      const c = cardOf(st, x.iid);
      v += sc(c, x.zone); sta += c.sta;
      if (c.kind === 'RECOVERY') v += low ? 20 : 0;
    }
    if (v > bv || (v === bv && v > 0 && sta < bs)) { bv = v; best = p; bs = sta; }
  }
  return stripPlan(best);
}
export function makeMeterPlan(rx = 'FIRST', rec = 4, mode = 'IGN') {
  const p = makePlan('PASSIVE', rx, rec, mode);
  return { ...p, name: 'METER/' + rx + '/rec' + rec + (mode === 'READ' ? '/READ' : ''), commit: (st, pi) => meterCommit(st, pi, rec) };
}
export const METER_PLANS = ['METER/FIRST/rec4/READ', 'METER/FIRST/rec4', 'METER/BLOCK/rec4', 'METER/NEVER/rec4', 'METER/BIG/rec4/READ'];
export function parsePlan15(name) {
  if (name.startsWith('METER/')) { const [, rx, rec, m] = name.split('/'); return makeMeterPlan(rx, +rec.replace('rec', ''), m || 'IGN'); }
  return parsePlan14(name);
}
