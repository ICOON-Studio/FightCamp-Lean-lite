// WRESTLE0 (S615): guard pull needs a grip. Three keys, all off by default:
//   rules.wr_pullNeedsGrip  - Pull Guard legal only at CLOSE or in the clinch (standing MID = blocked)
//                             size 2 (GRIP2, S617, his "how can he pull guard when standing up ?"): only from the clinch, never from STANDING
//   rules.wr_pullAnswered   - Sprawl fits a guard pull (CLINCH_ENTRY) as a reaction
//   rules.wr_pullPrice      - a stopped/failed pull leaves the puller sitting (1, default) or off-balance (2)
// Every hook is a no-op when its key is off, so baseline bout logs stay byte-identical.
import { posOf, opp, logEv } from '../v12/state.mjs';

export const gripOn = (st) => !!(st.rules && st.rules.wr_pullNeedsGrip);
export const ansOn = (st) => !!(st.rules && st.rules.wr_pullAnswered);
export const priceOn = (st) => !!(st.rules && st.rules.wr_pullPrice);

export const GRIP_WHY = 'you need a hand on him: step in first';

// Key A: Pull Guard from standing is legal only at CLOSE. (Clinch is a different position and stays legal.)
export function gripBlocked(st, pi, c) {
  return gripOn(st) && c.kind === 'PULL_GUARD' && posOf(st, pi) === 'STANDING' && (st.rules.wr_pullNeedsGrip === 2 || st.range !== 'CLOSE');
}

// Key B: Sprawl answers a guard pull (family CLINCH_ENTRY) even though it only lists TAKEDOWN.
export function sprawlFitsPull(st, rc, c) {
  return ansOn(st) && c.kind === 'PULL_GUARD' && rc.id === 'sprawl';
}

// Key C: a stopped or failed Pull Guard leaves the puller sitting (KD position, other man over him)
// or, at size 2, off-balance on the other man's next turn.
export function pullFailed(st, a, c) {
  if (!priceOn(st) || c.kind !== 'PULL_GUARD' || st.over) return;
  const d = opp(a);
  if (st.rules.wr_pullPrice === 2) {
    st.f[a].offBal = true;
    logEv(st, 'PULL_OFFBAL', { p: a });
    return;
  }
  // size 1 (default): puller sits - open guard bottom, other man standing over him (KD position).
  // pullSit: the puller stays down through the other man's turn (KD_RETREAT is skipped once at the end of
  // this turn) so the other may Follow Down or step away - the same window a real knockdown gives.
  st.kd = { down: a, by: d, pullSit: true };
  st.clinch = false;
  st.sub = null;
  st.cage = { on: -1, n: 0 };
  st.ground = null;
  logEv(st, 'PULL_SIT', { p: a, by: d });
}
