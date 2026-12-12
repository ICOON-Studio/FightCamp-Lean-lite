// MMAWEB1: what the page offers and the numbers it shows - every list is the engine's own legality (checkPlan,
// reactOptions, the Read rule of resolveSlot) and every number is odds.mjs (oddsFor, contestOdds, reactionScore,
// attackForContest, staCost) on the engine's own projection. No second formula: check_web.mjs (b) and (c) prove it.
import { cloneState, pmod, opp, posOf, pinned, pressured } from '../engine/v12/state.mjs';
import { POS } from './words.mjs';
import { gripBlocked } from '../engine/wrestle0/wr.mjs'; // WRESTLE0B on TEST 2.1 (his yes, Q-S294-469): the grip rule's reason
import { cardOf, oddsFor, staCost, placeOK, reactionFits, reactionScore, attackForContest, contestOdds, rxOdds, blockFull, isBlock,
  familyOf, canPlay } from '../engine/v12/odds.mjs';
import { checkPlan, take, width } from '../engine/v12/turn.mjs';
import { resolveSlot, reactOptions } from '../engine/v12/resolve.mjs';
import { quickEV } from '../engine/v12/sim.mjs';
import { publicStrip, currentSlot } from '../engine/v12/view.mjs';
import { belief } from '../engine/v12/bots.mjs';
import { guardOf } from '../engine/v15g/guard.mjs';   // V15MIX1: the Guard answer (a pool, no contest)
import { sigOpts } from '../engine/v15s/sig.mjs';     // V15MIX1: the meters (a full-threat submission takes no Basic Cover)
import * as A2 from '../engine/answer2/a2.mjs';         // ANSWER3: a Read earns a second answer (resolveSlot's own filter)
import { placesOf } from './kdcost.mjs';                 // COMEBACK2: 2 places on the turn after a knockdown (TEST 1.5kd)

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
  // S617 (owner on Follow Down "ONLY IF STUDY HIM WORKS": "wtf is follow down doing here ?"): a card for a man who is DOWN names the
  // strike that would drop him, never the last card on the strip
  if (!P[0].kd !== !P[1].kd) for (let i = plan.length - 1; i >= 0; i--) {
    if (!projections(st, pi, plan.slice(0, i + 1))[0].kd !== !projections(st, pi, plan.slice(0, i))[0].kd) return { name: cardOf(st, plan[i].iid).name.replace(/ \(basic\)$/, ''), chance: null, drops: true };
  }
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
  if (planSlots(st, plan) + width(c) > placesOf(st, pi)) return placesOf(st, pi) < st.rules.slots ? 'knocked down: 2 places' : 'no slot left';
  if (c.once_round && f.onceRound.includes(c.id)) return 'once a round';
  if (c.once_fight && f.onceFight.includes(c.id)) return 'once a fight';
  // RULEFIX1 E: read it where the fight goes on (the success projection can end it: a KO ahead leaves no reason there)
  const PP = projections(st, pi, plan), p = PP.find((x) => !x.over) || PP[0], at = posOf(p, pi);
  if (p.over) return 'the strip can end the fight first';
  // REVIEWFIX1 D6: these reasons are read where the strip leaves you, so with cards on the strip they say so
  const r = whyPlace(p, pi, c, at);
  return r ? r + (plan.length && STRIP_MOVES.test(r) ? ' after strip' : '') : 'not now';
}
// REVIEWFIX1 D4: a card refused for where you are names what it needs, in the position box's own words
// (POS names; "you on top" / "he is on top"), never "from on top" while the box says "you on top".
const GROUND_POS = (x) => /_(TOP|BOTTOM)$/.test(x);
// the reasons a strip card can change (where you stand, the range, your breath) - only these get "after strip"
export const STRIP_MOVES = /^(needs (?!momentum|the cage|him knocked)|on the|not in|pass his|too tired|already)/;
const IN_GUARD = ['OPEN_GUARD', 'CLOSED_GUARD'];   // a card from half guard or better is "past his guard" seen from open / closed guard
export function posNeed(c, at) {
  const src = c.source_positions, g = src.some(GROUND_POS), s = src.includes('STANDING'), cl = src.includes('CLINCH');
  if (src.includes('OVER_DOWNED')) return 'needs him knocked down';
  if (src.includes('KNOCKED_DOWN')) return 'only when you are down';
  if (!g) return at === 'CLINCH' && s ? 'not in the clinch' : cl && !s ? 'needs the clinch' : 'on the feet only';
  if (!s && !cl && !GROUND_POS(at)) return 'on the ground only';
  const top = src.filter((x) => x.endsWith('_TOP')).map((x) => x.replace('_TOP', '')), bot = src.filter((x) => x.endsWith('_BOTTOM'));
  if (top.length && !bot.length && at.endsWith('_BOTTOM')) return 'needs you on top';
  if (bot.length && !top.length && at.endsWith('_TOP')) return 'needs you underneath';
  if (top.length && !top.some((x) => IN_GUARD.includes(x)) && /^(OPEN|CLOSED)_GUARD_TOP$/.test(at)) return 'pass his guard first';
  const names = [...new Set(src.filter(GROUND_POS).map((x) => (POS[x.replace(/_(TOP|BOTTOM)$/, '')] || x).toLowerCase()))];
  return 'needs ' + names.slice(0, 2).join(' or ') + (names.length > 2 ? ' or better' : '');
}
function whyPlace(p, pi, c, at) {
  if (!c.source_positions.includes(at)) return posNeed(c, at);
  const pl = p.clinch ? 'CLOSE' : p.range;
  if (c.ranges.length && (at === 'STANDING' || at === 'CLINCH') && !c.ranges.includes(pl)) return 'needs ' + c.ranges.join(' or ');
  if (p.rules.wr_pullNeedsGrip && gripBlocked(p, pi, c)) return 'needs a hand on him: step in first'; // the grip rule
  if (c.retreat && pinned(p, pi)) return 'back on the cage';
  if ((c.requires_status || []).includes('CAGE_PRESSURE') && !pressured(p, pi)) return 'needs the cage';
  if ((c.mom || 0) > p.f[pi].mom) return 'needs momentum';
  if (p.f[pi].sta < staCost(p, pi, c)) return 'too tired';
  if (c.kind === 'MOVE' && c.dir === 'CLOSER') return 'already close';
  if (c.kind === 'MOVE' && c.dir === 'AWAY') return 'already far';
  return null;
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
  const raw = reactOptions(st, d), c = k != null && st.plan && st.plan.cards[k] ? cardOf(st, st.plan.cards[k].iid) : null;
  let opts = c ? sigOpts(st, d, c, raw) : raw;
  if (A2.on(st) && opts.length) opts = A2.filter(st, d, opts, c); // ANSWER3: the second answer only after a Read (and the chain rule)
  for (const iid of opts) { const id = st.inst[iid]; if (!seen.has(id)) { seen.add(id); out.push(iid); } }
  return out;
}
// RULEFIX1 B: what the page OFFERS - built from public information only. While his card is hidden, an answer that his card
// alone would forbid (Basic Cover against a full-threat submission) is still offered: picked, it does nothing and says why
// once his card is shown (rulefix.refusedWhy). answerOptions stays the engine's own offer (the bots, check_web).
const HIDDEN = { kind: 'HIDDEN', family: null };
export function offerOptions(st, d, k) {
  const s = st.plan && st.plan.cards[k];
  if (!s || s.revealed || st.f[d].token <= 0) return answerOptions(st, d, k);
  const seen = new Set(), out = [];
  let opts = sigOpts(st, d, HIDDEN, reactOptions(st, d));
  if (A2.on(st) && opts.length) opts = A2.filter(st, d, opts, cardOf(st, s.iid));
  for (const iid of opts) { const id = st.inst[iid]; if (!seen.has(id)) { seen.add(id); out.push(iid); } }
  return out;
}
// V15MIX1: why Basic Cover is not offered at this slot (every no-effect says why), or null. RULEFIX1 B: only once his card
// is shown (a Read) - before that the message would name his hidden submission.
export function coverGone(st, d, k) {
  if (st.f[d].token <= 0 || !st.plan || !st.plan.cards[k] || !st.plan.cards[k].revealed) return null;
  if (A2.on(st) && A2.used(st, d) >= 1) return null; // ANSWER3: a second answer says its own why (answer3.mjs secondWhy)
  const raw = reactOptions(st, d), opts = answerOptions(st, d, k), bc = (l) => l.some((i) => st.inst[i] === 'basic_cover');
  return bc(raw) && !bc(opts) ? 'NO BASIC COVER: his Submission threat is full - only a real answer card stops this one' : null;
}
// ANSWER3: the engine's chain rule holds at slot k (his Combo chain has a link: no second answer here)
export const chainBlocks = (st, d, k) => !!(A2.on(st) && st.rules.answer2Chain && st.plan && st.plan.cards[k] && A2.chained(st, opp(d), cardOf(st, st.plan.cards[k].iid)));
export { publicStrip, currentSlot };
