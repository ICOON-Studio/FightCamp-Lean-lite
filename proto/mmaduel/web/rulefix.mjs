// RULEFIX1 (S609, docs/RULECHECK1_RESULT.md): the page shows only what the player may know, and every no-effect says why.
// No rule here: every list and cost is the engine's own (odds.staCost, resolve.reactOptions, sig.mjs, answer2/a2.mjs).
//  A shownSta     - his breath as it was before the card now resolving, until that card is shown (Read, answer or resolved).
//  B offer        - see options.offerOptions; refusedWhy = why an answer the hidden card forbade did nothing (said after the reveal).
//  C answerWhy    - why an answer card in your hand cannot answer now (the NOT NOW line of the answer panel).
//  D fizzleExtra  - the taxed cost and whose card it was, for words.fizzleWhy (Control tax, knockdowns).
//  F emptyWhy     - a card that came up and did nothing (Study Him with Reads full, Recover Breath when fresh).
import { cardOf, staCost } from '../engine/v12/odds.mjs';
import { posOf, pinned, opp } from '../engine/v12/state.mjs';
import { coverLeft } from '../engine/v12/resolve.mjs';
import { sigRxCost, kindOf, meter } from '../engine/v15s/sig.mjs';
import { isGuard, breathOf } from '../engine/v15g/guard.mjs';
import * as G15 from '../engine/v15g/guard.mjs';
import * as A2 from '../engine/answer2/a2.mjs';
import { posNeed } from './options.mjs';

// A: the engine takes a card's breath before the Read / answer question (resolveSlot); the bar must not show it before the
// card is shown, or a Body Jab (8) and a Hook (7) in the same ? would read apart. viewer = the player (his own card is known).
export function shownSta(st, p, viewer = null) {
  const P = st.plan, f = st.f[p];
  if (!P || P.pi !== p || viewer === p) return f.sta;
  const s = P.cards.find((x) => x.resolved && !x.revealed && !x.fizzled);
  return s ? f.sta + (s.paid ?? staCost(st, p, cardOf(st, s.iid))) : f.sta;
}

// D: the breath a card costs p, read from the page's snapshot (snap() carries id, sw, legs, sigV): odds.staCost on a view
export function costShown(R, s, p, c) {
  const v = { rules: R, ground: s.ground, cage: s.cage, kd: s.kd, clinch: s.clinch, range: s.range,
    f: s.f.map((x, i) => ({ ...x, idx: i, arm: { switchDisc: !!x.sw } })) };
  return staCost(v, p, c);
}
export function fizzleExtra(R, s, p, c, human = null) {
  const cost = costShown(R, s, p, c), o = s.f[1 - p];
  const tax = cost > c.sta ? (o.sig === 'CONTROL' ? 'Control tax' : o.sig === 'CHOP' ? 'Chop' : s.f[p].limp ? 'limping' : null) : null;
  return { cost, tax, mine: human == null ? undefined : p === human };
}

// C: why answer card iid (held by d) cannot answer the card at slot k now - plain words, never blank
export function answerWhy(st, d, k, iid) {
  const rc = cardOf(st, iid), f = st.f[d], at = posOf(st, d), R = st.rules;
  if (f.token <= 0) return 'answer used';
  if (!rc.source_positions.includes(at)) return at === 'KNOCKED_DOWN' ? 'you are down' : posNeed(rc, at);
  if (rc.ranges.length && (at === 'STANDING' || at === 'CLINCH') && !rc.ranges.includes(at === 'CLINCH' ? 'CLOSE' : st.range)) return 'needs ' + rc.ranges.join(' or ').toLowerCase() + ' range';
  if (rc.retreat && pinned(st, d)) return 'back on the cage';
  if (rc.basic && !coverLeft(st, d)) return 'used up this round';
  if (G15.on(st) && rc.reaction.kind === 'GUARD' && !isGuard(st, rc)) return 'no Guard in these rules';
  if (G15.on(st) && f.sta < breathOf(st, rc)) return 'costs ' + breathOf(st, rc) + ' breath, you have ' + f.sta;
  const x = sigRxCost(st, d, rc);
  if (x > f.sta) return 'Chop: costs ' + (x - f.sta) + ' more breath than you have';
  const s = st.plan && st.plan.cards[k], c = s ? cardOf(st, s.iid) : null;
  if (rc.basic && s && s.revealed && c.kind === 'SUB' && kindOf(st, opp(d)) === 'THREAT' && R.thrNoCover && meter(st, opp(d)) >= R.thrMax) return 'his Submission threat is full';
  if (A2.on(st) && f.a2n) {
    if (R.answer2Read && !f.a2read) return 'a second answer needs a Read';
    if (R.answer2Chain && c && A2.chained(st, opp(d), c)) return 'no second answer on his chain';
    if (R.answer2Cost && f.sta < R.answer2Cost) return 'a second answer costs ' + R.answer2Cost + ' breath';
    if (R.answer2Basic && !rc.basic) return 'second answer: Basic Cover only';
  }
  return 'not now';
}
// C: every answer card d holds (hand + basics) that is not in offered, once per card, with its reason
export function heldOff(st, d, k, offered) {
  const have = new Set(offered.map((i) => st.inst[i])), seen = new Set(), out = [];
  for (const iid of st.f[d].hand.concat(st.f[d].basics)) {
    const rc = cardOf(st, iid);
    if (rc.kind !== 'REACTION' || have.has(rc.id) || seen.has(rc.id)) continue;
    seen.add(rc.id); out.push({ iid, id: rc.id, name: rc.name.replace(/ \(basic\)$/, ''), why: answerWhy(st, d, k, iid) });
  }
  return out;
}
// B: the player picked an answer the engine did not take (his hidden card forbade it) - said once his card is shown
export function refusedWhy(st, d, k, iid) {
  const rc = cardOf(st, iid), c = cardOf(st, st.plan.cards[k].iid), nm = rc.name.replace(/ \(basic\)$/, '');
  if (rc.basic && c.kind === 'SUB') return 'his Submission threat was full: ' + nm + ' cannot stop a submission';
  return nm + ': ' + answerWhy(st, d, k, iid);
}

// F: what a card that came up changed (before / after = snapshots of its man): null = it did something
// REVIEWFIX2 2 (REVIEW609: "no effect: already fresh" at 2 breath of 10): Recover Breath logs no event of its own, so the
// snapshot "after" it was the one taken BEFORE it (the card had worked: +3 breath). It did nothing only when it could do nothing:
// breath already full and no fatigue to take off (resolve.mjs: sta = min(maxSta, sta + amount), fat = max(0, fat - 1)). R = rules.
export function emptyWhy(c, b, a, R = null) {
  if (!c || !b || !a) return null;
  if (c.kind === 'RECOVERY' && b.sta >= (R && R.maxSta != null ? R.maxSta : Infinity) && !(b.fat > 0)) return 'no effect: already fresh';
  if (c.effect_id === 'STUDY' && a.reads === b.reads) return 'no effect: Reads already full';
  return null;
}
