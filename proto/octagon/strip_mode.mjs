// STRIP MODE (S576, a TEST beside the one-card fight). The owner: "what if instead of playing one card we keep the strip and
// add 5 or 7 slots that a player can fill and give more control to the player to decide where he wants to fight and give
// him cards that can move him right or left and be available always to him", then "Yes, test mode", and "of course every
// action goes to the strip to cover a beat, so for example i can select hold ground the jab move right punch body".
// Our build (decided S576): a round is 6 exchanges, so the strip is 6 slots = your plan for the round. At the bell both
// fill all 6 slots blind; the slots turn over one at a time, both sides together; after each reveal each man may change ONE
// card that has not played yet (planning AND reading). Step In and Step Out are always there and take a slot like any card.
// A card that cannot be played when its slot comes (wrong range, no stamina, rocked) does nothing: the man stands there.
// The v6.9 rules play every exchange unchanged (engine.mjs play()); this file only decides which card each slot holds.
import { play, why, CARDS, RANGES, TUNE, PROFILES } from './engine.mjs';
const styleOf = (S, k) => (PROFILES[S.f[k].prof] || {}).style;

export const SLOTS = 6;
export const MOVE_CARDS = {
  fwd:  { id: 'MOVE-01', n: 'Step In', type: 'D', spd: 6, st: 1, legal: ['long', 'mid'], covers: 'none', rec: 0, post: 1, virtual: 1, move: 1, t: 'ALWAYS THERE (strip mode): step one range closer. Blocks nothing; a Feint beats it.' },
  back: { id: 'MOVE-02', n: 'Step Out', type: 'D', spd: 6, st: 1, legal: ['mid', 'close'], covers: 'none', rec: 0, post: -1, virtual: 1, move: 1, t: 'ALWAYS THERE (strip mode): step one range back. Blocks nothing; a Feint beats it. Not with your back on the ropes.' },
};
export function useStrip() { Object.assign(CARDS, MOVE_CARDS); TUNE.strip = 1; TUNE.discard = 0; }   // the one change per reveal replaces the discard

// what a man may put in his slots: the cards in his hand (each copy once) + every always-there card (any number of times)
const ALWAYS = ['stance', 'hold', 'feel', 'walk', 'checkk', 'fwd', 'back'];
export const always = (S, k) => ALWAYS.filter((id) => CARDS[id] && (id !== 'walk' || TUNE.pressStep && styleOf(S, k) === 'press') && (id !== 'checkk' || (TUNE.kicks && styleOf(S, 1 - k) === 'kick' && styleOf(S, k) !== 'kick')) && (id !== 'feel' || TUNE.longJab) && (id !== 'hold' || TUNE.holdCard));
export function canSlot(S, k, slots, from = 0) { const left = [...S.f[k].hand]; const al = always(S, k), bad = [];
  for (let i = from; i < slots.length; i++) { const id = slots[i]; if (al.includes(id)) continue; const j = left.indexOf(id); if (j < 0) bad.push(`slot ${i + 1}: ${id} is not in your hand${CARDS[id] ? '' : ' (no such card)'}`); else left.splice(j, 1); }
  return bad; }

// the game state of a strip bout: S (the engine bout) + each man's 6 slots for this round + whether he used this reveal's change
export function newStrip(S) { return { S, slots: [null, null], changed: [0, 0], fizz: [0, 0] }; }
export const slotIndex = (G) => G.S.ex - 1;   // which slot plays next (0-based)
export function fill(G, k, cards) { if (cards.length !== SLOTS) return `fill all ${SLOTS} slots (you gave ${cards.length})`; const bad = canSlot(G.S, k, cards); if (bad.length) return bad.join('; '); G.slots[k] = [...cards]; return ''; }
export function change(G, k, slot, card) { const i = slot - 1, at = slotIndex(G); if (!G.slots[k]) return 'fill your slots first';
  if (G.changed[k]) return 'one change per reveal - used'; if (i < at || i >= SLOTS) return `slot ${slot} has already played or does not exist`;
  const next = [...G.slots[k]]; next[i] = card; const bad = canSlot(G.S, k, next, at); if (bad.length) return bad.join('; '); G.slots[k] = next; G.changed[k] = 1; return ''; }
