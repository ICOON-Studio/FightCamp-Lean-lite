// MMAPORT1 (S606): dump seeded MMA Duel v1.2 bouts as fixtures for the GDScript port (tests/mmaduel_rules_match_test.gd).
// node proto/mmaduel/engine/dump/dump_fixtures.mjs [--out tests/fixtures/mmaduel] [--n 8] [--sets v12,all3_spec]
// Each bout: the fighters, bots, seed, every decision in the order the engine asked for it (commit / read / react /
// discard; a commit also carries np + ph = the count and FNV hash of enumeratePlans, so legal_plans is checked too),
// the full event log and the end block. Plays through v12/turn.mjs playActivation / advance exactly as runMatch does.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadV12 } from '../v12/content.mjs';
import { loadV13, loadRulesV13 } from '../v13/content13.mjs';
import { loadV14, loadRulesV14 } from '../v14/content14.mjs';
import { loadV15, loadRulesV15 } from '../v15/content15.mjs';
import { readFileSync } from 'node:fs';
import { applyRulings, applyTestSet } from '../../web/loader.mjs';
import { createMatch } from '../v12/state.mjs';
import { playActivation, advance, defaultDiscard } from '../v12/turn.mjs';
import { enumeratePlans } from '../v12/sim.mjs';
import { makeLookahead, makeGreedy, makeRandom } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const OUT = opt('out', 'tests/fixtures/mmaduel');
const N = +opt('n', 8);
export const SETS = {
  v12: {},
  all3_spec: { narrow: true, readStakes: 2, stakesSpecOnly: true, drawPerAct: 2, hpScale: 0.6667, stallBoth: true, subMax: 3 },
};
export const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const KINDS = [['LOOKAHEAD', 'LOOKAHEAD'], ['LOOKAHEAD', 'GREEDY'], ['GREEDY', 'LOOKAHEAD'], ['LOOKAHEAD', 'RANDOM'],
  ['RANDOM', 'LOOKAHEAD'], ['GREEDY', 'RANDOM'], ['RANDOM', 'GREEDY'], ['GREEDY', 'GREEDY']];
const bot = (k, seed) => (k === 'LOOKAHEAD' ? makeLookahead(seed) : k === 'GREEDY' ? makeGreedy() : makeRandom(seed));

// The legal-plan list as one string (the GDScript MDRules.legal_plans must give the same list in the same order).
export const planKey = (plans) => plans.map((p) => p.map((x) => x.iid + ':' + (x.zone ?? '')).join(' ')).join('|');

function recorder(ctl, cmds, who) {
  const rec = (t, v, extra) => { cmds.push({ who, t, v: v ?? null, ...extra }); return v; };
  return {
    commit: (st, pi) => {
      const plans = enumeratePlans(st, pi);
      const plan = (ctl.commit(st, pi) || []).map((x) => ({ iid: x.iid, zone: x.zone ?? null }));
      rec('commit', plan, { np: plans.length, ph: hashSeed(planKey(plans)) });
      return plan;
    },
    read: (st, pi, k) => rec('read', ctl.read ? ctl.read(st, pi, k) : null),
    react: (st, pi, k, opts) => rec('react', ctl.react(st, pi, k, opts)),
    discard: (st, pi) => rec('discard', ctl.discard ? ctl.discard(st, pi) : defaultDiscard(st, pi)),
  };
}

export function playBout(C, fa, fb, ka, kb, seed) {
  const st = createMatch(C, fa, fb, seed, {});
  const cmds = [];
  const ctl = [recorder(bot(ka, hashSeed(seed, 'a')), cmds, 0), recorder(bot(kb, hashSeed(seed, 'b')), cmds, 1)];
  while (!st.over) { playActivation(st, ctl); if (!st.over) advance(st); }
  const end = {
    over: st.over, rng: st.rng, actNo: st.actNo, round: st.round, score: st.score,
    hp: st.f.map((f) => [f.head, f.body, f.legs]), sta: st.f.map((f) => f.sta), fat: st.f.map((f) => f.fat), mom: st.f.map((f) => f.mom),
    reads: st.f.map((f) => f.reads), hand: st.f.map((f) => f.hand.slice()), discard: st.f.map((f) => f.discard.slice()),
  };
  return { a: fa, b: fb, ka, kb, seed, decisions: cmds, log: st.log, end };
}

