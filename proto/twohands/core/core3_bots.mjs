// CORE v3 bots (S585): core2's bot on core3's rules. It SAMPLES ~N legal lines from its cards (every shape), plays each
// against K guesses of his line and keeps the best (level 2: his guesses are themselves the best of a sample).
// New here: a line must be paid in stamina AND momentum (a step costs more when the body is past its mark), there is no
// hidden hand (every card is back each exchange), and a knockdown is worth points in the look-ahead.
import { CARDS, SLOTS, FEET, HANDS, TUNE, always, kind, legal, cardCost, exchange, slotOk, shapeOf, rngOf } from './core3_rules.mjs';
export const BOT = { N: 90, K: 6, level: 2, N2: 24, K0: 3, noise: 0.15, range: 2, kd: 12, mo: 1, memory: 1 };   /* memory (S585): one of its K guesses of his line is the line he played LAST exchange (when he could play it again and it fits the beat it has seen) - a fixed line that never thinks, hold the guard and throw one punch, won 41-63% against the bot without it */
const PREF = { out: 2, counter: 2, press: 1 };
const SHAPES = [['P'], ['P', 'D'], ['D', 'P'], ['M', 'P'], ['P', 'M'], ['D'], ['M'], ['M', 'D']];
const optsOf = (h, kd) => [...h.filter((id) => kind(id) === kd), ...(kd === 'M' ? FEET : kd === 'D' ? HANDS : [])];
const payOf = (f, slot) => [slot.reduce((t, id) => t + cardCost(f, id), 0), slot.reduce((t, id) => t + (CARDS[id].mo || 0), 0)];

export function randomPlan(f, r) { const h = [...f.hand], plan = []; let c = 0, m = 0; const n = 1 + Math.floor(r() * SLOTS);
  for (let i = 0; i < n; i++) { const shape = SHAPES[Math.floor(r() * SHAPES.length)], slot = [];
    for (const kd of shape) { const opts = optsOf(h, kd); if (!opts.length) { slot.length = 0; break; } slot.push(opts[Math.floor(r() * opts.length)]); }
    if (!slot.length || !slotOk(slot)) continue; const [sc, sm] = payOf(f, slot); if (c + sc > f.st || m + sm > f.mo) continue;
    for (const id of slot) { const j = h.indexOf(id); if (j >= 0) h.splice(j, 1); } plan.push(slot); c += sc; m += sm; }
  return plan; }
// a plan that fills a given line of SHAPES (or null)
const FILL = { A: [['P']], AG: [['P', 'D'], ['D', 'P']], AS: [['M', 'P'], ['P', 'M']], D: [['D']], S: [['M'], ['M', 'D'], ['D', 'M']] };
export function planForShapes(f, shapes, r) { for (let t = 0; t < 14; t++) { const h = [...f.hand], plan = []; let c = 0, m = 0, ok = true;
    for (const sh0 of shapes) { const sh = sh0 || Object.keys(FILL)[Math.floor(r() * 5)], opts = FILL[sh], kinds = opts[Math.floor(r() * opts.length)], slot = [];
      for (const kd of kinds) { const o = optsOf(h, kd); if (!o.length) { ok = false; break; } const id = o[Math.floor(r() * o.length)]; slot.push(id); const j = h.indexOf(id); if (j >= 0) h.splice(j, 1); }
      const [sc, sm] = payOf(f, slot); if (!ok || !slotOk(slot) || (sh0 && shapeOf(slot) !== sh) || c + sc > f.st || m + sm > f.mo) { ok = false; break; } plan.push(slot); c += sc; m += sm; }
    if (ok) return plan; } return null; }
function sampleShapes(f, shapes, r, n) { const out = new Map(); for (let i = 0; i < n * 3 && out.size < n; i++) { const p = planForShapes(f, shapes, r); if (p) out.set(JSON.stringify(p), p); } return [...out.values()]; }
function sample(f, r, n) { const out = new Map([['', []]]); for (let i = 0; i < n * 3 && out.size < n; i++) { const p = randomPlan(f, r); out.set(JSON.stringify(p), p); } return [...out.values()]; }
function cloneG(G, seed) { const f = G.f.map((x) => ({ ...x, hand: [...x.hand], held: {}, beatG: {} }));
  return { ...G, r: rngOf(seed), f, x: [...G.x], score: [...G.score], kds: [...G.kds], kdR: [...(G.kdR || [0, 0])], roundDealt: [...G.roundDealt], beatD: [],   /* every array copied: a shared one lets the look-ahead change the real bout */ log: { push() {} }, stats: {} }; }
const worth = (f) => f.head + f.body + 0.4 * f.gm + 0.5 * f.st + BOT.mo * f.mo;
function value(G, C, k) { const me = G.f[k], o = G.f[1 - k]; return (worth(C.f[k]) - worth(me)) - (worth(C.f[1 - k]) - worth(o)) + (C.over ? (C.winner === k ? 100 : -100) : 0)
  + BOT.kd * ((C.kds[k] - G.kds[k]) - (C.kds[1 - k] - G.kds[1 - k])) + BOT.range * (Math.abs(G.d - PREF[me.style]) - Math.abs(C.d - PREF[me.style])); }
function play(G, k, mine, his, seed) { const C = cloneG(G, seed); exchange(C, k === 0 ? [mine, his] : [his, mine]); return C; }

