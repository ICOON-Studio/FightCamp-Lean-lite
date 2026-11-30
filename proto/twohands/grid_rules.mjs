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
export const TUNE = { speedCounter: 1, speedStepJab: 1, ctrGuard: 1, slipClose: 0, ctrFree: 0, lock: 1, freePunch: 1, feintShow: 0, lockPunch: 1, firstLess: 0, loserFirst: 1, freeStep: 0, guardZone: 0, outJabSit: 0, jabMove: 0 };
TUNE.freeStep = 1;
TUNE.condition = 1; TUNE.rockMode = 'chin'; TUNE.rockT = 1;   /* S581 ROCK2 ON: a head shot of 4 + ceil(chin / 2) or more rocks him (chin 4 -> 6, 5 -> 7, 7-8 -> 8); 1 action point fewer next turn, half guard. grid_sweep n=20 s11 / s12 worst 7 / 6 (rock off 6 / 5; chin at rockT 0: 12 / 10, Iron 60-62). The rocked man's clinch (rockClinch + clinch): 6 / 8 - OFF */   /* S580 sweep (19,800 bouts, every +-1): Ghost cardio 6 -> 7 best - seeds 9 / 10 / 11 every fighter 45-56 */   /* ON v0.580.8: body work + tired; fair v fair n=20 s9 / s10 every fighter 43-56 (Truck speed 5). Rocked OFF: every version favoured Truck's power (no counters: counters 34-42; dazed: Truck 63) - to redo with chin deciding it */   /* rockMode: 'ap' = dazed, 1 action point fewer on his next turn + half guard; 'noCtr' = no counters + half guard (first try: counter-punchers 34-42, Truck 61-63); 'off' = no rocked */   /* S580 CONDITION (owner: "we need more synergies ... to make it stats change dynamic in the fight", then "build 1-3 and also add icons"): body work takes his legs, fatigue, rocked. OFF until measured */
TUNE.push = 1; TUNE.spin = 1;   /* ON v0.580.11: sweep seeds 9 + 10, both on: every fighter 44-58 (Iron / Truck up) - re-tuned by the next sweep */   /* S580 CLOSE (owner: "what happens when both fighters are in close range and one moves towards the other ?", "how a fighter can get out of the ropes if he is in the corner ?", "yes build push and spin out"): Push = at Close, 1 point + 1 stamina: he goes one tile straight back and you follow (the ropes stop him: pinned; base 8+ holds against a lower base). Spin out = at Close, 2 points + 1 stamina: you swap places - only if your hand & foot speed or flexibility is above his, else he reads it. OFF until measured */
TUNE.clinch = 1; TUNE.clinchAny = 1; TUNE.angle = 1;
TUNE.ap = 5; TUNE.apRamp = 2; TUNE.crossMid = 0; TUNE.outBack = 1;   /* S581 HONEST BOT rebalance: the out-fighter's free step may be a step back, the Cross reaches Long again; Iron power 8 base 7 chin 7, Truck power 8, Silk chin 5 - grid_sweep n=20 fresh seeds 33 / 34 every fighter 42-56 (worst 8 / 6) with the bot breathing and setting counters */
 TUNE.ctrFull = 1; TUNE.ref = 3; TUNE.refStay = 1;   /* S581 owner 'More points' + his ramp idea ('both fighters start with 2 points'): 2, 3, 4, 5 a turn in each round; Cross Mid only, counters cost 2 for everyone, the referee says Box! after 3 turns with no punch (the man who backed off most cannot step away next turn); Iron power 9, Ghost chin 4, Metronome speed 8. grid_sweep n=20 fresh seeds 16 / 17: every fighter 44-57 (worst 7 / 6) */   /* S581 owner: the clinch is a basic action for every boxer - ON, at Close for anyone (clinchAny) */   /* S581: angle ON - grid_sweep n=20 s11 / s12 worst 6 / 5 (base 5 / 5); clinch alone worst 6 / 7 (counters 44-46, out 56-57), with angle 6 / 8: OFF until measured with Rocked. S581 CLOSE2 (owner S580: what happens at Close): clinch = the smothered man ties up, the referee breaks them to Mid (1 point, +1 stamina, his turn ends, rests 1 turn); angle = Take the angle, a step around him at Close (1 point + 1 stamina, needs hand & foot speed at least his): your next punch this turn goes past his guard and his set counter. OFF until measured */
