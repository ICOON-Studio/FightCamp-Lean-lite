// NWGREY4 (S614) trees for EVERY art on ONE BUDGET, greybox. Two trees an art, 3 rows x 3 nodes + a capstone; a node costs 1 point
// and a capstone 2 FROM THE SAME POINTS as the six bars (nwgrey4/budget4.mjs): a run-end fighter has 20 points in all. A row-2 node
// needs 1 node of its tree, a row-3 node 2, the capstone 3. Every node is a rule on a hook the engine already has (nwgrey1/thr.mjs
// calls these when rules.nwTree === 4) or a SIGNATURE (a copy of a deck card outside the deck, nwgrey3/sig3.mjs's cooldown rules;
// two arms, SIGS4.A / SIGS4.B). No new card. The node bar: worth one bar point, a node alone +1.5 to +2.5 (none above 3.5), a
// capstone +3 to +5, a signature +2 to +4 (none above 5) - measured by nwgrey4/run4.mjs node. Pure: no engine import.
// Sizing rules learned in NWGREY3 (docs/NWGREY3_RESULT.md section 2): +1 damage once a round is worth 5-7, so damage nodes fire once a
// bout; +1 hit / -1 breath on a common card class is worth 2-3; his-breath and Momentum triggers 1-2.
export const TREES = {
  BOXING: {
    BO: { name: 'Out-fighter', nodes: ['BO1', 'BO2', 'BO3', 'BO4', 'BO5', 'BO6', 'BO7', 'BO8', 'BO9'], cap: 'BOX' },
    BP: { name: 'Pressure', nodes: ['BP1', 'BP2', 'BP3', 'BP4', 'BP5', 'BP6', 'BP7', 'BP8', 'BP9'], cap: 'BPX' },
  },
  KICKBOXING: {
    KT: { name: 'Technician', nodes: ['KT1', 'KT2', 'KT3', 'KT4', 'KT5', 'KT6', 'KT7', 'KT8', 'KT9'], cap: 'KTX' },
    KP: { name: 'Power kicker', nodes: ['KP1', 'KP2', 'KP3', 'KP4', 'KP5', 'KP6', 'KP7', 'KP8', 'KP9'], cap: 'KPX' },
  },
  WRESTLING: {
    WC: { name: 'The shot', nodes: ['WC1', 'WC2', 'WC3', 'WC4', 'WC5', 'WC6', 'WC7', 'WC8', 'WC9'], cap: 'WCX' },
    WG: { name: 'Cage and clinch', nodes: ['WG1', 'WG2', 'WG3', 'WG4', 'WG5', 'WG6', 'WG7', 'WG8', 'WG9'], cap: 'WGX' },
  },
  BJJ: {
    JG: { name: 'Guard player', nodes: ['JG1', 'JG2', 'JG3', 'JG4', 'JG5', 'JG6', 'JG7', 'JG8', 'JG9'], cap: 'JGX' },
    JB: { name: 'Passer', nodes: ['JB1', 'JB2', 'JB3', 'JB4', 'JB5', 'JB6', 'JB7', 'JB8', 'JB9'], cap: 'JBX' },
  },
};
// node: [name, what it does, trigger -> what it feeds]
export const NODES = {
  BO1: ['Snap jab','his jabs +1 hit','a jab -> hit chance'],
  BO2: ['Light feet', 'movement cards cost 1 less breath', 'a MOVE card -> breath'],
  BO3: ['Catch and shoot','after a FULL answer, his strikes +1 hit in his next turn, once a round','a FULL answer -> hit chance'],
  BO4: ['Double up','in rounds 2 and 3, a punch that lands after another landed that turn +1 damage, once a bout','a second landed strike -> damage'],
  BO6: ['Slick','a FULL answer gives 1 breath back, once a round','his FULL answer -> breath'],
  BO7: ['Quick start','his FAST strikes +1 hit in round 1','a fast strike in round 1 -> hit chance'],
  BO8: ['Range finder','his body jabs +1 hit','a body jab -> hit chance'],
  BOX: ['Stick and move (capstone)','his FAST strikes +1 hit in rounds 2 and 3','a fast strike -> hit chance'],
  BP1: ['Heavy hands', 'the first punch that lands in round 3 +1 damage', 'a landed punch -> damage, once a bout'],
  BP2: ['Body snatcher', 'a body strike that lands takes 1 breath off him', 'a landed body strike -> his breath'],
  BP3: ['Cut the ring','cage cuts cost 1 less breath','a CAGE card -> breath'],
  BP4: ['Wobble','a landed head hit of 3+ damage also takes 1 breath off him','a head hit -> his breath'],
  BP6: ['Grit','+1 breath at every bell while his breath is 4 or less','the bell -> breath'],
  BP7: ['Finisher','a head strike that lands on a rattled head takes 1 breath off him, once a round','his head at 6 or less -> his breath'],
  BP8: ['Bully', 'a turn with 2+ strikes landed: +1 Momentum', 'two landed strikes -> Momentum (the shared +1 a round)'],
  BPX: ['Body then head (capstone)','after a body strike lands, his head strikes +1 hit for the rest of that turn','a landed body strike -> head hit chance'],
  KT1: ['Snap teep','his teeps +1 hit; in rounds 2 and 3 they also cost 1 less breath','a teep -> hit chance, breath'],
  KT2: ['Switch kick','his FAST kicks +1 hit','a fast kick -> hit chance'],
  KT3: ['Rhythm','a turn with a strike landed: 1 breath back, once a round','a landed strike -> breath'],
  KT4: ['Leg hunter', 'his low kicks cost 1 less breath', 'a low kick -> breath'],
  KT6: ['Slick', 'an answer that does not FAIL gives 1 breath back, once a round', 'his answer -> breath'],
  KT7: ['Deep lungs','+2 breath at every bell','the bell -> breath'],
  KT8: ['Second lungs', '+1 breath at every bell', 'the bell -> breath'],
  KTX: ['Range master (capstone)','his kicks +1 hit on the feet outside the clinch at MID or LONG','a kick at range -> hit chance'],
  KP1: ['Heavy shin','the first kick that lands in round 2 or 3 +1 damage','a landed kick -> damage, once a bout'],
  KP2: ['Chop','the first leg kick that lands each round +1 damage','a landed leg kick -> damage, once a round'],
  KP3: ['Shin of steel','his roundhouses +1 hit','a roundhouse -> hit chance'],
  KP4: ['Body kick','a kick that lands to the body takes 1 breath off him','a landed body kick -> his breath'],
  KP6: ['Spinning wheel', 'his SLOW kicks cost 1 less breath', 'a slow kick -> breath'],
  KP7: ['Finisher','his strikes +1 hit on a rattled head (6 or less)','his head at 6 or less -> hit chance'],
  KP8: ['Heavy start','his kicks +1 hit in round 1','a kick in round 1 -> hit chance'],
  KPX: ['Heavy kicks (capstone)','his kicks +1 hit','a kick -> hit chance'],
  WC1: ['Chain wrestling', 'takedowns and clinch entries cost 1 less breath', 'a TAKEDOWN / CLINCH card -> breath'],
  WC2: ['Level change','his takedowns +1 control in round 1','a takedown in round 1 -> control'],
  WC3: ['Fresh legs','his takedowns +1 control while his breath is 6 or more','a fresh takedown -> control'],
  WC4: ['Shot from range','his takedowns at MID range +1 control in rounds 1 and 2','a takedown at range -> control'],
  WC6: ['Drive', 'a turn in which he lands a takedown takes 1 breath off him, once a round', 'a landed takedown -> his breath'],
  WC7: ['Second effort','a turn in which he lands a takedown: 1 breath back','a landed takedown -> breath'],
  WC8: ['Chase','his takedowns +1 control on a man with 4 or less breath','a takedown on a tired man -> control'],
  WCX: ['Relentless (capstone)', 'his takedowns +1 control in rounds 2 and 3', 'a takedown -> control'],
  WG1: ['Cage cutter','his takedowns +1 control in round 3','a takedown in round 3 -> control'],
  WG2: ['Dirty boxing','his strikes +1 hit at CLOSE range or in the clinch','a close strike -> hit chance'],
  WG3: ['Scrambler','escapes and stand-ups cost 1 less breath and +1 control','an ESCAPE / STANDUP card -> breath, control'],
  WG4: ['Wall work','ending his turn with him pressed on the cage: 1 breath back, once a round','the cage -> breath'],
  WG6: ['Mat return','his takedowns +1 control on a man with 5 or less breath','a takedown on a tired man -> control'],
  WG7: ['Top rest', 'ending his turn on top: 1 breath back, once a round', 'on top -> breath'],
  WG8: ['Grit','his takedowns +1 control while his own breath is 4 or less','a tired takedown -> control'],
  WGX: ['Smother (capstone)', 'ending his turn on top takes 1 breath off the bottom man, once a round', 'on top -> his breath'],
  JG1: ['Pull and play','guard pulls cost 1 less breath in rounds 1 and 2','a PULL_GUARD card -> breath'],
  JG2: ['Long guard','his first guard pull of the bout +1 control','a guard pull -> control, once a bout'],
  JG3: ['Guard game','his ground moves +1 control','a ground move -> control'],
  JG4: ['Sweeper','his sweeps and stand-ups +1 control','a sweep / stand-up -> control'],
  JG6: ['Breather','ending his turn on the bottom: 1 breath back, once a round','on the bottom -> breath'],
  JG7: ['Closed guard', 'his ground moves from the bottom cost 1 less breath', 'a ground move from the bottom -> breath'],
  JG8: ['Second lungs', '+1 breath at every bell', 'the bell -> breath'],
  JGX: ['Trapper (capstone)','his submissions +1 control','a submission -> control'],
  JB1: ['Heavy top','his ground moves on top +1 control and cost 1 less breath','a ground move on top -> control, breath'],
  JB2: ['Clinch and trip', 'takedowns and clinch entries cost 1 less breath', 'a TAKEDOWN / CLINCH card -> breath'],
  JB3: ['Back taker','his submissions from the bottom cost 1 less breath in rounds 2 and 3','a submission from the bottom -> breath'],
  JB4: ['Single leg','his takedowns +1 control','a takedown -> control'],
  JB6: ['Squeeze','his submissions on top +1 control','a submission on top -> control'],
  JB7: ['Top rest','ending his turn on top with 4 or less breath: 1 breath back, once a round','on top, tired -> breath'],
  JB8: ['Grind','ending his turn on top takes 1 breath off the bottom man','on top -> his breath'],
  JBX: ['Finishing touch (capstone)', 'his submissions +1 control in rounds 2 and 3', 'a submission -> control'],
};
// signatures, two arms. A: a copy of a main deck card that costs 1 more turn point AND 1 more breath; B: a copy of a SET-UP card
// only (feint, focus, a step, the cage cut, the clinch entry, the guard pull, the art's Momentum card) - no strike copy.
// [deck card, cooldown in his own turns, breath above the card's own, turn points above the card's own]
export const SIGS4 = {
  A: { BO5: ['cross', 5, 1, 1], BO9: ['jab', 4, 1, 1], BP5: ['hook', 4, 1, 1], BP9: ['body_jab', 4, 1, 1],
    KT5: ['teep', 4, 1, 1], KT9: ['jab', 4, 1, 1], KP5: ['low_kick', 4, 1, 1], KP9: ['roundhouse', 5, 1, 1],
    WC5: ['double_leg', 3, 1, 1], WC9: ['single_leg', 3, 1, 1], WG5: ['clinch_entry', 3, 1, 1], WG9: ['bodylock_throw', 4, 1, 1],
    JG5: ['triangle_choke', 4, 1, 1], JG9: ['armbar', 4, 1, 1], JB5: ['single_leg', 3, 1, 1], JB9: ['rear_naked_choke', 5, 1, 1] },
  B: { BO5: ['shoulder_feint', 3, 0, 0], BO9: ['focus', 3, 0, 0], BP5: ['cage_cut', 3, 0, 0], BP9: ['pressure_burst', 4, 0, 0],
    KT5: ['shoulder_feint', 3, 0, 0], KT9: ['focus', 3, 0, 0], KP5: ['step_in', 3, 0, 0], KP9: ['pressure_burst', 4, 0, 0],
    WC5: ['clinch_entry', 3, 0, 0], WC9: ['chain_drive', 4, 0, 0], WG5: ['cage_cut', 3, 0, 0], WG9: ['step_in', 3, 0, 0],
    JG5: ['pull_guard', 3, 0, 0], JG9: ['close_guard', 3, 0, 0], JB5: ['clinch_entry', 3, 0, 0], JB9: ['step_in', 3, 0, 0] },
};
// A2 (probe round 2): arm A with the cooldowns re-tuned from round 1 (Boxing's copies 5.2-8.3 -> longer; Kickboxing's 1.1-1.5 -> shorter)
// and the copies the bots never play swapped (Kickboxing's Jab -3.7, the Wrestler's Bodylock 0.03 a bout, BJJ's Rear Naked Choke 0.00)
SIGS4.A2 = { ...SIGS4.A, BO5: ['cross', 8, 1, 1], BO9: ['jab', 6, 1, 1], BP5: ['hook', 6, 1, 1],
  KT5: ['teep', 3, 1, 1], KT9: ['low_kick', 3, 1, 1], KP5: ['roundhouse', 4, 1, 1], KP9: ['low_kick', 4, 1, 1],
  WG5: ['cage_cut', 3, 0, 0], WG9: ['ground_pound', 3, 1, 1], JB9: ['take_the_back', 3, 1, 1] };
