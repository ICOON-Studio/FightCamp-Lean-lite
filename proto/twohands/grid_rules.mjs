// PUNCHER'S CHANCE ON A GRID (S578 spike, owner: "i would really like to see how it would play as turn-based grided
// structured game with action points etc , can you make it with our rules"). A THROWAWAY greybox: our boxing cards and
// numbers (damage, stamina, ranges Long / Mid / Close, head / body), our styles and pool fighters, Guard (block 3), the
// counters (Slip & Cross answers a straight, Pull Counter a hook, Check Hook a man stepping in), the feint (strips a set
// guard or counter; wasted on nothing), momentum (stepping in builds it, 2+ = +1 damage), the Lead, the ropes - turned
// into alternating turns with ACTION POINTS on a 7x7 ring (Claude's calls, for the owner to feel, not balanced yet).
// Pure: no DOM. Used by grid.html and tools/grid_sim.mjs.

export const N = 7, ROUNDS = 3, TURNS = 6, AP = 3;
// SPEED (S579, owner: "where is speed gone" - on alternating turns no two punches meet, so the card fight's speed rule had
// nothing to act on; he asked "what do you think ?" and Claude picked the two rules about being first to the punch):
//   speedCounter - 2+ faster than him: his Slip & Cross is too late for your straight punches (it is wasted, you land)
//   speedStepJab - 2+ faster than him: when he steps closer into your jab range you beat him to it, 1 to the head, once a turn
export const TUNE = { speedCounter: 1, speedStepJab: 1, ctrGuard: 1, slipClose: 0, ctrFree: 0, lock: 1, freePunch: 1 };   /* freePunch (S579 owner: "ok go with step + attack, build it"): he commits to his STEP and to attack / sit back; WHICH punches he picks on his own turn, from where you are then */   /* lock (S579 owner: "a locked in mode where you drop your movement options and can throw more attacks"): Plant your feet - +1 action point a turn while planted; a step frees you (and costs the extra point); his step out of all your punches' reach frees you */   /* S579: ctrGuard ON - fair v fair seeds 7 + 8: counter-punchers 33 -> 38-40, Iron 60 -> 48-50, out 60 */   /* S579 GRIDBAL1 levers for the counter-puncher (31-33% fair v fair): ctrGuard - a set counter also guards 1; slipClose - Slip & Cross reaches Close too; ctrFree - the counter style sets counters for 0 stamina */
export const FAST = 2;
export const HOOK = { planIntent: null };   /* S579: a smarter intent planner (grid_bots.mjs readerIntent) can replace planIntent */   /* how much faster counts as faster */
// distance in tiles (king moves): 1 = Close, 2 = Mid, 3 = Long, 4+ = out of reach
export const RANGE = (d) => (d <= 1 ? 'close' : d === 2 ? 'mid' : d === 3 ? 'long' : 'far');
export const dist = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));

