// FIGHT2 (S618): the new card fight. One card at a time, breath is the only limit, the man attacked answers card by card.
// The state is plain data (JSON-safe, its own RNG inside): options(s) lists what the man to decide may do, act(s, o) does it.
// The approved card list is docs/fight2/cards.json; what each card DOES is cards.mjs; this file is the flow of a bout.
import { shuffle, randInt } from './rng.mjs';
import { CARDS } from './cards.mjs';

export const R = { health: 36, max: 10, back: 5, hand: 6, rounds: 3, turns: 3, start: 7, stop: 75, crit: 10, kd: 9, lock: 6,
  fightShot: 40, hang: 50, hard: 30, hardCost: 2, slowStart: 1, fresh: 1, worse: 1, guard: 1, getup: 4, under: 2, ctrl: 1, pow: 3, iq: 4,
  // S618, with the Kickboxer and BJJ in: a Dead Leg makes his takedowns dearer (up to deadShot) and easier to resist (deadStuff), not his steps (deadStep);
  // the judges score a hold (lockScore); pulling free costs 1 more for every 2 Lock (freeUp) and so does standing up out of it (lockUp);
  // hits from underneath are not softened yet (underHit 0: Boxer v Wrestler is being played as it is)
  deadShot: 2, deadStuff: 25, deadStep: 0, lowKick: 1, lockScore: 1, freeUp: 1, lockUp: 1, underHit: 0,
  kickUnder: 1, topTri: 1, dearOnce: 1, tripSide: 1, catch: 1, tripPull: 1,
  // S619: answer cards he kept are set aside when his hand is filled, down to a hand of minNew new cards (4 = only a man holding three
  // answers gets one more; 5 and 6 made the styles with many answers far too strong: BJJ v Wrestler 87 and 96, matrix 100)
  // deadStuff 10 -> 25 the same day: a plain Kickboxer beat the Wrestler 30 % of the time, 41 % now
  minNew: 4,
  // S620: Heavy Hips also blunts a hold put on from underneath by this much (level 4 BJJ v Wrestler 77 -> 65 at 1, 52 at 2; at 2 an
  // Armbar from underneath does nothing, so 1). Measured and dropped: a pass on top shaking 1 Lock off (70 alone, 64 with this)
  hipsLock: 1,
  // S622, the agents' league (docs/fight2/LEAGUE_S622.md): switches for the bench, every default = the rule as it was played.
  // lockTurn: the most Lock one man can be given in one turn (0 = no limit); chainPay: what Chain Wrestler pays for a stopped shot;
  // slBack: the price of the Single Leg that comes back; pullLock / pullCost: the Lock and the breath of a Pull Guard after a stopped
  // Trip; stopCard: a clean stop takes the card and makes his next attack this much dearer instead of ending his turn (0 = ends it)
  // ADOPTED S622 (TEST 3.7; docs/tourney2/bench/round8_package.txt, docs/fight2/LEAGUE2_S622.md): hardCost 3 -> 2 ("Resist hard" was a trap:
  // the agents paid it for 52 % of takedowns and were left on 2.0 breath), pullLock 2 -> 1 and pullCost 0 -> 1 (a stopped Trip was not
  // stopped), tapHold 0 -> 1 (a 1-breath Angle he cannot answer landed the sixth point). The ladder: 6 cells outside 40-65 -> 1.
  lockTurn: 0, chainPay: 2, slBack: 2, pullLock: 1, pullCost: 1, stopCard: 0,
  // resistBack: breath the defender gets back when his resist (not an answer card) stops a takedown, a tie-up, a pass, a sweep or a
  // get-up (S622: in the league the agents resisted hard 52 % of shots and were left on 2.0 breath; the bots resist hard 4-19 %)
  resistBack: 0,
  // tapHold: 1 = only a hold he could answer may bring the Lock to the tap; anything else (Angle, Rubber Guard, a pulled guard)
  // stops one short (S622, both leagues: a 1-breath Angle he cannot answer landed the sixth point on a man holding 8 breath)
  tapHold: 1,
  // S622, the third league (docs/fight2/LEAGUE3_S622.md), switches for the bench: swapFirst 1 = the starter
  // changes every round (so the man who ends a round starts the next: a double turn), 0 = the same man starts every round;
  // critMul = a crit's damage in percent; bbjCap = the most breath Breathe Behind the Jab gives back
  // S623: the laptop's round 9 takes critMul 125 (round9_bell_crit_refund.txt); tried on the page the day the owner said "the preious versio was
  // playing better", so the rule stays at 150 until he has played the new screen alone
  // sureMul (for the bench, 0 = critMul): the damage in percent of a crit the man SET UP (a Feint, a clean Slip, a kick that went high)
  // S623 (owner, on a Wrestler who shot five times in a turn: "all the bot does is shoot , does it have other options or it is due to bad
  // design ?"), for the bench, 0 = off: a strike at the head this turn makes the next takedown this many points harder to resist, once a turn
  // ADOPTED for TEST 3.8 as a trial (the laptop's round 10 checks it): with a Jab and an Overhand in his starting deck the Wrestler wins as
  // before and shoots 53 % of the time, not 81 %
  mixShot: 30,
  // S623 (owner: "why did he get breath back by doing the same thing over and over again"), for the bench, 0 = off: after a stopped shot
  // Chain Wrestler gives no breath; his next punch this turn cannot be answered instead (a failed shot leads to something else)
  chainHit: 1,
  // S623 (owner, on Take it: "its like do nothing and seems weird option for these kind of games"): a strike he walks through makes his next
  // attack hit 1 harder for each, up to this many (0 = off). A trial in TEST 3.9: 40 bouts a cell here, the laptop measures it
  grit: 3,
  // S623 (owner, on 17 damage in one turn from mount at 0 breath: "wtf!"): standing, 9 to the head in a turn knocks a man down and ends the
  // beating; underneath, this much to the head makes him shell up and the rest of the turn does half (0 = off). 40 bouts a cell here: his ground
  // turns of 12+ damage 24 -> 8 %, the worst 27 -> 18
  shell: 6,
  // S624 (owner, a Wrestler on top in side control, 36 of 36 health, tapped in round 1: "how the fuck i lose this fight ???"), TAPRULE, for
  // the bench, 0 = off. holdUnder: a hold from underneath side control, mount or the back: 0 = as if he were in his guard; 1 = not from there,
  // he must win his guard back first; 2 = it can be thrown (GrappleMap has it: he shrimps or throws his legs up), it puts him back in his
  // guard and the Lock goes up 1 less. loosen: every this much damage done to the man who is holding takes 1 off his Lock. tough: a man with
  // more than two thirds of his health needs this much more Lock before he taps (a fresh man survives, a beaten one does not)
  holdUnder: 0, loosen: 0, tough: 0,
  swapFirst: 1, critMul: 150, sureMul: 0, bbjCap: 5 };
