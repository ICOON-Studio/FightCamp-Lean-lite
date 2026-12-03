// FIGHT4M bots (S594, TASK FIGHT4MMA1): BOTH bots - level 1 (one-step house bot) and level 2 (two-step thinker with trust),
// plus Critic A's two habits (shoot, grind) and the fixed lines (including headkick and underhook).
// It never reads the hidden cards: every look-ahead of the defender replaces them with its own guess first.
import { NODES, nodeOf, wayOf, PTS as MAP_PTS, chainWay, fxEdge } from './fight4m_map.mjs'; // S596 GRAPPLEMAP2
import { CARDS, TUNE, RING, rngOf, dist, onRopes, cardsAt, planLegal, setLead, answers, setAnswer, react, ansKey, odds, godds, dmgOf, seenKey, canPlay, isG, posOf, distAt, tiesFor, cardCost, maxMoves, hurtHead, hurtBody, hurtLegs, shootP, endsCombo, canFake, kickOpens } from './fight4m_rules.mjs';
// S596 (B2): plan = each style's bot plays its plan as a MINIMUM (planW added to a plan card whose odds are planFloor+, only while the quota is unmet):
// wrestler a takedown try a round, submission man a hold a bout and a try to take it down (pull, shot, trip) a round, kicker a kick in kickPlan of his standing leads. trace = count distinct plans tried.
export const BOT = { N: 36, K: 5, K2: 3, M: 4, noise: 0.1, lead: 4, kd: 12, pts: 2, pos: 1, ropes: 2, prior: 0.45, see: 4, pb: 2, gen: 3, trust: 2, hold: 13, legW: 1.15, gsk: 0.65, tieW: 6.2, frameW: 3.2,
  lowW: 8, mapV: 1, strikerSafe: 0, plan: 1, planW: 5, planFloor: 30, kickPlan: 0.35, trace: 0, traceRows: [], teepRead: 0 };
// S596 (FIGHT4MMA3) the teep read: a level-2 defender who sees KICK at Mid from a man who led Teep in 2+ of his last 4 standing leads reads it as the Teep
// (and so weighs Step in / Block body against it); the read looks at his last 4 leads only, so it fades when he stops teeping.
let readLevel = 1;
export const teepHabit = (G, k) => (G.f[k].leads4 || []).filter((id) => id === 'teep').length >= 2;
const plOf = (G, k) => { const pl = (G.plan || [{}, {}])[k] || {}; return { shots: pl.r === G.round ? pl.shots || 0 : 0, kickShare: (pl.kicks || 0) / Math.max(1, pl.leads || 0), holds: (G.stats && G.stats['holdBy' + k]) || 0 }; };
export function planBonus(G, k, p) { if (!BOT.plan || !p.combo.length) return 0; const st = G.f[k].style, q = plOf(G, k), last = p.combo[p.combo.length - 1], c = CARDS[last];
  if (st === 'wrest' && !q.shots && ['shot', 'trip', 'lock'].includes(c.g)) return godds(G, k, last).p >= BOT.planFloor ? BOT.planW : 0;
  if (st === 'sub' && ((!q.holds && c.g === 'sub') || (!q.shots && ['shot', 'trip', 'pull'].includes(c.g)))) return godds(G, k, last).p >= BOT.planFloor ? BOT.planW : 0;
  if (st === 'kick' && posOf(G, k) === 'stand' && q.kickShare < BOT.kickPlan && p.combo.some((id) => CARDS[id].line === 'kick')) return BOT.planW;
  return 0; }
const ansBonus = (G, o, a) => (BOT.plan && a.t === 'shoot' && ['wrest', 'sub'].includes(G.f[o].style) && !plOf(G, o).shots && shootP(G, o, G.cur.combo[0]) >= BOT.planFloor ? BOT.planW : 0);
const reactBonus = (G, who, c) => (BOT.plan && G.f[who].style === 'sub' && !plOf(G, who).holds && (c.t === 'choke' || (G.win.kind === 'scramble' && c.t === 'sub')) ? BOT.planW : 0);
// S596 (B4): a shown kick says only KICK - the defender guesses which kick from what this man has thrown first before
const kickGuess = (G, r) => { const cur = G.cur, k = cur.k, f = G.f[k], h = G.hab[k].follow['^'] || {}, d = distAt(G, 0), left = f.st;
  const P = f.list.filter((id) => CARDS[id].line === 'kick' && canPlay(G, k, id, d) && cardCost(G, k, id) <= left && (cur.combo.length === 1 || kickOpens(f, id))); if (P.length < 2) return cur.combo[0];
  if (BOT.teepRead && readLevel > 1 && d === 2 && P.includes('teep') && teepHabit(G, k)) { if (!G.sim) G.stats.teepRead = (G.stats.teepRead || 0) + 1; return 'teep'; }
  const w = P.map((id) => (h[id] || 0) + BOT.prior * 3), tot = w.reduce((a, b) => a + b, 0); let x = r() * tot; for (let i = 0; i < P.length; i++) { x -= w[i]; if (x < 0) return P[i]; } return P[P.length - 1]; };
