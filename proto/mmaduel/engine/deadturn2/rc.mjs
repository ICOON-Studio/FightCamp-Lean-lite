// DEADTURN2 arm 3 (RANGE AS A COST): a STRIKE may be thrown from one range outside its band (LONG-MID-CLOSE, one step) at a
// price shown on the card before it goes on the strip: +sta breath and -hit to hit (rules.rangeCost = { sta, hit }). Grappling
// (takedowns, clinch, pulls, ground) never stretches: no takedown from LONG; no card of the decks is a knee. Off (no key) = today.
import { posOf } from '../v12/state.mjs';
const ORDER = ['LONG', 'MID', 'CLOSE'];
export const rangeHere = (st, pi) => (posOf(st, pi) === 'CLINCH' ? 'CLOSE' : st.range);
// the card is a strike, the range r is outside its band and one step from it
export function stretch(c, r) {
  if (c.kind !== 'STRIKE' || !c.ranges || !c.ranges.length || c.ranges.includes(r) || c.no_stretch) return false;
  const i = ORDER.indexOf(r);
  return i >= 0 && c.ranges.some((x) => Math.abs(ORDER.indexOf(x) - i) === 1);
}
const standing = (st, pi) => { const p = posOf(st, pi); return p === 'STANDING' || p === 'CLINCH'; };
export const stretched = (st, pi, c) => !!st.rules.rangeCost && standing(st, pi) && stretch(c, rangeHere(st, pi));
export const staExtra = (st, pi, c) => (stretched(st, pi, c) ? st.rules.rangeCost.sta : 0);
export const hitMinus = (st, pi, c) => (stretched(st, pi, c) ? st.rules.rangeCost.hit : 0);
