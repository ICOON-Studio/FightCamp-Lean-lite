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
};
export const NODE_OF_RUNG = ['guard', 'side', 'mount'];
// THE WAYS: [card, from, who plays it (T top / B bottom), to ('stand' = they stand up; 'hold' = a hold), flip (the bottom man ends on top),
//   modifier on the card's odds, the skill it needs to be in your hand ([skill, minimum]; 'any' = his best of wrestling and jiu-jitsu), where a crit lands]
// points for the judges when a way works: PTS below (BJJ-like: a sweep / reversal 2, a pass 1, mount or back 2; an escape 0)
export const WAYS = [
  ['pass', 'guard', 'T', 'half', 0, 0, null, 'side'], ['rise', 'guard', 'T', 'stand', 0, -25, null],
  ['gsub', 'guard', 'B', 'hold', 0, 0, ['bjj', 5]], ['sweep', 'guard', 'B', 'guard', 1, 0, ['bjj', 5], 'mount'], ['esc', 'guard', 'B', 'stand', 0, 8, null], ['frame', 'guard', 'B', 'guard', 0, 0, null],
  ['pass', 'half', 'T', 'side', 0, -4, null, 'mount'], ['mnt', 'half', 'T', 'mount', 0, -14, ['bjj', 6]], ['rise', 'half', 'T', 'stand', 0, -15, null],
  ['rguard', 'half', 'B', 'guard', 0, 0, null], ['sweep', 'half', 'B', 'half', 1, -6, ['any', 6]], ['esc', 'half', 'B', 'stand', 0, -8, ['wrestle', 6]], ['frame', 'half', 'B', 'half', 0, 0, null],
  ['mnt', 'side', 'T', 'mount', 0, 0, null], ['tback', 'side', 'T', 'back', 0, -8, ['bjj', 6]], ['tsub', 'side', 'T', 'hold', 0, 0, null],
  ['rguard', 'side', 'B', 'half', 0, -6, null, 'guard'], ['turtle', 'side', 'B', 'turtle', 0, 0, ['wrestle', 5]], ['esc', 'side', 'B', 'stand', 0, -20, ['wrestle', 6]], ['frame', 'side', 'B', 'side', 0, 0, null],
  ['tsub', 'mount', 'T', 'hold', 0, 0, null], ['tback', 'mount', 'T', 'back', 0, 0, null],
  ['bridge', 'mount', 'B', 'guard', 1, 0, null], ['rguard', 'mount', 'B', 'half', 0, -10, null], ['frame', 'mount', 'B', 'mount', 0, 0, null],
  ['rnc', 'back', 'T', 'hold', 0, 0, null], ['mnt', 'back', 'T', 'mount', 0, 0, null],
  ['turnin', 'back', 'B', 'guard', 1, -8, null], ['esc', 'back', 'B', 'stand', 0, -18, ['wrestle', 6]], ['frame', 'back', 'B', 'back', 0, 0, null],
  ['tback', 'turtle', 'T', 'back', 0, 8, null], ['fchoke', 'turtle', 'T', 'hold', 0, 0, ['bjj', 5]], ['rise', 'turtle', 'T', 'stand', 0, 0, null],
  ['esc', 'turtle', 'B', 'stand', 0, 4, null], ['sitg', 'turtle', 'B', 'guard', 0, 0, null],
];
// strikes each place allows (top man; the bottom man's Punch from Below stays an answer)
// the map's own numbers, applied over TUNE by the sim's map=1 (TUNE.map stays 0 by default: revision 4 is the control arm)
export const MAP_TUNE = { map: 1, escHold0: 76, riseDef: 1 };
export const MAP_BOT = { mapV: 2.5 };
export const PTS = { pass: 1, mnt: 2, tback: 2, sweep: 2, bridge: 2, turnin: 1 };
export const STRIKES = { guard: ['gpunch', 'gbody'], half: ['gpunch', 'gbody', 'elbow'], side: ['gpunch', 'gbody', 'elbow'], mount: ['gpunch', 'elbow'], back: ['gpunch'], turtle: ['gpunch', 'gbody'] };
const BY = new Map(); for (const w of WAYS) BY.set(w[0] + '/' + w[1] + '/' + w[2], w);
export const nodeOf = (G) => { if (G.pos !== 'ground') return ''; if (!G.node || NODES[G.node].rung !== G.rung) { G.node = NODE_OF_RUNG[G.rung]; } return G.node; };
export const roleOf = (G, k) => (G.top === k ? 'T' : 'B');
export const wayOf = (G, k, id) => BY.get(id + '/' + nodeOf(G) + '/' + roleOf(G, k)) || null;
const skillOk = (f, need) => !need || (need[0] === 'any' ? Math.max(f.a.wrestle, f.a.bjj) : f.a[need[0]] ?? 5) >= need[1];
// may he play this card here? (called by canPlay for 'top' / 'bot' when TUNE.map)
export function mapAllows(G, k, id, asAns) { const c = CARDS[id], f = G.f[k], node = nodeOf(G), P = roleOf(G, k);
  if (!c.g) { if (id === 'bpunch') return P === 'B' && (asAns || !TUNE.bpunchAnsOnly); return P === 'T' && (STRIKES[node] || []).includes(id); }
  const w = wayOf(G, k, id); if (!w || !skillOk(f, w[6])) return false;
  if (id === 'frame' && (!TUNE.botFrame || G.framed > 0)) return false;
  if (id === 'rise' && !TUNE.riseCard) return false;
  return true; }
