// FIGHT4M MAP OF POSITIONS (S596, TASK GRAPPLEMAP2): on the ground a card in your hand is a WAY OUT of the position you are
// in. The positions and ways are our cut of GrappleMap (public domain, github.com/Eelis/GrappleMap; counts in
// ops/research/s596_grapplemap/), named in plain fight words. Switch: TUNE.map (0 = revision 4's three rungs).
// The clinch stays the three tie positions of revision 4 (even / underhook / double unders = ties 0 / 1 / 2).
import { CARDS, TUNE } from './fight4m_data.mjs';
// each position: rung = the old rung whose hit / damage / control numbers it uses; v = what being on top is worth (bots)
// sx = strikes a combination from here (else TUNE.gStrikeMax, 1): from Mount, Back and Turtle he may throw two
// hit / dmg = the top man's strikes from here (revision 4's rungs were Guard -8 / x0.7, Side 0 / x1, Mount +8 / x1.3)
export const NODES = {
  guard:  { n: 'Guard', rung: 0, v: 0, hit: -8, dmg: 0.7 },
  half:   { n: 'Half Guard', rung: 0, v: 0.8, hit: -4, dmg: 0.85 },
  side:   { n: 'Side Control', rung: 1, v: 1.4, hit: 0, dmg: 0.9 },
  mount:  { n: 'Mount', rung: 2, v: 2.6, hit: 10, dmg: 1.35, sx: 2 },
  back:   { n: 'Back', rung: 2, v: 3.0, hit: 8, dmg: 1.2, sx: 2 },
  turtle: { n: 'Turtle', rung: 1, v: 1.2, hit: 4, dmg: 1.0, sx: 2 },
  kob:    { n: 'Knee on Belly', rung: 1, v: 1.9, hit: 6, dmg: 1.1 }, // S596 GRAPPLEMAP3 (B2): the pin that strikes and opens Mount
};
export const NODE_OF_RUNG = ['guard', 'side', 'mount'];
// THE WAYS: [card, from, who plays it (T top / B bottom), to ('stand' = they stand up; 'hold' = a hold), flip (the bottom man ends on top),
//   modifier on the card's odds, the skill it needs to be in your hand ([skill, minimum]; 'any' = his best of wrestling and jiu-jitsu), where a crit lands]
// points for the judges when a way works: PTS below (BJJ-like: a sweep / reversal 2, a pass 1, mount or back 2; an escape 0)
export const WAYS = [
  ['pass', 'guard', 'T', 'half', 0, 0, null, 'side'], ['rise', 'guard', 'T', 'stand', 0, -15, null],
  ['gsub', 'guard', 'B', 'hold', 0, 0, ['bjj', 5]], ['sweep', 'guard', 'B', 'guard', 1, 0, ['bjj', 5], 'mount'], ['esc', 'guard', 'B', 'stand', 0, 8, null], ['frame', 'guard', 'B', 'guard', 0, 0, null],
  ['pass', 'half', 'T', 'side', 0, -4, null, 'mount'], ['mnt', 'half', 'T', 'mount', 0, -8, ['bjj', 6]], ['rise', 'half', 'T', 'stand', 0, -8, null],
  ['rguard', 'half', 'B', 'guard', 0, 0, null], ['sweep', 'half', 'B', 'half', 1, -6, ['any', 6]], ['esc', 'half', 'B', 'stand', 0, -8, ['wrestle', 6]], ['frame', 'half', 'B', 'half', 0, 0, null],
  ['mnt', 'side', 'T', 'mount', 0, 0, null], ['tback', 'side', 'T', 'back', 0, -8, ['bjj', 6]], ['tsub', 'side', 'T', 'hold', 0, 0, null],
  ['rguard', 'side', 'B', 'half', 0, -6, null, 'guard'], ['turtle', 'side', 'B', 'turtle', 0, 0, null], ['esc', 'side', 'B', 'stand', 0, -20, ['wrestle', 6]], ['frame', 'side', 'B', 'side', 0, 0, null],
  ['tsub', 'mount', 'T', 'hold', 0, 10, null], ['tback', 'mount', 'T', 'back', 0, -4, null],
  // S596 GRAPPLEMAP3: a way behind a switch (9th field = the TUNE key; off = not in any hand)
  ['tback', 'half', 'T', 'back', 0, -8, ['bjj', 7], null, 'mapTbHalf'],
  // S596 GRAPPLEMAP3 (B3 / A3): a second submission from each bottom place - the Kimura (switch mapKim)
  ['kim', 'guard', 'B', 'hold', 0, -4, ['bjj', 6], null, 'mapKim'], ['kim', 'half', 'B', 'hold', 0, 0, ['bjj', 6], null, 'mapKim'], ['kim', 'side', 'B', 'hold', 0, -10, ['bjj', 7], null, 'mapKim'],
  // S596 GRAPPLEMAP3 (B2): Knee on Belly from Side (switch mapKob): it strikes well and opens Mount
  ['kob', 'side', 'T', 'kob', 0, -8, null, null, 'mapKob'], ['mnt', 'kob', 'T', 'mount', 0, 4, null], ['tsub', 'kob', 'T', 'hold', 0, 10, null],
  ['rguard', 'kob', 'B', 'half', 0, -4, null], ['turtle', 'kob', 'B', 'turtle', 0, 0, null], ['esc', 'kob', 'B', 'stand', 0, 0, ['wrestle', 6]], ['frame', 'kob', 'B', 'kob', 0, 0, null],
  ['bridge', 'mount', 'B', 'guard', 1, 0, null], ['rguard', 'mount', 'B', 'half', 0, -10, null], ['frame', 'mount', 'B', 'mount', 0, 0, null],
  ['rnc', 'back', 'T', 'hold', 0, 0, null], ['mnt', 'back', 'T', 'mount', 0, 0, null], ['tsub', 'back', 'T', 'hold', 0, -4, null, null, 'mapBackLock'],
  ['atri', 'mount', 'T', 'hold', 0, 0, null, null, 'mapAtri'], ['sweep', 'kob', 'B', 'guard', 1, -8, ['any', 6], null, 'mapKobRev'], // GRAPPLEMAP4: Arm Triangle from Mount; Reverse from under Knee on Belly // GRAPPLEMAP4: the Arm Lock from the Back
  ['turnin', 'back', 'B', 'guard', 1, -8, null], ['esc', 'back', 'B', 'stand', 0, -18, ['wrestle', 6]], ['frame', 'back', 'B', 'back', 0, 0, null],
  // S596 GRAPPLEMAP4: a third way where one climbs - the Arm Lock from Half (top) and Take the Back from Knee on Belly (he turns away from the knee)
  ['tsub', 'half', 'T', 'hold', 0, -6, null, null, 'mapHalfLock'], ['tback', 'kob', 'T', 'back', 0, -4, null, null, 'mapKobBack'],
  ['tback', 'turtle', 'T', 'back', 0, 8, null], ['fchoke', 'turtle', 'T', 'hold', 0, 0, ['bjj', 5]], ['rise', 'turtle', 'T', 'stand', 0, 0, null],
  ['esc', 'turtle', 'B', 'stand', 0, 12, null], ['sitg', 'turtle', 'B', 'guard', 0, 0, null],
  // S596 GRAPPLEMAP5: Break Grips (Guard top: stays in Guard, his Triangle / Kimura -20 and your Pass +10 next exchange); Push the Knee (under Knee on Belly -> Side)
  ['grips', 'guard', 'T', 'guard', 0, 0, null, null, 'mapGrips'], ['pushk', 'kob', 'B', 'side', 0, 0, null, null, 'mapPushK'],
];
// S596 GRAPPLEMAP5 (MMACRIT5 A1-A5, B2-B6): round 5, applied by the sim over MAP_TUNE unless r4=1 (the control arm). mapPassHit = a won Pass gives a free
// Ground Punch; mapGuardQ = that many quiet exchanges in Guard with no way tried underneath give the top man 1 point; mapGrips (+ mapGripsSub / mapGripsPass) =
// Break Grips; mapCwPay = a counter costs 1 + stop / mapCwPay stamina (floor); mapCwMiss 15 + mapCwCrit = a failed counter gives the way +15 and it lands as a crit;
// mapZone = Defend in a hold names arm or neck; mapSwitch = the holder's Switch (Triangle / Rear Choke / Arm Triangle -> Arm Lock, the Kimura -> Triangle in Guard;
// lock kept, one a hold); mapPullRead = Pull Guard at Close v Sprawl or Knee the Shot is stopped this % (he lands under Side); mapTriMod = Triangle -5;
// mapStackHit = a won Stack lands in Side with a free Ground Punch; mapStyleBot = the kicker's Up Kick lead (his Get Up +mapUpkGetUp next exchange) and the boxer's
// Punch from Below as a lead (the top man's Pass mapBplPass next exchange); mapCut5 = the dead ways out (CUT5); mapPushK = Push the Knee
export const MAP_R5 = { mapPassHit: 1, mapGuardQ: 2, mapGrips: 1, mapGripsLast: 2, mapGripsSub: -20, mapGripsPass: 10, mapCwPay: 30, mapCwMiss: 15, mapCwCrit: 2, mapCwDef: 15, mapMtbMod: -6, mapKobMod: -4, mapZone: 1, mapSwitch: 1,
  mapPullRead: 50, mapPullMid: 1, mapCwRound: 0, mapGuardHoldFail: 1, mapGuardQWork: 1, mapGuardGP: 5, mapKimMod: -8, mapTriMod: -9, mapStackHit: 1, mapStyleBot: 1, mapUpkGetUp: 20, mapBplPass: -15, mapCut5: 1, mapPushK: 1 };