export const other = w => (w === 'A' ? 'B' : 'A');
export const PLACES = ['guard', 'side', 'mount', 'back'];
export const log = (s, e) => { e.round = s.round; s.log.push(e); return e; };
export const def = c => CARDS[c.id];
export const attr = (f, k) => f.attrs[k] ?? 4;
const step2 = v => Math.floor((v - 4) / 2);

export function newFight({ A, B, seed = 1, rules = {} }) {
  const s = { rng: seed >>> 0, R: { ...R, ...rules }, round: 0, n: 0, turn: 'A', first: 'A', phase: 'main', range: 'mid', clinch: null, ground: null,
    fence: null, pend: null, log: [], over: null, score: [], uid: 1, f: {} };
  for (const [w, d] of [['A', A], ['B', B]]) {
    const f = s.f[w] = { name: d.name || w, art: d.art, attrs: { ...(d.attrs || {}) }, perks: [...(d.perks || [])], hp: s.R.health, breath: s.R.start,
      max: s.R.max + ((d.perks || []).includes('Deep Tank') ? 3 : 0), dead: 0, wind: 0, lock: 0, rhythm: 0, cut: 0, powers: {}, used: {}, t: {}, next: {},
      hand: [], pile: [], disc: [], gone: [], dmg: 0, shotLast: false, chin: false, downs: 0, ctrl: 0 };
    for (const c of d.deck) { const id = typeof c === 'string' ? c : c.id; if (!CARDS[id]) throw new Error('no card ' + id); f.pile.push({ u: s.uid++, id, up: !!c.up }); }
  }
  s.first = randInt(s, 2) ? 'A' : 'B';
  bell(s);
  return s;
}
export const clone = s => { const l = s.log; s.log = []; const c = JSON.parse(JSON.stringify(s)); s.log = l; return c; };
export const has = (f, p) => f.perks.includes(p);
export const top = (s, w) => !!s.ground && s.ground.top === w;
export const under = (s, w) => !!s.ground && s.ground.top !== w;
export const place = s => (s.ground ? PLACES.indexOf(s.ground.place) : 0);
export const handMax = (s, f) => s.R.hand + Math.max(0, Math.floor((attr(f, 'iq') - 4) / s.R.iq));

