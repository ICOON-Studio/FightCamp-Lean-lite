// RING2D BOTS (RING2D1) - the house bots for the ring, and the two probe instruments (the planner and the hedger).
// Pure: no DOM. A bot is { lead(G, r), answer(G, r), react(G, r) } as everywhere in twohands.
// The house bot is fight4's odds-bot idea moved onto the ring: it walks each plan beat by beat (sweet spots at the tiles
// the punches are thrown from), shortlists plans cheaply, then settles the best few against the other man's habits with
// ring2d_rules' own engine. The three house styles own distances: the CHASER wants Close, the OUTBOXER wants Long, the
// ROPE READER wants Mid and trades room - the same three tempers as POOL, so a ring2d bout reads like a fight4 bout.
// The PLANNER holds one fixed plan, one fixed answer and one standing distance for a whole bout (the fixed-lines bar).
// The HEDGER picks uniformly among the legal plans (the no-thinking floor: the thinking premium is house v hedger).
import { CARDS, TUNE, rngOf, dmgOf, odds, punchesAt, ansKey, hurtHead, hurtBody, mvOf } from './fight4_rules.mjs';
import { planCost } from './fight4_bots.mjs';
import { RT, ringPlansOf, setLead, setAnswer, react, answers, dist, fallOffFor, stepLenFor, budgetOf, planTime } from './ring2d_rules.mjs';
import { tileD, distCM, roomCM, roped, makeWalker, updateShim } from './ring2d_geom.mjs';

export const RBOT = { N: 8, K: 2, noise: 2.5, home: 0.35, ropes: 1.2, lead: 1.0, kd: 9, pts: 2, st: 0.06, cap: 140, reserve: 6, def: 0 };   /* reserve: fight4's LOCK1AP pacing; def: THE RING2D2 EARLY FIX - points on the defensive answers (see docs/RING2D2_RESULT.md) */
const pick = (list, r) => list[Math.floor(r() * list.length)];
const some = (list, n, r) => { const out = [], pool = [...list]; while (out.length < n && pool.length) out.push(pool.splice(Math.floor(r() * pool.length), 1)[0]); return out; };
const seedOf = (r) => Math.floor(r() * 1e9) + 1;
const clamp01 = (v) => Math.max(0, Math.min(4, Math.round(v)));
export const cloneR = (G, seed) => { const c = G.cur; return { ...G, r: rngOf(seed), sim: 1, f: G.f.map((f) => ({ ...f })), x: [...G.x], score: [...G.score], kds: [...G.kds], kdR: [...G.kdR], roundDealt: [...G.roundDealt], pts: [...G.pts], rl: [[...G.rl[0]], [...G.rl[1]]], flipAt: 0, ...(G.dedR ? { dedR: [...G.dedR], dedT: [...G.dedT] } : {}),
  cur: c && { ...c, combo: [...c.combo], ans: c.ans && { ...c.ans }, thrown: [...c.thrown], landed: [...c.landed], prevJab: [...c.prevJab], bodyHit: [...c.bodyHit], mv: c.mv.map((x) => [...x]) }, win: G.win && { ...G.win } }; };
const worth = (f) => f.head + 0.8 * f.body + 0.3 * f.gm + 0.5 * f.st;
// the worth of the exchange's end for k, judged by damage, points, the lead, and WHERE everyone ended up
export function value(G, C, k, home, style) { const o = 1 - k, d = (i) => worth(C.f[i]) - worth(G.f[i]);
  const hw = style === 'chaser' ? 0.9 : style === 'outboxer' ? 0.55 : 0.45;   /* how much his style needs its own distance */
  let v = d(k) - d(o) + RBOT.pts * ((C.pts[k] - G.pts[k]) - (C.pts[o] - G.pts[o])) + RBOT.kd * ((C.kds[k] - G.kds[k]) - (C.kds[o] - G.kds[o]))
    + RBOT.lead * (C.lead === k ? 1 : -1) - RBOT.ropes * (roped(C, k) ? 1 : 0) + RBOT.ropes * (roped(C, o) ? 0.6 : 0)
    - hw * Math.abs(clamp01(tileD(C)) - home) + RBOT.st * ((C.f[k].st - G.f[k].st) - (C.f[o].st - G.f[o].st));
  if (style === 'chaser' && roped(C, o) && tileD(C) <= 2) v += 1.2;   /* a chaser who cuts the ring off has won the exchange's argument */
  if (C.over) v += C.winner === k ? 60 : C.winner < 0 ? 0 : -60;
  return v; }
