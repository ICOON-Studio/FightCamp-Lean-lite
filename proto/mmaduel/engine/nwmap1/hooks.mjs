// NWMAP1's guarded hooks (S615): the fine channels (rules.nwMap — to-hit / works / answers on the
// raw attributes, ~1.4% an attribute point) and the 25 perks (rules.nwMapPerk). The engine calls
// these from one-line guarded sites: odds attackScore / ctrlAtt / reactionScore / staCost, resolve
// strike (damage) / landed / answered, state recovery / createMatch (start Reads) / roundOrder
// (opener), turn endActivation (end turn, hand limit) / advance (bell).
// Absent the key every function returns today's number, so the log stays byte-identical.
// No engine imports: this file is a leaf (state / resolve / turn import it).
import { fine, pmod, rowOf, ANS } from './attrs.mjs';

const has = (st, pi, code) => { const R = st.rules; if (!R.nwMapPerk) return false; const m = R.nwMapPerk[st.f[pi].id]; return !!(m && m[code]); };
const attrs = (st, pi) => st.rules.nwMapAttrs[st.f[pi].id];
const art = (st, pi) => st.rules.nwMapArt[st.f[pi].id];
const mark = (st, p, k) => { if (st.log) st.log.push({ t: 'NW', r: st.round, a: st.actNo, p, k }); };
const momUp = (st, f, n) => { f.mom = Math.min(st.rules.momMax, f.mom + n); };
const back = (st, f, n) => { f.sta = Math.min(st.rules.maxSta, f.sta + n); };
// engine state read inline (no import): rattled head <= 6, winded body <= 10, gassed fatigue >= 3
const wrestle = (c) => c.kind === 'TAKEDOWN' || c.kind === 'CLINCH';

// odds.attackScore — to-hit reads the card's primary+secondary on both sides, never Fight IQ:
// the attacker's 3*floor(POW/5)+pmod(floor(SPD/5)) swapped for 0.2*(prim+sec)-5 (the card's own
// discipline row), the defender's defense+pmod(defense) for 0.2*(prim+sec)-5 on the same row —
// ~1.4% an attribute point (7% a score). Perks: SPD10 Quick start, IQ20 Cool head.
export function attackAdj(st, pi, c) {
  const R = st.rules;
  let n = 0;
  if (R.nwMap && R.nwMapAttrs && R.nwMapAttrs[st.f[pi].id] && R.nwMapAttrs[st.f[1 - pi].id]) {
    const row = rowOf(c, art(st, pi));
    if (row) {
      const A = attrs(st, pi), B = attrs(st, 1 - pi);
      const f = st.f[pi], o = st.f[1 - pi];
      n += (fine('hit', A[row[0]], A[row[1]]) - fine('hit', B[row[0]], B[row[1]])) -
        ((f.s.accuracy + pmod(f.s.speed)) - (o.s.defense + pmod(o.s.defense)));
    }
  }
  if (R.nwMapPerk) {
    const f = st.f[pi];
    if (has(st, pi, 'SPD10') && c.timing === 'FAST' && st.round === 1) n += 1; // Quick start
    if (has(st, pi, 'IQ20') && f.head <= 6) n += 1; // Cool head: the rattled -1 never lands
  }
  return n;
}

