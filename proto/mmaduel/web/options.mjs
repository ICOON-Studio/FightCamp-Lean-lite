// MMAWEB1: what the page offers and the numbers it shows - every list is the engine's own legality (checkPlan,
// reactOptions, the Read rule of resolveSlot) and every number is odds.mjs (oddsFor, contestOdds, reactionScore,
// attackForContest, staCost) on the engine's own projection. No second formula: check_web.mjs (b) and (c) prove it.
import { cloneState, pmod, opp, posOf, pinned, pressured } from '../engine/v12/state.mjs';
import { cardOf, oddsFor, staCost, placeOK, reactionFits, reactionScore, attackForContest, contestOdds, rxOdds, blockFull, isBlock,
  familyOf, canPlay } from '../engine/v12/odds.mjs';
import { checkPlan, take, width } from '../engine/v12/turn.mjs';
import { resolveSlot, reactOptions } from '../engine/v12/resolve.mjs';
import { quickEV } from '../engine/v12/sim.mjs';
import { publicStrip, currentSlot } from '../engine/v12/view.mjs';
import { belief } from '../engine/v12/bots.mjs';
import { guardOf } from '../engine/v15g/guard.mjs';   // V15MIX1: the Guard answer (a pool, no contest)
import { sigOpts } from '../engine/v15s/sig.mjs';     // V15MIX1: the meters (a full-threat submission takes no Basic Cover)

// The two projections checkPlan walks (every roll succeeds / every roll fails), after the cards already on the strip.
export function projections(st, pi, plan) {
  return ['success', 'fail'].map((force) => {
    const p = cloneState(st); p.force = force; p.plan = { pi, cards: [] };
    for (let i = 0; i < plan.length && !p.over; i++) {
      const c = cardOf(p, plan[i].iid);
      take(p.f[pi], c, plan[i].iid);
      p.plan.cards.push({ iid: plan[i].iid, zone: plan[i].zone, tell: c.tell, timing: c.timing, start: 0, width: width(c) });
      resolveSlot(p, null, i);
    }
    return p;
  });
}
export const planAP = (st, plan) => plan.reduce((n, x) => n + cardOf(st, x.iid).ap, 0);
export const planSlots = (st, plan) => plan.reduce((n, x) => n + width(cardOf(st, x.iid)), 0);

// Where the player clicks for a card: his head / body / legs, the floor (steps), or yourself (set-ups, escapes, breath).
export function targetOf(c, zone) {
  if (c.kind === 'STRIKE') return zone === 'LEGS' ? 'legs' : zone === 'BODY' ? 'body' : 'head';
  if (c.kind === 'FEINT') return 'head';
  if (c.kind === 'TAKEDOWN') return c.id === 'bodylock_throw' ? 'body' : 'legs';
  if (c.kind === 'SUB') return c.id === 'armbar' ? 'body' : 'head';
  if (['CLINCH', 'PULL_GUARD', 'GROUND', 'FOLLOW', 'CAGE'].includes(c.kind)) return 'body';
  if (c.kind === 'MOVE' || c.kind === 'DISENGAGE') return 'floor';
  return 'self';
}

// The numbers of one card at the moment it would resolve (the success projection, as the bots read it; the fail one
// when the card is legal only there - the commit rule).
export function cardNumbers(st, pi, plan, iid, zone, P = projections(st, pi, plan)) {
  const c = cardOf(st, iid);
  const base = !P[0].over && canPlay(P[0], pi, c) ? P[0] : P[1];
  const q = cloneState(base); take(q.f[pi], c, iid);
  const od = oddsFor(q, pi, c, zone), f = q.f[pi];
  const out = { sta: staCost(q, pi, c), mom: c.mom || 0, ap: c.ap, ev: quickEV(q, pi, c, zone) };
  if (c.kind === 'STRIKE') {
    out.hit = od.hit; out.crit = od.crit;
    out.dmg = Math.max(0, c.dmg + pmod(f.s.power) + (c.combo_bonus && f.combo >= 1 ? c.combo_bonus : 0));
    out.critDmg = out.dmg + 2;
  } else if (od && od.chance != null) out.chance = od.chance;
  return out;
}