// play the next slot of both men; returns the engine's events. A slot that cannot be played now: nothing (he stands there)
export function step(G) { const S = G.S, i = slotIndex(G), round0 = S.round;
  const plans = [0, 1].map((k) => { const id = G.slots[k][i]; if (id && CARDS[id] && !why(S, k, id)) return { card: id };
    G.fizz[k]++; return { card: !why(S, k, 'hold') ? 'hold' : 'none', fizzled: id }; });
  const ev = play(S, plans); G.changed = [0, 0]; if (S.round !== round0 || S.over) G.slots = [null, null]; return { ev, plans }; }
export const view = (G, k) => (G.slots[k] || []).map((id, i) => `${i + 1}${i < slotIndex(G) ? ' (played)' : i === slotIndex(G) ? ' (NEXT)' : ''}: ${id} = ${CARDS[id] ? CARDS[id].n : '?'}`).join('\n');

// ---- the strip bots (for the probe; strip_sim.mjs) ----
// where each style wants to fight, and how often a bot spends a slot moving there
export const HOME = { out: 'long', kick: 'long', counter: 'mid', press: 'close' };
const MIX = { A: 0.45, D: 0.2, C: 0.2, F: 0.15 };
export function planBot(G, k, r) { const S = G.S, F = S.f[k], home = HOME[styleOf(S, k)] || 'mid', left = [...F.hand], al = always(S, k), out = []; let rg = RANGES.indexOf(S.range);
  for (let i = 0; i < SLOTS; i++) { const R = RANGES[rg], hi = RANGES.indexOf(home);
    if (rg !== hi && r() < 0.55) { const mv = hi > rg ? 'fwd' : 'back'; if (CARDS[mv].legal.includes(R)) { out.push(mv); rg += hi > rg ? 1 : -1; continue; } }
    const pool = [...new Set([...left, ...al.filter((id) => !CARDS[id].move)])].filter((id) => CARDS[id] && CARDS[id].legal.includes(R));
    let want = 'A'; { let x = r(); for (const [ty, p] of Object.entries(MIX)) { x -= p; if (x <= 0) { want = ty; break; } } }
    const opts = pool.filter((id) => CARDS[id].type === want), id = (opts.length ? opts : pool.length ? pool : ['hold'])[Math.floor(r() * (opts.length || pool.length || 1))];
    out.push(id); const j = left.indexOf(id); if (j >= 0) left.splice(j, 1); if (CARDS[id] && CARDS[id].pre) rg = Math.min(2, rg + CARDS[id].pre); }
  return out; }
// the one change after a reveal: the reader's answer to what he played most in his last three, put in the next slot
const ANSWER = { A: 'C', F: 'A', C: 'F', D: 'F' };
export function changeBot(G, k, r) { const S = G.S, i = slotIndex(G); if (!G.slots[k] || i >= SLOTS) return;
  const his = S.log.slice(-3).map((e) => e.plays[1 - k]).filter((id) => CARDS[id]).map((id) => CARDS[id].type); if (!his.length) return;
  const cnt = {}; his.forEach((t) => (cnt[t] = (cnt[t] || 0) + 1)); const likely = Object.keys(cnt).sort((x, y) => cnt[y] - cnt[x])[0], want = ANSWER[likely];
  const cur = G.slots[k][i]; if (CARDS[cur] && CARDS[cur].type === want && !why(S, k, cur)) return;
  const pool = [...new Set([...S.f[k].hand, ...always(S, k)])].filter((id) => CARDS[id] && CARDS[id].type === want && !CARDS[id].move && !why(S, k, id));
  if (pool.length && r() < 0.7) change(G, k, i + 1, pool[Math.floor(r() * pool.length)]); }
