// RULEIDEAS1 (S614): four of the owner's rule ideas, each behind its OWN key, all off by default (no key = the engine as it was):
//   A keptCounters  his 9 "Every 3rd punch that lands, counted across turns and shown": Pressure Wave, Read the Tape, Chop Down and
//                   Rib Tax become counters KEPT across his turns once the card is played (shown: COUNTER / COUNTER_PAY in the log,
//                   counters() for the view). Each fills on the same events as today, pays once when full, then starts again.
//                   Value: true (today's sizes) or { pw, tape, chop, rib } = the fill sizes.
//   B pairReturns   his 13 "Jab and Cross come back to hand": an uncommon a fighter (content_ri.json) returns one copy of each card of
//                   his pair from the discard to the hand (effect PAIR_RETURN; 1 point, once a turn). The key only switches the cards on.
//   C corner        his 3: at each bell each man picks ONE - WATER (+2 breath, 1 more fatigue off), ADVICE (+1 Read, cap readsMax),
//                   GAME PLAN (one card of his choice from his deck to his hand). ctl[p].corner(st, p) picks; else the state evaluator.
//                   Value: true or { water, fat, advice } sizes.
//   D seenIt        his 4: a card that LANDED on you UNANSWERED this round shows face up if he plays it again in the same round (the
//                   exact card and target, as after a Read, but it is not a Read: no sure stop, no second answer). Reset at the bell.
// Measurement-only key riTally: today's (key off) fires of the four counter cards are tallied in st.riT, never logged.
import { opp, logEv, drawOne } from '../v12/state.mjs';

const KC = { PRESSURE_WAVE: 'pw', TAPE: 'tape', CHOP_DOWN: 'chop', RIB_TAX: 'rib' };
export const KC_SIZE = { pw: 2, tape: 2, chop: 2, rib: 3 }; // today's sizes (inside one turn / one round)
const size = (st, k) => { const v = st.rules.keptCounters; return (v && typeof v === 'object' && v[k]) || KC_SIZE[k]; };
const ri = (f) => f.ri || (f.ri = { kc: {}, pwHold: null });
export const cloneRi = (x) => (x ? { kc: { ...x.kc }, pwHold: x.pwHold && { ...x.pwHold } } : x);
export const cloneSt = (x) => (x ? { seen: [x.seen[0].slice(), x.seen[1].slice()] } : x);

// ---- tallies (riTally, the measurement only; nothing here changes play)
export function tally(st, p, what) {
  if (!st.rules.riTally || !st.log) return; // the real bout only (the bots' copies run without a log)
  const t = st.riT || (st.riT = {});
  const k = p + ':' + what;
  t[k] = (t[k] || 0) + 1;
}

// today's fires (key off, riTally): called just before resolve.strike counts the hit / in special before the card arms
export function todayStrike(st, a, c, zone, dmg) {
  const f = st.f[a];
  if (f.arm.pw && c.family === 'PUNCH' && f.punches === 1) tally(st, a, 'fire_pw');
  if (f.arm.chop && zone === 'LEGS' && f.legHits === 1) tally(st, a, 'fire_chop');
  if (f.roundArm.rib && zone === 'BODY' && dmg > 0 && f.bodyRound + dmg >= 3) tally(st, a, 'fire_rib');
}
export function todaySpecial(st, a, c) {
  const f = st.f[a], k = KC[c.effect_id];
  if (!k) return;
  tally(st, a, 'arm_' + k);
  if ((k === 'pw' && f.punches >= 2) || (k === 'chop' && f.legHits >= 2) || (k === 'rib' && f.bodyRound >= 3)) tally(st, a, 'fire_' + k);
}

