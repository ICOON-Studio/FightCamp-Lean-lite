// GRID BOTS (S579, GRIDBOT1; critics PCCRIT1/2: "pressure beats the bots 71-74% - the instrument is too weak to balance on").
// Two smarter bots for proto/twohands/grid_rules.mjs. Pure: no DOM.
//   fairAction(G, r)   - THE PLAYER MODEL: a free fighter (not bound by a shown intent, like the player) who READS what the
//                        opponent shows for his next turn (step + punches, red tiles), his visible guard, and guesses his hidden
//                        counter from what he did last turn. Each turn it scores every reachable tile x every card list and
//                        plays the best one (dealt - taken, cheap on stamina). Used as the player's side in grid_sim / grid_lines.
//   readerIntent(G, k) - THE READER: the committed opponent (he still shows and does his next turn honestly) who READS YOUR
//                        HABITS: how often you step out of his red tiles, counter his shown punch (straight or hook), or guard
//                        it, and which punches you throw - then shows the punch you answer worst and sets the counter for the
//                        punch you throw most. 1 turn in 4 it plays the plain plan, so it is not a fixed line itself.
import { CARDS, N, TUNE, FAST, deck, dist, why, act, botAction, stepCost, apOf, intentSpot, planIntent, withSecond } from './grid_rules.mjs';

// what the fair bot may read of his next turn: 'full' (step + both punches, as the page shows), 'nosecond' (the second punch
// hidden), 'none' (nothing shown: it guards against his best punch after one step in). A liar opponent is the tool's job
// (grid_fair.mjs lie=0.25 puts a different plan in f.shownIntent; the bot always reads shownIntent first).
export const BOTCFG = { info: 'full', depth: 2, top: 10, reply: 'fair' };   /* reply: who answers in the look-ahead - 'fair' (a free man) or 'bot' (the committed opponent: he does what he showed) */   /* depth 2: the best `top` plans are played out on a copy of the bout and his best reply follows (his hidden counter as guessed) */
const onRopes = (p) => p.x === 0 || p.y === 0 || p.x === N - 1 || p.y === N - 1;
const COUNTER_OF = { straight: 'slip', hook: 'pullc' };

// ---------------------------------------------------------------- the fair bot (player model)
// where can I end my steps (0, 1 or 2 steps) and what does it cost
function paths(G, k) { const f = G.f[k], o = G.f[1 - k], out = [{ x: f.x, y: f.y, ap: 0, mom: f.mom, steps: [], closer: 0 }], sv = { x: f.x, y: f.y, free: f.free }; if (f.noStep) return out;
  const ok = (p) => p.x >= 0 && p.y >= 0 && p.x < N && p.y < N && !(p.x === o.x && p.y === o.y);
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; const p1 = { x: sv.x + a, y: sv.y + b }; if (!ok(p1)) continue;
    f.x = sv.x; f.y = sv.y; f.free = sv.free; const c1 = stepCost(G, k, p1.x, p1.y); if (c1 > f.ap) continue;
    const d0 = dist(sv, o), d1 = dist(p1, o), m1 = Math.max(0, Math.min(3, f.mom + (d1 < d0 ? 1 : d1 > d0 ? -1 : 0)));
    out.push({ x: p1.x, y: p1.y, ap: c1, mom: m1, steps: [p1], closer: d1 < d0 ? 1 : 0, d0 });
    for (let c = -1; c <= 1; c++) for (let e = -1; e <= 1; e++) { if (!c && !e) continue; const p2 = { x: p1.x + c, y: p1.y + e }; if (!ok(p2) || (p2.x === sv.x && p2.y === sv.y)) continue;
      f.x = p1.x; f.y = p1.y; f.free = c1 === 0 ? 0 : sv.free; const c2 = stepCost(G, k, p2.x, p2.y); if (c1 + c2 > f.ap) continue;
      const d2 = dist(p2, o); out.push({ x: p2.x, y: p2.y, ap: c1 + c2, mom: Math.max(0, Math.min(3, m1 + (d2 < d1 ? 1 : d2 > d1 ? -1 : 0))), steps: [p1, p2], closer: d2 < d1 || d1 < d0 ? 1 : 0, d0 }); } }
  f.x = sv.x; f.y = sv.y; f.free = sv.free;
  const best = new Map(); for (const p of out) { const key = `${p.x},${p.y}`, q = best.get(key); if (!q || p.ap < q.ap || (p.ap === q.ap && p.mom > q.mom)) best.set(key, p); } return [...best.values()]; }

