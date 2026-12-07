// The 14 best plans of a grid file (best deck score) + the best always-Read-first plans not among them + the farm and
// answer-only plans + LOOKAHEAD + GREEDY: node v14/pick_top14.mjs <grid.jsonl>  -> a comma list for run14 --plans
import { load, planTable } from '../v11/report.mjs';
const pt = planTable(load(process.argv[2]));
const best = Object.entries(pt).map(([k, v]) => [k, Math.max(...Object.values(v))]).sort((a, b) => b[1] - a[1]);
const pick = best.slice(0, 14).map(([k]) => k);
for (const [k] of best.filter(([k]) => k.endsWith('/READ') && k.split('/')[1] === 'FIRST').slice(0, 3)) if (!pick.includes(k)) pick.push(k);
for (const k of ['FARM/FIRST/READ', 'FARM/BLOCK/READ', 'PASSIVE/FIRST/rec4/READ', 'LOOKAHEAD', 'GREEDY']) if (!pick.includes(k)) pick.push(k);
console.log(pick.join(','));