// the cards: ap = action points, cd = COOLDOWN (owner S578: "why we have no cooldown mechanics ?" - after you use it the card
// rests that many of your turns; 0 = use it again at once), st = stamina, reach = distances it lands at, kind straight/hook (what a counter answers)
export const CARDS = {
  jab:    { n: 'Jab', type: 'A', ap: 1, st: 1, cd: 0, dmg: 2, zone: 'head', reach: [2, 3], kind: 'straight', t: 'Mid or Long. 2 to the head (1 at Long unless your reach is 8+). A Cross right after it: +1.' },
  bjab:   { n: 'Body Jab', type: 'A', ap: 1, st: 1, cd: 0, dmg: 2, zone: 'body', reach: [2], kind: 'straight', t: 'Mid. 2 to the body.' },
  cross:  { n: 'Cross', type: 'A', ap: 2, st: 3, cd: 1, dmg: 4, zone: 'head', reach: [2], kind: 'straight', t: 'Mid. 4 to the head; +1 right after a Jab.' },
  lhook:  { n: 'Lead Hook', type: 'A', ap: 2, st: 3, cd: 1, dmg: 4, zone: 'head', reach: [1, 2], kind: 'hook', t: 'Close or Mid. 4 to the head.' },
  liver:  { n: 'Liver Hook', type: 'A', ap: 2, st: 3, cd: 1, dmg: 3, zone: 'body', reach: [1, 2], kind: 'hook', drain: 1, t: 'Close or Mid. 3 to the body; his most stamina -1.' },
  upper:  { n: 'Uppercut', type: 'A', ap: 2, st: 4, cd: 2, dmg: 5, zone: 'head', reach: [1], kind: 'hook', t: 'Close only. 5 to the head.' },
  slip:   { n: 'Slip & Cross', type: 'C', ap: 2, st: 2, cd: 1, dmg: 4, answers: 'straight', reach: [2, 3], t: 'Set it and wait: the first straight punch (Jab, Body Jab, Cross) he throws at you from Mid or Long misses and you land 4. Anything else: it is wasted. While it is set you also guard 1.' },
  pullc:  { n: 'Pull Counter', type: 'C', ap: 2, st: 2, cd: 1, dmg: 4, answers: 'hook', reach: [1, 2], t: 'Set it and wait: the first hook or uppercut he throws at you misses and you land 4. Anything else: it is wasted. While it is set you also guard 1.' },
  checkh: { n: 'Check Hook', type: 'C', ap: 2, st: 2, cd: 1, dmg: 3, answers: 'step', reach: [2], t: 'Set it and wait: if he steps in to Mid, your hook meets him for 3 and he loses 1 action point. A punch at you: it is wasted. While it is set you also guard 1.' },
  feint:  { n: 'Feint', type: 'F', ap: 1, st: 1, cd: 1, reach: [1, 2, 3], t: 'Fake a punch to make him react. If he is waiting with a hidden counter, he throws it at nothing: his counter is gone. If not, and his hands are up, his guard drops by 1. Either way you get +1 action point next turn. If he has neither: nothing happens and it costs 1 more stamina.', short: 'kills his counter or -1 guard; +1 AP next turn' },
  guard:  { n: 'Guard', type: 'D', ap: 0, st: 0, cd: 0, t: 'End your turn with your hands up: every action point you did not use blocks 1 of his damage until your next turn (each block costs 1 stamina).' },
  breathe:{ n: 'Breathe', type: 'D', ap: 1, st: 0, cd: 1, t: '+2 stamina.' },
};
const DECKS = {
  out:     ['jab', 'bjab', 'cross', 'lhook', 'slip', 'checkh', 'feint', 'guard', 'breathe'],
  press:   ['jab', 'cross', 'lhook', 'liver', 'upper', 'pullc', 'feint', 'guard', 'breathe'],
  counter: ['jab', 'cross', 'lhook', 'liver', 'slip', 'pullc', 'checkh', 'feint', 'guard', 'breathe'],
};
// the middleweight pool (proto/octagon/fighters_v4.mjs, same names and numbers)
export const POOL = {
  silk:      { n: 'Ray "Silk" Okafor', style: 'out', a: { power: 5, speed: 8, reach: 8, chin: 4, body: 4, cardio: 7 } },
  metronome: { n: 'Diego "The Metronome" Ruiz', style: 'out', a: { power: 4, speed: 7, reach: 9, chin: 5, body: 5, cardio: 7 } },
  iron:      { n: '"Iron" Ike Mbeki', style: 'press', a: { power: 8, speed: 5, reach: 4, chin: 8, body: 7, cardio: 6 } },
  truck:     { n: 'Tomas "The Truck" Kowal', style: 'press', a: { power: 9, speed: 4, reach: 5, chin: 7, body: 8, cardio: 5 } },
  ghost:     { n: 'Lin "Ghost" Hayes', style: 'counter', a: { power: 5, speed: 7, reach: 6, chin: 5, body: 5, cardio: 6 } },
  snapshot:  { n: 'Sonny "Snapshot" Vale', style: 'counter', a: { power: 6, speed: 8, reach: 5, chin: 5, body: 5, cardio: 5 } },
};
export function speedText(f, o) { const g = f.a.speed - o.a.speed, n = `Speed ${f.a.speed} v ${o.a.speed}`;   /* S579: what speed does in THIS bout (short line + the tooltip); the Slip part only when the slower man has that card */
  if (g >= FAST) return { s: `${n}: quicker`, t: `Quicker by 2+: ${DECKS[o.style].includes('slip') ? 'his Slip & Cross is too late for your Jab and Cross, and ' : ''}when he steps closer into your jab range your jab meets him first (1 to the head, once a turn).` };
  if (-g >= FAST) return { s: `${n}: slower`, t: `Slower by 2+: ${DECKS[f.style].includes('slip') ? 'your Slip & Cross is too late for his Jab and Cross, and ' : ''}the first time each turn you step closer into his jab range he lands a quick jab (1 to the head).` };
  return { s: `${n}: even`, t: 'Less than 2 apart: no speed edge either way.' }; }
