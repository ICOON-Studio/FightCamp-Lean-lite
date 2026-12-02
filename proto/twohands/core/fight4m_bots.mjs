// FIGHT4M bots (S591, TASK FIGHT4MMA0): the one-step house bot of fight4 (level 1), taught the three places.
// A bot is { lead(G, r), answer(G, r), react(G, r) }. As leader it tries N plans against K answers drawn from the
// defender's habits so far; as defender it fills the hidden cards from the leader's habits (it never reads them).
// What a place is worth: the best three cards each man can lead from where they are (a strike by its damage x hit %,
// a grapple card by what it wins x its chance) - so a man who is better on the ground sees a takedown or a pulled guard
// as worth having, and a man who is worse there sees Get Up as worth having. LINES: fixed never-thinking lines.
import { CARDS, TUNE, RING, rngOf, dist, onRopes, cardsAt, planLegal, setLead, answers, setAnswer, react, ansKey, odds, godds, dmgOf, seenKey, canPlay, isG, posOf, distAt, payable } from './fight4m_rules.mjs';
export const BOT = { N: 40, K: 5, M: 4, noise: 0.1, lead: 4, kd: 12, pts: 2, pos: 1, ropes: 2, prior: 1, see: 4, pb: 2, hold: 8, legW: 1.5, gsk: 0.5 };   /* legW, gsk: S591 R6 (legW 1.2 -> legs 15-29% of stoppages with lp 8, 2 -> 75%; gsk 1 kept the bot off the ground) */
const pick = (list, r) => list[Math.floor(r() * list.length)];
const seedOf = (r) => Math.floor(r() * 1e9) + 1;
// What a place is worth to k: the strikes he can throw there (damage x hit), less the other man's, plus the judges'
// point an exchange for the man on top. A grapple card is worth what it changes: the place it leads to, less this one,
// plus its points - so a man who is better on the ground sees a takedown or a pulled guard as worth having, and a man
// who is worse there sees Get Up as worth having (no card values a place by a number typed for one style).
const sThreat = (G, k) => { const P = posOf(G, k), ds = P === 'stand' ? [1, 2, 3] : [dist(G)]; let best = 0;
  for (const d of ds) { const v = cardsAt(G, k, d).filter((id) => !isG(id)).map((id) => { const o = odds(G, k, id, { d }); return (o.dmg * o.hit) / 100; }).sort((a, b) => b - a).slice(0, 2).reduce((a, b) => a + b, 0); if (v > best) best = v; }
  return best; };
export function placeEdge(G, k, place) { const keep = { pos: G.pos, top: G.top, rung: G.rung, hold: G.hold, x: G.x }; if (place) { Object.assign(G, place); G.hold = null; if (place.pos !== 'stand') G.x = [4, 5]; else if (keep.pos !== 'stand') G.x = [3, 5]; }
  const f = G.f[k], o = G.f[1 - k], v = sThreat(G, k) - sThreat(G, 1 - k) + (G.pos === 'ground' ? (G.top === k ? 1 : -1) * TUNE.ctrlPt * BOT.pts + BOT.gsk * (f.a.bjj - o.a.bjj) : G.pos === 'clinch' ? BOT.gsk * 0.5 * (f.a.wrestle - o.a.wrestle) : 0);   /* gsk (R3): on the ground the jiu-jitsu gap is a threat by itself (the locks to come), in the clinch half the wrestling gap - the one-step bot cannot see two exchanges ahead */ Object.assign(G, keep); return v; }
const PTS = { shot: 'tdPt', trip: 'tdPt', sweep: 'tdPt', pass: 'passPt', sub: 'holdPt' };
const gainOf = (G, k, c) => { const here = placeEdge(G, k), o = 1 - k, pts = PTS[c.g] ? TUNE[PTS[c.g]] * BOT.pts : 0;
  const to = c.g === 'shot' || c.g === 'trip' ? { pos: 'ground', top: k, rung: 0 } : c.g === 'pull' ? { pos: 'ground', top: o, rung: 0 } : c.g === 'sweep' ? { pos: 'ground', top: k, rung: 0 }
    : c.g === 'pass' ? { pos: 'ground', top: k, rung: Math.min(2, G.rung + 1) } : c.g === 'esc' ? (G.rung > 0 ? { pos: 'ground', top: o, rung: 0 } : { pos: 'stand' }) : c.g === 'rise' || c.g === 'out' ? { pos: 'stand' } : c.g === 'tie' ? { pos: 'clinch' } : null;
  if (c.g === 'sub' || c.g === 'squeeze') return BOT.hold * TUNE.lock0 + pts;
  return Math.max(0, (to ? placeEdge(G, k, to) - here : 0)) + pts; };