// card lists to try: [feint?] + up to 3 punches in order + [counter?]
function cardLists(f) { const dk = deck(f), atk = dk.filter((c) => CARDS[c].type === 'A' && !f.cool[c]), ctr = dk.filter((c) => CARDS[c].type === 'C' && !f.cool[c]), out = [];
  const grow = (seq, ap) => { out.push(seq); if (seq.length >= 3) return; for (const c of atk) { const rep = seq.filter((x) => x === c).length; if (rep && CARDS[c].cd) continue; const cost = CARDS[c].ap + rep; if (cost <= ap) grow([...seq, c], ap - cost); } };
  grow([], f.ap); const lists = [];
  for (const s of out) for (const fe of dk.includes('feint') && !f.cool.feint ? [0, 1] : [0]) { lists.push([...(fe ? ['feint'] : []), ...s]); for (const c of ctr) lists.push([...(fe ? ['feint'] : []), ...s, c]); }
  return lists; }

// his hidden counter, guessed: he showed "sits back" last turn (I saw it) -> 60% he set one; which one by how the plain bot picks
function guessCounter(G, k) { const f = G.f[k], o = G.f[1 - k], prev = f.sawPrev; if (!prev || CARDS[prev.act]) return { p: 0 };
  const dk = deck(o), kind = f.style === 'press' && dk.includes('pullc') ? 'hook' : dist(f, o) >= 3 && dk.includes('checkh') ? 'step' : dk.includes('slip') ? 'straight' : null;
  return kind ? { p: Math.min(0.85, 0.6 + 0.05 * f.ctrSeenOf), kind, card: kind === 'hook' ? 'pullc' : kind === 'step' ? 'checkh' : 'slip' } : { p: 0 }; }

// nothing shown: the most he can land on me next turn from distance d - his free first step toward me (pressure) or none,
// 1 action point a step, then the best punch list his points still buy at the new distance
function threat(o, d, P, noStep) { const ap = 3 + (o.lead ? 1 : 0), atk = deck(o).filter((c) => CARDS[c].type === 'A' && (o.cool[c] || 0) <= 1); let best = 0;
  for (let k = 0; k <= (noStep ? 0 : 3); k++) { const dd = d - k; if (dd < 1) break; const cost = Math.max(0, k - (o.style === 'press' ? 1 : 0)); if (cost > ap) break; let left = ap - cost, dmg = 0; const used = {};
    for (;;) { const c = atk.filter((x) => CARDS[x].reach.includes(dd) && !(used[x] && CARDS[x].cd) && CARDS[x].ap + (used[x] || 0) <= left).sort((x, y) => CARDS[y].dmg / (CARDS[y].ap + (used[y] || 0)) - CARDS[x].dmg / (CARDS[x].ap + (used[x] || 0)))[0];
      if (!c) break; dmg += CARDS[c].dmg + (CARDS[c].ap >= 2 && o.a.power >= 8 ? 1 : 0) + (onRopes(P) ? 1 : 0); left -= CARDS[c].ap + (used[c] || 0); used[c] = (used[c] || 0) + 1; }
    best = Math.max(best, dmg); }
  return 0.8 * best; }
