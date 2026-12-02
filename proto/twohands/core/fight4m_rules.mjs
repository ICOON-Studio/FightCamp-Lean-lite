// FIGHT4M rules (S591, TASK FIGHT4MMA0) - the open exchange of fight4 with KICKS, the LEGS bar, the CLINCH as a place, the
// GROUND and SUBMISSIONS. Owner S591: "fight is not that bad , but i want to see it with kicks and wrestle and submisions".
// Map: ops/research/FIGHT4MMA_MAP_S591.md. A copy of fight4_rules.mjs (S591, v0.591.10) at the switches that are ON there,
// with the OFF switches stripped; nothing is imported from fight4 (its rules change daily). Every new rule is a TUNE switch:
// kicks 1 = step A (kicks, legs, check / catch / step in), grapple 1 = step B (takedowns, sprawl, clinch place, ground, holds).
// Phases as fight4: 'lead' -> setLead(plan) -> 'answer' -> setAnswer(ans) -> [ 'react' -> react(choice) ] -> 'lead' ... until G.over.
// One shape in all three places: the leader shows his FIRST card and how many follow, the other man answers what he sees.
export const RING = 9, START_X = [3, 6];
export const RANGE_N = ['', 'Close', 'Mid', 'Long', 'Out of reach'];
export const RUNG_N = ['Guard', 'Side', 'Mount'];
export const CRIT_MUL = [0, 1.5, 1.75, 2], CHIP = [0, 1, 2, 4];
const S = ['stand'], SC = ['stand', 'clinch'];
export const CARDS = {
  // punches (fight4's numbers); hooks, uppercut and body hook also work in the clinch (dirty boxing)
  jab:    { n: 'Jab', cost: 1, w: 1, reach: [1, 2], dmg: 3, hit: 84, crit: 5, line: 'straight', zone: 'head', at: S, jab: 1 },
  bjab:   { n: 'Body Jab', cost: 1, w: 1, reach: [1, 2], dmg: 2, hit: 84, crit: 5, line: 'straight', zone: 'body', at: S },
  cross:  { n: 'Cross', cost: 2, w: 2, reach: [1, 2], dmg: 5, hit: 74, crit: 10, line: 'straight', zone: 'head', at: S },
  hook:   { n: 'Left Hook', cost: 2, w: 2, reach: [1], dmg: 7, hit: 70, crit: 15, line: 'hook', zone: 'head', at: SC },
  over:   { n: 'Overhand', cost: 3, w: 3, reach: [1, 2], dmg: 9, hit: 62, crit: 20, line: 'hook', zone: 'head', at: S },
  upper:  { n: 'Uppercut', cost: 3, w: 3, reach: [1], dmg: 9, hit: 66, crit: 20, line: 'up', zone: 'head', at: SC },
  bhook:  { n: 'Left Body Hook', cost: 2, w: 2, reach: [1], dmg: 5, hit: 72, crit: 15, line: 'hook', zone: 'body', at: SC },
  // KICKS (step A): they reach Mid and Long - a kick outreaches a punch; at Close (he stepped in) they are jammed
  lowk:   { n: 'Low Kick', cost: 2, w: 2, reach: [2, 3], dmg: 5, hit: 78, crit: 10, line: 'kick', zone: 'legs', at: S, sw: 'kicks' },
  bodyk:  { n: 'Body Kick', cost: 2, w: 2, reach: [2, 3], dmg: 6, hit: 70, crit: 12, line: 'kick', zone: 'body', at: S, sw: 'kicks' },
  headk:  { n: 'Head Kick', cost: 3, w: 3, reach: [2, 3], dmg: 10, hit: 56, crit: 22, line: 'kick', zone: 'head', at: S, sw: 'kicks' },
  teep:   { n: 'Teep', cost: 1, w: 1, reach: [2, 3], dmg: 2, hit: 82, crit: 4, line: 'kick', zone: 'body', at: S, sw: 'kicks', push: 1 },
  knee:   { n: 'Knee', cost: 2, w: 2, reach: [1], dmg: 6, hit: 74, crit: 12, line: 'knee', zone: 'body', at: SC, sw: 'kicks' },
  hknee:  { n: 'Knee to the Head', cost: 3, w: 3, reach: [1], dmg: 9, hit: 58, crit: 20, line: 'knee', zone: 'head', at: ['clinch'], sw: 'grapple' },
  elbow:  { n: 'Elbow', cost: 2, w: 2, reach: [1], dmg: 5, hit: 70, crit: 18, line: 'elbow', zone: 'head', at: ['clinch', 'top'], sw: 'grapple', r: [1, 2] },
  // WRESTLING (step B): a grapple card ends the combination - strikes may come before it, never after
  shot:   { n: 'Takedown', cost: 3, g: 'shot', reach: [1, 2], base: 50, at: S, sw: 'grapple', sk: 'wrestle' },
  tie:    { n: 'Tie Up', cost: 1, g: 'tie', reach: [1], base: 75, at: S, sw: 'grapple', sk: 'wrestle' },
  trip:   { n: 'Trip', cost: 2, g: 'trip', base: 55, at: ['clinch'], sw: 'grapple', sk: 'wrestle' },
  out:    { n: 'Step Out', cost: 1, g: 'out', base: 80, at: ['clinch'], sw: 'grapple', sk: 'wrestle' },
  pull:   { n: 'Pull Guard', cost: 1, g: 'pull', reach: [1, 2], base: 85, at: SC, sw: 'grapple', sk: 'bjj' },
  // THE GROUND: the top man's cards, then the bottom man's. r = the rungs it works from (0 Guard, 1 Side, 2 Mount)
  gpunch: { n: 'Ground Punch', cost: 1, w: 2, dmg: 4, hit: 72, crit: 12, line: 'gnp', zone: 'head', at: ['top'], sw: 'grapple' },
  pass:   { n: 'Pass', cost: 2, g: 'pass', base: 45, at: ['top'], r: [0, 1], sw: 'grapple', sk: 'bjj' },
  tsub:   { n: 'Arm Lock', cost: 2, g: 'sub', base: 40, at: ['top'], r: [1, 2], sw: 'grapple', sk: 'bjj' },
  rise:   { n: 'Stand Up', cost: 1, g: 'rise', base: 95, at: ['top'], sw: 'grapple', sk: 'wrestle' },
  bpunch: { n: 'Punch from Below', cost: 1, w: 1, dmg: 2, hit: 70, crit: 5, line: 'gnp', zone: 'head', at: ['bot'], sw: 'grapple' },
  sweep:  { n: 'Sweep', cost: 2, g: 'sweep', base: 35, at: ['bot'], r: [0], sw: 'grapple', sk: 'bjj' },
  gsub:   { n: 'Triangle', cost: 2, g: 'sub', base: 40, at: ['bot'], r: [0], sw: 'grapple', sk: 'bjj' },
  esc:    { n: 'Get Up', cost: 2, g: 'esc', base: 42, at: ['bot'], sw: 'grapple', sk: 'wrestle' },
  // THE HOLD: the man who has it squeezes (or leads nothing: he lets go); the man caught answers
  squeeze:{ n: 'Squeeze', cost: 2, g: 'squeeze', base: 55, at: ['hold'], sw: 'grapple', sk: 'bjj' },
};
export const BASICS = ['jab', 'bjab', 'cross', 'hook', 'lowk', 'bodyk', 'teep', 'knee', 'shot', 'tie', 'trip', 'out', 'pull', 'gpunch', 'pass', 'tsub', 'rise', 'bpunch', 'sweep', 'gsub', 'esc', 'squeeze'];
export const STYLES = { box: ['over', 'upper', 'bhook'], kick: ['headk', 'hknee', 'elbow'], wrest: ['elbow', 'upper'], sub: ['hknee'] };
/* ON since S591 R6 (ops/research/s591_fight4m, docs/FIGHT4MMA0_RESULT.md): hp 100 (was fight4's 80), grd0 30, standQ 3, jamCounter, pullLead, shootAns, stallPt, gBreath 0, lowMid, Triangle base 40, the kicker's wrestling and jiu-jitsu 4, clinchMax 4. OFF: pullPt (R3: it stopped the submission man pulling at all). */
export const TUNE = {
  rounds: 3, exch: 10, comboMax: 3, gComboMax: 2,
  hp: 100, bp: 35, st0: 10, stCardio: 3, stBack: 1, stRoundC: 2, tired: 3, tiredHit: 15,
  gmax: 6, regen: 2, breakBack: 3, blockTax: 1, hurt: 0.5,
  block0: 70, blockD: 3, slip0: 30, slipD: 4, back0: 46, backS: 3, clinch: 80, clinchCost: 2, clinchBack: 2, coverPen: 10,
  spdHit: 3, timCrit: 3, chinCrit: 2,
  cJab: 10, cBody: 10, cCounter: 15, cHurt: 10, cGassed: 10, cRopes: 10, cTrade: 15, cBroken: 10, cWrong: 10, cPress: 10,
  wrongDmg: 2, pressCost: 1, bank: 1, breathe: 4, judge: 2, kdWin: 3, kdChin: 12, counterW: 2, counterMinW: 1, tie: 1, heavyMiss: 1,
  sweet: 10, smother: 10, leadGuard: 1, guardCost: 1, guardP: 2, moves: 2, seqMax: 4, slipEnd: 1, corner: 1, cornerSt: 4, cornerBody: 5, cornerHead: 5,
  /* STEP A - KICKS (kicks 0 = fight4's boxing with the four styles' punches only) */
  kicks: 1,
  lp: 14,        // LEGS bar = 20 + 2 x legs + lp; at 0 he cannot stand: the bout is stopped ('legs')
  kickSk: 3,     // a kick's hit +kickSk for each point of kick skill over 5 (under 5: worse)
  legHit: 10,    // hurt legs (half the bar): his own kicks hit legHit worse, his steps (step back, step in) legStep worse
  legStep: 15, stepFloor: 30,   // cap on the leg loop: a step never under stepFloor %
  checkBack: 2,  // a checked low kick costs the KICKER checkBack of his own legs (cap on the leg loop)
  check0: 40, checkD: 5,        // Check (block low): 40 + 5 x kick skill
  catch0: 14, catchD: 5,        // Catch: 14 + 5 x wrestle, against a body kick or a teep; reaching for a head kick = he moved into it
  kickLast: 1,
  lowMid: 1,     // R6: the low kick reaches Mid only (the shortest kick: it comes at the end of the punches, as Dutch kickboxing throws it); teep, body and head kick keep Long   // a kick ends the combination (the kicking leg has to come down first); 0 = kicks anywhere in it
  jamDmg: 1,
  jamCounter: 1, // R3: a kick jammed by Step in is a stopped kick: he is inside - the counter window opens and the lead goes to him (Dutch kickboxing: step in on the kick and cross)     // a kick thrown at Close (he stepped in) is jammed: jamDmg, no crit, no point
  /* STEP B - WRESTLING, GROUND, HOLDS (grapple 0 = no grapple card, the clinch is fight4's: the referee breaks it at once) */
  grapple: 1,
  gSk: 5,        // a grapple card: base + gSk x (his skill - the other man's skill)
  grd0: 30, grdD: 5, grdA: 3,   // Defend (Sprawl / Base / Frame / Posture / Hold on): grd0 + grdD x his skill - grdA x (attacker skill - 5)
  sprawlCost: 2, stuffCost: 2,  // a sprawl costs 2; a stuffed shot costs the shooter stuffCost more
  hiGuard: 10,   // a shot into a man blocking high (his hands are up): +hiGuard
  clinchMax: 4,  // the referee breaks a clinch after clinchMax exchanges in it (4 since S591 finalC: standing 68-69% of exchanges, every style 42-57; 3 left standing at 70-72%)
  dirty: 5,      // punches in the clinch hit dirty worse
  rungDmg: [0.7, 1, 1.3], rungHit: [-8, 0, 8],   // the top man's strikes by rung
  topCost: 1,    // the top man pays topCost stamina an exchange to hold the position (cap on the top loop)
  standQ: 3,     // the referee stands them up after standQ quiet ground exchanges in a row (no medium strike landed, no grapple card worked)
  ctrlPt: 1, tdPt: 2, passPt: 1, holdPt: 1,   // the judges: an exchange on top scores ctrlPt; a takedown or sweep tdPt, a pass passPt, a hold put on holdPt
  lock0: 1, tapAt: 3, squeezeDrain: 1,   // a hold starts at lock0 (a crit: +1), taps at tapAt; a squeeze that works costs the caught man squeezeDrain stamina
  escHold0: 28, escHoldL: 9, escHoldD: 5, // Escape from a hold: escHold0 + escHoldD x (his bjj - the holder's) - escHoldL x lock, +10 if he has more stamina
  kdFollow: 1,   // a knockdown: the man who scored it may follow him down (Side) or let him up
  guilt: 30,
  pullPt: 0,
  pullLead: 1,   // R4: after Pull Guard the man on TOP has the lead (he chooses first: engage or Stand Up)
  shootAns: 1,   // R4: the takedown as an ANSWER (brief): he shoots under the first strike (3 stamina, Close or Mid); +shootKick against a kick (he is on one leg), +shootHeavy against a heavy punch; a miss eats the rest of the combination with the wrong-read crit
  shootKick: 15, shootHeavy: 5,     // R3: Pull Guard hands the judges a point to the other man (ADCC takes a point for pulling; MMA judges score the man on top)
  stallPt: 1,    // R2: a man who leads NOTHING on the ground hands the judges a point to the other man (Unified rules reward the active man; the referee warns for stalling)
  gBreath: 0,    // R2: 0 = no breath on the ground (a man underneath or on top cannot rest there: leading nothing gives no stamina)     // a stuffed shot: the sprawler's guillotine = guilt + 6 x (his bjj - the shooter's)
};
export const POOL = {
  hands: { n: 'Hands', style: 'box',   a: { power: 7, speed: 7, timing: 7, defence: 7, chin: 6, body: 6, cardio: 6, kick: 2, wrestle: 4, bjj: 2, legs: 4 } },
  blade: { n: 'Blade', style: 'kick',  a: { power: 6, speed: 6, timing: 6, defence: 6, chin: 6, body: 6, cardio: 6, kick: 8, wrestle: 4, bjj: 4, legs: 7 } },
  anvil: { n: 'Anvil', style: 'wrest', a: { power: 6, speed: 5, timing: 5, defence: 5, chin: 7, body: 7, cardio: 7, kick: 3, wrestle: 8, bjj: 5, legs: 6 } },
  vine:  { n: 'Vine',  style: 'sub',   a: { power: 4, speed: 5, timing: 6, defence: 5, chin: 6, body: 5, cardio: 6, kick: 3, wrestle: 5, bjj: 8, legs: 5 } },
};
export function rngOf(seed) { let s = Math.imul((seed >>> 0) ^ 0x9e3779b9, 2654435761) >>> 0 || 1; s ^= s >>> 15; s = Math.imul(s, 0x85ebca6b) >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const dist = (G) => G.x[1] - G.x[0];
export const onRopes = (G, k) => (k === 0 ? G.x[0] === 0 : G.x[1] === RING - 1);
export const hurtHead = (f) => f.head <= f.headMax * TUNE.hurt;
export const hurtBody = (f) => f.body <= f.bodyMax * TUNE.hurt;
export const hurtLegs = (f) => f.legs <= f.legsMax * TUNE.hurt;
export const isG = (id) => !!CARDS[id].g;
export const posOf = (G, k) => (G.hold ? 'hold' : G.pos === 'ground' ? (G.top === k ? 'top' : 'bot') : G.pos);
export const blockP = (f) => clamp(TUNE.block0 + TUNE.blockD * f.a.defence, 5, 95);
export const checkP = (f) => clamp(TUNE.check0 + TUNE.checkD * f.a.kick, 5, 95);
export const catchP = (f) => clamp(TUNE.catch0 + TUNE.catchD * f.a.wrestle, 5, 95);
export const slipP = (f) => clamp(TUNE.slip0 + TUNE.slipD * f.a.defence, 5, 95);
export const stepP = (f) => clamp(TUNE.back0 + TUNE.backS * f.a.speed - (hurtLegs(f) ? TUNE.legStep : 0), Math.min(TUNE.stepFloor, 95), 95);
export const reaches = (f, c, d) => !c.reach || (TUNE.lowMid && c === CARDS.lowk ? d === 2 : c.reach.includes(d)) || (!!f.a.reach && c.line === 'straight' && d === Math.max(...c.reach) + 1);
export const fullReach = (f, c) => Math.max(...c.reach) + (f.a.reach && c.line === 'straight' ? 1 : 0);
export const dmgOf = (f, c) => c.dmg + Math.max(0, Math.floor(((f.a.power - 4) * c.w) / 4));
export const skillOf = (f, c) => f.a[c.sk] ?? 5;
const say = (G, t, meta) => { if (G.sim) return; const e = { r: G.round, x: G.ex + 1, t, d: dist(G), pos: G.pos, top: G.top, rung: G.rung, s: G.f.map((f) => [f.head, f.body, f.legs, f.st, f.gm]), ...meta }; if (G.newEx) { e.start = 1; G.newEx = 0; } G.log.push(e); };
const stat = (G, key, n = 1) => { if (!G.sim) G.stats[key] = (G.stats[key] || 0) + n; };
function roll(G) { G.rolls++; return Math.floor(G.r() * 100) + 1; }

function mkF(id) { const P = typeof id === 'string' ? POOL[id] : id, a = P.a; id = typeof id === 'string' ? id : P.id || 'you';
  const hm = 30 + 2 * a.chin + TUNE.hp, bm = 20 + 2 * a.body + TUNE.bp, lm = 20 + 2 * (a.legs ?? 5) + TUNE.lp, sm = TUNE.st0 + TUNE.stCardio * a.cardio;
  return { id, n: P.n, style: P.style, a, head: hm, headMax: hm, body: bm, bodyMax: bm, legs: lm, legsMax: lm, st: sm, stMax: sm, gm: TUNE.gmax, broken: 0, covered: 0,
    list: [...new Set([...BASICS, ...(P.cards || STYLES[P.style] || [])])], dealt: 0 }; }
const newHab = () => ({ ans: {}, n: 0, follow: {}, see: {} });
export const seenKey = (G, id) => { const c = CARDS[id]; return posOf(G, G.cur ? G.cur.k : G.lead) + ':' + (c.g ? 'g:' + c.g : c.zone + ':' + c.line); };
export function newGame(a, b, seed = 1) { const r = rngOf(seed), f = [mkF(a), mkF(b)], s = (i) => f[i].a.speed * 100 + f[i].a.timing;
  return { r, f, x: [...START_X], pos: 'stand', top: -1, rung: 0, hold: null, clEx: 0, quiet: 0, gRun: 0, round: 1, ex: 0, score: [0, 0], kds: [0, 0], kdR: [0, 0], roundDealt: [0, 0], pts: [0, 0], log: [], stats: {}, hab: [newHab(), newHab()],
    over: false, winner: -1, how: '', rolls: 0, newEx: 1, phase: 'lead', lead: s(0) === s(1) ? (r() < 0.5 ? 0 : 1) : s(0) > s(1) ? 0 : 1, cur: null, win: null }; }

// a card he may play now, at range d (standing), in this place
export function canPlay(G, k, id, d = dist(G)) { const c = CARDS[id], f = G.f[k], P = posOf(G, k);
  if (!f.list.includes(id) || (c.sw && !TUNE[c.sw]) || !c.at.includes(P)) return false;
  if (P === 'stand') return reaches(f, c, d);
  if ((P === 'top' || P === 'bot') && c.r && !c.r.includes(G.rung)) return false;
  if (P === 'hold') return G.hold.k === k;
  return true; }
export const cardsAt = (G, k, d) => G.f[k].list.filter((id) => canPlay(G, k, id, d));
export const strikesAt = (G, k, d) => cardsAt(G, k, d).filter((id) => !isG(id));

// THE NUMBERS ON A STRIKE: attacker k throws id. ctx: def (the answer), counter, press, prevJab, bodyHit, d
export function odds(G, k, id, ctx = {}) { const f = G.f[k], o = G.f[1 - k], c = CARDS[id], T = TUNE, a = ctx.def, hp = [], cp = [], d = ctx.d ?? dist(G), P = posOf(G, k);
  const add = (list, label, v) => { if (v) list.push([label, v]); };
  add(hp, c.n, c.hit); if (P === 'stand') add(hp, 'Speed', T.spdHit * (f.a.speed - o.a.speed)); add(hp, 'tired', f.st <= T.tired ? -T.tiredHit : 0);
  add(hp, 'smothered at Close', P === 'stand' && c.line === 'straight' && d === 1 ? -T.smother : 0);
  if (c.line === 'kick') { add(hp, 'Kicking', T.kickSk * ((f.a.kick ?? 5) - 5)); add(hp, 'his legs are hurt', hurtLegs(f) ? -T.legHit : 0); }
  if (P === 'clinch' && (c.line === 'hook' || c.line === 'up')) add(hp, 'in the clinch', -T.dirty);
  if (P === 'top') add(hp, RUNG_N[G.rung], T.rungHit[G.rung]);
  add(cp, c.n, c.crit); add(cp, 'Timing', T.timCrit * (f.a.timing - 5)); add(cp, 'his Chin', c.zone === 'head' ? -T.chinCrit * (o.a.chin - 5) : 0);
  add(cp, 'at full reach', P === 'stand' && c.line === 'straight' && d === fullReach(f, c) ? T.sweet : 0); add(cp, 'behind the jab', ctx.prevJab ? T.cJab : 0); add(cp, 'after the body shot', ctx.bodyHit && c.zone === 'head' ? T.cBody : 0);
  add(cp, 'counter', ctx.counter ? T.cCounter : 0);
  add(cp, 'he is hurt', (c.zone === 'head' ? hurtHead(o) && !o.covered : c.zone === 'body' ? hurtBody(o) : hurtLegs(o)) ? T.cHurt : 0);
  add(cp, 'he has no stamina', o.st <= 0 ? T.cGassed : 0); add(cp, 'the ropes', P === 'stand' && onRopes(G, 1 - k) ? T.cRopes : 0);
  add(cp, 'he is punching', a && a.t === 'trade' ? T.cTrade : 0); add(cp, 'guard broken', o.broken ? T.cBroken : 0);
  const wrong = !!a && ((a.t === 'slip' && c.line === 'hook') || (a.t === 'roll' && c.line === 'straight') || (a.t === 'catch' && c.line === 'kick' && c.zone === 'head') || (a.t === 'grd' && P === 'stand'));
  add(cp, 'he moved into it', wrong ? T.cWrong : 0); add(cp, 'the press', ctx.press ? T.cPress : 0); add(cp, 'he holds the kick', ctx.caught ? T.cCounter : 0);
  const jam = P === 'stand' && c.line === 'kick' && d < Math.min(...c.reach);
  const hit = clamp(hp.reduce((t, p) => t + p[1], 0), 5, 95), crit = jam ? 0 : clamp(cp.reduce((t, p) => t + p[1], 0), 0, Math.min(60, hit));
  let dmg = dmgOf(f, c) + (wrong ? T.wrongDmg : 0); if (P === 'top') dmg = Math.round(dmg * T.rungDmg[G.rung]); if (jam) dmg = T.jamDmg;
  const critDmg = Math.round(dmg * (CRIT_MUL[c.w] + 0.05 * (f.a.power - 5)));
  let stop = 0, how = '';
  if (a && !o.broken && ((a.t === 'block' && a.zone === c.zone) || a.t === 'cover')) { stop = clamp((c.zone === 'legs' ? checkP(o) : blockP(o)) - (a.t === 'cover' ? T.coverPen : 0), 5, 95); how = c.zone === 'legs' ? 'checked' : 'blocked'; }
  else if (a && ((a.t === 'slip' && c.line === 'straight') || (a.t === 'roll' && c.line === 'hook'))) { stop = slipP(o); how = 'slipped'; }
  else if (a && a.t === 'catch' && c.line === 'kick' && c.zone === 'body') { stop = catchP(o); how = 'caught'; }
  return { hit, crit, dmg, critDmg, stop, how, wrong, jam, reach: P !== 'stand' || reaches(f, c, d) || jam, parts: { hit: hp, crit: cp } }; }

// THE NUMBERS ON A GRAPPLE CARD: p = it works, crit = it works better (a takedown past the guard, a pass two rungs, a hold one tighter), stop = his Defend
export function godds(G, k, id, ctx = {}) { const f = G.f[k], o = G.f[1 - k], c = CARDS[id], T = TUNE, a = ctx.def, pp = [], d = ctx.d ?? dist(G);
  const add = (label, v) => { if (v) pp.push([label, v]); }, me = skillOf(f, c), him = skillOf(o, c);
  add(c.n, c.base); if (c.g !== 'rise' && c.g !== 'out') add(c.sk === 'bjj' ? 'Jiu-jitsu' : 'Wrestling', T.gSk * (me - him)); add('tired', f.st <= T.tired ? -T.tiredHit : 0); add('he is tired', o.st <= T.tired ? T.tiredHit : 0);
  if (c.g === 'shot') { add('his legs are hurt', hurtLegs(o) ? 10 : 0); add('his hands are high', a && a.t === 'block' && a.zone === 'head' ? T.hiGuard : 0); }
  if (c.g === 'esc') add('from ' + RUNG_N[G.rung], [0, -12, -20][G.rung]);
  const p = clamp(pp.reduce((t, x) => t + x[1], 0), 5, 95), crit = clamp(10 + 3 * (me - 5), 0, p);
  let stop = 0; if (a && a.t === 'grd' && c.g !== 'rise') stop = clamp(T.grd0 + T.grdD * him - T.grdA * (me - 5), 5, 90);
  if (a && a.t === 'back' && c.g === 'pull') stop = stepP(o);   /* he will not go down with him: he steps off */
  return { p, crit, stop, how: c.g === 'shot' ? 'sprawled' : 'defended', reach: !c.reach || G.pos !== 'stand' || reaches(f, c, d), parts: { p: pp } }; }

// THE LEADER: movement cards (standing only), then up to comboMax cards; a grapple card is the last one. Clinch and ground: 2 cards at most.
export const stepsOf = (G, k = G.lead) => { if (G.pos !== 'stand') return ['none']; const d = dist(G), s = ['none']; if (G.f[k].st >= 1) { if (d > 1) s.push('in'); if (!onRopes(G, k) && d < 4) s.push('back'); if (onRopes(G, k)) s.push('circle'); } return s; };
const dOf = (st) => (st === 'in' ? -1 : st === 'back' ? 1 : 0);
export const mvOf = (plan) => (plan.mv ? plan.mv.map((x) => [...x]) : [plan.step && plan.step !== 'none' ? [plan.step] : [], ...plan.combo.map(() => [])]);
export const distAt = (G, j) => { const cur = G.cur; let d = dist(G); if (cur && cur.mv) for (let g = cur.mvDone; g <= j && g < cur.mv.length; g++) for (const st of cur.mv[g]) d = clamp(d + dOf(st), 1, 4); return d; };
export function planLegal(G, plan) { const k = G.lead, f = G.f[k]; if (G.phase !== 'lead') return false; const c = plan.combo, mv = mvOf(plan), nm = mv.reduce((t, x) => t + x.length, 0), P = posOf(G, k);
  if (mv.length !== c.length + 1 || new Set(c).size !== c.length) return false;
  if (c.length > (P === 'stand' ? TUNE.comboMax : P === 'hold' ? 1 : TUNE.gComboMax)) return false;
  if (c.some((id, i) => (isG(id) || (TUNE.kickLast && CARDS[id].line === 'kick')) && i !== c.length - 1)) return false;
  if (P !== 'stand' && nm) return false;
  const g = plan.guard ? 1 : 0; if (g && (P !== 'stand' || !TUNE.leadGuard || !c.length || f.broken || f.gm <= 0 || (TUNE.guardP && c.length > TUNE.guardP) || c.some(isG))) return false;
  if (TUNE.moves ? nm > TUNE.moves || nm + c.length + g > TUNE.seqMax : nm > 1) return false;
  let d = dist(G), room = k === 0 ? G.x[0] : RING - 1 - G.x[1], cost = nm + g * TUNE.guardCost;
  for (let i = 0; i <= c.length; i++) { let last = '';
    for (const st of mv[i]) { if (st === 'in') { if (d <= 1 || last === 'back') return false; d--; room++; } else if (st === 'back') { if (room <= 0 || d >= 4 || last === 'in') return false; d++; room--; }
      else if (st === 'circle') { if (room > 0 || i > 0 || mv[0].length > 1) return false; room = RING - 1 - d; } else return false; last = st; }
    if (i < c.length) { if (!canPlay(G, k, c[i], d)) return false; cost += CARDS[c[i]].cost; } }
  return cost <= f.st; }
function move(G, k, step) { const s = k === 0 ? 1 : -1; if (step === 'in') G.x[k] += s; else if (step === 'back') G.x[k] -= s;
  else if (step === 'circle') { const d = dist(G); G.x = k === 0 ? [RING - 1 - d, RING - 1] : [0, d]; } }
export const setRange = (G, d) => { const m = Math.floor((RING - d) / 2); G.x = [m, m + d]; };
export function setLead(G, plan) { if (!planLegal(G, plan)) throw new Error('illegal plan ' + JSON.stringify(plan)); const k = G.lead, f = G.f[k], mv = mvOf(plan);
  G.cur = { k, pos0: G.pos, mv, mvDone: 1, guard: plan.guard ? 1 : 0, combo: [...plan.combo], i: 0, ans: null, thrown: [], landed: [0, 0], big: 0, gwin: -1, gfail: -1, lastCrit: -1, stopped: 0, win: 0, ended: '',
    tradeDone: 0, tradeLate: 0, clinchDone: 0, heavyMiss: 0, countered: 0, kd: -1, broke: 0, madeHurt: 0, justHurt: 0, lastLead: '', prevJab: [0, 0], bodyHit: [0, 0] };
  for (const st of mv[0]) { f.st -= 1; move(G, k, st); stat(G, 'mv_pre'); say(G, f.n + ' steps ' + st + ' - ' + RANGE_N[dist(G)], { step: st, k, note: 1 }); }
  if (!plan.combo.length) { if (G.hold && G.hold.k === k) { say(G, f.n + ' lets the hold go', { note: 1 }); G.hold = null; stat(G, 'holdLet'); }
    else if (!mv[0].length) { if (G.pos !== 'ground' || TUNE.gBreath) { f.st = Math.min(f.stMax, f.st + TUNE.breathe); say(G, f.n + ' takes a breath', { note: 1 }); stat(G, 'breath'); } if (G.pos === 'ground' && TUNE.stallPt) { score(G, 1 - k, TUNE.stallPt); stat(G, 'stall'); } } return finish(G); }
  if (G.cur.guard) { f.st -= TUNE.guardCost; stat(G, 'guardL'); }
  { const P = posOf(G, k); for (const id of plan.combo) { stat(G, 'lead_' + id); stat(G, 'leadIn_' + P + '_' + id); } stat(G, 'leads'); stat(G, 'leadsIn_' + P); }
  say(G, f.n + ' leads: ' + CARDS[plan.combo[0]].n + (plan.combo.length > 1 ? ' and ' + (plan.combo.length - 1) + ' more' : '') + (G.cur.guard ? ', his guard up' : '')); G.phase = 'answer'; return G; }

// THE ANSWER: he sees the first card and how many follow. What he may answer depends on the place.
export const ansKey = (a) => (a.t === 'block' ? 'block:' + a.zone : a.t);
export function answers(G) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], d = dist(G), P = posOf(G, o), A = [{ t: 'none', cost: 0 }];
  if (P === 'hold') { if (f.st >= 1) A.push({ t: 'grd', cost: 1 }); if (f.st >= 2) A.push({ t: 'esc', cost: 2 }); return A; }
  if (f.st >= 1) { if (!f.broken && f.gm > 0) { A.push({ t: 'block', zone: 'head', cost: 1 }, { t: 'block', zone: 'body', cost: 1 }); if (TUNE.kicks && P === 'stand') A.push({ t: 'block', zone: 'legs', cost: 1 }); }
    if (P === 'stand') { A.push({ t: 'slip', cost: 1 }, { t: 'roll', cost: 1 }); if (!onRopes(G, o) && d < 4) A.push({ t: 'back', cost: 1 }); if (TUNE.kicks && d > 1) A.push({ t: 'in', cost: 1 }, { t: 'catch', cost: 1 }); } }
  if (TUNE.grapple) { const gc = P === 'stand' ? TUNE.sprawlCost : 1; if (f.st >= gc) A.push({ t: 'grd', cost: gc }); }
  for (const id of strikesAt(G, o, d)) if (CARDS[id].cost <= f.st) A.push({ t: 'trade', id, cost: CARDS[id].cost });
  if (P === 'stand' && d <= 2 && f.st >= TUNE.clinchCost) A.push({ t: 'clinch', cost: TUNE.clinchCost });
  if (TUNE.grapple && TUNE.shootAns && P === 'stand' && d <= 2 && f.st >= CARDS.shot.cost && f.list.includes('shot') && !isG(cur.combo[0])) A.push({ t: 'shoot', cost: CARDS.shot.cost });
  return A; }
