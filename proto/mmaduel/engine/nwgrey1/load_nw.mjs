// NWGREY1 loader: KD20's content for an arm (LIVE 1.9 CTL, or TEST 2.1 = BRM+SND+FLS+BRE1) + builds written as fighters.
// A build becomes a fighter: its art's deck, signature meter and kit basic (rules.kit / rules.sigStyle copied under its id), its
// eight stats from build.mjs, and (only if thr is a list) rules.nwThr = the thresholds it owns among the enabled ones.
//   loadNW(arm, { today: true })            today's four fighter ids, their stats replaced by their builds (the re-fit)
//   loadNW(arm, { builds: [b...], thr })    every build added under buildId(b) (the search); thr = null (off) or a list of codes
import { loadK20 } from '../kd20/load_k20.mjs';
import { ARTS, TODAY, bars, statsOf, owned, buildId } from './build.mjs';
export function addBuild(C, id, build, thr) {
  const base = ARTS[build.art].base, b = bars(build), R = C.rules;
  C.fighters[id] = { ...C.fighters[base], name: id, stats: statsOf(b), art: C.fighters[base].art, build };
  C.decks[id] = C.decks[base];
  if (R.kit && R.kit[base]) R.kit[id] = R.kit[base];
  if (R.sigStyle && typeof R.sigStyle === 'object' && R.sigStyle[base]) R.sigStyle[id] = R.sigStyle[base];
  if (thr) R.nwThr[id] = owned(b, thr);
  return id;
}
export function loadNW(arm, o = {}) {
  const C = loadK20(arm), R = C.rules;
  if (R.kit) R.kit = { ...R.kit };
  if (R.sigStyle && typeof R.sigStyle === 'object') R.sigStyle = { ...R.sigStyle };
  if (o.thr) R.nwThr = {};
  if (o.today) for (const [id, b] of Object.entries(TODAY)) addBuild(C, id, b, o.thr);
  for (const b of o.builds || []) addBuild(C, b.id || buildId(b), b, o.thr);
  return C;
}
