// COMEBACK1 "sandbag" plans for the grid (the brief: does any plan trail on purpose to light the chance?). A sandbag plays
// nothing (an empty strip) while his chance is not lit and not spent - he takes the beating to get behind - and defends as
// named; once the chance is lit (or spent) he plays as named.
//   SANDBAG/FIRST  - then HEAD/FIRST/rec4 (the fixed head-hunter, answers the first attack blind)
//   SANDBAG/LOOK   - then LOOKAHEAD (the thinking bot), with LOOKAHEAD's defence all bout
import { makeLookahead } from '../v12/bots.mjs';
export const SANDBAG_PLANS = ['SANDBAG/FIRST', 'SANDBAG/LOOK'];
export function makeSandbag(name, seed, parse) {
  const then = name === 'SANDBAG/LOOK' ? makeLookahead(seed) : parse('HEAD/FIRST/rec4');
  const lit = (st, pi) => { const cb = st.f[pi].cb; return !cb || cb.armed || cb.used > 0; };
  return { name, commit: (st, pi) => (lit(st, pi) ? then.commit(st, pi) : []), read: then.read, react: then.react };
}