export const same = (a, b) => a.t === b.t && (a.zone || '') === (b.zone || '') && (a.id || '') === (b.id || '');
export function setAnswer(G, ans) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], a = answers(G).find((x) => same(x, ans)); if (G.phase !== 'answer' || !a) throw new Error('illegal answer ' + JSON.stringify(ans));
  f.st -= a.cost; cur.ans = { ...a }; cur.ans0 = ansKey(a); if (!G.sim) { const h = G.hab[o], sk = seenKey(G, cur.combo[0]); h.ans[ansKey(a)] = (h.ans[ansKey(a)] || 0) + 1; h.n++; h.see[sk] ||= {}; h.see[sk][ansKey(a)] = (h.see[sk][ansKey(a)] || 0) + 1; stat(G, 'ans_' + ansKey(a)); stat(G, 'ansN'); }
  if (a.t === 'back' || a.t === 'in') { const p = stepP(f), r = roll(G); if (r <= p) { move(G, o, a.t); say(G, f.n + ' steps ' + a.t + ' - ' + RANGE_N[dist(G)], { step: a.t, k: o, note: 1 }); } else { cur.ans = { t: 'none', failed: a.t }; say(G, f.n + ' is caught stepping ' + a.t, { note: 1 }); } }
  else say(G, f.n + ' answers: ' + ansKey(a) + (a.id ? ' ' + a.id : ''), { note: 1, k: o });
  G.phase = 'run'; return advance(G); }