// inside a look-ahead the reaction window is settled by a rule of thumb, as in fight4's bots
function quick(C) { const w = C.win, f = C.f[w.who], o = w.opts;
  if (w.kind === 'counter') return o[0];
  if (w.kind === 'hurt') return o.find((x) => x.t === 'cover') || o.find((x) => x.t === 'clinch') || o[o.length - 1];
  return f.st - CARDS[o[0].id].cost - TUNE.pressCost >= 2 ? o[0] : o[o.length - 1]; }
const settle = (C) => { while (C.phase === 'react') react(C, quick(C)); return C; };
// the answer the look-ahead expects: his habits if he has shown any, else the plain guard-the-head default
function habitAns(C, u) { const o = 1 - C.lead, h = C.hab[o], A = answers(C);
  if (h.n > 10) { const keys = Object.keys(h.ans), tot = keys.reduce((t, k) => t + h.ans[k], 0); let x = u * tot;
    for (const k of keys) { x -= h.ans[k]; if (x < 0) { const [t, zone] = k.split(':'); const a = A.find((y) => y.t === t && (y.zone || '') === (zone || '')); if (a) return a; } } }
  const f = C.f[o], cur = C.cur, first = cur.combo[0];
  if (f.st >= 1 && !f.broken && f.gm > 0) return A.find((a) => a.t === 'block' && a.zone === (CARDS[first].zone === 'body' ? 'body' : 'head')) || A[0];
  return A[0]; }
// THE CHEAP LOOK: what a plan is worth on paper - punches at their beats, the answer's stop, where he ends up standing
const OMEMO = new Map();
function cheapOdds(G, k, id, w) { const f = G.f[k], o = G.f[1 - k], T = TUNE;
  const key = [RT.nums, RT.spotOn, f.id, o.id, id, tileD(w), roped(w, 1 - k) ? 1 : 0, f.st <= T.tired ? 1 : 0, o.st <= T.tired ? 1 : 0, (f.head <= f.headMax * T.hurt) ? 1 : 0, (o.head <= o.headMax * T.hurt) ? 1 : 0, (o.body <= o.bodyMax * T.hurt) ? 1 : 0, f.broken ? 1 : 0, f.gm <= 0 ? 1 : 0, G.turnMode].join('/');
  let v = OMEMO.get(key); if (v === undefined) { v = odds(w, k, id, { def: { t: 'none' } }); if (OMEMO.size > 60000) OMEMO.clear(); OMEMO.set(key, v); }
  return v; }
function cheapScore(G, k, plan, home, style) { const w = { ...G, x: [...G.x], f: G.f.map((x) => ({ ...x })), cur: null };
  const mv = mvOf(plan), c = plan.combo, fi = plan.feint ? plan.fi || 0 : -1, mini = makeWalker(G, k, RT.turnFrac, stepLenFor(G, k));
  const room0 = roomCM(G, 1 - k);
  let v = 0, end = tileD(G);
  for (let i = 0; i < mv.length; i++) { for (const st of mv[i]) if (mini.step(st, false)) break;
    w.x[2] = mini.mini.x[2]; w.x[3] = mini.mini.x[3]; w.x[4] = mini.mini.x[4]; w.x[5] = mini.mini.x[5];   /* judge each punch from the spot it is thrown from */
    updateShim(w);
    if (i < c.length) { mini.beat(); const b = mini.beats[i];
      if (b && i !== fi) { const od = cheapOdds(G, k, c[i], w);   /* the faked card never lands: it is priced where it is faked, not as a punch */
        if (od.reach) v += ((od.hit - od.crit) * od.dmg + od.crit * od.critDmg) / 100 * fallOffFor(G, k, b.d, c[i]); } } }
  if (fi >= 0) v -= 1.6;   /* a feint against a blocker is a free counter for him (feintPunish) - it has to pay for that risk */
  end = mini.beats.length ? mini.beats[mini.beats.length - 1].tile : tileD(G);
  v -= RBOT.home * Math.abs(clamp01(end) - home);
  if (style === 'reader') v += (roped(w, 1 - k) ? 0.6 : 0) - (roped(w, k) ? 0.8 : 0);
  if (style === 'chaser') { v += 1.4 * (end <= 2 ? 1 : 0) + (roped(w, 1 - k) ? 1.2 : 0) + 0.03 * (room0 - roomCM(w, 1 - k)); }   /* cut the ring off: every cm of room he takes from the other man's back is his */
  if (style === 'outboxer' && end >= 2) v += 0.5;
  const nm = mv.reduce((t, x) => t + x.length, 0);
  v -= 0.15 * nm - 0.1 * c.length;   /* a step is worth having when it buys the range, a punch when it lands */
  if (G.turnMode !== 'slots' && planTime(plan) > budgetOf(G, k)) v -= 5;
  return v; }