export const MAP_BOT5 = { fxW: 2 };
const CUT5 = { 'esc/back/B': 1, 'esc/kob/B': 1, 'esc/half/B': 1, 'tback/side/T': 1, 'atri/mount/T': 1 };
const WMOD = { 'gsub/guard/B': 'mapTriMod', 'kim/guard/B': 'mapKimMod', 'tback/mount/T': 'mapMtbMod', 'kob/side/T': 'mapKobMod' };
// next-exchange effects (G.fx, always replaced, never mutated: the bots' clones share it): grips (Guard top), upk (Up Kick landed), bpl (Punch from Below landed)
const fxOn = (G, key) => !!G.fx && G.fx[key] !== undefined && G.fx[key] >= G.ex;
const setFx = (G, key, k, d = 1) => { G.fx = { ...(G.fx || {}), [key]: G.ex + d, [key + 'K']: k }; };
function fxMod(G, k, id) { if (!G.fx) return 0; const node = nodeOf(G); let m = 0;
  if (fxOn(G, 'grips') && node === 'guard') { if (G.fx.gripsK === k && id === 'pass') m += TUNE.mapGripsPass || 0; if (G.fx.gripsK !== k && (id === 'gsub' || id === 'kim')) m += TUNE.mapGripsSub || 0; }
  if (fxOn(G, 'upk') && G.fx.upkK === k && id === 'esc') m += TUNE.mapUpkGetUp || 0;
  if (fxOn(G, 'bpl') && G.fx.bplK !== k && id === 'pass') m += TUNE.mapBplPass || 0;
  return m; }