// odds.ctrlAtt — works% reads Technique+Power (the card's control row; BJJ's TEC/IQ), never the
// coarse folded stat: the attacker's term swapped for (7/30)*(prim+sec)-4.5 and the defender's
// ctrlDef term (wrestling/grappling + pmod(defense), sourced TEC+IQ) for the same on [TEC, IQ] —
// ~1.4% an attribute point (6% a score). CAGE / STANDUP keep the engine's source pairs exactly.
// Perks: TEC10 Level change, TEC15 Fresh legs, TEC30 Trapper.
export function ctrlAdj(st, pi, c) {
  const R = st.rules;
  let n = 0;
  if (R.nwMap && R.nwMapAttrs && R.nwMapAttrs[st.f[pi].id] && R.nwMapAttrs[st.f[1 - pi].id]) {
    const A = attrs(st, pi), B = attrs(st, 1 - pi);
    const f = st.f[pi], o = st.f[1 - pi];
    if (c.kind === 'CAGE') {
      n += (fine('work', A.SPD, A.POW) - (f.s.speed + pmod(f.s.power))) -
        (fine('work', B.SPD, B.IQ) - (o.s.speed + pmod(o.s.defense)));
    } else if (!(c.kind === 'STANDUP' && st.kd)) {
      const row = rowOf(c, art(st, pi)) || ['TEC', 'IQ']; // ESCAPE / STANDUP: their source pair
      const attEng = wrestle(c) ? f.s.wrestling + pmod(f.s.power) : f.s.grappling + pmod(f.s.composure);
      const defEng = (wrestle(c) || c.kind === 'PULL_GUARD' ? o.s.wrestling : o.s.grappling) + pmod(o.s.defense);
      n += (fine('work', A[row[0]], A[row[1]]) - attEng) - (fine('work', B.TEC, B.IQ) - defEng);
    }
  }
  if (R.nwMapPerk) {
    const o = st.f[1 - pi];
    if (c.kind === 'TAKEDOWN') {
      if (has(st, pi, 'TEC10') && st.round === 1) n += 1; // Level change
      if (has(st, pi, 'TEC15') && st.f[pi].sta >= 6) n += 1; // Fresh legs
    }
    if (c.kind === 'SUB' && has(st, pi, 'TEC30') && (o.body <= 10 || o.fat >= 3)) n += 1; // Trapper
  }
  return n;
}

// odds.reactionScore — answers: the defender's stat+pmod(defense) term swapped for 0.14*(IQ+sec)-2.5
// (Fight IQ + his own discipline's strike secondary), ~1.4% an attribute point (10% a score). The
// attacker's side of the contest is attackScore, already on the hit channel.
export function rxAdj(st, d, c, stat) {
  const R = st.rules;
  if (!(R.nwMap && R.nwMapAttrs && R.nwMapAttrs[st.f[d].id])) return 0;
  const o = st.f[d], ans = ANS(art(st, d)), B = attrs(st, d);
  return (fine('rx', B[ans[0]], B[ans[1]]) - (o.s[stat] + pmod(o.s.defense)));
}

// odds.staCost — SPD30 Fast answers (his answers cost 1 less breath) and TEC20 Chain wrestling
// (takedowns and clinch entries cost 1 less breath).
export function staLess(st, pi, c) {
  if (!st.rules.nwMapPerk) return 0;
  if (c.kind === 'REACTION' && has(st, pi, 'SPD30')) return 1;
  if ((c.kind === 'TAKEDOWN' || c.kind === 'CLINCH') && has(st, pi, 'TEC20')) return 1;
  return 0;
}

// resolve.mjs strike — POW10 / POW20: +1 damage on the first landed strike of a round (POW20 on a
// rattled head). Called only inside the landing branch, so "lands" is exact.
export function dmgAdj(st, a, c, zone) {
  if (!st.rules.nwMapPerk) return 0;
  const f = st.f[a];
  let n = 0;
  if (has(st, a, 'POW10') && f.nwM1powR !== st.round) { f.nwM1powR = st.round; n += 1; mark(st, a, 'POW10'); }
  if (has(st, a, 'POW20') && zone === 'HEAD' && st.f[1 - a].head <= 6 && f.nwM1finR !== st.round) { f.nwM1finR = st.round; n += 1; mark(st, a, 'POW20'); }
  return n;
}

// resolve.mjs landed — POW15 / POW25 / POW30: the victim pays breath (Wobble, Body snatcher) or
// the first rattle of the bout pays Momentum + breath back (Rattler).
export function landed(st, a, zone, dmg) {
  if (!st.rules.nwMapPerk || st.over) return;
  const f = st.f[a], o = st.f[1 - a];
  if (has(st, a, 'POW15') && zone === 'HEAD' && dmg >= 3 && o.sta > 0) { o.sta--; mark(st, a, 'POW15'); }
  if (has(st, a, 'POW25') && zone === 'BODY' && f.nwM1bodyR !== st.round) { f.nwM1bodyR = st.round; if (o.sta > 0) o.sta--; mark(st, a, 'POW25'); }
  if (has(st, a, 'POW30') && zone === 'HEAD' && !f.nwM1ratB && o.head + dmg > 6 && o.head <= 6) {
    f.nwM1ratB = true; momUp(st, f, 2); back(st, f, 1); mark(st, a, 'POW30');
  }
}

