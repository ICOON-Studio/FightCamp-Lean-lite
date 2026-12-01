// FIGHT4 deep bot (S588): a bot that plays the NEXT exchange too.
// Same shape as oddsBot: { lead(G, r), answer(G, r), react(G, r) }.
// For each candidate it plays THIS exchange exactly as the level-1 bot does (the defender's answers drawn from his
// habits, the hidden punches replaced by the bot's own guess - never read; reactions settled by a rule of thumb),
// then plays ONE MORE whole exchange with a cheap policy on both sides, and values the state after that with value().
// So the number it maximises is: what this exchange leaves behind for the next one - stamina both men have left, the
// range they end at, the worn guard, the hurt head or body, who holds the lead.
//
// Imports: fight4_rules.mjs and fight4_bots.mjs only. The helpers some / habitAnswer / guessCombo / quick / settle
// are NOT exported by fight4_bots.mjs, so they are copied here verbatim (the task says to copy, not to edit).
import { CARDS, TUNE, dist, onRopes, stepsOf, punchesAt, planLegal, setLead, answers, setAnswer, react, ansKey, dmgOf } from './fight4_rules.mjs';
import { cloneG, value, plansOf, BOT } from './fight4_bots.mjs';

const pick = (list, r) => list[Math.floor(r() * list.length)];
const seedOf = (r) => Math.floor(r() * 1e9) + 1;
// ---- copied from fight4_bots.mjs (not exported) ---------------------------------------------------------------
function some(list, n, r) { if (list.length <= n) return list; const a = [...list]; for (let i = 0; i < n; i++) { const j = i + Math.floor(r() * (a.length - i)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); }
// what he will answer, drawn from his habits (u in 0..1 picks the same 'scenario' for every plan it is tried on)
function habitAnswer(C, u) { const o = 1 - C.cur.k, A = answers(C), h = C.hab[o].ans, keys = [...new Set(A.map(ansKey))], w = keys.map((kk) => (h[kk] || 0) + BOT.prior), tot = w.reduce((a, b) => a + b, 0);
  let x = u * tot, key = keys[keys.length - 1]; for (let i = 0; i < keys.length; i++) { x -= w[i]; if (x < 0) { key = keys[i]; break; } }
  const same = A.filter((a) => ansKey(a) === key); return same[Math.floor(u * 997) % same.length]; }
// the hidden punches, drawn from his habits (what he threw after what) - first punch and count are what the defender sees
function guessCombo(G, r) { const cur = G.cur, k = cur.k, f = G.f[k], h = G.hab[k].follow, seen = cur.combo.slice(0, cur.i || 1), out = [...seen]; let left = f.st - (cur.i ? 0 : CARDS[seen[0]].cost);
  while (out.length < cur.combo.length) { const prev = out[out.length - 1], P = punchesAt(G, k, dist(G)).filter((id) => !out.includes(id) && CARDS[id].cost <= left); if (!P.length) break;
    const w = P.map((id) => ((h[prev] || {})[id] || 0) + BOT.prior), tot = w.reduce((a, b) => a + b, 0); let x = r() * tot, id = P[P.length - 1]; for (let i = 0; i < P.length; i++) { x -= w[i]; if (x < 0) { id = P[i]; break; } }
    out.push(id); left -= CARDS[id].cost; }
  return out; }
// inside a look-ahead a reaction is settled by a rule of thumb (no recursion)
function quick(C) { const w = C.win, f = C.f[w.who], o = w.opts;
  if (w.kind === 'counter') return o[0];
  if (w.kind === 'hurt') return o.find((x) => x.t === 'cover') || o.find((x) => x.t === 'clinch') || o[o.length - 1];
  return f.st - CARDS[o[0].id].cost - TUNE.pressCost >= 2 ? o[0] : o[o.length - 1]; }
const settle = (C) => { while (C.phase === 'react') react(C, quick(C)); return C; };
// -----------------------------------------------------------------------------------------------------------

// THE CHEAP POLICY for the extra exchange. Two were tried; the one that makes the deep bot win more against level 1
// is passed in as opts.cheap ('rule' = rule of thumb, 'small' = the level-1 chooser with a small N / K).
// Policy 'rule' (rule of thumb, O(1) a decision, no inner look-ahead):
//   leader: best affordable punches by damage x hit %, stepping in when the best punch does not reach, a breath under 4 stamina;
//   answer: by the first punch's line and zone, clinch at Close when the other man hits harder, a breath under 4 stamina;
//   reaction: the quick() rule of thumb.
function ruleLead(G) { const k = G.lead, f = G.f[k];
  if (f.st <= 3) return { step: 'none', combo: [] };                                  /* a breath under 4 stamina */
  const cands = [];
  for (const step of stepsOf(G)) { const d = dist(G) + (step === 'in' ? -1 : step === 'back' ? 1 : 0), left = f.st - (step === 'none' ? 0 : 1);
    const P = punchesAt(G, k, d).filter((id) => CARDS[id].cost <= left).sort((a, b) => dmgOf(f, CARDS[b]) * CARDS[b].hit - dmgOf(f, CARDS[a]) * CARDS[a].hit);
    let combo = [], l = left; for (const id of P) { if (combo.length >= TUNE.comboMax) break; if (CARDS[id].cost <= l) { combo.push(id); l -= CARDS[id].cost; } }
    cands.push({ step, combo }); }
  const score = (p) => p.combo.reduce((t, id) => t + dmgOf(f, CARDS[id]) * CARDS[id].hit, 0) - 0.01 * p.combo.reduce((t, id) => t + CARDS[id].cost, 0);
  cands.sort((a, b) => score(b) - score(a) || (a.step === 'none' ? -1 : 1) || a.combo.length - b.combo.length);
  const best = cands[0]; return planLegal(G, best) ? best : { step: 'none', combo: [] }; }
function ruleAnswer(G) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], A = answers(G);
  if (f.st <= 3) return A.find((a) => a.t === 'none') || A[0];                       /* a breath under 4 stamina */
  const first = cur.combo[0] ? CARDS[cur.combo[0]] : null;
  const other = G.f[cur.k];
  const hisBest = punchesAt(G, cur.k, dist(G)).map((id) => dmgOf(other, CARDS[id])).reduce((a, b) => Math.max(a, b), 0);
  const myBest = punchesAt(G, o, dist(G)).map((id) => dmgOf(f, CARDS[id])).reduce((a, b) => Math.max(a, b), 0);
  if (dist(G) <= 2 && f.st >= TUNE.clinchCost && hisBest > myBest) { const c = A.find((a) => a.t === 'clinch'); if (c) return c; }   /* clinch at Close when the other man hits harder */
  if (first) { if (first.line === 'hook') { const r = A.find((a) => a.t === 'roll'); if (r) return r; }                                       /* roll the hooks */
    else { const s = A.find((a) => a.t === 'slip'); if (s) return s; }                                                                          /* slip the straights */
    const b = A.find((a) => a.t === 'block' && a.zone === (first.zone || 'head')); if (b) return b; }                                       /* else block the zone he shows */
  return A.find((a) => a.t === 'none') || A[0]; }