function score(G, k, P, cards, guess) { const f = G.f[k], o = G.f[1 - k], d = dist(P, o); let ap = f.ap - P.ap, st = f.st, dealt = 0, taken = 0, lead = 0, og = o.guard, p = guess.p, last = null, myCtr = null; const used = {};
  if (P.closer && TUNE.speedStepJab && d >= 2 && d <= 3 && o.a.speed - f.a.speed >= FAST) taken += 1;
  if (p && guess.kind === 'step' && P.d0 > 2 && d === 2) { taken += p * (3 + (o.a.power >= 8 ? 1 : 0)); ap -= p; p = 0; }
  for (const c of cards) { const C = CARDS[c], cost = (C.type === 'C' && f.style === 'counter' ? 1 : C.ap) + (C.type === 'A' ? used[c] || 0 : 0);
    if (cost > ap + 1e-9 || C.st > st) return -1e9; if ((C.type === 'A' || C.type === 'F') && !C.reach.includes(d)) return -1e9;
    ap -= cost; st -= (TUNE.ctrFree && C.type === 'C' && f.style === 'counter' ? 0 : C.st); used[c] = (used[c] || 0) + 1;
    if (C.type === 'F') { const hit = p + (1 - p) * (og > 0 ? 1 : 0); lead = Math.max(lead, hit); if (og > 0) og -= 1 - p; p = 0; if (hit < 1) st -= 1 - hit; continue; }
    if (C.type === 'C') { myCtr = c; continue; }
    let dmg = C.dmg + (c === 'jab' && d === 3 && f.a.reach < 8 ? -1 : 0) + Math.max(c === 'cross' && last === 'jab' ? 1 : 0, P.mom >= 2 ? 1 : 0, C.ap >= 2 && f.a.power >= 8 ? 1 : 0, onRopes(o) ? 1 : 0); last = c;
    let q = 0; if (p) { const beat = TUNE.speedCounter && C.kind === 'straight' && guess.kind === 'straight' && f.a.speed - o.a.speed >= FAST; if (!beat && guess.kind === C.kind && CARDS[guess.card].reach.includes(d)) { q = p; taken += p * (CARDS[guess.card].dmg + (o.a.power >= 8 ? 1 : 0)); } p = 0; }
    const b = Math.min(og, dmg); og -= b; dealt += (1 - q) * (dmg - b) + (C.drain ? 0.5 : 0); }
  // his shown next turn, against where I end and what I leave
  let g = Math.max(0, ap) + (TUNE.ctrGuard && myCtr ? 1 : 0); let it = o.shownIntent || o.intent;
  if (it && BOTCFG.info === 'nosecond') it = { ...it, act2: undefined };
  if (BOTCFG.info === 'kind' && it) { if (CARDS[it.act]) { const sp = it.spot || intentSpot(G, 1 - k), inc = threat(o, dist(P, sp), P, true), b = Math.min(g, inc); g -= b; taken += inc - b; } it = null; }   /* kind: his step + attacks / sits back - the punch unknown: his best from where he will stand */
  if (BOTCFG.info === 'none') { const inc = threat(o, d, P), b = Math.min(g, inc); g -= b; taken += inc - b; it = null; }
  if (it) { const sp = it.spot || intentSpot(G, 1 - k), dd = dist(P, sp), acts = [it.act, it.act2].filter((c) => CARDS[c]); let lostAp = 0;
    if (myCtr === 'checkh' && it.move === 'in' && d > 2 && dd === 2) { dealt += CARDS.checkh.dmg + (f.a.power >= 8 ? 1 : 0); lostAp = 1; myCtr = null; }
    for (let i = 0; i < acts.length; i++) { const A = CARDS[acts[i]]; if (!A.reach.includes(dd) || (lostAp && i === 1)) continue;
      let inc = A.dmg + Math.max(A.ap >= 2 && o.a.power >= 8 ? 1 : 0, onRopes(P) ? 1 : 0, (o.mom + (it.move === 'in' ? 1 : 0)) >= 2 ? 1 : 0);
      if (myCtr && myCtr !== 'checkh') { const M = CARDS[myCtr], late = TUNE.speedCounter && A.kind === 'straight' && myCtr === 'slip' && o.a.speed - f.a.speed >= FAST;
        if (!late && M.answers === A.kind && (M.reach.includes(dd) || (TUNE.slipClose && myCtr === 'slip' && dd === 1))) { dealt += M.dmg + (f.a.power >= 8 ? 1 : 0); inc = 0; } myCtr = null; }
      const b = Math.min(g, inc); g -= b; taken += inc - b; } }
  const stCost = f.st - st; const lockCost = f.locked && P.steps.length ? 1.5 : 0; return -lockCost + dealt - 1.1 * taken + 1.2 * lead - 0.12 * stCost - (st < 3 ? 1.5 : 0) - (onRopes(P) ? 0.3 : 0) + 0.05 * g; }

const asActs = (b) => [...b.P.steps.map((p) => ({ kind: 'step', x: p.x, y: p.y })), ...b.cards.map((card) => ({ kind: 'card', card })), ...(b.lock ? [{ kind: 'lock' }] : [])];
const worth = (G, k) => { const f = G.f[k], o = G.f[1 - k]; return (o.headMax - o.head) + 0.8 * (o.bodyMax - o.body) - (f.headMax - f.head) - 0.8 * (f.bodyMax - f.body) + 0.15 * (f.st - o.st) + 4 * (G.score[k] - G.score[1 - k]) + 1.2 * ((f.locked ? 1 : 0) - (o.locked ? 1 : 0)) +   /* a planted man's next turn has +1 action point (past the look-ahead) */ (G.over ? (G.winner === k ? 60 : G.winner < 0 ? 0 : -60) : 0); };
let inSim = 0;
function playOut(G, k, acts, ctr) { const C = structuredClone(G), o = C.f[1 - k]; o.stance = ctr ? { card: ctr } : null;   /* never his real hidden counter: the guess */
  for (const a of acts) { if (C.over || C.turn !== k) break; if (!why(C, a)) act(C, a); } if (!C.over && C.turn === k) act(C, { kind: 'end' });
  inSim++; let n = 0; try { while (!C.over && C.turn === 1 - k && n++ < 14) act(C, BOTCFG.reply === 'bot' ? botAction(C) : fairAction(C)); } finally { inSim--; } return worth(C, k); }