TUNE.body = 1;   /* ON: fair v fair s7 / s8 n=10 every fighter 42-57 (off: 41-56). S580 (owner: 'ok add flexibility, base and skill per discipline'): base 8+ = the ropes give him no +1; flexibility 8+ = his Slip & Cross works at Close too; boxing skill 8+ = a double jab costs no extra point. OFF until measured */   /* S580 ON (owner on Q-356: 'if you think we should hide it do it'): his step is no longer shown - the reader 79-84% -> 58-64% */   /* jabMove (S580, owner: 'maybe try to create cards or create mechanism to fill the imbalances'; real fights: the out-fighter jabs and is gone before the answer - hit and move): out-fighters get Jab & Move */   /* outJabSit (S580): an out-fighter who shows 'sits back' may still throw his Jab (keeps you off while he waits) - the committed out-fighter fell to 10-20% with his step hidden */   /* guardZone (S580, owner: 'have you tried other iterations and ideas from previous versions ?' - cards v3's Tight High Guard): your guard covers the head OR the body, hidden like a counter; a punch to the other zone goes past it; a Feint shows you where his hands are */   /* freeStep (S580, a Q-356 option, OFF): he shows only attacks / sits back; his step he picks on his own turn */   /* loserFirst (S580): a coin picks who opens round 1; after that the loser of the round opens the next (even round: the other man) - blue opened rounds 1 and 3 and won 63-66%; ON: blue 54-55 (s7-9), the round-1 opener 61-64, every style 42-54 but Iron 61-63; firstLess tried first: Iron 68-73, counters 31-38 */   /* firstLess (S580, the noisy fair bot: blue, who moves first in rounds 1 and 3, wins 63-66%): the first mover of each round opens with 1 action point less */   /* lockPunch (S580, PLANT1): the planting point buys PUNCHES only, as the owner's rule says ("+1 action point a turn for punches"); unspent it is lost - before, it became +1 guard every turn, so whoever waited planted blocked more and the pressure man (who must step) sank: Truck 54 -> 31 */   /* feintShow (S580 owner, Q-355: "how about his feints and attacks show up as attacks and opponent has to guess"): a shown "attacks" may be only a Feint; "sits back" never holds a Feint */   /* freePunch (S579 owner: "ok go with step + attack, build it"): he commits to his STEP and to attack / sit back; WHICH punches he picks on his own turn, from where you are then */   /* lock (S579 owner: "a locked in mode where you drop your movement options and can throw more attacks"): Plant your feet - +1 action point a turn while planted; a step frees you (and costs the extra point); his step out of all your punches' reach frees you */   /* S579: ctrGuard ON - fair v fair seeds 7 + 8: counter-punchers 33 -> 38-40, Iron 60 -> 48-50, out 60 */   /* S579 GRIDBAL1 levers for the counter-puncher (31-33% fair v fair): ctrGuard - a set counter also guards 1; slipClose - Slip & Cross reaches Close too; ctrFree - the counter style sets counters for 0 stamina */
TUNE.kd = 0; TUNE.kdUp = 25; TUNE.cornerHeal = 0; TUNE.hpPlus = 8;   /* S582 ON v0.582.4: hpPlus 8 + Iron cardio 5 - grid_sweep n=20 fresh seeds 42 / 43 worst 8 / 6, stoppages 90 -> 67% (hpPlus 6: worst 8 / 9; knockdowns and the corner heal sank Iron and Truck to 18-39) */   /* S582 STOPPAGES (88% on the honest bot): kd = knockdowns he can beat the count from (the next one at 0 ends it), kdUp = % of the max he gets up with, cornerHeal = head back between rounds, hpPlus = head + body health */ TUNE.judgeBusy = 0; TUNE.ctrHold = 0; TUNE.feintRead = 0; TUNE.levels = 0; TUNE.botCtr = 3; TUNE.botBreathe = 1; TUNE.fixLate = 1;   /* S581: fixLate ON (a real bug: the 'too late' counter still landed); the bot breathes and values a set counter - the HONEST instrument (Fable: without them Iron is an 83% fighter in a player's hands) */   /* GRIDIDEAS1 FABLE */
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
  cross:  { n: 'Cross', type: 'A', ap: 2, st: 3, cd: 1, dmg: 4, zone: 'head', get reach() { return TUNE.crossMid ? [2] : [2, 3]; }, kind: 'straight', get t() { return TUNE.crossMid ? 'Mid: your straight power shot. 4 to the head; +1 right after a Jab.' : 'Mid or Long: your long power shot. 4 to the head; +1 right after a Jab.'; } },   /* S581 dedup: was Mid only, the Lead Hook twin */
  lhook:  { n: 'Lead Hook', type: 'A', ap: 2, st: 3, cd: 1, dmg: 3, zone: 'head', reach: [1, 2], kind: 'hook', round: 1, t: 'Close or Mid: it goes round his gloves. 3 to the head, and 1 of his guard does not stop it.' },
  liver:  { n: 'Liver Hook', type: 'A', ap: 2, st: 3, cd: 1, dmg: 3, zone: 'body', reach: [1, 2], kind: 'hook', drain: 1, t: 'Close or Mid. 3 to the body; his most stamina -1.' },
  upper:  { n: 'Uppercut', type: 'A', ap: 2, st: 4, cd: 2, dmg: 5, zone: 'head', reach: [1], kind: 'hook', t: 'Close only. 5 to the head.' },
  slip:   { n: 'Slip & Cross', type: 'C', ap: 2, st: 2, cd: 1, dmg: 4, answers: 'straight', reach: [2, 3], t: 'Set it and wait: the first straight punch (Jab, Body Jab, Cross) he throws at you from Mid or Long misses and you land 4. Anything else: it is wasted. While it is set you also guard 1.' },
  pullc:  { n: 'Pull Counter', type: 'C', ap: 2, st: 2, cd: 1, dmg: 4, answers: 'hook', reach: [1, 2], t: 'Set it and wait: the first hook or uppercut he throws at you misses and you land 4. Anything else: it is wasted. While it is set you also guard 1.' },
  checkh: { n: 'Check Hook', type: 'C', ap: 2, st: 2, cd: 1, dmg: 3, answers: 'step', reach: [2], t: 'Set it and wait: if he steps in to Mid, your hook meets him for 3 and he loses 1 action point. A punch at you: it is wasted. While it is set you also guard 1.' },
  lowkick:{ n: 'Low Kick', type: 'A', ap: 1, st: 1, cd: 0, dmg: 1, zone: 'body', reach: [2], kind: 'kick', heavy: 1, t: 'Mid: it chops his legs. 1 to the body, and his first step next turn costs 1 more action point.' },
  teep:   { n: 'Teep', type: 'A', ap: 1, st: 1, cd: 1, dmg: 1, zone: 'body', reach: [2, 3], kind: 'kick', stop: 1, t: 'Mid or Long. 1 to the body and it stops him: his momentum is gone.' },
  bkick:  { n: 'Body Kick', type: 'A', ap: 2, st: 2, cd: 1, dmg: 4, zone: 'body', reach: [2], kind: 'kick', t: 'Mid. 4 to the body.' },
  hkick:  { n: 'Head Kick', type: 'A', ap: 2, st: 3, cd: 2, dmg: 5, zone: 'head', reach: [2, 3], kind: 'kick', t: 'Mid or Long. 5 to the head.' },
  checkk: { n: 'Check', type: 'C', ap: 2, st: 1, cd: 1, dmg: 2, answers: 'kick', reach: [2, 3], t: 'Set it and wait: the first kick he throws at you is checked on your shin - it does nothing and he takes 2 to the body. Anything else: it is wasted. While it is set you also guard 1.' },
  feint:  { n: 'Feint', type: 'F', ap: 1, st: 1, cd: 1, reach: [1, 2, 3], t: 'Fake a punch to make him react. If he is waiting with a hidden counter, he throws it at nothing: his counter is gone. If not, and his hands are up, his guard drops by 1. Either way you get +1 action point next turn. If he has neither: nothing happens and it costs 1 more stamina.', short: 'kills his counter or -1 guard; +1 AP next turn' },
  guard:  { n: 'Guard', type: 'D', ap: 0, st: 0, cd: 0, t: 'End your turn with your hands up: every action point you did not use blocks 1 of his damage until your next turn (each block costs 1 stamina).' },
  breathe:{ n: 'Breathe', type: 'D', get ap() { return TUNE.breatheAp || 1; }, st: 0, cd: 1, t: '+2 stamina.' },
};
// DISCIPLINES (S580, owner: "what if we make the different kind of fighters to different kind of decks ?" - kickboxer, karate,
// wrestlers, MMA to come): a discipline is a deck of cards on the same rules; a style picks its cards from it (+ signature cards);
// the fighter brings attributes. A new sport = a new entry here (+ cards in CARDS); MMA later = a deck built from several.
export const DISCIPLINES = {
  boxing: { n: 'Boxing', styles: {
    out:     ['jab', 'bjab', 'cross', 'lhook', 'slip', 'checkh', 'feint', 'guard', 'breathe'],
    press:   ['jab', 'cross', 'lhook', 'liver', 'upper', 'pullc', 'feint', 'guard', 'breathe'],
    counter: ['jab', 'cross', 'lhook', 'liver', 'slip', 'pullc', 'checkh', 'feint', 'guard', 'breathe'] },
    signature: {} },   /* S581 dedup: Jab & Move removed (= a Jab + a step) */
  kickboxing: { n: 'Kickboxing', styles: {
    out:   ['jab', 'teep', 'lowkick', 'hkick', 'cross', 'slip', 'checkk', 'feint', 'guard', 'breathe'],   /* S581: + Slip & Cross (Shin 15% without a counter that answers a boxer) */
    press: ['jab', 'cross', 'lhook', 'lowkick', 'bkick', 'upper', 'checkk', 'feint', 'guard', 'breathe'] } },   /* signature cards join a style behind their switch (jabmove: TUNE.jabMove) */
};
const SIG_ON = { jabmove: () => TUNE.jabMove };
const styleDeck = (disc, style) => { const D = DISCIPLINES[disc || 'boxing'], base = D.styles[style], sig = ((D.signature || {})[style] || []).filter((c) => !SIG_ON[c] || SIG_ON[c]()); return sig.length ? [base[0], ...sig, ...base.slice(1)] : base; };
const DECKS = new Proxy({}, { get: (_, style) => styleDeck('boxing', style) });   /* old name kept for speedText */
// the middleweight pool (proto/octagon/fighters_v4.mjs, same names and numbers)
export const POOL = {
  silk:      { n: 'Ray "Silk" Okafor', style: 'out', a: { acc: 8, power: 5, speed: 8, reach: 8, chin: 5, body: 4, cardio: 7, flex: 7, base: 5 }, skill: { boxing: 8 } },
  metronome: { n: 'Diego "The Metronome" Ruiz', style: 'out', a: { acc: 9, power: 4, speed: 8, reach: 9, chin: 5, body: 5, cardio: 7, flex: 6, base: 6 }, skill: { boxing: 8 } },
  iron:      { n: '"Iron" Ike Mbeki', style: 'press', a: { acc: 6, power: 8, speed: 5, reach: 4, chin: 7, body: 7, cardio: 5, flex: 4, base: 7 }, skill: { boxing: 6 } },   /* S580 (owner's attribute idea): cardio 6 -> 5 - noisy fair bot s7/s8 n=10, every fighter 41-56 (Iron 48-49); chin 7 left him 59-63 */
  truck:     { n: 'Tomas "The Truck" Kowal', style: 'press', a: { acc: 5, power: 8, speed: 5, reach: 5, chin: 7, body: 8, cardio: 4, flex: 3, base: 9 }, skill: { boxing: 5 } },   /* S580 (owner: "maybe add attributes (different setups for each fighter)"): speed 4 -> 6 - fair v fair s7/s8 n=10 every fighter 43-60 (Truck 44-46); cardio 7 and reach 8 tried, each put a counter-puncher under 40 */
  ghost:     { n: 'Lin "Ghost" Hayes', style: 'counter', a: { acc: 8, power: 5, speed: 7, reach: 6, chin: 4, body: 5, cardio: 7, flex: 8, base: 5 }, skill: { boxing: 8 } },
  snapshot:  { n: 'Sonny "Snapshot" Vale', style: 'counter', a: { acc: 7, power: 6, speed: 8, reach: 5, chin: 5, body: 5, cardio: 5, flex: 7, base: 6 }, skill: { boxing: 7 } },
};
export const KICK_POOL = {   /* KICKDECK1: joins POOL only with TUNE.kick (grid_sweep kick=1, grid.html ?kick=1) */
  shin: { n: 'Viktor "Shin" Hale', style: 'out', disc: 'kickboxing', a: { acc: 7, power: 6, speed: 7, reach: 8, chin: 5, body: 5, cardio: 7, flex: 7, base: 6 }, skill: { kick: 8 } },
  tide: { n: 'Adrian "Low Tide" Moss', style: 'press', disc: 'kickboxing', a: { acc: 6, power: 8, speed: 5, reach: 5, chin: 7, body: 7, cardio: 5, flex: 5, base: 8 }, skill: { kick: 7 } },
};
export function useKick(on) { for (const [id, P] of Object.entries(KICK_POOL)) { if (on) POOL[id] = P; else delete POOL[id]; } TUNE.kick = on ? 1 : 0; }
export function speedText(f, o) { const g = spd(f) - spd(o), n = `Hand & foot speed ${spd(f)} v ${spd(o)}`;   /* S580 owner: rename it ("isnt it confusing to have spped on the attributes and on the cards ?") */   /* S579: what speed does in THIS bout (short line + the tooltip); the Slip part only when the slower man has that card */
  if (g >= FAST) return { s: `${n}: quicker`, t: `Quicker by 2+: ${DECKS[o.style].includes('slip') ? 'his Slip & Cross is too late for your Jab and Cross, and ' : ''}when he steps closer into your jab range your jab meets him first (1 to the head, once a turn).` };
  if (-g >= FAST) return { s: `${n}: slower`, t: `Slower by 2+: ${DECKS[f.style].includes('slip') ? 'your Slip & Cross is too late for his Jab and Cross, and ' : ''}the first time each turn you step closer into his jab range he lands a quick jab (1 to the head).` };
  return { s: `${n}: even`, t: 'Less than 2 apart: no hand & foot speed edge either way.' }; }