export const threat = (G, k) => cardsAt(G, k, dist(G)).map((id) => { const c = CARDS[id]; if (c.g) return (gainOf(G, k, c) * godds(G, k, id).p) / 100; const o = odds(G, k, id); return (o.dmg * o.hit) / 100; }).sort((a, b) => b - a).slice(0, 3).reduce((a, b) => a + b, 0);
const EM = new WeakMap();   /* the root of a decision is read many times: its edge is kept */
const edge = (G, k) => { if (!G.sim) { const m = EM.get(G); if (m && m.ex === G.ex && m.r === G.round && m.ph === G.phase && m.pos === G.pos && m.v[k] !== undefined) return m.v[k]; }
  const v = threat(G, k) - threat(G, 1 - k) + (G.pos === 'ground' && !G.hold ? (G.top === k ? 2 : -2) * TUNE.ctrlPt * BOT.pts : 0);
  if (!G.sim) { let m = EM.get(G); if (!m || m.ex !== G.ex || m.r !== G.round || m.ph !== G.phase || m.pos !== G.pos) EM.set(G, (m = { ex: G.ex, r: G.round, ph: G.phase, pos: G.pos, v: [] })); m.v[k] = v; } return v; };
const lockFor = (G, k) => (G.hold ? (G.hold.k === k ? G.hold.lock : -G.hold.lock) : 0);

export function cloneG(G, seed) { const c = G.cur;
  return { ...G, r: rngOf(seed), sim: 1, f: G.f.map((f) => ({ ...f })), x: [...G.x], score: [...G.score], kds: [...G.kds], kdR: [...G.kdR], roundDealt: [...G.roundDealt], pts: [...G.pts], hold: G.hold && { ...G.hold },
    cur: c && { ...c, combo: [...c.combo], ans: c.ans && { ...c.ans }, thrown: [...c.thrown], landed: [...c.landed], prevJab: [...c.prevJab], bodyHit: [...c.bodyHit] }, win: G.win && { ...G.win, opts: [...G.win.opts] } }; }
const worth = (f) => f.head + 0.8 * f.body + BOT.legW * f.legs + 0.3 * f.gm + 0.5 * f.st;   /* legW (R2): a point of legs is worth more than a point of head - the legs bar is a third of the head bar and both stop the bout */
export function value(G, C, k) { const d = (i) => worth(C.f[i]) - worth(G.f[i]);
  return d(k) - d(1 - k) + (C.over ? (C.winner === k ? 100 : C.winner < 0 ? 0 : -100) : BOT.lead * (C.lead === k ? 1 : -1))
    + BOT.kd * ((C.kds[k] - G.kds[k]) - (C.kds[1 - k] - G.kds[1 - k])) + BOT.pts * ((C.pts[k] - G.pts[k]) - (C.pts[1 - k] - G.pts[1 - k]))
    + BOT.pos * (C.over ? 0 : edge(C, k) - edge(G, k)) + BOT.hold * (C.over ? 0 : lockFor(C, k) - lockFor(G, k)) - BOT.ropes * (C.pos === 'stand' && onRopes(C, k) ? 1 : 0); }
// inside a look-ahead a reaction is settled by a rule of thumb (no recursion)
export function quick(C) { const w = C.win, f = C.f[w.who], o = w.opts, has = (t) => o.find((x) => x.t === t);
  if (w.kind === 'counter') return o[0];
  if (w.kind === 'hurt') return has('cover') || has('clinch') || o[o.length - 1];
  if (w.kind === 'caught') return (f.a.wrestle >= 5 && has('dump')) || has('hit');
  if (w.kind === 'stuffed') return (f.a.bjj >= 6 && has('choke')) || (f.a.wrestle >= 6 && has('spin')) || has('knee');
  if (w.kind === 'follow') return f.a.bjj >= 5 || f.a.wrestle >= 6 ? has('follow') : has('letup');
  return o[0].id && f.st - CARDS[o[0].id].cost - TUNE.pressCost >= 2 ? o[0] : o[o.length - 1]; }
const settle = (C) => { let n = 0; while (C.phase === 'react' && n++ < 20) react(C, quick(C)); return C; };

