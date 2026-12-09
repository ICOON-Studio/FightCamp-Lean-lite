// NWGREY1 step 2 lists: the sampled build grid for the search (budget given; default the run-end 33 where today's four live, see the
// result for why not 22), split in two lanes. node nwgrey1/search.mjs <dir> [budget] [perArt]
//   sample = per art perArt builds drawn uniformly (seeded) from every legal build + the trial's extremes + today's four as builds
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { hashSeed } from '../rng.mjs';
import { ARTS } from './build.mjs';
import { grid, today22, extremes, spread } from './grid.mjs';
const dir = process.argv[2], bud = +(process.argv[3] || 33), per = +(process.argv[4] || 100);
const G = grid(bud), t = today22(G, bud), field = [...t, ...spread(G, t)], ex = extremes(G, bud);
const pick = new Map();
for (const b of [...t, ...ex]) pick.set(b.id, b);
for (const art of Object.keys(ARTS)) {
  const A = G.filter((b) => b.art === art);
  for (let k = 0, got = 0; got < per; k++) { const b = A[hashSeed('nwsample', bud, art, k) % A.length]; if (!pick.has(b.id)) { pick.set(b.id, b); got++; } }
}
const S = [...pick.values()];
writeFileSync(join(dir, 'sample_' + bud + '.json'), JSON.stringify(S));
writeFileSync(join(dir, 'field_' + bud + '.json'), JSON.stringify(field));
writeFileSync(join(dir, 'lane1_' + bud + '.json'), JSON.stringify(S.filter((b, i) => i % 2 === 0)));
writeFileSync(join(dir, 'lane2_' + bud + '.json'), JSON.stringify(S.filter((b, i) => i % 2 === 1)));
console.log('grid ' + G.length + ' sample ' + S.length + ' (' + per + ' an art + ' + ex.length + ' extremes + ' + t.length + ' today) field ' + field.length);
