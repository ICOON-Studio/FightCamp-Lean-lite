// What each of the 61 approved cards does (docs/fight2/cards.json has the words the player reads; check_cards.mjs plays every line of them).
// c.up = the "made stronger" version. feet / ground versions are decided by where the men are when the card is played.
import { draw, gain, mark, addLock, down, tie, up, top, under, place, log, other, ask, getUp, hurt } from './fight.mjs';
import { randInt } from './rng.mjs';
import { boxNew } from './cards_box.mjs';
import { kickNew } from './cards_kick.mjs';
import { wresNew } from './cards_wres.mjs';
import { bjjNew } from './cards_bjj.mjs';
import { anyNew } from './cards_any.mjs';
import { knockOut, fewer } from './deckgame.mjs';

const ROOM = { long: 3, mid: 2, close: 1 };   // S621: a card that needs more room than there is says step OUT
const near = (s, ...r) => (r.includes(s.range) || s.ground ? null : r.every(x => ROOM[x] > ROOM[s.range]) ? 'Too close: step out first.' : r.includes('mid') ? 'Too far away: step in first.' : 'You need to be close: step in first.');
const onTop = (s, w) => (top(s, w) ? null : 'On the ground this only works from on top.');
const feetOnly = s => (s.ground ? 'Only on the feet.' : null);
const tied = s => (s.clinch ? null : 'Only in the clinch.');
// a punch: ranges on the feet, and what it is on the ground (g = damage there; topOnly)
const punch = (art, cost, r, dmg, o = {}) => ({ art, cost, type: 'Attack', kind: 'punch', zone: o.zone || 'head',
  can: s => (s.ground ? null : near(s, ...r)),
  attack: (s, w, c) => (o.topOnly && under(s, w) ? below(s, w) : { kind: s.ground && o.gkind ? o.gkind : 'punch', zone: o.zone || 'head', dmg: dmg(s, w, c, !!s.ground), ...(o.more ? o.more(s, w, c) : {}) }), ...o.rest,
  ...(o.topOnly ? { price: lowCost(o.rest && o.rest.price), land: (s, w, p) => { if (p.below) room(s, w, 1); else if (o.rest && o.rest.land) o.rest.land(s, w, p); } } : {}) });
// on his back a man has no room for the big punches: they are a short elbow that makes the room to stand up (owner S617, on a feint from
// underneath: "first time i see someone considering a fient while lying on his back")
const below = (s, w) => ({ kind: 'elbow', zone: 'head', dmg: 1, below: true });
const room = (s, w, n) => { s.f[w].t.room = (s.f[w].t.room || 0) + n; log(s, { t: 'room', w, n }); };
const lowCost = o => (s, w, n, c) => (under(s, w) ? 1 : o ? o(s, w, n, c) : n);
const boost = (art, cost, use, o = {}) => ({ art, cost, type: 'Boost', use, ...o });
const power = (art, cost, use, o = {}) => ({ art, cost, type: 'Power', use, ...o });
const ans = (art, cost, stops, clean, o = {}) => ({ art, cost, type: 'Answer', stops, clean, ...o });
const strike = p => ['punch', 'kick', 'knee', 'elbow'].includes(p.kind);
const v = (s, w) => s.f[other(w)];