export const STYLE_N = { out: 'Out-fighter', press: 'Pressure', counter: 'Counter-puncher' };
export const PERK = { get out() { return TUNE.outBack ? 'Footwork: your first step each turn is free, around him (keeping the distance) or away from him.' : 'Footwork: your first step around him each turn (keeping the distance) is free.'; }, press: 'Walks him down: your first step toward him each turn is free.', get counter() { return TUNE.ctrFull ? 'Sits and waits: no edge in this version (counters cost 2 points for everyone since v0.581.4).' : 'Sits and waits: setting a counter costs 1 action point, not 2.'; } };

export function newGame(blue, red) {
  const mk = (id, x, y) => { const P = POOL[id], a = P.a; return { id, n: P.n, style: P.style, disc: P.disc || 'boxing', skill: { ...(P.skill || {}) }, a, x, y, headMax: 20 + 2 * a.chin + (TUNE.hpPlus || 0), head: 20 + 2 * a.chin + (TUNE.hpPlus || 0), bodyMax: 12 + 2 * a.body + Math.round((TUNE.hpPlus || 0) / 2), body: 12 + 2 * a.body + Math.round((TUNE.hpPlus || 0) / 2), stMax: 10 + a.cardio, st: 10 + a.cardio, ap: 0, cool: {}, guard: 0, mom: 0, fwd: 0, ctrSeen: 0, stance: null, lead: 0, free: 1, last: null, dealt: 0, gz: 'head' }; };
  const t0 = TUNE.loserFirst ? (Math.random() < 0.5 ? 0 : 1) : 0, G = { f: [mk(blue, 3, 5), mk(red, 3, 2)], turn: t0, first: t0, opener: t0, half: 0, round: 1, score: [0, 0], roundDealt: [0, 0], roundThrown: [0, 0], log: [], over: false, winner: -1, how: '' };
  if (TUNE.loserFirst) say(G, -1, `The coin: ${G.f[t0].n} opens round 1 (after that, the loser of a round opens the next)`);
  startTurn(G); G.f[1].intent = (HOOK.planIntent || planIntent)(G, 1); G.f[1].intent.spot = intentSpot(G, 1); G.f[1].intentStep = 0; G.f[1].intentDone = 0; return G;
}
const say = (G, k, t, secret) => { G.log.push({ k, t, round: G.round, ...(secret ? { secret: 1 } : {}) }); };   /* secret: only the man who did it sees the words (a set counter) */
export const deck = (f) => styleDeck(f.disc, f.style);
const onRopes = (f) => f.x === 0 || f.y === 0 || f.x === N - 1 || f.y === N - 1;
function startTurn(G) { const f = G.f[G.turn]; for (const c of Object.keys(f.cool)) if (--f.cool[c] <= 0) delete f.cool[c]; f.ap = (TUNE.apRamp ? Math.min(apTurn(), TUNE.apRamp + Math.floor(G.half / 2)) : apTurn()) - (f.dazed ? 1 : 0) + (f.lead || 0) + (f.locked ? 1 : 0) - (TUNE.firstLess && G.half % (TURNS * 2) === 0 ? 1 : 0); f.dazed = 0; f.lockAp = f.locked ? 1 : 0; f.lead = 0; f.sawGz = null; f.intentDone = f.intentDone || 0; f.free = 1; f.jabbed = 0; f.last = null; f.lastZone = null; f.angle = 0; f.noBack = f.noBackNext ? 1 : 0; f.noBackNext = 0; f.used = {}; f.stance = null; f.guard = 0;
  f.st = Math.min(f.stMax, f.st + Math.max(0, (f.a.cardio >= 7 ? 2 : 1) - (legs(f) >= 2 ? 1 : 0))); }