// ---- piles -------------------------------------------------------------------------------------------------------------
export function draw(s, w, n, refill = false) {
  const f = s.f[w], got = [];
  while (got.length < n && f.hand.length < 10) {
    if (!f.pile.length) { if (!refill || !f.disc.length) break; f.pile = shuffle(s, f.disc); f.disc = []; for (const c of f.pile) delete c.off; }
    const c = f.pile.pop(); f.hand.push(c); got.push(c.id);
  }
  if (got.length) log(s, { t: 'draw', w, n: got.length, ids: got });
  return got;
}
export function gain(s, w, n, why) { const f = s.f[w], b = f.breath; f.breath = Math.max(0, Math.min(f.max, b + n)); if (f.breath !== b) log(s, { t: 'breath', w, n: f.breath - b, why }); return f.breath - b; }
export function mark(s, w, k, n) { const f = s.f[w], b = f[k]; f[k] = Math.min(3, b + n); if (f[k] !== b) log(s, { t: 'mark', w, k, n: f[k] - b, at: f[k] }); return f[k] - b; }
// the Lock at which this man taps
export const tapAt = (s, f) => s.R.lock + (s.R.tough && f.hp > s.R.health * 2 / 3 ? s.R.tough : 0);
export function addLock(s, on, n, why) {
  const f = s.f[on], by = s.f[other(on)];
  let less = 0; if (n > 0 && why === 'hold' && s.R.hipsLock && top(s, on) && f.powers.hips) { less = Math.min(n, s.R.hipsLock); n -= less; }   // Heavy Hips: a heavy man on top is harder to hold
  if (n > 0 && attr(by, 'tech') >= 10 && !by.t.double) { by.t.double = 1; n *= 2; }
  if (n > 0 && s.R.lockTurn) { const k = s.round * 100 + s.n; if (f.lockAt !== k) { f.lockAt = k; f.lockGot = 0; } n = Math.max(0, Math.min(n, s.R.lockTurn - f.lockGot)); f.lockGot += n; }
  const b = f.lock, tap = tapAt(s, f); f.lock = Math.max(0, Math.min(s.R.tapHold && why !== 'hold' ? Math.max(b, tap - 1) : Math.max(b, tap), b + n));
  if (f.lock !== b || less) log(s, { t: 'lock', w: on, n: f.lock - b, at: f.lock, why, ...(less ? { less } : {}) });   // the log says what Heavy Hips took off
  if (f.lock > b && s.R.lockScore) by.ctrl += (f.lock - b) * s.R.lockScore;   // the judges see a hold being put on
  if (f.lock >= tap && (n > 0 || !s.R.tough)) finish(s, other(on), 'tap');
}
// S624 (the laptop, round 10): the head he took STANDING does not make him shell up as he lands: the count starts again on the ground
export function down(s, w, pl, why) { if (!s.ground && s.R.shell && s.f[s.turn].t.head) s.f[s.turn].t.head = 0; s.ground = { top: w, place: pl }; s.clinch = null; s.fence = null; s.range = 'close'; log(s, { t: 'ground', w, place: pl, why }); }
export function stand(s, range, why, w) { s.ground = null; s.clinch = null; s.range = range; s.f.A.lock = 0; s.f.B.lock = 0; log(s, { t: 'stand', range, why, w }); }
export function tie(s, w) { s.f.A.thai = s.f.B.thai = false; s.clinch = w; s.range = 'close'; log(s, { t: 'clinch', w }); }
export function up(s, w) { const i = Math.min(2, place(s) + 1); if (s.ground.place !== 'back' && i !== place(s)) { s.ground.place = PLACES[i]; log(s, { t: 'ground', w, place: PLACES[i], why: 'up' }); } }
export function finish(s, w, how) { if (!s.over) { s.over = { w, how, round: s.round }; s.phase = 'over'; s.pend = null; log(s, { t: 'over', w, how }); } }