const BOX = {
  'jab': punch('box', 1, ['mid', 'close'], () => 1, { rest: { land: (s, w, p) => { draw(s, w, 1); if (p.up) gain(s, w, 1, 'card'); } } }),
  'cross': punch('box', 2, ['mid', 'close'], () => 3, { topOnly: true, rest: { cost: 3, upCost: 2, price: (s, w, n) => n - (s.f[w].t.last === 'jab' ? 1 : 0) } }),
  'lead-hook': punch('box', 2, ['close'], (s, w, c) => (c.up && !s.ground ? 3 : 2) + (s.ground ? s.f[w].rhythm : Math.min(3, s.f[w].rhythm)), { topOnly: true }),
  'body-hook': punch('box', 2, ['close'], () => 2, { zone: 'body', rest: { land: (s, w, p) => mark(s, other(w), 'wind', p.up ? 2 : 1) } }),
  'breathe-behind-the-jab': boost('box', 0, (s, w, c) => { gain(s, w, Math.min(s.R.bbjCap, 1 + s.f[w].t.landed), 'card'); if (c.up) draw(s, w, 1); }),
  'shoulder-feint': boost('box', 0, (s, w, c) => { s.phase = 'answer'; s.pend = { kind: 'feint', hint: 'feint', by: w, pay: c.up ? 2 : 1, card: c.id, buck: under(s, w) }; s.f[w].t.feinted = true; }),
  'slip': ans('box', 1, (s, w, p, c) => (p.kind === 'punch' || (s.ground && p.kind === 'elbow')) && p.zone === 'head' || (c.up && p.kind === 'kick' && p.zone === 'head'), (s, w) => { s.f[w].next.freePunch = 1; s.f[w].next.slipCrit = true; }),
  'high-guard': ans('box', 1, (s, w, p, c) => strike(p) && (p.zone === 'head' || c.up), null, { soft: (s, w, p, c) => { p.less = c.up ? 4 : 3; } }),
  'one-two': boost('box', 1, (s, w) => { const f = s.f[w], P = ['jab', 'cross'].map(id => f.disc.filter(x => x.id === id).pop()).filter(Boolean);
    for (const x of P) { f.disc.splice(f.disc.indexOf(x), 1); f.hand.push(x); log(s, { t: 'fetch', w, id: x.id, from: 'disc' }); } }, { upCost: 0,
    can: (s, w) => (s.f[w].disc.some(x => x.id === 'jab' || x.id === 'cross') ? null : 'No Jab or Cross in your discard pile yet.') }),
  'uppercut': punch('box', 3, ['close'], (s, w, c, g) => (g ? 3 : c.up ? 6 : 5), { topOnly: true, gkind: 'elbow', more: (s, w) => (v(s, w).wind > 0 && !s.ground ? { sure: true } : {}) }),
  'overhand': punch('box', 3, ['mid'], (s, w, c, g) => (g ? 4 : c.up ? 5 : 4), { topOnly: true, more: (s, w) => (s.f[w].t.feinted || s.f[w].t.slipCrit ? { crit: true } : {}) }),
  'liver-shot': punch('box', 3, ['close'], (s, w) => 3 + 2 * v(s, w).wind, { zone: 'body', gkind: 'knee', rest: { land: (s, w, p) => { if (!p.up) v(s, w).wind = 0; v(s, w).next.lessBreath = 1; log(s, { t: 'liver', w: other(w) }); } } }),
  'pour-it-on': power('box', 1, (s, w, c) => { s.f[w].pour = c.up ? 2 : 1; }),
  // he comes at you on the feet and walks onto the right hand: a strike to the head is stopped as well; anything else still comes
  'counter-right': ans('box', 1, (s, w, p) => !s.ground && (strike(p) || p.kind === 'shot' || p.kind === 'clinch'), (s, w, p, c) => counter(s, w, p, c),
    { soft: (s, w, p, c) => { if (strike(p) && p.zone === 'head') return false; counter(s, w, p, c); return true; } }),
};

// a counter lands (Draw Him In makes it 1 harder: p.bait)
function counter(s, w, p, c, dmg = c.up ? 4 : 3, zone = 'head') { const n = dmg + (p.bait || 0); s.f[w].dmg += n; hurt(s, p.by, n, zone, 'counter'); }

const kick = (cost, r, o) => ({ art: 'kick', cost, type: 'Attack', kind: 'kick', can: (s, w) => (s.ground ? (o.ground ? o.ground.can ? o.ground.can(s, w) : null : 'Only on the feet.') : near(s, ...r)),
  attack: (s, w, c) => (s.ground ? o.ground.attack(s, w, c) : { kind: 'kick', ...o.attack(s, w, c) }), land: o.land, price: o.price, ...(o.rest || {}) });
