// FIGHT4 bots (S587). A bot is { lead(G, r), answer(G, r), react(G, r) } - one function for each decision of the open exchange.
//  odds bot, level 1: weighs the SHOWN odds one step ahead. As leader it tries N plans against K answers drawn from the
//    defender's habits so far (the row the page shows); as defender it fills the hidden punches from the leader's habits.
//  odds bot, level 2 (the two-step thinker): expects the other man to be the level-1 bot - as leader it works out the
//    answer a level-1 defender gives to each first punch; as defender it works out the combinations a level-1 leader likes.
//  random: any legal option. LINES: fixed never-thinking lines (the floor: under 10% or the choices do not matter).
// It never reads the hidden punches: every look-ahead of the defender replaces them with its own guess first.
import { bustOdds, matchWhy, openRef, loadOf, LOAD, CARDS, TUNE, RING, rngOf, dist, onRopes, stepsOf, punchesAt, planLegal, setLead, answers, setAnswer, react, ansKey, odds, mvOf, dmgOf, seenKey, reaches, distAt, hurtHead, hurtBody, slipCost, kickOpens } from './fight4_rules.mjs';
export const LAST = { on: 0, vals: [], avals: [], nAll: 0, nPunch: 0, gon: 0, gvals: [] };   /* MATCH32: gvals = every go-on / stand option's value at a real window */   /* MATCH31: the probe reads every plan's value and how many were legal */
export const BOT = { coast: 0, shell: 0, N: 60, K: 6, M: 6, noise: 0.1, lead: 4, kd: 12, pos: 0.3, ropes: 2, pts: 2, prior: 1, see: 4, pb: 1, pr: 1, gen: 8, genR: 0, trust: 2, posSample: 0, posNext: 0, posTurn: 0, stVal: 0, breathVal: 0, ded: 15, goQ: 35, planFilter: null, reactFilter: null };   /* goQ (MATCH32): inside a look-ahead the leader goes on with his planned card while its bust chance (bustOdds, the page's number) is goQ % or less, else stands */   /* gen 8, genR 0, trust 2 since S589 (measured, ops/research/FIGHT4HOLE_S589.md): the bot carries 'he blocks where the first punch goes' over to every kind of first punch (gen), not 'he makes the right read' (genR: with it the counter-puncher fell to 41% on the two-step bot), and the two-step bot leans on his habits once its model of him keeps missing (trust). A man who blocks the shown place every time: 65-88% v the pressure fighter before, 46-64% now. see (S588): what he answered to THIS kind of first punch counts `see` times what he answered overall (0 = the S587 bot, which a man who always blocks where the first punch goes beat 80-95% as the pressure fighter's opponent) */
// where he stands: what his three best punches from here are worth, less what the other man's are (a one-step look-ahead cannot see the next exchange's range)
const threat = (G, k) => punchesAt(G, k, dist(G)).map((id) => (dmgOf(G.f[k], CARDS[id]) * CARDS[id].hit) / 100).sort((a, b) => b - a).slice(0, 3).reduce((a, b) => a + b, 0);
const pos = (G, k) => threat(G, k) - threat(G, 1 - k);
const pick = (list, r) => list[Math.floor(r() * list.length)];
const seedOf = (r) => Math.floor(r() * 1e9) + 1;

export function cloneG(G, seed) { const c = G.cur;
  return { ...G, r: rngOf(seed), sim: 1, f: G.f.map((f) => ({ ...f })), x: [...G.x], score: [...G.score], kds: [...G.kds], kdR: [...G.kdR], roundDealt: [...G.roundDealt], pts: [...G.pts], flipAt: 0, ...(G.dedR ? { dedR: [...G.dedR], dedT: [...G.dedT] } : {}),
    cur: c && { ...c, combo: [...c.combo], ans: c.ans && { ...c.ans }, thrown: [...c.thrown], landed: [...c.landed], prevJab: [...c.prevJab], bodyHit: [...c.bodyHit] }, win: G.win && { ...G.win } }; }