// Policy 'small' (the level-1 chooser with a small N / K): the same expectimax one exchange deep, tiny budgets.
const SM = { N: 8, K: 2, M: 2 };
function smallLead(C, r) { const k = C.lead, plans = some(plansOf(C), SM.N, r), seeds = [], us = []; for (let i = 0; i < SM.K; i++) { seeds.push(seedOf(r)); us.push(r()); }
  let best = { step: 'none', combo: [] }, bv = -1e9;
  for (const p of plans) { let v = 0; for (let i = 0; i < SM.K; i++) { const D = cloneG(C, seeds[i]); setLead(D, p); if (D.phase === 'answer') setAnswer(D, habitAnswer(D, us[i])); v += value(C, settle(D), k); }
    v /= SM.K; if (v > bv) { bv = v; best = p; } } return best; }
function smallAnswer(C, r) { const cur = C.cur, o = 1 - cur.k, sc = []; for (let i = 0; i < SM.K; i++) sc.push(guessCombo(C, r)); const seeds = sc.map(() => seedOf(r));
  let best = { t: 'none' }, bv = -1e9;
  for (const a of answers(C)) { let v = 0; for (let i = 0; i < sc.length; i++) { const D = cloneG(C, seeds[i]); D.cur.combo = [...sc[i]]; setAnswer(D, a); v += value(C, settle(D), o); }
    v /= sc.length; if (v > bv) { bv = v; best = a; } } return best; }