const KICK = {
  'low-kick': kick(1, ['mid'], { attack: s => ({ zone: 'legs', dmg: s.R.lowKick }), ground: { attack: () => ({ kind: 'kick', zone: 'legs', dmg: 1 }) },
    land: (s, w, p) => { const n = mark(s, other(w), 'dead', p.up ? 2 : 1); if (s.f[w].powers.shins) gain(s, w, Math.max(1, n), 'shins'); } }),
  'teep': kick(1, ['long', 'mid'], { attack: () => ({ zone: 'body', dmg: 1 }), ground: { can: (s, w) => (under(s, w) ? null : 'From on top there is nobody to push off.'), attack: () => ({ kind: 'escape' }) },
    land: (s, w, p) => { if (s.ground) { getUp(s, w); return; } s.range = s.range === 'close' ? 'mid' : 'long'; v(s, w).next.dear = 1; log(s, { t: 'push', w: other(w), range: s.range }); fewer(s, other(w)); if (p.up) draw(s, w, 1); } }),
  'roundhouse': kick(3, ['mid'], { attack: (s, w, c) => ({ zone: 'body', dmg: c.up ? 4 : 3 }), ground: { can: onTop, attack: () => ({ kind: 'knee', zone: 'body', dmg: 3 }) }, land: (s, w) => { if (!s.ground) mark(s, other(w), 'wind', 1); } }),
  'head-kick': kick(5, ['mid'], { attack: (s, w, c) => ({ zone: 'head', dmg: c.up ? 7 : 6 }), price: (s, w, n) => n - v(s, w).dead }),
  'switch-stance': boost('kick', 0, (s, w, c) => { s.f[w].t.kickFree = true; s.f[w].t.stance = true; if (c.up) draw(s, w, 1); }, { can: feetOnly }),
  'check': ans('kick', 1, (s, w, p) => (p.kind === 'kick' && p.zone !== 'head') || (!!s.R.kickUnder && under(s, w) && (p.kind === 'pass' || (strike(p) && p.zone === 'body'))), (s, w, p, c) => { if (p.kind !== 'kick') return; const n = mark(s, p.by, 'dead', c.up ? 2 : 1); if (s.f[w].powers.shins && n) gain(s, w, n, 'shins'); }),
  'lean-back': ans('kick', 1, (s, w, p) => (!s.ground && (p.kind === 'punch' || p.kind === 'kick') && p.zone === 'head') || (!!s.R.kickUnder && under(s, w) && strike(p) && p.zone === 'head'), (s, w, p, c) => { if (!s.ground && !s.clinch && s.range !== 'long') { s.range = 'long'; log(s, { t: 'step', w, d: 'lean', range: 'long' }); } if (c.up) draw(s, w, 1); }),
  'short-knee': { art: 'kick', cost: 2, type: 'Attack', kind: 'knee', can: (s, w) => (s.ground ? (top(s, w) && place(s) >= 1 ? null : 'On the ground it needs side control.') : near(s, 'close')),
    attack: (s, w, c) => ({ kind: 'knee', zone: 'body', dmg: s.ground ? 3 : (s.clinch ? 4 : 2) + (c.up ? 1 : 0) }) },
  'elbow': { art: 'kick', cost: 1, type: 'Attack', kind: 'elbow', can: s => (s.ground ? null : near(s, 'close')), price: lowCost(), attack: (s, w) => (under(s, w) ? below(s, w) : { kind: 'elbow', zone: 'head', dmg: 3 }),
    land: (s, w, p) => { if (p.below) { room(s, w, 1); return; } const f = v(s, w); f.cut = p.up ? f.cut + 1 : 1; log(s, { t: 'cut', w: other(w), n: f.cut }); if (!s.ground && !s.clinch && !s.over) { s.range = 'mid'; log(s, { t: 'push', w: other(w), range: 'mid', why: 'elbow' }); } } },
  'question-mark-kick': kick(3, ['mid'], { attack: (s, w, c) => ({ zone: 'head', hint: 'legs', trick: true, dmg: c.up ? 6 : 5 }) }),
  'thai-clinch': boost('kick', 1, (s, w, c) => { const f = s.f[w]; tie(s, w); f.thai = true;
    for (const k of ['pile', 'disc']) { const x = f[k].find(y => y.id === 'short-knee'); if (x) { f[k].splice(f[k].indexOf(x), 1); x.off = 0; f.hand.push(x); log(s, { t: 'fetch', w, id: x.id, from: k }); break; } }
    gain(s, other(w), -1, 'squeeze'); if (c.up) gain(s, w, 1, 'card'); }, { can: s => feetOnly(s) || near(s, 'mid', 'close') }),
  'kick-off-the-jab': boost('kick', 0, (s, w, c) => { const f = s.f[w], K = [...f.pile, ...f.disc].filter(x => CARDS[x.id].kind === 'kick').map(x => x.u); ask(s, w, 'kick', K); if (s.pend) s.pend.off = c.up ? 2 : 1; },
    { can: (s, w) => feetOnly(s) || ([...s.f[w].pile, ...s.f[w].disc].some(x => CARDS[x.id].kind === 'kick') ? null : 'No kick left in your piles.') }),
  'conditioned-shins': power('kick', 1, (s, w) => { s.f[w].powers.shins = 1; }, { upCost: 0 }),
};