const worth = (f) => f.head + 0.8 * f.body + 0.3 * f.gm + 0.5 * f.st;
// ---- ST1 (S591) OFF switches: the stamina-budget instrument. Both default 0 = the S587 bot, unchanged. ----
// stVal > 0 replaces the flat 0.5 a point: the stamina a man would have LEFT is priced by what it buys NEXT
// exchange - his best affordable combination of punches (nextThreat, real odds) plus his best affordable ANSWER,
// the damage it stops of the other man's best punch (Block high/low, Slip, Roll; a trade is his lead, a clinch
// and a step back stop nothing measurable here). Each state is priced at the range it leaves the next exchange
// at, so one more point is worth exactly what it adds there: most near the cost of his best lead (a Slip / Block
// is the cheap threshold), nothing once the tank already funds everything (least when he is full), and the
// tired / gassed / fresh breakpoints of odds() are priced too. The pre-exchange state is priced once per decision
// (it cancels between the two men within one decision); the post-exchange state is what the plan is charged for.
let buyCache = null;
// the highest stamina the curve can tell apart: above it no affordability or breakpoint of odds() changes
// (the dearest combination costs 8; with fresh on, the +crit for a man above two thirds of his tank is priced too,
// so the clamp must sit above that threshold - under PLAN it is the biggest breakpoint left in the tank).
const buySat = (f) => Math.max(8, Math.floor((2 / 3) * f.stMax) + 1);
function buyKey(G, i, d) { const f = G.f[i], o = G.f[1 - i];
  return [i, d, f.id, o.id, Math.min(f.st, buySat(f)), Math.min(o.st, buySat(o)), f.gm, +onRopes(G, i), +onRopes(G, 1 - i),
    +(f.st <= TUNE.tired), +(o.st <= TUNE.tired), +hurtHead(f), +hurtBody(f), +hurtHead(o), +hurtBody(o),
    +!!f.broken, +!!o.broken, +!!f.covered, +!!o.covered, TUNE.fresh ? +(f.st > (2 / 3) * f.stMax) : 0,
    TUNE.leadCrit ? f.leadStreak : 0, TUNE.slipDull ? (f.slipRun || 0) : 0].join('/'); }
export function buyOf(G, i, d = dist(G)) { const f = G.f[i], o = G.f[1 - i], view = G.cur ? { ...G, cur: null } : G;
  const lead = nextThreat(view, i, d); let ans = 0;
  const A = []; if (f.st >= 1 && !f.broken && f.gm > 0) A.push({ t: 'block', zone: 'head' }, { t: 'block', zone: 'body' });
  { const sc = slipCost(f); if (f.st >= sc) A.push({ t: 'slip' }, { t: 'roll' }); }
  for (const a of A) { let best = 0;
    for (const id of punchesAt(view, 1 - i, d)) { if (CARDS[id].cost > o.st) continue;
      const od = odds(view, 1 - i, id, { d, def: a }); if (!od.reach) continue;
      best = Math.max(best, (od.stop / 100) * (((od.hit - od.crit) * od.dmg + od.crit * od.critDmg) / 100)); }
    if (best > ans) ans = best; }
  return lead + ans; }
function stBuyOf(G, i, d) { const key = buyKey(G, i, d); let v = buyCache?.get(key); if (v === undefined) { v = buyOf(G, i, d); if (buyCache) { if (buyCache.size > 40000) buyCache.clear(); buyCache.set(key, v); } } return v; }
// the breath (stBreath, S591): take it when the value of the points it gives beats the value of his best lead -
// the gain is priced by the same buy curve, the lead he gives up by nextThreat at the range he stands at.
export function breathEdge(G, k) { const f = G.f[k], st = Math.min(f.stMax, f.st + TUNE.breathe), d = dist(G);
  const full = { ...G, cur: null, f: G.f.map((x, j) => (j === k ? { ...x, st } : x)) };
  return stBuyOf(full, k, d) - stBuyOf(G, k, d) - nextThreat(G.cur ? { ...G, cur: null } : G, k, d); }
export function value(G, C, k) { const d = (i) => { const w = worth(C.f[i]) - worth(G.f[i]); if (!BOT.stVal || C.over) return w;
    return w - 0.5 * (C.f[i].st - G.f[i].st) + BOT.stVal * (stBuyOf(C, i, dist(C)) - stBuyOf(G, i, dist(G))); };
  return d(k) - d(1 - k) + (C.over ? (C.winner === k ? 100 : C.winner < 0 ? 0 : -100) : BOT.lead * (C.lead === k ? 1 : -1))
    + BOT.kd * ((C.kds[k] - G.kds[k]) - (C.kds[1 - k] - G.kds[1 - k])) + BOT.pts * ((C.pts[k] - G.pts[k]) - (C.pts[1 - k] - G.pts[1 - k])) + BOT.pos * (pos(C, k) - pos(G, k)) - BOT.ropes * (onRopes(C, k) ? 1 : 0)
    - (C.dedT ? BOT.ded * ((C.dedT[k] - ((G.dedT || [0, 0])[k])) - (C.dedT[1 - k] - ((G.dedT || [0, 0])[1 - k]))) : 0)   /* CLINCH2: a point taken for holding */
    + (!C.over && BOT.posNext ? BOT.posNext * (nextPosition(C, k) - nextPosition(G, k)) : 0)
    + (!C.over && BOT.posTurn ? BOT.posTurn * (nextPosition(C, k, true) - nextPosition(G, k, true)) : 0); }
