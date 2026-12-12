// RUNPROBE2: RUNPROBE1's map with the two road levers, on the SAME seeded draw (round 1 and round 2 stay paired: same men,
// same place steps, same kinds, same event stops). Every lever off gives runprobe1's map byte for byte (check Q2).
//   hardSkipsHeal   no stop a hard fight's road reaches is a rest or a doctor. Only ROADS are rewritten: a hard fight's road
//                   is moved to a non-heal stop of the next step and the heal keeps a road in from another source (a fork
//                   leads to one stop, so nothing else changes). A step with no non-heal stop is left as drawn and counted
//                   (bareStats.left; zero on the 1,000 maps of Q2).
//   tourneyRoadBare the tournament's road leads to no place before the country boss: the tournament stop carries
//                   skipPlace = true and the run goes from it STRAIGHT to the country boss, past the place step (the 12-step
//                   run draws the tournament stop as the step before the boss, so nothing is skipped there: counted in
//                   tourneyBoss; the 14-step arm's place step is skipped, and play2 records it in run.path as 'skip').
//   restOnePerMap   a map draws one rest and one doctor at most (a second rest becomes a doctor and vice versa).
// The fork rule and rule 7's guarantees stay runprobe1's own (checkMap1); checkMap2 adds the two road guarantees.
import { drawMap as drawMap1, checkMap as checkMap1, routes, boutsOf, fightNo, ablate } from '../runprobe1/map.mjs';

const HEAL = ['rest', 'doctor'];
const otherHeal = (k) => (k === 'rest' ? 'doctor' : 'rest');
const PLACEY = ['gym', 'teacher', 'shop', 'doctor', 'rest'];
const cloneMap = (M) => M.map((x) => ({ ...x, stops: x.stops.map((q) => ({ ...q })), links: x.links.map((l) => l.slice()) }));
export const bareStats = { hardMoved: 0, hardLeft: 0, tourneyBoss: 0, tourneySkip: 0 };
export const isPlace = (t) => !!t && PLACEY.includes(t.kind);

// hardSkipsHeal: no stop a hard fight's road reaches is a rest or a doctor. A STEP'S KINDS SWAP first (a fork leads to one
// stop, so the heal moves to the position the hard road does not reach - the step keeps its kinds, its one rest or doctor,
// its events and every road); when every non-heal position is also reached, the heal's position takes a kind the step does
// not have yet (the map keeps its heal elsewhere); when the step is heals only and the map has no other heal, the map is
// left as drawn and counted (bareStats.hardLeft).
export function hardRoads(M, RP = { pools: {} }) {
  const out = cloneMap(M);
  for (let s = 0; s < out.length - 1; s++) {
    const x = out[s], N = out[s + 1];
    if (x.stops.length !== x.links.length || N.stops.length < 2) continue;
    const H = [...new Set(x.stops.map((t, i) => (t.kind === 'hard' ? i : -1)).filter((i) => i >= 0).flatMap((i) => x.links[i]))];
    if (!H.length) continue;
    for (const j of H) {
      if (!HEAL.includes(N.stops[j].kind)) continue;
      const k = N.stops.map((t, i) => i).find((i) => i !== j && !H.includes(i) && !HEAL.includes(N.stops[i].kind));
      if (k != null) { const t = N.stops[j]; N.stops[j] = N.stops[k]; N.stops[k] = t; bareStats.hardMoved++; continue; }
      const used = new Set(N.stops.map((t) => t.kind));
      const healsLeft = out.filter((y) => y.map === N.map).flatMap((y) => y.stops).filter((t) => t !== N.stops[j] && HEAL.includes(t.kind)).length;
      const pool = (RP.pools[N.map] || []).filter((kk) => kk !== 'event' && !used.has(kk) && !HEAL.includes(kk));
      if (pool.length && healsLeft > 0) { N.stops[j] = { kind: pool[0] }; bareStats.hardMoved++; continue; }
      bareStats.hardLeft++;
    }
  }
  return out;
}
// tourneyRoadBare: the tournament stop's road continues past the place step to the country boss
export function bareTourney(M) {
  const out = cloneMap(M);
  const t = out.findIndex((x) => x.stops.some((q) => q.kind === 'tourney'));
  if (t < 0) return out;
  const x = out[t], N = out[t + 1];
  for (const st of x.stops) if (st.kind === 'tourney') {
    if (N.kind === 'boss' || N.stops.length === 1) { st.skipPlace = false; delete st.skipPlace; bareStats.tourneyBoss++; }
    else { st.skipPlace = true; bareStats.tourneySkip++; }
  }
  return out;
}
// rest appears once a map: one rest and one doctor at most
export function oneRestPerMap(M) {
  const out = cloneMap(M);
  for (const map of [...new Set(out.map((x) => x.map))]) {
    const steps = out.filter((x) => x.map === map);
    for (const kind of HEAL) {
      let seen = 0;
      for (const x of steps) for (const st of x.stops) {
        if (st.kind !== kind) continue;
        if (++seen === 1) continue;
        for (const k of Object.keys(st)) delete st[k];
        st.kind = otherHeal(kind);
      }
    }
  }
  return out;
}
// the arm's map: runprobe1's draw, then the levers that change it, in a fixed order
export function drawMap2(RP, seed, fid, steps = RP.steps, o = {}) {
  let M = o.map || drawMap1(RP, seed, fid, steps);
  const L = RP.levers || {};
  if (L.restOnePerMap) M = oneRestPerMap(M);
  if (L.tourneyRoadBare) M = bareTourney(M);
  if (L.hardSkipsHeal) M = hardRoads(M, RP);
  if (o.without) M = ablate(RP, M, o.without);
  return M;
}
// runprobe1's own fork check (the map is never reshaped), plus the two road guarantees
export function checkMap2(RP, M, steps = RP.steps) {
  const bad = checkMap1(RP, M, steps), L = RP.levers || {};
  if (L.hardSkipsHeal) M.forEach((x, s) => {
    if (s + 1 >= M.length) return;
    x.stops.forEach((t, i) => { if (t.kind === 'hard') for (const j of x.links[i]) if (HEAL.includes(M[s + 1].stops[j].kind)) bad.push(s + '.' + i + ' hard -> ' + M[s + 1].stops[j].kind); });
  });
  if (L.tourneyRoadBare) {
    const s = M.findIndex((x) => x.stops.some((q) => q.kind === 'tourney'));
    if (s >= 0) {
      const x = M[s], N = M[s + 1];
      for (const st of x.stops.filter((q) => q.kind === 'tourney')) {
        if (N.kind === 'boss' || N.stops.length === 1) { if (st.skipPlace) bad.push('tourney skips where there is no place step'); }
        else if (!st.skipPlace) bad.push('tourney road reaches a place step');
      }
    }
  }
  if (L.restOnePerMap) for (const map of [...new Set(M.map((x) => x.map))]) for (const k of HEAL) {
    const n = M.filter((x) => x.map === map).reduce((a, x) => a + x.stops.filter((t) => t.kind === k).length, 0);
    if (n > 1) bad.push(map + ' ' + n + ' ' + k);
  }
  return bad;
}
export { routes, boutsOf, fightNo, ablate };
