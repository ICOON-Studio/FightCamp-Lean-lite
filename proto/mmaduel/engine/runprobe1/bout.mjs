// RUNPROBE1: one bout of the branched run, on run.mjs's own engine loop (the v12 turn loop, TEST 2.1 content), with what the run
// carries put on before the first turn: his health (a share of the full zones, floor 75%), art points (+1 to his art's stat each),
// perks and items (NWGREY1's existing threshold rules, rules.nwThr - no engine file changed) and the boosters of both sides.
// With nothing carried (health 1, no art, no perk, no item, no booster of his) it is run.mjs runBout byte for byte (check P1).
import { createMatch } from '../v12/state.mjs';
import { playActivation, advance } from '../v12/turn.mjs';
import { boutContent, applyBoosters } from '../run/run.mjs';

// mods: { health (0-1), art (points), artStat, thr: { POW4: 1, ... }, zones: { head, body, legs } extra, mine: boosters, over: rules }
export function boutWith(C, run, opp, ctlYou, ctlHim, seed, mods = {}, noLog = false) {
  let content = boutContent(C, run);
  const thr = mods.thr && Object.keys(mods.thr).length ? mods.thr : null;
  if (thr || mods.art) {
    content = { ...content, rules: thr ? { ...content.rules, nwThr: { [run.fid]: { ...thr } }, nwThrV: 2 } : content.rules };
    if (mods.art) {
      const f = content.fighters[run.fid], s = { ...f.stats };
      for (const k of [].concat(mods.artStat)) s[k] = (s[k] || 0) + mods.art;
      content = { ...content, fighters: { ...content.fighters, [run.fid]: { ...f, stats: s } } };
    }
  }
  const st = createMatch(content, run.fid, opp.fid, seed, mods.over || {});
  const me = st.f[0], R = st.rules;
  const h = mods.health ?? 1;
  if (h < 1) { me.head = Math.max(1, Math.round(R.head * h)); me.body = Math.max(1, Math.round(R.body * h)); me.legs = Math.max(1, Math.round(R.legs * h)); me.legsMax = me.legs; }
  const z = mods.zones || {};
  if (z.head) me.head += z.head;
  if (z.body) me.body += z.body;
  if (z.legs) { me.legs += z.legs; me.legsMax += z.legs; }
  if (mods.mine) applyBoosters(st, 0, { health: 0, breath: 0, reads: 0, ...mods.mine });
  applyBoosters(st, 1, opp.boosters);
  if (noLog) st.log = null;
  const ctl = [ctlYou, ctlHim];
  while (!st.over) { playActivation(st, ctl); if (!st.over) advance(st); }
  return st;
}
// the share of his full zones he lost in this bout (0-1): what the run carries forward (times wearCarry)
export function lost(st, startShare) {
  const R = st.rules, me = st.f[0], full = R.head + R.body + R.legs;
  const end = Math.max(0, me.head) + Math.max(0, me.body) + Math.max(0, Math.min(me.legs, me.legsMax));
  return Math.max(0, Math.min(1, startShare - end / full));
}
