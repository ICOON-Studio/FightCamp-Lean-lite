// ANSWERROW1 per-bout fields + the bot wrapper (the trade policy, the answer to let go by belief, the hand-limit drops counted).
import { cardOf } from '../v12/odds.mjs';
import { defaultDiscard } from '../v12/turn.mjs';
import { belief, prevented } from '../v12/bots.mjs';
import { classify, whyNot } from '../deadturn2/taxo_d2.mjs';
import { doTrade, letGoDefault } from './ar1.mjs';
export const BA_IDS = ['pass_basic', 'tie_up_basic', 'step_off_basic', 'breathe_basic'];
export function newAr() { return { cdrop: [0, 0], cdropAll: [0, 0], trades: [0, 0], put: [0, 0], run: [0, 0], runMax: 0, tradeAtk: [0, 0, 0] }; }
const keepV = (st, f, c) => (c.kind === 'REACTION' ? 4 : c.kind === 'STRIKE' ? 1 + c.dmg : ['TAKEDOWN', 'PULL_GUARD', 'GROUND', 'SUB', 'FOLLOW', 'CLINCH'].includes(c.kind) ? (Math.max(f.s.wrestling, f.s.grappling) >= 4 ? 5 : 1.2) : c.kind === 'ESCAPE' || c.kind === 'STANDUP' ? 3 : 2);
// the trade policy: every bot, before it builds its strip
export function tradeIf(st, pi, ar) {
  const T = st.rules.trade, f = st.f[pi];
  if (!T || f.traded === st.actNo) return;
  const L = classify(st, pi);
  if (L.atk.length > 1 || f.draw.length + f.discard.length < T.draw) { ar.run[pi] = 0; return; }
  const out = f.hand.filter((iid) => { const c = cardOf(st, iid); if (c.kind === 'REACTION') return false; const w = whyNot(st, pi, iid); return (w === 'range' || w === 'position') && keepV(st, f, c) < 4; })
    .sort((x, y) => keepV(st, f, cardOf(st, x)) - keepV(st, f, cardOf(st, y))).slice(0, T.put);
  doTrade(st, pi, out);
  const after = classify(st, pi);
  ar.trades[pi]++; ar.put[pi] += out.length; ar.tradeAtk[Math.min(2, after.atk.length)]++;
  ar.run[pi]++; ar.runMax = Math.max(ar.runMax, ar.run[pi]);
}
// the answer to let go when the row is full: the one worth least against his public deck (belief over an unknown ATTACK slot)
export function letGoBelief(st, pi, rx) {
  const a = 1 - pi, B = belief(st, a, { tell: 'ATTACK', timing: null }, st.decks[a]);
  if (!B.length) return letGoDefault(st, pi, rx);
  let worst = null, wv = Infinity;
  for (const iid of rx) {
    const rc = cardOf(st, iid);
    let v = 0; for (const b of B) v += b.w * prevented(st, a, rc, b.c, b.z);
    if (v < wv - 1e-9) { wv = v; worst = iid; }
  }
  return worst;
}
export function arWrap(bot, ar) {
  return new Proxy(bot, { get(t, k) {
    if (k === 'commit') return (st, pi) => { tradeIf(st, pi, ar); return t.commit(st, pi); };
    if (k === 'letGo') return letGoBelief;
    if (k === 'discard') return (st, pi) => { const d = defaultDiscard(st, pi); ar.cdropAll[pi]++; if (cardOf(st, d).kind === 'REACTION') ar.cdrop[pi]++; return d; }; // the hand limit without AR (identical pick)
    return typeof t[k] === 'function' ? t[k].bind(t) : t[k];
  } });
}
const cut = (s) => (s ? s.split(' ').filter(Boolean).map((x) => x.split(':')[0]) : []);
export function arFields(st, ar) {
  const o = { drop: ar.cdrop.slice(), dropAll: ar.cdropAll.slice(), rowGo: [0, 0], trades: ar.trades.slice(), put: ar.put.slice(), trRun: ar.runMax, tradeAtk: ar.tradeAtk.slice(),
    rest: [0, 0], restB: [0, 0], tie: [0, 0], a1: [0, 0], a2: [0, 0], a2s: [0, 0], a2c: {}, ba: {}, handMax: 0 };
  for (const e of st.log) {
    if (e.t === 'DROP') { if (e.from === 'row') o.rowGo[e.p]++; else { o.dropAll[e.p]++; if (st.C[e.card].kind === 'REACTION') o.drop[e.p]++; } }
    else if (e.t === 'REST') { o.rest[e.p]++; o.restB[e.p] += e.b; }
    else if (e.t === 'TIE_UP') o.tie[e.p]++;
    else if (e.t === 'REACT') { if ((e.n || 1) >= 2) { o.a2[e.p]++; if (!st.C[e.card].basic) o.a2s[e.p]++; o.a2c[e.card] = (o.a2c[e.card] || 0) + 1; } else o.a1[e.p]++; }
    else if (e.t === 'COMMIT') { for (const id of cut(e.cards)) if (BA_IDS.includes(id)) o.ba[id] = (o.ba[id] || 0) + 1; }
    else if (e.t === 'START') o.handMax = Math.max(o.handMax, e.hand ? e.hand.split(',').length : 0);
  }
  return o;
}