export const STYLE_N = { out: 'Out-fighter', press: 'Pressure', counter: 'Counter-puncher' };
export const PERK = { out: 'Footwork: your first step around him each turn (keeping the distance) is free.', press: 'Walks him down: your first step toward him each turn is free.', counter: 'Sits and waits: setting a counter costs 1 action point, not 2.' };

export function newGame(blue, red) {
  const mk = (id, x, y) => { const P = POOL[id], a = P.a; return { id, n: P.n, style: P.style, a, x, y, headMax: 20 + 2 * a.chin, head: 20 + 2 * a.chin, bodyMax: 12 + 2 * a.body, body: 12 + 2 * a.body, stMax: 10 + a.cardio, st: 10 + a.cardio, ap: 0, cool: {}, guard: 0, mom: 0, fwd: 0, ctrSeen: 0, stance: null, lead: 0, free: 1, last: null, dealt: 0 }; };
  const G = { f: [mk(blue, 3, 5), mk(red, 3, 2)], turn: 0, half: 0, round: 1, score: [0, 0], roundDealt: [0, 0], log: [], over: false, winner: -1, how: '' };
  startTurn(G); G.f[1].intent = (HOOK.planIntent || planIntent)(G, 1); G.f[1].intent.spot = intentSpot(G, 1); G.f[1].intentStep = 0; G.f[1].intentDone = 0; return G;
}
const say = (G, k, t, secret) => { G.log.push({ k, t, round: G.round, ...(secret ? { secret: 1 } : {}) }); };   /* secret: only the man who did it sees the words (a set counter) */
export const deck = (f) => DECKS[f.style];
const onRopes = (f) => f.x === 0 || f.y === 0 || f.x === N - 1 || f.y === N - 1;
function startTurn(G) { const f = G.f[G.turn]; for (const c of Object.keys(f.cool)) if (--f.cool[c] <= 0) delete f.cool[c]; f.ap = AP + (f.lead ? 1 : 0) + (f.locked ? 1 : 0); f.lockAp = f.locked ? 1 : 0; f.lead = 0; f.intentDone = f.intentDone || 0; f.free = 1; f.jabbed = 0; f.last = null; f.used = {}; f.stance = null; f.guard = 0;
  f.st = Math.min(f.stMax, f.st + (f.a.cardio >= 7 ? 2 : 1)); }

// what the active fighter can do now: [{kind, ...}]; why(G, action) says why not ('' = legal)
export function stepCost(G, k, x, y) { const f = G.f[k], o = G.f[1 - k], d0 = dist(f, o), d1 = dist({ x, y }, o);
  if (!f.free) return 1; if (f.style === 'press' && d1 < d0) return 0; if (f.style === 'out' && d1 === d0) return 0; return 1; }   /* S578 (grid_lines: kiting won 69%): the out-fighter circles for free, backing straight up costs a point */