// what the active fighter can do now: [{kind, ...}]; why(G, action) says why not ('' = legal)
function stepCost0(G, k, x, y) { const t = TUNE.tiredStep; TUNE.tiredStep = 0; try { return stepCost(G, k, x, y); } finally { TUNE.tiredStep = t; } }
export function stepCost(G, k, x, y) { const f = G.f[k], o = G.f[1 - k], d0 = dist(f, o), d1 = dist({ x, y }, o);
  if (f.noBack && d1 > d0) return 99;
  if (TUNE.tiredStep && tired(f)) { const c0 = stepCost0(G, k, x, y); return c0 + 1; }   /* S581 referee: told to box - no step away this turn */
  if (TUNE.backCost && d1 > d0) return TUNE.backCost + (f.heavyLegs ? 1 : 0);   /* S581 5-point lever: a step away from him costs backCost */
  if (f.heavyLegs) return 2 - (f.free && ((f.style === 'press' && d1 < d0) || (f.style === 'out' && d1 === d0)) ? 1 : 0); if (!f.free) return 1; if (f.style === 'press' && d1 < d0) return 0; if (f.style === 'out' && (d1 === d0 || (TUNE.outBack && d1 > d0))) return 0;   /* S581 outBack: the out-fighter's free step may also be a step back (honest bot: out-fighters 18-34%) */ return 1; }   /* S578 (grid_lines: kiting won 69%): the out-fighter circles for free, backing straight up costs a point */
export function why(G, a) { const k = G.turn, f = G.f[k], o = G.f[1 - k]; if (G.over) return 'the bout is over';
  if (a.kind === 'step') { if (Math.max(Math.abs(a.x - f.x), Math.abs(a.y - f.y)) !== 1) return 'one tile at a time'; if (a.x < 0 || a.y < 0 || a.x >= N || a.y >= N) return 'the ropes'; if (a.x === o.x && a.y === o.y) return 'he is there'; if (stepCost(G, k, a.x, a.y) > f.ap) return 'no action points'; return ''; }
  if (a.kind === 'end') return '';
  if (a.kind === 'gz') return !TUNE.guardZone ? 'not in this version' : a.z === 'head' || a.z === 'body' ? '' : 'head or body';
  if (a.kind === 'push' || a.kind === 'spin') { const on = a.kind === 'push' ? TUNE.push : TUNE.spin, cost = a.kind === 'push' ? 1 : 2; if (!on) return 'not in this version'; if (dist(f, o) !== 1) return 'only at Close'; if (f.locked) return 'your feet are planted'; if (f.ap < cost) return `needs ${cost} action point${cost > 1 ? 's' : ''}`; if (f.st < 1) return 'needs 1 stamina'; return ''; }
  if (a.kind === 'lean') { if (!TUNE.lean) return 'not in this version'; if (dist(f, o) !== 1) return 'only at Close'; if (f.used.lean) return 'once a turn'; if (f.ap < 1) return 'needs 1 action point'; if (f.st < 1) return 'needs 1 stamina'; return ''; }
  if (a.kind === 'clinch') { if (!TUNE.clinch) return 'not in this version'; if (dist(f, o) !== 1) return 'only at Close'; if (f.cool.clinch) return 'the referee just broke you: not again yet'; if (!TUNE.clinchAny && !onRopes(f) && !(o.mom > f.mom) && !(f.rocked && TUNE.rockClinch)) return 'only when he is on top of you (you on the ropes, or he has the momentum)'; if (f.ap < 1) return 'needs 1 action point'; return ''; }
  if (a.kind === 'angle') { if (!TUNE.angle) return 'not in this version'; if (dist(f, o) !== 1) return 'only at Close'; if (f.locked) return 'your feet are planted'; if (f.used.angle) return 'once a turn'; if (f.ap < 1) return 'needs 1 action point'; if (f.st < 1) return 'needs 1 stamina'; if (!angleSpot(G, k)) return 'no room to step around him'; return ''; }
  if (a.kind === 'lock') return !TUNE.lock ? 'not in this version' : f.locked ? 'your feet are already planted' : '';
  const c = CARDS[a.card]; if (!c || !deck(f).includes(a.card)) return 'not your card';
  if (f.cool[a.card]) return `cooling down: back ${f.cool[a.card] === 1 ? 'next turn' : `in ${f.cool[a.card]} turns`}`;
  const ap = apOf(f, a.card), lockLeft = TUNE.lockPunch && c.type !== 'A' ? f.lockAp || 0 : 0; if (ap > f.ap - lockLeft) return lockLeft && ap <= f.ap ? 'the planted point is for punches only' : `needs ${ap} action points`; if (c.st > f.st) return `needs ${c.st} stamina`;
  if (c.type === 'A' || c.type === 'F') { const d = dist(f, o); if (!c.reach.includes(d)) return `he is at ${RANGE(d) === 'far' ? 'out of reach' : RANGE(d)}: needs ${c.reach.map((r) => RANGE(r)).join(' or ')}`; }
  if (c.type === 'C' && f.stance) return 'you already set a counter';
  if (c.type === 'C' && f.rocked && TUNE.rockMode === 'noCtr') return 'rocked: no counters until your turn ends';
  return ''; }
