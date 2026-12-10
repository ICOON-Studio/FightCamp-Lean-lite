// ANSWERROW1 (S610): REVIEW609's top 1-2 + the owner's two asks, as rule keys on top of LIVE 1.9 / TEST 2.0. Every key is absent in
// the rules files, so every default log stays byte-identical (check_answerrow1 F1). Hooks: v12/turn.mjs (checkPlan AP cap, endActivation
// hand limit + endTurn), v12/sim.mjs (enumeratePlans AP cap), v12/odds.mjs (attackScore), v12/resolve.mjs (special TIE_UP).
//   ansRow       N  AR: answer (REACTION) cards sit in a row of N places beside the hand: the hand limit counts only the other cards and
//                   never drops an answer; a (N+1)th answer asks its owner which to let go (bots: by their belief, runner letGo).
//   trade        {ap, put, draw}  TR: once a turn, for ap action points: put back up to put hand cards (bottom of the draw pile), then draw.
//   tieUp        1  BA's "underneath" card Tie Him Up: his ground strikes on his next turn are -1 to hit (content: answerrow1/load_ar1.mjs).
//   restBreath   N  RB: a turn with no attack card played gives +N breath at its end (on top of the start-of-turn recovery).
//   rangeSweet   1  RS: every strike has a best range (SWEET below): +1 to hit there, -1 at its other ranges (rangeCost's off-range price on top).
import { posOf, drawOne, logEv } from '../v12/state.mjs';

export const on = (st) => !!(st.rules.ansRow || st.rules.trade || st.rules.restBreath || st.rules.tieUp || st.rules.rangeSweet);
const cOf = (st, iid) => st.C[st.inst[iid]];
const isRx = (st, iid) => cOf(st, iid).kind === 'REACTION';
const isAtk = (c) => c.tell === 'ATTACK' && c.kind !== 'FEINT';

// ---- RS: the best range of each strike (docs/ANSWERROW1_RESULT.md "The range table" gives the sources). Ground strikes have no range.
export const SWEET = {
  jab: 'MID', basic_jab: 'MID', body_jab: 'MID', cross: 'MID', // straight punches land at full extension; jabs vanish closer in (Hristovski 2006)
  hook: 'CLOSE', short_knee: 'CLOSE', // hooks / uppercuts / knees stay at short distance (Hristovski 2006; Muay Thai clinch range)
  teep: 'LONG', long_jab_w: 'LONG', // the teep and the long jab are distance tools: they keep him at the end of the leg / the arm
  low_kick: 'MID', roundhouse: 'MID', spinning_back_kick: 'MID', // kicks land with the shin at kicking range, jammed up close
};
export function atkMod(st, pi, c) {
  const R = st.rules, f = st.f[pi];
  let m = 0;
  if (f.tied && c.family === 'GROUND_STRIKE') m -= 1; // BA tie-up
  if (R.rangeSweet && c.kind === 'STRIKE' && !st.ground && !st.kd) {
    const best = SWEET[c.id] || (c.ranges.length === 1 ? c.ranges[0] : null);
    if (best) m += (st.clinch ? 'CLOSE' : st.range) === best ? 1 : -1;
  }
  return m;
}

// ---- TR: the trade (checkPlan / enumeratePlans read apMinus)
export const apMinus = (st, pi) => (st.rules.trade && st.f[pi].traded === st.actNo ? st.rules.trade.ap : 0);
export function doTrade(st, pi, put) {
  const f = st.f[pi], T = st.rules.trade;
  if (!T || f.traded === st.actNo) return false;
  put = put.filter((iid) => f.hand.includes(iid) && !(st.rules.ansRow && isRx(st, iid))).slice(0, T.put);
  for (const iid of put) { f.hand.splice(f.hand.indexOf(iid), 1); f.draw.unshift(iid); } // put back BEFORE the draw (bottom of the pile)
  let n = 0;
  for (let i = 0; i < T.draw; i++) if (drawOne(st, f)) n++;
  f.traded = st.actNo;
  logEv(st, 'TRADE', { p: pi, put: put.map((i) => st.inst[i]).join(','), n });
  return true;
}