export function why(G, a) { const k = G.turn, f = G.f[k], o = G.f[1 - k]; if (G.over) return 'the bout is over';
  if (a.kind === 'step') { if (Math.max(Math.abs(a.x - f.x), Math.abs(a.y - f.y)) !== 1) return 'one tile at a time'; if (a.x < 0 || a.y < 0 || a.x >= N || a.y >= N) return 'the ropes'; if (a.x === o.x && a.y === o.y) return 'he is there'; if (stepCost(G, k, a.x, a.y) > f.ap) return 'no action points'; return ''; }
  if (a.kind === 'end') return '';
  if (a.kind === 'lock') return !TUNE.lock ? 'not in this version' : f.locked ? 'your feet are already planted' : '';
  const c = CARDS[a.card]; if (!c || !deck(f).includes(a.card)) return 'not your card';
  if (f.cool[a.card]) return `cooling down: back ${f.cool[a.card] === 1 ? 'next turn' : `in ${f.cool[a.card]} turns`}`;
  const ap = apOf(f, a.card); if (ap > f.ap) return `needs ${ap} action points`; if (c.st > f.st) return `needs ${c.st} stamina`;
  if (c.type === 'A' || c.type === 'F') { const d = dist(f, o); if (!c.reach.includes(d)) return `he is at ${RANGE(d) === 'far' ? 'out of reach' : RANGE(d)}: needs ${c.reach.map((r) => RANGE(r)).join(' or ')}`; }
  if (c.type === 'C' && f.stance) return 'you already set a counter';
  return ''; }
export const apOf = (f, card) => (CARDS[card].type === 'C' && f.style === 'counter' ? 1 : CARDS[card].ap) + (CARDS[card].type === 'A' && f.used && f.used[card] ? f.used[card] : 0);   /* S578: the same punch again in one turn costs +1 action point each time (jab, jab = 1 + 2) */

function hurt(G, k, zone, d, what) { const f = G.f[k], o = G.f[1 - k]; if (d <= 0) return; f[zone] = Math.max(0, f[zone] - d); o.dealt += d; G.roundDealt[1 - k] += d;
  say(G, 1 - k, `${what} lands ${d} to the ${zone}`); if (f[zone] <= 0) { G.over = true; G.winner = 1 - k; G.how = zone === 'head' ? 'KO' : 'KO to the body'; say(G, 1 - k, `${o.n} wins by ${G.how}!`); } }

