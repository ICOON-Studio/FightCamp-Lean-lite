// What a card would really do if played now, and what it would do for the other cards in the hand: worked out by playing it on a copy
// (no crits, he lets it land). Nothing here knows any card by name, so a card can never promise what the rules do not give.
import { clone, act, cost, price, stepFirst, blocked, where, critPct, wrestled, holdPct, other, kindOf } from './fight.mjs';
import { TEXT } from './cards_text.mjs';
import { CARDS } from './cards.mjs';

function dry(s) { const c = clone(s); c.R = { ...c.R, crit: -9999, kd: 9999 }; for (const w of ['A', 'B']) { c.f[w].hp += 500; } return c; }
export function playOut(s, w, u) { // a copy of the fight after the card landed, and what happened
  const c = dry(s); act(c, { k: 'card', u }); const p = c.phase === 'answer' ? { ...c.pend } : null; let n = 0;
  while (c.phase === 'answer' && n++ < 4) act(c, { k: 'take' });
  return { c, p, log: c.log };
}
// how often a takedown, pass, sweep or stand-up works, by what the other man can pay for: nothing (always), 1 (Defend), 2 (Full Defence). A defence card is extra
export function odds(s, w, p) { const b = s.f[other(w)].breath, one = holdPct(s, false, p), two = holdPct(s, true, p); return b < 1 ? { lo: 100, hi: 100 } : b < s.R.hardCost ? { lo: 100 - one, hi: 100 - one, one } : { lo: 100 - two, hi: 100 - one, one, two }; }
export function peek(s, w, card) {
  const d = CARDS[card.id], n = price(s, w, card), why = blocked(s, w, card), out = { step: stepFirst(s, w, card), cost: n, base: d.cost, why, dmg: 0, breath: 0, draw: 0, sure: false, crit: false, critPct: 0, critDmg: 0, lock: 0, lockAt: 0 };
  // a card he cannot pay for right now still shows what it would do
  const c = clone(s), f = c.f[w], short = why && n > s.f[w].breath && d.type !== 'Answer'; if (why && !short) return out; if (short) f.breath = f.max;
  const r = playOut(c, w, card.u);
  // S623 (all four agents of league 3: "11 from nowhere"): how often it lands as a crit, and what it does then
  for (const e of r.log) { if (e.t === 'hit' && e.w === w) { out.dmg += e.dmg; out.critDmg += e.crit ? e.dmg : Math.ceil(e.dmg * s.R.critMul / 100); if (e.crit) out.crit = true; } if (e.t === 'hurt' && e.w !== w && e.why === 'slam') out.dmg += e.n; if (e.t === 'breath' && e.w === w) out.breath += e.n; if (e.t === 'draw' && e.w === w) out.draw += e.n; if (e.t === 'sure') out.sure = true; if (e.t === 'lock' && e.w !== w && e.n > 0) { out.lock += e.n; out.lockAt = e.at; } }
  if (r.p && r.p.crit) out.crit = true;
  if (r.p && s.R.twoDecks && wrestled(r.p)) out.odds = odds(s, w, r.p); else if (!r.p && s.R.twoDecks && ['shot', 'pass', 'sweep', 'clinch'].includes(kindOf(s, w, card))) out.odds = { lo: 100, hi: 100 };
  const hit = r.log.reduce((n, e) => n + (e.t === 'hit' && e.w === w ? e.dmg : 0), 0);   // a slam is no hit: it never crits
  if (hit) { out.critDmg += out.dmg - hit; out.critPct = out.crit ? 100 : Math.min(100, critPct(s, { by: w })); }
  return out;
}
// A card that would leave him nothing to play although he could pay for more (S620, found playing by hand: Deep Breath before a hand
// of attacks kills the turn): what to tell him ON the card before he plays it, or null.
// ... and (S621, player P1: Patience threw away the whole hand and drew nothing, unsaid) a card that draws while the draw pile is empty.
export function trap(s, w, card) {
  const t = turnTrap(s, w, card); if (t || blocked(s, w, card)) return t;
  const T = TEXT[card.id], at = where(s, w), txt = at === 'feet' ? T.feet : at === 'under' && T.under ? T.under : T.ground;
  return !s.f[w].pile.length && /[Dd]raw \d|[Dd]raw a card/.test(txt) ? 'Draw pile empty: draws nothing.' : null;
}
function turnTrap(s, w, card) {
  if (blocked(s, w, card)) return null;
  const now = s.f[w].hand.filter(x => x.u !== card.u && !blocked(s, w, x)); if (!now.length) return null;
  const { c } = playOut(s, w, card.u); if (c.over || c.turn !== w || c.phase !== 'main') return null;
  if (c.f[w].hand.some(x => !blocked(c, w, x))) return null;
  const why = now.map(x => (c.f[w].hand.some(h => h.u === x.u) ? blocked(c, w, x) : null)).find(r => r && !/^Not enough stamina/.test(r));
  return !why ? null : /After Recover/.test(why) ? 'No attacks after this: you hold no other card to play first.' : 'Nothing else is playable after this.';
}
// playing `card` first: how every other card in the hand changes. { u: ['1 breath cheaper', '+2 damage', ...] }
export function helps(s, w, card) {
  const out = {}, f = s.f[w]; if (blocked(s, w, card)) return out;
  const { c, p } = playOut(s, w, card.u), maybe = p && p.kind === 'feint' ? ' if he stays still' : ''; if (c.over || c.turn !== w || c.phase !== 'main') return out;
  c.R = s.R; for (const x of f.hand) {
    if (x.u === card.u || CARDS[x.id].type === 'Answer' && cost(c, w, x) === cost(s, w, x)) continue; if (!c.f[w].hand.some(h => h.u === x.u)) continue;
    const a = peek(s, w, x), b = peek(c, w, x), t = [];
    if (b.cost < a.cost) t.push(b.cost === 0 ? 'FREE' : `${a.cost - b.cost} less stamina`);
    if (a.why && !b.why) { if (!/stamina/.test(a.why)) t.push('playable'); } else if (!a.why) {
      if (b.dmg > a.dmg && a.dmg) t.push(`+${b.dmg - a.dmg} damage`); if (b.sure && !a.sure) t.push('unblockable' + maybe); if (b.crit && !a.crit) t.push('critical'); if (b.breath > a.breath && s.f[w].breath < f.max - a.breath) t.push(`+${b.breath - a.breath} stamina`); }
    if (t.length) out[x.u] = t;
  }
  return out;
}

