// CORE v3 - THE FIGHT YOU CAN READ FROM THE TABLE (S585; plan ops/research/CORE_SCOPE_S584.md, owner: "Yes, do the cut list").
// core2 (core2_rules.mjs) stays untouched and playable; this is the greybox beside it.
// KEPT (the owner's own): two cards in a beat and their ORDER, left / right hands, distance on the ring line, both plan in
// secret and see the kind of ONE of his beats.
// CUT: every damage bonus printed on no card (bare punch +1, open body +2, head after body +2, broken guard x1.5, heavy
// hands +1, the missed heavy punch), the idle bonuses, the cooldown pile, the 12-card deck and its draw.
// NEW: seven BASICS for everyone + the cards of your style; MOMENTUM (light punches and blocks earn it, loud cards spend
// it); HURT SHOWS (two marks); the KNOCKDOWN.
// WHAT BEATS WHAT (the whole table - every bonus in this file is one of these rows):
//   1 a guard stops the punches of its side; the hand that punches guards nothing against a cross, hook or heavy punch
//   2 the faster punch lands first; a landed faster punch stops his heavy one
//   3 a Slip beats straight punches and a Roll beats hooks (he misses; your punch behind it is a COUNTER: +4 and a
//     knockdown); set for the wrong kind, his punch lands +2
//   4 a Feint uses up his Slip or Roll
//   5 a punch thrown at a man stepping in lands +2
export const ROUNDS = 3, START_D = 3, RING = 7;
export let EXCH = 6, SLOTS = 4;   /* exchanges a round, beats an exchange: TUNE.exch / TUNE.slots change them for a try-out (read at newGame; importers see the live value) */
export const RANGE_N = ['', 'Close', 'Mid', 'Long', 'Out of reach'];
// t: S strike, F feint, M step, D guard, R read. spd 1 fast, 2 medium, 3 heavy. cost = stamina, mo = momentum it spends.
// light: 1 = it EARNS a momentum when it lands or is blocked.
export const CARDS = {
  // the seven basics: Jab, Cross, Hook, Body Jab, Guard (high or low), Slip, Step (in or back)
  jab:     { n: 'Jab', t: 'S', cost: 1, spd: 1, reach: [1, 2], dmg: 3, line: 'straight', zone: 'head', chip: 1, hand: 'L', light: 1 },
  cross:   { n: 'Cross', t: 'S', cost: 1, spd: 2, reach: [1, 2], dmg: 5, line: 'straight', zone: 'head', chip: 2, hand: 'R' },
  hook:    { n: 'Left Hook', t: 'S', cost: 2, mo: 1, spd: 2, reach: [1], dmg: 7, line: 'hook', zone: 'head', chip: 3, hand: 'L' },
  bjab:    { n: 'Body Jab', t: 'S', cost: 1, spd: 1, reach: [1, 2], dmg: 2, line: 'straight', zone: 'body', chip: 1, hand: 'L', light: 1 },
  high:    { n: 'High Guard', t: 'D', cost: 1, zone: 'head' },
  low:     { n: 'Low Guard', t: 'D', cost: 1, zone: 'body' },
  slip:    { n: 'Slip', t: 'R', cost: 1, beats: 'straight' },
  stepin:  { n: 'Step In', t: 'M', cost: 1, d: -1 },
  stepout: { n: 'Step Back', t: 'M', cost: 1, d: 1 },
  // the out-fighter
  stiff:   { n: 'Stiff Jab', t: 'S', cost: 1, spd: 1, reach: [1, 2], dmg: 3, line: 'straight', zone: 'head', chip: 1, hand: 'L', light: 1, stop: 1 },   /* on a man stepping in: he is back out, landed or blocked (S584 jabStop 2: every style in the band on both bots, 8 seeds) */
  circle:  { n: 'Circle Out', t: 'M', cost: 1, d: 0 },   /* on the ropes it TURNS him (S584 pivot) */
  feint:   { n: 'Feint', t: 'F', cost: 0, spd: 1, reach: [1, 2, 3] },
  // the pressure fighter
  walkin:  { n: 'Walk In', t: 'M', cost: 3, d: -1, guard: 'head' },
  over:    { n: 'Overhand', t: 'S', cost: 2, mo: 2, spd: 3, reach: [1, 2], dmg: 8, line: 'hook', zone: 'head', chip: 6, hand: 'R' },
  upper:   { n: 'Uppercut', t: 'S', cost: 2, mo: 2, spd: 3, reach: [1], dmg: 8, line: 'up', zone: 'head', chip: 6, hand: 'R' },
  bhook:   { n: 'Left Body Hook', t: 'S', cost: 1, mo: 1, spd: 2, reach: [1], dmg: 5, line: 'hook', zone: 'body', chip: 2, hand: 'L' },
  // the counter-puncher
  roll:    { n: 'Roll', t: 'R', cost: 1, beats: 'hook' },
  rhook:   { n: 'Right Hook', t: 'S', cost: 2, mo: 1, spd: 2, reach: [1], dmg: 7, line: 'hook', zone: 'head', chip: 3, hand: 'R' },
};
export const BASICS = ['jab', 'cross', 'hook', 'bjab', 'slip'];         /* one of each, back in your hand every exchange */
export const FEET = ['stepin', 'stepout'], HANDS = ['high', 'low'];      /* your feet and your guard: as often as you like */
export const always = () => [...FEET, ...HANDS];
export const STYLES = { out: ['stiff', 'circle', 'feint'], press: ['walkin', 'over', 'upper', 'bhook'], counter: ['roll', 'rhook', 'bhook'] };
export const TRAIT = { out: 'Long arms: his straight punches reach one tile further', press: 'Walk In: a step behind a high guard', counter: 'Counter-puncher: his counter lands harder' };
export const TUNE = {
  rest: 0,
  coverLate: 1, handsBusy: 1, busyVs: 1, walkOnto: 2, missPlus: 2, ctrPlus: 4, interrupt: 1, feintStep: 1, longArms: 1, pivot: 1,
  ctrTrait: 2,                                  /* the counter-puncher's trait: his counter +N more */
  gmax: 6, regen: 3, breakBack: 4, hp: 40, st0: 14, stCardio: 2, stBack: 3, stRound: 6,
  mo0: 2, moMax: 3, moExch: 2,                  /* momentum: held at the start, the most held, the most earned in one exchange. mo0 2 (S585, 4 seeds a bot): stronger bot 51 / 50 / 49, pairings 52 / 50 / 52; default bot 55 / 46 / 48, pairings 60 / 51 / 52; with 1: 54 / 45 / 52 and 55 / 41 / 53 (the pressure fighter needs it for his heavy punches) */
  hurtHead: 0.5, hurtBody: 0.5, hurtStep: 1,    /* hurt shows: under that share of the bar - punches one speed slower / every step +1 stamina; 0 = off */
  kdCtr: 3, kdHeavy: 1, kdWin: 3, kdDmg: 0, kdHurt: 1, kdEnd: 0,     /* S585 (owner: 'idont understand what heppenned here , why ami knocked down ?', 'why the round finished with 2 exchanges ?'): only a HURT man goes down (kdHurt 1: head under the mark after the punch), he beats the count and the round goes its length (kdEnd 0), three knockdowns stop the bout. One step, 4 seeds a bot: 44 / 59 / 47 and 48 / 53 / 50, the counters-only line 4-7% (it won 40-47% when a fresh man went down). The old rule: kdWin 2, kdHurt 0, kdEnd 1 */
      /* the knockdown: a landed counter (3 = to the head and not a jab; one-rep trial S585, 60 bouts: kdCtr 1 Silk 65 / Iron 45 / Ghost 40, kdCtr 3 49 / 55 / 46), or a heavy punch landing on a punching man; the round ends 10-8 */
  tie: 0,                                       /* 1 = level on the cards: the man who did more damage in the whole bout wins (S585 candidate: 9-10% of bouts are draws) */
  shapeShow: 'one',
};
/* HOW MANY BEATS AN EXCHANGE (S585, owner: 'i think 1 or 2 beat instead of 4 should be better'): the same bout length (24 beats a round), stamina, guard and momentum scaled with it.
   One step, the knockdown on a hurt man, 4 seeds a bot (stronger / default bot), Silk / Iron / Ghost: 4 beats 44 / 59 / 47, 48 / 53 / 50, a strong thinker beats a weak one 87%;
   1 beat 50 / 50 / 51, 49 / 48 / 53 (every pairing 45-54), 97%; 2 beats 65 / 35 / 50, 67 / 35 / 49 (NOT balanced: the out-fighter), 96%. */