// a strike landed from underneath: the Up Kick / the boxer's led Punch from Below set their next-exchange effect
export function hitFx(G, k, id, led) { if (!TUNE.mapStyleBot || G.top === k) return; if (id === 'upk') setFx(G, 'upk', k); else if (id === 'bpunch' && led) setFx(G, 'bpl', k); }
// the bots' edge for the effects that are live (player 0's view)
export const fxEdge = (G, w) => { if (!G.fx || !w) return 0; let v = 0; for (const key of ['grips', 'upk', 'bpl']) if (fxOn(G, key)) v += G.fx[key + 'K'] === 0 ? w : -w; return v; };
// the hold's target: arm or neck (a hold with no card - the guillotine, a scramble hold - is the neck from underneath, the arm from on top)
const ZONE = { kim: 'arm', tsub: 'arm', gsub: 'neck', rnc: 'neck', atri: 'neck', fchoke: 'neck' };
export const zoneOfHold = (h) => (h ? ZONE[h.id] || (h.from === 'top' ? 'arm' : 'neck') : '');
// the Switch: where the hold goes ('' = no Switch from here); one a hold
export const swapTo = (G) => { const h = G.hold; if (!TUNE.mapSwitch || !h || h.sw) return ''; if (h.id === 'gsub' || h.id === 'rnc' || h.id === 'atri') return 'tsub'; if (h.id === 'kim' && h.from === 'bot' && nodeOf(G) === 'guard') return 'gsub'; return ''; };
// strikes each place allows (top man; the bottom man's Punch from Below stays an answer)
// the map's own numbers, applied over TUNE by the sim's map=1 (TUNE.map stays 0 by default: revision 4 is the control arm)
// GRAPPLEMAP4: mapNoTurtle = the Turtle cut; Get Up from Side / Knee on Belly is a two-step stand-up open to every man (mapUpMod on the card; the second step
// mapUp2 + 5 x wrestling gap, a miss = he gives his back: the top man takes the Back, mapUpBackPt); mapHalfLock / mapKobBack = the third ways; mapDrag = the
// Arm Drag (rules: answers / armDrag), the submission man's clinch answer to Pummel / Trip / Body Lock, jiu-jitsu 6+; a miss gives the card +mapDragMiss
export const MAP_TUNE = { mapDomPts0: 1, mapNoTurtle: 1, mapUpMod: 10, mapUp2: 60, mapUpBackPt: 2, mapHalfLock: 1, mapKobBack: 1, mapBackLock: 1, mapAtri: 1, mapKobRev: 0, mapDrag: 45, mapDragMiss: 10, map: 1, escHold0: 64, riseDef: 1, mapCounter: 1, mapCwCost: 1, mapCwMiss: 10, mapHoldLand: 1, mapRepeat: 10, mapKim: 1, mapKob: 1, mapTurtleSpin: 0, mapRiseCost: 1, mapFailTurtle: 0, mapTurtleLead: 0, mapCwTopStay: 1 };
// GRAPPLEMAP3: escHold0 76 -> 64 (A3); mapCounter = counter-ways (A1 / B1); mapHoldLand = holds and Frame crits land through enter() (A2);
// mapRepeat = a second strike in the same place -10 to hit, not from Mount or Knee on Belly (B2); mapKim / mapKob = the Kimura and Knee on Belly ways;
// mapTurtleSpin = the sprawler's Go Behind off a stuffed shot lands on the Turtle (A4 / B5); mapRiseCost = Stand Up costs +1 (A6)
export const MAP_BOT = { strikerSafe: 0, mapV: 2.5, noPullWr: 1, sqz3: 1 }; // GRAPPLEMAP3 (B7): bot fixes, map only
export const PTS = { pass: 1, mnt: 2, tback: 2, sweep: 2, bridge: 2, turnin: 1, kob: 1 };
export const STRIKES = { guard: ['gpunch', 'gbody'], half: ['gpunch', 'gbody', 'elbow'], side: ['gpunch', 'gbody', 'elbow'], mount: ['gpunch', 'elbow'], back: ['gpunch'], turtle: ['gpunch', 'gbody'], kob: ['gpunch', 'gbody', 'elbow'] };
// S596 GRAPPLEMAP3 COUNTER-WAYS (MMACRIT4 A1 / B1): each way has one named answer for the other man. It is his Defend with a name and a
// place: when it stops the way he moves there ('' = he stays; the lead is his either way). A counter that misses gives the way +mapCwMiss.
export const CW_N = { kshield: 'Knee Shield', upkick: 'Up Kick', stack: 'Stack', hidearm: 'Hide the Arm', base: 'Base Out', drag: 'Drag Down', flat: 'Flatten',
  underhook: 'Underhook', kneein: 'Knee In', facehim: 'Face Him', crossface: 'Crossface', whizzer: 'Whizzer', shrimp: 'Shrimp Out', elbowesc: 'Elbow Escape',
  post: 'Post', handfight: 'Hand Fight', drive: 'Drive the Knee', turnin: 'Turn In', hooks: 'Hooks In', rollout: 'Roll Through', spin: 'Spin Behind', single: 'Single Leg' };