// Every card + target the player may add to his strip now (each one passes checkPlan with the cards already on it).
export function planOptions(st, pi, plan) {
  const f = st.f[pi], used = new Set(plan.map((x) => x.iid)), seen = new Set(), out = [];
  const P = projections(st, pi, plan);
  for (const iid of f.hand.concat(f.basics)) {
    const c = cardOf(st, iid);
    if (used.has(iid) || c.kind === 'REACTION' || seen.has(c.id)) continue;
    let any = false;
    for (const zone of c.zones.length ? c.zones : [null]) {
      if (checkPlan(st, pi, plan.concat([{ iid, zone }])) !== null) continue;
      // S607 (owner: "why i have option to standup from standing position ?"): the engine calls any card legal after a strip card
      // that could end the fight (a finished bout accepts anything). Offer a later card only if a projection where the fight
      // goes on can play it.
      if (plan.length && !P.some((p) => !p.over && canPlay(p, pi, c))) continue;
      any = true;
      out.push({ iid, id: c.id, card: c, zone, target: targetOf(c, zone), n: cardNumbers(st, pi, plan, iid, zone, P), ifWorks: relyOn(st, pi, plan, c, P) });
    }
    if (any) seen.add(c.id);
  }
  return out;
}
// S606 (owner: "how can i low kick him while being on the ground ?"): a card legal only if an earlier card on the strip
// works (the success projection) says so. It names the last strip card whose success / failure leaves him in different
// places, with that card's chance. Legality is unchanged (checkPlan); this only labels it. If that card fails, this one fizzles.
export function relyOn(st, pi, plan, c, P = projections(st, pi, plan)) {
  if (!plan.length || P[1].over || canPlay(P[1], pi, c) || P[0].over || !canPlay(P[0], pi, c)) return null;
  for (let i = plan.length - 1; i >= 0; i--) {
    const Q = projections(st, pi, plan.slice(0, i + 1));
    if (posOf(Q[0], pi) !== posOf(Q[1], pi) || Q[0].range !== Q[1].range || !!Q[0].clinch !== !!Q[1].clinch) {
      const pc = cardOf(st, plan[i].iid), n = cardNumbers(st, pi, plan.slice(0, i), plan[i].iid, plan[i].zone);
      return { name: pc.name.replace(/ \(basic\)$/, ''), chance: n.chance != null ? n.chance : n.hit };
    }
  }
  const pc = cardOf(st, plan[plan.length - 1].iid);
  return { name: pc.name.replace(/ \(basic\)$/, ''), chance: null };
}
// The player's pick for a target: the options there, the one the bots' own value (quickEV less stamina) rates best first.
export function forTarget(opts, target) {
  return opts.filter((o) => o.target === target).sort((a, b) => (b.n.ev - 0.25 * b.n.sta) - (a.n.ev - 0.25 * a.n.sta));
}
// S607 HINT button: with hints off a target's cards are listed in a plain order (cheapest first, then by name) so the list
// suggests nothing; hints on = forTarget (the bots' best first). bestFor: the card the HINT names.
export function plainFor(opts, target) {
  return opts.filter((o) => o.target === target).sort((a, b) => (a.card.ap - b.card.ap) || (a.n.sta - b.n.sta) || a.card.name.localeCompare(b.card.name) || String(a.zone).localeCompare(String(b.zone)));
}
export const targetOpts = (opts, target, hints) => (hints ? forTarget(opts, target) : plainFor(opts, target));
export const bestFor = (opts, target) => forTarget(opts, target)[0] || null;
// Keep a plan legal after a card was taken out or swapped: drop each later card that no longer passes.
export function repair(st, pi, plan) {
  const out = [];
  for (const x of plan) if (checkPlan(st, pi, out.concat([x])) === null) out.push(x);
  return out;
}

// Why a card in the hand cannot go on the strip now - two or three plain words.
export function whyNot(st, pi, plan, iid) {
  const c = cardOf(st, iid), f = st.f[pi];
  if (c.kind === 'REACTION') return 'his turn only';
  if (plan.some((x) => x.iid === iid)) return 'on the strip';
  if (planAP(st, plan) + c.ap > st.rules.ap) return 'no points left';
  if (planSlots(st, plan) + width(c) > st.rules.slots) return 'no slot left';
  if (c.once_round && f.onceRound.includes(c.id)) return 'once a round';
  if (c.once_fight && f.onceFight.includes(c.id)) return 'once a fight';
  const p = projections(st, pi, plan)[0], at = posOf(p, pi);
  if (!c.source_positions.includes(at)) {
    const g = c.source_positions.some((x) => x.includes('_TOP') || x.includes('_BOTTOM')), s = c.source_positions.includes('STANDING');
    return s && !g ? 'on the feet only' : g && !s ? (c.source_positions.every((x) => x.endsWith('_TOP')) ? 'from on top' : 'on the ground') : 'not from here';
  }
  const pl = p.clinch ? 'CLOSE' : p.range;
  if (c.ranges.length && (at === 'STANDING' || at === 'CLINCH') && !c.ranges.includes(pl)) return 'needs ' + c.ranges.join(' or ');
  if (c.retreat && pinned(p, pi)) return 'back on the cage';
  if ((c.requires_status || []).includes('CAGE_PRESSURE') && !pressured(p, pi)) return 'needs the cage';
  if ((c.mom || 0) > p.f[pi].mom) return 'needs momentum';
  if (p.f[pi].sta < staCost(p, pi, c)) return 'too tired';
  if (c.kind === 'MOVE' && c.dir === 'CLOSER') return 'already close';
  if (c.kind === 'MOVE' && c.dir === 'AWAY') return 'already far';
  return 'not now';
}

