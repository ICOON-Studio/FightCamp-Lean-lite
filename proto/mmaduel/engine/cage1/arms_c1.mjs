// CAGE1 arms (S609). Every arm is TEST 1.8 (rules_v18.json + content_v18.json + rulings.json, as the page plays it) + ONE cage lever.
// Fighter stats, card damage, health and judge weights are never touched. The counter, the pin at 3 and its resets stay in every BITE arm.
//   OFF   rules.cage false: no counter; Cage Cut = a plain step-in (MID -> CLOSE on a won contest), Pivot Out never legal, the Teep's push does nothing
//   A1    +1 to hit on the pressured man a point            B1  1 less breath back at his turn start a point
//   C1    his step back / step-out +1 breath a point         D1  every answer +1 breath at 2+ (cornered)
//   CUT   own arm (the data: 0.9 cage events a bout, the pin ~0%): a won Cage Cut is +2, so a point is not alone
//   L1    own arm (same data): a clean strike at CLOSE / in the clinch walks him onto the cage, +1 (the pressure gets a source)
//   E1    own arm (the bites that cost breath or defence raise the striker mirror's no-attack): CRAMP, his own strikes -1 to hit a point
// (pairs: names joined by +; Wn = the bots value a point at n/10 instead of 0.6)
export const ARMS = {
  CTL: {},
  OFF: { rules: { cage: false } },
  A1: { bite: { hit: 1 } },
  B1: { bite: { rec: 1 } },
  C1: { bite: { esc: 1 } },
  D1: { bite: { ans: 1, ansAt: 2 } },
  C2: { bite: { esc: 2 } },
  D1A: { bite: { ans: 1, ansAt: 1 } },
  A2: { bite: { hit: 2 } },
  CUT: { bite: { cut: 1 } },
  L1: { bite: { land: 1 } },
  E1: { bite: { cramp: 1 } },
  W10: { bite: { w: 1.0 } },
  W14: { bite: { w: 1.4 } },
};
export function armOf(name) {
  const out = { rules: {}, bite: null };
  for (const p of name.split('+')) {
    const a = ARMS[p];
    if (!a) throw new Error('no CAGE1 arm ' + p);
    Object.assign(out.rules, a.rules || {});
    if (a.bite) out.bite = { ...(out.bite || {}), ...a.bite };
  }
  if (out.bite) out.rules.cageBite = out.bite;
  return out;
}