// S596 rev 4: the caught man sees only HOLD - he guesses Squeeze or Hold and Hit from what this holder did before; a shown GRAPPLE from a man who can fake is a shot or a faked strike
const wPick = (P, w, r) => { const tot = w.reduce((a, b) => a + b, 0); let x = r() * tot; for (let i = 0; i < P.length; i++) { x -= w[i]; if (x < 0) return P[i]; } return P[P.length - 1]; };
const holdGuess = (G, r) => { const k = G.cur.k, f = G.f[k], h = G.hab[k].follow['^'] || {}, P = ['squeeze', 'hhit', 'swap'].filter((id) => canPlay(G, k, id) && cardCost(G, k, id) <= f.st); return P.length < 2 ? G.cur.combo[0] : wPick(P, P.map((id) => (h[id] || 0) + BOT.prior * 3), r); };
const fakeGuess = (G, r) => { const k = G.cur.k, f = G.f[k], h = G.hab[k].follow['^'] || {}, d = dist(G), left = f.st - (TUNE.fakeCost || 0);
  if (wPick([0, 1], [(f.shotsLed || 0) + BOT.prior * 3, (f.fakes || 0) + BOT.prior * 3], r) === 0) return 'shot';
  const S = f.list.filter((id) => !isG(id) && CARDS[id].line !== 'kick' && canPlay(G, k, id, d) && cardCost(G, k, id) <= left); return S.length ? wPick(S, S.map((id) => (h[id] || 0) + BOT.prior), r) : 'shot'; };
const shownG = (G) => posOf(G, G.cur.k) === 'stand' && G.cur.combo.length === 1 && (G.cur.fake || G.cur.combo[0] === 'shot') && canFake(G.f[G.cur.k]);
const asSeen = (C, combo, G) => { C.cur.combo = [...combo]; if (shownG(G)) C.cur.fake = isG(combo[0]) ? 0 : 1; };
const seenOf = (G, r) => { const cur = G.cur, s = cur.combo.slice(0, cur.i || 1); if (!cur.i && TUNE.holdHide && posOf(G, cur.k) === 'hold') { s[0] = holdGuess(G, r); return s; } if (!cur.i && TUNE.fakeShot && shownG(G)) { s[0] = fakeGuess(G, r); return s; } if (TUNE.kickHide && !cur.i && posOf(G, cur.k) === 'stand' && CARDS[s[0]].line === 'kick') s[0] = kickGuess(G, r); return s; };
const pick = (list, r) => list[Math.floor(r() * list.length)];
const seedOf = (r) => Math.floor(r() * 1e9) + 1;

let edgeCache = null;
const dThreat = (G, k, d) => cardsAt(G, k, d).filter((id) => !isG(id)).map((id) => { const o = odds(G, k, id, { d }); return ((o.hit - o.crit) * o.dmg + o.crit * o.critDmg) / 100; }).sort((a, b) => b - a).slice(0, 2).reduce((a, b) => a + b, 0);
const sThreat = (G, k) => { const P = posOf(G, k); if (P !== 'stand') return dThreat(G, k, dist(G));
  const d0 = Math.min(3, dist(G)), v0 = dThreat(G, k, d0), v1 = dThreat(G, k, 1), v2 = dThreat(G, k, 2), v3 = dThreat(G, k, 3);
  return 0.5 * v0 + 0.2 * v2 + 0.3 * Math.max(v1, v2, v3); };

export function placeEdge(G, k, place) {
  const keep = { pos: G.pos, top: G.top, rung: G.rung, hold: G.hold, ties: G.ties, framed: G.framed, x: G.x, node: G.node };
  if (place) { Object.assign(G, place); G.hold = null; if (place.pos !== 'stand') G.x = [4, 5]; else if (keep.pos !== 'stand') G.x = [3, 5]; }
  const f = G.f[k], o = G.f[1 - k];
  let v = sThreat(G, k) - sThreat(G, 1 - k);
  if (G.pos === 'ground') {
    const cp = TUNE.ctrlByRung ? TUNE.ctrlRung[G.rung] : TUNE.ctrlPt;
    const subEdge = G.rung === 0 ? BOT.gsk * (f.a.bjj - o.a.bjj) : BOT.gsk * ((G.top === k ? 1.4 : -1.4) + (f.a.bjj - o.a.bjj));
    const frEdge = G.framed > 0 ? (G.top === k ? -BOT.frameW : BOT.frameW) : 0;
    const topBase = (G.top === k ? 1 : -1) * (cp * BOT.pts + 1.2 + (TUNE.map ? BOT.mapV * NODES[nodeOf(G)].v : 1.2 * G.rung));
    v += topBase + subEdge + frEdge;
  } else if (G.pos === 'clinch') {
    v += BOT.tieW * tiesFor(G, k) + BOT.gsk * 0.9 * (f.a.wrestle - o.a.wrestle) + BOT.gsk * 0.8 * (f.a.bjj - o.a.bjj);
  }
  Object.assign(G, keep); return v;
}
const PTS = { shot: 'tdPt', trip: 'tdPt', lock: 'tdPt', sweep: 'tdPt', pass: 'passPt', sub: 'holdPt' };
const gainOf = (G, k, c, id) => {
  const here = placeEdge(G, k), o = 1 - k, w = TUNE.map && G.pos === 'ground' && id ? wayOf(G, k, id) : null;
  if (w && w[3] !== 'hold' && id !== 'frame') { const to = w[3] === 'stand' ? { pos: 'stand', ties: 0, framed: 0 } : { pos: 'ground', top: w[4] ? k : G.top, rung: NODES[w[3]].rung, node: w[3], framed: 0 };
    return Math.max(0, placeEdge(G, k, to) - here) + (TUNE.mapDomPts0 && ['mount', 'back'].includes(w[1]) && ['mount', 'back'].includes(w[3]) ? 0 : TUNE.mapPts ? MAP_PTS[id] || 0 : w[4] ? TUNE.tdPt : w[2] === 'T' && w[3] !== 'stand' ? TUNE.passPt : 0) * BOT.pts; }
  const pts = PTS[c.g] ? TUNE[PTS[c.g]] * BOT.pts : 0;
  if (c.g === 'sub') return BOT.hold * 1.15 + pts;
  if (c.g === 'squeeze') return BOT.hold * 1.5;
  const nt = Math.max(-2, Math.min(2, (G.ties || 0) + (k === 0 ? 1 : -1)));
  const to = c.g === 'shot' || c.g === 'trip' ? { pos: 'ground', top: k, rung: 0, framed: 0 }
    : c.g === 'pull' ? { pos: 'ground', top: o, rung: 0, framed: 0 }
    : c.g === 'sweep' ? { pos: 'ground', top: k, rung: 0, framed: 0 } : c.g === 'lock' ? { pos: 'ground', top: k, rung: 1, framed: 0 }
    : c.g === 'pass' ? { pos: 'ground', top: k, rung: Math.min(2, G.rung + 1), framed: 0 }
    : c.g === 'frame' ? { pos: 'ground', top: G.top, rung: G.rung, framed: 1 }
    : c.g === 'pummel' ? { pos: 'clinch', ties: nt }
    : c.g === 'esc' ? (G.rung > 0 ? { pos: 'ground', top: o, rung: 0, framed: 0 } : { pos: 'stand', ties: 0, framed: 0 })
    : c.g === 'rise' || c.g === 'out' ? { pos: 'stand', ties: 0, framed: 0 }
    : c.g === 'tie' ? { pos: 'clinch', ties: nt } : null;
  return Math.max(0, (to ? placeEdge(G, k, to) - here : 0)) + pts + (c.g === 'pummel' && tiesFor(G, k) <= 0 ? BOT.pts : 0);
};
export const threat = (G, k) => cardsAt(G, k, dist(G)).map((id) => { const c = CARDS[id]; if (c.g) return (gainOf(G, k, c, id) * godds(G, k, id).p) / 100; const o = odds(G, k, id); return ((o.hit - o.crit) * o.dmg + o.crit * o.critDmg) / 100; }).sort((a, b) => b - a).slice(0, 3).reduce((a, b) => a + b, 0);

