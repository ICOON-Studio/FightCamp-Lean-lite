// Bots. `quick` plays by simple rules (used inside the search); `think` tries every move it may make, plays the rest of his turn and the
// other man's next turn out with `quick` on shuffled unknown cards, and keeps the best. It never looks at cards it could not know.
import { options, act, clone, other, actor, top, under, isStrike, kindOf, where, coverCost } from './fight.mjs';
import { CARDS } from './cards.mjs';
import { makeRng, shuffle } from './rng.mjs';
import { charged, loadCard } from './deckgame.mjs';
import { keepsWord } from './twodecks.mjs';

export const score = (s, w) => { // how good a position is for w, in points of health
  const f = s.f[w], v = s.f[other(w)]; if (s.over) return s.over.w === w ? 200 : s.over.w ? -200 : 0;
  let n = f.hp - v.hp + 0.3 * (f.breath - v.breath) + 0.9 * (v.dead - f.dead) + 1.3 * (v.wind - f.wind) + 0.28 * ((v.lock ** 2) - (f.lock ** 2)) + 0.15 * (f.hand.length - v.hand.length);
  if (s.R.junk) n += 1.5 * ((v.rock || 0) - (f.rock || 0));
  if (s.R.load || s.R.warn) n += 1.2 * ((loadCard(s, w) ? 1 : 0) - (loadCard(s, other(w)) ? 1 : 0));
  if (s.ground) { const m = top(s, w) ? 1 : -1, t = s.f[s.ground.top], g = ground(t) - ground(s.f[other(s.ground.top)]) * 0.5; n += m * (1 + 1.4 * ['guard', 'side', 'mount', 'back'].indexOf(s.ground.place) + g); }
  return n;
};
const ground = f => (f.art === 'wres' ? 4 : f.art === 'bjj' ? 5 : 0);