function knockdown(G, k) { const o = G.f[1 - k], cur = G.cur; G.kds[k]++; G.kdR[k]++; o.covered = 1; cur.kd = k; cur.ended = 'kd'; stat(G, 'kd'); say(G, 'KNOCKDOWN: ' + o.n + ' is down', { kd: 1, k });
  if (G.kds[k] >= TUNE.kdWin) { end(G, k, TUNE.kdWin + ' knockdowns'); return; }
  if (TUNE.grapple && TUNE.kdFollow && G.pos === 'stand') openWindow(G, k, 'follow', [{ t: 'follow' }, { t: 'letup' }]); }
function end(G, k, how) { G.over = true; G.winner = k; G.how = how; if (G.cur) G.cur.ended = 'ko'; say(G, G.f[k].n + ' wins by ' + how, { end: 1 }); }
function score(G, k, pt) { G.roundDealt[k] += pt; G.pts[k] += pt; }
// one strike, dice in view
function punch(G, k, id, ctx = {}) { const f = G.f[k], o = G.f[1 - k], c = CARDS[id], cur = G.cur, me = k === cur.k ? 'L' : 'D';
  const od = odds(G, k, id, { ...ctx, ...(k !== cur.k && cur.guard && !ctx.counter && !ctx.def ? { def: { t: 'cover', lead: 1 } } : {}), prevJab: cur.prevJab[k], bodyHit: cur.bodyHit[k] });
  if (!ctx.paid) f.st = Math.max(0, f.st - c.cost - (ctx.press ? TUNE.pressCost : 0)); cur.prevJab[k] = 0; cur.justHurt = 0;
  stat(G, 'thrown' + me); f.thrownN = (f.thrownN || 0) + 1; let res, dealt = 0;
  if (!od.reach) res = 'short';
  else { const r = od.stop ? roll(G) : 0; if (od.stop && r <= od.stop) res = od.how; else { const r2 = roll(G); res = r2 <= od.crit ? 'crit' : r2 <= od.hit ? 'hit' : 'miss'; } }
  if (od.jam && (res === 'crit' || res === 'hit')) res = 'jammed';
  stat(G, res + me); if (c.line === 'kick') stat(G, 'kick_' + res);
  if (res === 'blocked' || res === 'checked') { o.gm -= CHIP[c.w]; f.st = Math.max(0, f.st - TUNE.blockTax); if (k === cur.k) cur.stopped++;
    if (res === 'checked') { f.legs -= TUNE.checkBack; stat(G, 'checkHurt'); if (f.legs <= 0) { end(G, 1 - k, 'legs'); return res; } }
    if (o.gm <= 0) { o.gm = 0; o.broken = 1; if (k === cur.k) cur.broke = 1; stat(G, 'breaks'); } }
  else if (res === 'slipped' || (res === 'jammed' && TUNE.jamCounter)) cur.stopped++;
  else if (res === 'caught') { cur.stopped++; stat(G, 'caught'); }
  else if (res === 'hit' || res === 'crit' || res === 'jammed') { const dmg = res === 'crit' ? od.critDmg : od.dmg, z = c.zone, was = z === 'head' ? hurtHead(o) : z === 'body' ? hurtBody(o) : hurtLegs(o);
    o[z] -= dmg; dealt = dmg; f.dealt += dmg; stat(G, 'dmg_' + z, dmg); if (res !== 'jammed') { score(G, k, TUNE.judge > 1 ? c.w + (res === 'crit' ? 1 : 0) : 1); cur.landed[k]++; if (c.w >= 2) cur.big = 1; }
    if (c.jab) cur.prevJab[k] = 1; if (z === 'body') cur.bodyHit[k] = 1;
    if (!was && (z === 'head' ? hurtHead(o) : z === 'body' ? hurtBody(o) : hurtLegs(o))) { if (k === cur.k) { cur.madeHurt = 1; cur.justHurt = 1; } stat(G, 'hurt_' + z); }
    f.landedN = (f.landedN || 0) + 1; if (res === 'crit') { cur.lastCrit = k; f.crits = (f.crits || 0) + 1; }
    if (c.push && G.pos === 'stand' && !onRopes(G, 1 - k) && dist(G) < 4) move(G, 1 - k, 'back'); }
  else if (c.w === 3 && k === cur.k) cur.heavyMiss = 1;
  say(G, f.n + "'s " + c.n + ': ' + res.toUpperCase() + (dealt ? ' - ' + dealt + ' to the ' + c.zone : ''), { p: 1, k, id, res, dmg: dealt }); cur.thrown.push({ k, id, res }); if (k === cur.k) cur.lastLead = res;
  if (res === 'hit' || res === 'crit') { if (o.head <= 0 || o.body <= 0 || o.legs <= 0) end(G, k, o.head <= 0 ? 'knockout' : o.body <= 0 ? 'body shot' : 'legs');
    else if (res === 'crit' && c.zone === 'head' && hurtHead(o) && c.w > 1) { const hold = TUNE.kdChin * o.a.chin, r = roll(G); if (r <= hold) stat(G, 'chinHeld'); else knockdown(G, k); } }
  return res; }
