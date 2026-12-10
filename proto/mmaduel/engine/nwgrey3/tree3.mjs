// NWGREY3 (S612) trees + signatures, greybox: BOXING and WRESTLING (one striker, one grappler), two trees an art, 3 rows x 3 nodes +
// one capstone (docs/NWBUILD1_COMPARE.md section 5). 10 points an art a run; a row-2 node needs 2 points in its tree, a row-3 node 4,
// the capstone 6 (so one capstone an art). Every node is a rule on an existing hook, a family stamp, or a SIGNATURE (a copy of one of
// the art's own deck cards, outside the deck, cooldown in his own turns - nwgrey3/sig3.mjs). No new card.
// Pure: no engine import (thr.mjs calls these from its hooks; rules.nwTree on). Owned codes sit in rules.nwThr[fighter] like the ladder.
export const TREES = {
  BOXING: {
    BO: { name: 'Out-fighter', nodes: ['BO1', 'BO2', 'BO3', 'BO4', 'BO5', 'BO6', 'BO7', 'BO8', 'BO9'], cap: 'BOX' },
    BP: { name: 'Pressure', nodes: ['BP1', 'BP2', 'BP3', 'BP4', 'BP5', 'BP6', 'BP7', 'BP8', 'BP9'], cap: 'BPX' },
  },
  WRESTLING: {
    WC: { name: 'Chain wrestler', nodes: ['WC1', 'WC2', 'WC3', 'WC4', 'WC5', 'WC6', 'WC7', 'WC8', 'WC9'], cap: 'WCX' },
    WG: { name: 'Ground and pound', nodes: ['WG1', 'WG2', 'WG3', 'WG4', 'WG5', 'WG6', 'WG7', 'WG8', 'WG9'], cap: 'WGX' },
  },
};
// node: [name, what it does, trigger -> what it feeds]; SIG: the signature's deck card and cooldown (his own turns)
export const NODES = {
  BO1: ['Snap jab', 'his FAST punches +1 hit', 'throws a fast punch -> hit chance'],
  BO2: ['Light feet', 'movement cards cost 1 less breath', 'a MOVE card -> breath'],
  BO3: ['Catch and shoot', 'an answer that does not FAIL: his next strike that lands +1 damage', 'his answer -> his next landed strike\'s damage'],
  BO4: ['Double up', 'a punch that lands after another landed that turn +1 damage, once a round', 'a second landed strike -> damage'],
  BO5: ['Signature: Cross', 'a Cross outside the deck, cooldown 5, 1 more breath', 'played -> damage'],
  BO6: ['Slick', 'an answer that does not FAIL gives 1 breath back', 'his answer -> breath'],
  BO7: ['Quick hands', 'the first FAST strike that lands in round 1 +1 damage', 'round 1 -> damage, once a bout'],
  BO8: ['Range finder', 'his FAST strikes cost 1 less breath', 'a fast strike -> breath'],
  BO9: ['Signature: Jab', 'a Jab outside the deck, cooldown 4, 1 more breath', 'played -> damage'],
  BOX: ['Stick and move (capstone)', 'his FAST strikes +1 hit on the feet', 'a fast strike -> hit chance'],
  BP1: ['Heavy hands', 'the first punch that lands in round 2 and in round 3 +1 damage', 'a landed punch -> damage, twice a bout'],
  BP2: ['Body snatcher', 'the first body strike that lands each turn takes 1 breath off him', 'a landed body strike -> his breath'],
  BP3: ['Cut the ring', 'cage cuts and forward steps cost 1 less breath', 'a CAGE / closer MOVE card -> breath'],
  BP4: ['Wobble', 'a landed head hit of 2+ damage also takes 1 breath off him', 'a head hit -> his breath'],
  BP5: ['Signature: Hook', 'a Hook outside the deck, cooldown 3', 'played -> damage'],
  BP6: ['Grit', '+2 breath at every bell', 'the bell -> breath'],
  BP7: ['Finisher', 'the first strike that lands on a rattled head each round +1 damage', 'his head at 6 or less -> damage, once a round'],
  BP8: ['Bully', 'a turn with 2+ strikes landed: +1 Momentum', 'two landed strikes -> Momentum (the shared +1 a round)'],
  BP9: ['Signature: Body Jab', 'a Body Jab outside the deck, cooldown 4, 1 more breath', 'played -> body damage'],
  BPX: ['Body then head (capstone)', 'after a body strike lands, his first head strike that lands that turn +1 damage', 'a landed body strike -> head damage, once a turn'],
  WC1: ['Chain wrestling', 'takedowns and clinch entries cost 1 less breath', 'a TAKEDOWN / CLINCH card -> breath'],
  WC2: ['Level change', 'his takedowns +1 control until he lands one that round', 'a takedown -> control'],
  WC3: ['Clinch control', 'his clinch entries and clinch breaks +1 control', 'a clinch card -> control'],
  WC4: ['Shot from range', 'his takedowns at MID range +1 control', 'a takedown at range -> control'],
  WC5: ['Signature: Double Leg', 'a Double Leg outside the deck, cooldown 3', 'played -> a takedown'],
  WC6: ['Drive', 'a turn in which he lands a takedown takes 1 breath off him', 'a landed takedown -> his breath'],
  WC7: ['Top rest', 'ending his turn on top: 1 breath back', 'on top -> breath'],
  WC8: ['Ride', 'his strikes from the top cost 1 less breath', 'a ground strike -> breath'],
  WC9: ['Signature: Single Leg', 'a Single Leg outside the deck, cooldown 2', 'played -> a takedown'],
  WCX: ['Relentless (capstone)', 'his takedowns +1 control in rounds 2 and 3', 'a takedown -> control'],
  WG1: ['Heavy top', 'the first strike that lands each turn from the top +1 damage', 'a landed ground strike -> damage'],
  WG2: ['Posture up', 'his strikes from the top +1 hit', 'a ground strike -> hit chance'],
  WG3: ['Scrambler', 'escapes and stand-ups cost 1 less breath', 'an ESCAPE / STANDUP card -> breath'],
  WG4: ['Wear him down', 'a strike that lands from the top takes 1 breath off him', 'a landed ground strike -> his breath'],
  WG5: ['Signature: Overhand', 'a Cross outside the deck, cooldown 4, 1 more breath', 'played -> damage'],
  WG6: ['Second breath', 'a turn that starts on 0-2 breath gets 1 more back', 'his low breath -> breath'],
  WG7: ['Heavy hips', 'under him, the bottom man\'s escapes and stand-ups cost 1 more breath', 'his escape cards -> his breath'],
  WG8: ['Second lungs', '+1 breath at every bell', 'the bell -> breath'],
  WG9: ['Signature: Clinch Entry', 'a Clinch Entry outside the deck, cooldown 2', 'played -> the clinch'],
  WGX: ['Smother (capstone)', 'ending his turn on top takes 1 breath off the bottom man, once a round', 'on top -> his breath'],
};
// probe round 1 (docs/nwgrey3/swing_r1.md): Cross cd 3 +16.0, Jab cd 2 +12.7, Pressure Burst 0.06 a bout, Ground Pound 0.14, Side Control 0.01
// round 2: [deck card, cooldown, breath above the card's own]
export const SIGS = { BO5: ['cross', 5, 1], BO9: ['jab', 4, 1], BP5: ['hook', 3, 0], BP9: ['body_jab', 4, 1], WC5: ['double_leg', 3, 0], WC9: ['single_leg', 2, 0], WG5: ['cross', 4, 1], WG9: ['clinch_entry', 2, 0] };
export const sigId = (code) => 'sig_' + code;
export const ROW_NEED = [0, 0, 0, 2, 2, 2, 4, 4, 4]; // points already in the tree a node of that row needs
export const CAP_NEED = 6, ART_POINTS = 10, SIG_SLOTS = 2;
// legal: a set of codes of one art: each node's row need met by the OTHER nodes of its tree, a capstone with 6 nodes of its tree
export function legal(art, codes) {
  const T = TREES[art]; if (!T) return codes.length === 0;
  for (const t of Object.values(T)) {
    const mine = t.nodes.filter((k) => codes.includes(k)), n = mine.length;
    for (const k of mine) if (n - 1 < ROW_NEED[t.nodes.indexOf(k)]) return false;
    if (codes.includes(t.cap) && n < CAP_NEED) return false;
  }
  return codes.every((k) => Object.values(T).some((t) => t.nodes.includes(k) || t.cap === k));
}
// every legal pick of exactly 'pts' points for an art (each node and capstone 1 point); the capstones exclude each other by points
const cache = {};
export function picksOf(art, pts) {
  const key = art + ':' + pts; if (cache[key]) return cache[key];
  const T = TREES[art]; if (!T) return (cache[key] = [[]]);
  const all = Object.values(T).flatMap((t) => [...t.nodes, t.cap]), out = [];
  const rec = (i, cur) => { if (cur.length === pts) { if (legal(art, cur)) out.push(cur.slice()); return; } if (i === all.length || all.length - i < pts - cur.length) return; cur.push(all[i]); rec(i + 1, cur); cur.pop(); rec(i + 1, cur); };
  rec(0, []);
  return (cache[key] = out);
}
// the signatures a pick equips: at most SIG_SLOTS, in tree order
export const sigsOf = (codes) => codes.filter((k) => SIGS[k]).slice(0, SIG_SLOTS);

