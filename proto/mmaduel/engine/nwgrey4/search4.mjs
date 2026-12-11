// NWGREY4 search lists at a level, one budget (or SEP): per art 'per' builds (k node points uniform in 0..kMax, the bars drawn uniformly
// from every legal build of level - k points, the tree drawn uniformly from every legal pick costing k), the extremes (no tree), today's
// four (no tree: 20 bar points at the run end), and the field (today's four + 3 drawn an art the same way).
//   node nwgrey4/search4.mjs <dir> <level> [per] [ONE|SEP]
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ARTS, setVariant, variant } from '../nwgrey2/build2.mjs';
import { todayAt, extremesOf } from '../nwgrey2/grid2.mjs';
import { draw } from './budget4.mjs';
import { idOf } from './load4.mjs';
if (!process.env.NW_MAP) setVariant('G');
const fix = (b, kind) => { const x = { ...b, tree: b.tree || [], kind }; delete x.id; return { ...x, id: idOf(x) }; };
const [dir, lArg, perArg, budget = 'ONE'] = process.argv.slice(2), level = +lArg, per = +(perArg || 60);
mkdirSync(dir, { recursive: true });
const today = todayAt(level).map((b) => fix(b, 'today')), field = [...today], pick = new Map();
for (const art of Object.keys(ARTS)) for (let i = 0, got = 0; got < 3 && i < 1000; i++) { const b = draw(art, level, budget, 'nw4field' + budget, i); if (b) { const x = fix(b, 'drawn'); if (!field.some((y) => y.id === x.id)) { field.push(x); got++; } } }
for (const b of [...today, ...extremesOf(level).map((b) => fix(b, b.kind))]) pick.set(b.id, b);
for (const art of Object.keys(ARTS)) for (let i = 0, got = 0; got < per && i < 100000; i++) { const b = draw(art, level, budget, 'nw4sample' + budget, i); if (!b) continue; const x = fix(b, 'drawn'); if (!pick.has(x.id)) { pick.set(x.id, x); got++; } }
const S = [...pick.values()];
writeFileSync(join(dir, 'sample_' + level + '.json'), JSON.stringify(S));
writeFileSync(join(dir, 'field_' + level + '.json'), JSON.stringify(field));
console.log(variant() + ' ' + budget + ' level ' + level + ': sample ' + S.length + ' field ' + field.length + ' today ' + today.map((b) => b.id).join(' '));