const toGround = (G, top, rung) => { G.pos = 'ground'; G.top = top; G.rung = rung; G.gRun = 0; G.quiet = 0; G.clEx = 0; setRange(G, 1); };
// one grapple card, dice in view
function grapple(G, k, id) { const f = G.f[k], o = 1 - k, c = CARDS[id], cur = G.cur, od = godds(G, k, id, { def: cur.ans }); f.st = Math.max(0, f.st - c.cost); stat(G, 'g_' + c.g);
  let res; if (!od.reach) res = 'short'; else { const r = od.stop ? roll(G) : 0; if (od.stop && r <= od.stop) res = 'stopped'; else { const r2 = roll(G); res = r2 <= od.crit ? 'crit' : r2 <= od.p ? 'won' : 'failed'; } }
  stat(G, 'g_' + c.g + '_' + res); cur.thrown.push({ k, id, res }); cur.lastLead = res;
  say(G, f.n + "'s " + c.n + ': ' + res.toUpperCase(), { g: 1, k, id, res });
  if (res === 'won' || res === 'crit') { const cr = res === 'crit'; cur.gwin = k;
    if (c.g === 'shot' || c.g === 'trip') { toGround(G, k, cr ? 1 : 0); score(G, k, TUNE.tdPt); stat(G, 'td'); }
    else if (c.g === 'tie') { G.pos = 'clinch'; G.clEx = 0; setRange(G, 1); stat(G, 'clinchIn'); }
    else if (c.g === 'out') { G.pos = 'stand'; setRange(G, 2); }
    else if (c.g === 'pull') { toGround(G, o, 0); stat(G, 'pulled'); if (TUNE.pullPt) score(G, o, TUNE.pullPt); if (TUNE.pullLead) { cur.gwin = o; cur.pulled = 1; } }
    else if (c.g === 'pass') { G.rung = Math.min(2, G.rung + (cr ? 2 : 1)); score(G, k, TUNE.passPt); }
    else if (c.g === 'sweep') { G.top = k; G.rung = cr ? 1 : 0; score(G, k, TUNE.tdPt); stat(G, 'swept'); }
    else if (c.g === 'sub') { G.hold = { k, lock: TUNE.lock0 + (cr ? 1 : 0), from: posOf(G, k) }; score(G, k, TUNE.holdPt); stat(G, 'holdOn'); say(G, f.n + ' has a hold: lock ' + G.hold.lock + ' of ' + TUNE.tapAt, { hold: 1, k }); }
    else if (c.g === 'esc') { if (G.rung > 0) G.rung = 0; else { G.pos = 'stand'; setRange(G, 2); stat(G, 'gotUp'); } }
    else if (c.g === 'rise') { G.pos = 'stand'; setRange(G, 2); }
    else if (c.g === 'squeeze') { const h = G.hold, oo = G.f[o]; h.lock += cr ? 2 : 1; oo.st = Math.max(0, oo.st - TUNE.squeezeDrain); if (h.lock >= TUNE.tapAt) { stat(G, 'tap'); end(G, k, 'submission'); } } }
  else { cur.gfail = k;
    if (res === 'stopped' && c.g === 'shot') { f.st = Math.max(0, f.st - TUNE.stuffCost); stat(G, 'stuffed'); setRange(G, 1); const fo = G.f[o], opts = [{ t: 'knee' }, { t: 'up' }]; if (fo.st >= 2) opts.unshift({ t: 'choke' }, { t: 'spin' }); openWindow(G, o, 'stuffed', opts); return res; }
    if (c.g === 'sub' && G.pos === 'ground') { if (posOf(G, k) === 'top') G.rung = Math.max(0, G.rung - 1); else G.rung = 1; stat(G, 'subLost'); } }   /* a failed attempt gives up position */
  return res; }