// S590 OFF switches: posSample reserves movement candidates by final range/opener;
// posNext prices the next affordable combination with the actual card odds;
// posTurn adds that next-punch value to the man who owns the next lead.
// odds.hit includes crit outcomes: do not count a crit as both a normal hit and a crit.
export function nextThreat(G, k, d = dist(G)) {
  const f = G.f[k], ids = punchesAt(G, k, d), cards = ids.map((id) => CARDS[id]), view = G.cur ? { ...G, cur: null } : G;
  const od = ids.map((id) => [0, 1, 2, 3].map((flags) => odds(view, k, id, { d, prevJab: !!(flags & 1), bodyHit: !!(flags & 2) })));
  const expected = od.map((row) => row.map((o) => ((o.hit - o.crit) * o.dmg + o.crit * o.critDmg) / 100));
  let best = 0;
  const walk = (mask, left, n, score, jab, body) => {
    if (score > best) best = score; if (n >= TUNE.comboMax) return;
    for (let i = 0; i < ids.length; i++) { const c = cards[i]; if (mask & (1 << i) || c.cost > left) continue;
      // The preceding jab/body bonus is earned only when that earlier punch lands.
      const base = od[i][0], [e0, ej, eb, ejb] = expected[i];
      const e = (1 - jab) * (1 - body) * e0 + jab * (1 - body) * ej + (1 - jab) * body * eb + jab * body * ejb;
      walk(mask | (1 << i), left - c.cost, n + 1, score + e, c.jab ? base.hit / 100 : 0, c.zone === 'body' ? 1 - (1 - body) * (1 - base.hit / 100) : body);
    }
  };
  walk(0, f.st, 0, 0, 0, 0); return best;
}
// A bounded, per-decision cache: clones with identical public resources have identical
// next-turn cards. No RNG, hidden combination, or opponent policy enters this term.
let positionCache = null;
function nextPosition(G, k, turn = false) {
  // Only these public features enter nextThreat/odds. Above the cost of the
  // most expensive legal-size combination, extra stamina cannot change its
  // affordability (but tired/fresh flags still can). Collapsing equal views
  // avoids recomputing the same cards for every damage roll of a two-step lead.
  const key = [dist(G), +onRopes(G, 0), +onRopes(G, 1), ...G.f.flatMap((f) => [f.id,
    Math.min(f.st, f.list.map((id) => CARDS[id].cost).sort((a, b) => b - a).slice(0, TUNE.comboMax).reduce((a, b) => a + b, 0)),
    +(f.st <= TUNE.tired), +(f.head <= f.headMax * TUNE.hurt), +(f.body <= f.bodyMax * TUNE.hurt), +!!f.covered, +!!f.broken,
    +(!!TUNE.fresh && f.st > (2 / 3) * f.stMax), TUNE.leadCrit ? f.leadStreak : 0,
  ])].join('/');
  let pair = positionCache?.get(key);
  if (!pair) { pair = [nextThreat(G, 0), nextThreat(G, 1)]; if (positionCache) positionCache.set(key, pair); }
  const a = pair[k], b = pair[1 - k]; return turn ? (G.lead === k ? a : -b) : a - b;
}
function positionCandidates(G, all, r) {
  const k = G.lead, start = dist(G), buckets = new Map(), cardOdds = new Map();
  for (const p of all) { if (plain(p)) continue; let d = start, score = 0, cost = p.guard ? TUNE.guardCost : 0, jab = false, body = false;
    for (let i = 0; i < p.mv.length; i++) { for (const st of p.mv[i]) { d += st === 'in' ? -1 : st === 'back' ? 1 : 0; cost++; }
      if (i < p.combo.length) { const id = p.combo[i], c = CARDS[id], key = `${id}/${d}/${+jab}/${+body}`; if (!cardOdds.has(key)) cardOdds.set(key, odds(G, k, id, { d, prevJab: jab, bodyHit: body })); const o = cardOdds.get(key); score += ((o.hit - o.crit) * o.dmg + o.crit * o.critDmg) / 100; cost += c.cost; jab = !!c.jab; body ||= c.zone === 'body'; }
    }
    const key = `${d}/${p.combo[0] || '-'}/${p.guard || 0}`, row = buckets.get(key) || [];
    row.push({ p, score: score - 0.5 * cost }); buckets.set(key, row);
  }
  const endpoints = new Map();
  for (const [key, row] of buckets) { row.sort((a, b) => b.score - a.score); const d = key.split('/')[0], rows = endpoints.get(d) || []; rows.push(row); endpoints.set(d, rows); }
  const rows = []; const groups = [...endpoints.values()];
  // Interleave ranges, then openers/guard, instead of allowing the first range
  // generated by plansOf to consume the entire reservation.
  for (let j = 0; j < Math.max(0, ...groups.map((g) => g.length)); j++) for (const group of groups) if (group[j]) rows.push(group[j]);
  // Round-robin endpoints/openers before taking a second plan from any bucket.
  // Keep ten random novel plans so cheap ranking cannot exclude an odd good answer.
  const reserved = [], budget = Math.max(0, (BOT.N >> 1) - 10);
  for (let depth = 0; reserved.length < budget; depth++) { let found = false; for (const row of rows) if (row[depth]) { reserved.push(row[depth].p); found = true; if (reserved.length >= budget) break; } if (!found) break; }
  return [...some(all.filter(plain), BOT.N, r), ...reserved, ...some(all.filter((p) => !plain(p) && !reserved.includes(p)), (BOT.N >> 1) - reserved.length, r)];
}
// inside a look-ahead a reaction is settled by a rule of thumb (no recursion)
function quick(C) { const w = C.win, f = C.f[w.who], o = w.opts;
  if (w.kind === 'counter') return o[0];
  if (w.kind === 'goon') { const go = o.find((x) => x.t === 'go' && !x.swap && !x.add); return go && bustOdds(C, go.id) <= BOT.goQ ? go : o[o.length - 1]; }
  if (w.kind === 'hurt') return o.find((x) => x.t === 'cover') || o.find((x) => x.t === 'clinch') || o[o.length - 1];
  return f.st - CARDS[o[0].id].cost - TUNE.pressCost >= 2 ? o[0] : o[o.length - 1]; }