const shot = (o = {}) => ({ kind: 'shot', hint: 'shot', ...o });
// on the ground these move him one place up; from mount (or the back) there is nowhere to go, so they are elbows
const climbed = s => !!s.ground && place(s) >= 2;
const comeUp = () => ({ kind: 'sweep' });
const climb = dmg => s => (climbed(s) ? { kind: 'elbow', zone: 'head', dmg } : { kind: 'pass' });
const gk = k => (s, w) => (!s.ground ? k : under(s, w) ? 'sweep' : climbed(s) ? 'elbow' : 'pass');
const WRES = {
  'double-leg': { art: 'wres', cost: 3, type: 'Attack', kind: gk('shot'), can: s => (s.ground ? null : near(s, 'mid', 'close')),
    attack: (s, w) => (under(s, w) ? comeUp() : s.ground ? climb(2)(s) : shot()), land: (s, w, p) => { if (p.kind === 'sweep') down(s, w, 'guard', 'sweep'); if (p.kind === 'pass') up(s, w); if (p.kind !== 'shot') return; down(s, w, p.up ? 'side' : 'guard', 'shot'); bump(s, w, 3); } },
  'single-leg': { art: 'wres', cost: 2, type: 'Attack', kind: gk('shot'), can: s => (s.ground ? null : near(s, 'mid', 'close')),
    attack: (s, w, c) => (under(s, w) ? comeUp() : s.ground ? climb(1)(s) : shot({ chain: c.up || !s.f[w].t.single })), land: (s, w, p) => { if (p.kind === 'pass') up(s, w); else if (p.kind === 'sweep') down(s, w, 'guard', 'sweep'); else if (p.kind === 'shot') { down(s, w, 'guard', 'shot'); bump(s, w, 1); } },
    onStop: (s, w, p) => { if (p.kind !== 'shot' || !p.chain) return; const f = s.f[w], i = f.disc.findIndex(x => x.u === p.u); if (i < 0) return; const c = f.disc.splice(i, 1)[0]; c.off = s.R.slBack; f.hand.push(c); f.t.single = true; log(s, { t: 'return', w, id: c.id }); } },
  'ground-and-pound': { art: 'wres', cost: 2, type: 'Attack', kind: (s, w) => (under(s, w) ? 'elbow' : s.ground ? 'punch' : 'knee'), can: s => (s.ground ? null : near(s, 'close')), price: lowCost(), land: (s, w, p) => { if (p.below) room(s, w, 1); },
    attack: (s, w, c) => (under(s, w) ? below(s, w) : s.ground ? { kind: 'punch', zone: 'head', dmg: c.up ? 5 : 4 } : { kind: 'knee', zone: 'body', dmg: 2 }) },
  'grind': boost('wres', 0, (s, w, c) => { if (!s.ground) { gain(s, w, 1, 'card'); return; } if (under(s, w)) { gain(s, w, 1, 'card'); gain(s, other(w), c.up ? -2 : -1, 'grind'); return; } gain(s, w, 2, 'card'); draw(s, w, 1); gain(s, other(w), c.up ? -2 : -1, 'grind'); if (s.R.keepHand) knockOut(s, other(w), 'grab'); }, { can: s => (s.ground ? null : near(s, 'close')) }),
  'level-change': boost('wres', 0, (s, w, c) => { const t = s.f[w].t; t.level = true; t.shotOff = (t.shotOff || 0) + 1; draw(s, w, c.up ? 2 : 1); }, { can: feetOnly }),   // S619: it draws (the Wrestler gained least from Read Him's two cards)
  'pass': { art: 'wres', cost: 2, upCost: 1, type: 'Attack', kind: (s, w) => (under(s, w) ? 'escape' : gk('clinch')(s, w)), can: s => (s.ground ? null : near(s, 'close')), attack: (s, w) => (under(s, w) ? { kind: 'escape', hint: 'shrimp' } : s.ground ? climb(1)(s) : { kind: 'clinch' }),
    land: (s, w, p) => { if (p.kind === 'escape') { const i = place(s); if (i === 0) room(s, w, 2); else { s.ground.place = i === 3 ? 'mount' : i === 2 ? 'side' : 'guard'; log(s, { t: 'ground', w: other(w), place: s.ground.place, why: 'shrimp' }); } return; } if (p.kind === 'pass') up(s, w); if (p.kind !== 'clinch') { draw(s, w, 1); return; } snap(s, w); } },
  'sprawl': ans('wres', 1, (s, w, p) => p.kind === 'shot' || (p.kind === 'escape' && top(s, w)), (s, w, p, c) => { if (p.kind === 'shot') down(s, w, c.up ? 'side' : 'guard', 'sprawl'); }),
  'underhook': ans('wres', 1, (s, w, p) => (p.kind === 'clinch' || p.kind === 'knee') && !s.ground || p.kind === 'sweep', (s, w, p, c) => { if (p.kind !== 'sweep') tie(s, w); if (c.up) gain(s, w, 1, 'card'); }),
  'body-lock': { art: 'wres', cost: 1, upCost: 0, type: 'Attack', kind: s => (s.ground ? 'pass' : 'clinch'), can: (s, w) => (s.ground ? onTop(s, w) || (place(s) < 1 ? 'You need side control or better.' : s.ground.place === 'back' ? 'You already have his back.' : null) : near(s, 'close')),
    attack: s => (s.ground ? { kind: 'pass' } : { kind: 'clinch', sure: true }), land: (s, w, p) => { if (p.kind === 'pass') { down(s, w, 'back', 'back'); return; } tie(s, w); s.f[w].bodyLock = true; s.f[w].t.shotOff = (s.f[w].t.shotOff || 0) + 1; } },
  'mat-return': { art: 'wres', cost: 2, type: 'Attack', kind: s => (s.ground ? 'set' : 'shot'), can: (s, w) => (s.ground ? onTop(s, w) : near(s, 'close')), attack: (s, w) => (s.ground ? { kind: 'set', sure: true, hint: 'set' } : shot({ slam: s.clinch === w ? 5 : 3 })),
    land: (s, w, p) => { if (p.kind === 'set') { s.f[w].matReturn = true; log(s, { t: 'wait', w }); return; } down(s, w, 'side', 'slam'); bump(s, w, p.slam + (p.up ? 1 : 0)); } },
  'cage-pressure': boost('wres', 0, (s, w, c) => { s.fence = { by: w, turns: 1 }; log(s, { t: 'fence', w }); fewer(s, other(w)); draw(s, w, 1); if (c.up) gain(s, w, 1, 'card'); }, { can: (s, w) => (s.ground ? onTop(s, w) : s.range === 'long' ? 'Too far away: step in first.' : null) }),
  'heavy-hips': power('wres', 1, (s, w) => { s.f[w].powers.hips = 1; }, { upCost: 0 }),
  'cradle': { art: 'wres', cost: 2, type: 'Attack', kind: s => (s.ground ? 'pass' : 'shot'), can: (s, w) => (s.ground ? onTop(s, w) : near(s, 'mid', 'close')), attack: s => (s.ground ? { kind: 'pass' } : shot()),
    land: (s, w, p) => { if (p.kind === 'shot') { down(s, w, 'side', 'shot'); draw(s, w, 1); return; } if (place(s) < 1) { up(s, w); draw(s, w, 1); return; } v(s, w).next.cradle = p.up ? 4 : 3; log(s, { t: 'cradle', w: other(w), n: p.up ? 4 : 3 }); } },
};
// he loses one of the defence cards he holds (by chance)
function snap(s, w) { const f = v(s, w), A = f.hand.filter(x => CARDS[x.id].type === 'Answer'); if (!A.length) { log(s, { t: 'snap', w: other(w), id: null }); return; }
  const c = A[randInt(s, A.length)]; f.hand.splice(f.hand.indexOf(c), 1); f.disc.push(c); log(s, { t: 'snap', w: other(w), id: c.id }); }