function tryClinch(G) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], r = roll(G); cur.clinchDone = 1;
  if (r <= TUNE.clinch) { cur.ended = 'clinch'; stat(G, 'clinch'); if (TUNE.grapple) { G.pos = 'clinch'; G.clEx = 0; setRange(G, 1); say(G, f.n + ' ties him up: the clinch', { clinch: 1, k: o }); }
    else { for (const x of G.f) x.st = Math.min(x.stMax, x.st + TUNE.clinchBack); setRange(G, 2); say(G, f.n + ' ties him up: the referee breaks them at Mid', { clinch: 1, k: o }); } }
  else { cur.ans = { t: 'none', failed: 'clinch' }; say(G, f.n + ' cannot tie him up', { note: 1 }); } }
function tradePunch(G) { const cur = G.cur, o = 1 - cur.k, a = cur.ans; cur.tradeDone = 1; const res = punch(G, o, a.id, { paid: 1 });
  if ((res === 'hit' || res === 'crit') && !G.over && !cur.ended && G.phase !== 'react') cur.ended = 'stopped'; }
export const payable = (G, k, extra = 0) => strikesAt(G, k, dist(G)).filter((id) => CARDS[id].cost + extra <= G.f[k].st).sort((x, y) => dmgOf(G.f[k], CARDS[y]) * CARDS[y].hit - dmgOf(G.f[k], CARDS[x]) * CARDS[x].hit);
function openWindow(G, who, kind, opts) { G.cur.win = 1; G.win = { who, kind, opts }; G.phase = 'react'; stat(G, 'win_' + kind); return G; }