const CW = { 'pass/guard/T': ['kshield', '', 1], 'rise/guard/T': ['upkick', '', 1], 'gsub/guard/B': ['stack', 'side'], 'kim/guard/B': ['hidearm', 'half'], 'sweep/guard/B': ['base', 'half'], 'esc/guard/B': ['drag', ''],
  'pass/half/T': ['underhook', 'guard'], 'mnt/half/T': ['kneein', 'guard'], 'tback/half/T': ['facehim', 'guard'], 'rise/half/T': ['upkick', ''],
  'rguard/half/B': ['crossface', 'side'], 'sweep/half/B': ['whizzer', 'side'], 'kim/half/B': ['hidearm', 'side'], 'esc/half/B': ['drag', ''],
  'mnt/side/T': ['kneein', 'half'], 'tback/side/T': ['facehim', 'guard'], 'tsub/side/T': ['hidearm', 'half'], 'kob/side/T': ['shrimp', 'half'], 'turtle/kob/B': ['flat', 'side'],
  'rguard/side/B': ['crossface', ''], 'turtle/side/B': ['flat', ''], 'esc/side/B': ['drag', ''], 'kim/side/B': ['hidearm', ''],
  'mnt/kob/T': ['kneein', 'half'], 'tsub/kob/T': ['hidearm', 'side'], 'rguard/kob/B': ['crossface', 'side'], 'esc/kob/B': ['drag', 'side'],
  'tsub/mount/T': ['hidearm', ''], 'tback/mount/T': ['elbowesc', 'half'], 'bridge/mount/B': ['post', ''], 'rguard/mount/B': ['crossface', ''],
  'rnc/back/T': ['handfight', ''], 'mnt/back/T': ['turnin', 'guard'], 'turnin/back/B': ['hooks', ''], 'esc/back/B': ['drag', ''],
  'tback/turtle/T': ['rollout', 'guard'], 'tsub/half/T': ['hidearm', ''], 'tsub/back/T': ['hidearm', ''], 'atri/mount/T': ['handfight', ''], 'sweep/kob/B': ['base', ''], 'tback/kob/T': ['facehim', 'half'], 'fchoke/turtle/T': ['handfight', ''], 'rise/turtle/T': ['single', ''], 'esc/turtle/B': ['flat', 'side'], 'sitg/turtle/B': ['spin', 'back'], 'grips/guard/T': ['handfight', ''], 'pushk/kob/B': ['drive', ''] };