// do one action for the active fighter; returns the new log lines
export function act(G, a) { const e = why(G, a); if (e) return [{ k: G.turn, t: `cannot: ${e}` }]; const n0 = G.log.length, k = G.turn, f = G.f[k], o = G.f[1 - k];
  if (a.kind === 'end') { endTurn(G); return G.log.slice(n0); }
  if (a.kind === 'lock') { f.locked = 1; say(G, k, 'plants his feet: +1 action point a turn for punches until he steps'); return G.log.slice(n0); }
  if (a.kind === 'step') { if (f.locked) { f.locked = 0; f.ap = Math.max(0, f.ap - (f.lockAp || 0)); f.lockAp = 0; say(G, k, 'moves his feet: no longer planted'); if (why(G, a)) return G.log.slice(n0); } const d0 = dist(f, o); const cost = stepCost(G, k, a.x, a.y); f.ap -= cost; if (cost === 0) f.free = 0;
    f.x = a.x; f.y = a.y; const d1 = dist(f, o); if (d1 < d0) f.fwd++; f.mom = Math.max(0, Math.min(3, f.mom + (d1 < d0 ? 1 : d1 > d0 ? -1 : 0)));
    if (o.stance && o.stance.card === 'checkh' && d0 > 2 && d1 === 2) { o.ctrSeen++; const c = CARDS.checkh; say(G, 1 - k, `${c.n} meets him stepping in`); o.stance = null; o.lead = 1; f.ap = Math.max(0, f.ap - 1); f.mom = 0; hurt(G, k, 'head', c.dmg + (o.a.power >= 8 ? 1 : 0), c.n); }
    if (TUNE.speedStepJab && !G.over && d1 < d0 && d1 >= 2 && d1 <= 3 && !f.jabbed && o.a.speed - f.a.speed >= FAST) { f.jabbed = 1; say(G, 1 - k, `quicker (speed ${o.a.speed} v ${f.a.speed}): beats him to it with a jab as he steps in`); hurt(G, k, 'head', 1, 'The quick jab'); }
    if (o.locked && !deck(o).some((c) => CARDS[c].type === 'A' && CARDS[c].reach.includes(d1))) { o.locked = 0; say(G, 1 - k, 'he is out of reach: your feet are free again'); }
    return G.log.slice(n0); }
  const c = CARDS[a.card]; f.ap -= apOf(f, a.card); f.st -= (TUNE.ctrFree && c.type === 'C' && f.style === 'counter' ? 0 : c.st); f.used[a.card] = (f.used[a.card] || 0) + 1; if (c.cd) f.cool[a.card] = c.cd + 1;
  if (c.type === 'D') { if (a.card === 'breathe') { f.st = Math.min(f.stMax, f.st + 2); say(G, k, 'breathes: +2 stamina'); } else endTurn(G); return G.log.slice(n0); }
  if (c.type === 'C') { f.stance = { card: a.card }; say(G, k, `sets ${c.n}`, 1); return G.log.slice(n0); }
  if (c.type === 'F') { if (o.stance) { say(G, k, `Feint: it breaks his ${CARDS[o.stance.card].n} - you take the Lead`); o.stance = null; f.lead = 1; } else if (o.guard > 0) { o.guard = Math.max(0, o.guard - 1); say(G, k, `Feint: his hands come down - he now blocks ${o.guard}; +1 action point next turn`); f.lead = 1; } else { f.st = Math.max(0, f.st - 1); say(G, k, 'Feint: nothing there - wasted (-1 stamina)'); } return G.log.slice(n0); }
  // an attack
  const d = dist(f, o); let dmg = c.dmg + (a.card === 'jab' && d === 3 && f.a.reach < 8 ? -1 : 0) + Math.max(a.card === 'cross' && f.last === 'jab' ? 1 : 0, f.mom >= 2 ? 1 : 0, c.ap >= 2 && f.a.power >= 8 ? 1 : 0, onRopes(o) ? 1 : 0);   /* one bonus at most (our engine's capOne): the jab-cross chain, momentum 2+, power 8+ on a power punch, him on the ropes */
  f.last = a.card; const st = o.stance;
  if (st && TUNE.speedCounter && c.kind === 'straight' && CARDS[st.card].answers === 'straight' && f.a.speed - o.a.speed >= FAST) { o.ctrSeen++; say(G, k, `too quick (speed ${f.a.speed} v ${o.a.speed}): his ${CARDS[st.card].n} is too late`); o.stance = null; }
  if (st && CARDS[st.card].answers === c.kind && (CARDS[st.card].reach.includes(d) || (TUNE.slipClose && st.card === 'slip' && d === 1))) { const cc = CARDS[st.card]; o.stance = null; o.ctrSeen++; say(G, 1 - k, `${cc.n} reads the ${c.n}: it misses`); o.lead = 1; const cd = cc.dmg + (f.mom >= 2 ? 1 : 0) + (o.a.power >= 8 ? 1 : 0); f.mom = 0; hurt(G, k, 'head', cd, cc.n); return G.log.slice(n0); }
  if (st) { o.ctrSeen++; say(G, 1 - k, `${CARDS[st.card].n} does not answer a ${c.n} - wasted`); o.stance = null; }
  if (o.guard > 0) { const b = Math.min(o.guard, dmg); o.guard -= b; dmg -= b; o.st = Math.max(0, o.st - 1); say(G, 1 - k, `guard takes ${b} off the ${c.n}`); if (!dmg) return G.log.slice(n0); }
  hurt(G, 1 - k, c.zone, dmg, c.n); if (c.drain && !G.over) { o.stMax = Math.max(4, o.stMax - 1); o.st = Math.min(o.st, o.stMax); }
  return G.log.slice(n0); }

