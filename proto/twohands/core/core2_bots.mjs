// CORE v2 bots (S582): too many paired lines to list them all, so the bot SAMPLES ~N legal lines from its hand (every
// shape: bare punch, punch + cover, counter, entry, hit and move, a guard or a read alone, a step), plays each against K
// guesses of his line and keeps the best (level 2: his guesses are themselves the best of a sample against random lines).
import { CARDS, HAND, SLOTS, STYLES, FEET, HANDS, TUNE, always, kind, legal, costOf, exchange, slotOk, shapeOf } from './core2_rules.mjs';
import { rngOf } from './core_rules.mjs';
export const BOT = { N: 90, K: 6, level: 2, N2: 24, K0: 3, noise: 0.15, range: 2 };
const PREF = { out: 2, counter: 2, press: 1 };
const SHAPES = [['P'], ['P', 'D'], ['D', 'P'], ['M', 'P'], ['P', 'M'], ['D'], ['M'], ['M', 'D']];

export function randomPlan(hand, st, r) { const h = [...hand], plan = []; let c = 0; const n = 1 + Math.floor(r() * SLOTS);
  for (let i = 0; i < n; i++) { const shape = SHAPES[Math.floor(r() * SHAPES.length)], slot = [];
    for (const kd of shape) { const opts = h.filter((id) => kind(id) === kd); if (kd === 'M') opts.push(...FEET); if (kd === 'D' && TUNE.hands) opts.push(...HANDS); if (!opts.length) { slot.length = 0; break; } const id = opts[Math.floor(r() * opts.length)]; slot.push(id); }
    if (!slot.length || !slotOk(slot)) continue; const sc = slot.reduce((t, id) => t + CARDS[id].cost, 0); if (c + sc > st) continue;
    for (const id of slot) { const j = h.indexOf(id); if (j >= 0) h.splice(j, 1); } plan.push(slot); c += sc; }
  return plan; }
// a plan that fills a given line of SHAPES (or null)
const FILL = { A: [['P']], AG: [['P', 'D'], ['D', 'P']], AS: [['M', 'P'], ['P', 'M']], D: [['D']], S: [['M'], ['M', 'D'], ['D', 'M']] };
const FILL_A_COARSE = [['P'], ['P', 'D'], ['D', 'P'], ['M', 'P'], ['P', 'M']];
export function planForShapes(hand, st, shapes, r) { for (let t = 0; t < 14; t++) { const h = [...hand], plan = []; let c = 0, ok = true;
    for (const sh0 of shapes) { const sh = sh0 || Object.keys(FILL)[Math.floor(r() * 5)], opts = TUNE.shapeCoarse && sh === 'A' ? FILL_A_COARSE : FILL[sh], kinds = opts[Math.floor(r() * opts.length)], slot = [];
      for (const kd of kinds) { const o = h.filter((id) => kind(id) === kd); if (kd === 'M') o.push(...FEET); if (kd === 'D' && TUNE.hands) o.push(...HANDS); if (!o.length) { ok = false; break; } const id = o[Math.floor(r() * o.length)]; slot.push(id); const j = h.indexOf(id); if (j >= 0) h.splice(j, 1); }
      const sc = slot.reduce((a, id) => a + CARDS[id].cost, 0); if (!ok || !slotOk(slot) || (sh0 && shapeOf(slot) !== sh) || c + sc > st) { ok = false; break; } plan.push(slot); c += sc; }
    if (ok) return plan; } return null; }
function sampleShapes(hand, st, shapes, r, n) { const out = new Map(); for (let i = 0; i < n * 3 && out.size < n; i++) { const p = planForShapes(hand, st, shapes, r); if (p) out.set(JSON.stringify(p), p); } return [...out.values()]; }
function sample(hand, st, r, n) { const out = new Map([['', []]]); for (let i = 0; i < n * 3 && out.size < n; i++) { const p = randomPlan(hand, st, r); out.set(JSON.stringify(p), p); } return [...out.values()]; }
function handFromDeck(f, r) { const pool = [...(f.list || STYLES[f.style].filter((id) => !(TUNE.hands && HANDS.includes(id))))], hand = []; for (let i = 0; i < HAND && pool.length; i++) hand.push(pool.splice(Math.floor(r() * pool.length), 1)[0]); return hand; }
function cloneG(G, seed) { const f = G.f.map((x) => ({ ...x, deck: [...x.deck], disc: [...x.disc], hand: [...x.hand], held: {}, beatG: {} }));
  return { ...G, r: rngOf(seed), f, x: [...G.x], score: [...G.score], kds: [...(G.kds || [0, 0])], roundDealt: [...G.roundDealt],   /* every array copied: a shared one lets the look-ahead change the real bout */ log: { push() {} }, stats: {} }; }
const worth = (f) => f.head + f.body + 0.4 * f.gm + 0.5 * f.st;
function value(G, C, k) { const me = G.f[k], o = G.f[1 - k]; return (worth(C.f[k]) - worth(me)) - (worth(C.f[1 - k]) - worth(o)) + (C.over ? (C.winner === k ? 100 : -100) : 0) + BOT.range * (Math.abs(G.d - PREF[me.style]) - Math.abs(C.d - PREF[me.style])); }
function play(G, k, mine, his, hisHand, seed) { const C = cloneG(G, seed); C.f[1 - k].hand = [...hisHand]; exchange(C, k === 0 ? [mine, his] : [his, mine]); return C; }

