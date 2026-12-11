// GUARDCOST1 loader: KD20's exact LIVE 1.9 control or the shipped TEST 2.1 (BRM + SND + FLS + BRE + test21.json), then one local arm.
// No rules JSON is edited. TEST 2.1's content path matches the page's loader, including tellGround and the Breathe basic.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadK20 } from '../kd20/load_k20.mjs';
import { buildContent, applyRulings, applyTestSet } from '../../web/loader.mjs';
import { applyGuardCostArm, RULESETS } from './arms_gc1.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ENGINE = dirname(HERE);
const J = (f) => JSON.parse(readFileSync(join(ENGINE, f), 'utf8'));
function loadPageTest21() {
  const r19 = J('rules_v19.json'), raw = J(r19.content.file);
  let C = applyRulings(buildContent(r19, raw), J('rulings.json'));
  C = applyTestSet(C, J('kd_test.json'));
  return applyTestSet(C, J('test21.json'));
}

export function loadGuardCost1(ruleset = 'LIVE19', arm = 'G0') {
  if (!RULESETS.includes(ruleset)) throw new Error('GUARDCOST1: unknown ruleset ' + ruleset);
  const C = ruleset === 'LIVE19' ? loadK20('CTL') : loadPageTest21();
  return applyGuardCostArm(C, arm);
}