// ---- A: kept counters
export const kept = (st, c) => !!st.rules.keptCounters && !!KC[c.effect_id];
export function armKept(st, a, c) {
  const k = KC[c.effect_id], f = st.f[a], r = ri(f);
  if (r.kc[k] == null) { r.kc[k] = 0; logEv(st, 'COUNTER', { p: a, kind: k, v: 0, at: size(st, k) }); }
  tally(st, a, 'arm_' + k);
}
function fill(st, a, k, n) {
  const f = st.f[a], r = f.ri;
  if (!r || r.kc[k] == null || n <= 0) return;
  r.kc[k] += n;
  const at = size(st, k);
  if (r.kc[k] >= at) {
    r.kc[k] = 0;
    logEv(st, 'COUNTER_PAY', { p: a, kind: k });
    tally(st, a, 'fire_' + k);
    pay(st, a, k);
  }
  logEv(st, 'COUNTER', { p: a, kind: k, v: r.kc[k], at });
}
function pay(st, a, k) {
  const f = st.f[a], o = st.f[opp(a)];
  if (k === 'pw') { f.arm.pwReady = true; f.arm.pwDmg = true; }
  else if (k === 'tape') {
    if (st.force) return; // a commit projection draws nothing: a card drawn mid-turn is not his to plan with
    let n = 0; while (n < 2 && f.bonusDrawn < 2) { if (!drawOne(st, f)) break; f.bonusDrawn++; n++; }
  } else if (k === 'chop') o.chop = 2;
  else if (k === 'rib') o.ribPen = 1;
}
// a strike that landed (called from resolve.strike after the damage): the same events as today's cards
export function landed(st, a, c, zone, dmg) {
  const f = st.f[a];
  if (!f.ri) return;
  if (c.family === 'PUNCH') fill(st, a, 'pw', 1);
  fill(st, a, 'tape', 1);
  if (zone === 'LEGS') fill(st, a, 'chop', 1);
  if (zone === 'BODY' && dmg > 0) fill(st, a, 'rib', dmg);
}
// the punch bonus is kept across his turns too (f.arm is cleared at each turn start)
export function turnStart(st, a) {
  const f = st.f[a];
  if (f.ri && f.ri.pwHold) { if (f.ri.pwHold.r) f.arm.pwReady = true; if (f.ri.pwHold.d) f.arm.pwDmg = true; f.ri.pwHold = null; }
}
export function turnEnd(st, a) {
  const f = st.f[a];
  if (f.ri && (f.arm.pwReady || f.arm.pwDmg)) f.ri.pwHold = { r: !!f.arm.pwReady, d: !!f.arm.pwDmg };
}
// the bots' value of his kept counters (sim_ri.mjs): each armed counter is worth what it pays per fill times the fills left in the
// bout (about one more fill a round), the part already filled counted pro rata; a held punch bonus is worth the bonus
const KV = { pw: 1.4, tape: 0.6, chop: 1.0, rib: 0.4 };
export function keptValue(st, p) {
  const r = st.f[p].ri;
  if (!r) return 0;
  const left = Math.max(0.5, st.rules.rounds - st.round + 0.5);
  let v = 0;
  for (const [k, n] of Object.entries(r.kc)) v += KV[k] * (left + n / size(st, k));
  if (r.pwHold) v += KV.pw;
  return v;
}
export function counters(st, p) {
  const r = st.f[p].ri;
  return r ? Object.entries(r.kc).map(([kind, v]) => ({ kind, v, at: size(st, kind) })) : [];
}

// ---- B: pair returns
export function pairReturn(st, a, c) {
  const f = st.f[a], got = [];
  if (st.force) return; // a commit projection: a card returned mid-turn is not his to plan with (the turn's strip is already laid)
  for (const id of c.pair || []) {
    const i = f.discard.findIndex((x) => st.inst[x] === id);
    if (i >= 0) { const iid = f.discard.splice(i, 1)[0]; f.hand.push(iid); got.push(id); }
  }
  logEv(st, 'PAIR_RETURN', { p: a, card: c.id, got: got.join(',') });
}