// A3 (probe round 3): Boxing's strike copies moved to the lighter punches (A2's Cross 7.9 / Jab 6.1 at cooldown 8 / 6), Kickboxing's kick
// copies cost +1 breath only (A2: 1.1-1.5), the never-played copies swapped (Wrestler's Ground Pound 0.07 a bout, BJJ's Take the Back 0.01)
SIGS4.A3 = { ...SIGS4.A2, BO5: ['hook', 6, 1, 1], BO9: ['body_jab', 4, 1, 1],
  KT5: ['teep', 3, 1, 0], KT9: ['low_kick', 3, 1, 0], KP5: ['roundhouse', 4, 1, 0], KP9: ['low_kick', 3, 1, 0],
  WG9: ['double_leg', 3, 1, 1], JB9: ['armbar', 4, 1, 1] };
export const SIG_CODES = Object.keys(SIGS4.A);
for (const k of SIG_CODES) NODES[k] = ['Signature', 'a copy of a deck card outside the deck (arm A: main card +1 turn point +1 breath; arm B: a set-up card)', 'played -> its card'];
export const sigId = (code) => 'sig_' + code;
export const isCap = (k) => k.endsWith('X');
export const costOf = (k) => (isCap(k) ? 2 : 1);
export const treeCost = (codes) => (codes || []).reduce((n, k) => n + costOf(k), 0);
export const ROW_NEED = [0, 0, 0, 1, 1, 1, 2, 2, 2]; // nodes already in the tree a node of that row needs
export const CAP_NEED = 3, SIG_SLOTS = 2;
// CUT after three swing rounds (docs/nwgrey4/swing.md): clearly outside their bar (more than one standard error), so not for sale; a
// row still counts the nodes bought in it. JG2 +4.9, BPX (capstone) +1.2, KP7 -0.9, WC7 0.0, JB6 +0.6, JG4 -0.5.
export const CUT = new Set(["JG2","BPX","KP7","WC7","JB6","JG4"]);
// the signature arm picked (docs/nwgrey4/pick4.json): A3
export const SIG_ARM = 'A3';
export const artOf = (k) => Object.keys(TREES).find((a) => Object.values(TREES[a]).some((t) => t.nodes.includes(k) || t.cap === k));
export function legal(art, codes) {
  const T = TREES[art]; if (!T) return codes.length === 0;
  if (codes.some((k) => CUT.has(k))) return false;
  for (const t of Object.values(T)) {
    const mine = t.nodes.filter((k) => codes.includes(k)), n = mine.length;
    for (const k of mine) if (n - 1 < ROW_NEED[t.nodes.indexOf(k)]) return false;
    if (codes.includes(t.cap) && n < CAP_NEED) return false;
  }
  return codes.every((k) => Object.values(T).some((t) => t.nodes.includes(k) || t.cap === k));
}
// every legal pick that COSTS exactly 'pts' (a node 1, a capstone 2)
const cache = {};
export function picksOf(art, pts) {
  const key = art + ':' + pts; if (cache[key]) return cache[key];
  const T = TREES[art]; if (!T) return (cache[key] = pts ? [] : [[]]);
  const all = Object.values(T).flatMap((t) => [...t.nodes, t.cap]).filter((k) => !CUT.has(k)), out = [];
  const rec = (i, cur, c) => { if (c === pts) { if (legal(art, cur)) out.push(cur.slice()); return; } if (i === all.length || c > pts) return; const k = all[i]; if (c + costOf(k) <= pts) { cur.push(k); rec(i + 1, cur, c + costOf(k)); cur.pop(); } rec(i + 1, cur, c); };
  rec(0, [], 0);
  return (cache[key] = out);
}
export const sigsOf = (codes) => (codes || []).filter((k) => SIG_CODES.includes(k)).slice(0, SIG_SLOTS);