// every plan worth trying from here
export function plansOf(G) { const k = G.lead, f = G.f[k], out = [], P = posOf(G, k);
  if (P !== 'stand') { out.push({ step: 'none', combo: [] }); const L = cardsAt(G, k, dist(G)), max = P === 'hold' ? 1 : TUNE.gComboMax;
    for (const a of L) { out.push({ step: 'none', combo: [a] }); if (max > 1 && !isG(a) && !(TUNE.kickLast && CARDS[a].line === 'kick')) for (const b of L) if (b !== a) out.push({ step: 'none', combo: [a, b] }); }
    return out.filter((p) => planLegal(G, p)); }
  const d0 = dist(G), room = k === 0 ? G.x[0] : RING - 1 - G.x[1], pres = [[]];
  if (f.st >= 1) { if (d0 > 1) pres.push(['in']); if (room > 0 && d0 < 4) pres.push(['back']); if (room === 0) pres.push(['circle']); if (d0 > 2) pres.push(['in', 'in']); }
  for (const pre of pres) { const d = d0 + pre.reduce((t, x) => t + (x === 'in' ? -1 : x === 'back' ? 1 : 0), 0), L = f.list.filter((id) => canPlay(G, k, id, d)); out.push({ step: pre[0] || 'none', combo: [], mv: [pre] });
    const rec = (combo) => { for (const id of L) { if (combo.includes(id)) continue; const c2 = [...combo, id], mv = [pre, ...c2.slice(1).map(() => []), []];
      out.push({ step: pre[0] || 'none', combo: c2, mv }); if (!isG(id) && d < 4 && pre.length < 2) out.push({ step: pre[0] || 'none', combo: c2, mv: [...mv.slice(0, -1), ['back']] });
      if (!isG(id) && !(TUNE.kickLast && CARDS[id].line === 'kick') && c2.length < TUNE.comboMax) rec(c2); } };
    rec([]); }
  if (TUNE.leadGuard && f.gm > 0 && !f.broken) for (const q of out.filter((x) => x.combo.length && x.combo.length <= TUNE.guardP && !x.combo.some(isG))) out.push({ ...q, guard: 1 });
  return out.filter((p) => planLegal(G, p)); }