function endTurn(G) { if (G.over) return; { const f = G.f[G.turn]; f.guard = f.ap + (TUNE.ctrGuard && f.stance ? 1 : 0);   /* S578: 1 per unused point (2 made every bout go the distance once intents came in) */ if (f.guard) say(G, G.turn, `hands up: blocks ${f.guard}`); f.intent = (HOOK.planIntent || planIntent)(G, G.turn); f.intent.spot = intentSpot(G, G.turn); f.intentStep = 0; f.intentDone = 0; }   /* the shown tile is where he goes: honest even if you move */ G.turn = 1 - G.turn; G.half++;
  if (G.half >= TURNS * 2) { const r = G.roundDealt, w = r[0] === r[1] ? -1 : r[0] > r[1] ? 0 : 1;   /* (S578: a ring-generalship tiebreak was tried and dropped - it made feint spam win 53%) */ if (w >= 0) { G.score[w] += 10; G.score[1 - w] += 9; } else { G.score[0] += 10; G.score[1] += 10; }
    say(G, -1, `Round ${G.round} to ${w < 0 ? 'nobody (even)' : G.f[w].n} (${r[0]}-${r[1]} landed)`); G.roundDealt = [0, 0]; G.half = 0;
    if (G.round >= ROUNDS) { G.over = true; G.winner = G.score[0] === G.score[1] ? -1 : G.score[0] > G.score[1] ? 0 : 1; G.how = 'the judges'; say(G, -1, G.winner < 0 ? `A draw ${G.score[0]}-${G.score[1]}` : `${G.f[G.winner].n} wins on the judges ${Math.max(...G.score)}-${Math.min(...G.score)}`); return; }
    G.round++; for (const f of G.f) { f.locked = 0; f.fwd = 0; f.cool = {}; f.mom = 0; f.st = Math.min(f.stMax, f.st + 4); f.stance = null; } G.f[0].x = 3; G.f[0].y = 5; G.f[1].x = 3; G.f[1].y = 2; G.turn = (G.round + 1) % 2; say(G, -1, `Round ${G.round}: back to the middle`); }
  startTurn(G); }

// ---- HIS INTENTION (owner S578: "we need some kind of indications for the player to make real decisions ?", then "i
// mean opponent intentions or something like that ?"). At the end of his turn the opponent COMMITS to his next turn and
// shows it (Slay the Spire / Into the Breach): a step (in / stay / out) and one act (a named punch, or "sits back": a guard
// or a hidden counter). On his turn he does exactly that: the step, then the punch if you are where it lands - if you
// moved out of reach it misses nothing and he keeps the points as guard. intentTiles() = where the punch will land.
const nearStep = (f, o, sign) => { let best = { x: f.x, y: f.y }, bd = dist(f, o); for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const p = { x: f.x + dx, y: f.y + dy }; if ((!dx && !dy) || p.x < 0 || p.y < 0 || p.x >= N || p.y >= N || (p.x === o.x && p.y === o.y)) continue; const dd = dist(p, o); if (sign < 0 ? dd < bd : dd > bd) { bd = dd; best = p; } } return best; };
export function planIntent(G, k, r = Math.random) { const it = planIntent1(G, k, r); return withSecond(G.f[k], it, dist(G.f[k], G.f[1 - k])); }
function planIntent1(G, k, r) { const f = G.f[k], o = G.f[1 - k], d = dist(f, o), can = (c) => deck(f).includes(c) && (f.cool[c] || 0) <= 1 && CARDS[c].st <= f.st + 1;
  const pick = (dd, list) => list.find((c) => can(c) && CARDS[c].reach.includes(dd));
  if (f.st < 4) return { move: d <= 2 ? 'out' : 'stay', act: 'sit' };
  if (f.style === 'counter' && r() < 0.5) return { move: 'stay', act: 'sit' };
  if (f.style === 'out') { const mv = d <= 2 ? 'out' : d > 3 ? 'in' : 'stay', dd = mv === 'out' ? d + 1 : mv === 'in' ? d - 1 : d; return { move: mv, act: pick(dd, ['jab', 'cross', 'bjab']) || 'sit' }; }
  const mv = d > 2 || (f.style === 'press' && d > 1) ? 'in' : 'stay', dd = mv === 'in' ? d - 1 : d;
  return { move: mv, act: pick(dd, f.style === 'press' ? ['upper', 'lhook', 'liver', 'cross', 'jab'] : ['cross', 'lhook', 'liver', 'jab']) || (r() < 0.5 ? 'sit' : pick(dd, ['jab']) || 'sit') }; }