// ---- rounds and turns --------------------------------------------------------------------------------------------------
function bell(s) {
  if (s.round > 0) {
    const a = s.f.A.dmg + s.f.A.ctrl + 6 * s.f.A.downs, b = s.f.B.dmg + s.f.B.ctrl + 6 * s.f.B.downs, gap = Math.abs(a - b) >= 16 ? 8 : 9;
    s.score.push(a === b ? [10, 10] : a > b ? [10, gap] : [gap, 10]);
    log(s, { t: 'bell', score: s.score[s.score.length - 1], dmg: [s.f.A.dmg, s.f.B.dmg] });
    if (s.round >= s.R.rounds) {
      const [ta, tb] = s.score.reduce((x, y) => [x[0] + y[0], x[1] + y[1]], [0, 0]);
      if (ta === tb) { s.over = { w: null, how: 'draw', round: s.round, total: [ta, tb] }; s.phase = 'over'; log(s, { t: 'over', w: null, how: 'draw', total: [ta, tb] }); return; }
      finish(s, ta > tb ? 'A' : 'B', 'points'); s.over.total = [ta, tb]; return;
    }
  }
  s.round++; s.n = 0; s.ground = null; s.clinch = null; s.fence = null; s.range = 'mid';
  if (s.round > 1 && s.R.swapFirst) s.first = other(s.first);
  for (const w of ['A', 'B']) {
    const f = s.f[w], o = s.f[other(w)];
    if (!has(o, 'Chopping Wood')) f.dead = 0;
    f.wind = 0; f.lock = 0; f.rhythm = 0; f.dmg = 0; f.ctrl = 0; f.downs = 0; f.chin = false; f.shotLast = false; f.next = {}; f.t = {};
    f.breath = Math.min(f.max, Math.max(f.breath, s.R.start) + (attr(f, 'cond') >= 10 ? 2 : 0));
    f.pile = shuffle(s, [...f.pile, ...f.hand, ...f.disc]); f.hand = []; f.disc = []; for (const c of f.pile) delete c.off;
  }
  log(s, { t: 'round', n: s.round, first: s.first });
  draw(s, other(s.first), handMax(s, s.f[other(s.first)]));
  startTurn(s, s.first);
}
function startTurn(s, w) {
  const f = s.f[w], o = s.f[other(w)], nx = f.next; s.turn = w; s.phase = 'main'; s.pend = null; f.next = {}; s.n++;
  f.t = { cards: 0, landed: 0, head: 0, last: null, kicked: false, shot: false, free: nx.freePunch || 0, slipCrit: !!nx.slipCrit, cradle: nx.cradle || 0, dear: nx.dear || 0, grit: nx.grit || 0 };
  f.matReturn = false; f.reading = false;
  log(s, { t: 'turn', w, n: s.n });
  if (f.cut) { hurt(s, w, f.cut, 'head', 'cut'); if (s.over) return; }
  const keep = has(f, 'In the Pocket') ? 2 : 0; if (f.rhythm > keep) f.rhythm = keep;
  if (o.lock > 0 && !has(f, 'Spider')) addLock(s, other(w), -1, 'slack');
  if (s.n > 1 || !s.R.slowStart) gain(s, w, Math.max(0, s.R.back + step2(attr(f, 'cond')) - f.wind - (nx.lessBreath || 0) - (under(s, w) ? s.R.under : 0) + (under(s, w) && has(f, 'Comfortable Down There') ? 2 : 0) + (top(s, w) && f.powers.hips ? 1 : 0)), 'turn');
  const want = handMax(s, f) + (top(s, w) && has(f, 'Mat Boss') ? 1 : 0) + (nx.cards || 0);
  // answer cards he kept must not eat his turn: with them set aside he holds at least minNew cards (owner S619, three answers in a hand of six:
  // "i can't play anything here")
  draw(s, w, Math.max(want - f.hand.length, Math.min(s.R.minNew || 0, want) - f.hand.filter(c => def(c).type !== 'Answer').length), true);
}
export function endTurn(s, why) {
  const w = s.turn, f = s.f[w]; if (s.over) return;
  for (const c of f.hand) delete c.off;
  // a fresh hand every turn: what he did not play is used up, his answers stay for the other man's turn (no hand of dead cards)
  if (s.R.fresh) { const keep = f.hand.filter(c => def(c).type === 'Answer'), gone = f.hand.filter(c => def(c).type !== 'Answer'); f.hand = keep; f.disc.push(...gone); }
  if (f.t.cards >= 6 && has(f, 'Crowd Favourite')) f.next.cards = 2;
  if (f.t.empty) f.breath = 0;
  if (s.fence && s.fence.by === w && s.fence.turns-- <= 0) s.fence = null;
  if (top(s, w)) f.ctrl += s.R.ctrl; else if (s.clinch === w) f.ctrl += 1;
  f.shotLast = f.t.shot; f.pour = false;
  log(s, { t: 'end', w, why, cards: f.t.cards, breath: f.breath });
  if (s.n >= s.R.turns * 2) bell(s); else startTurn(s, other(w));
}
export function hurt(s, w, n, zone, why) { const f = s.f[w]; f.hp = Math.max(0, f.hp - n); log(s, { t: 'hurt', w, n, zone, hp: f.hp, why }); if (s.R.loosen && f.hp > 0 && n > 0) loosen(s, w, n); if (f.hp <= 0) finish(s, other(w), zone === 'legs' ? 'legs' : zone === 'body' ? 'body' : 'ko'); }

// the man who is holding is hit: his grip goes
function loosen(s, w, n) { const f = s.f[w], o = other(w); if (!s.f[o].lock) { f.beat = 0; return; } f.beat = (f.beat || 0) + n; const k = Math.floor(f.beat / s.R.loosen); if (k) { f.beat -= k * s.R.loosen; addLock(s, o, -k, 'loose'); } }