export function quick(s, rng) {
  const o = options(s), w = actor(s), f = s.f[w]; if (o.length === 1) return o[0];
  if (s.phase === 'pick') return s.pend.done ? (rng.int(2) ? o[o.length - 1] : o[0]) : o[rng.int(o.length)];
  if (s.phase === 'answer') {
    const a = o.filter(x => x.k === 'answer'), p = s.pend;
    if (p.kind === 'feint') return rng.int(2) ? o[0] : o[o.length - 1];
    if (a.length && (p.paid >= 2 || p.kind === 'hold' || p.kind === 'shot' || rng.int(3) === 0)) return a[rng.int(a.length)];
    const q = o.find(x => x.k === 'counter'); if (q && f.breath >= 3 && p.paid >= 2 && rng.int(3) === 0) return q;
    const h = o.find(x => x.k === 'hard'); if (h && f.breath >= 4 && rng.int(3) === 0) return h;
    const c = o.find(x => x.k === 'cover'); if (c && (p.paid >= 2 || p.kind === 'hold' || f.breath >= 5)) return c;
    return o[o.length - 1];
  }
  let best = null, bs = -1e9;
  for (const x of o) {
    let n = 0;
    if (x.k === 'card') {
      const c = f.hand.find(h => h.u === x.u), d = CARDS[c.id], k = kindOf(s, w, c);
      n = d.type === 'Attack' ? 5 : d.type === 'Power' ? 3 : 4;
      if (d.type === 'Attack') n += f.breath >= 3 ? 1 : -3;
      if (k === 'shot' && f.art === 'box') n -= 2;
      if (c.id === 'breathe-behind-the-jab') n = f.t.landed * 2 + (f.breath < 3 ? 2 : -2);
      if (c.id === 'deep-breath') n = f.breath <= 3 ? 6 : 0; if (c.id === 'second-wind') n = f.breath >= 4 && f.breath <= 6 ? 7 : -5;
      if (c.id === 'corner-advice') n = 1; if (c.id === 'jab') n += 1.5; if (c.id === 'level-change') n = 6;
    if (d.type === 'Junk') n = f.breath >= 4 ? 4.5 : -1; else if (charged(s, w, c)) n += 3;
    } else if (x.k === 'load') { const d = CARDS[f.hand.find(h => h.u === x.u).id]; n = f.breath <= d.cost || f.t.cards ? 1 + d.cost * 0.7 : -2; }
    else if (x.k === 'in') n = !s.ground && s.range === 'long' ? 4 : f.hand.some(c => ['lead-hook', 'body-hook', 'uppercut', 'liver-shot', 'trip', 'armbar', 'body-lock', 'short-knee'].includes(c.id)) ? 3.2 : 0;
    else if (x.k === 'getup') n = f.art === 'bjj' ? 1 : 5.5; else if (x.k === 'uncradle') n = 5; else if (x.k === 'break') n = s.clinch === w ? -3 : 2.5;
    else if (x.k === 'letup') n = ['box', 'kick'].includes(f.art) ? 2 : -5; else if (x.k === 'out') n = -2; else if (x.k === 'end') n = f.breath <= 2 ? 3 : 1;
    n += rng.float() * 2.5; if (n > bs) { bs = n; best = x; }
  }
  return best;
}
// cards w cannot know (the other man's hand, both piles) are dealt again
// the cards he kept are unknown too: dealt again from his pile, all but his bad cards and the loaded one (its kind is on show)
function kept(s, o) { const H = o.hand.filter(c => CARDS[c.id].type !== 'Answer'); if (!s.R.keepHand) return H; const open = H.filter(c => CARDS[c.id].type === 'Junk' || c.u === o.load), n = H.length - open.length, all = shuffle(s, [...H.filter(c => !open.includes(c)), ...o.pile]); o.pile = all.slice(n); return [...open, ...all.slice(0, n)]; }
export function hide(s, w, rng) {
  const o = s.f[other(w)], f = s.f[w]; s.rng = rng.u32(); shuffle(s, f.pile);
  if (s.R.twoDecks) { shuffle(s, f.side.pile); const n = o.side.hand.length, all = shuffle(s, [...o.side.hand, ...o.side.pile]); o.side.hand = all.slice(0, n); o.side.pile = all.slice(n); }
  if (s.R.twoHands) { shuffle(s, f.def); if (s.turn !== other(w) && !f.reading) { const k = o.hand.filter(c => CARDS[c.id].type === 'Answer').length, rest = kept(s, o), all = shuffle(s, [...o.hand.filter(c => CARDS[c.id].type === 'Answer'), ...o.def]); o.hand = [...rest, ...all.slice(0, k)]; o.def = all.slice(k); shuffle(s, o.pile); return; } shuffle(s, o.def); if (o.held && o.held.length && !f.reading) { const k = o.held.length, all = shuffle(s, [...o.held, ...o.def]); o.held = all.slice(0, k); o.def = all.slice(k); } if (s.turn === other(w)) { if (!f.reading) o.hand = kept(s, o); shuffle(s, o.pile); return; } }
  if (!f.reading) { const n = o.hand.length, all = shuffle(s, [...o.hand, ...o.pile]); o.hand = all.slice(0, n); o.pile = all.slice(n); } else shuffle(s, o.pile);
}
export function think(s, rng, { n = 14, horizon = 2 } = {}) {
  const o = options(s); if (o.length === 1) return o[0];
  const w = actor(s), seen = new Set(), tries = [];
  const dear = s.phase === 'main' && s.R.load ? Math.max(0, ...s.f[w].hand.map(c => (CARDS[c.id].type === 'Attack' ? CARDS[c.id].cost : 0))) : 0;
  for (const x of o) { if (x.k === 'load' && CARDS[s.f[w].hand.find(h => h.u === x.u).id].cost < Math.min(3, dear)) continue;   // only a big one is worth the loading
    if (x.k === 'letup' && !['box', 'kick'].includes(s.f[w].art)) continue;   // a grappler never gives the top away
    const c = x.u !== undefined ? ['hand', 'disc', 'pile'].map(k => s.f[w][k].find(h => h.u === x.u)).find(Boolean) : null, key = c ? x.k + c.id + (c.up ? '+' : '') + (c.off ?? '') : x.k; if (!seen.has(key)) { seen.add(key); tries.push({ x, sum: 0 }); } }
  if (tries.length === 1) return tries[0].x;
  for (let i = 0; i < n; i++) {
    const base = clone(s); hide(base, w, rng); const seed = rng.u32(), bn = turnKey(base);
    for (const t of tries) {
      const c = clone(base), r = makeRng(seed ^ (i * 7919)); act(c, t.x);
      let guard = 0; while (!c.over && turnKey(c) < bn + horizon && guard++ < 90) act(c, keepsWord(c, actor(c), quick(c, r)));
      t.sum += score(c, w);
    }
  }
  // a man who waits a whole turn out makes a dull fight: he needs a good reason to play nothing
  if (s.phase === 'main' && !s.f[w].t.cards) for (const t of tries) if (t.x.k === 'end') t.sum -= IDLE * n;
  return tries.reduce((a, b) => (b.sum > a.sum ? b : a)).x;
}
const IDLE = 2.5;
const turnKey = s => s.round * 100 + s.n;
export const random = (s, rng) => { const o = options(s); return o[rng.int(o.length)]; };
// The men of a run, from a careless novice to a champion (engine/run.mjs MIND): how often a man thinks a move through instead of
// playing the first thing he sees. The page's opponent and the bench use the same four, so what is measured is what is played.
const some = pct => (s, rng) => (rng.int(100) < pct ? think(s, rng) : quick(s, rng));
export const novice = quick, amateur = some(35), contender = some(70), champion = think;
// S627: the first level of TEST 5 (a third of his moves are by chance), and two stand-ins for a new player: greedy = quick, careful = quick that ends his turn with 2 stamina left
export const rookie = (s, rng) => (rng.int(100) < 35 ? random(s, rng) : quick(s, rng));
export const careful = (s, rng) => { const o = options(s), w = actor(s); if (s.phase === 'main' && s.turn === w && s.f[w].breath <= 2 && s.n < s.R.turns * 2 && o.some(x => x.k === 'end') && o.length > 1) return { k: 'end' }; return quick(s, rng); };
// S627: the steps between novice and contender, for the Striker's opponent (he found the Striker easy: one repeated plan won 89 % on Normal)
export const think20 = some(20), think50 = some(50);