// ---- his turn: the Read and the answer
// The slots a Read may uncover now: the card resolving now or a later one, not uncovered yet (resolveSlot's rule).
export function readOptions(st, d, k) {
  if (st.f[d].reads <= 0) return [];
  const out = [];
  st.plan.cards.forEach((s, j) => { if (j >= k && !s.revealed) out.push(s.start); });
  return out;
}
// What the contest of reaction rc against the card now resolving looks like (FULL / PARTIAL / FAIL) - known card only.
export function contestView(st, d, k, rcIid) {
  const a = opp(d), s = st.plan.cards[k], c = cardOf(st, s.iid), rc = cardOf(st, rcIid), zone = s.zone;
  const g = guardOf(st, rc);   // V15MIX1: a Guard is no contest - it puts a pool on you for his whole turn
  if (g) return { guard: g.n, perHit: st.rules.guardPerHit || 0, ctrl: st.rules.guardCtrl || 0, fit: true, full: 0, partial: 0, fail: 0, fam: familyOf(c, zone) };
  const fit = reactionFits(st, rc, c, zone);
  if (fit == null) return { fit: false, full: 0, partial: 0, fail: 100, fam: familyOf(c, zone) };
  const sure = !!st.rules.readStakes && !!s.readBy && !(st.rules.stakesSpecOnly && rc.basic);
  if (sure) return { fit: true, sure: true, full: 100, partial: 0, fail: 0, back: st.rules.readStakes };
  const m = reactionScore(st, d, rc, c, zone) - attackForContest(st, a, c);
  const o = st.rules.coverCap ? rxOdds(st, rc, m) : contestOdds(m);
  return { fit: true, sure: false, ...o, back: !rc.basic && st.rules.specCounter ? st.rules.specCounter : 0 };
}
// What a FULL / PARTIAL of rc does to that kind of card (numbers from the card + blockFull).
export function answerEffect(st, d, rcIid, c) {
  const rc = cardOf(st, rcIid), R = rc.reaction;
  if (c && c.kind !== 'STRIKE') return { full: 'stopped', partial: '-12% to him' };
  if (isBlock(rc)) return { full: '-' + blockFull(st, d, rc) + ' dmg', partial: '-' + (R.partial || 0) + ' dmg' };
  return { full: 'no hit', partial: '-' + (R.partial || 0) + ' dmg' };
}
// A hidden card: the share of what he may hold here (public decklist, piles and history - the bots' own belief) that
// this answer fits, and the FULL chance over that belief.
export function blindView(st, d, k, rcIid) {
  const a = opp(d), t = currentSlot(st, k), info = publicStrip(st)[t], rc = cardOf(st, rcIid);
  const g = guardOf(st, rc);
  if (g) { let n = 0; st.plan.cards.forEach((x, j) => { if (j >= k && x.tell === 'ATTACK') n++; }); return { guard: g.n, perHit: st.rules.guardPerHit || 0, ctrl: st.rules.guardCtrl || 0, attacks: n }; }
  const B = belief(st, a, info, st.decks[a]);
  let fit = 0, full = 0;
  for (const b of B) {
    if (reactionFits(st, rc, b.c, b.z) == null) continue;
    fit += b.w;
    const m = reactionScore(st, d, rc, b.c, b.z) - attackForContest(st, a, b.c);
    full += b.w * (st.rules.coverCap ? rxOdds(st, rc, m) : contestOdds(m)).full;
  }
  return { fit: Math.round(100 * fit), full: Math.round(full) };
}
// The answers the engine will offer at this slot (reactOptions with the token), one per card id.
// V15MIX1: with k, the engine's own filter of resolveSlot (sigOpts: no Basic Cover against a full-threat submission).
export function answerOptions(st, d, k = null) {
  if (st.f[d].token <= 0) return [];
  const seen = new Set(), out = [];
  const raw = reactOptions(st, d), opts = k != null && st.plan && st.plan.cards[k] ? sigOpts(st, d, cardOf(st, st.plan.cards[k].iid), raw) : raw;
  for (const iid of opts) { const id = st.inst[iid]; if (!seen.has(id)) { seen.add(id); out.push(iid); } }
  return out;
}
// V15MIX1: why Basic Cover is not offered at this slot (every no-effect says why), or null
export function coverGone(st, d, k) {
  if (st.f[d].token <= 0 || !st.plan || !st.plan.cards[k]) return null;
  const raw = reactOptions(st, d), opts = answerOptions(st, d, k), bc = (l) => l.some((i) => st.inst[i] === 'basic_cover');
  return bc(raw) && !bc(opts) ? 'NO BASIC COVER: his Submission threat is full - only a real answer card stops this one' : null;
}
export { publicStrip, currentSlot };