export const BEATS = { 1: { slots: 1, exch: 24, moExch: 1, stBack: 1, regen: 1 }, 2: { slots: 2, exch: 12, moExch: 1, stBack: 2, regen: 2 }, 4: { slots: 4, exch: 6, moExch: 2, stBack: 3, regen: 3 } };
export const POOL = {
  silk: { n: 'Silk', style: 'out', a: { power: 5, speed: 8, chin: 5, body: 5, cardio: 7, reach: 9 } },
  iron: { n: 'Iron', style: 'press', a: { power: 7, speed: 5, chin: 7, body: 7, cardio: 4 } },
  ghost: { n: 'Ghost', style: 'counter', a: { power: 5, speed: 8, chin: 6, body: 5, cardio: 7 } },
};
export function rngOf(seed) { let s = Math.imul((seed >>> 0) ^ 0x9e3779b9, 2654435761) >>> 0 || 1; s ^= s >>> 15; s = Math.imul(s, 0x85ebca6b) >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
export const kind = (id) => { const t = CARDS[id].t; return t === 'S' || t === 'F' ? 'P' : t === 'M' ? 'M' : 'D'; };   /* P punch / feint, M step, D guard or read */
export const hurtHead = (f) => TUNE.hurtHead > 0 && f.head <= f.headMax * TUNE.hurtHead;
export const hurtBody = (f) => TUNE.hurtBody > 0 && f.body <= f.bodyMax * TUNE.hurtBody;
export const cardCost = (f, id) => CARDS[id].cost + (CARDS[id].t === 'M' && f && hurtBody(f) ? TUNE.hurtStep : 0);
export const costOf = (plan, f) => plan.flat().reduce((t, id) => t + cardCost(f, id), 0);
export const moOf = (plan) => plan.flat().reduce((t, id) => t + (CARDS[id].mo || 0), 0);

function mkF(id) { const P = typeof id === 'string' ? POOL[id] : id, a = P.a; id = typeof id === 'string' ? id : P.id || 'you';
  const list = [...BASICS, ...(P.cards || STYLES[P.style])], hm = 30 + 2 * a.chin + TUNE.hp, bm = 20 + 2 * a.body + Math.round(TUNE.hp / 2), sm = TUNE.st0 + TUNE.stCardio * a.cardio;
  return { id, n: P.n, style: P.style, a, head: hm, headMax: hm, body: bm, bodyMax: bm, st: sm, stMax: sm, gm: TUNE.gmax, broken: 0, mo: TUNE.mo0, list, hand: [...list], dealt: 0 }; }
export function newGame(a, b, seed = 1) { if (TUNE.slots) SLOTS = TUNE.slots; if (TUNE.exch) EXCH = TUNE.exch; return { r: rngOf(seed), f: [mkF(a), mkF(b)], d: START_D, x: [2, 2 + START_D], round: 1, ex: 0, score: [0, 0], kds: [0, 0], kdR: [0, 0], roundDealt: [0, 0], log: [], over: false, winner: -1, how: '', stats: {} }; }

// a slot: [card] or [card, card] - a punch with a guard, a read or a step (either order), or a step with a guard / read
export function shapeOf(slot) { const t = slot.map((id) => CARDS[id].t), atk = t.some((x) => x === 'S' || x === 'F'), mv = t.includes('M'), df = t.some((x) => x === 'D' || x === 'R');
  return atk && mv ? 'AS' : atk && df ? 'AG' : atk ? 'A' : mv ? 'S' : 'D'; }
export const shapeLine = (plan) => plan.map(shapeOf);
export const SHAPE_N = { A: 'Attack', AG: 'Attack + guard', AS: 'Attack + step', D: 'Defence', S: 'Step' };
export function slotOk(s) { if (!s.length || s.length > 2) return false; if (s.length === 1) return true;
  if (TUNE.feintStep && s.includes('feint') && !s.some((id) => CARDS[id].t === 'M')) return false;   /* a feint combines only with a step */
  const k = s.map(kind); return k[0] !== k[1] && (k.includes('P') || (k.includes('M') && k.includes('D'))); }
export function legal(G, k, plan) { const f = G.f[k]; if (plan.length > SLOTS || !plan.every(slotOk)) return false; const h = [...f.hand];
  for (const id of plan.flat()) { const i = h.indexOf(id); if (i >= 0) h.splice(i, 1); else if (!always().includes(id)) return false; }
  return costOf(plan, f) <= f.st && moOf(plan) <= f.mo; }

/* TUNE.rest, bits: 1 the medium and heavy punches, 2 the jabs, 4 Slip and Roll, 8 the Feint (the tabletop duel games' answer to 'it is a guess': what he just played he cannot play now, and you can see it) */
const rests = (id) => { const c = CARDS[id], b = c.t === 'S' ? (c.light ? 2 : 1) : c.t === 'R' ? 4 : c.t === 'F' ? 8 : 0; return !!(TUNE.rest & b); };
const say = (G, t) => G.log.push({ r: G.round, x: G.ex, b: G.beat ?? -1, t });
function gain(G, f, why) { if (f.moGot >= TUNE.moExch || f.mo >= TUNE.moMax) return; f.moGot++; f.mo++; G.stats.mo = (G.stats.mo || 0) + 1; say(G, `${f.n}: momentum +1 (${why})`); }
function hurt(G, k, zone, d, what) { const o = G.f[k], att = G.f[1 - k]; d = Math.max(0, Math.round(d)); if (!d) return;
  o[zone] = Math.max(0, o[zone] - d); att.dealt += d; G.roundDealt[1 - k] += d; say(G, `${att.n}: ${what} lands ${d} to the ${zone}`);
  if (o[zone] <= 0) { G.over = true; G.winner = 1 - k; G.how = zone === 'head' ? 'KO' : 'KO to the body'; say(G, `${att.n} wins by ${G.how}`); } }
function step(G, k, c) { const x = G.x, F = G.f, dir = Math.sign(x[1 - k] - x[k]) || 1;
  if (c.d === 0) { if (x[k] === 0 || x[k] === RING - 1) { if (TUNE.pivot) { [x[k], x[1 - k]] = [x[1 - k], x[k]]; G.stats.pivot = (G.stats.pivot || 0) + 1; say(G, `${F[k].n} turns him: ${F[1 - k].n} has the ropes behind him now`); } else { const sh = Math.sign((RING - 1) / 2 - x[k]); x[k] += sh; x[1 - k] = Math.max(0, Math.min(RING - 1, x[1 - k] + sh)); } } }
  else if (c.d < 0) { for (let s = 0; s < -c.d; s++) if (Math.abs(x[1 - k] - x[k]) > 1) x[k] += dir; }
  else { const nx = x[k] - dir; if (nx >= 0 && nx < RING) x[k] = nx; else { say(G, `${F[k].n} is on the ropes: no room to step back`); G.stats.ropes = (G.stats.ropes || 0) + 1; } }
  G.d = Math.min(4, Math.abs(x[1] - x[0])); }
function pushOut(G, k) { const x = G.x, away = Math.sign(x[k] - x[1 - k]) || 1, nx = x[k] + away; if (nx < 0 || nx >= RING) return false; x[k] = nx; G.d = Math.min(4, Math.abs(x[1] - x[0])); G.f[k].cameIn = 0; G.stats.stop = (G.stats.stop || 0) + 1; return true; }

// what one slot means this beat. A guard on a punch is the FREE hand: it covers one side (his punches of the same hand
// as yours: your right punches, your left is up, it catches his right).
function readSlot(s) { if (!s) return null; const ks = s.map(kind), pi = ks.indexOf('P'), di = ks.indexOf('D'), mi = ks.indexOf('M'), pu = pi >= 0 && CARDS[s[pi]].t === 'S' ? s[pi] : null, g = di >= 0 && CARDS[s[di]].t === 'D' ? CARDS[s[di]] : null;
  return { punch: pi >= 0 ? s[pi] : null, def: di >= 0 ? s[di] : null, move: mi >= 0 ? s[mi] : null, counter: di === 0 && pi === 1, cover: pi === 0 && di === 1, moveFirst: mi === 0, alone: s.length === 1,
    covers: g ? (pu ? [`${g.zone}:${CARDS[pu].hand}`] : [`${g.zone}:L`, `${g.zone}:R`]) : [] }; }
export const reaches = (f, c, d) => c.reach.includes(d) || (!!TUNE.longArms && (f.a.reach || 0) >= 8 && c.line === 'straight' && d === Math.max(...c.reach) + 1);

export function exchange(G, plans) { if (G.over) return; const F = G.f, st = G.stats;
  for (const k of [0, 1]) { const f = F[k]; if (!legal(G, k, plans[k])) throw new Error(`illegal plan ${k}: ${JSON.stringify(plans[k])} hand ${f.hand} st ${f.st} mo ${f.mo}`);
    f.st -= costOf(plans[k], f); f.mo -= moOf(plans[k]); f.held = {}; f.threw = 0; f.moGot = 0; f.slowEx = hurtHead(f) ? 1 : 0; }
  G.beatD = [];
  for (let beat = 0; beat < SLOTS && !G.over; beat++) { G.beat = beat; const S = [0, 1].map((k) => readSlot(plans[k][beat]));
    if (!S[0] && !S[1]) break;
    const bd = { a: G.d, p: G.d, z: G.d }; G.beatD[beat] = bd;   /* for the page's pictures: the distance at the start of the beat, at its punches, at its end */
    for (const k of [0, 1]) { const f = F[k], s = S[k]; f.beatG = {}; f.beatLate = {}; f.punched = 0; f.read = null; f.ctrPlus = 0; f.cameIn = 0;
      f.punchHand = s && s.punch && CARDS[s.punch].t === 'S' ? CARDS[s.punch].hand : 0;
      if (!s) continue; if (s.move && CARDS[s.move].guard) for (const hh of ['L', 'R']) f.beatG[`${CARDS[s.move].guard}:${hh}`] = 1;   /* Walk In: in behind a high guard, that beat */
      if (s.def) { const c = CARDS[s.def]; if (c.t === 'D') { for (const key of s.covers) { if (s.alone || (s.move && !s.punch)) f.held[key] = 1; else if (TUNE.coverLate && s.cover) f.beatLate[key] = 1; else f.beatG[key] = 1; } } else { f.read = c.beats; f.readCtr = s.counter; } } }
    for (const k of [0, 1]) if (S[k] && S[k].move && S[k].moveFirst) { const d0 = G.d; step(G, k, CARDS[S[k].move]); if (G.d < d0) F[k].cameIn = 1; }
    bd.p = bd.z = G.d;
    const hits = [0, 1].filter((k) => S[k] && S[k].punch).map((k) => ({ k, id: S[k].punch, c: CARDS[S[k].punch], slow: (S[k].counter ? 1 : 0) + F[k].slowEx, out: 0 }))
      .sort((x, y) => x.c.spd + x.slow - (y.c.spd + y.slow) || F[y.k].a.speed - F[x.k].a.speed || (G.r() < 0.5 ? -1 : 1));
    st.beats = (st.beats || 0) + 1; if (!hits.some((h) => h.c.t === 'S') && bd.a === bd.p) st.dead = (st.dead || 0) + 1;
    for (const h of hits) { if (G.over || G.kdNow != null) break; F[h.k].punched = 1; if (h.out) { say(G, `${F[h.k].n}: his ${h.c.n} is beaten to it`); continue; } strike(G, h, hits); }
    for (const k of [0, 1]) if (!G.over && G.kdNow == null && S[k] && S[k].move && !S[k].moveFirst) step(G, k, CARDS[S[k].move]);
    bd.z = G.d;
    if (G.kdNow != null) break; }
  G.beat = -1; G.prev2 = G.prev; G.prev = plans.map((pl) => pl.map((sl) => [...sl]));   /* what each man just played: the bot (and a player) may expect a repeat */
  // the exchange ends: breath back, the guard back, every card back in the hand
  for (const f of F) { f.st = Math.min(f.stMax, f.st + TUNE.stBack); if (f.broken) { f.broken = 0; f.gm = TUNE.breakBack; } else f.gm = Math.min(TUNE.gmax, f.gm + TUNE.regen); f.hand = [...f.list]; }
  if (TUNE.rest) for (const k of [0, 1]) { const f = F[k]; f.rest = plans[k].flat().filter(rests); f.hand = f.list.filter((id) => !f.rest.includes(id)); }   /* GENRE1 probe (S586, OFF): a card just played lies face up and rests one exchange */
  if (G.over) return; G.ex++;
  const kd = G.kdNow; G.kdNow = null; G.kdR ||= [0, 0]; if (kd != null) G.kdR[kd]++;
  if ((kd != null && TUNE.kdEnd) || G.ex >= EXCH) { const r = G.roundDealt, q = G.kdR, w = q[0] !== q[1] ? (q[0] > q[1] ? 0 : 1) : r[0] === r[1] ? -1 : r[0] > r[1] ? 0 : 1, kdw = w >= 0 ? q[w] - q[1 - w] : 0;   /* a knockdown takes the round, 10-8 (two: 10-7); kdEnd 0 (try-out): the round goes its full length */
    G.kdR = [0, 0]; if (w >= 0) { G.score[w] += 10; G.score[1 - w] += kdw > 0 ? Math.max(7, 9 - kdw) : 9; } else { G.score[0] += 10; G.score[1] += 10; }
    say(G, kdw > 0 ? `Round ${G.round} to ${F[w].n}, 10-${Math.max(7, 9 - kdw)} (the knockdown)` : `Round ${G.round} to ${w < 0 ? 'nobody' : F[w].n} (${r[0]}-${r[1]})`); G.roundDealt = [0, 0]; G.ex = 0; G.d = START_D; G.x = [2, 2 + START_D];
    if (G.round >= ROUNDS) { G.over = true; G.winner = G.score[0] === G.score[1] ? -1 : G.score[0] > G.score[1] ? 0 : 1; G.how = 'the judges';
      if (G.winner < 0 && TUNE.tie && F[0].dealt !== F[1].dealt) { G.winner = F[0].dealt > F[1].dealt ? 0 : 1; G.how = 'the judges (level on rounds: more damage done)'; }   /* tie 1: a level bout goes to the man who did more damage */
      return; }
    G.round++; for (const f of F) { f.gm = TUNE.gmax; f.st = Math.min(f.stMax, f.st + TUNE.stRound); } } }

function strike(G, h, hits) { const F = G.f, k = h.k, f = F[k], o = F[1 - k], c = h.c, st = G.stats;
  if (c.t === 'F') { if (G.d <= 3 && o.read) { say(G, `${f.n}: Feint - ${o.n}'s ${o.read === 'straight' ? 'Slip' : 'Roll'} goes on empty air`); o.read = null; st.feintSpent = (st.feintSpent || 0) + 1; } return; }
  f.threw = 1; st.thrown = (st.thrown || 0) + 1;
  if (!reaches(f, c, G.d)) { say(G, `${f.n}: ${c.n} falls short (${RANGE_N[G.d]})`); st.whiff = (st.whiff || 0) + 1; return; }
  const ctr = f.ctrPlus; f.ctrPlus = 0; let plus = 0;
  if (o.read) { const read = o.read, rc = o.readCtr; o.read = null;   /* row 3 */
    if (read === c.line) { st.dodge = (st.dodge || 0) + 1; say(G, `${o.n} ${read === 'straight' ? 'slips' : 'rolls under'} the ${c.n}${rc ? ' - and counters' : ''}`); if (rc) { o.ctrPlus = TUNE.ctrPlus + (o.style === 'counter' ? TUNE.ctrTrait : 0); st.ctrSet = (st.ctrSet || 0) + 1; } return; }
    st.misread = (st.misread || 0) + 1; plus = TUNE.missPlus; say(G, `${o.n} reads it wrong: moves into the ${c.n}`); }
  const key = `${c.zone}:${c.hand}`, late = o.punched ? o.beatLate || {} : {},   /* row 1 */
    busy = TUNE.handsBusy && o.punchHand && (!TUNE.busyVs || c.spd > 1) ? (o.punchHand === 'R' ? 'L' : 'R') : '',   /* his punching hand cannot catch the punches of my hand on that side */
    up = o.held[key] || o.beatG[key] || late[key], guarded = up && c.hand !== busy && !o.broken;
  if (up && busy === c.hand && !o.broken) { st.busyOpen = (st.busyOpen || 0) + 1; say(G, `${o.n}'s ${o.punchHand === 'R' ? 'right' : 'left'} hand is punching: nothing is there for the ${c.n}`); }
  if (!plus && guarded) { o.gm -= c.chip; st.blocked = (st.blocked || 0) + 1; say(G, `${o.n}'s guard takes the ${c.n} (guard ${Math.max(0, o.gm)})`); gain(G, o, 'the block'); if (c.light) gain(G, f, `the ${c.n} on his gloves`);
    if (c.stop && o.cameIn && pushOut(G, 1 - k)) say(G, `the ${c.n} on his gloves stops ${o.n} at the door: he is back out`);
    if (o.gm <= 0) { o.gm = 0; o.broken = 1; st.breaks = (st.breaks || 0) + 1; say(G, `GUARD BREAK: ${o.n} is wide open`); } return; }
  if (TUNE.walkOnto && o.cameIn) { plus += TUNE.walkOnto; st.walkOnto = (st.walkOnto || 0) + 1; say(G, `${o.n} walks onto it`); }   /* row 5 */
  if (ctr) st.ctr = (st.ctr || 0) + 1;
  if (TUNE.interrupt) { const his = hits.find((x) => x.k === 1 - k && !x.out && x.c.t === 'S' && x.c.spd === 3); if (his && c.spd < 3 && hits.indexOf(his) > hits.indexOf(h)) { his.out = 1; st.interrupt = (st.interrupt || 0) + 1; } }   /* row 2 */
  st.zone = st.zone || { head: 0, body: 0 }; st.zone[c.zone] += c.dmg + ctr + plus; hurt(G, 1 - k, c.zone, c.dmg + ctr + plus, c.n);
  if (G.over) return;
  if (c.light) gain(G, f, `the ${c.n}`);
  if (c.stop && o.cameIn && pushOut(G, 1 - k)) say(G, `the ${c.n} stops ${o.n} at the door: he is back out`);
  const kdC = TUNE.kdCtr && ctr && (TUNE.kdCtr < 2 || c.zone === 'head') && (TUNE.kdCtr < 3 || !c.light),   /* kdCtr 1 any counter, 2 a counter to the head, 3 a counter to the head that is not a jab */
     kdH = TUNE.kdHeavy && c.spd === 3 && hits.some((x) => x.k === 1 - k && x.c.t === 'S'),
     kdOk = !TUNE.kdHurt || (TUNE.kdHurt > 1 ? !!o.slowEx : hurtHead(o));   /* kdHurt 1: only a man whose head is under the mark after the punch goes down; 2: only a man who STARTED the exchange under it (the HURT he could see while planning) */
  if ((kdC || kdH) && kdOk) { G.kds[k]++; G.kdNow = k; st.kd = (st.kd || 0) + 1; st[kdC ? 'kdCtr' : 'kdHeavy'] = (st[kdC ? 'kdCtr' : 'kdHeavy'] || 0) + 1; say(G, `KNOCKDOWN: ${kdC ? `${f.n}'s counter` : `${o.n} walked onto the ${c.n}`}${TUNE.kdHurt ? ` and ${o.n} was hurt` : ''} - ${TUNE.kdEnd ? 'the round ends 10-8' : `${o.n} beats the count, the exchange is over`}`);
    if (TUNE.kdDmg) hurt(G, 1 - k, 'head', TUNE.kdDmg, 'the knockdown');
    if (!G.over && G.kds[k] >= TUNE.kdWin) { G.over = true; G.winner = k; G.how = `${TUNE.kdWin} knockdowns`; say(G, `${f.n} wins by ${G.how}`); } } }