// the counter of the way k shows (card id), or null; Frame's answer is Flatten everywhere
export const counterOf = (G, k, id) => { const w = wayOf(G, k, id); if (!w) return null; const c = id === 'frame' ? ['flat', ''] : CW[id + '/' + w[1] + '/' + w[2]] || ['flat', '']; return { id: c[0], n: CW_N[c[0]], to: c[1], fr: c[2] || 0, way: id }; };
// the counter worked: the man who answered moves (top stays top - every counter keeps who is on top); fr = it also frames him (his next way out is easier: mapCwFrame)
export function counterMove(G, cw, who = -1) { if (TUNE.mapCwTopStay && who === G.top && cw.id !== 'stack') cw = { ...cw, to: '' }; /* the top man's counter holds him where he is; only the Stack passes */ if (cw.id === 'stack' && TUNE.mapStackTo) cw = { ...cw, to: ['side', '', 'half'][TUNE.mapStackTo] }; if (cw.to && cw.to !== nodeOf(G)) enter(G, cw.to, G.top); else G.nHit = 0; if (cw.fr && TUNE.mapCwFrame) G.framed = 2; }
// S596 GRAPPLEMAP3 (A2): every hold ending lands on a named place through enter(). [place, flip] - flip: the man underneath comes up on top
const HOLD_ESC = { atri: ['half', 0], gsub: ['side', 0], kim: ['side', 0], tsub: ['half', 0], rnc: ['turtle', 0], fchoke: ['guard', 1] };
const HOLD_FAIL = { tsub: { side: 'half', mount: 'side', kob: 'side', half: 'guard', back: ['guard', 1] }, rnc: { back: 'side' }, atri: { mount: 'half' }, fchoke: { turtle: ['guard', 1] } };
const HOLD_FAIL5 = { gsub: { guard: 'half' }, kim: { guard: 'half' } }; // GRAPPLEMAP5 (mapGuardHoldFail): a Triangle / Kimura from Guard that fails on its own dice opens the guard - the top man is in Half
const FRAME_CRIT = { mount: 'half', back: 'turtle', side: 'half', kob: 'half', turtle: 'guard', half: 'guard' };
// the hold h is gone (escaped, stacked, slipped, loosened): where they are now
export function holdGone(G, h) { const e = (TUNE.mapNoTurtle && h.id === 'rnc' ? ['guard', 1] : HOLD_ESC[h.id]) || (h.from === 'top' ? ['guard', 0] : ['side', 0]); enter(G, e[0], e[1] ? 1 - G.top : G.top); }
// a hold tried and failed (not stopped by his answer): where the holder ends; returns true when the map moved them
export function holdFailed(G, id) { const t = (HOLD_FAIL[id] || (TUNE.mapGuardHoldFail && HOLD_FAIL5[id]) || {})[nodeOf(G)]; if (!t) return false; const [n, fl] = Array.isArray(t) ? t : [t, 0]; enter(G, n, fl ? 1 - G.top : G.top); return true; }
// a way that fails on its own dice (not stopped): a failed Get Up from Side, Half or Knee on Belly leaves him turtled (mapFailTurtle)
const UP2 = { 'esc/side/B': 1, 'esc/kob/B': 1 }; const up2 = (w) => !!(TUNE.mapNoTurtle && UP2[w[0] + '/' + w[1] + '/' + w[2]]);
const FAIL_TO = { 'esc/side/B': 'turtle', 'esc/half/B': 'turtle', 'esc/kob/B': 'turtle' };
export function failTo(G, k, id) { const w = wayOf(G, k, id); const to = w && TUNE.mapFailTurtle ? FAIL_TO[id + '/' + w[1] + '/' + w[2]] : ''; if (to) enter(G, to, G.top); }
export function frameCrit(G) { const n = TUNE.mapNoTurtle && nodeOf(G) === 'back' ? 'half' : FRAME_CRIT[nodeOf(G)]; if (n) enter(G, n, G.top); }
// S596 GRAPPLEMAP3: a skill bonus on one way ([skill, minimum, TUNE key of the bonus]) and an extra stamina price on one way (TUNE key)
export const XB = { 'rguard/side/B': ['bjj', 7, 'mapRgSide'] };
export const XC = { 'mnt/side/T': 'mapMntSideCost', 'tsub/side/T': 'mapTsubSideCost' };
const BY = new Map(); for (const w of WAYS) BY.set(w[0] + '/' + w[1] + '/' + w[2], w);
export const nodeOf = (G) => { if (G.pos !== 'ground') return ''; if (!G.node || NODES[G.node].rung !== G.rung) { G.node = NODE_OF_RUNG[G.rung]; } return G.node; };
export const roleOf = (G, k) => (G.top === k ? 'T' : 'B');
export const wayOf = (G, k, id) => BY.get(id + '/' + nodeOf(G) + '/' + roleOf(G, k)) || null;
const skillOk = (f, need) => !need || (need[0] === 'any' ? Math.max(f.a.wrestle, f.a.bjj) : f.a[need[0]] ?? 5) >= need[1];
// may he play this card here? (called by canPlay for 'top' / 'bot' when TUNE.map)
export function mapAllows(G, k, id, asAns) { const c = CARDS[id], f = G.f[k], node = nodeOf(G), P = roleOf(G, k);
  if (!c.g) { if (id === 'bpunch') return P === 'B' && (asAns || !TUNE.bpunchAnsOnly || (!!TUNE.mapStyleBot && f.style === 'box')); if (id === 'upk') return P === 'B' && !asAns && !!TUNE.mapStyleBot && node === 'guard'; return P === 'T' && (STRIKES[node] || []).includes(id); }
  const w = wayOf(G, k, id); if (!w || !(skillOk(f, w[6]) || up2(w)) || (w[8] && !TUNE[w[8]])) return false;
  if (TUNE.mapNoTurtle && (w[1] === 'turtle' || w[3] === 'turtle')) return false;
  if (TUNE.mapCut5 && CUT5[id + '/' + w[1] + '/' + w[2]]) return false; // GRAPPLEMAP5: the dead ways are cut // GRAPPLEMAP4: the Turtle is cut (folded into the two-step Get Up)
  if (id === 'frame' && (!TUNE.botFrame || G.framed > 0)) return false;
  if (id === 'grips' && TUNE.mapGuardGP && G.f[1 - k].a.bjj < TUNE.mapGuardGP + 1) return false; // GRAPPLEMAP5: Break Grips only against a guard player (his grips are the danger)
  if (id === 'rise' && !TUNE.riseCard) return false;
  return true; }
