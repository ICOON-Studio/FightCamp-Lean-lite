// NWGREY2 step 1: today's four as six-bar builds, ENGINE-EQUIVALENT to their stats (build2.engineKey), every bar inside its floor
// and cap. todayBuilds(variant): the four at ONE placed count (the least placed count all four reach), each the least squared stat
// error, ties to the lower Cardio. node nwgrey2/fit2.mjs [variant]   (run from proto/mmaduel/engine)
import { readFileSync } from 'node:fs';
import { BARS, ARTS, STATS, statsOf, floorOf, capOf, engineKey, placedOf, setVariant, variant, barsLine, VARIANTS } from './build2.mjs';
const C = JSON.parse(readFileSync(new URL('../content_v19.json', import.meta.url), 'utf8'));
export function fits(art) {
  const t = C.fighters[ARTS[art].base].stats, key = engineKey(t), out = [];
  const rec = (i, b) => {
    if (i === BARS.length) { const s = statsOf(b); if (engineKey(s) === key && !(VARIANTS[variant()].todayAt != null && b.CAR > 4)) // NWGREY3 G: Cardio past 4 is live (a breath rate), so today's fit keeps it at 4 or less
      out.push({ b: { ...b }, placed: placedOf(b, art), sq: STATS.reduce((n, k) => n + (s[k] - t[k]) ** 2, 0) }); return; }
    const k = BARS[i];
    for (let v = floorOf(art, k); v <= capOf(art, k); v++) { b[k] = v; rec(i + 1, b); }
  };
  rec(0, {});
  return out;
}
const cache = {};
export function todayBuilds(v = variant()) {
  if (cache[v]) return cache[v];
  const F = Object.fromEntries(Object.keys(ARTS).map((a) => [a, fits(a)]));
  let P = null;
  const at = VARIANTS[v].todayAt; // NWGREY3 G: today's four at a set placed count (the run end), not the least
  if (at != null) P = Object.values(F).every((l) => l.some((x) => x.placed === at)) ? at : null;
  for (let p = 0; p <= 60 && P === null && at == null; p++) if (Object.values(F).every((l) => l.some((x) => x.placed === p))) P = p;
  if (P === null) return (cache[v] = null);
  const out = {};
  for (const [a, l] of Object.entries(F)) {
    const x = l.filter((y) => y.placed === P).sort((p, q) => p.sq - q.sq || p.b.CAR - q.b.CAR)[0];
    out[ARTS[a].base] = { art: a, bars: x.b };
  }
  return (cache[v] = { placed: P, builds: out, mins: Object.fromEntries(Object.entries(F).map(([a, l]) => [a, Math.min(...l.map((y) => y.placed))])) });
}
if (process.argv[1] && process.argv[1].endsWith('fit2.mjs')) {
  if (process.argv[2]) setVariant(process.argv[2]);
  const T = todayBuilds();
  if (!T) { console.log(variant() + ': no exact fit'); process.exit(0); }
  console.log(variant() + ': least placed each ' + JSON.stringify(T.mins) + ' -> today at ' + T.placed + ' placed');
  for (const [id, b] of Object.entries(T.builds)) console.log(id, barsLine(b.bars), JSON.stringify(statsOf(b.bars)), 'today', JSON.stringify(C.fighters[id].stats));
}
