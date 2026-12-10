// NWGREY3 step 4 lists at a level: the sample (per art 'per' builds: bars drawn uniformly from every legal build + a tree pick drawn
// uniformly from every legal pick of the level's tree points, Boxing / Wrestling; the trial's extremes; today's four) and the field
// (today's four + 3 drawn an art). node nwgrey3/search3.mjs <dir> <placed> <treePoints> [per]
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { hashSeed } from '../rng.mjs';
import { ARTS, gridOf, variant } from '../nwgrey2/build2.mjs';
import { todayAt, spreadAt, extremesOf } from '../nwgrey2/grid2.mjs';
import { TREES, picksOf } from './tree3.mjs';
import { idOf } from './load3.mjs';
export const withTree = (b, pts, tag, k) => { if (!TREES[b.art] || !pts) return { ...b, tree: [] }; const P = picksOf(b.art, pts); return { ...b, tree: P[hashSeed(tag, b.art, k) % P.length] }; };
const fix = (b, pts, tag, k) => { const x = withTree({ ...b, id: undefined }, pts, tag, k); delete x.id; return { ...x, id: idOf(x) }; };
if (process.argv[1] && process.argv[1].endsWith('search3.mjs')) {
  const [dir, pArg, tArg, perArg] = process.argv.slice(2), placed = +pArg, pts = +tArg, per = +(perArg || 60);
  mkdirSync(dir, { recursive: true });
  const today = todayAt(placed).map((b, k) => fix(b, pts, 'nw3today' + placed, k)), field = [...today, ...spreadAt(placed).map((b, k) => fix(b, pts, 'nw3field' + placed, k))], pick = new Map();
  for (const b of [...today, ...extremesOf(placed).map((b, k) => fix(b, pts, 'nw3ext' + placed, k))]) pick.set(b.id, b);
  const sizes = {};
  for (const art of Object.keys(ARTS)) {
    const G = gridOf(art, placed); sizes[art] = G.length;
    for (let k = 0, got = 0; got < per && k < 100000; k++) { const b = fix({ ...G[hashSeed('nw3sample', variant(), placed, art, k) % G.length], kind: 'drawn' }, pts, 'nw3samp' + placed, k); if (!pick.has(b.id)) { pick.set(b.id, b); got++; } }
  }
  const S = [...pick.values()];
  writeFileSync(join(dir, 'sample_' + placed + '.json'), JSON.stringify(S));
  writeFileSync(join(dir, 'field_' + placed + '.json'), JSON.stringify(field));
  writeFileSync(join(dir, 'today_' + placed + '.json'), JSON.stringify(today));
  console.log(variant() + ' placed ' + placed + ' tree points ' + pts + ': grid ' + JSON.stringify(sizes) + ' sample ' + S.length + ' field ' + field.length + ' today ' + today.map((b) => b.id).join(' '));
}