const settle = (C) => { while (C.phase === 'react') react(C, quick(C)); return C; };

// FEINTANY2: with feintFree the fake is EXTRA - a full combination plus one faked card anywhere but last (moves before it stay before it)
const withFake = (G, q, f) => { const out = [], mv = mvOf(q); for (const x of f.list) { if (q.combo.includes(x)) continue; for (let fi = 0; fi < q.combo.length; fi++) { if (fi && !TUNE.feintAny) break;
  const p = { ...q, combo: [...q.combo.slice(0, fi), x, ...q.combo.slice(fi)], mv: [...mv.slice(0, fi + 1), [], ...mv.slice(fi + 1)], feint: 1, ...(fi ? { fi } : {}) }; if (!q.mv) delete p.mv; if (planLegal(G, p)) out.push(p); } } return out; };
// movement cards anywhere (TUNE.moves): steps before the punches (two at most), between two punches, after the last
function plansMoves(G) { const k = G.lead, f = G.f[k], out = [], M = TUNE.moves, d0 = dist(G), room = k === 0 ? G.x[0] : RING - 1 - G.x[1], pres = [[]];
  if (f.st >= 1) { if (d0 > 1) pres.push(['in']); if (room > 0 && d0 < 4) pres.push(['back']); if (room === 0) pres.push(['circle']); if (M > 1 && d0 > 2) pres.push(['in', 'in']); }
  for (const pre of pres) { const d1 = d0 + pre.reduce((t, x) => t + (x === 'in' ? -1 : x === 'back' ? 1 : 0), 0), step = pre[0] || 'none'; out.push({ step, combo: [], mv: [pre] });
    const rec = (combo, mv, d, used, ex = null) => { for (const id of f.list) { if (combo.includes(id) || !reaches(f, CARDS[id], d)) continue; if (TUNE.match && matchWhy(id, combo.length ? combo[combo.length - 1] : openRef(G, k))) continue; if (TUNE.bust && !TUNE.goon && loadOf([...combo, id], ex && ex.feint ? 0 : -1) > TUNE.line) continue;   /* MATCH32 (critic B #8): the fake's load does not count */ const c2 = [...combo, id];
      out.push({ step, combo: c2, mv: [...mv, []], ...ex }); if (used < M) { if (d > 1) out.push({ step, combo: c2, mv: [...mv, ['in']], ...ex }); if (d < 4) out.push({ step, combo: c2, mv: [...mv, ['back']], ...ex }); }
      if (c2.length < TUNE.comboMax) { rec(c2, [...mv, []], d, used, ex); if (used < M) { if (d > 1) rec(c2, [...mv, ['in']], d - 1, used + 1, ex); if (d < 4) rec(c2, [...mv, ['back']], d + 1, used + 1, ex); } } } };
    rec([], [pre], d1, pre.length);
    if (TUNE.match && TUNE.feint) for (const x of f.list) if (reaches(f, CARDS[x], d1)) rec([x], [pre, []], d1, pre.length, { feint: 1 }); }   /* MATCH31: the fake (the 8) opens - it matches anything and names the next zone */
  if (TUNE.leadGuard && f.gm > 0 && !f.broken) for (const q of out.filter((x) => x.combo.length)) out.push({ ...q, guard: 1 });   /* the same plan with his guard up */
  if (TUNE.feint) for (const q of out.filter((x) => x.combo.length > 1)) { out.push({ ...q, feint: 1 }); if (TUNE.feintAny) for (let fi = 1; fi < q.combo.length - 1; fi++) out.push({ ...q, feint: 1, fi }); }   /* FEINT1: the same plan opening with a feint; FEINTANY1: or faking a later card */
  if (TUNE.feint && TUNE.feintFree) for (const q of out.filter((x) => x.combo.length === TUNE.comboMax && !x.feint)) out.push(...withFake(G, q, f));   /* FEINTANY2 */
  return out.filter((p) => planLegal(G, p)); }