// THE ANSWER LOOK: what each answer is worth on paper (shared by the house bot and the look-ahead's settle, so the
// leader sees the counters coming). w scales the habit noise: 0 = the plain best answer.
export function ansPick(G, r, w = 1, style) { const cur = G.cur, k = 1 - cur.k, f = G.f[k], A = answers(G), L = G.f[cur.k];
    const left = cur.combo.slice(cur.i), stopped = (a) => { let inc = 0;
      for (let j = 0; j < left.length; j++) { const id = left[j], od = odds(G, cur.k, id, { def: a, first: cur.i + j === 0 });
        if (!od.reach) continue; inc += (od.stop / 100) * (((od.hit - od.crit) * od.dmg + od.crit * od.critDmg) / 100); }
      return inc; };
    let best = A[0], bv = -1e9;
    for (const a of A) { let v = stopped(a) - 0.25 * a.cost;
      if (RBOT.def && ['block', 'slip', 'roll', 'clinch'].includes(a.t)) v += RBOT.def;   /* THE RING2D2 EARLY FIX: defense pays - the trace's answer mix (ring trades 46%, f4 defends 60%) is what starves the ring's volume and endings */
      if (a.t === 'trade') { const od = odds(G, k, a.id, { def: { t: 'none' } }), spot = fallOffFor(G, k, distCM(G), a.id);
        if (od.reach) v += ((od.hit - od.crit) * od.dmg + od.crit * od.critDmg) / 100 * spot + (left.length && CARDS[a.id].w <= CARDS[left[0]].w ? 1.5 : 0); }
      if (a.t === 'clinch' && (hurtHead(f) || hurtBody(f))) v += 2; if (a.t === 'clinch' && tileD(G) <= 1 && f.st < L.st) v += 0.8;
      if (a.t === 'back') { const room = roomCM(G, k); v += room >= 60 ? 0.6 : -1.5; }
      if ((a.t === 'slip' || a.t === 'roll') && left.length && CARDS[left[0]].w >= 2) v += 0.3;
      if (style === 'chaser') { if (a.t === 'back') v -= 1.5; if (a.t === 'trade') v += 0.5; if (a.t === 'clinch') v += 0.4; }   /* he wants contact, not ground */
      if (style === 'outboxer') { if (a.t === 'back') v += 0.4; if (a.t === 'trade') v -= 0.5; }   /* his game is the ground he keeps */
      v += (r() - 0.5) * RBOT.noise * 0.6 * w; if (v > bv) { bv = v; best = a; } }
    return best; }
// THE HOUSE BOT. house(home, style) - home: the tile he wants to stand at; style: 'chaser' | 'chaser2' | 'outboxer' | 'reader'.
function houseBot(home, style) {
  const lead = (G, r) => { const k = G.lead, f = G.f[k], o = G.f[1 - k]; let all = ringPlansOf(G); if (!all.length) return { step: 'none', combo: [] };
    { const free = hurtHead(o) || hurtBody(o) || TUNE.exch - G.ex <= 2;   /* fight4's LOCK1AP reserve: never lead himself under N stamina */
      if (!free) { if (f.st < RBOT.reserve) { const breath = all.filter((p) => !p.combo.length && !p.mv.some((x) => x.length) && !p.guard); if (breath.length) all = breath; }
        else { const q = all.filter((p) => f.st - planCost(p) >= RBOT.reserve); if (q.length) all = q; } } }
    if (all.length > RBOT.cap) all = some(all, RBOT.cap, r);   /* the cheap look runs on a sample; the sim-settle decides */
    const ranked = all.map((p) => [cheapScore(G, k, p, home, style), p]).sort((a, b) => b[0] - a[0]);
    const short = ranked.slice(0, Math.max(2, Math.floor(RBOT.N / 2))).map((x) => x[1]);
    for (const p of some(ranked.slice(Math.floor(RBOT.N / 2)).map((x) => x[1]), RBOT.N - short.length, r)) short.push(p);
    const seeds = [], us = []; for (let i = 0; i < RBOT.K; i++) { seeds.push(seedOf(r)); us.push(r()); }
    let best = short[0] || { step: 'none', combo: [] }, bv = -1e9;
    for (const p of short) { let v = 0;
      for (let i = 0; i < seeds.length; i++) { const C = cloneR(G, seeds[i]); setLead(C, p); if (C.phase === 'answer') setAnswer(C, ansPick(C, r, 1)); v += value(G, settle(C), k, home, style); }
      v = v / seeds.length + (r() - 0.5) * RBOT.noise; if (v > bv) { bv = v; best = p; } }
    return best; };
  const answer = (G, r) => ansPick(G, r, 1, style);
  const react = (G, r) => { const w = G.win, who = w.who, f = G.f[who], o = G.f[1 - who];
    let best = w.opts[w.opts.length - 1], bv = -1e9;
    for (const c of w.opts) { let v = 0;
      if (c.t === 'counter' || c.t === 'press') { const od = odds(G, who, c.id, { def: { t: 'none' }, counter: c.t === 'counter' }), spot = fallOffFor(G, who, distCM(G), c.id);
        if (od.reach) v = ((od.hit - od.crit) * od.dmg + od.crit * od.critDmg) / 100 * spot * (c.t === 'counter' ? 1.0 : 1.0); else v = -3; }
      else if (c.t === 'fire') v = 1.2; else if (c.t === 'cover') v = 1.0; else if (c.t === 'clinch') v = (hurtHead(f) || hurtBody(f) ? 1.6 : 0.7); else if (c.t === 'bank') v = f.st < 4 ? 0.9 : 0.2; else v = 0.4;   /* keep / stay */
      v += (r() - 0.5) * RBOT.noise * 0.4; if (v > bv) { bv = v; best = c; } }
    return best; };
  return { lead, answer, react, home, style }; }