function stateKey(G) {
  const a = G.f[0], b = G.f[1];
  return [G.pos, G.top, G.rung, G.node || '', G.ties || 0, G.framed > 0 ? 1 : 0, G.hold ? G.hold.k + ':' + G.hold.lock + (TUNE.mapZone ? ':' + (G.hold.id || '') + (G.hold.sw ? 's' : '') : '') : '-', TUNE.mapStyleBot || TUNE.mapGrips ? fxEdge(G, 1) : '', dist(G), +onRopes(G, 0), +onRopes(G, 1),
    +(a.st <= TUNE.tired), +(b.st <= TUNE.tired), +(a.st <= 0), +(b.st <= 0), +hurtHead(a), +hurtBody(a), +hurtLegs(a), +!!a.broken, +!!a.covered,
    +hurtHead(b), +hurtBody(b), +hurtLegs(b), +!!b.broken, +!!b.covered].join('/');
}
const edge = (G, k) => {
  const key = edgeCache ? stateKey(G) : '';
  let v0 = edgeCache?.get(key);
  if (v0 === undefined) {
    const cp = TUNE.ctrlByRung ? TUNE.ctrlRung[G.rung] : TUNE.ctrlPt;
    const gSub = G.pos === 'ground' && !G.hold ? BOT.gsk * (G.f[0].a.bjj - G.f[1].a.bjj) : 0;
    v0 = threat(G, 0) - threat(G, 1)
      + (G.pos === 'ground' && !G.hold ? (G.top === 0 ? 1 : -1) * (2.5 + 2 * cp * BOT.pts + (TUNE.map ? 1.25 * BOT.mapV * NODES[nodeOf(G)].v : 1.5 * G.rung)) + gSub + (G.framed > 0 ? (G.top === 0 ? -BOT.frameW : BOT.frameW) : 0) : 0)
      + (TUNE.map && G.pos === 'ground' ? fxEdge(G, BOT.fxW || 0) : 0)
      + (G.pos === 'clinch' ? BOT.tieW * tiesFor(G, 0) + BOT.gsk * 0.8 * (G.f[0].a.wrestle - G.f[1].a.wrestle) + BOT.gsk * 0.7 * (G.f[0].a.bjj - G.f[1].a.bjj) : 0);
    if (edgeCache) { if (edgeCache.size > 8000) edgeCache.clear(); edgeCache.set(key, v0); }
  }
  return k === 0 ? v0 : -v0;
};
const LOCK_W = [0, 1, 2.8, 6.5];
const lockFor = (G, k) => { if (!G.hold) return 0; const bjj = G.f[G.hold.k].a.bjj, m = G.hold.k === k ? (bjj >= 6 ? 1.15 : bjj >= 4 ? 0.75 : 0.45) : 1; return (G.hold.k === k ? m : -1) * (LOCK_W[G.hold.lock] ?? G.hold.lock * 1.5); };

export function cloneG(G, seed) { const c = G.cur;
  return { ...G, r: rngOf(seed), sim: 1, f: G.f.map((f) => ({ ...f })), x: [...G.x], score: [...G.score], kds: [...G.kds], kdR: [...G.kdR], roundDealt: [...G.roundDealt], pts: [...G.pts], hold: G.hold && { ...G.hold },
    cur: c && { ...c, combo: [...c.combo], ans: c.ans && { ...c.ans }, thrown: [...c.thrown], landed: [...c.landed], prevJab: [...c.prevJab], bodyHit: [...c.bodyHit] }, win: G.win && { ...G.win, opts: [...G.win.opts] } }; }