function guess(G, k, r, level, opt = {}) { const f = G.f[k], o = G.f[1 - k], mineS = opt.mine; let his = opt.his;
  if (his && opt.hisMode === 'count') { his = [...his]; for (let i = his.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [his[i], his[j]] = [his[j], his[i]]; } }   /* he knows what, not when */
  const myPlan = () => (mineS && planForShapes(o, mineS, r)) || randomPlan(o, r);
  if (level < 2) return (his && planForShapes(f, his, r)) || randomPlan(f, r);
  const mine = []; for (let i = 0; i < BOT.K0; i++) mine.push(myPlan());
  const cands = his ? sampleShapes(f, his, r, BOT.N2) : []; let best = [], bv = -1e9; for (const p of cands.length ? cands : sample(f, r, BOT.N2)) { let v = 0; for (const m of mine) v += value(G, play(G, k, p, m, Math.floor(r() * 1e9) + 1), k);
    v += (r() - 0.5) * BOT.noise * 10 * mine.length; if (v > bv) { bv = v; best = p; } } return best; }

// opt.mine = my declared shapes (I must fill them), opt.his = his shapes I have seen, opt.base = my step-1 plan (always fills my shapes)
export function fairPlan(G, k, rnd = Math.random, opt = {}) { const me = G.f[k], r = rngOf(Math.floor(rnd() * 1e9) + 1), gs = [];
  for (let i = 0; i < BOT.K; i++) gs.push(guess(G, 1 - k, r, BOT.level, { his: opt.his, mine: opt.mine, hisMode: opt.hisMode }));
  { const pv = BOT.memory && G.prev && G.prev[1 - k]; if (pv && pv.length && legal(G, 1 - k, pv) && (!opt.his || opt.hisMode === 'count' || (opt.his.length === pv.length && opt.his.every((sh, i) => sh == null || shapeOf(pv[i]) === sh)))) { const twice = G.prev2 && JSON.stringify(G.prev2[1 - k]) === JSON.stringify(pv); for (let i = 0; i < (twice ? Math.ceil(BOT.K / 2) : 1); i++) gs[i] = pv; } }   /* the same line twice running: half the guesses expect it a third time */
  if (opt.first) for (let i = 0; i < gs.length; i++) { const g = [opt.first, ...gs[i].slice(1)], g2 = [opt.first, ...gs[i].slice(1).filter((sl) => !sl.some((id) => opt.first.includes(id) && kind(id) === 'P'))]; gs[i] = legal(G, 1 - k, g) ? g : legal(G, 1 - k, g2) ? g2 : [opt.first]; }   /* measuring only: he knows the CARDS of my first beat */
  if (opt.know) { gs.length = 0; gs.push(opt.know); }   /* measuring only (core3_skill.mjs): he KNOWS my line - the ceiling of what information is worth */
  const seeds = gs.map(() => Math.floor(r() * 1e9) + 1);
  const cands = opt.mine ? [...(opt.base ? [opt.base] : []), ...sampleShapes(me, opt.mine, r, BOT.N)] : sample(me, r, BOT.N);
  let best = opt.base || [], bv = -1e9; for (const p of cands) { if (!legal(G, k, p)) continue; let v = 0;
    for (let i = 0; i < gs.length; i++) v += value(G, play(G, k, p, gs[i], seeds[i]), k);
    v = v / gs.length + (rnd() - 0.5) * 2 * BOT.noise * 10; if (v > bv) { bv = v; best = p; } } return best; }

// fixed lines (random: any legal line - the floor a thinking player must beat by a lot, or the choices do not matter)
const take = (h, kd, pref) => { for (const id of pref) { if (always().includes(id)) return id; const i = h.indexOf(id); if (i >= 0) { h.splice(i, 1); return id; } } const i = h.findIndex((id) => kind(id) === kd); return i >= 0 ? h.splice(i, 1)[0] : null; };
function build(G, k, shapes) { const f = G.f[k], h = [...f.hand], plan = []; let c = 0, m = 0;
  for (const sh of shapes) { if (plan.length >= SLOTS) break; const slot = [], h0 = [...h]; for (const [kd, pref] of sh) { const id = take(h, kd, pref); if (!id) break; slot.push(id); } const [sc, sm] = payOf(f, slot);
    if (slot.length !== sh.length || !slotOk(slot) || c + sc > f.st || m + sm > f.mo) { h.length = 0; h.push(...h0); continue; } plan.push(slot); c += sc; m += sm; }
  return plan; }
const P = ['P', ['cross', 'jab', 'bjab', 'hook', 'stiff', 'bhook', 'rhook', 'over', 'upper']], D = ['D', ['high', 'slip', 'roll', 'low']], IN = ['M', ['walkin', 'stepin']], RD = ['D', ['slip', 'roll']];
export const LINES = {
  random: (G, k) => randomPlan(G.f[k], rngOf(G.round * 1000 + G.ex * 10 + k + G.f[k].st * 7 + G.f[k].head)),
  entry: (G, k) => build(G, k, [[['M', ['stepin']], P], [['M', ['stepin']], P], [['M', ['stepin']], P], [['M', ['stepin']], P]]),   /* owner S582: 'what is the counter to spamming step-in, punch ?' */
  turtle: (G, k) => build(G, k, [[D], [D], [P, D]]),
  rush: (G, k) => build(G, k, G.d > 1 ? [[IN, P], [P], [P], [P]] : [[P], [P], [P], [P]]),
  counters: (G, k) => build(G, k, G.d > 2 ? [[IN], [RD, P], [RD, P]] : [[RD, P], [RD, P]]),
};