// the revisit price: a way back to a place he has stood in this time on the ground costs +1 (a chain cannot loop)
export const placeKey = (node, top) => '|' + node + ':' + top;
export function revisit(G, k, id) { const w = wayOf(G, k, id); if (!w || w[3] === 'hold' || w[3] === 'stand' || w[3] === nodeOf(G)) return 0; const top = w[4] ? k : G.top; return (G.visit || '').includes(placeKey(w[3], top)) ? 1 : 0; }
export function enter(G, node, top) { if (G.node !== node) G.gq = 0; G.node = node; G.rung = NODES[node].rung; G.top = top; G.nHit = 0; G.visit = (G.visit || '') + placeKey(node, top); }
// a way that moves him (not a hold, not Frame, not standing up) may be followed by a strike from the new place (TUNE.mapChain)
export const chainWay = (G, k, id) => { if (!TUNE.mapChain || !TUNE.map || G.pos !== 'ground' || G.hold) return false; const w = wayOf(G, k, id); return !!w && w[3] !== 'hold' && w[3] !== 'stand' && id !== 'frame'; };
export const chainWayAny = (G, k, id) => { if (!TUNE.map || G.pos !== 'ground' || G.hold) return false; const w = wayOf(G, k, id); return !!w && w[3] !== 'hold' && w[3] !== 'stand' && id !== 'frame'; };
// the odds modifier of the way (godds adds it)
export const wayMod = (G, k, id) => { const w = wayOf(G, k, id); if (!w) return 0; const key = id + '/' + w[1] + '/' + w[2], xb = XB[key]; return w[5] + (up2(w) ? TUNE.mapUpMod || 0 : 0) + (xb && skillOk(G.f[k], xb) ? TUNE[xb[2]] || 0 : 0) + (TUNE[WMOD[key]] || 0) + fxMod(G, k, id); };
// the extra stamina price of a way (XC), added by cardCost
export const wayCost = (G, k, id) => { const w = wayOf(G, k, id); return w ? (TUNE[XC[id + '/' + w[1] + '/' + w[2]]] || 0) + (id === 'rise' ? TUNE.mapRiseCost || 0 : 0) : 0; };
// a won way: move to its place. Returns the result word, or '' when the card is not a way here (the old rules handle it).
export function mapMove(G, k, id, crit, h) { const w = wayOf(G, k, id); if (!w || w[3] === 'hold' || id === 'frame') return '';
  const o = 1 - k; if (id !== 'grips') G.gChain = (G.gChain || 0) + 1; h.stat(G, 'way_' + w[1] + '_' + w[2] + '_' + id);
  if (id === 'grips') { setFx(G, 'grips', k, TUNE.mapGripsLast || 1); G.framed = 0; h.stat(G, 'gripsWon'); return 'guard'; } // GRAPPLEMAP5: Break Grips stays in Guard
  if (w[3] === 'stand' && up2(w)) { const f = G.f[k], fo = G.f[o], p2 = Math.max(5, Math.min(95, TUNE.mapUp2 + TUNE.gSk * (f.a.wrestle - fo.a.wrestle))); G.rolls++; h.stat(G, 'up2Try');
    if (Math.floor(G.r() * 100) + 1 > p2) { enter(G, 'back', G.top); G.framed = 0; h.stat(G, 'up2Back'); if (TUNE.mapUpBackPt) h.score(G, o, TUNE.mapUpBackPt); G.cur.gwin = o; return 'back'; } }
  if (w[3] === 'stand') { G.pos = 'stand'; G.framed = 0; h.setRange(G, 2); if (id === 'rise') { h.stat(G, 'topStood'); if (TUNE.riseLead) G.cur.gwin = o; } else h.stat(G, 'gotUp'); return 'stand'; }
  const to = crit && w[7] ? w[7] : w[3], top = w[4] ? k : G.top; enter(G, to, top); G.framed = 0;
  const pt = TUNE.mapDomPts0 && ['mount', 'back'].includes(w[1]) && ['mount', 'back'].includes(to) ? 0 : TUNE.mapPts ? PTS[id] || 0 : w[4] ? TUNE.tdPt : w[2] === 'T' ? TUNE.passPt : 0; if (pt) h.score(G, k, pt);
  if (w[4]) h.stat(G, 'swept'); else if (w[2] === 'B') h.stat(G, 'reguard');
  if (to === 'turtle' && w[2] === 'B' && TUNE.mapTurtleLead) { G.cur.gwin = o; h.stat(G, 'turtleUp'); } // GRAPPLEMAP3: the Turtle is a shell - the man on top leads
  return to; }
