// DEADTURN2 instrument: the designer's split of every activation (docs/S608_RECONCILIATION_AND_NEXT_WORK.md section 5), counted at
// the start of the turn on an empty strip (after a hand swap when the arm has one), with the page's own legality (checkPlan):
//   EMPTY   forced empty: 0 legal attacks and 0 useful non-attacks
//   NOATK   no attack, but 1+ useful non-attacks (a move, breath, a Read, a feint ... - the method's four leave this case out)
//   SINGLE  single option: exactly 1 legal attack and 0 useful non-attacks
//   CHOICE1 single-attack choice with exactly 1 useful non-attack; CHOICE2 with 2+ ("several", the strict reading)
//   MULTI   2+ distinct legal attacks
// USEFUL non-attack = a legal one-card plan whose resolution (forced success, on a copy) changes the range, the position, breath
// up / fatigue down, a Read, focus, Momentum, an armed bonus, the cage, his balance or a sure crit - or a FEINT (its use is the bait,
// which no copy shows). usefulOf() returns the reason; check_deadturn2 proves every counted reason by re-resolving it.
import { checkPlan, take, width } from '../v12/turn.mjs';
import { cardOf, placeOK, legalNow } from '../v12/odds.mjs';
import { posOf, cloneState, drawOne, logEv } from '../v12/state.mjs';
import { resolveSlot } from '../v12/resolve.mjs';
import { place } from '../tourney1/dead_t1.mjs';

export const BUCKETS = ['EMPTY', 'NOATK', 'SINGLE', 'CHOICE1', 'CHOICE2', 'MULTI'];
export const isAtk = (c) => c.tell === 'ATTACK' && c.kind !== 'FEINT';
const zonesOf = (c) => (c.zones.length ? c.zones : [null]);

// why a card cannot be a one-card plan now (null = legal)
export function whyNot(st, pi, iid) {
  const f = st.f[pi], c = cardOf(st, iid), p = posOf(st, pi);
  if (c.kind === 'REACTION') return 'answer card';
  if (c.basic && f.usedBasics.includes(c.id)) return 'used';
  if ((c.once_act && f.onceAct.includes(c.id)) || (c.once_round && f.onceRound.includes(c.id)) || (c.once_fight && f.onceFight.includes(c.id))) return 'once';
  if (!placeOK(st, pi, c)) {
    if (!c.source_positions.includes(p)) return 'position';
    if (c.ranges.length && (p === 'STANDING' || p === 'CLINCH')) {
      const r = p === 'CLINCH' ? 'CLOSE' : st.range;
      if (!c.ranges.includes(r)) return 'range';
    }
    return 'cage or status';
  }
  if (!legalNow(st, pi, c)) {
    if (c.kind === 'MOVE') return 'move goes nowhere';
    if ((c.mom || 0) > f.mom) return 'momentum';
    if (['GROUND', 'ESCAPE'].includes(c.kind)) return 'no change';
    return 'breath';
  }
  let last = null;
  for (const zone of zonesOf(c)) { last = checkPlan(st, pi, [{ iid, zone }]); if (last === null) return null; }
  return /AP|slots/.test(last) ? 'AP' : 'illegal (' + last + ')';
}
const fp = (st, pi) => { const f = st.f[pi], o = st.f[1 - pi]; return {
  range: st.range + (st.clinch ? 'C' : ''), pos: st.ground ? st.ground.pos + st.ground.top : '-', kd: st.kd ? 1 : 0, sta: f.sta, fat: f.fat,
  reads: f.reads, focus: f.focus, mom: f.mom, arm: JSON.stringify(f.arm), cage: st.cage.on + ':' + st.cage.n, offBal: o.offBal ? 1 : 0, sure: f.sureCrit }; };