export const apOf = (f, card) => (CARDS[card].type === 'C' && (TUNE.ctrAp1 || (f.style === 'counter' && !TUNE.ctrFull)) ? 1 : CARDS[card].ap) + (CARDS[card].type === 'A' && f.used && f.used[card] && !(TUNE.body && card === 'jab' && skillOf(f, 'boxing') >= 8) ? f.used[card] : 0);
// what his body and skill do in this bout, for his panel (short line + the hover)
export function bodyText(f) { if (!TUNE.body) return []; const out = [];
  if ((f.a.base || 0) >= 8) out.push({ s: `Base ${f.a.base}: holds his ground`, t: 'Base 8+: pinned on the ropes he gives away no extra damage (normally a man on the ropes takes +1).' });
  if ((f.a.flex || 0) >= 8 && deck(f).includes('slip')) out.push({ s: `Flexibility ${f.a.flex}: slips at Close`, t: 'Flexibility 8+: his Slip & Cross also works at Close, not only Mid and Long.' });
  if (skillOf(f, 'boxing') >= 8) out.push({ s: `Boxing skill ${skillOf(f, 'boxing')}: double jab`, t: 'Boxing skill 8+: a second Jab in the same turn costs no extra action point.' });
  return out; }
// CONDITION (S580): his stats as they are NOW. Body work: every 5 damage to the body = speed -1 (max -3), and from 2 his
// stamina comes back 1 slower. Fatigue: stamina under a third = power -1 and speed -1. Rocked: a head punch of 5+ - until
// his own turn ends he cannot set a counter, and the guard he ends that turn with is halved.
const rockAp = () => TUNE.rockMode === 'ap' || TUNE.rockMode === 'chin';
export const rockAt = (f) => (TUNE.rockMode === 'chin' ? 3 + Math.ceil((f.a.chin || 5) / 2) + (TUNE.rockT || 0) : 5);   /* S581 ROCK2: the chin decides how big a shot rocks him */
export const apTurn = () => TUNE.ap || AP;   /* S581 owner: 'More points' (one card a turn felt like the limit) - TUNE.ap overrides AP */
export const accAt = (f, c, d) => (TUNE.acc && c.reach.length > 1 && d === Math.max(...c.reach) ? Math.min(1, 0.5 + 0.05 * (f.a.acc || 7)) : 1);   /* S581 accuracy: edge-of-reach punches */
export const legs = (f) => (TUNE.condition ? Math.min(3, Math.floor((f.bodyMax - f.body) / 5)) : 0);
export const tired = (f) => !!TUNE.condition && f.st < f.stMax / 3;
export const spd = (f) => Math.max(1, f.a.speed - legs(f) - (tired(f) ? 1 : 0));
export const pow = (f) => Math.max(1, f.a.power - (tired(f) ? 1 : 0));
export function conditionTags(f) { if (!TUNE.condition) return []; const out = [], L = legs(f);
  if (L) out.push({ icon: 'legs', s: `Legs going: hand & foot speed -${L}`, t: `Body work: every 5 damage to his body takes 1 off his hand & foot speed (now ${spd(f)} from ${f.a.speed}).${L >= 2 ? ' His stamina also comes back 1 slower each turn.' : ''}` });
  if (tired(f)) out.push({ icon: 'tired', s: 'Tired: power -1, hand & foot speed -1', t: `Stamina under a third (${f.st}/${f.stMax}): heavy arms and slow feet - power ${pow(f)}, hand & foot speed ${spd(f)} until he gets his breath back.` });
  if (f.rocked) out.push({ icon: 'rocked', s: 'Rocked', t: `Hurt by a big head shot: ${rockAp() ? 'his next turn has 1 action point fewer' : 'until his own turn ends he cannot set a counter'}, and the guard he ends that turn with is halved.` });
  return out; }
export const skillOf = (f, disc) => ((f.skill || {})[disc] || 0);   /* S580: how good he is at each discipline, 0-10 */
export const ropesCount = (o) => onRopes(o) && !(TUNE.body && (o.a.base || 0) >= 8);   /* base 8+: he holds his ground on the ropes */   /* S578: the same punch again in one turn costs +1 action point each time (jab, jab = 1 + 2) */

function hurt(G, k, zone, d, what) { const f = G.f[k], o = G.f[1 - k]; if (d <= 0) return; const L0 = legs(f); f[zone] = Math.max(0, f[zone] - d); o.dealt += d; G.roundDealt[1 - k] += d;
  if (TUNE.condition && f[zone] > 0) { if (zone === 'head' && d >= rockAt(f) && !f.rocked && TUNE.rockMode !== 'off') { f.rocked = 1; f.dazed = rockAp() && G.turn !== k ? 1 : 0; G.log.push({ k: 1 - k, t: `${what} ROCKS him: ${rockAp() ? '1 action point fewer next turn' : 'no counters'}, half his guard until his turn ends`, round: G.round }); } if (legs(f) > L0) G.log.push({ k: 1 - k, t: `the body work tells: his legs are going (hand & foot speed ${spd(f)})`, round: G.round }); }
  say(G, 1 - k, `${what} lands ${d} to the ${zone}`); if (f[zone] <= 0 && TUNE.kd && (f.kd || 0) < TUNE.kd) { f.kd = (f.kd || 0) + 1; G.roundKd = G.roundKd || [0, 0]; G.roundKd[k]++; f[zone] = Math.max(1, Math.round(f[zone + 'Max'] * (TUNE.kdUp || 25) / 100)); f.rocked = 1; G.log.push({ k: 1 - k, t: `KNOCKDOWN: ${f.n} is down (${f.kd} of ${TUNE.kd + 1}) - he beats the count, ${zone} ${f[zone]}; that round scores 10-8`, round: G.round }); return; } if (f[zone] <= 0) { G.over = true; G.winner = 1 - k; G.how = zone === 'head' ? 'KO' : 'KO to the body'; say(G, 1 - k, `${o.n} wins by ${G.how}!`); } }

// Jab & Move: a free step that keeps or opens the distance, off the ropes if he can
function stepAway(G, k) { const f = G.f[k], o = G.f[1 - k], d0 = dist(f, o), edge = (p) => Math.min(p.x, p.y, N - 1 - p.x, N - 1 - p.y); let best = null, bs = -1e9;
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const p = { x: f.x + dx, y: f.y + dy }; if ((!dx && !dy) || p.x < 0 || p.y < 0 || p.x >= N || p.y >= N || (p.x === o.x && p.y === o.y)) continue; const dd = dist(p, o); if (dd < d0) continue; const sc = dd * 3 + edge(p); if (sc > bs) { bs = sc; best = p; } }
  if (!best) return; f.x = best.x; f.y = best.y; if (dist(f, o) > d0) f.mom = Math.max(0, f.mom - 1); say(G, k, 'steps off after the jab'); }
