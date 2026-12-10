// NWGREY2 loader: KD20's content for an arm (LIVE 1.9 = CTL; TEST 2.1 = BRM+SND+FLS+BRE, test21.json on main: breathe 2) + six-bar
// builds written as fighters (their art's deck, signature meter and kit basic; their eight stats from build2.mjs).
//   o.today: today's four ids get their stats from their builds (fit2.todayBuilds: engine-equivalent, so the same bouts)
//   o.builds: builds added under their ids;  o.thr: null (off) | a list of six-bar codes (WRS7, GND4, ...);  o.thrV: 2 = step-3 rules
//   o.car: null | 'live' (step 3: the Cardio bar sets breath back, rules.nwCar)
import { loadK20 } from '../kd20/load_k20.mjs';
import { ARTS, BARS, bars, statsOf, owned, buildId, fixedOf } from './build2.mjs';
// step 3: a threshold reads the TRAINED part of a bar (the bar less its art package), so no art owns a rule for free (with the bar
// itself, Boxing started on Speed 7 = SPD4 + SPD7, three arts on Power 5+ = POW4: the trial's POW4 fired 3.3-3.7 a bout)
export const trained = (b, art) => Object.fromEntries(BARS.map((k) => [k, b[k] - fixedOf(art, k)]));
import { todayBuilds } from './fit2.mjs';
// the six-bar codes -> NWGREY1's rule names (thr.mjs): the Grappling rules split by what they read
export const RULE_OF = { POW4: 'POW4', POW7: 'POW7', POW10: 'POW10', SPD4: 'SPD4', SPD7: 'SPD7', SPD10: 'SPD10',
  GND4: 'GRP4', WRS7: 'GRP7', GND10: 'GRP10', WRS4: 'W4', WRS10: 'W10', GND7: 'G7', IQ4: 'IQ4', IQ7: 'IQ7', IQ10: 'IQ10', CAR4: 'CAR4', CAR7: 'CAR7', CAR10: 'CAR10' };
export const ALL_THR2 = Object.keys(RULE_OF);
// step 3, live Cardio (arm CL): every Cardio point past 4 is 1/6 of a breath back a turn (Cardio 7: +1 every other turn, 10: +1 every
// turn = today's cardio-5 effect), replacing the cardio-5 read (the engine's cardio held at 4). Today's four sit at Cardio 2-3: untouched.
export const carRate = (c) => Math.max(0, c - 4) / 6;
export function addBuild(C, id, build, o = {}) {
  const base = ARTS[build.art].base, b = bars(build), R = C.rules, s = statsOf(b);
  if (o.car === 'live') { s.cardio = Math.min(4, s.cardio); R.nwCar[id] = carRate(b.CAR); }
  C.fighters[id] = { ...C.fighters[base], name: id, stats: s, build };
  C.decks[id] = C.decks[base];
  if (R.kit && R.kit[base]) R.kit[id] = R.kit[base];
  if (R.sigStyle && typeof R.sigStyle === 'object' && R.sigStyle[base]) R.sigStyle[id] = R.sigStyle[base];
  if (o.thr) { const w = owned(o.thrBar ? b : trained(b, build.art), o.thr), t = {}; for (const k of Object.keys(w)) t[RULE_OF[k]] = 1; R.nwThr[id] = t; }
  return id;
}
export function loadNW2(arm, o = {}) {
  const C = loadK20(arm), R = C.rules;
  if (R.kit) R.kit = { ...R.kit };
  if (R.sigStyle && typeof R.sigStyle === 'object') R.sigStyle = { ...R.sigStyle };
  if (o.thr) { R.nwThr = {}; if (o.thrV) R.nwThrV = o.thrV; }
  if (o.car === 'live') R.nwCar = {};
  if (o.today) for (const [id, b] of Object.entries(todayBuilds().builds)) addBuild(C, id, b, o);
  for (const b of o.builds || []) addBuild(C, b.id || buildId(b), b, o);
  return C;
}
