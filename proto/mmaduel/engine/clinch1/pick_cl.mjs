// CLINCH1: KD20's picked plans (v15g/pick_top15.mjs) + the best CL_ plan of each kind (clinch every turn, knee until he breaks, elbow
// for the cut, break at once) so the abusers are always re-run on fresh seeds. node clinch1/pick_cl.mjs <grid.jsonl> <picked list>
import { load, planTable } from '../v11/report.mjs';
const pt = planTable(load(process.argv[2])), pick = process.argv[3].split(',');
const best = Object.entries(pt).map(([k, v]) => [k, Math.max(...Object.values(v))]).sort((a, b) => b[1] - a[1]);
for (const kind of ['CL_CLINCH/', 'CL_KNEE/', 'CL_ELBOW/', 'CL_BREAK/']) { const b = best.find(([k]) => k.startsWith(kind)); if (b && !pick.includes(b[0])) pick.push(b[0]); }
console.log(pick.join(','));