if (process.argv[1] && process.argv[1].endsWith('dump_fixtures.mjs')) {
  mkdirSync(OUT, { recursive: true });
  const t0 = Date.now();
  for (const set of opt('sets', 'v12,all3_spec').split(',')) {
    // MMAPORT2: v13 = MMACORE4's final ruleset as data (rules_v13.json + content_v13.json); v12 / all3_spec as before
    // MMAPORT3: v14 / v15 = the live rule sets as the game plays them: the rules file + the owner's rulings (rulings.json)
    const RULINGS = JSON.parse(readFileSync(new URL('../rulings.json', import.meta.url), 'utf8'));
    // COMEBACK2: v15kd = TEST 1.5kd, v15 + the rulings + engine/kd_test.json (knockdowns worth more)
    const KDT = JSON.parse(readFileSync(new URL('../kd_test.json', import.meta.url), 'utf8'));
    const V18 = join(dirname(fileURLToPath(import.meta.url)), '..', 'rules_v18.json');   // DEADTURN2: TEST 1.8 = its rules file + the rulings (rangeCost in the game's odds)
    const V19 = join(dirname(fileURLToPath(import.meta.url)), '..', 'rules_v19.json');   // CAGE1: TEST 1.9 = its rules file + the rulings (cageBite in the game)
    const T21 = JSON.parse(readFileSync(new URL('../test21.json', import.meta.url), 'utf8'));   // TEST21 (S611): TEST 2.1 = TEST 2.0 + test21.json
    const C = set === 'v19t21' ? applyTestSet(applyTestSet(applyRulings(loadV15(V19), RULINGS), KDT), T21) : set === 'v19kd' ? applyTestSet(applyRulings(loadV15(V19), RULINGS), KDT) : set === 'v19' ? applyRulings(loadV15(V19), RULINGS) : set === 'v18' ? applyRulings(loadV15(V18), RULINGS) : set === 'v13' ? loadV13() : set === 'v14' ? applyRulings(loadV14(), RULINGS) : set === 'v15' ? applyRulings(loadV15(), RULINGS) : set === 'v15kd' ? applyTestSet(applyRulings(loadV15(), RULINGS), KDT) : loadV12('v12', SETS[set]);
    const parts = [];
    F.forEach((fa, ia) => F.forEach((fb, ib) => {
      const bouts = [];
      for (let i = 0; i < N; i++) {
        const [ka, kb] = KINDS[i % KINDS.length];
        bouts.push(playBout(C, fa, fb, ka, kb, hashSeed('mmaport1', set, fa, fb, i)));
      }
      const name = set + '_p' + String(ia * 4 + ib).padStart(2, '0') + '.json';
      writeFileSync(join(OUT, name), JSON.stringify({ set, pairing: [fa, fb], bouts }));
      parts.push(name);
      console.log(set, fa, fb, bouts.length, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's');
    }));
    const LIVE = { v14: [loadRulesV14, 'mmaduel_rules_v14.json'], v15: [loadRulesV15, 'mmaduel_rules_v15.json'], v15kd: [loadRulesV15, 'mmaduel_rules_v15.json'], v18: [() => loadRulesV15(V18), 'mmaduel_rules_v18.json'], v19: [() => loadRulesV15(V19), 'mmaduel_rules_v19.json'], v19kd: [() => loadRulesV15(V19), 'mmaduel_rules_v19.json'], v19t21: [() => loadRulesV15(V19), 'mmaduel_rules_v19.json'] };   // KD20: v19kd = TEST 2.0
    const idx = set === 'v13' ? { set, tune: loadRulesV13().rules, rules_file: 'mmaduel_rules_v13.json', rules: C.rules, parts }
      : LIVE[set] ? { set, tune: LIVE[set][0]().rules, rules_file: LIVE[set][1], rulings: 'mmaduel_rulings.json', ...(set.endsWith('kd') ? { test_set: 'mmaduel_kd_test.json' } : set === 'v19t21' ? { test_set: ['mmaduel_kd_test.json', 'mmaduel_test21.json'] } : {}), rules: C.rules, parts }
      : { set, tune: SETS[set], rules: C.rules, parts };
    writeFileSync(join(OUT, set + '.json'), JSON.stringify(idx, null, 1));
  }
  console.log('DONE', ((Date.now() - t0) / 1000).toFixed(0) + 's');
}