// One of the OTHER man's cards, as a threat (S623, owner on his hand after Read Him: "i want to know potential damage and the distance"):
// what it would do to you at the start of his next turn, from which distance, and whether it reaches you where you stand now.
// { type, dmg, critPct, critDmg, lock, from: 'mid, close' | 'clinch' | 'ground' ..., here, step } step = how far he must move first
export function threat(s, w, card) {
  const T = TEXT[card.id], g = !!s.ground, out = { type: T.type, dmg: 0, critPct: 0, critDmg: 0, lock: 0, from: T.where, here: false, step: 0 };
  if (T.type !== 'Attack') return out;
  const c = clone(s), f = c.f[w]; c.turn = w; c.phase = 'main'; c.pend = null; f.breath = f.max; f.t = { cards: 0, landed: 0, head: 0, last: null, kicked: false, shot: false, free: 0, slipCrit: false, cradle: 0, dear: 0 };
  const why = blocked(c, w, card), R3 = ['close', 'mid', 'long'], reach = R3.filter(r => T.where.includes(r)); out.here = !why;
  if (why && !g && !c.clinch && reach.length) { const at = R3.indexOf(s.range), to = reach.reduce((a, r) => (Math.abs(R3.indexOf(r) - at) < Math.abs(R3.indexOf(a) - at) ? r : a)); c.range = to; out.step = R3.indexOf(to) - at; }
  if (blocked(c, w, card)) { out.step = 0; return out; }
  const p = peek(c, w, f.hand.find(x => x.u === card.u)); return { ...out, dmg: p.dmg, critPct: p.critPct, critDmg: p.critDmg, lock: p.lock };
}