// ONE MORE whole exchange with the cheap policy on both sides, from a state sitting at the start of an exchange.
function playCheapExchange(C, r, cheap) { const p = cheap === 'small' ? smallLead(C, r) : ruleLead(C); setLead(C, p);
  if (!C.over && C.phase === 'answer') setAnswer(C, cheap === 'small' ? smallAnswer(C, r) : ruleAnswer(C));
  settle(C); return C; }
// the deep look-ahead: settle the current exchange (played the level-1 way), play one more with the cheap policy, value.
function look(G, C, r, k, cheap) { settle(C); if (!C.over && C.phase === 'lead') playCheapExchange(C, r, cheap); return value(G, C, k); }

export const deepBot = (opts = {}) => { const cheap = opts.cheap || 'rule', N = opts.N || 24, K = opts.K || 6, M = opts.M || 6, noise = opts.noise == null ? BOT.noise : opts.noise;
  return {
    lead(G, r) { const k = G.lead, plans = some(plansOf(G), N, r), seeds = [], us = []; for (let i = 0; i < K; i++) { seeds.push(seedOf(r)); us.push(r()); }
      let best = { step: 'none', combo: [] }, bv = -1e9;
      for (const p of plans) { let v = 0; for (let i = 0; i < K; i++) { const C = cloneG(G, seeds[i]); setLead(C, p); if (C.phase === 'answer') setAnswer(C, habitAnswer(C, us[i])); v += look(G, C, r, k, cheap); }
        v = v / K + (r() - 0.5) * 20 * noise; if (v > bv) { bv = v; best = p; } }
      return best; },
    answer(G, r) { const cur = G.cur, o = 1 - cur.k, sc = []; for (let i = 0; i < K; i++) sc.push(guessCombo(G, r));   /* own guess, never the hidden punches */
      const seeds = sc.map(() => seedOf(r)); let best = { t: 'none' }, bv = -1e9;
      for (const a of answers(G)) { let v = 0; for (let i = 0; i < sc.length; i++) { const C = cloneG(G, seeds[i]); C.cur.combo = [...sc[i]]; setAnswer(C, a); v += look(G, C, r, o, cheap); }
        v = v / sc.length + (r() - 0.5) * 20 * noise; if (v > bv) { bv = v; best = a; } }
      return best; },
    react(G, r) { const w = G.win, hidden = w.who !== G.cur.k, sc = hidden ? [] : Array(M).fill(G.cur.combo); for (let i = 0; i < M; i++) if (hidden) sc.push(guessCombo(G, r));   /* the leader knows his own punches */
      const seeds = sc.map(() => seedOf(r)); let best = w.opts[w.opts.length - 1], bv = -1e9;
      for (const c of w.opts) { let v = 0; for (let i = 0; i < sc.length; i++) { const C = cloneG(G, seeds[i]); C.cur.combo = [...sc[i]]; react(C, c); v += look(G, C, r, w.who, cheap); }
        v = v / sc.length + (r() - 0.5) * 20 * noise; if (v > bv) { bv = v; best = c; } }
      return best; },
  };
};
export { ruleLead, ruleAnswer, smallLead, smallAnswer, playCheapExchange, look as deepLook };
