// SIMGRID1 (S581, owner: "you can try that too, what do you think ?") - BOTH PLAN AT ONCE on the grid.
// ops/research/DESIGN_SIMGRID1.md. An exchange: both men plan their whole turn blind, then the two plans play out
// together - slot by slot, both men's steps first, then that slot's cards by speed (ties: hand & foot speed). Points
// kept back are the guard from the start. Same rules engine (grid_rules.mjs act / why); its turn order is driven here.
import { CARDS, TUNE, ENGINE, act, why, spd, dist } from './grid_rules.mjs';
import { fairPlan, BOTCFG } from './grid_bots.mjs';

export const SPEED = { jab: 1, bjab: 1, feint: 1, lowkick: 1, teep: 1, cross: 2, lhook: 2, liver: 2, bkick: 2, upper: 3, hkick: 3 };
const speedOf = (a) => (a.kind !== 'card' ? 0 : CARDS[a.card].type === 'A' || CARDS[a.card].type === 'F' ? SPEED[a.card] || 2 : 0);   /* counters, guard, breathe: set at once */

// start a bout in this mode: the second man gets his first turn's points too
export function simStart(G) { const k = 1 - G.turn; const t = G.turn; G.turn = k; ENGINE.startTurn(G); G.turn = t; G.sim = 1; return G; }

// what a plan costs if it ran alone: run it on a copy, read the points left = the guard he keeps back
function keptBack(G, k, plan) { const C = structuredClone(G); C.turn = k; for (const a of plan) { if (a.kind === 'end') break; if (!why(C, a)) act(C, a); if (C.over || C.turn !== k) break; } return C.turn === k ? Math.max(0, C.f[k].ap) : 0; }

// the bot's blind plan: its look-ahead from the exchange's start, with nothing shown
export function botPlan(G, k) { const C = structuredClone(G); C.turn = k; C.f[1 - k].intent = null; C.f[1 - k].shownIntent = null; const info = BOTCFG.info; BOTCFG.info = 'none'; try { return fairPlan(C, k); } finally { BOTCFG.info = info; } }

// play one exchange from two plans; returns the new log lines
export function exchange(G, plans) { const n0 = G.log.length; if (G.over) return [];
  for (const k of [0, 1]) G.f[k].guard = keptBack(G, k, plans[k]);   /* the guard is decided blind, before anything happens */
  const q = [plans[0].filter((a) => a.kind !== 'end'), plans[1].filter((a) => a.kind !== 'end')], done = [false, false], ended = [false, false]; G.holdStart = 1;
  for (let slot = 0; slot < 12 && !G.over; slot++) { const now = [];
    for (const k of [0, 1]) { if (done[k] || !q[k].length) { done[k] = true; continue; } now.push({ k, a: q[k].shift() }); }
    if (!now.length) break;
    now.sort((x, y) => (x.a.kind === 'step' ? -1 : 0) - (y.a.kind === 'step' ? -1 : 0) || speedOf(x.a) - speedOf(y.a) || spd(G.f[y.k]) - spd(G.f[x.k]));
    for (const { k, a } of now) { if (G.over) break; G.turn = k; if (why(G, a)) { done[k] = true; continue; } const g = G.f[1 - k].guard, h0 = G.half; act(G, a); if (G.half !== h0) { ended[k] = true; done[k] = true; G.f[k].guard = G.f[k].guard || 0; } if (G.turn !== k) { G.turn = k; } G.f[1 - k].guard = Math.min(g, G.f[1 - k].guard); } }
  // the exchange ends: both turns end (round bookkeeping, cooldowns, the ramp), each keeping the guard it chose
  try { for (const k of [0, 1]) { if (G.over || ended[k]) continue; G.f[k].ap = G.f[k].guard; G.turn = k; act(G, { kind: 'end' }); } } finally { G.holdStart = 0; }
  if (!G.over) for (const k of [0, 1]) { G.turn = k; ENGINE.startTurn(G); }
  return G.log.slice(n0); }

// a whole bot v bot bout in this mode
export function simBout(G) { simStart(G); let h = 0; while (!G.over && h++ < 200) exchange(G, [botPlan(G, 0), botPlan(G, 1)]); return G; }
