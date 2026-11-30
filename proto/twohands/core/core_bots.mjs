// CORE P1 bots (S582). The FAIR bot: every legal plan from its hand, each played against K guesses of his plan (a hand
// of 5 drawn from what his deck holds, then a plan that spends his stamina), scored on health and guard; the best plan
// with a little noise. Fixed LINES for the bars: turtle, rush, one-read. ops/research/CORE_SCOPE_S582.md "P1 bars".
import { CARDS, STAM, HAND, STYLES, exchange, rngOf } from './core_rules.mjs';

// every distinct plan from a hand: a set of cards (cost <= STAM), the moves / strikes / feints in every order
export function plansFor(hand) { const out = new Map(), n = hand.length;
  for (let m = 0; m < 1 << n; m++) { const pick = []; let c = 0; for (let i = 0; i < n; i++) if (m & (1 << i)) { pick.push(hand[i]); c += CARDS[hand[i]].cost; } if (c > STAM) continue;
    const set = pick.filter((id) => 'DR'.includes(CARDS[id].t)).sort(), seq = pick.filter((id) => !'DR'.includes(CARDS[id].t));
    for (const p of perms(seq)) { const plan = [...set, ...p], key = plan.join(','); if (!out.has(key)) out.set(key, plan); } }
  return [...out.values()]; }
function perms(a) { if (a.length <= 1) return [a]; const r = []; a.forEach((x, i) => { for (const p of perms([...a.slice(0, i), ...a.slice(i + 1)])) r.push([x, ...p]); }); return r; }
const cost = (p) => p.reduce((s, id) => s + CARDS[id].cost, 0);

function cloneG(G, seed) { const f = G.f.map((x) => ({ ...x, a: x.a, deck: [...x.deck], disc: [...x.disc], hand: [...x.hand], guards: {}, read: null }));
  return { ...G, r: rngOf(seed), f, x: [...G.x], score: [...G.score], roundDealt: [...G.roundDealt], log: { push() {} }, stats: {} }; }   /* S582: x copied - a shared x let the look-ahead move the real fighters */
const worth = (f) => f.head + f.body + 0.4 * f.gm;

// level 2: his hand drawn from his deck, then HIS best plan against random guesses of mine
function guessPlan2(G, k, r) { const f = G.f[k], pool = [...STYLES[f.style]], hand = []; for (let i = 0; i < HAND && pool.length; i++) hand.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
  const mine = []; for (let i = 0; i < BOT.K0; i++) mine.push(guessPlan(G, 1 - k, r)); let best = null, bv = -1e9;
  for (const p of plansFor(hand)) { let v = 0; for (const m of mine) { const C = cloneG(G, Math.floor(r() * 1e9) + 1); C.f[k].hand = [...hand]; C.f[1 - k].hand = [...m, ...C.f[1 - k].hand]; exchange(C, k === 0 ? [p, m] : [m, p]);
      v += (worth(C.f[k]) - worth(G.f[k])) - (worth(C.f[1 - k]) - worth(G.f[1 - k])) + (C.over ? (C.winner === k ? 100 : -100) : 0) + BOT.range * (Math.abs(G.d - PREF[f.style]) - Math.abs(C.d - PREF[f.style])); }
    v += (r() - 0.5) * BOT.noise * 10 * mine.length; if (v > bv) { bv = v; best = p; } } return best || []; }
// his likely plan: a hand drawn from his whole deck, a plan that uses (nearly) all his stamina
function guessPlan(G, k, r) { const f = G.f[k], pool = [...STYLES[f.style]], hand = []; for (let i = 0; i < HAND && pool.length; i++) hand.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
  const ps = plansFor(hand), top = Math.max(...ps.map(cost)), full = ps.filter((p) => cost(p) >= top - 1); return full[Math.floor(r() * full.length)]; }

export const BOT = { K: 8, noise: 0.15, range: 2, level: 2, K0: 5 };   /* level 2: his guessed plan is itself the best answer to a random plan of mine (a thinking opponent) */
const PREF = { out: 2, counter: 2, press: 1 };   /* the range each style wants: a one-exchange look-ahead never steps in for the NEXT exchange without it */
export function fairPlan(G, k, rnd = Math.random) { const me = G.f[k], ps = plansFor(me.hand), r = rngOf(Math.floor(rnd() * 1e9) + 1);
  const guesses = []; for (let i = 0; i < BOT.K; i++) guesses.push(BOT.level >= 2 ? guessPlan2(G, 1 - k, r) : guessPlan(G, 1 - k, r)); const seeds = guesses.map(() => Math.floor(r() * 1e9) + 1);
  let best = null, bv = -1e9;
  for (const p of ps) { let v = 0;
    for (let i = 0; i < guesses.length; i++) { const C = cloneG(G, seeds[i]); C.f[1 - k].hand = [...guesses[i], ...C.f[1 - k].hand].slice(0, 99);
      const plans = k === 0 ? [p, guesses[i]] : [guesses[i], p]; exchange(C, plans);
      v += (worth(C.f[k]) - worth(me)) - (worth(C.f[1 - k]) - worth(G.f[1 - k])) + (C.over ? (C.winner === k ? 100 : -100) : 0) + BOT.range * (Math.abs(G.d - PREF[me.style]) - Math.abs(C.d - PREF[me.style])); }
    v = v / guesses.length + (rnd() - 0.5) * 2 * BOT.noise * 10; if (v > bv) { bv = v; best = p; } }
  return best || []; }

// fixed lines (each from its own hand)
const pick = (hand, order, budget = STAM) => { const h = [...hand], plan = []; let c = 0; for (const id of order) { const i = h.indexOf(id); if (i < 0 || c + CARDS[id].cost > budget) continue; h.splice(i, 1); plan.push(id); c += CARDS[id].cost; } return plan; };
export const LINES = {
  turtle: (G, k) => pick(G.f[k].hand, ['high', 'low', 'roll', 'slip', 'jab', 'bjab', 'jab', 'cross']),
  rush: (G, k) => { const h = G.f[k].hand, order = G.d > 1 ? ['stepin', 'stepin'] : []; return pick(h, [...order, 'hook', 'upper', 'over', 'bhook', 'cross', 'jab', 'cross', 'jab', 'bjab']); },
  oneread: (G, k) => pick(G.f[k].hand, ['slip', ...(G.d > 2 ? ['stepin'] : []), 'cross', 'jab', 'cross', 'jab', 'hook', 'bhook']),
};