// ---- C: the corner at the bell
export const PICKS = ['WATER', 'ADVICE', 'PLAN'];
const csize = (st, k, d) => { const v = st.rules.corner; return v && typeof v === 'object' && v[k] != null ? v[k] : d; };
// the card a man fetches with GAME PLAN: the one his own hand needs most (answers first while he holds fewer than 2, then his best
// attack for his style); from the draw pile, else the discard
export function planPick(st, p) {
  const f = st.f[p], pool = f.draw.length ? f.draw : f.discard;
  if (!pool.length) return null;
  let rx = 0; for (const i of f.hand) if (st.C[st.inst[i]].kind === 'REACTION') rx++;
  const grap = Math.max(f.s.wrestling, f.s.grappling) >= 4;
  let best = null, bv = -Infinity;
  for (const i of pool) {
    const c = st.C[st.inst[i]];
    const v = c.kind === 'REACTION' ? (rx < 2 ? 6 : 1) : c.kind === 'STRIKE' ? 1 + c.dmg / Math.max(1, c.ap) : ['TAKEDOWN', 'SUB', 'GROUND', 'PULL_GUARD'].includes(c.kind) ? (grap ? 5 : 1) : c.kind === 'RECOVERY' ? (f.sta <= 4 ? 4 : 1) : 0.5;
    if (v > bv || (v === bv && st.inst[i] < st.inst[best])) { bv = v; best = i; }
  }
  return best;
}
// the one-line evaluator a pick (the bots' corner; reads = false for a bot that never Reads)
export function cornerValues(st, p, reads = true) {
  const f = st.f[p], R = st.rules, w = csize(st, 'water', 2), wf = csize(st, 'fat', 1), ad = csize(st, 'advice', 1);
  const sta2 = Math.min(R.maxSta, f.sta + w);
  const WATER = 0.5 * (Math.min(6, sta2) - Math.min(6, f.sta)) + 0.15 * (Math.max(6, sta2) - Math.max(6, f.sta)) + 1.2 * Math.min(wf, f.fat);
  const ADVICE = reads && f.reads < R.readsMax ? 0.9 * Math.min(ad, R.readsMax - f.reads) + (f.reads === 0 ? 0.4 : 0) : 0;
  const pk = planPick(st, p);
  const PLAN = pk == null ? 0 : 0.3 + 0.12 * cardWorth(st, p, pk);
  return { WATER, ADVICE, PLAN };
}
function cardWorth(st, p, iid) {
  const f = st.f[p], c = st.C[st.inst[iid]];
  let rx = 0; for (const i of f.hand) if (st.C[st.inst[i]].kind === 'REACTION') rx++;
  if (c.kind === 'REACTION') return rx < 2 ? 6 : 1;
  if (c.kind === 'STRIKE') return 1 + c.dmg;
  if (['TAKEDOWN', 'SUB', 'GROUND', 'PULL_GUARD'].includes(c.kind)) return Math.max(f.s.wrestling, f.s.grappling) >= 4 ? 5 : 1;
  return 1;
}
export function statePick(st, p, reads = true) {
  const v = cornerValues(st, p, reads);
  let best = 'WATER';
  for (const k of PICKS) if (v[k] > v[best]) best = k;
  return best;
}
export function applyPick(st, p, pick) {
  const f = st.f[p], R = st.rules;
  if (pick === 'WATER') { f.sta = Math.min(R.maxSta, f.sta + csize(st, 'water', 2)); f.fat = Math.max(0, f.fat - csize(st, 'fat', 1)); }
  else if (pick === 'ADVICE') f.reads = Math.min(R.readsMax, f.reads + csize(st, 'advice', 1));
  else if (pick === 'PLAN') {
    const i = planPick(st, p);
    if (i != null) { const pool = f.draw.includes(i) ? f.draw : f.discard; pool.splice(pool.indexOf(i), 1); f.hand.push(i); }
    logEv(st, 'CORNER_CARD', { p, card: i == null ? null : st.inst[i] });
  }
  logEv(st, 'CORNER', { p, pick, sta: f.sta, fat: f.fat, reads: f.reads });
}
// at the bell (turn.advance, after the break): each man picks; ctl from runMatch (st.riCtl), else the state evaluator
export function bell(st) {
  const ctl = st.riCtl, picks = [0, 1].map((p) => (ctl && ctl[p] && ctl[p].corner ? ctl[p].corner(st, p) : statePick(st, p)));
  picks.forEach((k, p) => applyPick(st, p, k));
}

// ---- D: seen it
export function seenInit(st) { st.ri = { seen: [[], []] }; }
// after a slot resolved: a card that landed on the defender with no answer at all joins his seen list for the round
export function seenAfter(st, a, c, rc, out) {
  if (!st.ri || rc) return;
  const hit = out ? (c.kind === 'STRIKE' ? !out.miss && out.res !== 'FULL' : !!out.ok) : false;
  if (!hit) return;
  const L = st.ri.seen[opp(a)];
  if (!L.includes(c.id)) { L.push(c.id); logEv(st, 'SEEN', { p: opp(a), card: c.id }); }
}
// at the commit (and again, idempotent, at the first slot - the bots' simulations commit without commitPlan): every card on his
// strip that the defender has seen land unanswered this round is shown face up. riBlind = the control bot's belief (not the rule).
export function seenReveal(st) {
  const P = st.plan;
  if (!st.ri || !P || st.riBlind) return;
  const L = st.ri.seen[opp(P.pi)];
  if (!L.length) return;
  for (const s of P.cards) {
    if (s.revealed || s.seenShown) continue;
    const id = st.inst[s.iid];
    if (L.includes(id)) { s.revealed = true; s.seenShown = true; logEv(st, 'SEEN_SHOWN', { p: P.pi, card: id, zone: s.zone, slot: s.start }); }
  }
}
// the control bot blind to Seen it: during its call the shown-by-Seen-it cards are hidden again and its belief / simulations ignore
// the rule (st.riBlind travels into its simulations' clones); a slot shown by a Read stays shown
export function blindTo(fn) {
  return (st, ...x) => {
    if (!st.rules.seenIt || st.riBlind) return fn(st, ...x);
    const P = st.plan, hid = P ? P.cards.filter((s) => s.seenShown && s.revealed && !s.readBy && !s.resolved) : [];
    for (const s of hid) s.revealed = false;
    st.riBlind = 1;
    try { return fn(st, ...x); } finally { st.riBlind = 0; for (const s of hid) s.revealed = true; }
  };
}
// seenIt 2 (RULEIDEAS1 re-size round 1): the seen list is kept for the whole bout, never reset at the bell
export function seenBell(st) { if (st.ri && st.rules.seenIt !== 2) st.ri.seen = [[], []]; }
// public: the cards on d's seen list this round (a hidden slot is never one of them)
export const seenOf = (st, d) => (st.ri && !st.riBlind ? st.ri.seen[d] : []);