export function fairPlan(G, k) { const f = G.f[k], guess = guessCounter(G, k), all = [];
  let lists = cardLists(f); if (f.must === 'attack') { const a = lists.filter((l) => l.some((c) => CARDS[c].type === 'A' && CARDS[c].reach.includes(dist(f, G.f[1 - k])))); if (a.length) lists = a; } else if (f.must === 'sit') lists = lists.filter((l) => !l.some((c) => CARDS[c].type === 'A'));
  for (const P of paths(G, k)) for (const cards of lists) { const s = score(G, k, P, cards, guess); if (s > -1e8) all.push({ P, cards, s }); }
  all.sort((x, y) => y.s - x.s); if (!all.length) return [];
  if (TUNE.lock && !f.locked) { const out = []; for (const b of all) { out.push(b); if (!b.P.steps.length && b.cards.some((c) => CARDS[c].type === 'A')) out.push({ ...b, lock: 1, s: b.s - 0.01 }); } all.length = 0; all.push(...out); }   /* S579: planting is tried by the look-ahead right next to the same plan unplanted */
  if (BOTCFG.depth < 2 || inSim) return asActs(all[0]);
  let best = all[0], bv = -1e9; const seen = new Set();
  for (const b of all) { const key = `${b.P.x},${b.P.y}|${b.cards.join(',')}|${b.lock ? 'L' : ''}`; if (seen.has(key)) continue; seen.add(key); if (seen.size > BOTCFG.top) break;
    const acts = asActs(b), v = guess.p ? guess.p * playOut(G, k, acts, guess.card) + (1 - guess.p) * playOut(G, k, acts, null) : playOut(G, k, acts, null);
    if (v > bv) { bv = v; best = b; } }
  return asActs(best); }

export function fairAction(G) { const k = G.turn, f = G.f[k], o = G.f[1 - k], mark = `${G.round}.${G.half}`;
  if (f.planMark !== mark) { f.planMark = mark; f.sawPrev = f.sawNow; f.sawNow = (o.shownIntent || o.intent) ? { ...(o.shownIntent || o.intent) } : null; f.ctrSeenOf = o.ctrSeen; f.queue = fairPlan(G, k); }
  while (f.queue.length) { const a = f.queue.shift(); if (!why(G, a)) return a; }
  return { kind: 'end' }; }

// ---------------------------------------------------------------- the reader (the committed opponent who reads your habits)
const mem = (f) => (f.mem ||= { n: 0, dodge: 0, guard: 0, shown: { straight: 0, hook: 0 }, ans: { straight: 0, hook: 0 }, thrown: { straight: 0, hook: 0 }, logAt: 0 });
function learn(G, k) { const f = G.f[k], o = G.f[1 - k], m = mem(f), it = f.intent, lines = G.log.slice(m.logAt); m.logAt = G.log.length;
  for (const l of lines) if (l.k === 1 - k) { for (const c of Object.keys(CARDS)) { const C = CARDS[c]; if (C.type !== 'A') continue; if (l.t.startsWith(`${C.n} lands`) || l.t.endsWith(`off the ${C.n}`)) m.thrown[C.kind]++; } }
  if (!it || !CARDS[it.act]) return; const A = CARDS[it.act], mine = lines.filter((l) => l.k === k), theirs = lines.filter((l) => l.k === 1 - k);
  m.n++; m.shown[A.kind]++;
  if (theirs.some((l) => l.t.includes(`reads the ${A.n}`))) m.ans[A.kind]++;
  else if (theirs.some((l) => l.t.includes(`off the ${A.n}`))) m.guard++;
  else if (!mine.some((l) => l.t.startsWith(`${A.n} lands`))) m.dodge++; }

