// DECKFIX (S626): the Wrestler's 19 new cards (13 -> 32), docs/fight2/CARDS_DECKFIX_REST.md. Three builds: CHAIN, PRESSURE, POUND. cards.mjs hands its makers in (T).
import { draw, gain, down, tie, top, log, other, place } from './fight.mjs';
import { again } from './cards_box.mjs';
const STRIKE = ['punch', 'kick', 'knee', 'elbow'];

export function wresNew(T) {
  const { punch, boost, power, ans, counter, near, feetOnly, onTop, shot, bump, snap } = T, v = (s, w) => s.f[other(w)], G = 'Only on the feet.';
  const off = (s, w, n) => { const t = s.f[w].t; t.shotOff = (t.shotOff || 0) + n; log(s, { t: 'aim', w, k: 'shot', n }); };
  const S = (cost, r, o, land, x = {}) => ({ art: 'wres', cost, type: 'Attack', kind: 'shot', can: s => (s.ground ? G : near(s, ...r)), attack: (s, w, c) => shot(o ? o(s, w, c) : {}), land, ...x });
  const M = (cost, kind, attack, land) => ({ art: 'wres', cost, type: 'Attack', kind, can: onTop, attack: (s, w, c) => ({ kind, zone: 'head', ...attack(s, w, c) }), land });
  return {
    // ---- attacks
    'level-jab': punch('wres', 1, ['mid', 'close'], (s, w, c) => (c.up ? 2 : 1), { rest: { can: s => feetOnly(s) || near(s, 'mid', 'close'), land: (s, w) => off(s, w, 1) } }),
    'snatch-single': S(1, ['mid'], (s, w, c) => ({ easy: c.up ? 10 : 20 }), (s, w) => down(s, w, 'guard', 'shot')),
    'high-crotch': S(3, ['mid', 'close'], null, (s, w) => down(s, w, 'side', 'shot'), { upCost: 2, onStop: (s, w, p) => { if (p.kind === 'shot' && !s.ground && s.clinch !== w) tie(s, w); } }),
    'outside-trip': S(2, ['close'], (s, w) => (s.fence && s.fence.by === w ? { sure: true } : {}), (s, w, p) => { down(s, w, 'side', 'trip'); bump(s, w, p.up ? 2 : 1); }, { can: (s, w) => (s.ground ? G : s.clinch === w ? null : 'You need to hold the clinch.') }),
    'knee-tap': S(2, ['mid'], (s, w) => (s.f[w].t.landed ? { nohard: true } : {}), (s, w) => down(s, w, 'guard', 'shot'), { upCost: 1 }),
    'short-elbows': M(1, 'elbow', (s, w, c) => ({ dmg: c.up ? 3 : 2 }), (s, w) => { const f = v(s, w); f.cut = Math.max(1, f.cut); log(s, { t: 'cut', w: other(w), n: f.cut }); }),
    'hammer-fists': M(3, 'punch', (s, w, c) => ({ dmg: c.up ? 3 : 2 }), (s, w, p) => { const n = place(s) >= 2 ? 2 : 1; for (let i = 0; i < n; i++) again(s, w, p, p.up ? 3 : 2); }),
    // ---- boosts
    'hand-fight': boost('wres', 0, (s, w, c) => { snap(s, w); if (c.up) draw(s, w, 1); }, { can: s => feetOnly(s) || near(s, 'close') }),
    're-shot': boost('wres', 0, (s, w, c) => off(s, w, c.up ? 3 : 2), { can: (s, w) => feetOnly(s) || (s.f[w].t.missed ? null : 'After he stops a takedown this turn.') }),
    'posture-up': boost('wres', 0, (s, w, c) => { s.f[w].t.post = c.up ? 3 : 2; log(s, { t: 'aim', w, k: 'post' }); }, { can: onTop }),
    'ride': boost('wres', 1, (s, w, c) => { v(s, w).next.ridden = true; log(s, { t: 'aim', w, k: 'ride' }); draw(s, w, c.up ? 2 : 1); }, { can: onTop }),
    // ---- defence: four that hit back
    'front-headlock': ans('wres', 2, (s, w, p) => !s.ground && p.kind === 'shot', (s, w, p, c) => { counter(s, w, p, c, c.up ? 3 : 2); if (!s.over) down(s, w, 'guard', 'sprawl'); }),
    'duck-under': ans('wres', 2, (s, w, p) => !s.ground && p.kind === 'punch' && p.zone === 'head', (s, w, p, c) => { tie(s, w); s.f[w].bodyLock = true; if (c.up) draw(s, w, 1); }),
    'crossface': ans('wres', 1, (s, w, p) => top(s, w) && (p.kind === 'sweep' || p.kind === 'escape'), (s, w, p, c) => counter(s, w, p, c, c.up ? 3 : 2)),
    'dump-him': ans('wres', 2, (s, w, p) => !s.ground && p.kind === 'kick' && p.zone !== 'head', (s, w, p, c) => { down(s, w, 'guard', 'catch'); bump(s, w, c.up ? 2 : 1); }),
    'cover-and-drive': ans('wres', 1, (s, w, p) => !s.ground && STRIKE.includes(p.kind), null, { soft: (s, w, p, c) => { p.less = c.up ? 3 : 2; if (!s.clinch && s.range !== 'close') { s.range = 'close'; log(s, { t: 'step', w, d: 'drive', range: 'close' }); } } }),
    'heavy-base': ans('wres', 1, (s, w, p) => top(s, w) && p.kind === 'hold', null, { soft: (s, w, p, c) => { p.lock = Math.max(0, p.lock - (c.up ? 3 : 2)); } }),
    // ---- powers
    'cage-wrestler': power('wres', 1, (s, w) => { s.f[w].powers.cage = 1; }, { upCost: 0 }),
    'motor': power('wres', 2, (s, w) => { s.f[w].powers.motor = 1; }, { upCost: 1 }),
  };
}