export function advance(G) { const cur = G.cur, k = cur.k, o = 1 - k;
  while (!G.over && !cur.ended && G.phase !== 'react') { const a = cur.ans;
    if (a.t === 'trade' && !cur.tradeDone && cur.i >= 1) { const next = cur.combo[cur.i]; if (!next || cur.tradeLate || isG(next) || CARDS[a.id].w <= CARDS[next].w) { tradePunch(G); continue; } cur.tradeLate = 1; }
    if (a.t === 'clinch' && !cur.clinchDone && (cur.i >= 1 || dist(G) <= 1)) { tryClinch(G); continue; }
    if (a.t === 'esc' && !cur.escDone) { cur.escDone = 1; holdEscape(G); continue; }
    if (a.t === 'shoot' && !cur.shootDone && cur.i >= 1) { cur.shootDone = 1; shootUnder(G); continue; }
    if (cur.i >= cur.combo.length) break;
    while (cur.mvDone <= cur.i) { for (const st of cur.mv[cur.mvDone]) midMove(G, k, st); cur.mvDone++; }
    const id = cur.combo[cur.i]; if (CARDS[id].cost > G.f[k].st) { say(G, G.f[k].n + ' is too tired to go on', { note: 1 }); break; }
    if (G.pos !== cur.pos0) { cur.ended = 'moved'; break; }   /* the place changed under him: the rest of the combination is lost */
    if (G.pos !== 'stand' && !canPlay(G, k, id)) { cur.ended = 'moved'; break; }
    cur.i++;
    if (isG(id)) { grapple(G, k, id); if (!G.over && G.phase !== 'react') cur.ended = cur.ended || 'grapple'; continue; }
    const res = punch(G, k, id, { def: a, first: cur.i === 1 }); if (G.over || cur.ended || cur.win || G.phase === 'react') continue;
    const more = cur.i < cur.combo.length, fo = G.f[o];
    if (res === 'caught') { const opts = [{ t: 'hit' }, { t: 'push' }]; if (TUNE.grapple) opts.unshift({ t: 'dump' }); return openWindow(G, o, 'caught', opts); }
    if ((res === 'slipped' && CARDS[id].w >= TUNE.counterMinW) || (res === 'jammed' && TUNE.jamCounter)) { const opts = payable(G, o).filter((x) => CARDS[x].w <= TUNE.counterW).map((x) => ({ t: 'counter', id: x })); if (TUNE.slipEnd) cur.slipEnded = 1; if (opts.length) return openWindow(G, o, 'counter', [...opts, { t: 'stay' }]); if (cur.slipEnded) cur.ended = 'slip'; }
    else if ((res === 'crit' || cur.justHurt) && more) { const opts = [];
      if (fo.st >= 1 && !fo.broken && fo.gm > 0 && a.t !== 'cover') opts.push({ t: 'cover' }); if (G.pos === 'stand' && dist(G) <= 2 && fo.st >= TUNE.clinchCost && a.t !== 'clinch') opts.push({ t: 'clinch' });
      if (a.t !== 'trade') for (const x of payable(G, o).slice(0, 3)) opts.push({ t: 'fire', id: x });
      if (opts.length) return openWindow(G, o, 'hurt', [...opts, { t: 'keep' }]); } }
  if (G.phase === 'react') return G;
  if (!G.over && !cur.ended && !cur.win && cur.combo.length && !cur.combo.some(isG) && (cur.broke || cur.madeHurt || cur.lastLead === 'crit')) { const opts = payable(G, k, TUNE.pressCost).map((x) => ({ t: 'press', id: x })); if (opts.length) return openWindow(G, k, 'press', [...opts, { t: 'bank' }]); }
  return finish(G); }