export function readerIntent(G, k, r = Math.random) { const f = G.f[k], o = G.f[1 - k]; learn(G, k); const m = mem(f), base = planIntent(G, k, r);
  if (m.n < 3 || r() < 0.25 || f.st < 4) return base;
  const rate = (x) => x / Math.max(1, m.n), ansR = (kd) => m.ans[kd] / Math.max(1, m.shown[kd]), d = dist(f, o);
  const can = (c) => deck(f).includes(c) && (f.cool[c] || 0) <= 1 && CARDS[c].st <= f.st + 1;
  let best = base, bs = -1e9;
  for (const move of ['in', 'stay', 'out']) { const dd = move === 'in' ? d - 1 : move === 'out' ? d + 1 : d; if (dd < 1) continue;
    for (const c of deck(f).filter((x) => CARDS[x].type === 'A' && can(x) && CARDS[x].reach.includes(dd))) { const C = CARDS[c];
      const s = C.dmg * (1 - rate(m.dodge) - ansR(C.kind)) - ansR(C.kind) * 4 - rate(m.guard) * Math.min(C.dmg, 2) + (C.zone === 'body' && rate(m.guard) > 0.3 ? 0.6 : 0) + (C.reach.length > 1 && rate(m.dodge) > 0.35 ? 1 : 0) + (move === 'in' && rate(m.dodge) > 0.35 ? 0.5 : 0) + r() * 0.3;
      if (s > bs) { bs = s; best = { move, act: c }; } }
    const sit = 0.4 + (deck(f).includes('checkh') && rate(m.dodge) > 0.35 ? 1.2 : 0) + (m.thrown.straight + m.thrown.hook > 3 ? 0.8 : 0) + r() * 0.3;
    if (sit > bs) { bs = sit; best = { move, act: 'sit' }; } }
  if (best.act === 'sit') { const kd = m.thrown.hook > m.thrown.straight ? 'hook' : 'straight', c = COUNTER_OF[kd]; best.ctr = deck(f).includes(c) ? c : rate(m.dodge) > 0.35 && deck(f).includes('checkh') ? 'checkh' : undefined; }
  return withSecond(f, best, d); }

// ---------------------------------------------------------------- the thinking opponent (S579, after the owner watched Claude read
// "steps in, then Uppercut" four turns running): he still shows his next turn and does it, but he CHOOSES what to show by trying
// each turn he could show on a copy of the bout - your best answer to it (the fair bot, one turn deep), then his turn as shown -
// and shows the one that leaves him best off. Honest, not a fixed line. `pick` < 1 = 1 turn in (1 - pick) he shows a plain plan.
export const SMART = { pick: 0.85 };
export function smartIntent(G, k, r = Math.random) { const f = G.f[k], o = G.f[1 - k], d = dist(f, o);
  if (inSim || G.over || r() > SMART.pick) return planIntent(G, k, r);
  const can = (c) => deck(f).includes(c) && (f.cool[c] || 0) <= 1 && CARDS[c].st <= f.st + 1, cands = [];
  for (const move of ['in', 'stay', 'out']) { const dd = move === 'in' ? d - 1 : move === 'out' ? d + 1 : d; if (dd < 1) continue;
    for (const c of deck(f).filter((x) => CARDS[x].type === 'A' && can(x) && CARDS[x].reach.includes(dd))) cands.push(withSecond(f, { move, act: c }, d), { move, act: c });
    for (const ctr of [...deck(f).filter((x) => CARDS[x].type === 'C' && can(x)), undefined]) cands.push({ move, act: 'sit', ctr }); }
  let best = null, bv = -1e9;
  for (const cand of cands) { const C = structuredClone(G); inSim++;
    try { act(C, { kind: 'end' }); if (C.over) continue; const g = C.f[k]; g.intent = { ...cand }; g.intent.spot = undefined; g.intent.spot = intentSpot(C, k); g.intentStep = 0; g.intentDone = 0;
      let n = 0; while (!C.over && C.turn === 1 - k && n++ < 14) act(C, fairAction(C)); n = 0; while (!C.over && C.turn === k && n++ < 14) act(C, botAction(C, r)); }
    finally { inSim--; }
    const v = worth(C, k) + r() * 0.4; if (v > bv) { bv = v; best = cand; } }
  return best ? { ...best } : planIntent(G, k, r); }

// S579: the committed opponent's own turn after his shown step - the fair bot's planning, no steps, keeping his word
// (attack: at least one punch if one reaches; sit: no punch). Used through HOOK.freeTurn.
export function fairCards(G, must) { const k = G.turn, f = G.f[k], mark = `${G.round}.${G.half}`;
  if (f.cardMark !== mark) { f.cardMark = mark; f.noStep = 1; f.must = must; try { f.cardQueue = fairPlan(G, k).filter((a) => a.kind === 'card'); } finally { f.noStep = 0; f.must = null; } }
  while (f.cardQueue.length) { const a = f.cardQueue.shift(); if (!why(G, a)) return a; }
  return { kind: 'end' }; }
