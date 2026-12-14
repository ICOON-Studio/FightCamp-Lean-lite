// TEST 5 (S627): ONE MMA FIGHT, STRIKER v GRAPPLER. Spec: ops/research/TEST5_ONEFIGHT_S627.md. Four switches, all off by default:
// twoDecks 1: a man brings a standing deck and a ground deck; where the fight is decides which one he draws from. The other one waits untouched.
// warn 1: a man who `tells` commits to his dearest attack at the end of his turn, it is shown, and one hit of loadBreak or more takes it from him.
//   (Slay the Spire 2: the intent is always true and shows its size; docs/deckref/LESSONS.md rows 2 and 9.)
// better N: the better man where the fight is (two points or more) hits N harder there.   gapPct N: each point of GROUND between them is N % in every
//   takedown, hold-down, pass and sweep.   speedStep: what 2 points of Speed add to a defence card (5 = as it was)
import { log, other, def, fits, price, turnNo, getupCost, has, attr, top, under, blocked } from './fight.mjs';
import { CARDS } from './cards.mjs';

const plain = c => !['Answer', 'Junk'].includes(CARDS[c.id].type), AT = ['hand', 'pile', 'disc'];
export const placeOf = s => (s.ground ? 'mat' : 'feet');
export const rate = (f, at) => (f.rate ? f.rate[at] : 5);
// how many points better w is, where the fight is now
export const gapAt = (s, w, at = placeOf(s)) => rate(s.f[w], at) - rate(s.f[other(w)], at);
export const betterBy = (s, w) => (s.R.better && gapAt(s, w) >= 2 ? s.R.better : 0);
// the place changed (a takedown, a man back on his feet, the bell): both men's attack cards go aside, the other deck comes in
export function swapDecks(s, redeal) {
  if (!s.R.twoDecks || s.mat === placeOf(s)) return; const was = s.mat; s.mat = placeOf(s);
  for (const w of ['A', 'B']) { const f = s.f[w], away = {}; for (const k of AT) { away[k] = f[k].filter(plain); f[k] = [...f.side[k], ...f[k].filter(c => !plain(c))]; } away.seen = f.seen; f.seen = f.side.seen; f.side = away; if (f.load) log(s, { t: 'setupoff', w }); f.load = 0; f.wants = null; }
  if (was) { log(s, { t: 'deck', at: s.mat, hand: { A: s.f.A.hand.length, B: s.f.B.hand.length } }); redeal(); }
}
// how many cards he draws as his turn starts: the first time with a deck a full hand, after that 3, and never fewer than 4 to choose from
export const drawN = (s, f, full, n) => { if (f.early) { f.early = false; return 0; } const have = f.hand.filter(plain).length; if (!f.seen) { f.seen = true; return full - have; } return Math.max(n, 4 - have); };