// resolve.mjs contestRx — SPD15 / SPD25 / IQ10: FULL answers pay breath, Momentum or Momentum
// once a round each (the counters live on the fighter, so look-ahead clones agree).
export function answered(st, d, rc, res) {
  if (!st.rules.nwMapPerk || st.over || res !== 'FULL') return;
  const f = st.f[d];
  if (has(st, d, 'SPD15') && ['EVADE', 'PARRY', 'FRAME'].includes(rc.reaction.kind) && f.nwM1slipR !== st.round) { f.nwM1slipR = st.round; back(st, f, 1); mark(st, d, 'SPD15'); }
  if (has(st, d, 'SPD25') && f.nwM1ccR !== st.round) { f.nwM1ccR = st.round; momUp(st, f, 1); mark(st, d, 'SPD25'); }
  if (has(st, d, 'IQ10') && f.nwM1iqR !== st.round) { f.nwM1iqR = st.round; momUp(st, f, 1); mark(st, d, 'IQ10'); }
}

// state.mjs recovery — COND15 / COND20 / COND30: Second breath, the 1-breath floor, Deep water.
export function recoveryAdj(st, f, r) {
  if (!st.rules.nwMapPerk) return r;
  if (has(st, f.idx, 'COND15') && f.sta <= 1) r += 1;
  if (has(st, f.idx, 'COND30') && f.fat >= 3) r += 1; // gassed costs no breath (the fat>=3 penalty back)
  if (has(st, f.idx, 'COND20')) r = Math.max(1, r); // never less than 1 a turn
  return r;
}

// state.mjs createMatch — IQ15 / IQ30: Two Reads (2) and Deep read (3, the cap) at the bell.
export function startBout(st) {
  if (!st.rules.nwMapPerk) return;
  for (const f of st.f) {
    const n = has(st, f.idx, 'IQ30') ? 3 : has(st, f.idx, 'IQ15') ? 2 : 0;
    if (n && n > f.reads) { f.reads = n; mark(st, f.idx, n === 3 ? 'IQ30' : 'IQ15'); }
  }
}

// state.mjs roundOrder — SPD20 Initiative (rounds 2 and 3) and SPD30 First strike (every round);
// both sides holding it, the coin stands.
export function open(st, a) {
  if (!st.rules.nwMapPerk) return a;
  const s0 = has(st, 0, 'SPD30') || (has(st, 0, 'SPD20') && st.round >= 2);
  const s1 = has(st, 1, 'SPD30') || (has(st, 1, 'SPD20') && st.round >= 2);
  return s0 && !s1 ? 0 : s1 && !s0 ? 1 : a;
}

// turn.mjs endActivation — TEC25 Top pressure (+1 Momentum on top, once a round) and COND25 Second
// wind (once a bout, the first gassed state clears and 2 breath back).
export function endTurn(st, a) {
  if (!st.rules.nwMapPerk) return;
  const f = st.f[a];
  if (has(st, a, 'TEC25') && st.ground && st.ground.top === a && f.nwM1topR !== st.round) { f.nwM1topR = st.round; momUp(st, f, 1); mark(st, a, 'TEC25'); }
  if (has(st, a, 'COND25') && f.fat >= 3 && !f.nwM1wind) { f.nwM1wind = true; f.fat = 1; back(st, f, 2); mark(st, a, 'COND25'); }
}

// turn.mjs advance — COND10 Second lungs: +2 breath at every bell.
export function bell(st) {
  if (!st.rules.nwMapPerk || st.over) return;
  for (const f of st.f) if (has(st, f.idx, 'COND10')) { back(st, f, 2); mark(st, f.idx, 'COND10'); }
}

// turn.mjs endActivation hand limit — IQ25 Clean hands: answer cards in hand do not count toward
// the limit (2 at most), the same shape as NWGREY1's IQ7.
export function freeHand(st, a) {
  if (!st.rules.nwMapPerk || !has(st, a, 'IQ25')) return 0;
  const f = st.f[a];
  let n = 0;
  for (const iid of f.hand) if (st.C[st.inst[iid]].kind === 'REACTION') n++;
  return Math.min(2, n);
}