// ---- the rules (nwgrey1/thr.mjs calls these when rules.nwTree === 4; 'has' and 'mark' are thr.mjs's). Probe round 2: every node
// outside its bar in round 1 (docs/nwgrey4/swing_r1.md) resized - Boxing's narrowed to one card or one round, Kickboxing's and the
// grapplers' widened to triggers that happen (round 1 read 18 / 64 inside).
const top = (st, pi) => !!st.ground && st.ground.top === pi;
const bottom = (st, pi) => !!st.ground && st.ground.top !== pi && st.ground.top != null;
const kick = (c) => c.family === 'KICK';
const closer = (c) => c.kind === 'CAGE' || (c.kind === 'MOVE' && c.dir === 'CLOSER');
const pressed = (st, pi) => !!st.cage && st.cage.on === 1 - pi && st.cage.n >= 1;
export function hitPlus(st, pi, c, has) {
  const f = st.f[pi]; let n = 0;
  if (c.kind !== 'STRIKE') return 0;
  if (has(st, pi, 'BO1') && c.id === 'jab') n++;
  if (has(st, pi, 'BO3') && f.nwCSn === 1) n++;
  if (has(st, pi, 'BPX') && f.nwBodyAct === st.actNo && c.zones && c.zones.includes('HEAD')) n++;
  if (has(st, pi, 'KP3') && c.id === 'roundhouse') n++;
  if (has(st, pi, 'KP7') && st.f[1 - pi].head <= 6) n++;
  if (has(st, pi, 'BO8') && c.id === 'body_jab') n++;
  if (has(st, pi, 'BO7') && c.timing === 'FAST' && st.round === 1) n++;
  if (has(st, pi, 'BOX') && c.timing === 'FAST' && st.round >= 2) n++;
  if (has(st, pi, 'KT1') && c.id === 'teep') n++;
  if (has(st, pi, 'KT2') && kick(c) && c.timing === 'FAST') n++;
  if (has(st, pi, 'KTX') && kick(c) && !st.ground && !st.clinch && st.range !== 'CLOSE') n++;
  if (has(st, pi, 'KP8') && kick(c) && st.round === 1) n++;
  if (has(st, pi, 'KPX') && kick(c)) n++;
  if (has(st, pi, 'WG2') && !st.ground && (st.clinch || st.range === 'CLOSE')) n++;
  if (has(st, pi, 'WG4') && !st.ground && pressed(st, pi)) n++;
  return n;
}
export function staLess(st, pi, c, has) {
  let n = 0;
  if ((has(st, pi, 'BO2') || has(st, pi, 'KT2x')) && c.kind === 'MOVE') n++;
  if (has(st, pi, 'BP3') && c.kind === 'CAGE') n++;
  if ((has(st, pi, 'WC1') || has(st, pi, 'JB2')) && (c.kind === 'TAKEDOWN' || c.kind === 'CLINCH')) n++;
  if (has(st, pi, 'KT1') && c.id === 'teep' && st.round >= 2) n++;
  if (has(st, pi, 'KT4') && c.id === 'low_kick') n++;
  if (has(st, pi, 'KP6') && kick(c) && c.timing === 'SLOW') n++;
  if ((has(st, pi, 'WG3') || has(st, pi, 'JG2x')) && (c.kind === 'ESCAPE' || c.kind === 'STANDUP')) n++;
  if (has(st, pi, 'JG1') && c.kind === 'PULL_GUARD' && st.round <= 2) n++;
  if (has(st, pi, 'JG7') && c.kind === 'GROUND' && bottom(st, pi)) n++;
  if (has(st, pi, 'JB1') && c.kind === 'GROUND' && top(st, pi)) n++;
  if (has(st, pi, 'JB3') && c.kind === 'SUB' && bottom(st, pi) && st.round >= 2) n++;
  return n;
}
export function ctrlPlus(st, pi, c, has) {
  const f = st.f[pi], o = st.f[1 - pi]; let n = 0;
  if (c.kind === 'TAKEDOWN') {
    if (has(st, pi, 'WC2') && st.round === 1) n++;
    if (has(st, pi, 'WC3') && f.sta >= 6) n++;
    if (has(st, pi, 'WC4') && !st.clinch && st.range === 'MID' && st.round <= 2) n++;
    if (has(st, pi, 'WC8') && o.sta <= 4) n++;
    if (has(st, pi, 'WG6') && o.sta <= 5) n++;
    if (has(st, pi, 'WCX') && st.round >= 2) n++;
    if (has(st, pi, 'WG1') && st.round === 3) n++;
    if (has(st, pi, 'WG8') && f.sta <= 4) n++;
    if (has(st, pi, 'JB4')) n++;
  }
  if (c.kind === 'GROUND') {
    if (has(st, pi, 'JG3')) n++;
    if (has(st, pi, 'JB1') && top(st, pi)) n++;
    if (has(st, pi, 'JG4') && c.id === 'scissor_sweep') n++;
  }
  if (c.kind === 'STANDUP' && has(st, pi, 'JG4')) n++;
  if (c.kind === 'PULL_GUARD' && has(st, pi, 'JG2') && !f.nwPullD) n++;
  if ((c.kind === 'ESCAPE' || c.kind === 'STANDUP') && has(st, pi, 'WG3')) n++;
  if (c.kind === 'SUB') {
    if (has(st, pi, 'JGX')) n++;
    if (has(st, pi, 'JB6') && top(st, pi)) n++;
    if (has(st, pi, 'JBX') && st.round >= 2) n++;
  }
  return n;
}
export function dmgPlus(st, a, c, zone, has, mark) {
  const f = st.f[a], o = st.f[1 - a]; let n = 0;
  if (has(st, a, 'BO4') && c.family === 'PUNCH' && st.round >= 2 && f.landed >= 1 && !f.nwBO4) { f.nwBO4 = 1; n++; mark(st, a, 'BO4'); }
  if (has(st, a, 'BP1') && c.family === 'PUNCH' && st.round === 3 && !f.nwBP1) { f.nwBP1 = 1; n++; mark(st, a, 'BP1'); }
  if (has(st, a, 'KP4') && kick(c)) f.nwKick = st.actNo; // Body kick reads it in landed()
  if (has(st, a, 'KP1') && kick(c) && st.round >= 2 && !f.nwKP1) { f.nwKP1 = 1; n++; mark(st, a, 'KP1'); }
  if (has(st, a, 'KP2') && kick(c) && zone === 'LEGS' && f.nwKP2R !== st.round) { f.nwKP2R = st.round; n++; mark(st, a, 'KP2'); }
  if (has(st, a, 'BPX') && zone === 'HEAD' && f.nwBodyAct === st.actNo) mark(st, a, 'BPX');
  return n;
}
// after the damage landed: breath to take off him (thr.mjs caps it at 1 an event)
export function landed(st, a, zone, dmg, has, mark) {
  const f = st.f[a], o = st.f[1 - a]; let n = 0;
  if (has(st, a, 'BPX') && zone === 'BODY' && dmg > 0) f.nwBodyAct = st.actNo;
  if (has(st, a, 'BP4') && zone === 'HEAD' && dmg >= 3) { n++; mark(st, a, 'BP4'); }
  if (has(st, a, 'BP7') && zone === 'HEAD' && dmg > 0 && o.head <= 6 && f.nwBP7R !== st.round) { f.nwBP7R = st.round; n++; mark(st, a, 'BP7'); }
  if (has(st, a, 'BP2') && zone === 'BODY' && dmg > 0) { n++; mark(st, a, 'BP2'); }
  if (has(st, a, 'KP4') && zone === 'BODY' && dmg > 0 && f.nwKick === st.actNo) { n++; mark(st, a, 'KP4'); }
  return n;
}
// every answer: { mom, sta } gains
export function answered(st, d, rc, res, has, mark) {
  const o = { mom: 0, sta: 0 }, f = st.f[d];
  if (res === 'FAIL') return o;
  if (has(st, d, 'BO3') && res === 'FULL' && f.nwCSR !== st.round) { f.nwCSR = st.round; f.nwCSn = 1; mark(st, d, 'BO3'); }
  if (has(st, d, 'BO6') && res === 'FULL' && f.nwSlR !== st.round) { f.nwSlR = st.round; o.sta = 1; mark(st, d, 'BO6'); }
  else if (has(st, d, 'KT6') && f.nwKT6R !== st.round) { f.nwKT6R = st.round; o.sta = 1; mark(st, d, 'KT6'); }
  return o;
}
export function endTurn(st, a, has, mark) {
  const f = st.f[a], o = { mom: 0, his: 0, own: 0 };
  if (has(st, a, 'BP8') && f.landed >= 2) { o.mom++; mark(st, a, 'BP8'); }
  if (f.nwCSn === 1) f.nwCSn = 0; // BO3: his next turn has passed
  if (has(st, a, 'JG2') && f.nwPullD !== 1 && st.log && st.log.some((e) => e.t === 'SLOT' && e.p === a && e.card === 'pull_guard')) f.nwPullD = 1;
  if (has(st, a, 'KT3') && f.landed >= 1 && f.nwRhyR !== st.round) { f.nwRhyR = st.round; o.own = 1; mark(st, a, 'KT3'); }
  if ((has(st, a, 'WG7') || (has(st, a, 'JB7') && f.sta <= 4)) && top(st, a) && f.nwRestR !== st.round) { f.nwRestR = st.round; o.own = 1; mark(st, a, has(st, a, 'WG7') ? 'WG7' : 'JB7'); }
  if (has(st, a, 'WG4') && pressed(st, a) && f.nwWallR !== st.round) { f.nwWallR = st.round; o.own = 1; mark(st, a, 'WG4'); }
  if (has(st, a, 'JG6') && bottom(st, a) && f.nwBrR !== st.round) { f.nwBrR = st.round; o.own = 1; mark(st, a, 'JG6'); }
  if (has(st, a, 'WGX') && top(st, a) && f.nwSmR !== st.round) { f.nwSmR = st.round; o.his = 1; mark(st, a, 'WGX'); }
  if (has(st, a, 'JB8') && top(st, a)) { o.his = 1; mark(st, a, 'JB8'); }
  if ((has(st, a, 'WC6') || has(st, a, 'WC7')) && st.score && st.score[st.round - 1]) {
    const td = st.score[st.round - 1][a].td, prev = f.nwTdR === st.round ? f.nwTd : 0;
    if (td > prev) { if (has(st, a, 'WC7')) { o.own = 1; mark(st, a, 'WC7'); } if (f.nwDrR !== st.round) { f.nwDrR = st.round; if (has(st, a, 'WC6')) { o.his = 1; mark(st, a, 'WC6'); } } }
    f.nwTd = td; f.nwTdR = st.round;
  }
  return o;
}
export const bellSta = (st, pi, has) => (has(st, pi, 'KT7') ? 2 : (has(st, pi, 'BP6') && st.f[pi].sta <= 4) || has(st, pi, 'KT8') || has(st, pi, 'JG8') ? 1 : 0);
export const bellCode = (st, pi, has) => ['KT7', 'BP6', 'KT8', 'JG8'].find((k) => has(st, pi, k) && (k !== 'BP6' || st.f[pi].sta <= 4));
export const recLow = () => 0;
export const opens = () => false;
// the passive nodes (a cost or a chance, priced by the bots through the same odds): counted from the bout log as the cards of their
// kind the owner played (an upper bound: the condition is not in the log) - nwgrey4/run4.mjs
const TD = (c) => c.kind === 'TAKEDOWN';
export const PASSIVE = {
  BO1: (c) => c.id === 'jab', BO8: (c) => c.id === 'body_jab', BO7: (c) => c.kind === 'STRIKE' && c.timing === 'FAST', BOX: (c) => c.kind === 'STRIKE' && c.timing === 'FAST',
  KT1: (c) => c.id === 'teep', KT2: (c) => kick(c) && c.timing === 'FAST', KP3: (c) => c.id === 'roundhouse', KP7: (c) => c.kind === 'STRIKE', JB6: (c) => c.kind === 'SUB', JB1: (c) => c.kind === 'GROUND', WG1: TD, WG8: TD, KTX: kick, KP8: kick, KPX: kick, WG2: (c) => c.kind === 'STRIKE',
  BO2: (c) => c.kind === 'MOVE', BP3: (c) => c.kind === 'CAGE', WC1: (c) => TD(c) || c.kind === 'CLINCH', JB2: (c) => TD(c) || c.kind === 'CLINCH',
  KT4: (c) => c.id === 'low_kick', KP6: (c) => kick(c) && c.timing === 'SLOW', WG3: (c) => c.kind === 'ESCAPE' || c.kind === 'STANDUP',
  JG1: (c) => c.kind === 'PULL_GUARD', JG2: (c) => c.kind === 'PULL_GUARD', JG7: (c) => c.kind === 'GROUND', JB3: (c) => c.kind === 'SUB',
  WC2: TD, WC3: TD, WC4: TD, WC8: TD, WCX: TD, WG6: TD, JB4: TD, JG3: (c) => c.kind === 'GROUND', JG4: (c) => c.id === 'scissor_sweep' || c.kind === 'STANDUP', JGX: (c) => c.kind === 'SUB', JBX: (c) => c.kind === 'SUB',
};