export function angleSpot(G, k) { const f = G.f[k], o = G.f[1 - k], edge = (p) => Math.min(p.x, p.y, N - 1 - p.x, N - 1 - p.y); let best = null, bs = -1e9;
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const p = { x: f.x + dx, y: f.y + dy }; if ((!dx && !dy) || p.x < 0 || p.y < 0 || p.x >= N || p.y >= N || (p.x === o.x && p.y === o.y) || dist(p, o) !== 1) continue;
    const side = Math.abs((p.x - o.x) * (f.y - o.y) - (p.y - o.y) * (f.x - o.x)), sc = side * 3 + edge(p); if (sc > bs) { bs = sc; best = p; } }
  return best; }
function referee(G, f) { const o = G.f[1 - G.turn], threw = Object.keys(f.used || {}).some((c) => CARDS[c] && CARDS[c].type === 'A'); G.idle = threw ? 0 : (G.idle || 0) + 1;
  if (G.idle < TUNE.ref) return; G.idle = 0; const run = (f.backs || 0) >= (o.backs || 0) ? f : o; f.backs = 0; o.backs = 0;
  if (!TUNE.refStay) { const blue = G.f[0], red = G.f[1]; blue.x = 3; blue.y = 4; red.x = 3; red.y = 2; blue.mom = 0; red.mom = 0; } run.noBackNext = 1;   /* refStay: 'Box!' where they stand - only the runner's step away is banned */
  say(G, -1, `The referee: 'Box!'${TUNE.refStay ? '' : ' - back to the middle at Mid'}; ${run.n} backed off most: no step away on his next turn`); }
function refBreak(G, k) { const f = G.f[k], o = G.f[1 - k]; for (const [m, s] of [[f, o], [o, f]]) { let best = null, bs = -1e9;   /* the clincher steps back first; on the ropes the other man does */
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const p = { x: m.x + dx, y: m.y + dy }; if (p.x < 0 || p.y < 0 || p.x >= N || p.y >= N || dist(p, s) !== 2) continue; const sc = Math.min(p.x, p.y, N - 1 - p.x, N - 1 - p.y); if (sc > bs) { bs = sc; best = p; } }
    if (best) { m.x = best.x; m.y = best.y; return; } } }