export const houseBotOf = (id) => (id === 'chaser' ? houseBot(1, 'chaser') : id === 'outboxer' ? houseBot(3, 'outboxer') : houseBot(2, 'reader'));
export const HOUSE = { chaser: houseBotOf('chaser'), outboxer: houseBotOf('outboxer'), reader: houseBotOf('reader') };
export const STYLES2 = ['chaser', 'outboxer', 'reader'];
// THE PLANNER: one combination, one answer, one standing step - the same choices every turn of every bout (the fixed-lines bar).
// planOf(G) clamps the fixed plan to what is legal today (shorter when he cannot pay, the breath when he cannot move).
export function fixedBot(cfg) { const { step = 'none', combo = ['jab'], answer: want = { t: 'block', zone: 'head' }, react: wantR = null } = cfg;
  const lead = (G, r) => { const all = ringPlansOf(G).filter((p) => !p.feint && !p.turn);
    const hold = (p) => p.mv[p.mv.length - 1].length === 0;   /* one standing distance: the same step every turn, no exit drift */
    const match = all.filter((p) => hold(p) && p.step === step && p.combo.length <= combo.length && combo.slice(0, p.combo.length).every((id, i) => p.combo[i] === id));
    if (match.length) return match.sort((a, b) => b.combo.length - a.combo.length)[0];
    const any = all.filter((p) => p.combo.length <= combo.length && combo.slice(0, p.combo.length).every((id, i) => p.combo[i] === id));
    if (any.length) return any.sort((a, b) => b.combo.length - a.combo.length)[0];
    return all.find((p) => !p.combo.length && !p.feint && hold(p)) || { step: 'none', combo: [] }; };
  const answer = (G, r) => { const A = answers(G); const a = A.find((x) => x.t === want.t && (x.zone || '') === (want.zone || '') && (x.id || '') === (want.id || '')); return a || A[0]; };
  const react = (G, r) => { if (wantR) { const c = G.win.opts.find((x) => x.t === wantR.t && (x.id || '') === (wantR.id || '')); if (c) return c; } return G.win.opts[G.win.opts.length - 1]; };
  return { lead, answer, react, fixed: cfg }; }
// THE HEDGER: no thinking - he plays the safe line. Jab when it reaches without a step (a step only when nothing reaches),
// block high, and in the windows he takes the safe option (stay / keep / cover / bank - never a counter or a trade).
export const hedger = { lead: (G, r) => { let all = ringPlansOf(G).filter((p) => !p.feint && !p.guard && !p.turn && p.combo.length <= 1 && p.mv.every((x) => !x.length));
    if (all.length) return pick(all, r);
    all = ringPlansOf(G).filter((p) => !p.feint && !p.guard && !p.turn && p.combo.length <= 1);
    return all.length ? pick(all, r) : { step: 'none', combo: [] }; },
  answer: (G, r) => { const A = answers(G); return A.find((a) => a.t === 'block' && a.zone === 'head') || A.find((a) => a.t === 'none') || A[0]; },
  react: (G, r) => { const o = G.win.opts, safe = o.filter((x) => ['stay', 'keep', 'cover', 'bank'].includes(x.t)); return safe[safe.length - 1] || o[o.length - 1]; } };
