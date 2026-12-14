// DECKFIX (S626): the Kickboxer's 19 new cards (13 -> 32), docs/fight2/CARDS_DECKFIX_REST.md. Three builds: LEGS, HEAD, DISTANCE. cards.mjs hands its makers in (T).
import { draw, gain, mark, log, other, top, under } from './fight.mjs';
import { fewer } from './deckgame.mjs';
import { again } from './cards_box.mjs';
const UP = { close: 'mid', mid: 'long', long: 'long' };
const out = (s, w, why) => { if (s.ground || s.clinch || s.range === 'long') return; s.range = UP[s.range]; log(s, { t: 'step', w, d: why || 'out', range: s.range }); };
const shove = (s, w) => { const o = other(w); if (s.ground || s.clinch) return; s.range = UP[s.range]; log(s, { t: 'push', w: o, range: s.range, why: 'kick' }); };

export function kickNew(T) {
  const { punch, boost, power, ans, counter, near, feetOnly } = T, v = (s, w) => s.f[other(w)], G = 'Only on the feet.';
  const K = (cost, r, attack, land, o = {}) => ({ art: 'kick', cost, type: 'Attack', kind: 'kick', can: s => (s.ground ? G : near(s, ...r)), attack: (s, w, c) => ({ kind: 'kick', ...attack(s, w, c) }), ...(land ? { land } : {}), ...o });
  return {
    // ---- attacks
    'range-jab': { art: 'kick', cost: 1, type: 'Attack', kind: 'punch', can: s => (s.ground ? G : near(s, 'long', 'mid')), attack: (s, w, c) => ({ kind: 'punch', zone: 'head', dmg: c.up ? 2 : 1, far: s.range === 'long' }), land: (s, w, p) => { if (p.far) draw(s, w, 1); } },
    'calf-kick': K(2, ['mid'], (s, w, c) => ({ zone: 'legs', dmg: c.up ? 2 : 1 }), (s, w) => { const n = mark(s, other(w), 'dead', 2); if (s.f[w].powers.shins) gain(s, w, Math.max(1, n), 'shins'); }),
    'oblique-kick': K(1, ['long', 'mid'], (s, w, c) => ({ zone: 'legs', dmg: c.up ? 2 : 1 }), (s, w) => { v(s, w).next.noin = true; log(s, { t: 'jam', w: other(w) }); fewer(s, other(w)); }),
    'switch-kick': K(2, ['mid'], (s, w, c) => ({ zone: 'body', dmg: (c.up ? 4 : 3) + (s.f[w].t.stance ? 2 : 0) })),
    'spinning-back-kick': K(3, ['mid'], (s, w, c) => ({ zone: 'body', dmg: c.up ? 5 : 4 }), (s, w) => shove(s, w)),
    'axe-kick': K(4, ['mid'], (s, w, c) => ({ zone: 'head', dmg: c.up ? 6 : 5, pierce: true })),
    'double-kick': K(4, ['mid'], (s, w, c) => ({ zone: 'body', dmg: 2 }), (s, w, p) => again(s, w, p, p.up ? 4 : 3, 'head')),
    // ---- boosts
    'chop-the-tree': boost('kick', 1, (s, w, c) => { s.f[w].t.chop = c.up ? 2 : 1; log(s, { t: 'aim', w, k: 'chop' }); }, { can: feetOnly }),
    'skip-step': boost('kick', 0, (s, w, c) => { s.f[w].t.stepFree = true; s.f[w].t.skip = c.up ? 2 : 1; log(s, { t: 'aim', w, k: 'skip' }); }, { can: feetOnly }),
    'look-down': boost('kick', 0, (s, w, c) => { s.f[w].t.look = true; log(s, { t: 'aim', w, k: 'look' }); if (c.up) draw(s, w, 1); }, { can: (s, w) => feetOnly(s) || (v(s, w).dead ? null : 'He needs a Dead Leg first.') }),
    'set-the-range': boost('kick', 1, (s, w, c) => { if (s.range !== 'long') { s.range = 'long'; log(s, { t: 'step', w, d: 'out', range: 'long' }); } v(s, w).next.indear = c.up ? 2 : 1; log(s, { t: 'jam', w: other(w), dear: c.up ? 2 : 1 }); draw(s, w, 1); }, { can: s => feetOnly(s) || (s.clinch ? 'Not in the clinch.' : null) }),
    // ---- defence: four that hit back
    'check-and-return': ans('kick', 2, (s, w, p) => !s.ground && p.kind === 'kick' && p.zone !== 'head', (s, w, p, c) => { counter(s, w, p, c, c.up ? 3 : 2, 'legs'); if (!s.over) mark(s, p.by, 'dead', 1); }),
    'step-in-knee': ans('kick', 2, (s, w, p) => !s.ground && p.kind === 'shot', (s, w, p, c) => counter(s, w, p, c, c.up ? 5 : 4, 'body')),
    'teep-him-off': ans('kick', 1, (s, w, p) => !s.ground && (p.kind === 'punch' || p.kind === 'clinch'), (s, w, p, c) => { counter(s, w, p, c, c.up ? 2 : 1, 'body'); if (!s.over) { s.clinch = null; s.range = 'long'; log(s, { t: 'push', w: p.by, range: 'long', why: 'kick' }); } }),
    'catch-and-sweep': ans('kick', 2, (s, w, p) => !s.ground && p.kind === 'kick' && p.zone !== 'legs', (s, w, p, c) => { counter(s, w, p, c, c.up ? 3 : 2, 'body'); if (!s.over) gain(s, p.by, -2, 'squeeze'); }),
    'long-guard': ans('kick', 1, (s, w, p) => !s.ground && ['punch', 'kick', 'knee', 'elbow'].includes(p.kind) && p.zone === 'head', null, { soft: (s, w, p, c) => { p.less = c.up ? 4 : 3; out(s, w, 'lean'); } }),
    'frame-off': ans('kick', 1, (s, w, p) => (!s.ground && p.kind === 'clinch') || (under(s, w) && p.kind === 'pass'), (s, w, p, c) => { if (s.ground) { if (s.ground.place !== 'guard') { s.ground.place = 'guard'; log(s, { t: 'ground', w: p.by, place: 'guard', why: 'hips' }); } } else { s.clinch = null; s.range = 'mid'; log(s, { t: 'step', w, d: 'pivot', range: 'mid' }); } if (c.up) gain(s, w, 1, 'card'); }),
    // ---- powers
    'southpaw': power('kick', 1, (s, w) => { s.f[w].powers.south = 1; }, { upCost: 0 }),
    'break-the-base': power('kick', 2, (s, w) => { s.f[w].powers.base = 1; }, { upCost: 1 }),
  };
}