// the takedown as an answer: he shoots under the strike he saw (it has landed or not); his leg is the leader's only defence
export const shootP = (G, o, id) => { const f = G.f[o], l = G.f[1 - o], c = CARDS[id]; return clamp(CARDS.shot.base + TUNE.gSk * (f.a.wrestle - l.a.wrestle) + (c.line === 'kick' ? TUNE.shootKick : c.w === 3 ? TUNE.shootHeavy : 0) - (f.st <= TUNE.tired ? TUNE.tiredHit : 0), 5, 95); };
function shootUnder(G) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], id = cur.combo[cur.i - 1], p = shootP(G, o, id), r = roll(G); stat(G, 'shootAns');
  if (dist(G) > 2) { say(G, f.n + ' shoots from too far', { note: 1 }); return; }
  if (r <= p) { toGround(G, o, r <= 10 + 3 * (f.a.wrestle - 5) ? 1 : 0); score(G, o, TUNE.tdPt); stat(G, 'td'); stat(G, 'shootAnsTd'); cur.gwin = o; cur.ended = 'shot'; say(G, f.n + ' shoots under it: a takedown', { note: 1, k: o }); }
  else { cur.ans = { t: 'grd' }; say(G, f.n + ' shoots and misses: he is bent over', { note: 1, k: o }); } }
export const escP = (G, k) => { const h = G.hold, f = G.f[k], o = G.f[h.k]; return clamp(TUNE.escHold0 + TUNE.escHoldD * (f.a.bjj - o.a.bjj) - TUNE.escHoldL * h.lock + (f.st > o.st ? 10 : 0) - (f.st <= TUNE.tired ? TUNE.tiredHit : 0), 5, 85); };
function holdEscape(G) { const cur = G.cur, h = G.hold, k = 1 - h.k, f = G.f[k], p = escP(G, k), r = roll(G); stat(G, 'escTry');
  if (r <= p) { stat(G, 'escaped'); say(G, f.n + ' escapes the hold', { note: 1 }); G.hold = null; cur.ended = 'escaped'; cur.gwin = k; G.rung = h.from === 'top' ? 0 : 1; }   /* he gives up the position he attacked from */
  else say(G, f.n + ' cannot get out', { note: 1 }); }
function midMove(G, k, st) { const f = G.f[k], d = dist(G); if (G.pos !== 'stand' || f.st < 1 || (st === 'in' ? d <= 1 : onRopes(G, k) || d >= 4)) return; f.st -= 1; move(G, k, st); stat(G, 'mv_mid'); }

export function react(G, ch) { const w = G.win, cur = G.cur, c = w && w.opts.find((x) => same(x, ch)); if (G.phase !== 'react' || !c) throw new Error('illegal reaction ' + JSON.stringify(ch));
  const who = w.who, f = G.f[who], o = 1 - who, fo = G.f[o]; G.win = null; G.phase = 'run'; stat(G, 're_' + w.kind + '_' + c.t);
  if (c.t === 'counter') { punch(G, who, c.id, { counter: 1 }); cur.countered = 1; if (!cur.ended) cur.ended = 'counter'; }
  else if (c.t === 'cover') { f.st -= 1; cur.ans = { t: 'cover' }; }
  else if (c.t === 'clinch') { f.st -= TUNE.clinchCost; cur.ans = { t: 'clinch' }; tryClinch(G); }
  else if (c.t === 'fire') { f.st -= CARDS[c.id].cost; cur.ans = { t: 'trade', id: c.id }; cur.tradeDone = 0; cur.tradeLate = 0; }
  else if (c.t === 'press') { punch(G, who, c.id, { press: 1 }); if (!cur.ended) cur.ended = 'press'; }
  else if (c.t === 'bank') { f.st = Math.min(f.stMax, f.st + TUNE.bank); cur.ended = 'bank'; }
  else if (w.kind === 'caught') { cur.ended = 'caught'; cur.gwin = who;   /* he holds the kicking leg */
    if (c.t === 'dump') { const p = clamp(50 + TUNE.gSk * (f.a.wrestle - fo.a.wrestle), 10, 90), r = roll(G); if (r <= p) { toGround(G, who, 0); score(G, who, TUNE.tdPt); stat(G, 'td'); stat(G, 'caughtTd'); say(G, f.n + ' dumps him off the caught kick', { note: 1 }); } else say(G, fo.n + ' hops free', { note: 1 }); }
    else if (c.t === 'hit') { const id = payable(G, who).filter((x) => ['straight', 'hook', 'up'].includes(CARDS[x].line))[0]; if (id) punch(G, who, id, { caught: 1 }); } }
  else if (w.kind === 'stuffed') { cur.ended = 'stuffed'; cur.gwin = who;
    if (c.t === 'knee') { if (f.st >= 2) punch(G, who, 'knee', { counter: 1 }); }
    else if (c.t === 'choke') { f.st -= 2; const p = clamp(TUNE.guilt + 6 * (f.a.bjj - fo.a.bjj), 5, 85), r = roll(G); toGround(G, o, 0); stat(G, 'guillTry');
      if (r <= p) { G.hold = { k: who, lock: TUNE.lock0, from: 'bot' }; score(G, who, TUNE.holdPt); stat(G, 'holdOn'); stat(G, 'guillotine'); say(G, f.n + ' snaps on a guillotine', { hold: 1, k: who }); } else { cur.gwin = o; say(G, f.n + ' loses the choke: ' + fo.n + ' on top', { note: 1 }); } }
    else if (c.t === 'spin') { f.st -= 2; const p = clamp(35 + TUNE.gSk * (f.a.wrestle - fo.a.wrestle), 5, 85), r = roll(G); if (r <= p) { toGround(G, who, 1); score(G, who, TUNE.tdPt); stat(G, 'td'); stat(G, 'spinTd'); } else setRange(G, 2); }
    else setRange(G, 2); }
  else if (w.kind === 'follow') { if (c.t === 'follow') { toGround(G, who, 1); stat(G, 'followDown'); } else setRange(G, 2); }
  if (cur.slipEnded && !cur.ended) cur.ended = 'slip';
  return advance(G); }