const worth = (f) => f.head + 0.8 * f.body + BOT.legW * f.legs - BOT.lowW * Math.min(f.lowN || 0, TUNE.legCount || 0) + 0.3 * f.gm + 0.5 * f.st; // S596: each low-kick count toward hurt legs
export function value(G, C, k) { const d = (i) => worth(C.f[i]) - worth(G.f[i]);
  return d(k) - d(1 - k) + (C.over ? (C.winner === k ? 100 : C.winner < 0 ? 0 : -100) : BOT.lead * (C.lead === k ? 1 : -1))
    + BOT.kd * ((C.kds[k] - G.kds[k]) - (C.kds[1 - k] - G.kds[1 - k])) + BOT.pts * ((C.pts[k] - G.pts[k]) - (C.pts[1 - k] - G.pts[1 - k]))
    + BOT.pos * (C.over ? 0 : edge(C, k) - edge(G, k)) + BOT.hold * (C.over ? 0 : lockFor(C, k) - lockFor(G, k)) - BOT.ropes * (C.pos === 'stand' && onRopes(C, k) ? 1 : 0); }

export function quick(C) { const w = C.win, f = C.f[w.who], o = w.opts, has = (t) => o.find((x) => x.t === t);
  if (w.kind === 'counter') return o[0];
  if (w.kind === 'hurt') return has('cover') || has('clinch') || o[o.length - 1];
  if (w.kind === 'caught') return (f.a.wrestle >= 5 && has('dump')) || has('hit') || has('push') || o[0];
  if (w.kind === 'stuffed') return (f.a.bjj >= 6 && has('choke')) || (f.a.wrestle >= 6 && has('spin')) || has('knee') || o[o.length - 1];
  if (w.kind === 'follow') return f.a.bjj >= 5 || f.a.wrestle >= 6 ? has('follow') : has('letup');
  if (w.kind === 'kneeshot') return has('knee');
  if (w.kind === 'scramble') return (f.a.bjj >= 6 && has('sub')) || has('let') || o[0];
  return o[0].id && f.st - cardCost(C, w.who, o[0].id) - TUNE.pressCost >= 2 ? o[0] : o[o.length - 1]; }
const settle = (C) => { let n = 0; while (C.phase === 'react' && n++ < 20) react(C, quick(C)); return C; };

// every plan worth trying from here (pruned by stamina inside recursion for speed)
export function plansOf(G) { const k = G.lead, f = G.f[k], out = [], P = posOf(G, k);
  if (P === 'hold' && BOT.sqz3 && G.hold.k === k && G.hold.lock >= TUNE.tapAt - 1) { const q = ['squeeze', 'swap'].map((id) => ({ step: 'none', combo: [id] })).filter((x) => planLegal(G, x)); if (q.length) return q; } // GRAPPLEMAP3 (B7): one lock from the tap he squeezes
  if (P !== 'stand') { out.push({ step: 'none', combo: [] }); const L = cardsAt(G, k, dist(G)), max = P === 'hold' ? 1 : TUNE.gComboMax;
    for (const a of L) { const ca = cardCost(G, k, a); if (ca > f.st) continue; out.push({ step: 'none', combo: [a] });
      if (max > 1 && (!isG(a) || chainWay(G, k, a)) && !(TUNE.kickLast && CARDS[a].line === 'kick')) for (const b of L) if (b !== a && !(isG(a) && isG(b)) && ca + cardCost(G, k, b) <= f.st) out.push({ step: 'none', combo: [a, b] }); }
    return out.filter((p) => planLegal(G, p)); }
  const d0 = dist(G), room = k === 0 ? G.x[0] : RING - 1 - G.x[1], M = maxMoves(f), pres = [[]];
  if (f.st >= 1 && M >= 1) { if (d0 > 1) pres.push(['in']); if (room > 0 && d0 < 4) pres.push(['back']); if (room === 0) pres.push(['circle']); if (M >= 2 && d0 > 2 && f.st >= 2) pres.push(['in', 'in']); }
  for (const pre of pres) { const sc = pre.length; if (sc > f.st) continue;
    const d = d0 + pre.reduce((t, x) => t + (x === 'in' ? -1 : x === 'back' ? 1 : 0), 0), L = f.list.filter((id) => canPlay(G, k, id, d));
    out.push({ step: pre[0] || 'none', combo: [], mv: [pre] });
    const rec = (combo, left) => {
      for (const id of L) { const cid = CARDS[id].cost; if (cid > left || combo.includes(id)) continue;
        const c2 = [...combo, id], used = sc + c2.length, mv = [pre, ...c2.slice(1).map(() => []), []];
        if (used <= TUNE.seqMax) out.push({ step: pre[0] || 'none', combo: c2, mv });
        if (!isG(id) && d < 4 && sc < M && left - cid >= 1 && used + 1 <= TUNE.seqMax) out.push({ step: pre[0] || 'none', combo: c2, mv: [...mv.slice(0, -1), ['back']] });
        if (!endsCombo(f, id, c2.length - 1) && c2.length < TUNE.comboMax && used < TUNE.seqMax) rec(c2, left - cid); } };
    rec([], f.st - sc); }
  const base = out.filter((x) => x.combo.length && (!TUNE.guardP || x.combo.length <= TUNE.guardP) && !x.combo.some(isG));
  if (TUNE.leadGuard && f.gm > 0 && !f.broken) for (const q of base) out.push({ ...q, guard: 1 });
  if (TUNE.hipsBack) for (const q of base) out.push({ ...q, hips: 1 });
  if (canFake(f)) for (const q of base) if (q.combo.length === 1) out.push({ ...q, fake: 1 });
  const noPull = BOT.noPullWr && f.style === 'wrest' && ['box', 'kick'].includes(G.f[1 - k].style); // GRAPPLEMAP3 (B7): a wrestler never pulls guard on a striker
  return out.filter((p) => planLegal(G, p) && !(noPull && p.combo.includes('pull'))); }
