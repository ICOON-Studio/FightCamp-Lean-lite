// DECKFIX (S626): the 14 new cards any style may win (8 -> 22), docs/fight2/CARDS_DECKFIX_REST.md. cards.mjs hands its makers in (T).
import { draw, gain, log, other, turnNo } from './fight.mjs';
import { knockOut } from './deckgame.mjs';
const STRIKE = ['punch', 'kick', 'knee', 'elbow'];

export function anyNew(T) {
  const { punch, boost, power, ans, counter, near, feetOnly, tied } = T, v = (s, w) => s.f[other(w)], hit = s => p => !s.ground && STRIKE.includes(p.kind);
  return {
    'shake-it-off': boost('any', 1, (s, w, c) => { const f = s.f[w]; for (const k of ['dead', 'wind']) if (f[k]) { const n = Math.min(f[k], c.up ? 2 : 1); f[k] -= n; log(s, { t: 'mark', w, k, n: -n, at: f[k] }); } if (f.cut) { f.cut = 0; log(s, { t: 'cut', w, n: 0 }); } },
      { can: (s, w) => (s.f[w].dead || s.f[w].wind || s.f[w].cut ? null : 'Nothing on you to shake off.') }),
    'second-effort': boost('any', 0, (s, w, c) => gain(s, w, c.up ? 3 : 2, 'card'), { can: (s, w) => (s.f[w].breath <= 1 ? null : 'Only when you have 0 or 1 stamina.') }),
    'read-the-shoulder': boost('any', 0, (s, w, c) => { s.f[w].sees = true; log(s, { t: 'aim', w, k: 'sees' }); if (c.up) draw(s, w, 1); }),
    'change-of-plan': boost('any', 0, (s, w, c) => { const f = s.f[w], n = f.hand.length; for (const x of f.hand) log(s, { t: 'throw', w, id: x.id }); f.disc.push(...f.hand); f.hand = []; draw(s, w, n + (c.up ? 1 : 0)); }, { can: (s, w) => (s.f[w].hand.length > 1 ? null : 'You hold no other card to throw away.') }),
    'crowd-behind-you': boost('any', 1, (s, w) => { const t = s.f[w].t; t.grit = (t.grit || 0) + 2; log(s, { t: 'aim', w, k: 'crowd' }); }, { upCost: 0, can: (s, w) => (s.f[w].dmg < v(s, w).dmg ? null : 'Only when he has done more damage this round.') }),
    'take-the-centre': boost('any', 0, (s, w, c) => { s.f[w].t.stepFree = true; if (s.fence && s.fence.by !== w) s.fence = null; log(s, { t: 'aim', w, k: 'centre' }); draw(s, w, c.up ? 2 : 1); }, { can: s => feetOnly(s) || (s.clinch ? 'Not in the clinch.' : null) }),
    'spinning-backfist': punch('any', 3, ['mid', 'close'], (s, w, c) => (c.up ? 5 : 4), { more: (s, w) => (v(s, w).cameIn ? { crit: true } : {}), rest: { can: s => feetOnly(s) || (s.clinch ? 'Not in the clinch.' : near(s, 'mid', 'close')) } }),
    'shoulder-strike': { art: 'any', cost: 1, type: 'Attack', kind: 'elbow', can: s => feetOnly(s) || tied(s), attack: (s, w, c) => ({ kind: 'elbow', zone: 'head', dmg: c.up ? 3 : 2 }), land: (s, w) => { gain(s, other(w), -1, 'squeeze'); if (s.R.keepHand) knockOut(s, other(w), 'grab'); } },
    'foot-stomp': { art: 'any', cost: 0, type: 'Attack', kind: 'kick', can: (s, w) => feetOnly(s) || tied(s) || (s.f[w].t.stomp ? 'Once a turn.' : null), attack: (s, w, c) => { s.f[w].t.stomp = true; return { kind: 'kick', zone: 'legs', dmg: c.up ? 2 : 1 }; } },
    'skip-knee': { art: 'any', cost: 2, type: 'Attack', kind: 'knee', can: s => feetOnly(s) || near(s, 'mid'), attack: (s, w, c) => ({ kind: 'knee', zone: 'body', dmg: c.up ? 4 : 3 }), land: s => { if (!s.clinch && s.range !== 'close') { s.range = 'close'; log(s, { t: 'step', w: null, d: 'in', range: 'close' }); } } },
    // ---- defence
    'weather-the-storm': ans('any', 1, (s, w, p) => STRIKE.includes(p.kind), null, { soft: (s, w, p, c) => { p.less = c.up ? 5 : 4; s.f[w].curled = turnNo(s); log(s, { t: 'aim', w, k: 'curl' }); } }),
    'circle-away': ans('any', 2, (s, w, p) => !s.ground && (p.kind === 'clinch' || p.kind === 'shot'), (s, w) => { s.clinch = null; s.range = 'long'; s.fence = null; log(s, { t: 'step', w, d: 'pivot', range: 'long' }); }, { upCost: 1 }),
    'trade': ans('any', 1, (s, w, p) => hit(s)(p), null, { soft: (s, w, p, c) => { counter(s, w, p, c, c.up ? 4 : 3); return true; } }),
    'veteran': power('any', 1, (s, w) => { s.f[w].powers.vet = 1; }, { upCost: 0 }),
  };
}
