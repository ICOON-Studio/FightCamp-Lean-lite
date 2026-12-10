// NWGREY2: how many builds of a list own each threshold (trained bars). node nwgrey2/owners2.mjs <list.json>
import { readFileSync } from 'node:fs';
import { bars, owned } from './build2.mjs';
import { trained, ALL_THR2 } from './load2.mjs';
const S = JSON.parse(readFileSync(process.argv[2], 'utf8')), c = {};
for (const x of S) for (const k of Object.keys(owned(trained(bars(x), x.art), ALL_THR2))) c[k] = (c[k] || 0) + 1;
console.log(JSON.stringify(c));
