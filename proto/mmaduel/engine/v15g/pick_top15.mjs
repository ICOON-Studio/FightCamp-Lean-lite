// The 14 best plans of a grid file (best deck score) + the best always-Read-first, always-Guard and always-Basic-Cover plans not
// among them + the farm and answer-only plans + LOOKAHEAD + GREEDY: node v15g/pick_top15.mjs <grid.jsonl>  -> a comma list for run15 --plans
import { load, planTable } from '../v11/report.mjs';
const pt = planTable(load(process.argv[2]));
const best = Object.entries(pt).map(([k, v]) => [k, Math.max(...Object.values(v))]).sort((a, b) => b[1] - a[1]);
const pick = best.slice(0, 14).map(([k]) => k);
const add = (pred, n) => { for (const [k] of best.filter(([k]) => pred(k)).slice(0, n)) if (!pick.includes(k)) pick.push(k); };
add((k) => k.endsWith('/READ') && k.split('/')[1] === 'FIRST', 3);
add((k) => k.split('/')[1] === 'GUARD', 3);
add((k) => k.split('/')[1] === 'COVER', 2);
for (const k of ['FARM/FIRST/READ', 'FARM/BLOCK/READ', 'PASSIVE/FIRST/rec4/READ', 'LOOKAHEAD', 'GREEDY']) if (!pick.includes(k)) pick.push(k);
console.log(pick.join(','));