export function withSecond(f, it, d) { if (!CARDS[it.act]) return it; const dd = it.move === 'in' ? d - 1 : it.move === 'out' ? d + 1 : d, stepAp = it.move === 'stay' ? 0 : 0;
  const left = AP - stepAp - CARDS[it.act].ap, two = ['jab', 'cross', 'lhook', 'liver', 'bjab'].find((c) => (c !== it.act || c === 'jab') && deck(f).includes(c) && (f.cool[c] || 0) <= 1 && CARDS[c].ap + (c === it.act ? 1 : 0) <= left && CARDS[c].reach.includes(dd) && CARDS[c].st + CARDS[it.act].st <= f.st + 1);
  return two ? { ...it, act2: two } : it; }
export function intentSpot(G, k) { const f = G.f[k], o = G.f[1 - k], it = f.intent; if (!it || it.move === 'stay') return { x: f.x, y: f.y }; if (it.spot) return it.spot; return nearStep(f, o, it.move === 'in' ? -1 : 1); }
export function intentTiles(G, k) { const f = G.f[k], it = f.intent; if (!it || !CARDS[it.act]) return []; const sp = intentSpot(G, k), out = [];
  const reach = [it.act, it.act2].filter((c) => CARDS[c]).flatMap((c) => CARDS[c].reach);   /* S579: both shown punches (the second's reach was missing) */
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (reach.includes(dist({ x, y }, sp)) && !(x === sp.x && y === sp.y)) out.push({ x, y }); return out; }
export const intentText = (it) => (!it ? '' : TUNE.freePunch ? `${{ in: 'steps in', out: 'steps back', stay: 'stays' }[it.move]}, then ${CARDS[it.act] ? 'attacks' : 'sits back (a guard, or a counter you cannot see)'}` : `${{ in: 'steps in', out: 'steps back', stay: 'stays' }[it.move]}, then ${CARDS[it.act] ? [it.act, it.act2].filter(Boolean).map((c) => `${CARDS[c].n} (${CARDS[c].kind === 'hook' ? 'hook' : 'straight'}, ${CARDS[c].zone})`).join(' + ') : 'sits back (a guard, or a counter you cannot see)'}`);
// ---- the bot (one action at a time; a greybox opponent that fights its style, not a balanced one) ----
export function botAction(G, r = Math.random) { const k = G.turn, f = G.f[k], o = G.f[1 - k], d = dist(f, o), dk = deck(f);
  const ok = (card) => !why(G, { kind: 'card', card }), end = { kind: 'end' };
  if (f.intent && !f.intentDone && f.intent.second && f.last) { f.intentDone = 1; const c2 = f.intent.act2; return ok(c2) ? { kind: 'card', card: c2 } : end; }
  if (f.intent && !f.intentDone) { const it = f.intent;   /* he does what he showed */
    if (it.move !== 'stay' && !f.intentStep) { f.intentStep = 1; const p = it.spot || nearStep(f, o, it.move === 'in' ? -1 : 1); if ((p.x !== f.x || p.y !== f.y) && !why(G, { kind: 'step', x: p.x, y: p.y })) return { kind: 'step', x: p.x, y: p.y }; }
    if (TUNE.freePunch && HOOK.freeTurn) { f.intentDone = 1; return HOOK.freeTurn(G, CARDS[it.act] ? 'attack' : 'sit'); }   /* a thinking opponent plans his own turn after the shown step (grid_bots fairCards) */
    if (TUNE.freePunch && CARDS[it.act]) { const c = deck(f).filter((x) => CARDS[x].type === 'A' && ok(x) && f.st - CARDS[x].st >= 2).sort((a, b) => (b === 'cross' && f.last === 'jab' ? 9 : 0) - (a === 'cross' && f.last === 'jab' ? 9 : 0) || CARDS[b].dmg / apOf(f, b) - CARDS[a].dmg / apOf(f, a))[0];
      if (c) return { kind: 'card', card: c }; f.intentDone = 1; return end; }   /* he picks his punch now: the best that reaches you, jab then cross, while his stamina lasts */
    f.intentDone = 1;
    if (CARDS[it.act]) { if (it.act2) f.intentDone = 0, it.second = 1; if (ok(it.act)) { if (!it.act2) f.intentDone = 1; return { kind: 'card', card: it.act }; } return end; }
    if (f.style !== 'out' || d <= 3) { const ctr = it.ctr && dk.includes(it.ctr) ? it.ctr : o.style === 'press' ? 'pullc' : d >= 3 ? 'checkh' : 'slip';   /* it.ctr: the reader bot's pick (grid_bots.mjs) */ if (dk.includes(ctr) && ok(ctr) && r() < 0.6) return { kind: 'card', card: ctr }; }
    return end; }
  if (f.intent) return end;
  const stepTo = (score) => { let best = null, bs = -1e9; for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { if (!dx && !dy) continue; const s = { kind: 'step', x: f.x + dx, y: f.y + dy }; if (why(G, s)) continue; const sc = score(s) + r() * 0.1; if (sc > bs) { bs = sc; best = s; } } return best; };
  const edge = (p) => Math.min(p.x, p.y, N - 1 - p.x, N - 1 - p.y);
  const hit = () => { const h = dk.filter((c) => CARDS[c].type === 'A' && ok(c)).sort((a, b) => CARDS[b].dmg / apOf(f, b) - CARDS[a].dmg / apOf(f, a)); return f.last === 'jab' && h.includes('cross') ? 'cross' : h[0]; };
  if (f.st < 4) return ok('breathe') && f.ap >= 2 ? { kind: 'card', card: 'breathe' } : end;
  if (f.ap >= 2 && ok('feint') && !f.last && r() < Math.min(0.75, (o.style === 'counter' ? 0.35 : 0.15) + 0.1 * o.ctrSeen)) return { kind: 'card', card: 'feint' };   /* counters are hidden: the bot guesses by his style and by how many of his counters it has seen */
  if (f.style === 'out') {   // keep him at Long: step back off the ropes, one jab, the rest is guard
    if (d < 3 && f.free) { const s = stepTo((p) => (dist(p, o) > d ? 10 : 0) + edge(p)); if (s && dist(s, o) > d) return s; }
    if (d === 2 && ok('cross') && r() < 0.5) return { kind: 'card', card: 'cross' };
    if (!f.last && ok('jab')) return { kind: 'card', card: 'jab' };
    if (d === 3 && o.style === 'press' && !f.stance && ok('checkh') && r() < 0.6) return { kind: 'card', card: 'checkh' };
    if (d > 3) { const s = stepTo((p) => -Math.abs(dist(p, o) - 3) * 10 + edge(p)); if (s) return s; }
    return end; }
  if (f.style === 'counter') {   // set the counter for what he does, take a free shot, guard the rest
    if (!f.stance && d <= 3) { const ctr = o.style === 'press' ? 'pullc' : d >= 3 ? 'checkh' : 'slip'; if (ok(ctr)) return { kind: 'card', card: ctr }; }
    if (d > 3) { const s = stepTo((p) => -Math.abs(dist(p, o) - 3) * 10 - Math.abs(p.x - 3) - Math.abs(p.y - 3)); if (s) return s; }
    const h = hit(); if (h && !f.last && r() < 0.6) return { kind: 'card', card: h };
    return end; }
  // pressure: walk him down toward the ropes, then let go
  if (d > 1 && (f.free || d > 2)) { const s = stepTo((p) => -dist(p, o) * 10 - (Math.abs(p.x - 3) + Math.abs(p.y - 3)) + (edge(o) === 0 ? 2 : 0)); if (s && dist(s, o) < d) return s; }
  const h = hit(); if (h) return { kind: 'card', card: h };
  return end; }
export function botTurn(G, r) { const k = G.turn; let n = 0; while (!G.over && G.turn === k && n++ < 12) act(G, botAction(G, r)); if (!G.over && G.turn === k) act(G, { kind: 'end' }); }