function guess(G, k, r, level, opt = {}) { const f = G.f[k], hand = handFromDeck(f, r), mineS = opt.mine; let his = opt.his;
  if (his && opt.hisMode === 'count') { his = [...his]; for (let i = his.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [his[i], his[j]] = [his[j], his[i]]; } }   /* he knows what, not when */
  const myPlan = () => (mineS && planForShapes(G.f[1 - k].hand, G.f[1 - k].st, mineS, r)) || randomPlan(G.f[1 - k].hand, G.f[1 - k].st, r);
  if (level < 2) return { hand, plan: (his && planForShapes(hand, f.st, his, r)) || randomPlan(hand, f.st, r) };
  const mine = []; for (let i = 0; i < BOT.K0; i++) mine.push(myPlan());
  const cands = his ? sampleShapes(hand, f.st, his, r, BOT.N2) : []; let best = [], bv = -1e9; for (const p of cands.length ? cands : sample(hand, f.st, r, BOT.N2)) { let v = 0; for (const m of mine) { const C = cloneG(G, Math.floor(r() * 1e9) + 1); C.f[k].hand = [...hand]; exchange(C, k === 0 ? [p, m] : [m, p]); v += value(G, C, k); }
    v += (r() - 0.5) * BOT.noise * 10 * mine.length; if (v > bv) { bv = v; best = p; } } return { hand, plan: best }; }

// opt.mine = my declared shapes (I must fill them), opt.his = his shapes I have seen, opt.base = my step-1 plan (always fills my shapes)
export function fairPlan(G, k, rnd = Math.random, opt = {}) { const me = G.f[k], r = rngOf(Math.floor(rnd() * 1e9) + 1), gs = [];
  for (let i = 0; i < BOT.K; i++) gs.push(guess(G, 1 - k, r, BOT.level, { his: opt.his, mine: opt.mine, hisMode: opt.hisMode })); const seeds = gs.map(() => Math.floor(r() * 1e9) + 1);
  const cands = opt.mine ? [...(opt.base ? [opt.base] : []), ...sampleShapes(me.hand, me.st, opt.mine, r, BOT.N)] : sample(me.hand, me.st, r, BOT.N);
  let best = opt.base || [], bv = -1e9; for (const p of cands) { if (!legal(G, k, p)) continue; let v = 0;
    for (let i = 0; i < gs.length; i++) v += value(G, play(G, k, p, gs[i].plan, gs[i].hand, seeds[i]), k);
    v = v / gs.length + (rnd() - 0.5) * 2 * BOT.noise * 10; if (v > bv) { bv = v; best = p; } } return best; }

// fixed lines (random: any legal line - the floor a thinking player must beat by a lot, or the choices do not matter)
const take = (h, kd, pref) => { for (const id of pref) { if (always().includes(id)) return id; const i = h.indexOf(id); if (i >= 0) { h.splice(i, 1); return id; } } const i = h.findIndex((id) => kind(id) === kd); return i >= 0 ? h.splice(i, 1)[0] : null; };
function build(G, k, shapes) { const f = G.f[k], h = [...f.hand], plan = []; let c = 0;
  for (const sh of shapes) { const slot = []; for (const [kd, pref] of sh) { const id = take(h, kd, pref); if (!id) break; slot.push(id); } if (slot.length !== sh.length || !slotOk(slot)) continue; const sc = slot.reduce((t, id) => t + CARDS[id].cost, 0); if (c + sc > f.st) break; plan.push(slot); c += sc; }
  return plan.filter((s) => s.length); }
const P = ['P', ['hook', 'cross', 'bhook', 'jab', 'upper', 'over', 'bjab']], D = ['D', ['high', 'slip', 'roll', 'low']], IN = ['M', ['walkin', 'cutoff', 'stepin']];
export const LINES = {
  random: (G, k) => randomPlan(G.f[k].hand, G.f[k].st, rngOf(G.round * 1000 + G.ex * 10 + k + G.f[k].st * 7 + G.f[k].head)),
  entry: (G, k) => build(G, k, [[['M', ['stepin']], P], [['M', ['stepin']], P], [['M', ['stepin']], P], [['M', ['stepin']], P]]),   /* owner S582: 'what is the counter to spamming step-in, punch ?' */
  turtle: (G, k) => build(G, k, [[D], [D], [P, D]]),
  rush: (G, k) => build(G, k, G.d > 1 ? [[IN, P], [P], [P], [P]] : [[P], [P], [P], [P]]),
  bare: (G, k) => build(G, k, G.d > 2 ? [[IN, P], [P], [P]] : [[P], [P], [P]]),
  counters: (G, k) => build(G, k, G.d > 2 ? [[IN], [['D', ['slip', 'roll']], P], [['D', ['slip', 'roll']], P]] : [[['D', ['slip', 'roll']], P], [['D', ['slip', 'roll']], P]]),
};