// ---- what a card costs now ---------------------------------------------------------------------------------------------
export function where(s, w) { return s.ground ? (top(s, w) ? 'top' : 'under') : 'feet'; }
export function cost(s, w, c) {
  const f = s.f[w], d = def(c), g = !!s.ground, k = kindOf(s, w, c); let n = c.up && d.upCost !== undefined ? d.upCost : d.cost;
  if (c.off !== undefined) n = Math.min(n, c.off < 0 ? Math.max(0, n + c.off) : c.off);
  if (d.price) n = d.price(s, w, n, c);
  if (d.type !== 'Attack') return w === s.turn && f.t.cards === 0 && attr(f, 'speed') >= 10 ? Math.max(0, n - 1) : Math.max(0, n);
  if (k === 'shot') n -= (f.t.shotOff || 0) + (s.fence && s.fence.by === w ? 1 : 0) - Math.min(f.dead, s.R.deadShot);
  if (k === 'kick' && f.t.kickFree) n = 0;
  if ((k === 'knee' || k === 'elbow') && s.clinch === w && f.thai) n -= 1;
  if (k === 'punch' && f.t.free) n = 0;
  if (k === 'punch' && has(f, 'Every Third Punch') && f.t.landed % 3 === 2) n -= 1;
  if (k === 'hold' && g && s.ground.place === 'back' && top(s, w)) n -= 1;
  n += f.t.dear || 0;
  if (has(f, 'Two Worlds') && d.art !== f.art && d.art !== 'any' && !f.t.second) n -= 1;
  if (f.t.cards === 0 && attr(f, 'speed') >= 10) n -= 1;
  return Math.max(0, n);
}
export function kindOf(s, w, c) { const k = def(c).kind; return typeof k === 'function' ? k(s, w, c) : k; }
// why a card cannot be played now (null = it can)
export function blocked(s, w, c) {
  const f = s.f[w], d = def(c);
  if (d.type === 'Answer') return 'An answer. Keep it for his turn.';
  if (f.t.cradle) return 'He holds you in the cradle. Break it first.';
  if (d.type === 'Attack' && f.t.calm) return 'You are catching your breath: play another card first.';
  const why = d.can ? d.can(s, w, c) : null; if (why) return why;
  const n = cost(s, w, c); if (n > f.breath) return `Needs ${n} breath, you have ${f.breath}.`;
  return null;
}
export const stepCost = (s, w) => 1 + Math.min(s.f[w].dead, s.R.deadStep);
export const getupCost = (s, w) => Math.max(1, -(s.f[w].t.room || 0) + s.R.getup + s.f[w].dead + Math.min(s.R.worse, place(s)) + (s.f[other(w)].powers.hips ? 1 : 0) + (s.fence ? 1 : 0) + s.R.lockUp * Math.ceil(s.f[w].lock / 2));
export const letupCost = (s, w) => s.R.lockUp * Math.ceil(s.f[w].lock / 2);   // a hold on the man on top: he pays to stand out of it
export const actor = s => (s.phase === 'answer' ? other(s.turn) : s.turn);

export function options(s) {
  if (s.phase === 'over') return [];
  const w = actor(s), f = s.f[w], out = [];
  if (s.phase === 'pick') { for (const u of s.pend.from) out.push({ k: 'pick', u }); if (s.pend.done) out.push({ k: 'done' }); return out; }
  if (s.phase === 'answer') {
    const p = s.pend;
    if (p.kind === 'feint') { if (f.breath >= p.pay) out.push({ k: 'pay' }); out.push({ k: 'take' }); return out; }
    if (!p.sure) {
      for (const c of f.hand) if (answerWhy(s, w, c) === null) out.push({ k: 'answer', u: c.u });
      if (coverCost(s) <= f.breath) out.push({ k: 'cover' });
      if (wrestled(p) && s.R.hardCost <= f.breath) out.push({ k: 'hard' });   // everything into it: dearer, and far more likely
    }
    out.push({ k: 'take' }); return out;
  }
  for (const c of f.hand) if (blocked(s, w, c) === null) out.push({ k: 'card', u: c.u });
  if (f.t.cradle) { if (f.breath >= f.t.cradle) out.push({ k: 'uncradle' }); }
  else if (!s.ground) {
    if (s.clinch && f.breath >= 2 + f.dead) out.push({ k: 'break' });
    if (!s.clinch && f.breath >= stepCost(s, w)) {
      if (s.range !== 'close' && f.t.step !== 'out') out.push({ k: 'in' });
      if (s.range !== 'long' && f.t.step !== 'in' && !(s.fence && s.fence.by !== w)) out.push({ k: 'out' });
    }
  } else if (top(s, w)) { if (f.breath >= letupCost(s, w)) out.push({ k: 'letup' }); }
  else if (f.breath >= getupCost(s, w)) out.push({ k: 'getup' });
  out.push({ k: 'end' });
  return out;
}

// ---- answering ---------------------------------------------------------------------------------------------------------
export const stopPct = (s, w) => Math.min(95, s.R.stop + 5 * step2(attr(s.f[w], 'speed')));
export function answerWhy(s, w, c) {
  const d = def(c), p = s.pend; if (d.type !== 'Answer') return 'Not an answer.';
  // he decides on what he SEES: a kick that looks like a leg kick may be answered as one, or as a head kick if he smells the trick
  const seen = p.kind === 'kick' && p.hint === 'legs' ? ['legs', 'head'] : [null];
  if (!seen.some(z => d.stops(s, w, z ? { ...p, zone: z } : p, c))) return 'Does not stop this.';
  if (cost(s, w, c) > s.f[w].breath) return `Needs ${cost(s, w, c)} breath.`;
  return null;
}
const STRIKE = ['punch', 'kick', 'knee', 'elbow'];
export const isStrike = p => STRIKE.includes(p.kind);
export const wrestled = p => !isStrike(p) && p.kind !== 'hold' && p.kind !== 'feint';
export const holdPct = (s, hard, p = s.pend) => Math.min(95, (p.kind === 'shot' ? s.R.fightShot + (s.f[p.by].dead ? s.R.deadStuff : 0) - (p.mixed ? s.R.mixShot : 0) : s.R.hang) + (hard ? s.R.hard : 0));
export const coverCost = (s, p = s.pend) => (p.kind === 'hold' ? 2 + (p.dearDef || 0) + s.R.freeUp * Math.floor(s.f[other(p.by)].lock / 2) : 1);
// the three buttons when he tries to take you down, tie you up, get past your legs, roll you or stand up: what you DO, dearer, and not at all,
// and the one thing both chances are about (owner S617 on a button called Everything: "wtf is this akward labelling")
export const WRESTLE = { shot: ['Resist', 'Resist hard', 'Go down', 'to stay on your feet'], clinch: ['Push him off', 'Push him hard', 'Let him hold you', 'to stay free'], grip: ['Fight his grip', 'Fight it hard', 'Let him lock his hands', 'to break his grip'], escape: ['Hold him down', 'Hold him hard', 'Let him up', 'to keep him down'],
  pass: ['Block him', 'Block him hard', 'Let him past', 'to keep him there'], sweep: ['Keep your balance', 'Fight the roll', 'Let him roll you', 'to stay on top'] };