function finish(G) { const cur = G.cur, k = cur.k, o = 1 - k, F = G.f, was = G.lead, P0 = cur.pos0; let nl = k, why = 'he keeps it';
  if (cur.kd >= 0) { nl = cur.kd; why = 'the knockdown'; } else if (G.hold) { nl = G.hold.k; why = 'he has the hold'; }
  else if (cur.gwin >= 0) { nl = cur.gwin; why = 'he won the grapple'; } else if (cur.gfail >= 0) { nl = 1 - cur.gfail; why = 'the grapple failed'; }
  else if (cur.lastCrit >= 0) { nl = cur.lastCrit; why = 'the critical hit'; }
  else if (cur.countered) { nl = o; why = 'made him miss and countered'; } else if (cur.slipEnded) { nl = o; why = 'he made him miss'; }
  else if (cur.ended === 'clinch') { const s = (i) => F[i].a.speed; nl = s(0) === s(1) ? k : s(0) > s(1) ? 0 : 1; why = 'the faster man'; }
  else if (cur.heavyMiss && TUNE.heavyMiss) { nl = o; why = 'a missed heavy shot'; }
  else if (cur.landed[k] > 0) { nl = k; why = 'a clean shot landed'; } else if (!cur.combo.length) { nl = G.hold ? k : o; why = 'he threw nothing'; }
  else if (cur.stopped > 0 || cur.landed[o] > 0) { nl = o; why = 'every shot was stopped'; }
  if (!G.sim && cur.combo.length) { const h = G.hab[k], th = cur.thrown.filter((t) => t.k === k).map((t) => t.id); th.forEach((id, i) => { const p = i ? th[i - 1] : '^'; h.follow[p] ||= {}; h.follow[p][id] = (h.follow[p][id] || 0) + 1; }); }
  if (cur.combo.length && cur.i >= cur.combo.length && cur.mvDone <= cur.combo.length && !G.over && G.pos === 'stand' && P0 === 'stand' && (!cur.ended || cur.ended === 'press' || cur.ended === 'bank')) { for (const st of cur.mv[cur.combo.length]) midMove(G, k, st); cur.mvDone = cur.combo.length + 1; }
  if (G.over) { G.phase = 'over'; G.cur = null; return G; }
  // the place: where this exchange was fought, the referee, the price of holding the top
  stat(G, 'px_' + P0);
  if (G.pos === 'clinch' && P0 === 'clinch') { G.clEx++; if (G.clEx >= TUNE.clinchMax) { G.pos = 'stand'; setRange(G, 2); stat(G, 'refBreak'); say(G, 'The referee breaks the clinch', { note: 1 }); } }
  if (G.pos === 'ground' && P0 === 'ground') { G.gRun++; if (!G.sim) G.stats.gRunMax = Math.max(G.stats.gRunMax || 0, G.gRun);
    if (!G.hold) { F[G.top].st = Math.max(0, F[G.top].st - TUNE.topCost); score(G, G.top, TUNE.ctrlPt); const busy = cur.big || cur.gwin >= 0; G.quiet = busy ? 0 : G.quiet + 1;
      if (G.quiet >= TUNE.standQ) { G.pos = 'stand'; setRange(G, 2); stat(G, 'refStand'); say(G, 'The referee stands them up', { note: 1 }); } } }
  if (P0 === 'ground' && G.pos !== 'ground') endRun(G);
  if (G.pos !== 'ground') { G.gRun = 0; G.quiet = 0; G.top = -1; G.rung = 0; G.hold = null; }
  if (G.pos !== 'clinch') G.clEx = 0;
  for (const f of F) { f.st = Math.max(0, Math.min(f.stMax, f.st + TUNE.stBack - (hurtBody(f) ? 1 : 0))); if (f.broken) { f.broken--; if (!f.broken) f.gm = TUNE.breakBack; } else f.gm = Math.min(TUNE.gmax, f.gm + TUNE.regen); }
  G.lead = nl; if (nl !== was) stat(G, 'leadChange'); stat(G, 'exch'); say(G, F[nl].n + ' has the lead (' + why + ')', { lead: nl, why }); G.ex++; G.cur = null; G.phase = 'lead'; G.newEx = 1;
  if (G.ex >= TUNE.exch) { const r = G.roundDealt, q = G.kdR, w = q[0] !== q[1] ? (q[0] > q[1] ? 0 : 1) : r[0] === r[1] ? -1 : r[0] > r[1] ? 0 : 1, gap = w >= 0 ? Math.abs(q[0] - q[1]) : 0;
    if (w < 0) { G.score[0] += 10; G.score[1] += 10; } else { G.score[w] += 10; G.score[1 - w] += 9 - Math.min(2, gap); }
    say(G, 'END OF ROUND ' + G.round + ': points ' + r[0] + ' v ' + r[1] + ' - cards ' + G.score[0] + '-' + G.score[1], { round: 1 });
    if (G.round >= TUNE.rounds) { G.over = true; G.phase = 'over'; if (G.pos === 'ground') endRun(G); G.winner = G.score[0] === G.score[1] ? -1 : G.score[0] > G.score[1] ? 0 : 1; G.how = 'the judges';
      if (G.winner < 0 && TUNE.tie && G.pts[0] !== G.pts[1]) { G.winner = G.pts[0] > G.pts[1] ? 0 : 1; G.how = 'the judges (level on rounds)'; }
      say(G, G.winner < 0 ? 'A draw' : F[G.winner].n + ' wins by ' + G.how, { end: 1 }); return G; }
    if (G.pos === 'ground') endRun(G);
    G.round++; G.ex = 0; G.roundDealt = [0, 0]; G.kdR = [0, 0]; G.x = [...START_X]; G.pos = 'stand'; G.top = -1; G.rung = 0; G.hold = null; G.clEx = 0; G.quiet = 0; G.gRun = 0;
    for (const f of F) { f.gm = TUNE.gmax; f.broken = 0; f.covered = 0; f.st = Math.min(f.stMax, f.st + TUNE.stRoundC * f.a.cardio); if (TUNE.corner) doCorner(G, f); } }
  return G; }
function endRun(G) { if (G.sim || !G.gRun) return; G.stats.gRuns = (G.stats.gRuns || 0) + 1; G.stats.gRunSum = (G.stats.gRunSum || 0) + G.gRun; }
// THE CORNER (fight4's, with the legs): one thing between rounds, picked by the rule of thumb
function doCorner(G, f) { const lack = [['cut', (f.headMax - f.head) / f.headMax, TUNE.cornerHead, 'head'], ['body', (f.bodyMax - f.body) / f.bodyMax, TUNE.cornerBody, 'body'], ['leg', (f.legsMax - f.legs) / f.legsMax, TUNE.cornerBody, 'legs']].sort((a, b) => b[1] - a[1])[0];
  if (f.st <= 0.6 * f.stMax && lack[1] < 0.3) { f.st = Math.min(f.stMax, f.st + TUNE.cornerSt); stat(G, 'corner_st'); return; }
  const key = lack[3]; f[key] = Math.min(f[key + 'Max'], f[key] + lack[2]); stat(G, 'corner_' + lack[0]); }