// ---- the rules (called from nwgrey1/thr.mjs when rules.nwTree; 'has' and 'mom' are thr.mjs's)
const top = (st, pi) => !!st.ground && st.ground.top === pi;
const worn = (o) => o.body <= 10 || o.fat >= 3;
export function hitPlus(st, pi, c, has) {
  const f = st.f[pi]; let n = 0;
  if (has(st, pi, 'BO1') && c.family === 'PUNCH' && c.timing === 'FAST') n++;
  if (has(st, pi, 'BOX') && c.kind === 'STRIKE' && c.timing === 'FAST' && !st.ground) n++;
  if (has(st, pi, 'WG2') && c.family === 'GROUND_STRIKE' && top(st, pi)) n++;
  return n;
}
export function staLess(st, pi, c, has) {
  let n = 0;
  if (has(st, pi, 'BO2') && c.kind === 'MOVE') n++;
  if (has(st, pi, 'BP3') && (c.kind === 'CAGE' || (c.kind === 'MOVE' && c.dir === 'CLOSER'))) n++;
  if (has(st, pi, 'WC1') && (c.kind === 'TAKEDOWN' || c.kind === 'CLINCH')) n++;
  if (has(st, pi, 'WC8') && c.family === 'GROUND_STRIKE' && top(st, pi)) n++;
  if (has(st, pi, 'BO8') && c.kind === 'STRIKE' && c.timing === 'FAST') n++;
  if (has(st, pi, 'WG3') && (c.kind === 'ESCAPE' || c.kind === 'STANDUP')) n++;
  if (has(st, 1 - pi, 'WG7') && top(st, 1 - pi) && (c.kind === 'ESCAPE' || c.kind === 'STANDUP')) n--;
  return n;
}
export function ctrlPlus(st, pi, c, has) {
  const o = st.f[1 - pi]; let n = 0;
  if (c.kind === 'TAKEDOWN') {
    if (has(st, pi, 'WC2') && st.score && st.score[st.round - 1][pi].td === 0) n++;
    if (has(st, pi, 'WC4') && !st.clinch && st.range === 'MID') n++;
    if (has(st, pi, 'WCX') && st.round >= 2) n++;
  }
  if (has(st, pi, 'WC3') && (c.kind === 'CLINCH' || c.clinch_break)) n++;
  return n;
}
export function dmgPlus(st, a, c, zone, has, mark) {
  const f = st.f[a], o = st.f[1 - a]; let n = 0;
  if (has(st, a, 'BO3') && f.nwCS) { f.nwCS = 0; n++; mark(st, a, 'BO3'); }
  if (has(st, a, 'BO4') && c.family === 'PUNCH' && f.landed >= 1 && f.nwBO4R !== st.round) { f.nwBO4R = st.round; n++; mark(st, a, 'BO4'); }
  if (has(st, a, 'BO7') && c.timing === 'FAST' && st.round === 1 && !f.nwBO7) { f.nwBO7 = 1; n++; mark(st, a, 'BO7'); }
  if (has(st, a, 'BP1') && c.family === 'PUNCH' && st.round >= 2 && f.nwBP1R !== st.round) { f.nwBP1R = st.round; n++; mark(st, a, 'BP1'); }
  if (has(st, a, 'BP7') && zone === 'HEAD' && o.head <= 6 && f.nwBP7R !== st.round) { f.nwBP7R = st.round; n++; mark(st, a, 'BP7'); }
  if (has(st, a, 'BPX') && zone === 'HEAD' && f.nwBodyAct === st.actNo && f.nwBPXA !== st.actNo) { f.nwBPXA = st.actNo; n++; mark(st, a, 'BPX'); }
  if (has(st, a, 'WG1') && top(st, a) && f.landed === 0) { n++; mark(st, a, 'WG1'); }
  return n;
}
// after the damage landed: returns breath to take off him (the caller caps it at 1)
export function landed(st, a, zone, dmg, has, mark) {
  const f = st.f[a]; let n = 0;
  if (has(st, a, 'BPX') && zone === 'BODY' && dmg > 0) f.nwBodyAct = st.actNo;
  if (has(st, a, 'BP4') && zone === 'HEAD' && dmg >= 2) { n++; mark(st, a, 'BP4'); }
  if (has(st, a, 'BP2') && zone === 'BODY' && dmg > 0 && f.nwBP2A !== st.actNo) { f.nwBP2A = st.actNo; n++; mark(st, a, 'BP2'); }
  if (has(st, a, 'WG4') && top(st, a) && dmg > 0) { n++; mark(st, a, 'WG4'); }
  return n;
}
// a FULL answer: returns { mom, sta } gains (mom goes through the shared once-a-round cap)
// every answer (res FULL / PARTIAL / FAIL): returns { mom, sta } gains (mom goes through the shared once-a-round cap)
export function answered(st, d, rc, res, has, mark) {
  const o = { mom: 0, sta: 0 };
  if (res === 'FAIL') return o;
  if (has(st, d, 'BO3')) { st.f[d].nwCS = 1; mark(st, d, 'BO3A'); }
  if (has(st, d, 'BO6')) { o.sta++; mark(st, d, 'BO6'); }
  return o;
}
export function endTurn(st, a, has, mark) {
  const f = st.f[a], o = { mom: 0, his: 0, own: 0 };
  if (has(st, a, 'BP8') && f.landed >= 2) { o.mom++; mark(st, a, 'BP8'); }
  if (has(st, a, 'WC7') && top(st, a)) { o.own++; mark(st, a, 'WC7'); }
  if (has(st, a, 'WGX') && top(st, a) && f.nwWGXR !== st.round) { f.nwWGXR = st.round; o.his++; mark(st, a, 'WGX'); }
  if (has(st, a, 'WC6') && st.score) { const td = st.score[st.round - 1][a].td, prev = f.nwTdR === st.round ? f.nwTd : 0; if (td > prev) { o.his++; mark(st, a, 'WC6'); } f.nwTd = td; f.nwTdR = st.round; }
  return o;
}
export const bellSta = (st, pi, has) => (has(st, pi, 'BP6') ? 2 : has(st, pi, 'WG8') ? 1 : 0);
export const recLow = (st, f, has) => (has(st, f.idx, 'WG6') && f.sta <= 2 ? 1 : 0);
export const opens = () => false; // round 1's Ring general (opens rounds 2 and 3) moved +1.2: replaced by Range finder