export const plain = (p) => !p.guard && (!p.mv || p.mv.every((x, i) => !i || !x.length));   /* a plan of the S587 kind: one step at most, before the punches */
export function plansOf(G) { if (TUNE.moves) return plansMoves(G); const k = G.lead, f = G.f[k], out = [];
  for (const step of stepsOf(G)) { const d = dist(G) + (step === 'in' ? -1 : step === 'back' ? 1 : 0), left = f.st - (step === 'none' ? 0 : 1), P = punchesAt(G, k, d).filter((id) => CARDS[id].cost <= left);
    out.push({ step, combo: [] });
    for (const a of P) { out.push({ step, combo: [a] }); for (const b of P) { if (b === a || CARDS[a].cost + CARDS[b].cost > left) continue; out.push({ step, combo: [a, b] });
      for (const c of P) if (c !== a && c !== b && CARDS[a].cost + CARDS[b].cost + CARDS[c].cost <= left) out.push({ step, combo: [a, b, c] }); } } }
  if (TUNE.feint) for (const q of out.filter((x) => x.combo.length > 1)) for (let fi = 0; fi < (TUNE.feintAny ? q.combo.length - 1 : 1); fi++) { const fq = fi ? { ...q, feint: 1, fi } : { ...q, feint: 1 }; if (planLegal(G, fq)) out.push(fq); }   /* FEINT1; FEINTANY1: any card but the last */
  if (TUNE.feint && TUNE.feintFree) for (const q of out.filter((x) => x.combo.length === TUNE.comboMax && !x.feint)) out.push(...withFake(G, q, f));   /* FEINTANY2 */
  return out; }