// ---- BA: Tie Him Up (resolve.mjs special)
export function tieUp(st, a) { st.f[1 - a].tied = 1; st.f[a].arm.tieUp = true; logEv(st, 'TIE_UP', { p: a }); }

// ---- the hand limit (AR) and the end of a turn
// the keep value of a hand card (turn.mjs defaultDiscard's, answers left out: they are in the row)
function keepV(st, f, iid, seen) {
  const c = cOf(st, iid), n = (seen[c.kind] = (seen[c.kind] || 0) + 1);
  if (c.kind === 'STRIKE') return 1 + c.dmg;
  if (['TAKEDOWN', 'PULL_GUARD', 'GROUND', 'SUB', 'FOLLOW', 'CLINCH'].includes(c.kind)) return Math.max(f.s.wrestling, f.s.grappling) >= 4 ? 5 : 1.2;
  if (c.kind === 'ESCAPE' || c.kind === 'STANDUP') return 3;
  if (c.kind === 'MOVE' || c.kind === 'CAGE') return n <= 1 ? 2.5 : 0.8;
  return n <= 1 ? 2 : 0.7;
}
export function handDiscard(st, pi) {
  const f = st.f[pi], seen = {};
  let worst = null, wv = Infinity;
  for (const iid of f.hand) { if (isRx(st, iid)) continue; const v = keepV(st, f, iid, seen); if (v < wv) { wv = v; worst = iid; } }
  return worst;
}
// fit of an answer card against a card (narrow: a specialist answers only its first family; Basic Cover is not in the hand)
const famsOf = (c) => (!c.attack_family ? [] : typeof c.attack_family === 'object' ? Object.values(c.attack_family) : [c.attack_family]);
export function fitCount(st, pi, rc) {
  const A = Object.keys(rc.reaction.answers), fams = st.rules.narrow ? A.slice(0, 1) : A;
  let n = 0;
  for (const id of st.decks[1 - pi]) { const c = st.C[id]; if (isAtk(c) && famsOf(c).some((x) => fams.includes(x))) n++; }
  return n + (rc.source_positions.includes(posOf(st, pi)) ? 0.5 : 0);
}
// the default choice of the answer to let go (the bots' own choice comes from the runner's letGo, by their belief)
export function letGoDefault(st, pi, rx) {
  let worst = rx[0], wv = Infinity;
  for (const iid of rx) { const v = fitCount(st, pi, cOf(st, iid)); if (v < wv) { wv = v; worst = iid; } }
  return worst;
}
export function handLimit(st, a, ctl) {
  const f = st.f[a], R = st.rules;
  for (;;) { // the row: at most ansRow answers; the owner lets one go
    const rx = f.hand.filter((i) => isRx(st, i));
    if (rx.length <= R.ansRow) break;
    let pick = ctl && ctl[a].letGo ? ctl[a].letGo(st, a, rx) : null;
    if (!rx.includes(pick)) pick = letGoDefault(st, a, rx);
    f.discard.push(f.hand.splice(f.hand.indexOf(pick), 1)[0]);
    logEv(st, 'DROP', { p: a, card: st.inst[pick], from: 'row' });
  }
  while (f.hand.filter((i) => !isRx(st, i)).length > R.handLimit) { // the hand: never an answer
    const pick = handDiscard(st, a);
    f.discard.push(f.hand.splice(f.hand.indexOf(pick), 1)[0]);
    logEv(st, 'DROP', { p: a, card: st.inst[pick], from: 'hand' });
  }
}
export function endTurn(st, a) {
  const f = st.f[a], R = st.rules;
  if (R.restBreath && !(st.plan && st.plan.cards.some((s) => isAtk(cOf(st, s.iid))))) {
    const b = Math.min(R.maxSta, f.sta + R.restBreath) - f.sta;
    f.sta += b;
    logEv(st, 'REST', { p: a, b });
  }
  if (f.tied) f.tied = 0; // the tie-up lasts his one turn
}