function some(list, n, r) { if (list.length <= n) return list; const a = [...list]; for (let i = 0; i < n; i++) { const j = i + Math.floor(r() * (a.length - i)); [a[i], a[j]] = [a[j], a[i]]; }   /* S596: the swap was a no-op (MMACRIT2-A) - the bot only ever saw the first n plans */  return a.slice(0, n); }

export function pattern(see, sk0) { let bz = 0; for (const sk in see) { if (sk === sk0) continue; const parts = sk.split(':'); if (parts.length === 3 && parts[1] !== 'g') { const z = parts[1] === 'legs' && TUNE.mergeCheck ? 'body' : parts[1]; bz += see[sk]['block:' + z] || 0; } } return bz; }
export function habitAnswer(C, u) { const o = 1 - C.cur.k, A = answers(C), h = C.hab[o].ans, sk = seenKey(C, C.cur.combo[0]), hs = C.hab[o].see[sk] || {}, c0 = CARDS[C.cur.combo[0]], keys = [...new Set(A.map(ansKey))],
    sensible = C.cur.fake || c0.g ? 'grd' : c0.zone === 'legs' ? (TUNE.mergeCheck ? 'block:body' : 'block:legs') : 'block:' + c0.zone,
    bz = BOT.gen && !c0.g && !C.cur.fake ? pattern(C.hab[o].see, sk) : 0,
    w = keys.map((kk) => 1.5 * (h[kk] || 0) + BOT.see * (hs[kk] || 0) + (kk === sensible && !c0.g ? BOT.gen * bz : 0) + BOT.prior * (kk === sensible ? BOT.pb : 1)), tot = w.reduce((a, b) => a + b, 0);
  let x = u * tot, key = keys[keys.length - 1]; for (let i = 0; i < keys.length; i++) { x -= w[i]; if (x < 0) { key = keys[i]; break; } }
  const same = A.filter((a) => ansKey(a) === key); return same[Math.floor(u * 997) % same.length]; }

function guessCombo(G, r) { const cur = G.cur, k = cur.k, f = G.f[k], h = G.hab[k].follow, seen = seenOf(G, r), out = [...seen]; let left = f.st - (cur.i ? 0 : cardCost(G, k, seen[0]));
  while (out.length < cur.combo.length) { const prev = out[out.length - 1], lastSlot = out.length === cur.combo.length - 1;
    const P = f.list.filter((id) => !out.includes(id) && (lastSlot || !(isG(id) || (TUNE.kickLast && CARDS[id].line === 'kick'))) && cardCost(G, k, id) <= left && canPlay(G, k, id, distAt(G, out.length))); if (!P.length) break;
    const w = P.map((id) => ((h[prev] || {})[id] || 0) + BOT.prior), tot = w.reduce((a, b) => a + b, 0); let x = r() * tot, id = P[P.length - 1]; for (let i = 0; i < P.length; i++) { x -= w[i]; if (x < 0) { id = P[i]; break; } }
    out.push(id); left -= cardCost(G, k, id); }
  return out; }

function leadValue(G, plan, k, seeds, us, fixed, pm = -1) { let v = 0;
  for (let i = 0; i < seeds.length; i++) { const C = cloneG(G, seeds[i]); setLead(C, plan);
    if (C.phase === 'answer') {
      const a = fixed && (pm < 0 ? i % 3 !== 2 : (i + 0.5) / seeds.length < pm) ? answers(C).find((x) => ansKey(x) === ansKey(fixed) && (x.id || '') === (fixed.id || '')) : null;
      setAnswer(C, a || habitAnswer(C, us[i]));
    }
    v += value(G, settle(C), k); }
  return v / seeds.length; }

const TR = new WeakMap();
export function trustOf(G, k) { const o = 1 - k; let t = TR.get(G); if (!t) TR.set(G, (t = [{ hit: 0, n: 0, pred: null }, { hit: 0, n: 0, pred: null }])); const tr = t[k], p = tr.pred;
  if (p) { if (G.hab[o].n > p.tot) { tr.n++; if (((G.hab[o].see[p.sk] || {})[p.key] || 0) > p.c) tr.hit++; } tr.pred = null; }
  return tr; }

// GRAPPLEMAP4 (level-1 bot): a striker on the ground with a submission man 3+ better at jiu-jitsu takes the striker's ways out - on top he strikes, stands
// up or locks an arm instead of climbing (each climb hands the man underneath a move into his guard game); underneath he frames and gets up instead of recovering guard
const SAFE_DROP = { top: ['kob', 'mnt', 'tback', 'pass'], bot: ['rguard', 'sweep'] };
export const strikerSafe = (G, k, P, plans) => { if (!BOT.strikerSafe || !TUNE.map || !SAFE_DROP[P] || !['box', 'kick'].includes(G.f[k].style) || G.f[1 - k].a.bjj - G.f[k].a.bjj < 3) return plans;
  const kept = plans.filter((p) => !p.combo.some((id) => SAFE_DROP[P].includes(id))); return kept.some((p) => p.combo.length) ? kept : plans; };
