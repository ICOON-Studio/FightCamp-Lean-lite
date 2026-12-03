// FIGHT4M data (S596, TASK FIGHT4MMA3): the cards, the style kits, the TUNE switches and the four fighters, split out of
// fight4m_rules.mjs (it had reached the 500-line limit). fight4m_rules.mjs re-exports every name here, so callers do not change.
const S = ['stand'], SC = ['stand', 'clinch'];
export const CARDS = {
  // punches (fight4's numbers); hooks also work in the clinch (dirty boxing; upper and bhook gated by clinchClean)
  jab:    { n: 'Jab', cost: 1, w: 1, reach: [1, 2], dmg: 3, hit: 84, crit: 5, line: 'straight', zone: 'head', at: S, jab: 1 },
  bjab:   { n: 'Body Jab', cost: 1, w: 1, reach: [1, 2], dmg: 2, hit: 84, crit: 5, line: 'straight', zone: 'body', at: S },
  cross:  { n: 'Cross', cost: 2, w: 2, reach: [1, 2], dmg: 5, hit: 74, crit: 10, line: 'straight', zone: 'head', at: S },
  hook:   { n: 'Left Hook', cost: 2, w: 2, reach: [1], dmg: 7, hit: 70, crit: 15, line: 'hook', zone: 'head', at: SC },
  over:   { n: 'Overhand', cost: 3, w: 3, reach: [1, 2], dmg: 9, hit: 62, crit: 20, line: 'hook', zone: 'head', at: S },
  upper:  { n: 'Uppercut', cost: 3, w: 3, reach: [1], dmg: 9, hit: 66, crit: 20, line: 'up', zone: 'head', at: SC },
  bhook:  { n: 'Left Body Hook', cost: 2, w: 2, reach: [1], dmg: 6, hit: 76, crit: 16, line: 'hook', zone: 'body', at: SC },
  // KICKS (step A): body, head and teep reach Mid and Long; low kick reaches Mid only; at Close they are jammed
  lowk:   { n: 'Low Kick', cost: 1, w: 2, reach: [2, 3], dmg: 5, hit: 78, crit: 10, line: 'kick', zone: 'legs', at: S, sw: 'kicks' },
  bodyk:  { n: 'Body Kick', cost: 2, w: 2, reach: [2, 3], dmg: 6, hit: 70, crit: 12, line: 'kick', zone: 'body', at: S, sw: 'kicks' },
  headk:  { n: 'Head Kick', cost: 3, w: 3, reach: [2, 3], dmg: 10, hit: 56, crit: 22, line: 'kick', zone: 'head', at: S, sw: 'kicks' },
  teep:   { n: 'Teep', cost: 1, w: 1, reach: [2, 3], dmg: 4, hit: 86, crit: 14, line: 'kick', zone: 'body', at: S, sw: 'kicks', push: 1 },
  knee:   { n: 'Knee', cost: 2, w: 2, reach: [1], dmg: 6, hit: 74, crit: 12, line: 'knee', zone: 'body', at: SC, sw: 'kicks' },
  hknee:  { n: 'Knee to the Head', cost: 3, w: 3, reach: [1], dmg: 9, hit: 58, crit: 20, line: 'knee', zone: 'head', at: ['clinch'], sw: 'grapple' },
  elbow:  { n: 'Elbow', cost: 2, w: 2, reach: [1], dmg: 6, hit: 72, crit: 20, line: 'elbow', zone: 'head', at: ['clinch', 'top'], sw: 'grapple', r: [1, 2] },
  // WRESTLING & CLINCH (step B): a grapple card ends the combination - strikes may come before it, never after
  shot:   { n: 'Takedown', cost: 3, g: 'shot', reach: [1, 2], base: 50, at: S, sw: 'grapple', sk: 'wrestle' },
  tie:    { n: 'Tie Up', cost: 1, g: 'tie', reach: [1], base: 75, at: S, sw: 'grapple', sk: 'wrestle' },
  pummel: { n: 'Pummel', cost: 1, g: 'pummel', base: 70, at: ['clinch'], sw: 'grapple', sk: 'wrestle' },
  trip:   { n: 'Trip', cost: 2, g: 'trip', base: 55, at: ['clinch'], sw: 'grapple', sk: 'wrestle' },
  out:    { n: 'Frame Off', cost: 1, g: 'out', base: 85, at: ['clinch'], sw: 'grapple', sk: 'wrestle' },
  lock:   { n: 'Body Lock', cost: 3, g: 'lock', base: 35, at: ['clinch'], sw: 'grapple', sk: 'wrestle' }, // S596 (B5): the wrestler's clinch takedown, needs 1 tie, lands in Side
  kneeshot: { n: 'Knee the Shot', cost: 2, ans: 1, at: [], sw: 'kicks', sk: 'kick' }, // S596 (B3): the kicker's ANSWER to a shown or hidden takedown (never a lead)
  pull:   { n: 'Pull Guard', cost: 1, g: 'pull', reach: [1, 2], base: 88, at: SC, sw: 'grapple', sk: 'bjj' },
  // THE GROUND: the top man's cards, then the bottom man's. r = the rungs it works from (0 Guard, 1 Side, 2 Mount)
  gpunch: { n: 'Ground Punch', cost: 2, w: 2, dmg: 4, hit: 72, crit: 12, line: 'gnp', zone: 'head', at: ['top'], sw: 'grapple' },
  pass:   { n: 'Pass', cost: 2, g: 'pass', base: 48, at: ['top'], r: [0, 1], sw: 'grapple', sk: 'bjj' },
  tsub:   { n: 'Arm Lock', cost: 2, g: 'sub', base: 48, at: ['top'], r: [1, 2], sw: 'grapple', sk: 'bjj' },
  rise:   { n: 'Stand Up', cost: 1, g: 'rise', base: 95, at: ['top'], sw: 'grapple', sk: 'wrestle' },
  bpunch: { n: 'Punch from Below', cost: 1, w: 1, dmg: 2, hit: 70, crit: 5, line: 'gnp', zone: 'head', at: ['bot'], sw: 'grapple' },
  frame:  { n: 'Frame', cost: 1, g: 'frame', base: 72, at: ['bot'], sw: 'grapple', sk: 'wrestle' },
  sweep:  { n: 'Reverse', cost: 2, g: 'sweep', base: 44, at: ['bot'], r: [0], sw: 'grapple', sk: 'bjj' },
  gsub:   { n: 'Triangle', cost: 2, g: 'sub', base: 51, at: ['bot'], r: [0], sw: 'grapple', sk: 'bjj' },
  esc:    { n: 'Get Up', cost: 2, g: 'esc', base: 55, at: ['bot'], sw: 'grapple', sk: 'wrestle' },
  // THE HOLD: the holder squeezes or hits while holding (or leads nothing to let go); the caught man answers
  squeeze:{ n: 'Squeeze', cost: 2, g: 'squeeze', base: 60, at: ['hold'], sw: 'grapple', sk: 'bjj' },
  gbody:  { n: 'Body Shot', cost: 2, w: 2, dmg: 3, hit: 60, crit: 12, line: 'gnp', zone: 'body', at: ['top'], sw: 'grapple' }, // S596 rev 4 (B3): the top man's body line - Block high no longer covers every top strike
  // S596 GRAPPLEMAP2: the ways of the map of positions (fight4m_map.mjs) that no older card covers; sw 'map' = only with TUNE.map
  mnt:    { n: 'Mount', cost: 2, g: 'move', base: 50, at: ['top'], sw: 'map', sk: 'bjj' },
  tback:  { n: 'Take the Back', cost: 2, g: 'move', base: 46, at: ['top'], sw: 'map', sk: 'bjj' },
  rguard: { n: 'Recover Guard', cost: 2, g: 'move', base: 52, at: ['bot'], sw: 'map', sk: 'bjj', mx: 1 },
  bridge: { n: 'Bridge', cost: 2, g: 'move', base: 40, at: ['bot'], sw: 'map', sk: 'wrestle', mx: 1 },
  turtle: { n: 'Turtle Up', cost: 1, g: 'move', base: 60, at: ['bot'], sw: 'map', sk: 'wrestle' },
  turnin: { n: 'Turn In', cost: 2, g: 'move', base: 48, at: ['bot'], sw: 'map', sk: 'bjj', mx: 1 },
  sitg:   { n: 'Sit to Guard', cost: 1, g: 'move', base: 62, at: ['bot'], sw: 'map', sk: 'bjj', mx: 1 },
  rnc:    { n: 'Rear Choke', cost: 2, g: 'sub', base: 52, at: ['top'], sw: 'map', sk: 'bjj' },
  fchoke: { n: 'Front Choke', cost: 2, g: 'sub', base: 44, at: ['top'], sw: 'map', sk: 'bjj' },
  atri:   { n: 'Arm Triangle', cost: 2, g: 'sub', base: 46, at: ['top'], sw: 'map', sk: 'bjj' }, // S596 GRAPPLEMAP4: the third way from Mount
  kim:    { n: 'Kimura', cost: 2, g: 'sub', base: 40, at: ['bot'], sw: 'map', sk: 'bjj' }, // S596 GRAPPLEMAP3 (B3): the second submission from underneath
  kob:    { n: 'Knee on Belly', cost: 2, g: 'move', base: 52, at: ['top'], sw: 'map', sk: 'wrestle' }, // S596 GRAPPLEMAP3 (B2): Side -> Knee on Belly
  // S596 GRAPPLEMAP5 (MMACRIT5): Break Grips (Guard top), Push the Knee (under Knee on Belly), the kicker's Up Kick (Guard bottom), Switch (in a hold)
  grips:  { n: 'Break Grips', cost: 1, g: 'move', base: 70, at: ['top'], sw: 'map', sk: 'wrestle', mx: 1 },
  pushk:  { n: 'Push the Knee', cost: 1, g: 'move', base: 75, at: ['bot'], sw: 'map', sk: 'wrestle', mx: 1 },
  upk:    { n: 'Up Kick', cost: 2, w: 2, dmg: 6, hit: 58, crit: 12, line: 'kick', zone: 'head', at: ['bot'], sw: 'map' },
  swap:   { n: 'Switch', cost: 2, g: 'swap', base: 55, at: ['hold'], sw: 'map', sk: 'bjj' },
  hhit:   { n: 'Hold and Hit', cost: 1, w: 1, dmg: 3, hit: 68, crit: 8, line: 'gnp', zone: 'head', at: ['hold'], sw: 'grapple' },
};
export const BASICS = ['jab', 'bjab', 'cross', 'hook', 'lowk', 'bodyk', 'knee', 'shot', 'tie', 'pummel', 'trip', 'out', 'pull', 'gpunch', 'gbody', 'pass', 'tsub', 'rise', 'bpunch', 'frame', 'sweep', 'gsub', 'esc', 'squeeze', 'hhit', 'mnt', 'tback', 'rguard', 'bridge', 'turtle', 'turnin', 'sitg', 'rnc', 'fchoke', 'kim', 'kob', 'atri', 'grips', 'pushk', 'swap'];
export const STYLES = { box: ['over', 'upper', 'bhook'], kick: ['headk', 'teep', 'hknee', 'elbow', 'kneeshot', 'upk'], wrest: ['elbow', 'upper', 'lock'], sub: ['hknee'] };
export const TUNE = {
  rounds: 3, exch: 10, comboMax: 3, gComboMax: 2,
  hp: 62, bp: 18, st0: 10, stCardio: 3, stBack: 1, stRoundC: 2, tired: 3, tiredHit: 15,
  gmax: 6, regen: 2, breakBack: 3, blockTax: 1, hurt: 0.5,
  block0: 70, blockD: 3, slip0: 26, slipD: 4, rollBonus: 10, back0: 46, backS: 3, clinch: 80, clinchCost: 2, clinchBack: 2, clinchWinnerLeads: 1, coverPen: 10,
  spdHit: 3, timCrit: 3, chinCrit: 2,
  cJab: 10, cBody: 10, cCounter: 15, cHurt: 10, cGassed: 10, cRopes: 10, cTrade: 15, cBroken: 10, cWrong: 10, cPress: 10,
  wrongDmg: 2, pressCost: 1, bank: 1, breathe: 4, judge: 2, kdWin: 3, kdChin: 12, counterW: 2, counterMinW: 1, noKickSlipCounter: 1, tie: 1, heavyMiss: 1,
  sweet: 10, smother: 10, leadGuard: 1, guardCost: 1, guardP: 2, moves: 2, seqMax: 4, slipEnd: 1, corner: 1, cornerSt: 4, cornerBody: 5, cornerHead: 5,
  /* STEP A - KICKS */ kicks: 1,
  lp: 6,         // LEGS bar = 20 + 2 x legs + lp; at 0 he cannot stand: the bout is stopped ('legs')
  kickSk: 4,     // a kick's hit +kickSk for each point of kick skill over 5 (under 5: worse)
  legHit: 10,    // hurt legs (half the bar): his own kicks hit legHit worse, his steps legStep worse
  legStep: 15, stepFloor: 30,
  legSlowLead: 1,// S594 (A3.3): hurt legs cap the leader to at most 1 movement card in an exchange
  checkBack: 3,  // a checked low kick costs the KICKER checkBack of his own legs
  check0: 48, checkD: 5, catch0: 14, catchD: 5,
  mergeCheck: 1, // S594 (A3): Block low covers body AND checks low kicks at checkP; separate Check button hidden
  catchAns: 0,   // S594 (A3): Catch cut as a separate standing answer (0 = off; 1 = S591 separate Catch)
  kickLast: 1,   // a kick ends the combination
  noKickAfterKick: 1, // S594 (B8): once he has thrown a kick in this exchange, his press/counter cannot be a second kick
  lowMid: 1,     // the low kick reaches Mid only
  jamDmg: 0,     // S594 (A3.6): a jammed kick is smothered for 0 damage (matches punch resolution) and opens counter
  jamCounter: 1,
  /* STEP B - WRESTLING, CLINCH TIES, GROUND, HOLD RACE */
  grapple: 1, gSk: 5,
  grd0: 30, holdGrd0: 50, grdD: 5, grdA: 3, // S594 (A3.1): Defend vs Squeeze uses holdGrd0, elsewhere grd0 (30)
  sprawlCost: 2, stuffCost: 2, freeStuffKnee: 1, // S594 (A3.5): sprawler's knee off a stuffed shot is free
  hiGuard: 10,
  hipsBack: 1, hipsCost: 1, hipsPen: 30, // S594 (A1): leader's "Hips back" beside Guard: -30 to Shoot under it, miss = stuffed
  shootAns: 1, shootAnsBase: 40, shootKick: 15, shootHeavy: 5,
  shootKickFirst: 1, // S594 (B1): Shoot under a kick resolves BEFORE the kick; a miss eats the kick with wrong-read crit
  shootUncommit: 20, // S594 (A2): Shoot under an uncommitted punch (light/medium) at Mid gets -20
  gateAns: 1,    // S594 (B3): standing Sprawl only when grapple shown or hidden cards remain; Step in only when kick/Long/hidden
  tieLead: 0,    // S594: standing Tie Up lead cut (0 = off; the Clinch answer enters the clinch)
  clinchMax: 3, dirty: 8, clinchClean: 1, // S594 (A7, B3): cut Body Hook and Uppercut in clinch; dirty boxing penalty 8
  clinchTies: 1, tieKnee: 10, tieTrip: 14, tieHoldCost: 1, outGrdPen: 25, pummelAns: 1, // S594 (A7, B4): clinch ties 0..2, Pummel lead & answer
  pullClinch: 0, pullLead: 0, pullPt: 0, // S594 (A8): Pull Guard in clinch only, and the puller leads once in Guard
  rungDmg: [0.7, 1, 1.3], rungHit: [-8, 0, 8],
  topCost: 2, standQ: 5, guardQuiet: 1, // S594 (A3.4): pitter-patter punches in Guard do not reset the referee's quiet count
  ctrlPt: 1, ctrlByRung: 1, ctrlRung: [0, 1, 1], // S594 (A4): control points by rung (Guard 0, Side 1, Mount 2)
  tdPt: 2, passPt: 1, holdPt: 1,
  botFrame: 1, bpunchAnsOnly: 1, frameEsc: 35, frameStop: 35, frameGrdPen: 40, framePass: 15, frameHit: 15, // S594 (A5, B5): Frame replaces Punch from Below as bottom lead
  tradeTax: 1,   // S594 (B7): Trade costs +1 stamina in the clinch and on the ground
  lock0: 1, squeezeDrain: 1, // tapAt: revision 4 block
  squeezeOne: 1, squeezeCritDrain: 2, failLoosen: 1, // S594 (B2 + cap): Squeeze always +1 lock (crit drains +2 st); failed squeeze loosens 1 lock
  escHoldL: 5, // escHold0 / escHoldD: revision 4 block // S594 (A6): Escape base 35, -5 per lock
  stackAns: 1, stackCost: 2, stack0: 30, stackFailPen: 10, // S594 (A6, B6): Wrestler's Stack answer in a hold (wrestling v bjj)
  holdHit: 1,    // S594 (A6): Hold and Hit card for the holder
  kdFollow: 1, guilt: 42, stallPt: 1, gBreath: 0,
  /* S596 REVISION 2 (MMACRIT2 A + B), 0 = revision 1. A2 teep: pushes only from Mid, drains nothing, a landed Teep keeps no lead. A4 legs: 3 landed low kicks
     = hurt legs, a checked one counts against the kicker. A5/B5 clinch: the man who ties up starts +1 tie, Pummel answer 45 before his card, Step Out no lead,
     Body Lock 50 + 5 x gap + 10 a tie to Side. B3 Knee the Shot (kick v wrestling; a miss = +15 to the shot). B4 a shown kick says only KICK. A3/B1 a failed
     Pass / Get Up / Reverse opens the other man's hold window. A3/A6 a won Frame is not quiet, Mount never. B6 Stand Up cut, Reverse only after a won Frame. */
  teepPushMid: 1, teepDrain: 0, teepNoLead: 1, legCount: 2, checkCounts: 1, tieStart: 1, pummelAns0: 45, pummelFirst: 1, outLead: 1, bodyLock: 1, lockTie: 10,
  kneeShot: 1, kneeShot0: 50, kneeShotDmg: 8, kneeShotMiss: 15, kickHide: 1, scramble: 1, scrLock0: 0, scrBonus: 30, frameBusy: 1, mountBusy: 1, riseCard: 1, sweepFramed: 1, frameUp: 1, scrFramed: 0, escGrdPen: 15,
  /* S596 REVISION 3 (FIGHT4MMA3), 0 = revision 2. pullSure: Pull Guard always lands him on his back (no roll, no Defend; stepping out of reach still makes it short).
     pullTop: after a pull the top man leads (the price of going to his back). botTry: a Triangle or Reverse tried from the bottom scores botTry for the judges even
     when it fails (his bottom game scores). The holder's chain (B7) was NOT built: holds reached 1.2-1.4 a bout without it. */
  legCatch: 2, legCatch0: 60, // (2 = at Mid or Long) the guard player's answer to a shown KICK at Mid: he catches the leg and sits to his back with it (50 + 5 x (his jiu-jitsu - the kicker's kicking)); a miss eats the kick as a wrong read
  botBusy: 1, // 1 = an exchange where the bottom man tried a Triangle or Reverse is not quiet: the referee does not stand up a working guard
  pullWho: 1, // 1 = pullSure only for a guard player (his jiu-jitsu over his wrestling); a striker or wrestler who pulls still rolls
  triMiss: 0, // 1 = a missed Triangle without a Frame drops him to Side (revision 2); 0 = he keeps his Guard
  /* S596 REVISION 4 (FIGHT4MMA4, MMACRIT3 A + B), 0 = revision 3. Map section 13. */
  oneTrade: 1,   // A1: ONE Trade answer - the rules pick his best strike for it (expected damage); the rest is the page's hover
  tapAt: 4, escHold0: 60, escHoldD: 3, // rev 4 race: lock 1 -> 4 taps (3 won Squeezes), Escape 60 - 3 x jiu-jitsu gap - 5 a lock (revision 3: tap at 3, Escape 50 - 5 x gap)
  holdSlip: 1,   // A2: a hold slips one lock each exchange the holder does not Squeeze (Hold and Hit keeps nothing); at 0 it is gone
  defNoFree: 1,  // B1: Defend stops the tighten but never frees; a failed Squeeze never takes the hold under lock 1 - only Escape / Stack free
  holdHide: 1,   // B1: the caught man sees only HOLD (Squeeze or Hold and Hit hidden), as a kick shows only KICK
  ctrlWork: 1,   // B2: Side / Mount score a control point only for work (the top man landed or won a grapple, or the bottom man's move failed)
  gBody: 1,      // B3: the Body Shot card on top
  bodyKickHigh: 10, // A6: Body Kick +10 to hit against Block high (raised hands open the ribs)
  kneeHidden: 1, // A7: Knee the Shot also offered against hidden cards at Close / Mid (a wrong read eats the strikes)
  kneeShotPt: 3, // a landed Knee the Shot scores 3 for the judges (now in the map)
  lockNeed: 2,   // A4: Body Lock needs 2 ties
  outAgainst: 15,// B6: Frame Off (the clinch exit, 1 stamina, a lead again) is 15 harder for each tie against him
  riseGuard: 1, riseLead: 1, // A5: Stand Up for the top man from Guard only, and it gives the lead away
  wrestGate: 6, skillGate: 5,  // B4 (simpler: jiu-jitsu 5+, so the Wrestler keeps his Triangle; strikers lose Pull / Triangle / Reverse): Pull Guard / Triangle / Reverse / the scramble hold need jiu-jitsu 6+; Takedown as a lead, Body Lock and Fake Shot wrestling 6+
  kickOpen: 6,   // B5: with kicking 6+, Low Kick or Teep may OPEN a combination (punches after); one kick a combination
  rollAns: 0,    // B9: Roll cut as a standing answer (slip, block cover it)
  scrLet: 0,     // B9: the scramble's "Let it go" cut (the window is his one hold try)
  pullBackAny: 1,// B7: a man who steps back (Close or Mid) makes even a sure Pull Guard short
  fakeShot: 1, fakeCost: 1, // B8: Fake Shot - a one-card strike shown as GRAPPLE (wrestling 6+): Sprawl and Shoot under cost a read
  mapPts: 1,    // S596 GRAPPLEMAP2: points by way (fight4m_map.mjs PTS) instead of tdPt / passPt
  mapChain: 1,  // S596 GRAPPLEMAP2: a way that works may be followed by a strike from the new place (Mount, then Elbow)
  mapKeep: 1,   // S596 GRAPPLEMAP2: a way that FAILS on its own dice (not stopped by his answer) keeps the lead; stopped = the lead goes to him
  gStrikeMax: 1, // S596 GRAPPLEMAP2: on the ground one strike a combination - the second card is a way
  cStrikeMax: 0, // S596 GRAPPLEMAP2 probe: in the clinch at most this many strikes a combination (0 = no cap)
  squeezePt: 0, // S596 GRAPPLEMAP2 probe: a won Squeeze scores this for the judges (a near submission)
  riseDef: 0,   // S596 GRAPPLEMAP2: Stand Up meets his Defend, and a failed Stand Up opens his scramble (he attacks as you posture up)
  map: 0,       // S596 GRAPPLEMAP2: the ground as a map of positions (fight4m_map.mjs); 0 = revision 4's Guard / Side / Mount rungs
  pullSure: 1, pullTop: 0, botTry: 1, pullPunch: 0, // pullPunch: when a pull lands, the top man throws one free Ground Punch. pullTop and pullPunch were probed and DROPPED (the bot stopped pulling: his place fell to 18-32%)
  /* revision 3 numbers (FIGHT4MMA3 probes, ops/research/s596_fight4m3/p_*.txt): tieStart 1 -> 0 and clinchMax 3 -> 2 (the tie costs a Pummel, the referee breaks sooner),
     shootAnsBase 45 -> 40 (the shoot under was the wrestler's free road down), Escape 45 -> 50 and Defend v Squeeze 35 -> 50 (taps back under 25% of stoppages),
     Get Up 45 -> 55 (CARDS.esc.base), kneeShot0 60 -> 50 (the wrestler reaches his place v the kicker), pullClinch 1 -> 0 (Pull Guard from Close / Mid standing). */
};
export const POOL = {
  hands: { n: 'Hands', style: 'box',   a: { power: 7, speed: 6, timing: 7, defence: 7, chin: 6, body: 6, cardio: 6, kick: 2, wrestle: 4, bjj: 3, legs: 4 } },
  blade: { n: 'Blade', style: 'kick',  a: { power: 6, speed: 6, timing: 6, defence: 7, chin: 6, body: 6, cardio: 6, kick: 8, wrestle: 4, bjj: 4, legs: 7 } },
  anvil: { n: 'Anvil', style: 'wrest', a: { power: 6, speed: 5, timing: 5, defence: 5, chin: 7, body: 7, cardio: 7, kick: 3, wrestle: 8, bjj: 5, legs: 6 } },
  vine:  { n: 'Vine',  style: 'sub',   a: { power: 4, speed: 5, timing: 6, defence: 6, chin: 7, body: 6, cardio: 7, kick: 3, wrestle: 5, bjj: 8, legs: 5 } },
};