// the revisit price: a way back to a place he has stood in this time on the ground costs +1 (a chain cannot loop)
export const placeKey = (node, top) => '|' + node + ':' + top;
export function revisit(G, k, id) { const w = wayOf(G, k, id); if (!w || w[3] === 'hold' || w[3] === 'stand' || w[3] === nodeOf(G)) return 0; const top = w[4] ? k : G.top; return (G.visit || '').includes(placeKey(w[3], top)) ? 1 : 0; }
export function enter(G, node, top) { G.node = node; G.rung = NODES[node].rung; G.top = top; G.visit = (G.visit || '') + placeKey(node, top); }
// a way that moves him (not a hold, not Frame, not standing up) may be followed by a strike from the new place (TUNE.mapChain)
export const chainWay = (G, k, id) => { if (!TUNE.mapChain || !TUNE.map || G.pos !== 'ground' || G.hold) return false; const w = wayOf(G, k, id); return !!w && w[3] !== 'hold' && w[3] !== 'stand' && id !== 'frame'; };
export const chainWayAny = (G, k, id) => { if (!TUNE.map || G.pos !== 'ground' || G.hold) return false; const w = wayOf(G, k, id); return !!w && w[3] !== 'hold' && w[3] !== 'stand' && id !== 'frame'; };
// the odds modifier of the way (godds adds it)
export const wayMod = (G, k, id) => { const w = wayOf(G, k, id); return w ? w[5] : 0; };
// a won way: move to its place. Returns the result word, or '' when the card is not a way here (the old rules handle it).
export function mapMove(G, k, id, crit, h) { const w = wayOf(G, k, id); if (!w || w[3] === 'hold' || id === 'frame') return '';
  const o = 1 - k; G.gChain = (G.gChain || 0) + 1; h.stat(G, 'way_' + w[1] + '_' + w[2] + '_' + id);
  if (w[3] === 'stand') { G.pos = 'stand'; G.framed = 0; h.setRange(G, 2); if (id === 'rise') { h.stat(G, 'topStood'); if (TUNE.riseLead) G.cur.gwin = o; } else h.stat(G, 'gotUp'); return 'stand'; }
  const to = crit && w[7] ? w[7] : w[3], top = w[4] ? k : G.top; enter(G, to, top); G.framed = 0;
  const pt = TUNE.mapPts ? PTS[id] || 0 : w[4] ? TUNE.tdPt : w[2] === 'T' ? TUNE.passPt : 0; if (pt) h.score(G, k, pt);
  if (w[4]) h.stat(G, 'swept'); else if (w[2] === 'B') h.stat(G, 'reguard');
  return to; }
