// COMEBACK2 (S608): "knockdowns worth more" on the page (the TEST 1.5kd set, engine/kd_test.json). The engine does the rule
// (engine/comeback2/kd2.mjs); this file only says it: the places a fighter has this turn, and the banner line of a KD_COST.
import { slotsOf } from '../engine/comeback2/kd2.mjs';

// the places fighter pi may fill on this turn (2 on the turn after he was knocked down, under kdPlaces)
export const placesOf = (st, pi) => (st.rules.kd2 ? slotsOf(st, pi) : st.rules.slots);
// the banner under a knockdown: what it cost the man who went down, and what the other man gained. H = the human seat.
export function kdCostLine(ev, H) {
  const you = ev.p === H, out = [];
  if (ev.sta) out.push(ev.sta + ' BREATH');
  if (ev.places) out.push(ev.places + ' PLACES');
  if (ev.rattle) out.push('HEAD +' + ev.rattle + ' A HIT');
  if (ev.reads) out.push(ev.reads + ' READ');
  if (ev.momWipe) out.push('MOMENTUM GONE');
  const them = [];
  if (ev.mom) them.push('+' + ev.mom + ' MOMENTUM');
  if (ev.readGain) them.push('+' + ev.readGain + ' READ');
  return { title: you ? 'THE COUNT COSTS YOU' : 'THE COUNT COSTS HIM', line: out.join(' · ') + (them.length ? (you ? ' · HE ' : ' · YOU ') + them.join(' ') : '') };
}