function some(list, n, r) { if (list.length <= n) return list; const a = [...list]; for (let i = 0; i < n; i++) { const j = i + Math.floor(r() * (a.length - i)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); }

// what he will answer, drawn from his habits (u in 0..1 picks the same 'scenario' for every plan it is tried on)
const rightOf = (line) => (line === 'straight' ? 'slip' : line === 'hook' ? 'roll' : '');
// the pattern across kinds (S589, BOT.gen): how often he blocked WHERE THE FIRST PUNCH WENT, and how often he made the right read of its line, against every OTHER kind of first punch he was shown
export function pattern(see, sk0) { let bz = 0, rr = 0; for (const sk in see) { if (sk === sk0) continue; const [zone, line] = sk.split(':'); bz += see[sk]['block:' + zone] || 0; rr += see[sk][rightOf(line)] || 0; } return [bz, rr]; }
export function habitAnswer(C, u) { const o = 1 - C.cur.k, A = answers(C), h = C.hab[o].ans, sk0 = seenKey(C.cur.combo[0]), hs = (BOT.see && C.hab[o].see[sk0]) || {}, keys = [...new Set(A.map(ansKey))], c0 = CARDS[C.cur.combo[0]], right = rightOf(c0.line), [bz, rr] = BOT.gen || BOT.genR > 0 ? pattern(C.hab[o].see, sk0) : [0, 0],
    w = keys.map((kk) => (h[kk] || 0) + BOT.see * (hs[kk] || 0) + (kk === 'block:' + c0.zone ? BOT.gen * bz : kk === right ? (BOT.genR < 0 ? BOT.gen : BOT.genR) * rr : 0) + BOT.prior * (kk === 'block:' + c0.zone ? BOT.pb : kk === right ? BOT.pr : 1)),   /* pb / pr (S588): before he has shown a habit, the bot expects a sensible man - one who blocks where the first punch goes (pb) or makes the right read of its line (pr) - more often than any other answer */ tot = w.reduce((a, b) => a + b, 0);
  let x = u * tot, key = keys[keys.length - 1]; for (let i = 0; i < keys.length; i++) { x -= w[i]; if (x < 0) { key = keys[i]; break; } }
  const same = A.filter((a) => ansKey(a) === key); return same[Math.floor(u * 997) % same.length]; }
// the hidden punches, drawn from his habits (what he threw after what) - first punch and count are what the defender sees
/* KICKFIGHT1 kickHide: a kick shows only KICK - the defender guesses WHICH kick from what this man opens with (his kicks that reach and he can pay) */
const hidKick = (G) => !!(TUNE.kickHide && G.kb && !G.cur.i && CARDS[G.cur.combo[0]].line === 'kick');
function guessKick(G, r) { const cur = G.cur, k = cur.k, f = G.f[k], n = cur.combo.length, h = G.hab[k].follow['^'] || {};
  const P = f.list.filter((id) => CARDS[id].line === 'kick' && reaches(f, CARDS[id], distAt(G, 0)) && CARDS[id].cost <= f.st && (n === 1 || kickOpens(f, id))); if (!P.length) return cur.combo[0];
  const w = P.map((id) => (h[id] || 0) + BOT.prior), tot = w.reduce((a, b) => a + b, 0); let x = r() * tot; for (let i = 0; i < P.length; i++) { x -= w[i]; if (x < 0) return P[i]; } return P[P.length - 1]; }
function guessCombo(G, r) { const cur = G.cur, k = cur.k, f = G.f[k], h = G.hab[k].follow, seen = hidKick(G) ? [guessKick(G, r)] : cur.combo.slice(0, cur.i || 1), out = [...seen]; let left = f.st - (cur.i ? 0 : CARDS[seen[0]].cost);
  while (out.length < cur.combo.length) { const prev = out[out.length - 1], P = punchesAt(G, k, distAt(G, out.length)).filter((id) => !out.includes(id) && !matchWhy(id, prev) && (!TUNE.bust || TUNE.goon || loadOf([...out, id]) <= TUNE.line) && CARDS[id].cost <= left && !(G.kb && CARDS[id].line === 'kick')); if (!P.length) break;
    const w = P.map((id) => ((h[prev] || {})[id] || 0) + BOT.prior), tot = w.reduce((a, b) => a + b, 0); let x = r() * tot, id = P[P.length - 1]; for (let i = 0; i < P.length; i++) { x -= w[i]; if (x < 0) { id = P[i]; break; } }
    out.push(id); left -= CARDS[id].cost; }
  return out; }

function leadValue(G, plan, k, seeds, us, fixed, pm = -1) { let v = 0;
  for (let i = 0; i < seeds.length; i++) { const C = cloneG(G, seeds[i]); setLead(C, plan); if (C.phase === 'answer') { const a = fixed && (pm < 0 ? i % 3 !== 2 : (i + 0.5) / seeds.length < pm) ? answers(C).find((x) => ansKey(x) === ansKey(fixed) && (x.id || '') === (fixed.id || '')) : null; setAnswer(C, a || habitAnswer(C, us[i])); }
    v += value(G, settle(C), k); }
  return v / seeds.length; }
// the two-step leader expects a level-1 defender - until the man in front of him shows he is not one (S589, BOT.trust): each time the model's call of his answer was wrong, fewer look-aheads use it and more use his habits
const TR = new WeakMap();
export function trustOf(G, k) { const o = 1 - k; let t = TR.get(G); if (!t) TR.set(G, (t = [{ hit: 0, n: 0, pred: null }, { hit: 0, n: 0, pred: null }])); const tr = t[k], p = tr.pred;
  if (p) { if (G.hab[o].n > p.tot) { tr.n++; if (((G.hab[o].see[p.sk] || {})[p.key] || 0) > p.c) tr.hit++; } tr.pred = null; }
  return tr; }
/* PERSONA2 (S594, OFF; Dola PERSONA1: 'the personality is the pattern, and the pattern is the opening'): coast N = the out-fighter, N or more points ahead in THIS round (the judges' round is the cap),
   throws one punch at a time; shell N = the counter-puncher, countered N times this round, stops slipping, rolling and trading. Both are tells a reader can punish. */
const personaLead = (G, k, all) => { if (!BOT.coast || G.f[k].style !== 'out' || G.roundDealt[k] - G.roundDealt[1 - k] < BOT.coast) return all; const one = all.filter((p) => p.combo.length <= 1); return one.length ? one : all; };
const personaAns = (G, o, all) => { if (!BOT.shell || G.f[o].style !== 'counter' || (G.f[o].ctrR || 0) < BOT.shell) return all; const safe = all.filter((a) => !['slip', 'roll', 'trade'].includes(a.t)); return safe.length ? safe : all; };
export function chooseLead(G, r, level = 1) { if (!G.sim && (BOT.posNext || BOT.posTurn || BOT.stVal || BOT.breathVal)) { positionCache = new Map(); buyCache = new Map(); } const k = G.lead, all0 = personaLead(G, G.lead, plansOf(G)), all = BOT.planFilter ? BOT.planFilter(G, all0) : all0, plans = BOT.posSample && TUNE.moves ? positionCandidates(G, all, r) : TUNE.moves ? [...some(all.filter(plain), BOT.N, r), ...some(all.filter((p) => !plain(p)), BOT.N >> 1, r)] : some(all, BOT.N, r), seeds = [], us = [], memo = new Map(); for (let i = 0; i < BOT.K; i++) { seeds.push(seedOf(r)); us.push(r()); }
  const tr = level > 1 && BOT.trust && !G.sim ? trustOf(G, k) : null, pm = tr ? ((2 / 3) * (tr.hit + BOT.trust)) / (tr.n + BOT.trust) : -1;
  let best = { step: 'none', combo: [] }, bv = -1e9, bf = null;
  for (const p of plans) { let fixed = null;
    if (level > 1 && p.combo.length) { const key = p.step + p.combo[0] + p.combo.length + (p.mv && TUNE.moves ? p.mv.join('|') : '') + (p.guard ? 'g' : ''); if (!memo.has(key)) { const C = cloneG(G, seedOf(r)); C.hab = G.hab; setLead(C, p); memo.set(key, C.phase === 'answer' ? chooseAnswer(C, r, 1) : null); } fixed = memo.get(key); }
    let v = leadValue(G, p, k, seeds, us, fixed, pm);
    if (BOT.breathVal && !p.combo.length && !(p.mv && p.mv[0].length)) v += BOT.breathVal * breathEdge(G, k);   /* stBreath: the points the breath gives must beat the best lead it hands over */
    v += (r() - 0.5) * 20 * BOT.noise; if (LAST.on) LAST.vals.push([p, v]); if (v > bv) { bv = v; best = p; bf = fixed; } }
  if (LAST.on) { LAST.nAll = all0.length; LAST.nPunch = all0.filter((p) => p.combo.length).length; LAST.nOpen = new Set(all0.filter((p) => p.combo.length).map((p) => p.combo[0] + (p.feint && !p.fi ? '*' : ''))).size; }
  if (tr && bf && best.combo.length) { const sk = seenKey(best.combo[0]), key = ansKey(bf); tr.pred = { sk, key, c: (G.hab[1 - k].see[sk] || {})[key] || 0, tot: G.hab[1 - k].n }; }
  return best; }

// every combination that fits what the defender sees, and how a level-1 leader would rate it (against MY habits, which he sees)
function likelyCombos(G, r) { if (hidKick(G)) return []; const cur = G.cur, k = cur.k, f = G.f[k], seen = cur.combo.slice(0, cur.i || 1), n = cur.combo.length, out = [];
  const P = (j) => punchesAt(G, k, distAt(G, j)).filter((id) => !seen.includes(id)), left = f.st - (cur.i ? 0 : CARDS[seen[0]].cost);
  const rec = (c, l) => { if (c.length === n) { out.push(c); return; } for (const id of P(c.length)) if (!c.includes(id) && CARDS[id].cost <= l && !matchWhy(id, c[c.length - 1]) && (!TUNE.bust || TUNE.goon || loadOf([...c, id]) <= TUNE.line)) rec([...c, id], l - CARDS[id].cost); }; rec(seen, left);
  if (out.length < 2) return out; const seeds = [seedOf(r), seedOf(r), seedOf(r), seedOf(r)], us = seeds.map(() => r());
  const rated = out.map((c) => { let v = 0; for (let i = 0; i < seeds.length; i++) { const C = cloneG(G, seeds[i]); C.cur.combo = [...c]; if (C.phase === 'answer') setAnswer(C, habitAnswer(C, us[i])); v += value(G, settle(C), k); } return [v, c]; })   /* in a reaction window the look-ahead settles the window by the rule of thumb */.sort((a, b) => b[0] - a[0]);
  return rated.slice(0, 3).map((x) => x[1]); }
function scenarios(G, r, level, n) { const sc = []; if (level > 1 && G.cur.combo.length > (G.cur.i || 1)) { const top = likelyCombos(G, r); for (let i = 0; i < n; i++) sc.push((i < n / 2 ? top[0] : i < (5 * n) / 6 ? top[1] : null) || guessCombo(G, r)); }
  else for (let i = 0; i < n; i++) sc.push(guessCombo(G, r)); return sc.filter(Boolean); }
// FEINT1: the defender cannot see a feint - his look-ahead guesses it from how often this man has opened with one
export const feintRate = (G, k) => { const h = G.hab[k]; return ((h.feints || 0) + 0.5) / ((h.leads2 || 0) + 4); };
// FEINTANY1: and WHERE in the combination, from the slots he has faked before (0.5 a slot before he has shown one)
export const feintSlot = (G, k, n, u) => { const h = G.hab[k], w = []; for (let j = 0; j < n - 1; j++) w.push((h['fs' + j] || 0) + 0.5); let x = u * w.reduce((a, b) => a + b, 0); for (let j = 0; j < w.length; j++) { x -= w[j]; if (x < 0) return j; } return w.length - 1; };
export function chooseAnswer(G, r, level = 1) { if (!G.sim && (BOT.posNext || BOT.posTurn || BOT.stVal || BOT.breathVal)) { positionCache = new Map(); buyCache = new Map(); } const cur = G.cur, o = 1 - cur.k, sc = scenarios(G, r, level, BOT.K), seeds = sc.map(() => seedOf(r)); let best = { t: 'none' }, bv = -1e9;
  const fg = TUNE.feint && !cur.i && cur.combo.length > 1 ? sc.map(() => (r() < feintRate(G, cur.k) ? 1 : 0)) : null;
  const fs = fg && TUNE.feintAny ? sc.map((c) => feintSlot(G, cur.k, c.length, r())) : null;
  for (const a of personaAns(G, o, answers(G))) { let v = 0; for (let i = 0; i < sc.length; i++) { const C = cloneG(G, seeds[i]); C.cur.combo = [...sc[i]]; if (fg) { C.cur.feint = fg[i]; if (fs) C.cur.fi = fs[i]; } setAnswer(C, a); v += value(G, settle(C), o); }
    v = v / sc.length + (r() - 0.5) * 20 * BOT.noise; if (LAST.on) LAST.avals.push([a, v]); if (v > bv) { bv = v; best = a; } }
  return best; }
export function chooseReact(G, r, level = 1) { if (!G.sim && (BOT.posNext || BOT.posTurn || BOT.stVal || BOT.breathVal)) { positionCache = new Map(); buyCache = new Map(); } const w = G.win, hidden = w.who !== G.cur.k, sc = hidden ? scenarios(G, r, level, BOT.M) : Array(BOT.M).fill(G.cur.combo), seeds = sc.map(() => seedOf(r)), opts = BOT.reactFilter ? BOT.reactFilter(G, w.opts) : w.opts; let best = opts[opts.length - 1], bv = -1e9;
  if (opts.length === 1) return opts[0];
  for (const c of opts) { let v = 0; for (let i = 0; i < sc.length; i++) { const C = cloneG(G, seeds[i]); C.cur.combo = [...sc[i]]; react(C, c); v += value(G, settle(C), w.who); }
    v = v / sc.length; if (LAST.gon && w.kind === 'goon') LAST.gvals.push([c, v]); v += (r() - 0.5) * 20 * BOT.noise; if (v > bv) { bv = v; best = c; } }
  return best; }

/* MATCH32 depth meter (critic B #4): every candidate plan valued with K2 look-aheads, NO noise, each sample kept for the standard error.
   Returns [{ p, v, se }]. The same plan sample the bot uses (sampled with the bot's own N). */
export function meterLead(G, r, K2 = 32, plansIn = null) { const k = G.lead, all = plansIn || plansOf(G), plans = plansIn ? plansIn : TUNE.moves ? [...some(all.filter(plain), BOT.N, r), ...some(all.filter((p) => !plain(p)), BOT.N >> 1, r)] : some(all, BOT.N, r), seeds = [], us = [];
  for (let i = 0; i < K2; i++) { seeds.push(seedOf(r)); us.push(r()); }
  return plans.map((p) => { const xs = []; for (let i = 0; i < K2; i++) { const C = cloneG(G, seeds[i]); setLead(C, p); if (C.phase === 'answer') setAnswer(C, habitAnswer(C, us[i])); xs.push(value(G, settle(C), k)); }
    const m = xs.reduce((a, b) => a + b, 0) / K2, sd = Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (K2 - 1)); return { p, v: m, se: sd / Math.sqrt(K2), xs }; }); }
