// MMACORE4: the v1.2 patch's eleven machine gates on the final ruleset loaded from rules_v13.json + content_v13.json.
// node proto/mmaduel/engine/validate_v13.mjs [--json out.json]
import { writeFileSync } from 'node:fs';
import { makeModel } from './v12/vmodel.mjs';
import { loadV13 } from './v13/content13.mjs';
import { gateSoftLock, gateRange, gateGroundEscape, gateGroundOffence, gateSubReach, gateFinish, gateCoverage, gateBlock } from './v12/vgates.mjs';
import { gateInert, gateStall, gateFairness } from './v12/vgates2.mjs';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const GATES = [
  ['Soft-lock', gateSoftLock], ['Starter range coverage', gateRange], ['Ground escape', gateGroundEscape],
  ['Ground offense', gateGroundOffence], ['Position reachability', gateSubReach], ['Finish reachability', gateFinish],
  ['Reaction coverage', gateCoverage], ['Block contest', gateBlock], ['Inert systems', gateInert],
  ['Stall exploit', gateStall], ['Bot fairness', gateFairness],
];
const C = loadV13();
const M = makeModel('v12', {}, C);
const out = [];
console.log('==== v13 (rules_v13.json + content_v13.json)');
let passed = 0;
for (const [name, fn] of GATES) {
  const t0 = Date.now();
  let r;
  try { r = fn(M); } catch (e) { r = { pass: false, cases: ['ERROR ' + e.message], info: String(e.stack).split('\n')[1] || '' }; }
  if (r.pass) passed++;
  out.push({ gate: name, ...r });
  console.log((r.pass ? 'PASS ' : 'FAIL ') + name + ' (' + (Date.now() - t0) + ' ms)' + (r.info ? ' - ' + r.info : ''));
  for (const c of r.cases.slice(0, 12)) console.log('    ' + c);
}
console.log('RESULT: validate_v13.mjs v13 -> ' + passed + '/' + GATES.length);
if (opt('json')) writeFileSync(opt('json'), JSON.stringify(out, null, 1));
process.exitCode = passed === GATES.length ? 0 : 1;