function bump(s, w, n) { s.f[w].dmg += n; hurt(s, other(w), n, 'body', 'slam'); }

// a hold from underneath when he has lost his guard (R.holdUnder)
const lost = (s, w) => under(s, w) && place(s) >= 1;
const reach = (s, w) => (s.R.holdUnder === 1 && lost(s, w) ? 'Not from under here: win your guard back first.' : null);
function grip(s, w, p) { let n = p.lock; if (s.R.holdUnder === 2 && lost(s, w)) { s.ground.place = 'guard'; log(s, { t: 'ground', w: other(w), place: 'guard', why: 'hold' }); n = Math.max(1, n - 1); } addLock(s, other(w), n, 'hold'); }
const hold = (n, o = {}) => ({ kind: 'hold', hint: 'hold', lock: n, ...o });
const BJJ = {
  'pull-guard': ans('bjj', 1, (s, w, p) => (p.kind === 'shot' || p.kind === 'clinch') && !s.ground, (s, w, p, c) => { down(s, p.by, 'guard', 'pull'); addLock(s, p.by, c.up ? 3 : 2, 'pull'); if (!s.over) draw(s, w, 2); }, { sure: true, always: true }),
  'trip': { art: 'bjj', cost: 2, type: 'Attack', kind: s => (s.ground ? 'sweep' : 'shot'), can: (s, w) => (s.ground ? (under(s, w) ? null : 'A sweep only works from underneath.') : near(s, 'close')), attack: s => (s.ground ? { kind: 'sweep' } : shot()),
    land: (s, w, p) => { down(s, w, p.kind === 'sweep' || s.R.tripSide ? 'side' : 'guard', p.kind === 'sweep' ? 'sweep' : 'trip'); if (p.up) addLock(s, other(w), 1, 'card'); },
    // the trip fails and he holds Pull Guard: he sits back and takes the man down with him (the card is used up). Never under two hands: his answers are away on his own turn (taken from the pile it was free every time: BJJ 59 -> 74 %)
    onStop: (s, w, p) => { if (!s.R.tripPull || p.kind !== 'shot' || s.ground) return; const f = s.f[w]; const c = f.hand.find(x => x.id === 'pull-guard'); if (!c || f.breath < s.R.pullCost) return;
      if (s.R.pullCost) gain(s, w, -s.R.pullCost, 'card');
      f.hand.splice(f.hand.indexOf(c), 1); f.disc.push(c); log(s, { t: 'pull', w }); down(s, other(w), 'guard', 'pull'); addLock(s, other(w), s.R.pullLock + (c.up ? 1 : 0), 'pull'); if (!s.over) draw(s, w, 2); } },
  'armbar': { art: 'bjj', cost: 3, type: 'Attack', kind: s => (s.ground ? 'hold' : 'clinch'), can: (s, w) => reach(s, w) || near(s, 'close'), attack: (s, w, c) => (s.ground ? hold(c.up ? 3 : 2, { chain: true }) : { kind: 'clinch' }),
    land: (s, w, p) => { if (p.kind === 'hold') { grip(s, w, p); return; } draw(s, w, 1); s.f[w].t.shotOff = (s.f[w].t.shotOff || 0) + 1; }, onStop: (s, w, p) => feed(s, w, p, 'triangle'), price: (s, w, n) => fed(s, w, 'armbar', n) },
  'triangle': { art: 'bjj', cost: 3, type: 'Attack', kind: 'hold', can: (s, w) => reach(s, w) || (s.ground ? (under(s, w) || (s.R.topTri && place(s) >= 1) ? null : s.R.topTri ? 'From on top you need side control or better.' : 'Only from underneath.') : near(s, 'close') || (v(s, w).shotLast || s.clinch === w ? null : 'Only when he shot at you on his last turn, or when you hold him in the clinch.')),
    attack: (s, w, c) => hold(s.ground ? (c.up ? 3 : 2) : 1, { chain: !!s.ground }), land: (s, w, p) => grip(s, w, p), onStop: (s, w, p) => feed(s, w, p, 'armbar'), price: (s, w, n) => fed(s, w, 'triangle', n) },
  'angle': boost('bjj', 1, (s, w, c) => { if (s.ground) { addLock(s, other(w), c.up ? 2 : 1, 'angle'); s.f[w].t.angle = 1; return; } if (!s.clinch && s.range !== 'close') { s.range = s.range === 'long' ? 'mid' : 'close'; log(s, { t: 'step', w, d: 'in', range: s.range }); } draw(s, w, 1); }),
  'squeeze': { art: 'bjj', cost: 2, type: 'Attack', kind: s => (s.ground ? 'hold' : 'clinch'), can: (s, w) => (s.ground ? reach(s, w) : near(s, 'close')), attack: (s, w, c) => (s.ground ? hold(1 + (v(s, w).breath <= 3 ? 1 : 0) + (c.up ? 2 : 0)) : { kind: 'clinch' }),
    land: (s, w, p) => { if (p.kind === 'hold') { grip(s, w, p); return; } if (s.clinch !== w) tie(s, w); gain(s, other(w), -2, 'squeeze'); } },
  'patience': boost('bjj', 0, (s, w, c) => { if (under(s, w)) gain(s, w, 1, 'card'); ask(s, w, 'throw', s.f[w].hand.map(x => x.u), true); if (s.pend) s.pend.up = c.up; }),
  'hip-escape': ans('bjj', 1, (s, w, p) => (s.ground ? under(s, w) && (p.kind === 'pass' || p.kind === 'punch' || p.kind === 'elbow') : p.kind === 'kick' && (p.zone === 'legs' || (!!s.R.catch && p.zone === 'body'))), (s, w, p, c) => { if (!s.ground && s.R.catch) { down(s, w, 'guard', 'catch'); return; } if (s.ground && s.ground.place !== 'guard') { s.ground.place = 'guard'; log(s, { t: 'ground', w: p.by, place: 'guard', why: 'hips' }); } if (c.up && s.ground) addLock(s, p.by, 1, 'card'); }),
  'post-and-frame': ans('bjj', 1, (s, w, p) => strike(p), null, { soft: (s, w, p, c) => { p.less = c.up ? 3 : 2; if (under(s, w)) addLock(s, p.by, 1, 'frame'); } }),
  'back-take': { art: 'bjj', cost: 2, upCost: 1, type: 'Attack', kind: (s, w) => (!s.ground ? 'clinch' : under(s, w) ? 'sweep' : 'pass'), can: (s, w) => (s.ground ? (top(s, w) && s.ground.place === 'back' ? 'You already have his back.' : null) : near(s, 'close')), attack: (s, w) => ({ kind: !s.ground ? 'clinch' : under(s, w) ? 'sweep' : 'pass' }),
    land: (s, w, p) => { if (p.kind === 'pass' || p.kind === 'sweep') { down(s, w, 'back', 'back'); addLock(s, other(w), 2, 'hold'); return; } tie(s, w); bump(s, w, 1); s.f[w].bodyLock = true; } },
  'choke': { art: 'bjj', cost: 2, type: 'Attack', kind: 'hold', can: (s, w) => reach(s, w) || near(s, 'close'), attack: (s, w, c) => hold(s.ground && s.ground.place === 'back' && top(s, w) ? (c.up ? 5 : 4) : 2 + (v(s, w).lock >= 3 ? 1 : 0)), land: (s, w, p) => grip(s, w, p) },
  'rubber-guard': power('bjj', 1, (s, w) => { s.f[w].powers.rubber = 1; }, { upCost: 0, can: s => (s.ground ? null : 'Only on the ground.') }),
  'switch-the-attack': boost('bjj', 0, (s, w, c) => { const f = s.f[w]; f.t.switched = true; ask(s, w, 'disc', f.disc.filter(x => x.id !== 'switch-the-attack').map(x => x.u)); if (s.pend) s.pend.off = c.up ? 2 : 1; },
    { can: (s, w) => (s.f[w].t.switched ? 'Once a turn.' : s.f[w].disc.length ? null : 'Your discard pile is empty.') }),
};
function feed(s, w, p, id) { if (p.kind === 'hold') s.f[w].t['free_' + id] = true; }
function fed(s, w, id, n) { return s.ground && s.f[w].t['free_' + id] ? 0 : n; }