export function meterReact(G, r, M2 = 32) { const w = G.win, seeds = []; for (let i = 0; i < M2; i++) seeds.push(seedOf(r));
  return w.opts.map((c) => { const xs = []; for (let i = 0; i < M2; i++) { const C = cloneG(G, seeds[i]); react(C, c); xs.push(value(G, settle(C), w.who)); }
    const m = xs.reduce((a, b) => a + b, 0) / M2, sd = Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (M2 - 1)); return { c, v: m, se: sd / Math.sqrt(M2), xs }; }); }
export const oddsBot = (level = 1) => ({ lead: (G, r) => chooseLead(G, r, level), answer: (G, r) => chooseAnswer(G, r, level), react: (G, r) => chooseReact(G, r, level) });
export const randomBot = { lead: (G, r) => pick(plansOf(G), r), answer: (G, r) => pick(answers(G), r), react: (G, r) => pick(G.win.opts, r) };
// fixed lines: the same thing every time. basic() = that combination, stepping in when it does not reach, shorter when he cannot pay.
function basic(G, combo) { for (let n = combo.length; n > 0; n--) for (const step of ['none', 'in']) { const p = { step, combo: combo.slice(0, n) }; if (planLegal(G, p)) return p; } return planLegal(G, { step: 'in', combo: [] }) && dist(G) > 2 ? { step: 'in', combo: [] } : { step: 'none', combo: [] }; }
const ans = (G, want) => answers(G).find((a) => want.some((w) => a.t === w.t && (!w.zone || a.zone === w.zone) && (!w.id || a.id === w.id))) || { t: 'none' };
const last = (G) => G.win.opts[G.win.opts.length - 1];
const line = (combo, want, re) => ({ lead: (G) => basic(G, combo), answer: (G) => ans(G, want), react: re || last });
export const LINES = {
  random: randomBot,
  block: line(['jab', 'cross'], [{ t: 'block', zone: 'head' }]),
  slip: line(['jab', 'cross'], [{ t: 'slip' }], (G) => G.win.opts[0]),
  back: line(['jab', 'cross'], [{ t: 'back' }, { t: 'block', zone: 'head' }]),
  trade: line(['jab', 'cross'], [{ t: 'trade', id: 'cross' }, { t: 'trade' }]),
  clinch: line(['jab', 'cross'], [{ t: 'clinch' }, { t: 'block', zone: 'head' }]),
  combo: line(['jab', 'cross', 'hook'], [{ t: 'block', zone: 'head' }], (G) => G.win.opts[0]),
  body: line(['bjab', 'cross', 'jab'], [{ t: 'block', zone: 'body' }]),
};
export { odds };