export function coverSays(s) {
  const k = s.pend.kind, r = s.R;
  if (isStrike(s.pend)) return ['Cover up', `${r.guard} less damage`];
  if (k === 'hold') return ['Pull free', 'the Lock does not go up'];
  const w = WRESTLE[s.pend.hint === 'grip' ? 'grip' : k] || WRESTLE.pass; return [w[0], `${holdPct(s)}% ${w[3]}`, w[1], `${holdPct(s, true)}% ${w[3]}`, w[2]];
}
// underneath, and his head took enough this turn: he is curled up, the rest of the turn does half
export const shelled = (s, w) => !!s.R.shell && s.turn !== w && under(s, w) && s.f[other(w)].t.head >= s.R.shell;
export const critPct = (s, p) => (p.crit ? 100 : s.R.crit + 5 * step2(attr(s.f[p.by], 'tech')));

// ---- acting ------------------------------------------------------------------------------------------------------------
export function act(s, o) {
  const w = actor(s), f = s.f[w];
  if (s.phase === 'over') return s;
  if (!options(s).some(x => x.k === o.k && x.u === o.u)) return s;
  if (s.phase === 'pick') return pick(s, w, o);
  if (s.phase === 'answer') return answer(s, w, o);
  if (o.k === 'end') { endTurn(s, 'stop'); return s; }
  if (o.k === 'card') { play(s, w, f.hand.find(c => c.u === o.u)); return s; }
  if (o.k === 'in' || o.k === 'out') {
    const R3 = ['close', 'mid', 'long'], i = R3.indexOf(s.range) + (o.k === 'in' ? -1 : 1);
    gain(s, w, -stepCost(s, w), 'step'); s.range = R3[i]; f.t.step = o.k; log(s, { t: 'step', w, d: o.k, range: s.range });
  } else if (o.k === 'break') { gain(s, w, -2 - f.dead, 'break'); s.clinch = null; s.range = 'mid'; log(s, { t: 'free', w }); }
  else if (o.k === 'uncradle') { gain(s, w, -f.t.cradle, 'cradle'); f.t.cradle = 0; log(s, { t: 'uncradle', w }); }
  else if (o.k === 'letup') { const n = letupCost(s, w); if (n) { gain(s, w, -n, 'letup'); log(s, { t: 'tear', w, cost: n }); } stand(s, 'mid', n ? 'tear' : 'letup', w); }
  else if (o.k === 'getup') { const n = getupCost(s, w); gain(s, w, -n, 'getup'); log(s, { t: 'try', w, cost: n }); const sure = !!f.t.buck; f.t.buck = false; f.t.room = 0; offer(s, w, { kind: 'escape', card: null, paid: n, sure }); }
  return s;
}
export function play(s, w, c) {
  const f = s.f[w], d = def(c), n = cost(s, w, c), k = kindOf(s, w, c);
  f.hand.splice(f.hand.indexOf(c), 1); f.breath -= n;
  log(s, { t: 'play', w, id: c.id, u: c.u, cost: n, breath: f.breath, where: where(s, w), kind: k });
  f.t.cards++; f.t.calm = false; f.t.step = null; if (d.art !== f.art && d.art !== 'any') f.t.second = true;
  if (d.type === 'Attack') { if (k === 'punch' && f.t.free) f.t.free--; if (k === 'kick') f.t.kickFree = false; if (s.R.dearOnce) f.t.dear = 0; }
  if (d.once) f.gone.push(c); else if (d.type === 'Power') f.gone.push(c); else f.disc.push(c);
  delete c.off;
  if (d.type === 'Attack') offer(s, w, d.attack(s, w, c), c, n); else d.use(s, w, c);
}
const HINT = { punch: 'head', kick: 'legs', knee: 'body', elbow: 'head', shot: 'shot', clinch: 'clinch', hold: 'hold', pass: 'pass', sweep: 'sweep', escape: 'escape', feint: 'feint' };
// an attack waits for the other man's answer
export function offer(s, w, p, c = null, paid = 0) {
  const f = s.f[w], o = other(w);
  p.by = w; p.card = c ? c.id : null; p.u = c ? c.u : 0; p.up = c ? c.up : false; p.paid = p.paid ?? paid;
  if (!p.hint) p.hint = p.zone || (p.kind === 'clinch' && s.clinch === w ? 'grip' : HINT[p.kind]);
  if (p.dmg !== undefined) {
    if (f.t.grit) { p.dmg += f.t.grit; f.t.grit = 0; }
    if (f.t.level && p.kind === 'punch') { p.dmg += 2; f.t.level = false; f.t.shotOff = Math.max(0, (f.t.shotOff || 0) - 1); }
    if (c && def(c).cost >= 3) p.dmg += Math.max(0, Math.floor((attr(f, 'power') - 4) / s.R.pow));
    if (top(s, w)) p.dmg += Math.min(2, place(s)) + (f.powers.hips ? 1 : 0);
    if (under(s, o) && s.f[o].powers.rubber) p.dmg = Math.max(0, p.dmg - 1);
    if (under(s, w) && !p.below && p.dmg > 1) p.dmg = Math.max(1, p.dmg - s.R.underHit);   // no room to swing from your back
  }
  if ((p.kind === 'punch' || (s.ground && isStrike(p))) && f.t.feint) { p.sure = true; f.t.feint = false; }
  if (p.kind === 'kick' && has(f, 'Sniper') && s.range === 'long' && !f.t.sniped) { p.sure = true; f.t.sniped = true; }
  if (s.R.mixShot && isStrike(p) && p.zone === 'head' && !s.ground && f.t.hands === undefined) f.t.hands = true;
  if (p.kind === 'shot' && f.t.hands) { p.mixed = true; f.t.hands = false; }
  if (p.kind === 'shot') { f.t.shot = true; if (c) { if (f.t.level) f.t.level = false; f.t.shotOff = 0; } if (s.clinch === w && f.bodyLock) { p.sure = true; f.bodyLock = false; } }
  if (p.kind === 'hold' && f.t.angle) { p.dearDef = (p.dearDef || 0) + f.t.angle; f.t.angle = 0; }
  if (p.hint !== 'feint' && p.sure) log(s, { t: 'sure', w, kind: p.kind });
  s.pend = p; s.phase = 'answer';
  if (p.sure) { s.phase = 'main'; s.pend = null; land(s, p); }
}
function answer(s, w, o) {
  const p = s.pend, f = s.f[w], a = other(w); s.phase = 'main'; s.pend = null;
  if (p.kind === 'feint') {
    if (o.k === 'pay') { gain(s, w, -p.pay, 'feint'); log(s, { t: 'feint', w, paid: true, buck: !!p.buck }); } else { s.f[a].t[p.buck ? 'buck' : 'feint'] = true; log(s, { t: 'feint', w, paid: false, buck: !!p.buck }); }
    return s;
  }
  if (o.k === 'cover' || o.k === 'hard') {
    const hard = o.k === 'hard', n = hard ? s.R.hardCost : coverCost(s, p); f.breath -= n; log(s, { t: 'cover', w, kind: p.kind, cost: n, hard });
    if (isStrike(p)) { p.less = s.R.guard; land(s, p); }
    else if (p.kind === 'hold' || randInt(s, 100) < holdPct(s, hard, p)) { stopped(s, p, null, false); if (s.R.resistBack && p.kind !== 'hold' && !s.over) gain(s, w, s.R.resistBack, 'resist'); }
    else land(s, p);
    return s;
  }
  if (o.k === 'answer') {
    const c = f.hand.find(x => x.u === o.u), d = def(c), n = cost(s, w, c);
    f.hand.splice(f.hand.indexOf(c), 1); f.disc.push(c); f.breath -= n;
    log(s, { t: 'answer', w, id: c.id, u: c.u, cost: n, at: where(s, w) });
    if (!d.stops(s, w, p, c)) { if (p.trick) p.crit = true; log(s, { t: 'fooled', w, id: c.id, trick: !!p.trick }); land(s, p); return s; }
    if (d.soft && d.soft(s, w, p, c) !== false) { p.soft = true; if (!s.over) land(s, p); return s; }   // a soft answer may say 'not this time' (false): then it is a stop
    const pct = d.sure ? 100 : stopPct(s, w), ok = randInt(s, 100) < pct;
    if (!ok) { log(s, { t: 'late', w, id: c.id, at: where(s, w) }); land(s, p); return s; }
    stopped(s, p, c, !p.chain); return s;
  }
  if (s.R.grit && isStrike(p)) f.next.grit = Math.min(s.R.grit, (f.next.grit || 0) + 1);
  log(s, { t: 'take', w }); land(s, p); return s;
}
// he stopped it. A clean stop ends the attacker's turn and gives the answer card its extra.
function stopped(s, p, c, clean) {
  const a = p.by, w = other(a), f = s.f[a];
  log(s, { t: 'stop', w, by: c ? c.id : null, card: p.card, kind: p.kind, clean, at: where(s, a) });
  if (p.kind === 'punch') f.rhythm = 0;
  if (f.powers.trick && f.t.trick !== s.n) { f.t.trick = s.n; draw(s, a, f.powers.trick); gain(s, a, 1, 'trick'); }
  if (p.kind === 'shot' && has(f, 'Chain Wrestler') && !f.t.chainW) { f.t.chainW = true; if (s.R.chainHit) f.t.feint = true; else gain(s, a, s.R.chainPay, 'chain'); clean = false; }
  if (p.kind === 'escape' && s.f[w].powers.hips) gain(s, w, 1, 'hips');
  const cd = p.card ? CARDS[p.card] : null; if (cd && cd.onStop) cd.onStop(s, a, p);
  if (c && def(c).clean && (clean || def(c).always)) def(c).clean(s, w, p, c);
  if (clean && !s.over) { if (s.R.stopCard) f.t.dear = (f.t.dear || 0) + s.R.stopCard; else endTurn(s, 'stopped'); }
}
function land(s, p) {
  const a = p.by, w = other(a), f = s.f[a], v = s.f[w], d = p.card ? CARDS[p.card] : null;
  if (p.dmg !== undefined) {
    let n = p.dmg; const crit = randInt(s, 100) < critPct(s, p); if (crit) n = Math.ceil(n * ((p.crit && s.R.sureMul) || s.R.critMul) / 100);
    n = Math.max(0, n - (p.less || 0)); if (n > 0 && shelled(s, w)) n = Math.ceil(n / 2);
    // an answer card that takes all of it off means nothing landed; a cover-up only softens the hit: the card still does what it does
    log(s, { t: 'hit', w: a, card: p.card, dmg: n, zone: p.zone, crit: crit && n > 0, less: p.less || 0, kind: p.kind, at: where(s, a) });
    if (n <= 0 && p.soft) { f.t.last = p.card; f.rhythm = 0; return; }
    if (n > 0) { f.dmg += n; hurt(s, w, n, p.zone, 'hit'); if (s.over) return; }
    f.t.landed++;
    if (p.kind === 'punch' && (s.clinch === null || f.t.dirty || p.card === 'dirty-boxing')) f.rhythm++;
    if (p.kind === 'kick') f.t.kicked = true;
    if (f.pour && p.kind === 'punch') gain(s, a, 1, 'pour');
    if (p.zone === 'body' && has(f, 'Body Snatcher')) { gain(s, w, -1, 'snatch'); gain(s, a, 1, 'snatch'); }
    if (under(s, w) && v.powers.rubber) addLock(s, a, 1, 'rubber');
    if (crit && !s.ground && attr(f, 'power') >= 10 && s.range !== 'long') { s.range = s.range === 'close' ? 'mid' : 'long'; log(s, { t: 'step', w, d: 'knocked', range: s.range }); }
    if (p.zone === 'head') { const was = shelled(s, w); f.t.head += n; if (!was && shelled(s, w)) log(s, { t: 'shell', w }); if (!s.ground && f.t.head >= s.R.kd && !f.t.kd) knock(s, a); }
  }
  f.t.last = p.card;
  if (p.kind === 'escape' && !p.card) { getUp(s, a); return; }
  if (d && d.land && !s.over) d.land(s, a, p);
}
export function getUp(s, a) {
  if (s.f[other(a)].matReturn) { s.f[other(a)].matReturn = false; log(s, { t: 'matreturn', w: other(a) }); down(s, other(a), 'guard', 'matreturn'); return; }
  stand(s, 'mid', 'getup', a);
}
function knock(s, a) {
  const w = other(a), v = s.f[w]; s.f[a].t.kd = true;
  if (has(v, 'Iron Chin') && !v.chin) { v.chin = true; log(s, { t: 'stumble', w }); return; }
  s.f[a].downs++; log(s, { t: 'down', w }); gain(s, w, -2, 'down'); down(s, a, 'guard', 'knockdown');
}
// ---- a card that lets you choose other cards ---------------------------------------------------------------------------
export function ask(s, w, kind, from, done = false) { if (!from.length) return; s.phase = 'pick'; s.pend = { kind, from, done, n: 0 }; }
function pick(s, w, o) {
  const p = s.pend, f = s.f[w];
  if (p.kind === 'throw') {
    if (o.k === 'done') { s.phase = 'main'; s.pend = null; draw(s, w, p.n + (p.up ? 1 : 0)); return s; }
    const c = f.hand.find(x => x.u === o.u); f.hand.splice(f.hand.indexOf(c), 1); f.disc.push(c); p.n++; log(s, { t: 'throw', w, id: c.id });
    p.from = f.hand.map(x => x.u); if (!p.from.length) return pick(s, w, { k: 'done' });
    return s;
  }
  const src = [f.pile, f.disc].find(a => a.some(x => x.u === o.u)), c = src.find(x => x.u === o.u); src.splice(src.indexOf(c), 1);
  if (p.off) c.off = -p.off; else if (p.up) c.off = -1; f.hand.push(c); log(s, { t: 'fetch', w, id: c.id, from: src === f.pile ? 'pile' : 'disc' });
  s.phase = 'main'; s.pend = null; return s;
}
