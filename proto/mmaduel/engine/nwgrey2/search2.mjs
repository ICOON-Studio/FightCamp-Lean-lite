// NWGREY2 step 4 lists at a placed count: the sample (per art 'per' builds drawn uniformly from every legal build + the trial's
// extremes + today's four), the field (today's four + 3 drawn an art), two lanes. node nwgrey2/search2.mjs <dir> <placed> [per]
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { hashSeed } from '../rng.mjs';
import { ARTS, gridOf, buildId, variant } from './build2.mjs';
import { todayAt, spreadAt, extremesOf } from './grid2.mjs';
const [dir, pArg, perArg] = process.argv.slice(2), placed = +pArg, per = +(perArg || 60);
mkdirSync(dir, { recursive: true });
const today = todayAt(placed), field = [...today, ...spreadAt(placed)], pick = new Map();
for (const b of [...today, ...extremesOf(placed)]) pick.set(b.id, b);
const sizes = {};
for (const art of Object.keys(ARTS)) {
  const G = gridOf(art, placed); sizes[art] = G.length;
  for (let k = 0, got = 0; got < per && k < 100000; k++) { const g = G[hashSeed('nw2sample', variant(), placed, art, k) % G.length], b = { ...g, id: buildId(g), kind: 'drawn' }; if (!pick.has(b.id)) { pick.set(b.id, b); got++; } }
}
const S = [...pick.values()];
writeFileSync(join(dir, 'sample_' + placed + '.json'), JSON.stringify(S));
writeFileSync(join(dir, 'field_' + placed + '.json'), JSON.stringify(field));
console.log(variant() + ' placed ' + placed + ': grid ' + JSON.stringify(sizes) + ' sample ' + S.length + ' field ' + field.length);