// do one action for the active fighter; returns the new log lines
export function act(G, a) { const e = why(G, a); if (e) return [{ k: G.turn, t: `cannot: ${e}` }]; const n0 = G.log.length, k = G.turn, f = G.f[k], o = G.f[1 - k];
  if (a.kind === 'card' && CARDS[a.card].move && !a.inner) { act(G, { ...a, inner: 1 }); if (!G.over && G.turn === k) stepAway(G, k); return G.log.slice(n0); }
  if (a.kind === 'end') { endTurn(G); return G.log.slice(n0); }
  if (a.kind === 'gz') { f.gz = a.z; say(G, k, `keeps his hands ${a.z === 'head' ? 'high (head)' : 'low (body)'}`, 1); return G.log.slice(n0); }
  if (a.kind === 'push') { f.ap -= 1; f.st -= 1; const dx = Math.sign(o.x - f.x), dy = Math.sign(o.y - f.y), t = { x: o.x + dx, y: o.y + dy };
    if (TUNE.body && (o.a.base || 0) >= 8 && (f.a.base || 0) < o.a.base) { say(G, k, `pushes - he holds his ground (base ${o.a.base})`); return G.log.slice(n0); }
    if (t.x < 0 || t.y < 0 || t.x >= N || t.y >= N) { say(G, k, 'pushes him into the ropes: he is pinned there'); return G.log.slice(n0); }
    const was = { x: o.x, y: o.y }; o.x = t.x; o.y = t.y; f.x = was.x; f.y = was.y; f.mom = Math.min(3, f.mom + 1); o.mom = 0; say(G, k, `walks him back${onRopes(o) ? ' onto the ropes' : ''}`); return G.log.slice(n0); }
  if (a.kind === 'spin') { f.ap -= 2; f.st -= 1;
    if (!(spd(f) > spd(o) || (f.a.flex || 0) > (o.a.flex || 0))) { say(G, k, `tries to spin out - he reads it (hand & foot speed ${spd(f)} v ${spd(o)}, flexibility ${f.a.flex || 0} v ${o.a.flex || 0})`); return G.log.slice(n0); }
    const was = { x: f.x, y: f.y }; f.x = o.x; f.y = o.y; o.x = was.x; o.y = was.y; o.mom = 0; if (o.locked) { o.locked = 0; } say(G, k, `spins out - now HE has the ropes${onRopes(o) ? '' : ' behind him'}`); return G.log.slice(n0); }
  if (a.kind === 'lean') { f.ap -= 1; f.st -= 1; f.used.lean = 1; o.st = Math.max(0, o.st - 2); o.noBackNext = 1; say(G, k, 'leans on him: he carries your weight (-2 stamina) and cannot step away on his next turn'); return G.log.slice(n0); }
  if (a.kind === 'clinch') { f.ap -= 1; f.st = Math.min(f.stMax, f.st + 1); f.cool.clinch = 2; o.mom = 0; f.mom = 0; o.stance = null; if (f.locked) f.locked = 0; refBreak(G, k); say(G, k, 'ties him up (+1 stamina) - the referee breaks them to Mid'); endTurn(G); return G.log.slice(n0); }
  if (a.kind === 'angle') { f.ap -= 1; f.st -= 1; f.used.angle = 1;
    if (spd(f) < spd(o)) { say(G, k, `tries to take the angle - he turns with him (hand & foot speed ${spd(f)} v ${spd(o)})`); return G.log.slice(n0); }
    const p = angleSpot(G, k); f.x = p.x; f.y = p.y; f.angle = 1; say(G, k, 'takes the angle: his next punch goes past the guard and any counter'); return G.log.slice(n0); }
  if (a.kind === 'lock') { f.locked = 1; say(G, k, 'plants his feet: +1 action point a turn for punches until he steps'); return G.log.slice(n0); }
  if (a.kind === 'step') { if (f.locked) { f.locked = 0; f.ap = Math.max(0, f.ap - (f.lockAp || 0)); f.lockAp = 0; say(G, k, 'moves his feet: no longer planted'); if (why(G, a)) return G.log.slice(n0); } const d0 = dist(f, o); const cost = stepCost(G, k, a.x, a.y); f.ap -= cost; if (cost === 0) f.free = 0;
    f.heavyLegs = 0; f.x = a.x; f.y = a.y; f.angle = 0; const d1 = dist(f, o); if (d1 > d0) f.backs = (f.backs || 0) + 1; if (d1 < d0) f.fwd++; f.mom = Math.max(0, Math.min(3, f.mom + (d1 < d0 ? 1 : d1 > d0 ? -1 : 0)));
    if (o.stance && o.stance.card === 'checkh' && d0 > 2 && d1 === 2) { o.ctrSeen++; const c = CARDS.checkh; say(G, 1 - k, `${c.n} meets him stepping in`); o.stance = null; o.lead = 1; f.ap = Math.max(0, f.ap - 1); f.mom = 0; hurt(G, k, 'head', c.dmg + (pow(o) >= 8 ? 1 : 0), c.n); }
    if (TUNE.speedStepJab && !G.over && d1 < d0 && d1 >= 2 && d1 <= 3 && !f.jabbed && spd(o) - spd(f) >= FAST) { f.jabbed = 1; say(G, 1 - k, `quicker (hand & foot speed ${spd(o)} v ${spd(f)}): beats him to it with a jab as he steps in`); hurt(G, k, 'head', 1, 'The quick jab'); }
    if (o.locked && !deck(o).some((c) => CARDS[c].type === 'A' && CARDS[c].reach.includes(d1))) { o.locked = 0; say(G, 1 - k, 'he is out of reach: your feet are free again'); }
    return G.log.slice(n0); }
  const c = CARDS[a.card], cost = apOf(f, a.card); if (TUNE.lockPunch && c.type === 'A' && f.lockAp) f.lockAp = Math.max(0, f.lockAp - cost); f.ap -= cost; f.st -= (TUNE.ctrFree && c.type === 'C' && f.style === 'counter' ? 0 : c.st); f.used[a.card] = (f.used[a.card] || 0) + 1; if (c.cd) f.cool[a.card] = c.cd + 1;
  if (c.type === 'D') { if (a.card === 'breathe') { f.st = Math.min(f.stMax, f.st + 2); say(G, k, 'breathes: +2 stamina'); } else endTurn(G); return G.log.slice(n0); }
  if (c.type === 'C') { f.stance = { card: a.card }; say(G, k, `sets ${c.n}`, 1); return G.log.slice(n0); }
  if (c.type === 'F') { if (o.stance) { say(G, k, `Feint: it breaks his ${CARDS[o.stance.card].n} - you take the Lead`); o.stance = null; f.lead = 1; } else if (o.guard > 0) { o.guard = Math.max(0, o.guard - 1); if (TUNE.guardZone) f.sawGz = o.gz; say(G, k, `Feint: his hands come down - he now blocks ${o.guard}${TUNE.guardZone ? `, and you see they guard his ${o.gz}` : ''}${TUNE.feintRead ? '' : '; +1 action point next turn'}`); if (!TUNE.feintRead) f.lead = 1; } else { f.st = Math.max(0, f.st - 1); say(G, k, 'Feint: nothing there - wasted (-1 stamina)'); } return G.log.slice(n0); }
  // an attack
  const d = dist(f, o); let dmg = c.dmg + (a.card === 'jab' && d === 3 && f.a.reach < 8 ? -1 : 0) + Math.max(a.card === 'cross' && f.last === 'jab' ? 1 : 0, f.mom >= 2 ? 1 : 0, c.ap >= 2 && pow(f) >= 8 ? 1 : 0, ropesCount(o) ? 1 : 0);   /* one bonus at most (our engine's capOne): the jab-cross chain, momentum 2+, power 8+ on a power punch, him on the ropes */
  if (accAt(f, c, d) < 1 && Math.random() >= accAt(f, c, d)) { f.last = a.card; say(G, k, `the ${c.n} at full stretch misses (accuracy ${f.a.acc || 7})`); return G.log.slice(n0); }
  f.last = a.card; G.roundThrown[k]++; const ang = f.angle ? (f.angle = 0, 1) : 0, st = ang ? null : o.stance; if (ang) say(G, k, `from the angle: the ${c.n} comes where he is not looking`);
  if (st && TUNE.speedCounter && c.kind === 'straight' && CARDS[st.card].answers === 'straight' && spd(f) - spd(o) >= FAST) { o.ctrSeen++; say(G, k, `too quick (hand & foot speed ${spd(f)} v ${spd(o)}): his ${CARDS[st.card].n} is too late`); o.stance = null; if (TUNE.fixLate) { /* st stays truthy below */ } }
  if (st && (!TUNE.fixLate || o.stance) && CARDS[st.card].answers === c.kind && (CARDS[st.card].reach.includes(d) || ((TUNE.slipClose || (TUNE.body && (o.a.flex || 0) >= 8)) && st.card === 'slip' && d === 1))) { const cc = CARDS[st.card]; o.stance = null; o.ctrSeen++; say(G, 1 - k, `${cc.n} reads the ${c.n}: it misses`); o.lead = TUNE.ctrPerk === 2 && o.style === 'counter' ? 2 : 1; const cd = cc.dmg + (f.mom >= 2 ? 1 : 0) + (pow(o) >= 8 ? 1 : 0); f.mom = 0; hurt(G, k, 'head', cd, cc.n); return G.log.slice(n0); }
  if (st && o.stance && !TUNE.ctrHold) { o.ctrSeen++; say(G, 1 - k, `${CARDS[st.card].n} does not answer a ${c.n} - wasted`); o.stance = null; }
  if (TUNE.guardZone && o.guard > 0 && o.gz !== c.zone) say(G, k, `the ${c.n} goes ${c.zone === 'body' ? 'under' : 'over'} his guard`);
  const past = (c.round ? 1 : 0) + (TUNE.levels && f.lastZone && f.lastZone !== c.zone ? 1 : 0); if (past > (c.round ? 1 : 0) && o.guard > 0 && !ang) say(G, k, `changes level: the ${c.n} finds the gap (1 of his guard does not stop it)`); f.lastZone = c.zone;
  if (!ang && o.guard > past && !(TUNE.guardZone && o.gz !== c.zone)) { const b = Math.min(o.guard - past, dmg); o.guard -= b; dmg -= b; o.st = Math.max(0, o.st - 1); say(G, 1 - k, `guard takes ${b} off the ${c.n}`); if (!dmg) return G.log.slice(n0); }
  hurt(G, 1 - k, c.zone, dmg, c.n); if (c.heavy && !G.over) { o.heavyLegs = 1; say(G, k, 'his lead leg is heavy: his first step next turn costs 1 more'); } if (c.stop && !G.over) { o.mom = 0; say(G, k, 'the Teep stops him in his tracks'); } if (c.drain && !G.over) { o.stMax = Math.max(4, o.stMax - 1); o.st = Math.min(o.st, o.stMax); }
  return G.log.slice(n0); }