// ---- what he is setting up ------------------------------------------------------------------------------------------------
const worth = (s, w, c) => { let p = {}; try { p = def(c).attack(s, w, c) || {}; } catch (e) { /* not from here */ } return def(c).cost * 10 + (p.lock ? p.lock * 2 : p.dmg || 3); };
export function commit(s, w) {
  const f = s.f[w]; if (!s.R.warn || !f.tells || s.over) return; f.load = 0; f.wants = null;
  const next = Math.min(f.max, f.breath + s.R.back + Math.floor((attr(f, 'cond') - 4) / 2) - f.wind - (under(s, w) ? s.R.under : 0)), now = s.turn, t = f.t; f.t = { cards: 0, landed: 0, head: 0, dear: f.next.dear || 0 };
  // a striker on his back wants one thing
  if (under(s, w) && rate(f, 'mat') < rate(f, 'feet') && getupCost(s, w) <= next) { f.t = t; f.wants = 'getup'; log(s, { t: 'setup', w, id: null, k: 'getup' }); return; }
  const b = f.breath; f.breath = next; s.turn = w;
  const L = f.hand.filter(c => def(c).type === 'Attack' && fits(s, w, c) && blocked(s, w, c) === null && price(s, w, c) <= next).sort((a, c) => worth(s, w, c) - worth(s, w, a));
  f.breath = b; s.turn = now; f.t = t;
  if (L.length) { f.load = L[0].u; f.loadAt = turnNo(s); log(s, { t: 'setup', w, id: L[0].id, u: L[0].u }); }
}
// ridden (Ride): he cannot get up next turn, so a get-up he was setting up is gone
export function rideOff(s) { for (const w of ['A', 'B']) { const f = s.f[w]; if (!f.tells || !f.next.ridden) continue; const c = f.load && f.hand.find(x => x.u === f.load); if (f.wants === 'getup' || (c && def(c).attack(s, w, c).kind === 'escape')) { f.wants = null; f.load = 0; log(s, { t: 'setupoff', w }); } } }
// he keeps his word: what he showed is his FIRST attack; before it only a boost or a step that leaves him the breath for it
export function keepsWord(s, w, pick) {
  const f = s.f[w]; if (!s.R.warn || !f.tells || s.phase !== 'main' || s.turn !== w) return pick;
  if (f.wants === 'getup') { if (under(s, w) && !f.t.ridden && !f.t.tried && f.breath >= getupCost(s, w)) { const c = pick.u && f.hand.find(x => x.u === pick.u), n = c ? price(s, w, c) : 0; if (pick.k === 'card' && def(c).type !== 'Attack' && f.breath - n >= getupCost(s, w)) return pick; f.t.tried = true; return { k: 'getup' }; } return pick; }
  const c = f.load && f.hand.find(x => x.u === f.load); if (!c || blocked(s, w, c) !== null || pick.u === c.u) return pick;
  const q = pick.k === 'card' && f.hand.find(x => x.u === pick.u); if (q && def(q).type === 'Attack') return { k: 'card', u: c.u };
  const n = q ? price(s, w, q) : pick.k === 'in' || pick.k === 'out' ? 1 : 99;
  return f.breath - n >= price(s, w, c) ? pick : { k: 'card', u: c.u };
}

// ---- the two men ------------------------------------------------------------------------------------------------------------
const D = t => t.split(' ');
export const RULES5 = { health: 40, hand: 5, twoHands: 3, dealPlace: 1, autoStep: 1, reshuffle: 2, dealDef: 2, counter2: 45, counterBig: 3, keepHand: 3, handCap: 7, holdDef: 1, junk: 1, load: 0,
  slBack: 2, chainHit: 1, mixShot: 30, holdDmg: 1, grit: 0, tie: 1, twoDecks: 1, stopCard: 2, lockTurn: 5, downShell: 1, upEnds: 1, warn: 1, better: 1, gapPct: 3, speedStep: 8, cutLeaves: 1 };
export const MEN = {
  striker: { name: 'Varga', art: 'kick', rate: { feet: 8, mat: 4 }, attrs: { power: 8, speed: 8, tech: 6, iq: 4, cond: 4 }, perks: ['Chopping Wood', 'Sniper'],
    feet: D('low-kick low-kick calf-kick teep teep jab cross chop-the-tree head-kick head-kick'), mat: D('upkick upkick teep teep elbow elbow jab shoulder-feint grind deep-breath'),
    def: D('sprawl sprawl lean-back slip hip-escape knee-shield') },
  grappler: { name: 'Renn', art: 'wres', rate: { feet: 5, mat: 8 }, attrs: { power: 4, speed: 4, tech: 6, iq: 8, cond: 8 }, perks: ['Chain Wrestler', 'Mat Boss'],
    feet: D('level-jab level-jab jab overhand double-leg double-leg single-leg single-leg level-change cage-pressure'), mat: D('ground-and-pound ground-and-pound pass pass short-elbows posture-up ride back-take choke choke'),
    def: D('slip cover-and-drive high-guard underhook crossface heavy-base') } };
export const rival = k => (k === 'striker' ? 'grappler' : 'striker');
// a man as newFight() takes him; tells = he shows what he is setting up (the man the player faces)
export const mma = (k, name, tells = false) => { const m = MEN[k]; return { name: name || m.name, kind: k, art: m.art, rate: { ...m.rate }, attrs: { ...m.attrs }, perks: [...m.perks], deck: [...m.feet, ...m.def], mat: [...m.mat], tells }; };
