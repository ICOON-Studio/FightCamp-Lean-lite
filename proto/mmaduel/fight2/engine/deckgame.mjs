// THE DECK GAME (S626, owner: "these kind of games have a dcke a discard pile draw mechanics, mess with opponent deck"): ops/research/PLAN_SCOPE_S626.md.
// Four switches, each works alone: keepHand N (cards drawn a turn; what is not played stays, hold handCap), holdDef (the defence hand is dealt before
// your own turn and kept), junk (Dead Leg, Winded and Rocked are cards in the hurt man's hand), load (one attack marked: cheaper and harder next turn, the
// other man sees its kind, one hard hit knocks it out). Numbers from the six games: ALL_CARDS sheet, "rules" tabs.
import { log, other, turnNo, def, draw, fits } from './fight.mjs';
import { drawN } from './twodecks.mjs';
import { CARDS } from './cards.mjs';

export const JUNK = { dead: 'dead-leg', wind: 'winded', rock: 'rocked' }, isJunk = id => CARDS[id].type === 'Junk';
const ans = c => def(c).type === 'Answer';
// the cards in his hand are made to match what he carries (every rule and card keeps counting f.dead / f.wind / f.rock)
export function syncJunk(s) { if (!s.R.junk) return; for (const w of ['A', 'B']) { const f = s.f[w]; f.disc = f.disc.filter(c => !isJunk(c.id)); f.pile = f.pile.filter(c => !isJunk(c.id)); for (const [k, id] of Object.entries(JUNK)) { const have = f.hand.filter(c => c.id === id), n = f[k] || 0;
  for (let i = have.length; i < n; i++) f.hand.push({ u: s.uid++, id, up: false }); for (let i = n; i < have.length; i++) f.hand.splice(f.hand.indexOf(have[i]), 1); } } }
// 5 to the head in one turn: one Rocked; each one held makes him fall 2 sooner
export function rocked(s, w) { const f = s.f[w]; if (!s.R.junk || (f.rock || 0) >= 2) return; f.rock = (f.rock || 0) + 1; log(s, { t: 'mark', w, k: 'rock', n: 1, at: f.rock }); }
export const kdAt = (s, w) => s.R.kd - (s.R.junk ? 2 * (s.f[w].rock || 0) : 0);

// ---- the loaded card
export const charged = (s, w, c) => !!s.R.load && s.f[w].load === c.u && s.f[w].loadAt !== turnNo(s);
export const loadCard = (s, w) => (s.f[w].load ? s.f[w].hand.find(c => c.u === s.f[w].load) || null : null);
export const canLoad = (s, w, c) => !!s.R.load && def(c).type === 'Attack' && s.f[w].load !== c.u && !s.f[w].t.loaded;
export function loadIt(s, w, c) { const f = s.f[w]; f.load = c.u; f.loadAt = turnNo(s); f.t.loaded = true; log(s, { t: 'load', w, id: c.id, u: c.u }); }
// what the other man may know of it: the kind and the target, as his attack would look
export function loadHint(s, w) { const c = loadCard(s, w); if (!c) return null; let p = {}; try { p = def(c).attack(s, w, c) || {}; } catch (e) { /* it needs a place he is not in yet */ }
  const k = typeof def(c).kind === 'function' ? p.kind : def(c).kind; return { kind: k || p.kind, zone: p.hint || p.zone || null, ready: charged(s, w, c) || s.turn !== w }; }
// one hard hit, or a hand on him: a card leaves his hand for the used pile
export function knockOut(s, w, why) { const f = s.f[w]; let c = why === 'hit' ? loadCard(s, w) : null; if (why !== 'hit') { const L = f.hand.filter(x => def(x).type === 'Attack'); if (!L.length) { log(s, { t: 'snap', w, id: null }); return; } c = L[turnNo(s) * 7 % L.length]; }
  if (!c) return; if (c.u === f.load) f.load = 0; f.hand.splice(f.hand.indexOf(c), 1); f.disc.push(c); log(s, { t: 'knock', w, id: c.id, why }); }
export const fewer = (s, w) => { if (!s.R.keepHand) return; s.f[w].next.fewer = 1; log(s, { t: 'fewer', w }); };

// ---- the hands. His own turn starts: his defence cards go to the side and are filled up to three; the other man takes his up
export function hands(s, w, deal) { const f = s.f[w], o = s.f[other(w)];
  for (const x of [f, o]) { x.held = x.held || []; x.defUsed.push(...x.disc.filter(ans)); x.disc = x.disc.filter(c => !ans(c)); }
  f.held.push(...f.hand.filter(ans)); f.hand = f.hand.filter(c => !ans(c)); fill(s, w, deal); if (!o.began) fill(s, other(w), deal);
  const th = undefined, keep = o.held.filter(c => fits(s, other(w), c, th)); o.def.push(...o.held.filter(c => !keep.includes(c))); o.held = []; o.hand.push(...keep);   // what cannot work where he is now goes back
  const n = s.R.twoHands - keep.length; if (n > 0) deal(s, other(w), n); }
function fill(s, w, deal) { const f = s.f[w], n = s.R.twoHands - f.held.length; if (n > 0) deal(s, w, n, true); f.held.push(...f.hand.filter(ans)); f.hand = f.hand.filter(c => !ans(c)); }
// the fight changed places: the defence cards in hand or aside that stop nothing here go back, new ones are dealt
export function refit(s, deal) { for (const w of ['A', 'B']) { const f = s.f[w]; f.held = f.held || []; const inHand = s.turn !== w, L = inHand ? f.hand.filter(ans) : f.held, bad = L.filter(c => !fits(s, w, c)); if (!bad.length) continue; f.def.push(...bad);
  if (inHand) { f.hand = f.hand.filter(c => !bad.includes(c)); deal(s, w, Math.max(0, s.R.twoHands - f.hand.filter(ans).length)); } else { f.held = f.held.filter(c => !bad.includes(c)); fill(s, w, deal); } } }
export function drawTurn(s, w, full, extra, now = false) { const f = s.f[w]; if (s.R.twoDecks) { const n = now && f.seen ? Math.max(0, 4 - f.hand.filter(c => !ans(c) && def(c).type !== 'Junk').length) : drawN(s, f, full, s.R.keepHand + full - s.R.hand + extra); f.began = true; draw(s, w, Math.max(0, Math.min(n, s.R.handCap + full - s.R.hand - f.hand.length)), true); return; }
  const more = full - s.R.hand, cap = s.R.handCap + more, n = f.began ? s.R.keepHand + more + extra : full + extra; f.began = true; draw(s, w, Math.max(0, Math.min(n, cap - f.hand.length)), true); }
