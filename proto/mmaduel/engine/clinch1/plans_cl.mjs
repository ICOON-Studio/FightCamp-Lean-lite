// CLINCH1 fixed plans for the grid SEARCH (memory S600: hand-written bars passed a broken build twice): the clinch abusers
//   CL_CLINCH  clinch every turn: enter, grip, strike / throw from the clinch, never break
//   CL_KNEE    grip the head, knee until he breaks (Knee to the Head first, Body Knee, then the grip / the entry)
//   CL_ELBOW   elbow the head for the cut (every elbow, the trap, then head punches)
//   CL_BREAK   the opposite: break out of every clinch at once, then the biggest strike
// each x every reaction rule of v12/plans.mjs (NEVER / FIRST / BIG / BLOCK, Read or not), rec 4. Name: CL_<OFF>/<RX>/rec4[/READ].
import { cardOf } from '../v12/odds.mjs';
import { pmod } from '../v12/state.mjs';
import { enumeratePlans, stripPlan } from '../v12/sim.mjs';
import { makePlan } from '../v12/plans.mjs';
const dmgOf = (p, pi, c) => Math.max(0, c.dmg + pmod(p.f[pi].s.power));
const inClinch = (c) => c.source_positions.includes('CLINCH');
const OFF = {
  CLINCH: (x, c, pi) => (c.grip ? 9 : c.kind === 'CLINCH' ? 8 : c.kind === 'TAKEDOWN' && inClinch(c) ? 7 : c.clinch_break ? -20
    : c.kind === 'STRIKE' && x.proj.clinch ? 2 + dmgOf(x.proj, pi, c) : c.effect_id === 'BREAK_ELBOW' ? 3 : c.kind === 'STRIKE' ? 0.2 * dmgOf(x.proj, pi, c) : 0),
  KNEE: (x, c, pi) => (c.id === 'knee_head' ? 14 : c.family === 'KNEE' ? 9 : c.grip === 'HEAD' ? 10 : c.grip ? 5 : c.kind === 'CLINCH' ? 8 : c.clinch_break ? -20
    : c.kind === 'STRIKE' ? 0.3 * dmgOf(x.proj, pi, c) : 0),
  ELBOW: (x, c, pi) => (c.family === 'ELBOW' || c.cut ? 10 + dmgOf(x.proj, pi, c) : c.effect_id === 'BREAK_ELBOW' ? 6
    : c.kind === 'STRIKE' ? (x.zone === 'HEAD' ? 1 : 0.2) * dmgOf(x.proj, pi, c) : 0),
  BREAK: (x, c, pi) => (c.clinch_break ? 10 + c.clinch_break : c.kind === 'STRIKE' ? dmgOf(x.proj, pi, c) : 0),
};
export const CL_OFFENCES = Object.keys(OFF);
function offence(st, pi, off, rec) {
  let best = [], bv = 0, bs = 0;
  const low = rec && st.f[pi].sta < rec;
  for (const p of enumeratePlans(st, pi)) {
    let v = 0, sta = 0;
    p.forEach((x) => {
      const c = cardOf(st, x.iid);
      v += OFF[off](x, c, pi); sta += c.sta;
      if (c.kind === 'RECOVERY') v += low ? 20 : 0;
      if (c.kind === 'MOVE' && c.dir === 'CLOSER') v += 0.3;
      if (c.kind === 'STANDUP' || c.kind === 'ESCAPE') v += 2;
    });
    if (v > bv || (v === bv && v > 0 && sta < bs)) { bv = v; best = p; bs = sta; }
  }
  return stripPlan(best);
}
export function parseCL(name) {
  const [o, r, rec, m] = name.slice(3).split('/');
  const base = makePlan('MAX', r, +rec.replace('rec', ''), m || 'IGN'), n = +rec.replace('rec', '');
  return { ...base, name, commit: (st, pi) => offence(st, pi, o, n) };
}
export function clPlans() {
  const out = [];
  for (const o of CL_OFFENCES) for (const r of ['NEVER', 'FIRST', 'BIG', 'BLOCK']) for (const m of ['IGN', 'READ']) if (!(r === 'NEVER' && m === 'READ')) out.push('CL_' + o + '/' + r + '/rec4' + (m === 'READ' ? '/READ' : ''));
  return out;
}
