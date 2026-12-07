// The 14 best plans of a grid file (best deck score) + the best always-Read-first plans not among them + LOOKAHEAD + GREEDY.
import { load, planTable } from '../v11/report.mjs';
const t = planTable(load(process.argv[2]));
const best = Object.entries(t).map(([k, v]) => [k, Math.max(...Object.values(v))]).sort((a, b) => b[1] - a[1]);
const pick = best.slice(0, 14).map((x) => x[0]);
for (const [k] of best.filter(([k]) => k.endsWith('/READ') && k.split('/')[1] === 'FIRST').slice(0, 3)) if (!pick.includes(k)) pick.push(k);
console.log(pick.concat(['LOOKAHEAD', 'GREEDY']).join(','));