function endTurn(G) { if (G.over) return; { const f = G.f[G.turn]; f.heavyLegs = 0; f.noBack = 0; if (TUNE.ref) referee(G, f); f.guard = Math.min(TUNE.guardCap || 99, Math.floor(Math.max(0, f.ap - (TUNE.lockPunch ? f.lockAp || 0 : 0)) / (TUNE.guardPer || 1))) + (TUNE.ctrGuard && f.stance ? (TUNE.ctrPerk === 1 && f.style === 'counter' ? 2 : 1) : 0);   /* S581 guardCap: with more points, unused ones block at most guardCap */ if (f.rocked) { f.guard = Math.floor(f.guard / 2); f.rocked = 0; }   /* S578: 1 per unused point (2 made every bout go the distance once intents came in) */ if (f.guard) say(G, G.turn, `hands up: blocks ${f.guard}`); f.intent = (HOOK.planIntent || planIntent)(G, G.turn); f.intent.spot = intentSpot(G, G.turn); f.intentStep = 0; f.intentDone = 0; }   /* the shown tile is where he goes: honest even if you move */ G.turn = 1 - G.turn; G.half++;
  if (G.half >= TURNS * 2) { const r = G.roundDealt; let w = r[0] === r[1] ? -1 : r[0] > r[1] ? 0 : 1, eye = '';
    if (TUNE.judgeBusy && Math.abs(r[0] - r[1]) < TUNE.judgeBusy) { const th = G.roundThrown, fw = [G.f[0].fwd, G.f[1].fwd], w2 = th[0] !== th[1] ? (th[0] > th[1] ? 0 : 1) : fw[0] !== fw[1] ? (fw[0] > fw[1] ? 0 : 1) : w; if (w2 >= 0) { eye = ` - close: the judges give it to the busier man (${th[0]}-${th[1]} punches thrown)`; w = w2; } }
    G.roundThrown = [0, 0]; G.roundLoser = w < 0 ? -1 : 1 - w;   /* (S578: a ring-generalship tiebreak was tried and dropped - it made feint spam win 53%) */ if (w >= 0) { G.score[w] += 10; G.score[1 - w] += 9; } else { G.score[0] += 10; G.score[1] += 10; } if (G.roundKd) { G.score[0] -= G.roundKd[0]; G.score[1] -= G.roundKd[1]; G.roundKd = [0, 0]; }   /* S582 kd: each knockdown takes 1 more point off the downed man's round */
    say(G, -1, `Round ${G.round} to ${w < 0 ? 'nobody (even)' : G.f[w].n} (${r[0]}-${r[1]} landed${eye})`); G.roundDealt = [0, 0]; G.half = 0;
    if (G.round >= ROUNDS) { G.over = true; G.winner = G.score[0] === G.score[1] ? -1 : G.score[0] > G.score[1] ? 0 : 1; G.how = 'the judges'; say(G, -1, G.winner < 0 ? `A draw ${G.score[0]}-${G.score[1]}` : `${G.f[G.winner].n} wins on the judges ${Math.max(...G.score)}-${Math.min(...G.score)}`); return; }
    G.round++; for (const f of G.f) { f.rocked = 0; f.locked = 0; f.fwd = 0; f.cool = {}; f.mom = 0; f.st = Math.min(f.stMax, f.st + 4); f.stance = null; if (TUNE.cornerHeal) f.head = Math.min(f.headMax, f.head + TUNE.cornerHeal); } G.f[0].x = 3; G.f[0].y = 5; G.f[1].x = 3; G.f[1].y = 2; G.turn = TUNE.loserFirst ? (G.opener = G.roundLoser >= 0 ? G.roundLoser : 1 - G.opener) : (G.round + 1) % 2; say(G, -1, `Round ${G.round}: back to the middle${TUNE.loserFirst ? ` - ${G.f[G.turn].n} opens` : ''}`); }
  if (!G.holdStart) startTurn(G); }   /* SIMGRID1: the exchange starts both men itself */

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
  const left = apTurn() - stepAp - CARDS[it.act].ap, two = ['jab', 'cross', 'lhook', 'liver', 'bjab'].find((c) => (c !== it.act || c === 'jab') && deck(f).includes(c) && (f.cool[c] || 0) <= 1 && CARDS[c].ap + (c === it.act ? 1 : 0) <= left && CARDS[c].reach.includes(dd) && CARDS[c].st + CARDS[it.act].st <= f.st + 1);
  return two ? { ...it, act2: two } : it; }
export function intentSpot(G, k) { const f = G.f[k], o = G.f[1 - k], it = f.intent; if (!it || it.move === 'stay') return { x: f.x, y: f.y }; if (it.spot) return it.spot; return nearStep(f, o, it.move === 'in' ? -1 : 1); }
export function intentTiles(G, k) { const f = G.f[k], it = f.intent; if (!it || !CARDS[it.act]) return []; const sp = intentSpot(G, k), out = [];
  const reach = [it.act, it.act2].filter((c) => CARDS[c]).flatMap((c) => CARDS[c].reach);   /* S579: both shown punches (the second's reach was missing) */
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (reach.includes(dist({ x, y }, sp)) && !(x === sp.x && y === sp.y)) out.push({ x, y }); return out; }
export const intentText = (it) => (!it ? '' : TUNE.freePunch && TUNE.freeStep ? `${CARDS[it.act] ? 'attacks' : 'sits back (a guard, or a counter you cannot see)'} - where he steps you will see on his turn` : TUNE.freePunch ? `${{ in: 'steps in', out: 'steps back', stay: 'stays' }[it.move]}, then ${CARDS[it.act] ? 'attacks' : 'sits back (a guard, or a counter you cannot see)'}` : `${{ in: 'steps in', out: 'steps back', stay: 'stays' }[it.move]}, then ${CARDS[it.act] ? [it.act, it.act2].filter(Boolean).map((c) => `${CARDS[c].n} (${CARDS[c].kind === 'hook' ? 'hook' : 'straight'}, ${CARDS[c].zone})`).join(' + ') : 'sits back (a guard, or a counter you cannot see)'}`);
// ---- the bot (one action at a time; a greybox opponent that fights its style, not a balanced one) ----
export function botAction(G, r = Math.random) { const k = G.turn, f = G.f[k], o = G.f[1 - k], d = dist(f, o), dk = deck(f);
  const ok = (card) => !why(G, { kind: 'card', card }), end = { kind: 'end' };
  if (HOOK.freeTurn && f.freeMark === `${G.round}.${G.half}`) return HOOK.freeTurn(G, f.freeMust);   /* S580 BUG FIX: the rest of his own planned turn - before, after his first card intentDone ended the turn: since v0.579.11 the thinking opponent threw ONE card a turn */
  if (f.intent && !f.intentDone && f.intent.second && f.last) { f.intentDone = 1; const c2 = f.intent.act2; return ok(c2) ? { kind: 'card', card: c2 } : end; }
  if (f.intent && !f.intentDone) { const it = f.intent;   /* he does what he showed */
    if (it.move !== 'stay' && !f.intentStep && !(TUNE.freeStep && HOOK.freeTurn)) { f.intentStep = 1; const p = it.spot || nearStep(f, o, it.move === 'in' ? -1 : 1); if ((p.x !== f.x || p.y !== f.y) && !why(G, { kind: 'step', x: p.x, y: p.y })) return { kind: 'step', x: p.x, y: p.y }; }
    if (TUNE.freePunch && HOOK.freeTurn) { f.intentDone = 1; f.freeMark = `${G.round}.${G.half}`; f.freeMust = CARDS[it.act] ? 'attack' : 'sit'; return HOOK.freeTurn(G, f.freeMust); }   /* a thinking opponent plans his own turn after the shown step (grid_bots fairCards) */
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

export const ENGINE = { startTurn: (G) => startTurn(G) };   /* S581 SIMGRID1: the both-plan-at-once mode starts the second man too */
