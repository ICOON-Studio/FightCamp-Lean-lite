// DECKFIX (S626): the BJJ fighter's 19 new cards (13 -> 32), docs/fight2/CARDS_DECKFIX_REST.md. Three builds: GUARD, BACK, TRAPS. cards.mjs hands its makers in (T).
import { knockOut } from './deckgame.mjs';
import { draw, gain, down, tie, under, stand, addLock, log, other } from './fight.mjs';
const STRIKE = ['punch', 'kick', 'knee', 'elbow'];

export function bjjNew(T) {
  const { punch, boost, power, ans, counter, near, feetOnly, hold, grip, room, shot, bump } = T, v = (s, w) => s.f[other(w)], G = 'Only on the feet.';
  const from = (s, w) => (under(s, w) ? null : s.ground ? 'Only from underneath.' : 'Only on the ground, underneath.'), mat = s => (s.ground ? null : 'Only on the ground.');
  const aim = (s, w, k) => log(s, { t: 'aim', w, k });
  return {
    // ---- attacks: four of the eight are standing ones
    'stiff-jab': punch('bjj', 1, ['long', 'mid'], (s, w, c) => (c.up ? 2 : 1), { rest: { can: s => feetOnly(s) || near(s, 'long', 'mid'), land: (s, w) => { s.f[w].t.stepFree = true; } } }),
    'low-line-kick': { art: 'bjj', cost: 1, type: 'Attack', kind: 'kick', can: s => feetOnly(s) || near(s, 'long', 'mid'), attack: (s, w, c) => ({ kind: 'kick', zone: 'legs', dmg: c.up ? 2 : 1 }), land: (s, w) => { v(s, w).next.ring = true; log(s, { t: 'ring', w: other(w) }); } },
    'collar-tie-knee': { art: 'bjj', cost: 2, type: 'Attack', kind: 'knee', can: s => feetOnly(s) || near(s, 'close'), attack: (s, w, c) => ({ kind: 'knee', zone: 'body', dmg: c.up ? 3 : 2 }), land: (s, w) => { if (s.clinch !== w) tie(s, w); } },
    'imanari-roll': { art: 'bjj', cost: 2, type: 'Attack', kind: 'shot', can: s => feetOnly(s) || near(s, 'mid'), attack: () => shot(), land: (s, w, p) => { down(s, other(w), 'guard', 'roll'); addLock(s, other(w), p.up ? 3 : 2, 'pull'); } },
    'kimura': { art: 'bjj', cost: 2, type: 'Attack', kind: 'hold', can: s => (s.ground || s.clinch ? null : 'In the clinch or on the ground.'), attack: (s, w, c) => hold(c.up ? 2 : 1), land: (s, w, p) => { bump(s, w, 1); if (!s.over) grip(s, w, p); }, onStop: (s, w) => { s.f[w].t.freeRoll = true; aim(s, w, 'freeroll'); } },
    'omoplata': { art: 'bjj', cost: 2, type: 'Attack', kind: 'hold', can: from, attack: (s, w, c) => hold(c.up ? 2 : 1), land: (s, w, p) => { grip(s, w, p); if (!s.over) down(s, w, 'side', 'sweep'); } },
    'heel-hook': { art: 'bjj', cost: 3, upCost: 2, type: 'Attack', kind: 'hold', can: s => mat(s) || (s.ground.place === 'guard' ? null : 'Only in guard, from either side of it.'), attack: () => hold(3), land: (s, w, p) => grip(s, w, p), onStop: (s, w) => { if (s.ground) stand(s, 'mid', 'scramble', w); } },
    'upkick': { art: 'bjj', cost: 1, type: 'Attack', kind: 'kick', can: from, attack: (s, w, c) => ({ kind: 'kick', zone: 'head', dmg: c.up ? 3 : 2, below: true }), land: (s, w) => room(s, w, 1) },
    // ---- boosts
    'break-his-posture': boost('bjj', 0, (s, w, c) => { s.f[w].brace = c.up ? 3 : 2; s.f[w].t.angle = 1; aim(s, w, 'brace'); }, { can: from }),
    'grip-fight': boost('bjj', 0, (s, w, c) => { gain(s, other(w), c.up ? -2 : -1, 'squeeze'); if (s.R.keepHand) knockOut(s, other(w), 'grab'); s.f[w].t.gripOff = 1; aim(s, w, 'grip'); }, { can: s => (s.ground || s.clinch ? null : near(s, 'close')) }),
    'bait-the-pass': boost('bjj', 0, (s, w, c) => { s.f[w].bait = c.up ? 2 : 1; s.f[w].trap = true; log(s, { t: 'bait', w }); }, { can: from }),
    'hidden-hand': boost('bjj', 1, (s, w, c) => { s.f[w].t.hidden = c.up ? 2 : 1; aim(s, w, 'hidden'); draw(s, w, 1); }, { can: mat }),
    // ---- defence: four that hit back
    'guillotine': ans('bjj', 2, (s, w, p) => !s.ground && p.kind === 'shot', (s, w, p, c) => { down(s, p.by, 'guard', 'pull'); addLock(s, p.by, c.up ? 4 : 3, 'pull'); }, { sure: true, always: true }),
    'arm-drag': ans('bjj', 2, (s, w, p) => !s.ground && p.kind === 'punch', (s, w, p, c) => { counter(s, w, p, c, c.up ? 2 : 1, 'body'); if (!s.over) { tie(s, w); s.f[w].bodyLock = true; } }),
    'scissor-sweep': ans('bjj', 2, (s, w, p) => under(s, w) && (STRIKE.includes(p.kind) || p.kind === 'pass'), (s, w, p, c) => { counter(s, w, p, c, c.up ? 2 : 1, 'body'); if (!s.over) down(s, w, 'guard', 'sweep'); }),
    'knee-shield': ans('bjj', 1, (s, w, p) => under(s, w) && (p.kind === 'pass' || (STRIKE.includes(p.kind) && p.zone === 'body')), (s, w, p, c) => { counter(s, w, p, c, 1, 'body'); if (!s.over) addLock(s, p.by, c.up ? 3 : 2, 'frame'); }),
    'stand-in-base': ans('bjj', 2, (s, w, p) => under(s, w) && STRIKE.includes(p.kind), (s, w) => stand(s, 'long', 'getup', w), { upCost: 1 }),
    // ---- powers
    'closed-guard': power('bjj', 1, (s, w) => { s.f[w].powers.closed = 1; }, { upCost: 0 }),
    'finisher': power('bjj', 2, (s, w) => { s.f[w].powers.finisher = 1; }, { upCost: 1 }),
  };
}