export function chooseLead(G, r, level = 1) {
  if (!G.sim) edgeCache = new Map();
  const k = G.lead, P = posOf(G, k), raw = level === 1 ? strikerSafe(G, k, P, plansOf(G)) : plansOf(G);
  const all = P !== 'stand' && P !== 'hold' && raw.some((p) => p.combo.length > 0) ? raw.filter((p) => p.combo.length > 0) : raw;
  const short = all.filter((p) => p.combo.length <= 1 && !p.guard && !p.hips && !p.fake), fakeP = all.filter((p) => p.fake);
  const gEnd = all.filter((p) => p.combo.length > 1 && isG(p.combo[p.combo.length - 1]));
  const guardP = all.filter((p) => p.guard && p.combo.length <= 2 && (!p.mv || p.mv.reduce((t, m) => t + m.length, 0) <= 1));
  const hipsP = all.filter((p) => p.hips && p.combo.length <= 2 && (!p.mv || p.mv.reduce((t, m) => t + m.length, 0) <= 1));
  const combos = all.filter((p) => p.combo.length > 1 && !p.guard && !p.hips && !isG(p.combo[p.combo.length - 1]));
  const plans = [...some(short, BOT.N, r), ...some(combos, Math.ceil(BOT.N * 0.7), r), ...some(gEnd, 10, r), ...some(guardP, 8, r), ...some(hipsP, 12, r), ...some(fakeP, 8, r)];
  const seeds = [], us = [], memo = new Map(); for (let i = 0; i < BOT.K; i++) { seeds.push(seedOf(r)); us.push(r()); }
  const tr = level > 1 && BOT.trust && !G.sim ? trustOf(G, k) : null, pm = tr ? ((2 / 3) * (tr.hit + BOT.trust)) / (tr.n + BOT.trust) : -1;
  if (BOT.trace && !G.sim) BOT.traceRows.push([P, all.length, plans.length, new Set(plans.map((p) => JSON.stringify(p))).size]);
  let best = plans[0] || { step: 'none', combo: [] }, bv = -1e9, bf = null;
  for (const p of plans) {
    let fixed = null;
    if (level > 1 && p.combo.length) {
      const key = [p.mv ? p.mv[0].join('.') : p.step, p.combo[0], p.combo.length, p.guard ? 1 : 0, p.hips ? 1 : 0, p.fake ? 1 : 0].join('/');
      if (!memo.has(key)) { const C = cloneG(G, seedOf(r)); C.hab = G.hab; setLead(C, p); memo.set(key, C.phase === 'answer' ? chooseAnswer(C, r, 1, BOT.K2) : null); }
      fixed = memo.get(key);
    }
    const v = leadValue(G, p, k, seeds, us, fixed, pm) + planBonus(G, k, p) + (r() - 0.5) * 20 * BOT.noise;
    if (v > bv) { bv = v; best = p; bf = fixed; }
  }
  if (tr && bf && best.combo.length) { const C = cloneG(G, 1); setLead(C, best); const sk = seenKey(C, best.combo[0]), key = ansKey(bf); tr.pred = { sk, key, c: (G.hab[1 - k].see[sk] || {})[key] || 0, tot: G.hab[1 - k].n }; }
  return best;
}

function likelyCombos(G, r) {
  const cur = G.cur, k = cur.k, f = G.f[k], seen = seenOf(G, r), n = cur.combo.length, out = [];
  const left0 = f.st - (cur.i ? 0 : cardCost(G, k, seen[0]));
  const rec = (c, l) => { if (c.length === n) { out.push(c); return; } if (out.length >= 24) return;
    const lastSlot = c.length === n - 1, d = distAt(G, c.length);
    for (const id of f.list) if (!c.includes(id) && (lastSlot || !(isG(id) || (TUNE.kickLast && CARDS[id].line === 'kick'))) && cardCost(G, k, id) <= l && canPlay(G, k, id, d)) rec([...c, id], l - cardCost(G, k, id)); };
  rec(seen, left0);
  if (out.length < 2) return out;
  const seeds = [seedOf(r), seedOf(r)], us = seeds.map(() => r());
  const rated = out.map((c) => { let v = 0; for (let i = 0; i < seeds.length; i++) { const C = cloneG(G, seeds[i]); asSeen(C, c, G); if (C.phase === 'answer') setAnswer(C, habitAnswer(C, us[i])); v += value(G, settle(C), k); } return [v, c]; }).sort((a, b) => b[0] - a[0]);
  return rated.slice(0, 2).map((x) => x[1]);
}

function scenarios(G, r, level, n) { const sc = [];
  if (level > 1 && G.cur.combo.length > (G.cur.i || 1)) { const top = likelyCombos(G, r); for (let i = 0; i < n; i++) sc.push((i < n / 2 ? top[0] : i < (4 * n) / 5 ? top[1] : null) || guessCombo(G, r)); }
  else for (let i = 0; i < n; i++) sc.push(guessCombo(G, r));
  return sc; }

export function chooseAnswer(G, r, level = 1, kScen = BOT.K) {
  if (!G.sim) edgeCache = new Map();
  readLevel = level; const cur = G.cur, o = 1 - cur.k, sc = scenarios(G, r, level, kScen), seeds = sc.map(() => seedOf(r)); let best = { t: 'none' }, bv = -1e9;
  for (const a of answers(G)) { let v = 0; for (let i = 0; i < sc.length; i++) { const C = cloneG(G, seeds[i]); asSeen(C, sc[i], G); setAnswer(C, a); v += value(G, settle(C), o); }
    v = v / sc.length + ansBonus(G, o, a) + (r() - 0.5) * 20 * BOT.noise; if (v > bv) { bv = v; best = a; } }
  return best; }