// the reason a legal non-attack is useful (null = it changes nothing that matters)
export function usefulOf(st, pi, iid, zone) {
  const c = cardOf(st, iid);
  if (c.kind === 'FEINT') return 'feint';
  const p = cloneState(st); p.force = 'success'; p.plan = { pi, cards: [] };
  const a = fp(p, pi);
  take(p.f[pi], c, iid);
  p.plan.cards.push({ iid, zone, tell: c.tell, timing: c.timing, start: 0, width: width(c) });
  try { resolveSlot(p, null, 0); } catch (e) { return null; }
  const b = fp(p, pi);
  if (a.range !== b.range) return 'range';
  if (a.pos !== b.pos || a.kd !== b.kd) return 'position';
  if (b.sta > a.sta || b.fat < a.fat) return 'breath';
  if (b.reads > a.reads) return 'read';
  if (b.focus > a.focus) return 'focus';
  if (b.mom > a.mom) return 'momentum';
  if (a.arm !== b.arm) return 'armed';
  if (a.cage !== b.cage) return 'cage';
  if (b.offBal > a.offBal || b.sure > a.sure) return 'balance';
  return null;
}
// the whole picture of one turn
export function classify(st, pi) {
  const f = st.f[pi], atk = new Set(), useful = {}, why = {}, legal = new Set();
  let basicsLegal = 0;
  for (const iid of f.hand.concat(f.basics)) {
    const c = cardOf(st, iid);
    if (c.kind === 'REACTION' || legal.has(c.id) || atk.has(c.id) || c.id in useful) continue;
    const w = whyNot(st, pi, iid);
    if (w) { if (!f.basics.includes(iid) && !(c.id in why)) why[c.id] = w; continue; }
    legal.add(c.id); delete why[c.id];
    if (f.basics.includes(iid)) basicsLegal++;
    if (isAtk(c)) { atk.add(c.id); continue; }
    if (c.effect_id === 'STUDY' || c.id === 'study_him') { const u = usefulOf(st, pi, iid, null); if (u) useful[c.id] = u; continue; }
    for (const zone of zonesOf(c)) { if (checkPlan(st, pi, [{ iid, zone }]) !== null) continue; const u = usefulOf(st, pi, iid, zone); if (u) { useful[c.id] = u; break; } }
  }
  const nu = Object.keys(useful).length, na = atk.size;
  const bucket = na >= 2 ? 'MULTI' : na === 1 ? (nu === 0 ? 'SINGLE' : nu === 1 ? 'CHOICE1' : 'CHOICE2') : nu === 0 ? 'EMPTY' : 'NOATK';
  return { bucket, atk: [...atk], useful, why, basicsLegal, hand: f.hand.length, drawPile: f.draw.length, discard: f.discard.length };
}

// ---- the hand swap (arm 2): rules.swap = { max, cost: 'free' | 'breath' | 'mom' }, once a turn, at the start of the turn.
// The cards that may go: hand cards (never answers) that cannot be played WHERE HE STANDS (range or position); drawn back one each.
// The bots' policy (every bot the same): swap when the hand + basics hold at most 1 legal attack and the price can be paid.
export function swapOptions(st, pi) {
  const f = st.f[pi];
  return f.hand.filter((iid) => { const w = whyNot(st, pi, iid); return w === 'range' || w === 'position'; });
}
export function doSwap(st, pi, S, before) {
  const f = st.f[pi];
  if (!S || before.atk.length > 1) return 0;
  if (S.cost === 'breath' && f.sta < 2) return 0;
  if (S.cost === 'mom' && f.mom < 1) return 0;
  const out = swapOptions(st, pi).slice(0, S.max);
  if (!out.length) return 0;
  if (S.cost === 'breath') f.sta -= 1;
  if (S.cost === 'mom') f.mom -= 1;
  for (const iid of out) { f.hand.splice(f.hand.indexOf(iid), 1); f.discard.push(iid); }
  let n = 0;
  for (let i = 0; i < out.length; i++) if (drawOne(st, f)) n++;
  logEv(st, 'SWAP', { p: pi, out: out.map((i) => st.inst[i]).join(','), n });
  return out.length;
}

// ---- per-bout tally: wrap a bot so its commit question is counted first
export function newT2() { return { k: {}, why: {}, use: {}, pass: [0, 0], chg: 0, moves: 0, swap: [0, 0], hand: {}, last: [null, null], acts: 0 }; }
const add = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
export function counted2(bot, t2, meta) { // meta = { kind: bot name, seat }
  return new Proxy(bot, { get(t, k) {
    if (k !== 'commit') return typeof t[k] === 'function' ? t[k].bind(t) : t[k];
    return (st, pi) => {
      const S = st.rules.swap;
      let L = classify(st, pi);
      if (S) { const n = doSwap(st, pi, S, L); if (n) { t2.swap[0]++; t2.swap[1] += n; L = classify(st, pi); } }
      const fid = st.f[pi].id.replace('fighter_', ''), oid = st.f[1 - pi].id.replace('fighter_', ''), pl = place(st, pi);
      const key = fid + '|' + oid + '|' + pl + '|' + st.round + '|' + meta.kind + '|' + meta.seat;
      const row = t2.k[key] || (t2.k[key] = BUCKETS.map(() => 0));
      row[BUCKETS.indexOf(L.bucket)]++;
      for (const [id, w] of Object.entries(L.why)) add(t2.why, fid + '|' + id + '|' + w);
      for (const [id, u] of Object.entries(L.useful)) add(t2.use, fid + '|' + id + '|' + u);
      const h = t2.hand[L.bucket] || (t2.hand[L.bucket] = [0, 0, 0, 0, 0]);
      h[0]++; h[1] += L.hand; h[2] += L.drawPile; h[3] += L.discard; h[4] += L.basicsLegal;
      if (t2.last[pi] !== null && t2.last[pi] !== pl) t2.chg++;
      t2.last[pi] = pl; t2.acts++;
      const plan = t.commit(st, pi) || [];
      if (!plan.length) t2.pass[L.bucket === 'EMPTY' ? 0 : 1]++;
      if (plan.some((x) => { const c = cardOf(st, x.iid); return c.kind === 'MOVE'; })) t2.moves++;
      return plan;
    };
  } });
}
