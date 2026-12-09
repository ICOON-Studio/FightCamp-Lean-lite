// CAGE1 (S609): cage pressure that bites from the first push. rules.cageBite = { hit, rec, esc, ans, ansAt, w } (every key optional, 0 off;
// no key at all = TEST 1.8 as it was). The counter is unchanged: 0-3 on the man whose back is to the cage, the pin at 3 (no step back),
// reset by Pivot Out, a knockdown, the ground and the bell; stepping AWAY takes 1 off. What each point does under the arm:
//   hit  +hit to hit for strikes on the pressured man, a point (his back is to the cage, he cannot roll with the punch)
//   rec  -rec breath back at the start of his turn, a point (floor 0)
//   esc  +esc breath for his step back / reset (cards) and his retreating answers (Step-Out, Frame and Circle), a point (still legal until 3)
//   ans  +ans breath for every answer he makes (Basic Cover too) once the counter is at ansAt (default 2) or more: cornered
//   cut  a won Cage Cut adds 1 + cut points (the push that sticks); a clean Teep push is unchanged
//   land a clean strike (landed, not stopped) at CLOSE or in the clinch walks him onto the cage: +land points on him (or turns the
//        cage onto him if the striker was the one on it); never on the ground or on the knockdown it made
//   cramp -cramp to hit for HIS strikes a point (no room to throw with his back on the cage; costs no breath)
//   w    the bots' value of a point on the opponent (default 0.6, the v12 value)
// Pivot Out is never taxed: it stays the way out.
export const on = (st) => !!st.rules.cage && !!st.rules.cageBite;
export const pts = (st, pi) => (st.rules.cage && st.cage.on === pi ? st.cage.n : 0);
const K = (st, k) => (st.rules.cageBite && st.rules.cageBite[k]) || 0;
// to-hit bonus for a strike thrown at fighter di
export const hitPlus = (st, di) => (on(st) ? K(st, 'hit') * pts(st, di) : 0);
// to-hit lost by fighter pi's own strikes while he is on the cage
export const crampMinus = (st, pi) => (on(st) ? K(st, 'cramp') * pts(st, pi) : 0);
// breath recovery lost at fighter pi's turn start
export const recMinus = (st, pi) => (on(st) ? K(st, 'rec') * pts(st, pi) : 0);
// extra breath for a card fighter pi plays (a retreating step; never Pivot Out)
export const escPlus = (st, pi, c) => (on(st) && c.retreat && c.kind !== 'REACTION' && c.effect_id !== 'PIVOT_OUT' ? K(st, 'esc') * pts(st, pi) : 0);
// extra breath for an answer card rc by defender di
export function rxPlus(st, di, rc) {
  if (!on(st) || !rc) return 0;
  const n = pts(st, di);
  if (!n) return 0;
  let s = rc.retreat ? K(st, 'esc') * n : 0;
  if (K(st, 'ans') && n >= (st.rules.cageBite.ansAt || 2)) s += K(st, 'ans');
  return s;
}
export const cutPts = (st) => 1 + (on(st) ? K(st, 'cut') : 0);
export const landPush = (st, a, d, rc, res, dmg) => on(st) && K(st, 'land') > 0 && !st.over && !st.kd && !st.ground && dmg > 0 && (!rc || res === 'FAIL') && (st.clinch || st.range === 'CLOSE');
export const landPts = (st) => K(st, 'land');
export const weight = (st) => (st.rules.cageBite && st.rules.cageBite.w != null ? st.rules.cageBite.w : 0.6);