export function chooseReact(G, r, level = 1) {
  if (!G.sim) edgeCache = new Map();
  const w = G.win, hidden = w.who !== G.cur.k, sc = hidden ? scenarios(G, r, level, BOT.M) : Array(BOT.M).fill(G.cur.combo), seeds = sc.map(() => seedOf(r)); let best = w.opts[w.opts.length - 1], bv = -1e9;
  for (const c of w.opts) { let v = 0; for (let i = 0; i < sc.length; i++) { const C = cloneG(G, seeds[i]); if (hidden) asSeen(C, sc[i], G); else C.cur.combo = [...sc[i]]; react(C, c); v += value(G, settle(C), w.who); }
    v = v / sc.length + reactBonus(G, w.who, c) + (r() - 0.5) * 20 * BOT.noise; if (v > bv) { bv = v; best = c; } }
  return best; }

export const oddsBot = (level = 1) => ({ lead: (G, r) => chooseLead(G, r, level), answer: (G, r) => chooseAnswer(G, r, level), react: (G, r) => chooseReact(G, r, level) });
export const randomBot = { lead: (G, r) => pick(plansOf(G), r), answer: (G, r) => pick(answers(G), r), react: (G, r) => pick(G.win.opts, r) };

// FIXED LINES & CRITIC HABITS
const tryPlans = (G, combos) => { for (const combo of combos) for (const pre of [[], ['in'], ['back'], ['in', 'in']]) { const p = { step: pre[0] || 'none', combo, mv: [pre, ...combo.map(() => [])] }; if (planLegal(G, p)) return p; } return null; };
const breath = { step: 'none', combo: [] };
const ans = (G, want) => answers(G).find((a) => want.some((w) => (a.t === w.t || (w.t === 'grd' && a.t === 'cw')) && (!w.zone || a.zone === w.zone))) || { t: 'none' }; // GRAPPLEMAP3: Defend = the counter-way when one is shown
const off = (G, P) => P === 'top' ? tryPlans(G, [['pass'], ['gpunch']]) : P === 'bot' ? tryPlans(G, [['frame'], ['esc']]) : P === 'hold' ? tryPlans(G, [['squeeze']]) : tryPlans(G, [['out'], ['knee']]);
const line = (standCombos, standAns, ground) => ({
  lead: (G) => { const P = posOf(G, G.lead); return (P === 'stand' ? tryPlans(G, standCombos) : (ground && ground(G, P)) || off(G, P)) || breath; },
  answer: (G) => { const P = posOf(G, 1 - G.cur.k); return ans(G, P === 'stand' ? standAns : P === 'hold' ? [{ t: 'esc' }, { t: 'stack' }, { t: 'grd' }] : [{ t: 'block', zone: 'head' }]); },
  react: (G) => G.win.opts[0] });

const gp = (G, ids) => { for (const id of ids) { const p = { step: 'none', combo: [id] }; if (planLegal(G, p)) return p; } return null; };
export const makeHabits = (level = 1) => {
  const b = oddsBot(level);
  return {
    // Critic A habit 1: shoot under everything standing whenever legal
    shoot: { lead: b.lead, react: b.react, answer: (G, r) => answers(G).find((a) => a.t === 'shoot') || b.answer(G, r) },
    // Critic A habit 2: the grinder - bot standing/clinch; on top only Ground Punch (never pass/stand/sub); bottom only Get Up; hold Squeeze/Escape
    // Critic A (MMACRIT2) the teep line: leads Teep every time he stands and can; the bot decides everything else
    teep: { answer: b.answer, react: b.react, lead: (G, r) => (posOf(G, G.lead) === 'stand' && tryPlans(G, [['teep']])) || b.lead(G, r) },
    grind: { react: b.react,
      lead: (G, r) => { const P = posOf(G, G.lead); return (P === 'top' ? gp(G, ['gpunch']) : P === 'bot' ? gp(G, ['esc']) : P === 'hold' ? gp(G, ['squeeze']) : null) || b.lead(G, r); },
      answer: (G, r) => { const P = posOf(G, 1 - G.cur.k); if (P === 'hold') return answers(G).find((a) => a.t === 'esc') || answers(G).find((a) => a.t === 'grd') || { t: 'none' }; return b.answer(G, r); } },
  };
};
export const HABITS = makeHabits(1);

