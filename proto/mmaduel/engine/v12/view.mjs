// v1.2 (MMACORE3): v11 view unchanged - basic actions are public rules, so a revealed basic is never counted as a card out.
// What a defender may see (4.1, 15.2, test 49): per-slot tells, revealed cards, the public history. Never the hand or an
// unrevealed card. Bots read the plan ONLY through this view.
import { cardOf } from './odds.mjs';

// TOURNEY1 BANDK (rules.tellBand 'kind'): the ? says only STRIKE (a strike or a feint, which looks like one) or GRAPPLE
// S610 BANDFIX (owner: "why is it shown that it is grapple attack ?"): a movement attack (Cage Cut, family MOVEMENT) is a push,
// not a grapple - it said GRAPPLE and a sprawl does not answer it.
// GROUNDLADDER1 (owner Q-S294-454 "Yes, ladder + words"; rules.tellGround, off by default): a grapple attack names its kind -
// SUBMIT (a submission), PASS (a position climb: guard / half-guard pass, advance, take the back, sweep, close guard, follow
// down), TAKEDOWN (a takedown, a throw, Pull Guard). Read from the content (kind, attack_family). The clinch entry stays GRAPPLE.
export const groundWord = (c) => (c.kind === 'SUB' ? 'SUBMIT' : c.attack_family === 'POSITION_ADVANCE' ? 'PASS' : c.kind === 'TAKEDOWN' || c.kind === 'PULL_GUARD' ? 'TAKEDOWN' : 'GRAPPLE');
export const kindBand = (c, rules = null) => (c.kind === 'STRIKE' || c.kind === 'FEINT' ? 'STRIKE' : c.family === 'MOVEMENT' ? 'PUSH' : rules && rules.tellGround ? groundWord(c) : 'GRAPPLE');
export function publicStrip(st) {
  const P = st.plan, out = [null, null, null, null];
  if (!P) return out;
  P.cards.forEach((s, j) => {
    for (let x = s.start; x < s.start + s.width && x < 4; x++) {
      out[x] = { tell: s.tell, timing: s.timing, resolved: s.resolved, card: s.revealed ? st.inst[s.iid] : null, zone: s.revealed ? s.zone : null, head: x === s.start && s.revealed ? true : null };
      if (st.rules.clinchBand && st.cl && st.cl.bandHide && s.tell === 'ATTACK' && !s.revealed) { /* CLINCH1B: a turn begun in the clinch - its ? says ATTACK only (fixed at the turn start: critic B) */ }
      else if (st.rules.tellBand === 'kind' && s.tell === 'ATTACK') out[x].band = kindBand(cardOf(st, s.iid), st.rules); // TOURNEY1 BANDK: strike or grapple only
      else if (st.rules.tellBand && s.tell === 'ATTACK') out[x].band = s.zone || 'GRAPPLE'; // MMACORE4 TELLBAND: the target band is public
      if (st.rules.tellHide) out[x].timing = null; // MMACORE4 TELLHIDE: the ? shows attack or not, never the timing class
      if (s.seenShown && s.revealed) out[x].seen = true; // RULEIDEAS1 D: shown face up by Seen it (not a Read)
    }
  });
  return out;
}
// The slot where the card now resolving starts (the defender sees which slot is active).
export const currentSlot = (st, k) => st.plan.cards[k].start;
// The current card's identity if it has been read (the defender earned it), else null.
export const readCard = (st, k) => (st.plan.cards[k].revealed ? { id: st.inst[st.plan.cards[k].iid], zone: st.plan.cards[k].zone } : null);
// Public counts: copies of each card id the attacker cannot be holding (discard, cooldown, exhaust, revealed this plan).
export function knownOut(st, pi) {
  const f = st.f[pi], out = {};
  const add = (iid) => { if (f.basics && f.basics.includes(iid)) return; const id = st.inst[iid]; out[id] = (out[id] || 0) + 1; };
  f.discard.forEach(add); f.cooldown.forEach((c) => add(c.iid)); f.exhaust.forEach(add);
  if (st.plan && st.plan.pi === pi) for (const s of st.plan.cards) if (s.revealed && !s.resolved) add(s.iid);
  return out;
}
export const handIds = (st, pi) => st.f[pi].hand.map((i) => st.inst[i]);
export { cardOf };
export { counters, seenOf } from '../ruleideas1/ri.mjs'; // RULEIDEAS1: the kept counters (A) and the seen list (D) are public
