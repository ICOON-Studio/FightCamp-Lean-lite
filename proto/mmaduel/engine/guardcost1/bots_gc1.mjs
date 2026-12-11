// Wrap only live bot decisions in G2. Its actual fee is conditional, but LOOKAHEAD's existing valuation accepts a fixed breath price;
// present the potential 1-breath fee while it chooses, then restore the real (free-at-set) rule before resolution.
import { cardOf } from '../v12/odds.mjs';
import { guardOf } from '../v15g/guard.mjs';
import { G2_FEE_KEY } from './cost_gc1.mjs';

export function instrumentGuardChoices(bot, arm, counts) {
  return new Proxy(bot, {
    get(target, key, receiver) {
      const value = Reflect.get(target, key, receiver);
      if (typeof value !== 'function') return value;
      return (...args) => {
        const st = args[0];
        const d = key === 'react' ? args[1] : null;
        const opts = key === 'react' ? args[3] || [] : [];
        const guardOptions = d == null ? [] : opts.filter((iid) => guardOf(st, cardOf(st, iid)));
        if (bot.name === 'LOOKAHEAD' && d != null) {
          counts.windows[d]++;
          if (guardOptions.length) counts.guardOffered[d]++;
        }
        const decisionFee = arm === 'G2' && st && st.rules && st.rules[G2_FEE_KEY] > 0;
        const old = decisionFee ? st.rules.rxBreathGuard : undefined;
        if (decisionFee) st.rules.rxBreathGuard = st.rules[G2_FEE_KEY];
        let picked;
        try { picked = value.apply(target, args); }
        finally { if (decisionFee) st.rules.rxBreathGuard = old; }
        if (bot.name === 'LOOKAHEAD' && d != null && picked != null && guardOptions.includes(picked)) counts.guardBest[d]++;
        return picked;
      };
    },
  });
}