const bot1 = oddsBot(1);
export const LINES = {
  random: randomBot,
  legs: line([['lowk']], [{ t: 'block', zone: 'head' }]),
  shots: line([['jab', 'shot'], ['shot']], [{ t: 'grd' }, { t: 'block', zone: 'head' }], (G, P) => P === 'top' ? tryPlans(G, [['pass'], ['tsub'], ['gpunch']]) : null),
  pull: line([['jab']], [{ t: 'clinch' }, { t: 'block', zone: 'head' }], (G, P) => P === 'bot' ? tryPlans(G, [['gsub'], ['sweep'], ['frame'], ['esc']]) : P === 'top' ? tryPlans(G, [['tsub'], ['pass'], ['rise']]) : P === 'clinch' ? tryPlans(G, [['pull'], ['pummel']]) : null),
  stall: line([['jab', 'cross'], ['jab']], [{ t: 'block', zone: 'head' }, { t: 'grd' }], (G, P) => P === 'hold' ? tryPlans(G, [['squeeze']]) : breath),
  stallG: { lead: (G, r) => (G.pos === 'ground' && !(G.hold && G.hold.k === G.lead) ? breath : bot1.lead(G, r)),
    answer: (G, r) => (G.pos === 'ground' ? ans(G, [{ t: 'grd' }, { t: 'block', zone: 'head' }]) : bot1.answer(G, r)), react: bot1.react },
  // S596 fixed line A: low kick at Mid every time, Block low against everything (tests the 3-kick leg counter); on the ground the generic exits
  kicklow: line([['lowk'], ['jab', 'lowk']], [{ t: 'block', zone: 'body' }, { t: 'block', zone: 'head' }]),
  // S596 fixed line B: the body-lock bully - clinches every answer, pummels to a tie, Body Lock / Trip / Knee; on top passes and arm-locks
  locker: { lead: (G) => { const k = G.lead, P = posOf(G, k); if (P === 'stand') return tryPlans(G, [['jab', 'shot'], ['knee'], ['jab']]) || breath;
      if (P === 'clinch') return (tiesFor(G, k) <= 0 ? tryPlans(G, [['pummel'], ['knee']]) : tryPlans(G, [['lock'], ['trip'], ['knee']])) || breath;
      if (P === 'top') return tryPlans(G, [['pass'], ['tsub'], ['elbow'], ['gpunch']]) || breath; if (P === 'bot') return tryPlans(G, [['frame'], ['sweep'], ['esc']]) || breath;
      return tryPlans(G, [['squeeze'], ['hhit']]) || breath; },
    answer: (G) => { const o = 1 - G.cur.k, P = posOf(G, o); if (P === 'stand') return ans(G, [{ t: 'clinch' }, { t: 'grd' }, { t: 'block', zone: 'head' }]);
      if (P === 'clinch') return ans(G, tiesFor(G, o) <= 0 ? [{ t: 'pummel' }, { t: 'grd' }] : [{ t: 'grd' }, { t: 'block', zone: 'head' }]); if (P === 'hold') return ans(G, [{ t: 'stack' }, { t: 'esc' }, { t: 'grd' }]);
      return ans(G, [{ t: 'grd' }, { t: 'block', zone: 'head' }]); },
    react: (G) => G.win.opts[0] },
  // New fixed line 1 (Critic B's balance-risk line): steps back to Mid/Long for Head Kick (or Body Jab -> Head Kick / Body Kick), steps back when pressed
  headkick: {
    lead: (G) => { const P = posOf(G, G.lead);
      if (P === 'stand') { for (const pre of (dist(G) <= 1 ? [['back'], ['circle'], []] : [[], ['back'], ['in']])) for (const combo of [['bjab', 'headk'], ['headk'], ['bodyk'], ['cross'], ['jab']]) { const p = { step: pre[0] || 'none', combo, mv: [pre, ...combo.slice(1).map(() => []), []] }; if (planLegal(G, p)) return p; } return breath; }
      return (P === 'top' ? tryPlans(G, [['rise'], ['gpunch']]) : off(G, P)) || breath; },
    answer: (G) => { const P = posOf(G, 1 - G.cur.k); if (P === 'stand') return ans(G, dist(G) <= 1 ? [{ t: 'back' }, { t: 'block', zone: 'head' }] : [{ t: 'block', zone: 'head' }, { t: 'back' }]);
      return ans(G, P === 'hold' ? [{ t: 'esc' }, { t: 'stack' }, { t: 'grd' }] : [{ t: 'block', zone: 'head' }]); },
    react: (G) => G.win.opts[0] },
  // S596 rev 4: Critic B's (MMACRIT3) wrestler line - Shoot under every shown kick and heavy punch; on top Elbow + Ground Punch only; Defend everything underneath
  toprider: { react: bot1.react,
    lead: (G, r) => (posOf(G, G.lead) === 'top' && tryPlans(G, [['elbow', 'gpunch'], ['gpunch'], ['elbow']])) || bot1.lead(G, r),
    answer: (G, r) => { const o = 1 - G.cur.k, P = posOf(G, o), c0 = CARDS[G.cur.combo[0]]; if (P === 'stand' && !G.cur.fake && (c0.line === 'kick' || c0.w === 3)) { const a = answers(G).find((x) => x.t === 'shoot'); if (a) return a; }
      if (P === 'bot' || P === 'hold') return ans(G, [{ t: 'grd' }]); return bot1.answer(G, r); } },
  // New fixed line 2 (the clinch underhook & knee bully): clinches every standing exchange, pummels for ties, spams knees and trips
  underhook: {
    lead: (G) => { const k = G.lead, P = posOf(G, k);
      if (P === 'stand') return tryPlans(G, [['knee'], ['hook'], ['jab']]) || breath;
      if (P === 'clinch') return (tiesFor(G, k) <= 0 ? tryPlans(G, [['pummel'], ['knee']]) : tryPlans(G, [['hknee', 'knee'], ['knee', 'trip'], ['trip'], ['knee']])) || breath;
      if (P === 'top') return tryPlans(G, [['pass'], ['tsub'], ['elbow'], ['gpunch']]) || breath;
      if (P === 'bot') return tryPlans(G, [['frame'], ['esc'], ['sweep']]) || breath;
      return tryPlans(G, [['squeeze'], ['hhit']]) || breath; },
    answer: (G) => { const o = 1 - G.cur.k, P = posOf(G, o);
      if (P === 'stand') return ans(G, [{ t: 'clinch' }, { t: 'in' }, { t: 'block', zone: 'head' }]);
      if (P === 'clinch') return ans(G, tiesFor(G, o) <= 0 ? [{ t: 'pummel' }, { t: 'block', zone: 'head' }] : [{ t: 'block', zone: 'head' }, { t: 'grd' }]);
      if (P === 'hold') return ans(G, [{ t: 'stack' }, { t: 'esc' }, { t: 'grd' }]);
      return ans(G, [{ t: 'grd' }, { t: 'block', zone: 'head' }]); },
    react: (G) => G.win.opts[0] },
};
