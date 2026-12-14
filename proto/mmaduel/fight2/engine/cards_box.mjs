// DECKFIX (S626): the Boxer's 18 new cards (14 -> 32), docs/fight2/CARDS_DECKFIX_BOXER.md. Three builds: COMBO, BODY, COUNTER.
// cards.mjs hands its card makers in (T), so the two files never wait for each other while loading.
import { draw, gain, mark, log, other, hurt } from './fight.mjs';
import { fewer } from './deckgame.mjs';

// what a man can tell apart as it comes: a straight punch, or one that comes round
const STRAIGHT = ['range-jab', 'jab', 'cross', 'double-jab', 'corkscrew-uppercut', 'superman-punch'], ROUND = ['lead-hook', 'overhand', 'uppercut', 'check-hook', 'finishing-hook', 'dirty-boxing'];
const headShot = p => p.zone === 'head' && (p.kind === 'punch' || p.kind === 'elbow');
export const straight = p => headShot(p) && (!p.card || STRAIGHT.includes(p.card));
export const roundArm = p => headShot(p) && (p.kind === 'elbow' || ROUND.includes(p.card));

export function boxNew(T) {
  const { punch, boost, power, ans, counter } = T, v = (s, w) => s.f[other(w)];
  const feet = { ground: 'Only on the feet.' };   // these are a boxer's cards: on the ground they stay in the deck
  const P = (cost, r, dmg, o = {}) => punch('box', cost, r, dmg, { ...o, rest: { ...(o.rest || {}), can: s => (s.ground ? feet.ground : T.near(s, ...r)) } });
  return {
    // ---- attacks
    'double-jab': P(2, ['mid', 'close'], (s, w, c) => 1, { rest: { land: (s, w, p) => { again(s, w, p, p.up ? 2 : 1); } } }),
    'body-jab': P(1, ['mid'], () => 1, { zone: 'body', rest: { land: (s, w, p) => { s.f[w].t.lift = p.up ? 3 : 2; } } }),
    'check-hook': P(2, ['mid', 'close'], (s, w, c) => (c.up ? 3 : 2), { rest: { land: (s, w) => { if (s.ground || s.clinch) return; s.range = s.range === 'close' ? 'mid' : 'long'; log(s, { t: 'step', w, d: 'out', range: s.range }); } } }),
    'shovel-hook': P(2, ['close'], (s, w, c) => (c.up ? 3 : 2), { zone: 'body', rest: { price: (s, w, n) => (v(s, w).wind > 0 ? 0 : n) } }),
    'cross-to-the-body': P(2, ['mid'], (s, w, c) => (c.up ? 3 : 2), { zone: 'body', rest: { land: (s, w) => { v(s, w).next.dear = Math.max(1, v(s, w).next.dear || 0); log(s, { t: 'fold', w: other(w) }); } } }),
    'corkscrew-uppercut': P(2, ['mid', 'close'], (s, w, c) => (c.up ? 3 : 2), { more: () => ({ pierce: true }) }),
    'finishing-hook': P(4, ['close'], (s, w, c) => (c.up ? 4 : 3) + s.f[w].t.landed, { rest: { once: true } }),
    // ---- boosts
    'find-the-rhythm': boost('box', 1, (s, w, c) => { s.f[w].rhythm += c.up ? 3 : 2; log(s, { t: 'rhythm', w, n: c.up ? 3 : 2, at: s.f[w].rhythm }); draw(s, w, 1); }, { can: T.feetOnly }),
    'feint-high': boost('box', 0, (s, w, c) => { s.f[w].t.low = c.up ? 2 : 1; log(s, { t: 'feinthigh', w }); }, { can: T.feetOnly }),
    'cut-the-ring': boost('box', 1, (s, w, c) => { if (s.range !== 'close') { s.range = 'close'; log(s, { t: 'step', w, d: 'in', range: 'close' }); } v(s, w).next.ring = true; log(s, { t: 'ring', w: other(w) }); fewer(s, other(w)); draw(s, w, c.up ? 2 : 1); },
      { can: s => T.feetOnly(s) || (s.clinch ? 'Not in the clinch.' : null) }),
    'draw-him-in': boost('box', 0, (s, w, c) => { s.f[w].bait = c.up ? 2 : 1; log(s, { t: 'bait', w }); }, { can: T.feetOnly }),
    // ---- defence: four that hit back
    'catch-and-jab': ans('box', 1, (s, w, p) => !s.ground && p.kind === 'punch' && straight(p), (s, w, p, c) => { counter(s, w, p, c, 1); s.f[w].next.rhythm = c.up ? 3 : 2; }),
    'pull-counter': ans('box', 2, (s, w, p) => !s.ground && p.zone === 'head' && (p.kind === 'punch' || p.kind === 'kick'), (s, w, p, c) => { if (!s.clinch && s.range === 'close') { s.range = 'mid'; log(s, { t: 'step', w, d: 'lean', range: 'mid' }); } counter(s, w, p, c, c.up ? 4 : 3); }, { sure: true }),
    'roll-and-hook': ans('box', 1, (s, w, p) => !s.ground && roundArm(p), (s, w, p, c) => { counter(s, w, p, c, c.up ? 3 : 2, 'body'); if (!s.over) mark(s, p.by, 'wind', 1); }),
    'elbows-in': ans('box', 1, (s, w, p) => ['punch', 'kick', 'knee'].includes(p.kind) && p.zone === 'body', null, { soft: (s, w, p, c) => { p.less = c.up ? 4 : 3; gain(s, p.by, -1, 'elbows'); } }),
    'pivot-out': ans('box', 1, (s, w, p) => !s.ground && (p.kind === 'shot' || p.kind === 'clinch'), (s, w, p, c) => { s.clinch = null; s.range = 'mid'; log(s, { t: 'step', w, d: 'pivot', range: 'mid' }); s.f[w].next.side = c.up ? 2 : 1; }),
    // ---- powers
    'body-investment': power('box', 2, (s, w) => { s.f[w].powers.invest = 1; }, { upCost: 1 }),
    'philly-shell': power('box', 1, (s, w) => { s.f[w].powers.philly = 1; }, { upCost: 0 }),
  };
}
// the second punch of a double: it lands as the first did (a cover-up takes as much off it)
export function again(s, w, p, n, zone = p.zone) {
  const f = s.f[w], o = other(w), d = Math.max(0, n - (p.less || 0)); if (s.over) return;
  log(s, { t: 'hit', w, card: p.card, dmg: d, zone, crit: false, less: p.less || 0, kind: p.kind, at: 'feet', second: true });
  if (d) { f.dmg += d; hurt(s, o, d, zone, 'hit'); if (s.over) return; if (zone === 'head') f.t.head += d; }
  f.t.landed++; if (p.kind === 'punch') f.rhythm++;
}
