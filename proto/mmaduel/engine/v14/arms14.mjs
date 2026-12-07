// READCARD1 arms: each = the v13 final ruleset (rules_v13.json + content_v13.json) + rule keys + content patches.
// A single lever turns ONE Read source on AND cuts the free grant to 0 (reads0 0, readsPerRound 0), so each row shows whether
// that source alone can carry the Reads. Combinations then put a small grant back (0-1). Values chosen by READCARD1.
import { loadRulesV13 } from '../v13/content13.mjs';

const NOFREE = { reads0: 0, readsPerRound: 0 };
export const ARMS14 = {
  V13: { rules: {}, patches: [], why: 'the v13 final as it is: 2 free Reads at the start, +2 a round, hold 3' },
  // single levers (free grant 0 / 0)
  STUDY: { rules: NOFREE, patches: ['STUDY'], why: 'a Read card in every hand: Study Him (basic, 1 point, 0 breath, no attack) +1 Read' },
  STUDY1: { rules: NOFREE, patches: ['STUDY1'], why: 'Study Him costs 1 breath as well' },
  LANDF: { rules: { ...NOFREE, readEarnLand: 1 }, patches: [], why: 'a landed FAST strike (jab, body jab, teep, ground strike) earns a Read' },
  LANDA: { rules: { ...NOFREE, readEarnLand: 2 }, patches: [], why: 'any landed strike earns a Read' },
  FEINT: { rules: { ...NOFREE, readEarnFeint: 1 }, patches: [], why: 'a feint he does not bite on earns a Read' },
  STOPS: { rules: { ...NOFREE, readEarnStop: 1 }, patches: [], why: 'a FULL stop by a specialist card (not made sure by a Read) earns a Read' },
  STOPA: { rules: { ...NOFREE, readEarnStop: 2 }, patches: [], why: 'any FULL stop, Basic Cover too (not made sure by a Read), earns a Read' },
  ROUND: { rules: { ...NOFREE, readEarnRound: 1 }, patches: [], why: 'the round won on the cards earns a Read at the bell' },
  // grant pieces for combinations (listed after a source, they put part of the free grant back)
  START1: { rules: { reads0: 1 }, patches: [], why: 'one free Read at the start' },
  STAKE3: { rules: { readStakes: 3 }, patches: [], why: 'the Read payoff hits back 3 (v13: 4), a finish trim' },
  // the dominated-card fixes (content only, no rule key)
  MOVE: { rules: {}, patches: ['MOVE_ONE', 'STEP_QUICK'], why: 'one basic Step In (LONG or MID, 0 breath; Close Distance gone) + the deck Step In costs 0 points' },
  CDFREE: { rules: {}, patches: ['CD_FREE'], why: 'Close Distance costs 0 breath' },
  BREAK1: { rules: { readsPerRound: 1 }, patches: [], why: 'one free Read at each round break' },
};
export const BASE14 = () => loadRulesV13().rules;
// A+B+C merges the rule keys and patches of each arm; extra rule keys as JSON (--extra) override.
export function arm14(name, extra = {}) {
  let rules = {}, patches = [];
  for (const p of name.split('+')) {
    const a = ARMS14[p];
    if (!a) throw new Error('unknown arm ' + p);
    rules = { ...rules, ...a.rules };
    for (const x of a.patches) if (!patches.includes(x)) patches.push(x);
  }
  return { rules: { ...BASE14(), ...rules, ...extra }, patches };
}