const ANY = {
  'deep-breath': boost('any', 0, (s, w, c) => { gain(s, w, c.up ? 4 : 3, 'card'); s.f[w].t.calm = true; }),
  // 1 breath for his hand on show and two new cards: as a card that only showed his hand it cost a plain man 9 to 20 points of win
  // rate, free or not (S619, runlab mix: the slot in a hand of six is the price); with two cards drawn it is a small gain for every style
  'read-him': boost('any', 1, (s, w, c) => { s.f[w].reading = true; log(s, { t: 'read', w }); draw(s, w, c.up ? 3 : 2); }),
  'second-wind': boost('any', 0, (s, w, c) => { gain(s, w, s.f[w].breath, 'card'); const f = s.f[w]; if (c.up) { if (f.wind) f.wind--; else if (f.dead) f.dead--; } }, { once: true }),
  'corner-advice': boost('any', 0, (s, w, c) => { if (!s.R.keepHand) { draw(s, w, c.up ? 3 : 2); return; } if (c.up) draw(s, w, 1); ask(s, w, 'disc', s.f[w].pile.map(x => x.u)); }, { can: (s, w) => (!s.R.keepHand || s.f[w].pile.length ? null : 'Your draw pile is empty.') }),
  'old-trick': power('any', 1, (s, w, c) => { s.f[w].powers.trick = c.up ? 2 : 1; }),
  'superman-punch': punch('any', 3, ['long', 'mid'], (s, w, c) => (c.up ? 5 : 4), { rest: { can: s => feetOnly(s) || (s.clinch ? 'Not in the clinch.' : s.range !== 'close' ? null : 'Too close: it is a leap from range.'), price: (s, w, n) => (s.f[w].t.kicked ? 1 : n), land: s => { if (!s.ground && !s.clinch && s.range === 'long') { s.range = 'mid'; log(s, { t: 'step', w: null, d: 'in', range: 'mid' }); } } } }),
  'dirty-boxing': punch('any', 1, ['close'], (s, w, c) => (s.clinch ? 3 : 2) + (c.up ? 1 : 0), { rest: { can: s => feetOnly(s) || near(s, 'close'), land: (s, w) => { s.f[w].t.dirty = true; if (s.R.keepHand) knockOut(s, other(w), 'grab'); else draw(s, w, 1); } } }),
  'flying-knee': { art: 'any', cost: 4, type: 'Attack', kind: 'knee', can: s => feetOnly(s) || near(s, 'mid'), attack: (s, w, c) => ({ kind: 'knee', zone: 'head', dmg: c.up ? 7 : 6, ...(v(s, w).shotLast ? { sure: true } : {}) }) },
};
const MAKE = { punch, boost, power, ans, near, feetOnly, counter, onTop, tied, shot, bump, snap, hold, grip, room };
// the bad cards (deckgame.mjs): played to be rid of them
const junk = (cost, k) => ({ art: 'junk', cost, type: 'Junk', once: true, use: (s, w) => { const f = s.f[w]; f[k] = Math.max(0, f[k] - 1); log(s, { t: 'burn', w, k, at: f[k] }); } });
const BAD = { 'dead-leg': junk(1, 'dead'), 'winded': junk(1, 'wind'), 'rocked': junk(2, 'rock') };
export const CARDS = { ...BAD, ...BOX, ...boxNew(MAKE), ...KICK, ...kickNew(MAKE), ...WRES, ...wresNew(MAKE), ...BJJ, ...bjjNew(MAKE), ...ANY, ...anyNew(MAKE) };
for (const [id, d] of Object.entries(CARDS)) d.id = id;
