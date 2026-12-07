// MMACORE3: the v1.2 patch's eleven machine gates (section 10), run on v10, v11 and v12 (the control: the old content must
// be able to read worse). node proto/mmaduel/engine/validate_v12.mjs [v10,v11,v12] [--arm '{json}'] [--json out.json]
import { writeFileSync } from 'node:fs';
import { makeModel } from './v12/vmodel.mjs';
import { makeModelV10 } from './v12/vmodel_v10.mjs';
import { gateSoftLock, gateRange, gateGroundEscape, gateGroundOffence, gateSubReach, gateFinish, gateCoverage, gateBlock } from './v12/vgates.mjs';
import { gateInert, gateStall, gateFairness } from './v12/vgates2.mjs';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const sets = (args[0] && !args[0].startsWith('--') ? args[0] : 'v10,v11,v12').split(',');
const arm = JSON.parse(opt('arm', '{}'));
export const GATES = [
  ['Soft-lock', gateSoftLock], ['Starter range coverage', gateRange], ['Ground escape', gateGroundEscape],
  ['Ground offense', gateGroundOffence], ['Position reachability', gateSubReach], ['Finish reachability', gateFinish],
  ['Reaction coverage', gateCoverage], ['Block contest', gateBlock], ['Inert systems', gateInert],
  ['Stall exploit', gateStall], ['Bot fairness', gateFairness],
];
const out = {};
for (const rs of sets) {
  const M = rs === 'v10' ? makeModelV10() : makeModel(rs, arm);
  out[rs] = [];
  console.log('==== ' + rs + (Object.keys(arm).length ? ' arm ' + JSON.stringify(arm) : ''));
  let passed = 0;
  for (const [name, fn] of GATES) {
    const t0 = Date.now();
    let r;
    try { r = fn(M); } catch (e) { r = { pass: false, cases: ['ERROR ' + e.message], info: String(e.stack).split('\n')[1] || '' }; }
    if (r.pass) passed++;
    out[rs].push({ gate: name, ...r });
    console.log((r.pass ? 'PASS ' : 'FAIL ') + name + ' (' + (Date.now() - t0) + ' ms)' + (r.info ? ' - ' + r.info : ''));
    for (const c of r.cases.slice(0, 12)) console.log('    ' + c);
    if (r.cases.length > 12) console.log('    ... ' + (r.cases.length - 12) + ' more');
  }
  out[rs].passed = passed;
  console.log('RESULT: validate_v12.mjs ' + rs + ' -> ' + passed + '/' + GATES.length);
}
if (opt('json')) writeFileSync(opt('json'), JSON.stringify(out, null, 1));