function some(list, n, r) { if (list.length <= n) return list; const a = [...list]; for (let i = 0; i < n; i++) { const j = i + Math.floor(r() * (a.length - i)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); }

// what he will answer, drawn from his habits (u in 0..1 picks the same 'scenario' for every plan it is tried on)
export function habitAnswer(C, u) { const o = 1 - C.cur.k, A = answers(C), h = C.hab[o].ans, sk = seenKey(C, C.cur.combo[0]), hs = C.hab[o].see[sk] || {}, c0 = CARDS[C.cur.combo[0]], keys = [...new Set(A.map(ansKey))],
    sensible = c0.g ? 'grd' : c0.zone === 'legs' ? 'block:legs' : 'block:' + c0.zone,
    w = keys.map((kk) => (h[kk] || 0) + BOT.see * (hs[kk] || 0) + BOT.prior * (kk === sensible ? BOT.pb : 1)), tot = w.reduce((a, b) => a + b, 0);
  let x = u * tot, key = keys[keys.length - 1]; for (let i = 0; i < keys.length; i++) { x -= w[i]; if (x < 0) { key = keys[i]; break; } }
  const same = A.filter((a) => ansKey(a) === key); return same[Math.floor(u * 997) % same.length]; }
// the hidden cards, drawn from his habits (what he played after what); a grapple card can only be the last
function guessCombo(G, r) { const cur = G.cur, k = cur.k, f = G.f[k], h = G.hab[k].follow, seen = cur.combo.slice(0, cur.i || 1), out = [...seen]; let left = f.st - (cur.i ? 0 : CARDS[seen[0]].cost);
  while (out.length < cur.combo.length) { const prev = out[out.length - 1], lastSlot = out.length === cur.combo.length - 1;
    const P = f.list.filter((id) => !out.includes(id) && (lastSlot || !(isG(id) || (TUNE.kickLast && CARDS[id].line === 'kick'))) && CARDS[id].cost <= left && canPlay(G, k, id, distAt(G, out.length))); if (!P.length) break;
    const w = P.map((id) => ((h[prev] || {})[id] || 0) + BOT.prior), tot = w.reduce((a, b) => a + b, 0); let x = r() * tot, id = P[P.length - 1]; for (let i = 0; i < P.length; i++) { x -= w[i]; if (x < 0) { id = P[i]; break; } }
    out.push(id); left -= CARDS[id].cost; }
  return out; }

function leadValue(G, plan, k, seeds, us) { let v = 0;
  for (let i = 0; i < seeds.length; i++) { const C = cloneG(G, seeds[i]); setLead(C, plan); if (C.phase === 'answer') setAnswer(C, habitAnswer(C, us[i])); v += value(G, settle(C), k); }
  return v / seeds.length; }
export function chooseLead(G, r) { const k = G.lead, all = plansOf(G), short = all.filter((p) => p.combo.length <= 1 && !p.guard), rest = all.filter((p) => !(p.combo.length <= 1 && !p.guard));
  const plans = [...some(short, BOT.N, r), ...some(rest, BOT.N, r)], seeds = [], us = []; for (let i = 0; i < BOT.K; i++) { seeds.push(seedOf(r)); us.push(r()); }
  let best = plans[0] || { step: 'none', combo: [] }, bv = -1e9;
  for (const p of plans) { const v = leadValue(G, p, k, seeds, us) + (r() - 0.5) * 20 * BOT.noise; if (v > bv) { bv = v; best = p; } }
  return best; }
function scenarios(G, r, n) { const sc = []; for (let i = 0; i < n; i++) sc.push(guessCombo(G, r)); return sc; }
export function chooseAnswer(G, r) { const cur = G.cur, o = 1 - cur.k, sc = scenarios(G, r, BOT.K), seeds = sc.map(() => seedOf(r)); let best = { t: 'none' }, bv = -1e9;
  for (const a of answers(G)) { let v = 0; for (let i = 0; i < sc.length; i++) { const C = cloneG(G, seeds[i]); C.cur.combo = [...sc[i]]; setAnswer(C, a); v += value(G, settle(C), o); }
    v = v / sc.length + (r() - 0.5) * 20 * BOT.noise; if (v > bv) { bv = v; best = a; } }
  return best; }
export function chooseReact(G, r) { const w = G.win, hidden = w.who !== G.cur.k, sc = hidden ? scenarios(G, r, BOT.M) : Array(BOT.M).fill(G.cur.combo), seeds = sc.map(() => seedOf(r)); let best = w.opts[w.opts.length - 1], bv = -1e9;
  for (const c of w.opts) { let v = 0; for (let i = 0; i < sc.length; i++) { const C = cloneG(G, seeds[i]); C.cur.combo = [...sc[i]]; react(C, c); v += value(G, settle(C), w.who); }
    v = v / sc.length + (r() - 0.5) * 20 * BOT.noise; if (v > bv) { bv = v; best = c; } }
  return best; }
export const oddsBot = () => ({ lead: chooseLead, answer: chooseAnswer, react: chooseReact });
export const randomBot = { lead: (G, r) => pick(plansOf(G), r), answer: (G, r) => pick(answers(G), r), react: (G, r) => pick(G.win.opts, r) };

// FIXED LINES (never thinking). Standing: the same card every time, stepping in or out until it reaches. Elsewhere a fixed rule of thumb.
const tryPlans = (G, combos) => { for (const combo of combos) for (const pre of [[], ['in'], ['back'], ['in', 'in']]) { const p = { step: pre[0] || 'none', combo, mv: [pre, ...combo.map(() => [])] }; if (planLegal(G, p)) return p; } return null; };
const breath = { step: 'none', combo: [] };
const ans = (G, want) => answers(G).find((a) => want.some((w) => a.t === w.t && (!w.zone || a.zone === w.zone))) || { t: 'none' };
const off = (G, P) => P === 'top' ? tryPlans(G, [['pass'], ['gpunch']]) : P === 'bot' ? tryPlans(G, [['esc']]) : P === 'hold' ? tryPlans(G, [['squeeze']]) : tryPlans(G, [['out']]);
const line = (standCombos, standAns, ground) => ({
  lead: (G) => { const P = posOf(G, G.lead); return (P === 'stand' ? tryPlans(G, standCombos) : (ground && ground(G, P)) || off(G, P)) || breath; },
  answer: (G) => { const P = posOf(G, 1 - G.cur.k); return ans(G, P === 'stand' ? standAns : P === 'hold' ? [{ t: 'esc' }, { t: 'grd' }] : [{ t: 'block', zone: 'head' }]); },
  react: (G) => G.win.opts[0] });
const bot1 = oddsBot();
export const LINES = {
  random: randomBot,
  legs: line([['lowk']], [{ t: 'block', zone: 'head' }]),
  shots: line([['shot']], [{ t: 'grd' }, { t: 'block', zone: 'head' }], (G, P) => P === 'top' ? tryPlans(G, [['pass'], ['tsub'], ['gpunch']]) : null),
  pull: line([['pull']], [{ t: 'block', zone: 'head' }], (G, P) => P === 'bot' ? tryPlans(G, [['gsub'], ['sweep'], ['esc']]) : P === 'top' ? tryPlans(G, [['tsub'], ['pass'], ['rise']]) : P === 'clinch' ? tryPlans(G, [['pull']]) : null),
  // the stall, a fixed line: jab-cross and Block high standing; on the ground he leads nothing and answers every card with Defend
  stall: line([['jab', 'cross'], ['jab']], [{ t: 'block', zone: 'head' }, { t: 'grd' }], (G, P) => P === 'hold' ? tryPlans(G, [['squeeze']]) : breath),
  // stallG, a habit: the bot standing and in the clinch; on the ground he leads nothing and answers every card with Defend (bar: under 50% = stalling loses)
  stallG: { lead: (G, r) => (G.pos === 'ground' && !(G.hold && G.hold.k === G.lead) ? breath : bot1.lead(G, r)),
    answer: (G, r) => (G.pos === 'ground' ? ans(G, [{ t: 'grd' }, { t: 'block', zone: 'head' }]) : bot1.answer(G, r)), react: bot1.react },
};
