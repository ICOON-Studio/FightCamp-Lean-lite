// FIGHT4M rules (S594, TASK FIGHT4MMA1) - the open exchange of fight4 with KICKS, the LEGS bar, the CLINCH with TIES, the
// GROUND with FRAME and RUNG CONTROL, and SUBMISSIONS as a 3-squeeze race. Revised from S591 after MMACRIT1_A and MMACRIT1_B.
// Map: ops/research/FIGHT4MMA_MAP_S591.md. Nothing is imported from fight4 (its rules change daily). Every rule is a TUNE switch:
// kicks 1 = step A (kicks, legs, check / step in), grapple 1 = step B (takedowns, hips back, clinch ties, ground, hold race).
// Phases as fight4: 'lead' -> setLead(plan) -> 'answer' -> setAnswer(ans) -> [ 'react' -> react(choice) ] -> 'lead' ... until G.over.
export const RING = 9, START_X = [3, 6];
export const RANGE_N = ['', 'Close', 'Mid', 'Long', 'Out of reach'];
export const RUNG_N = ['Guard', 'Side', 'Mount'];
export const CRIT_MUL = [0, 1.5, 1.75, 2], CHIP = [0, 1, 2, 4];
// the cards, kits, TUNE and fighters live in fight4m_data.mjs (S596 split); re-exported here
import { CARDS, BASICS, STYLES, TUNE, POOL } from './fight4m_data.mjs';
import { mapAllows, mapMove, wayMod, wayCost, revisit, nodeOf, enter, NODE_OF_RUNG, NODES, chainWay, chainWayAny, counterOf, counterMove, holdGone, holdFailed, frameCrit, failTo, hitFx, zoneOfHold, swapTo } from './fight4m_map.mjs'; // S596 GRAPPLEMAP2 / 3
const mapLand = () => !!(TUNE.map && TUNE.mapHoldLand); // GRAPPLEMAP3: hold endings and Frame crits land through enter()
export { CARDS, BASICS, STYLES, TUNE, POOL };
export function rngOf(seed) { let s = Math.imul((seed >>> 0) ^ 0x9e3779b9, 2654435761) >>> 0 || 1; s ^= s >>> 15; s = Math.imul(s, 0x85ebca6b) >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const dist = (G) => G.x[1] - G.x[0];
export const onRopes = (G, k) => (k === 0 ? G.x[0] === 0 : G.x[1] === RING - 1);
export const hurtHead = (f) => f.head <= f.headMax * TUNE.hurt;
export const hurtBody = (f) => f.body <= f.bodyMax * TUNE.hurt;
export const hurtLegs = (f) => f.legs <= f.legsMax * TUNE.hurt || (!!TUNE.legCount && (f.lowN || 0) >= TUNE.legCount);
export const sureP = (f) => (TUNE.pullWho && !(f.a.bjj > f.a.wrestle) ? 0 : TUNE.pullSure || 0);
export const isG = (id) => !!CARDS[id].g;
// S596 revision 4: kicks that may open a combination (kicking 6+), the skill gate on style cards, who may fake a shot
export const kickOpens = (f, id) => !!TUNE.kickOpen && (id === 'lowk' || id === 'teep') && (f.a.kick ?? 5) >= TUNE.kickOpen;
export const endsCombo = (f, id, i) => isG(id) || (!!TUNE.kickLast && CARDS[id].line === 'kick' && !(i === 0 && kickOpens(f, id)));
export const gated = (f, id) => !!TUNE.skillGate && (['pull', 'gsub', 'sweep'].includes(id) ? f.a.bjj < TUNE.skillGate : (id === 'shot' || id === 'lock') && f.a.wrestle < (TUNE.wrestGate || TUNE.skillGate));
export const canFake = (f) => !!TUNE.fakeShot && f.a.wrestle >= (TUNE.wrestGate || TUNE.skillGate || 6) && f.list.includes('shot');
export const posOf = (G, k) => (G.hold ? 'hold' : G.pos === 'ground' ? (G.top === k ? 'top' : 'bot') : G.pos);
export const tiesFor = (G, k) => (G.pos === 'clinch' && TUNE.clinchTies ? (k === 0 ? G.ties : -G.ties) : 0);
const shiftTies = (G, k, delta) => { G.ties = clamp((G.ties || 0) + (k === 0 ? delta : -delta), -2, 2); };
export const cardCost = (G, k, id) => (id === 'out' && tiesFor(G, k) > 0 ? 0 : CARDS[id].cost + (TUNE.map && G.pos === 'ground' && CARDS[id].g ? revisit(G, k, id) + wayCost(G, k, id) : 0));
export const blockP = (f) => clamp(TUNE.block0 + TUNE.blockD * f.a.defence, 5, 95);
export const checkP = (f) => clamp(TUNE.check0 + TUNE.checkD * f.a.kick, 5, 95);
export const catchP = (f) => clamp(TUNE.catch0 + TUNE.catchD * f.a.wrestle, 5, 95);
export const slipP = (f) => clamp(TUNE.slip0 + TUNE.slipD * f.a.defence, 5, 95);
export const stepP = (f) => clamp(TUNE.back0 + TUNE.backS * f.a.speed - (hurtLegs(f) ? TUNE.legStep : 0), Math.min(TUNE.stepFloor, 95), 95);
export const reaches = (f, c, d) => !c.reach || (TUNE.lowMid && c === CARDS.lowk ? d === 2 : c.reach.includes(d)) || (!!f.a.reach && c.line === 'straight' && d === Math.max(...c.reach) + 1);
export const fullReach = (f, c) => Math.max(...c.reach) + (f.a.reach && c.line === 'straight' ? 1 : 0);
export const dmgOf = (f, c) => c.dmg + Math.max(0, Math.floor(((f.a.power - 4) * c.w) / 4));
export const skillOf = (f, c) => f.a[c.sk] ?? 5;
const say = (G, t, meta) => { if (G.sim) return; const e = { r: G.round, x: G.ex + 1, t, d: dist(G), pos: G.pos, top: G.top, rung: G.rung, ties: G.ties, s: G.f.map((f) => [f.head, f.body, f.legs, f.st, f.gm]), ...meta }; if (G.newEx) { e.start = 1; G.newEx = 0; } G.log.push(e); };
const stat = (G, key, n = 1) => { if (!G.sim) G.stats[key] = (G.stats[key] || 0) + n; };
function roll(G) { G.rolls++; return Math.floor(G.r() * 100) + 1; }
function mkF(id) { const P = typeof id === 'string' ? POOL[id] : id, a = P.a; id = typeof id === 'string' ? id : P.id || 'you';
  const hm = 30 + 2 * a.chin + TUNE.hp, bm = 20 + 2 * a.body + TUNE.bp, lm = 20 + 2 * (a.legs ?? 5) + TUNE.lp, sm = TUNE.st0 + TUNE.stCardio * a.cardio;
  return { id, n: P.n, style: P.style, a, head: hm, headMax: hm, body: bm, bodyMax: bm, legs: lm, legsMax: lm, lowN: 0, st: sm, stMax: sm, gm: TUNE.gmax, broken: 0, covered: 0,
    list: [...new Set([...BASICS, ...(P.cards || STYLES[P.style] || [])])], dealt: 0 }; }
const newHab = () => ({ ans: {}, n: 0, follow: {}, see: {} });
export const seenKey = (G, id) => { const c = CARDS[id], P = posOf(G, G.cur ? G.cur.k : G.lead); if (TUNE.holdHide && P === 'hold') return 'hold:HOLD'; if (G.cur && G.cur.fake && P === 'stand') return 'stand:g:shot'; return P + ':' + (c.g ? 'g:' + c.g : TUNE.kickHide && c.line === 'kick' && P === 'stand' ? 'kick' : c.zone + ':' + c.line); };
export function newGame(a, b, seed = 1) { const r = rngOf(seed), f = [mkF(a), mkF(b)], s = (i) => f[i].a.speed * 100 + f[i].a.timing;
  return { r, f, x: [...START_X], pos: 'stand', top: -1, rung: 0, hold: null, ties: 0, framed: 0, clEx: 0, clRun: 0, quiet: 0, gRun: 0, round: 1, ex: 0, score: [0, 0], kds: [0, 0], kdR: [0, 0], roundDealt: [0, 0], pts: [0, 0], log: [], stats: {}, hab: [newHab(), newHab()],
    over: false, winner: -1, how: '', rolls: 0, newEx: 1, phase: 'lead', lead: s(0) === s(1) ? (r() < 0.5 ? 0 : 1) : s(0) > s(1) ? 0 : 1, cur: null, win: null }; }
// a card he may play now, at range d (standing), in this place
export function canPlay(G, k, id, d = dist(G), asAns = false) { const c = CARDS[id], f = G.f[k], P = posOf(G, k);
  if (!f.list.includes(id) || (c.sw && !TUNE[c.sw]) || !c.at.includes(P)) return false;
  if (c.ans || (id === 'tie' && !TUNE.tieLead) || (id === 'out' && !TUNE.outLead) || (id === 'rise' && !TUNE.riseCard) || (id === 'lock' && (!TUNE.bodyLock || tiesFor(G, k) < (TUNE.lockNeed || 1)))) return false;
  if (TUNE.map && (P === 'top' || P === 'bot')) return !(gated(f, id) && !asAns) && !(id === 'gbody' && !TUNE.gBody) && mapAllows(G, k, id, asAns);
  if ((gated(f, id) && !asAns) || (id === 'gbody' && !TUNE.gBody) || (id === 'rise' && TUNE.riseGuard && G.rung !== 0)) return false;
  if (id === 'sweep' && TUNE.sweepFramed) { if (!(G.framed > 0)) return false; if (P === 'bot') return true; }
  if (id === 'pummel' && (!TUNE.clinchTies || tiesFor(G, k) >= 2)) return false;
  if (id === 'pull' && TUNE.pullClinch && P !== 'clinch') return false;
  if (id === 'frame' && (!TUNE.botFrame || G.framed > 0)) return false;
  if (id === 'bpunch' && TUNE.bpunchAnsOnly && !asAns) return false;
  if (id === 'hhit' && (!TUNE.holdHit || asAns)) return false;
  if (P === 'clinch' && TUNE.clinchClean && (id === 'bhook' || id === 'upper')) return false;
  if (P === 'stand') return reaches(f, c, d);
  if ((P === 'top' || P === 'bot') && c.r && !c.r.includes(G.rung)) return false;
  if (P === 'hold') return G.hold.k === k && (id !== 'swap' || !!swapTo(G));
  return true; }
export const cardsAt = (G, k, d, asAns = false) => G.f[k].list.filter((id) => canPlay(G, k, id, d, asAns));
export const strikesAt = (G, k, d, asAns = false) => cardsAt(G, k, d, asAns).filter((id) => !isG(id));
// THE NUMBERS ON A STRIKE: attacker k throws id. ctx: def (the answer), counter, press, prevJab, bodyHit, d
export function odds(G, k, id, ctx = {}) { const f = G.f[k], o = G.f[1 - k], c = CARDS[id], T = TUNE, a = ctx.def, hp = [], cp = [], d = ctx.d ?? dist(G), P = posOf(G, k);
  const add = (list, label, v) => { if (v) list.push([label, v]); };
  add(hp, c.n, c.hit); if (P === 'stand') add(hp, 'Speed', T.spdHit * (f.a.speed - o.a.speed)); add(hp, 'tired', f.st <= T.tired ? -T.tiredHit : 0);
  add(hp, 'smothered at Close', P === 'stand' && c.line === 'straight' && d === 1 ? -T.smother : 0);
  if (id === 'bodyk' && a && a.t === 'block' && a.zone === 'head') add(hp, 'his hands are high', T.bodyKickHigh || 0);
  if (c.line === 'kick') { add(hp, 'Kicking', T.kickSk * ((f.a.kick ?? 5) - 5)); add(hp, 'his legs are hurt', hurtLegs(f) ? -T.legHit : 0); }
  if (P === 'clinch' && (c.line === 'hook' || c.line === 'up')) add(hp, 'in the clinch', -T.dirty);
  if (P === 'clinch' && c.line === 'knee' && T.clinchTies) add(hp, 'the ties', T.tieKnee * tiesFor(G, k));
  if (P === 'top') { if (T.map) { add(hp, NODES[nodeOf(G)].n, NODES[nodeOf(G)].hit); if (G.cur && G.cur.wayWon && G.cur.k === k) add(hp, 'after the way', T.mapChainHit || 0); if (G.nHit > 0 && !['mount', 'kob'].includes(nodeOf(G))) add(hp, 'again from here', -(T.mapRepeat || 0)); } else add(hp, RUNG_N[G.rung], T.rungHit[G.rung]); if (G.framed > 0) add(hp, 'his frame', -T.frameHit); }
  add(cp, c.n, c.crit); add(cp, 'Timing', T.timCrit * (f.a.timing - 5)); add(cp, 'his Chin', c.zone === 'head' ? -T.chinCrit * (o.a.chin - 5) : 0);
  add(cp, 'at full reach', P === 'stand' && c.line === 'straight' && d === fullReach(f, c) ? T.sweet : 0); add(cp, 'behind the jab', ctx.prevJab ? T.cJab : 0); add(cp, 'after the body shot', ctx.bodyHit && c.zone === 'head' ? T.cBody : 0);
  add(cp, 'counter', ctx.counter ? T.cCounter : 0);
  add(cp, 'he is hurt', (c.zone === 'head' ? hurtHead(o) && !o.covered : c.zone === 'body' ? hurtBody(o) : hurtLegs(o)) ? T.cHurt : 0);
  add(cp, 'he has no stamina', o.st <= 0 ? T.cGassed : 0); add(cp, 'the ropes', P === 'stand' && onRopes(G, 1 - k) ? T.cRopes : 0);
  add(cp, 'he is punching', a && a.t === 'trade' ? T.cTrade : 0); add(cp, 'guard broken', o.broken ? T.cBroken : 0);
  const wrong = (!!a && ((a.t === 'slip' && c.line === 'hook') || (a.t === 'roll' && c.line === 'straight') || (a.t === 'catch' && c.line === 'kick' && c.zone === 'head') || (a.t === 'grd' && P === 'stand') || (a.t === 'kneeshot' && P === 'stand'))) || !!(P === 'hold' && G.cur && G.cur.stackFailed);
  add(cp, 'he moved into it', wrong ? T.cWrong : 0); add(cp, 'the press', ctx.press ? T.cPress : 0); add(cp, 'he holds the kick', ctx.caught ? T.cCounter : 0);
  const jam = P === 'stand' && c.line === 'kick' && d < Math.min(...c.reach);
  const hit = clamp(hp.reduce((t, p) => t + p[1], 0), 5, 95), crit = jam ? 0 : clamp(cp.reduce((t, p) => t + p[1], 0), 0, Math.min(60, hit));
  let dmg = dmgOf(f, c) + (wrong ? T.wrongDmg : 0); if (P === 'top') dmg = Math.round(dmg * (T.map ? NODES[nodeOf(G)].dmg : T.rungDmg[G.rung])); if (jam) dmg = T.jamDmg;
  const critDmg = Math.round(dmg * (CRIT_MUL[c.w] + 0.05 * (f.a.power - 5)));
  let stop = 0, how = '';
  const blocksZone = a && !o.broken && ((a.t === 'block' && (a.zone === c.zone || (T.mergeCheck && a.zone === 'body' && c.zone === 'legs'))) || a.t === 'cover');
  if (blocksZone) { stop = clamp((c.zone === 'legs' ? checkP(o) : blockP(o)) - (a.t === 'cover' ? T.coverPen : 0), 5, 95); how = c.zone === 'legs' ? 'checked' : 'blocked'; }
  else if (a && ((a.t === 'slip' && c.line === 'straight') || (a.t === 'roll' && (c.line === 'hook' || id === 'headk')))) { stop = clamp(slipP(o) + (a.t === 'roll' ? T.rollBonus : 0), 5, 95); how = 'slipped'; }
  else if (a && a.t === 'catch' && c.line === 'kick' && c.zone === 'body') { stop = catchP(o); how = 'caught'; }
  return { hit, crit, dmg, critDmg, stop, how, wrong, jam, reach: P !== 'stand' || reaches(f, c, d) || jam, parts: { hit: hp, crit: cp } }; }
// THE NUMBERS ON A GRAPPLE CARD: p = it works, crit = it works better, stop = his Defend
export function godds(G, k, id, ctx = {}) { const f = G.f[k], o = G.f[1 - k], c = CARDS[id], T = TUNE, a = ctx.def, pp = [], d = ctx.d ?? dist(G);
  const shrimp = (c.g === 'esc' && G.rung > 0) || !!c.mx;
  const add = (label, v) => { if (v) pp.push([label, v]); }, me = shrimp ? Math.max(f.a.wrestle, f.a.bjj) : skillOf(f, c), him = shrimp ? Math.max(o.a.wrestle, o.a.bjj) : skillOf(o, c);
  add(c.n, c.base); if (c.g !== 'rise' && c.g !== 'out') add(c.sk === 'bjj' || (shrimp && f.a.bjj > f.a.wrestle) ? 'Jiu-jitsu' : 'Wrestling', T.gSk * (me - him));
  if (c.g === 'sub' && me < 5) add('novice sub', 6 * (me - 5));
  add('tired', f.st <= T.tired ? -T.tiredHit : 0); add('he is tired', o.st <= T.tired ? T.tiredHit : 0);
  if (c.g === 'shot') { add('his legs are hurt', hurtLegs(o) ? 10 : 0); add('his hands are high', a && a.t === 'block' && a.zone === 'head' ? T.hiGuard : 0); }
  if (c.g === 'trip' && T.clinchTies) add('the ties', T.tieTrip * tiesFor(G, k));
  if (c.g === 'lock') add('the ties', T.lockTie * tiesFor(G, k)); if (c.g === 'shot' && a && a.t === 'kneeshot' && a.missed) add('he is on one leg', T.kneeShotMiss);
  if (c.g === 'out' && tiesFor(G, k) > 0) add('the ties', 15); if (c.g === 'out' && tiesFor(G, k) < 0) add('his ties', T.outAgainst ? T.outAgainst * tiesFor(G, k) : 0);
  if (T.map && G.pos === 'ground') add('from ' + nodeOf(G), wayMod(G, k, id)); else if (c.g === 'esc') add('from ' + RUNG_N[G.rung], [8, -12, -20][G.rung]);
  if ((c.g === 'esc' || (T.map && ['rguard', 'turnin', 'bridge', 'turtle', 'sitg'].includes(id))) && G.framed > 0) add('framed', T.frameEsc);
  if ((c.g === 'sweep' || id === 'gsub') && G.framed > 0) add('framed', Math.round(T.frameEsc * 0.75));
  if (c.g === 'pass' && G.framed > 0) add('his frame', -T.framePass);
  if (c.g === 'squeeze' && G.cur && G.cur.stackFailed) add('stacked in', T.stackFailPen);
  if (c.g === 'pull' && sureP(f)) add('he sits to his back', 100); if (a && a.failed === 'drag') add('he reached for the arm', T.mapDragMiss || 0);
  const p = clamp(pp.reduce((t, x) => t + x[1], 0), 5, 95), crit = c.g === 'pull' && sureP(f) ? 0 : clamp(10 + 3 * (me - 5), 0, p);
  let stop = 0; const g0 = c.g === 'squeeze' || c.g === 'swap' ? T.holdGrd0 : T.grd0;
  if (a && a.t === 'grd' && (c.g !== 'rise' || (T.map && T.riseDef)) && !(c.g === 'out' && tiesFor(G, k) > 0)) {
    const pen = (c.g === 'out' ? T.outGrdPen : 0) + (c.g === 'esc' ? T.escGrdPen : 0) + (c.g === 'frame' ? T.frameGrdPen : 0) + (G.pos === 'ground' && posOf(G, k) === 'bot' && G.framed > 0 ? T.frameStop : 0);
    stop = clamp(g0 + T.grdD * him - T.grdA * (me - 5) - pen - (T.mapCwDef && T.map && G.pos === 'ground' && !G.hold && c.g !== 'sub' && G.cur && G.cur.combo[0] === id ? T.mapCwDef : 0), 5, 90); // GRAPPLEMAP5: the plain Defend v a shown way is weaker than its named counter
    if (T.mapZone && a.zone && G.hold && (c.g === 'squeeze' || c.g === 'swap') && a.zone !== (c.g === 'swap' ? zoneOfHold({ ...G.hold, id: swapTo(G) }) : zoneOfHold(G.hold))) stop = T.mapZoneHalf ? Math.round(stop / 2) : 0; // GRAPPLEMAP5: he defends the wrong limb
  }
  const cw = !!(T.map && T.mapCounter && a && a.t === 'cw' && a.way === id && G.pos === 'ground'); // GRAPPLEMAP3: his named counter-way is his Defend against this way
  if (cw) stop = clamp(g0 + T.grdD * him - T.grdA * (me - 5) - (c.g === 'esc' ? T.escGrdPen : 0) - (c.g === 'frame' ? T.frameGrdPen : 0) - (posOf(G, k) === 'bot' && G.framed > 0 ? T.frameStop : 0) + (T.mapCwStop || 0), 5, 90);
  if (a && a.t === 'back' && c.g === 'pull') stop = a.stepped ? 100 : stepP(o);
  if (c.g === 'pull' && sureP(f) && !(T.pullBackAny && a && a.t === 'back' && a.stepped)) stop = 0;
  return { p, crit, stop, cw, how: c.g === 'shot' ? 'sprawled' : cw ? 'countered' : 'defended', reach: !c.reach || G.pos !== 'stand' || reaches(f, c, d) || (c.g === 'pull' && sureP(f) > 1 && d <= 3), parts: { p: pp } }; }
// THE LEADER: movement cards (standing only), then up to comboMax cards; a grapple card or kick is the last one.
export const stepsOf = (G, k = G.lead) => { if (G.pos !== 'stand') return ['none']; const d = dist(G), s = ['none']; if (G.f[k].st >= 1) { if (d > 1) s.push('in'); if (!onRopes(G, k) && d < 4) s.push('back'); if (onRopes(G, k)) s.push('circle'); } return s; };
const dOf = (st) => (st === 'in' ? -1 : st === 'back' ? 1 : 0);
export const mvOf = (plan) => (plan.mv ? plan.mv.map((x) => [...x]) : [plan.step && plan.step !== 'none' ? [plan.step] : [], ...plan.combo.map(() => [])]);
export const distAt = (G, j) => { const cur = G.cur; let d = dist(G); if (cur && cur.mv) for (let g = cur.mvDone; g <= j && g < cur.mv.length; g++) for (const st of cur.mv[g]) d = clamp(d + dOf(st), 1, 4); return d; };
export const maxMoves = (f) => (TUNE.legSlowLead && hurtLegs(f) ? Math.min(1, TUNE.moves) : TUNE.moves);
export function planLegal(G, plan) { const k = G.lead, f = G.f[k]; if (G.phase !== 'lead') return false; const c = plan.combo, mv = mvOf(plan), nm = mv.reduce((t, x) => t + x.length, 0), P = posOf(G, k);
  if (mv.length !== c.length + 1 || new Set(c).size !== c.length) return false;
  if (c.length > (P === 'stand' ? TUNE.comboMax : P === 'hold' ? 1 : TUNE.gComboMax)) return false;
  if (c.some((id, i) => endsCombo(f, id, i) && i !== c.length - 1 && !(chainWay(G, k, id) && !isG(c[i + 1]))) || (TUNE.kickOpen && c.filter((id) => CARDS[id].line === 'kick').length > 1)) return false;
  if (P !== 'stand' && nm) return false;
  if (TUNE.map && TUNE.gStrikeMax && G.pos === 'ground' && c.filter((id) => !isG(id)).length > (NODES[nodeOf(G)].sx || TUNE.gStrikeMax)) return false;
  if (TUNE.map && TUNE.cStrikeMax && G.pos === 'clinch' && c.filter((id) => !isG(id)).length > TUNE.cStrikeMax) return false;
  const g = plan.guard ? 1 : 0, h = plan.hips ? 1 : 0, fk = plan.fake ? 1 : 0; if (g + h + fk > 1) return false;
  if (fk && (P !== 'stand' || !canFake(f) || c.length !== 1 || isG(c[0]) || CARDS[c[0]].line === 'kick')) return false;
  if (g && (P !== 'stand' || !TUNE.leadGuard || !c.length || f.broken || f.gm <= 0 || (TUNE.guardP && c.length > TUNE.guardP) || c.some(isG))) return false;
  if (h && (P !== 'stand' || !TUNE.hipsBack || !c.length || (TUNE.guardP && c.length > TUNE.guardP) || c.some(isG))) return false;
  const M = maxMoves(f); if (TUNE.moves ? nm > M || nm + c.length + g + h + fk > TUNE.seqMax : nm > (TUNE.legSlowLead && hurtLegs(f) ? 1 : 1)) return false;
  let d = dist(G), room = k === 0 ? G.x[0] : RING - 1 - G.x[1], cost = nm + g * TUNE.guardCost + h * TUNE.hipsCost + fk * (TUNE.fakeCost || 0);
  for (let i = 0; i <= c.length; i++) { let last = '';
    for (const st of mv[i]) { if (st === 'in') { if (d <= 1 || last === 'back') return false; d--; room++; } else if (st === 'back') { if (room <= 0 || d >= 4 || last === 'in') return false; d++; room--; }
      else if (st === 'circle') { if (room > 0 || i > 0 || mv[0].length > 1) return false; room = RING - 1 - d; } else return false; last = st; }
    if (i < c.length) { if (!canPlay(G, k, c[i], d)) return false; cost += cardCost(G, k, c[i]); } }
  return cost <= f.st; }
function move(G, k, step) { const s = k === 0 ? 1 : -1; if (step === 'in') G.x[k] += s; else if (step === 'back') G.x[k] -= s;
  else if (step === 'circle') { const d = dist(G); G.x = k === 0 ? [RING - 1 - d, RING - 1] : [0, d]; } }
export const setRange = (G, d) => { const m = Math.floor((RING - d) / 2); G.x = [m, m + d]; };
function countLeadOffers(G, k) {
  const f = G.f[k], P = posOf(G, k), st0 = f.st, d0 = dist(G);
  if (P !== 'stand') { for (const id of f.list) if (canPlay(G, k, id, d0) && cardCost(G, k, id) <= st0) { stat(G, 'offer_' + id); if (TUNE.map && G.pos === 'ground' && CARDS[id].g && CARDS[id].g !== 'squeeze' && CARDS[id].g !== 'swap') stat(G, 'mo_' + nodeOf(G) + '_' + (G.top === k ? 'T' : 'B') + '_' + id); } return; }
  const M = maxMoves(f), room0 = k === 0 ? G.x[0] : RING - 1 - G.x[1], minC = new Map([[d0, 0]]);
  const addD = (d, c) => { if (c <= M && (!minC.has(d) || c < minC.get(d))) minC.set(d, c); };
  if (M >= 1) { if (d0 > 1) addD(d0 - 1, 1); if (room0 > 0 && d0 < 4) addD(d0 + 1, 1); }
  if (M >= 2) { if (d0 > 2) addD(d0 - 2, 2); if (room0 > 1 && d0 < 3) addD(d0 + 2, 2); if (room0 === 0 && RING - 1 - d0 > 0 && d0 < 4) addD(d0 + 1, 2); }
  for (const id of f.list) { for (const [d, sc] of minC) if (sc + cardCost(G, k, id) <= st0 && canPlay(G, k, id, d)) { stat(G, 'offer_' + id); break; } }
}
export function setLead(G, plan) { if (!planLegal(G, plan)) throw new Error('illegal plan ' + JSON.stringify(plan)); const k = G.lead, f = G.f[k], mv = mvOf(plan);
  if (!G.sim) countLeadOffers(G, k);
  if (!G.sim) { const pl = (G.plan ||= [{}, {}])[k], P = posOf(G, k); if (pl.r !== G.round) { pl.r = G.round; pl.shots = 0; } if (P === 'stand') { pl.leads = (pl.leads || 0) + 1; if (plan.combo.some((id) => CARDS[id].line === 'kick')) pl.kicks = (pl.kicks || 0) + 1; if (plan.combo.length) { f.leads4 = [...(f.leads4 || []), plan.combo[0]].slice(-4); if (plan.combo[0] === 'teep') pl.teeps = (pl.teeps || 0) + 1; if (plan.fake) f.fakes = (f.fakes || 0) + 1; else if (plan.combo.length === 1 && plan.combo[0] === 'shot') f.shotsLed = (f.shotsLed || 0) + 1; } }
    if (plan.combo.some((id) => ['shot', 'trip', 'lock', 'pull'].includes(CARDS[id].g))) { pl.shots++; pl.shotsAll = (pl.shotsAll || 0) + 1; } if (plan.combo.some((id) => CARDS[id].g === 'sub')) pl.subs = (pl.subs || 0) + 1; }
  G.cur = { k, pos0: G.pos, d0: dist(G), top0: G.top, mv, mvDone: 1, guard: plan.guard ? 1 : 0, hips: plan.hips ? 1 : 0, fake: plan.fake ? 1 : 0, holdAt: G.hold && G.hold.k === k ? 1 : 0, combo: [...plan.combo], i: 0, ans: null, thrown: [], landed: [0, 0], big: 0, gwin: -1, gfail: -1, lastCrit: -1, stopped: 0, win: 0, ended: '',
    tradeDone: 0, tradeLate: 0, clinchDone: 0, pummelDone: 0, escDone: 0, stackDone: 0, stackFailed: 0, framedOnly: 0, heavyMiss: 0, countered: 0, kd: -1, broke: 0, madeHurt: 0, justHurt: 0, lastLead: '', prevJab: [0, 0], bodyHit: [0, 0] };
  for (const st of mv[0]) { f.st -= 1; move(G, k, st); stat(G, 'mv_pre'); say(G, f.n + ' steps ' + st + ' - ' + RANGE_N[dist(G)], { step: st, k, note: 1 }); }
  if (!plan.combo.length) { if (G.hold && G.hold.k === k) { say(G, f.n + ' lets the hold go', { note: 1 }); G.hold = null; stat(G, 'holdLet'); }
    else if (!mv[0].length) { if (G.pos !== 'ground' || TUNE.gBreath) { f.st = Math.min(f.stMax, f.st + TUNE.breathe); say(G, f.n + ' takes a breath', { note: 1 }); stat(G, 'breath'); } if (G.pos === 'ground' && TUNE.stallPt) { score(G, 1 - k, TUNE.stallPt); stat(G, 'stall'); } } return finish(G); }
  if (G.cur.guard) { f.st -= TUNE.guardCost; stat(G, 'guardL'); }
  if (G.cur.hips) { f.st -= TUNE.hipsCost; stat(G, 'hipsL'); }
  if (G.cur.fake) { f.st -= TUNE.fakeCost || 0; stat(G, 'fakeL'); }
  { const P = posOf(G, k); for (const id of plan.combo) { stat(G, 'lead_' + id); stat(G, 'leadIn_' + P + '_' + id); } stat(G, 'leads'); stat(G, 'leadsIn_' + P); }
  say(G, f.n + ' leads: ' + CARDS[plan.combo[0]].n + (plan.combo.length > 1 ? ' and ' + (plan.combo.length - 1) + ' more' : '') + (G.cur.guard ? ', his guard up' : G.cur.hips ? ', his hips back' : '')); G.phase = 'answer'; return G; }
// THE ANSWER: he sees the first card, how many follow, and Guard / Hips back. Answers shown only where they can matter.
export const ansKey = (a) => (a.t === 'block' || (a.t === 'grd' && a.zone) ? a.t + ':' + a.zone : a.t === 'cw' ? 'cw:' + a.id : a.t);
export function answers(G) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], d = dist(G), P = posOf(G, o), A = [{ t: 'none', cost: 0 }];
  if (P === 'hold') { if (f.st >= 1) { if (TUNE.mapZone && TUNE.map) A.push({ t: 'grd', zone: 'arm', cost: 1 }, { t: 'grd', zone: 'neck', cost: 1 }); else A.push({ t: 'grd', cost: 1 }); } /* GRAPPLEMAP5: Defend names arm or neck */ if (f.st >= 2) A.push({ t: 'esc', cost: 2 }); if (TUNE.stackAns && f.st >= TUNE.stackCost) A.push({ t: 'stack', cost: TUNE.stackCost }); return A; }
  const c0 = cur.fake ? CARDS.shot : CARDS[cur.combo[0]], g0 = !!cur.fake || isG(cur.combo[0]), hidden = cur.combo.length > 1;
  if (f.st >= 1) {
    if (!f.broken && f.gm > 0) {
      A.push({ t: 'block', zone: 'head', cost: 1 }, { t: 'block', zone: 'body', cost: 1 });
      if (TUNE.kicks && !TUNE.mergeCheck && P === 'stand' && (!TUNE.gateAns || c0.zone === 'legs' || hidden)) A.push({ t: 'block', zone: 'legs', cost: 1 });
    }
    if (P === 'stand') {
      A.push({ t: 'slip', cost: 1 }); if (TUNE.rollAns ?? 1) A.push({ t: 'roll', cost: 1 });
      if (!onRopes(G, o) && d < 4) A.push({ t: 'back', cost: 1 });
      if (TUNE.kicks && d > 1) {
        if (!TUNE.gateAns || c0.line === 'kick' || d > 2 || hidden) A.push({ t: 'in', cost: 1 });
        if (TUNE.catchAns && (!TUNE.gateAns || (c0.line === 'kick' && c0.zone === 'body') || hidden)) A.push({ t: 'catch', cost: 1 });
      }
    }
    if (P === 'clinch' && TUNE.grapple && TUNE.clinchTies && TUNE.pummelAns && tiesFor(G, o) < 2) A.push({ t: 'pummel', cost: 1 });
    if (P === 'clinch' && TUNE.mapDrag && (['pummel', 'trip', 'lock'].includes(cur.combo[0]) || tiesFor(G, cur.k) > 0) && f.a.bjj >= 6 && f.st >= 2) A.push({ t: 'drag', cost: 2 }); // GRAPPLEMAP4: the Arm Drag
  }
  if (TUNE.kneeShot && TUNE.kicks && P === 'stand' && d <= 2 && f.list.includes('kneeshot') && f.st >= CARDS.kneeshot.cost && (cur.combo[0] === 'shot' || cur.fake || (TUNE.kneeHidden && hidden) || (TUNE.mapPullRead && cur.combo[0] === 'pull' && d <= (TUNE.mapPullMid ? 2 : 1)))) A.push({ t: 'kneeshot', cost: CARDS.kneeshot.cost });
  const cwOn = TUNE.map && TUNE.mapCounter && G.pos === 'ground', cw = cwOn && g0 ? counterOf(G, cur.k, cur.combo[0]) : null; // GRAPPLEMAP3: a shown way is met by its named counter; Defend only v a hidden way
  if (cw) { const cc = TUNE.mapCwPay ? (TUNE.mapCwRound ? Math.round : Math.floor)(1 + godds(G, cur.k, cur.combo[0], { def: { t: 'cw', id: cw.id, way: cw.way } }).stop / TUNE.mapCwPay) : TUNE.mapCwCost; if (f.st >= cc) A.push({ t: 'cw', id: cw.id, way: cw.way, cost: cc }); if (TUNE.mapCwDef && f.st >= 1) A.push({ t: 'grd', cost: 1 }); } // GRAPPLEMAP5: a counter costs what it stops
  else if (TUNE.grapple && (cwOn ? hidden : P !== 'stand' || !TUNE.gateAns || g0 || hidden)) { const gc = P === 'stand' ? TUNE.sprawlCost : 1; if (f.st >= gc) A.push({ t: 'grd', cost: gc }); }
  const tax = P !== 'stand' ? TUNE.tradeTax : 0;
  const tr = strikesAt(G, o, d, true).filter((id) => CARDS[id].cost + tax <= f.st);
  if (TUNE.oneTrade && tr.length) { const ev = (id) => { const q = odds(G, o, id, { d }); return (q.hit - q.crit) * q.dmg + q.crit * q.critDmg; }, best = tr.sort((x, y) => ev(y) - ev(x))[0]; A.push({ t: 'trade', id: best, cost: CARDS[best].cost + tax }); }
  else for (const id of tr) A.push({ t: 'trade', id, cost: CARDS[id].cost + tax });
  if (P === 'stand' && d <= 2 && f.st >= TUNE.clinchCost) A.push({ t: 'clinch', cost: TUNE.clinchCost });
  if (TUNE.legCatch && P === 'stand' && (d === 2 || (TUNE.legCatch > 1 && d === 3)) && c0.line === 'kick' && sureP(f) && f.a.bjj > f.a.wrestle && f.st >= 1) A.push({ t: 'legcatch', cost: 1 });
  if (TUNE.grapple && TUNE.shootAns && P === 'stand' && d <= 2 && f.st >= CARDS.shot.cost && f.list.includes('shot') && !g0) A.push({ t: 'shoot', cost: CARDS.shot.cost });
  return A; }
export const same = (a, b) => a.t === b.t && (a.zone || '') === (b.zone || '') && (a.id || '') === (b.id || '');
export function setAnswer(G, ans) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], all = answers(G), a = all.find((x) => same(x, ans)); if (G.phase !== 'answer' || !a) throw new Error('illegal answer ' + JSON.stringify(ans));
  if (!G.sim) { for (const kk of new Set(all.map(ansKey))) stat(G, 'ansOffer_' + kk); const P = posOf(G, o); stat(G, 'btnN_' + P); stat(G, 'btn_' + P, all.length); G.stats['btnMax_' + P] = Math.max(G.stats['btnMax_' + P] || 0, all.length); }
  f.st -= a.cost; cur.ans = { ...a }; cur.ans0 = ansKey(a); if (a.t === 'shoot' && !G.sim) { const pl = (G.plan ||= [{}, {}])[o]; if (pl.r !== G.round) { pl.r = G.round; pl.shots = 0; } pl.shots++; pl.shotsAll = (pl.shotsAll || 0) + 1; } if (!G.sim) { const h = G.hab[o], sk = seenKey(G, cur.combo[0]); h.ans[ansKey(a)] = (h.ans[ansKey(a)] || 0) + 1; h.n++; h.see[sk] ||= {}; h.see[sk][ansKey(a)] = (h.see[sk][ansKey(a)] || 0) + 1; stat(G, 'ans_' + ansKey(a)); stat(G, 'ansN'); }
  if (a.t === 'back' || a.t === 'in') { const p = stepP(f), r = roll(G); if (r <= p) { cur.ans.stepped = 1; move(G, o, a.t); say(G, f.n + ' steps ' + a.t + ' - ' + RANGE_N[dist(G)], { step: a.t, k: o, note: 1 }); } else { cur.ans = { t: 'none', failed: a.t }; say(G, f.n + ' is caught stepping ' + a.t, { note: 1 }); } }
  else say(G, f.n + ' answers: ' + ansKey(a) + (a.id ? ' ' + a.id : ''), { note: 1, k: o });
  G.phase = 'run'; return advance(G); }
function knockdown(G, k) { const o = G.f[1 - k], cur = G.cur; G.kds[k]++; G.kdR[k]++; o.covered = 1; cur.kd = k; cur.ended = 'kd'; stat(G, 'kd'); say(G, 'KNOCKDOWN: ' + o.n + ' is down', { kd: 1, k });
  if (G.kds[k] >= TUNE.kdWin) { end(G, k, TUNE.kdWin + ' knockdowns'); return; }
  if (TUNE.grapple && TUNE.kdFollow && G.pos === 'stand') openWindow(G, k, 'follow', [{ t: 'follow' }, { t: 'letup' }]); }
function end(G, k, how) { stat(G, 'endAt_' + (G.cur ? G.cur.pos0 : G.pos) + '_' + G.f[k].style); G.over = true; G.winner = k; G.how = how; if (G.cur) G.cur.ended = 'ko'; say(G, G.f[k].n + ' wins by ' + how, { end: 1 }); }
function score(G, k, pt) { G.roundDealt[k] += pt; G.pts[k] += pt; stat(G, 'pts_' + G.f[k].style + '_' + posOf(G, k), pt); }
// one strike, dice in view
function punch(G, k, id, ctx = {}) { const f = G.f[k], o = G.f[1 - k], c = CARDS[id], cur = G.cur, me = k === cur.k ? 'L' : 'D';
  const od = odds(G, k, id, { ...ctx, ...(k !== cur.k && cur.guard && !ctx.counter && !ctx.def ? { def: { t: 'cover', lead: 1 } } : {}), prevJab: cur.prevJab[k], bodyHit: cur.bodyHit[k] });
  if (!ctx.paid) f.st = Math.max(0, f.st - cardCost(G, k, id) - (ctx.press ? TUNE.pressCost : 0)); cur.prevJab[k] = 0; cur.justHurt = 0;
  stat(G, 'thrown' + me); f.thrownN = (f.thrownN || 0) + 1; let res, dealt = 0; if (TUNE.map && G.pos === 'ground' && G.top === k && !G.hold) G.nHit = (G.nHit || 0) + 1; // GRAPPLEMAP3 (B2): counted after this strike's odds
  if (!od.reach) res = 'short';
  else { const r = od.stop ? roll(G) : 0; if (od.stop && r <= od.stop) res = od.how; else { const r2 = roll(G); res = r2 <= od.crit ? 'crit' : r2 <= od.hit ? 'hit' : 'miss'; } }
  if (od.jam && (res === 'crit' || res === 'hit')) res = 'jammed';
  stat(G, res + me); if (c.line === 'kick') stat(G, 'kick_' + res);
  if (res === 'blocked' || res === 'checked') { o.gm -= CHIP[c.w]; f.st = Math.max(0, f.st - TUNE.blockTax); if (k === cur.k) cur.stopped++;
    if (k !== cur.k && cur.guard && !ctx.counter) stat(G, 'guardStop');
    if (res === 'checked') { const wl = hurtLegs(f); f.legs -= TUNE.checkBack; if (TUNE.checkCounts) f.lowN = (f.lowN || 0) + 1; if (!wl && hurtLegs(f)) { stat(G, 'hurt_legs'); stat(G, 'legsHurt' + k); } stat(G, 'checkHurt'); if (f.legs <= 0) { end(G, 1 - k, 'legs'); return res; } }
    if (o.gm <= 0) { o.gm = 0; o.broken = 1; if (k === cur.k) cur.broke = 1; stat(G, 'breaks'); } }
  else if (res === 'slipped') cur.stopped++;
  else if (res === 'jammed') { if (TUNE.jamCounter) cur.stopped++; if (od.dmg > 0) { const z = c.zone; o[z] -= od.dmg; dealt = od.dmg; f.dealt += od.dmg; stat(G, 'dmg_' + z, od.dmg); } }
  else if (res === 'caught') { cur.stopped++; stat(G, 'caught'); }
  else if (res === 'hit' || res === 'crit') { const dmg = res === 'crit' ? od.critDmg : od.dmg, z = c.zone, was = z === 'head' ? hurtHead(o) : z === 'body' ? hurtBody(o) : hurtLegs(o);
    const jw = G.pos === 'ground' && G.rung === 0 && (id === 'gpunch' || id === 'gbody') ? 1 : c.w;
    const pushes = G.pos === 'stand' && !onRopes(G, 1 - k) && dist(G) < 4 && (!TUNE.teepPushMid || dist(G) === 2), teepNL = !!(c.push && TUNE.teepNoLead && k === cur.k && (TUNE.teepNoLead > 1 || !pushes)); if (z === 'legs') o.lowN = (o.lowN || 0) + 1;
    o[z] -= dmg; dealt = dmg; f.dealt += dmg; stat(G, 'dmg_' + z, dmg); score(G, k, TUNE.judge > 1 ? jw + (res === 'crit' ? 1 : 0) : 1); if (teepNL) cur.teepLanded = 1; else cur.landed[k]++;
    if (c.w >= 2 && !(TUNE.guardQuiet && G.pos === 'ground' && G.rung === 0 && res !== 'crit')) cur.big = 1;
    if (c.jab) cur.prevJab[k] = 1; if (z === 'body') cur.bodyHit[k] = 1;
    if (!was && (z === 'head' ? hurtHead(o) : z === 'body' ? hurtBody(o) : hurtLegs(o))) { if (k === cur.k) { cur.madeHurt = 1; cur.justHurt = 1; cur.big = 1; } stat(G, 'hurt_' + z); if (z === 'legs') stat(G, 'legsHurt' + (1 - k)); }
    f.landedN = (f.landedN || 0) + 1; if (TUNE.map && G.pos === 'ground') hitFx(G, k, id, k === cur.k); if (res === 'crit' && !teepNL) { cur.lastCrit = k; cur.big = 1; f.crits = (f.crits || 0) + 1; }
    if (c.push) { o.st = Math.max(0, o.st - (TUNE.teepPushMid ? TUNE.teepDrain : 1)); if (G.pos === 'stand' && !onRopes(G, 1 - k) && dist(G) < 4 && (!TUNE.teepPushMid || dist(G) === 2)) move(G, 1 - k, 'back'); } }
  else if (c.w === 3 && k === cur.k) cur.heavyMiss = 1;
  const tag = ctx.press ? ' (press)' : ctx.counter ? ' (counter)' : '';
  say(G, f.n + "'s " + c.n + tag + ': ' + res.toUpperCase() + (dealt ? ' - ' + dealt + ' to the ' + c.zone : ''), { p: 1, k, id, res, dmg: dealt }); cur.thrown.push({ k, id, res }); if (k === cur.k) cur.lastLead = res;
  if (res === 'hit' || res === 'crit' || (res === 'jammed' && dealt > 0)) { if (o.head <= 0 || o.body <= 0 || o.legs <= 0) end(G, k, o.head <= 0 ? 'knockout' : o.body <= 0 ? 'body shot' : 'legs');
    else if (res === 'crit' && c.zone === 'head' && hurtHead(o) && c.w > 1) { const hold = TUNE.kdChin * o.a.chin, r = roll(G); if (r <= hold) stat(G, 'chinHeld'); else knockdown(G, k); } }
  return res; }
const toGround = (G, top, rung) => { if (G.pos === 'clinch') endClinchRun(G); G.pos = 'ground'; G.top = top; G.rung = rung; G.ties = 0; G.framed = 0; G.gRun = 0; G.quiet = 0; G.clEx = 0; G.clRun = 0; setRange(G, 1); if (TUNE.map) { G.visit = ''; G.gChain = 0; enter(G, NODE_OF_RUNG[rung], top); } };
// one grapple card, dice in view
function kneeTheShot(G, k) { const cur = G.cur, o = 1 - k, f = G.f[o], fk = G.f[k], ans = cur.k === k ? cur.ans : (cur.kneeR = {}), p = clamp(TUNE.kneeShot0 + TUNE.gSk * ((f.a.kick ?? 5) - fk.a.wrestle) - (f.st <= TUNE.tired ? TUNE.tiredHit : 0), 5, 95), r = roll(G); stat(G, 'kneeShotTry');
  if (r > p) { ans.missed = 1; stat(G, 'kneeShotMiss'); say(G, f.n + ' throws the knee and misses: he is on one leg', { note: 1, k: o }); return false; }
  const dmg = TUNE.kneeShotDmg; fk.head -= dmg; f.dealt += dmg; stat(G, 'dmg_head', dmg); stat(G, 'kneeShotHit'); score(G, o, TUNE.kneeShotPt ?? 3); cur.landed[o]++; cur.big = 1; cur.gfail = k; cur.gwin = o; cur.ended = 'kneed'; cur.thrown.push({ k: o, id: 'kneeshot', res: 'hit' });
  say(G, f.n + ' knees the shot: ' + dmg + ' to the head', { p: 1, k: o, id: 'kneeshot', res: 'hit', dmg }); if (fk.head <= 0) end(G, o, 'knockout'); return true; }
function grapple(G, k, id) { const f = G.f[k], o = 1 - k, c = CARDS[id], cur = G.cur; cur.framedAt = G.framed > 0; f.st = Math.max(0, f.st - cardCost(G, k, id)); stat(G, 'g_' + c.g);
  if (c.g === 'shot' && cur.ans && cur.ans.t === 'kneeshot' && k === cur.k && dist(G) <= 2 && kneeTheShot(G, k)) return 'kneed';
  if (c.g === 'pull' && TUNE.mapPullRead && TUNE.map && k === cur.k && dist(G) <= (TUNE.mapPullMid ? 2 : 1) && cur.ans && (cur.ans.t === 'grd' || cur.ans.t === 'kneeshot')) { stat(G, 'pullRead'); // GRAPPLEMAP5: Pull Guard at Close meets a read
    if (roll(G) <= TUNE.mapPullRead) { toGround(G, o, 1); stat(G, 'pullStopped'); cur.gwin = o; cur.thrown.push({ k, id, res: 'stopped' }); cur.lastLead = 'stopped'; say(G, G.f[o].n + ' reads the pull and lands on top in Side Control', { g: 1, k, id, res: 'stopped' }); return 'stopped'; } }
  const od = godds(G, k, id, { def: cur.ans });
  let res; if (!od.reach) res = 'short'; else if (c.g === 'pull' && sureP(f) > 1) res = 'won'; else if (od.stop === 100 && cur.ans && cur.ans.stepped) res = 'stopped'; else if (c.g === 'pull' && sureP(f)) res = 'won';
  else { const r = od.stop ? roll(G) : 0; if (od.stop && r <= od.stop) res = 'stopped'; else { const r2 = roll(G), pw = od.cw ? clamp(od.p + (TUNE.mapCwMiss || 0), 5, 95) : od.p; res = od.cw && TUNE.mapCwCrit && !(TUNE.mapCwCrit > 1 && (c.g === 'sub' || id === 'frame' || id === 'grips')) ? (r2 <= pw ? 'crit' : 'failed') : r2 <= od.crit ? 'crit' : r2 <= pw ? 'won' : 'failed'; } }
  if (c.g === 'swap' && G.hold) { G.hold.id0 = G.hold.id0 || G.hold.id || 'other'; G.hold.id = swapTo(G); G.hold.sw = 1; stat(G, 'swapped'); } // GRAPPLEMAP5: the Switch (lock kept)
  stat(G, 'g_' + c.g + '_' + res); cur.thrown.push({ k, id, res }); cur.lastLead = res; if (TUNE.map && G.pos === 'ground' && c.g !== 'squeeze' && c.g !== 'swap') stat(G, 'mw_' + nodeOf(G) + '_' + (G.top === k ? 'T' : 'B') + '_' + id + '_' + (res === 'crit' ? 'won' : res));
  if (od.cw) { stat(G, 'cw_' + cur.ans.id + '_' + (res === 'stopped' ? 'won' : 'lost')); if (res === 'stopped') { const cwr = counterOf(G, k, id); say(G, G.f[o].n + "'s " + cwr.n + ' stops it', { note: 1, k: o }); counterMove(G, cwr, o); stat(G, 'cwMoved' + (cwr.to ? '' : '0')); } }
  say(G, f.n + "'s " + c.n + ': ' + res.toUpperCase(), { g: 1, k, id, res });
  if (res === 'won' || res === 'crit') { const cr = res === 'crit'; cur.gwin = k;
    cur.passFrom = TUNE.map && G.pos === 'ground' ? nodeOf(G) : '';
    if (TUNE.map && G.pos === 'ground' && mapMove(G, k, id, cr, { stat, score, setRange })) { cur.mapMoved = 1; cur.wayWon = 1; if (TUNE.mapPassHit && id === 'pass' && G.pos === 'ground' && !G.over && (TUNE.mapPassHit > 1 || cur.passFrom === 'guard') && !(TUNE.mapGuardGP && G.f[o].a.bjj < TUNE.mapGuardGP)) { stat(G, 'passHit'); punch(G, k, 'gpunch', { paid: 1 }); } }
    else if (c.g === 'shot' || c.g === 'trip' || c.g === 'lock') { toGround(G, k, cr || c.g === 'lock' ? 1 : 0); score(G, k, TUNE.tdPt); stat(G, 'td'); stat(G, 'tdBy_' + f.style + '_' + c.g); if (c.g === 'lock') stat(G, 'lockTd'); }
    else if (c.g === 'tie') { G.pos = 'clinch'; G.clEx = 0; G.clRun = 0; G.ties = 0; if (TUNE.clinchTies) shiftTies(G, k, cr ? 2 : 1); setRange(G, 1); stat(G, 'clinchIn'); }
    else if (c.g === 'pummel') { if (tiesFor(G, k) <= 0) score(G, k, 1); shiftTies(G, k, cr ? 2 : 1); stat(G, 'pummeled'); }
    else if (c.g === 'out') { endClinchRun(G); G.pos = 'stand'; G.ties = 0; setRange(G, 2); }
    else if (c.g === 'pull') { toGround(G, o, 0); stat(G, 'pulled'); stat(G, 'pullBy_' + f.style); if (TUNE.pullPt) score(G, o, TUNE.pullPt); if (TUNE.pullLead || TUNE.pullTop) { cur.gwin = o; cur.pulled = 1; } else cur.pulled = 1; if (TUNE.pullPunch) { stat(G, 'pullPunch'); punch(G, o, 'gpunch', { paid: 1 }); } }
    else if (c.g === 'pass') { G.rung = Math.min(2, G.rung + (cr ? 2 : 1)); G.framed = 0; score(G, k, TUNE.passPt); }
    else if (c.g === 'frame') { G.framed = 2; cur.framedOnly = 1; stat(G, 'framed'); if (cr && mapLand()) { frameCrit(G); G.framed = 2; } else if (cr && G.rung > 0) G.rung = Math.max(0, G.rung - 1); }
    else if (c.g === 'sweep') { G.top = k; G.rung = cr ? 1 : 0; G.framed = 0; score(G, k, TUNE.tdPt); stat(G, 'swept'); }
    else if (c.g === 'sub') { const startLock = TUNE.lock0 + (!TUNE.squeezeOne && cr ? 1 : 0); G.hold = { k, lock: startLock, from: posOf(G, k), id }; G.framed = 0; stat(G, 'holdOn_' + id); if (TUNE.map) G.gHolds = (G.gHolds || 0) + 1; if (TUNE.squeezeOne && cr) G.f[o].st = Math.max(0, G.f[o].st - TUNE.squeezeCritDrain);
      score(G, k, TUNE.holdPt); stat(G, 'holdOn'); stat(G, 'holdBy' + k); say(G, f.n + ' has a hold: lock ' + G.hold.lock + ' of ' + TUNE.tapAt, { hold: 1, k }); }
    else if (c.g === 'esc') { const fr = G.framed > 0 && TUNE.frameUp; G.framed = 0; if (G.rung > 0 && !fr) { G.rung = 0; stat(G, 'reguard'); } else { G.pos = 'stand'; setRange(G, 2); stat(G, 'gotUp'); } }
    else if (c.g === 'rise') { G.pos = 'stand'; G.framed = 0; setRange(G, 2); stat(G, 'topStood'); if (TUNE.riseLead) cur.gwin = o; }
    else if (c.g === 'squeeze' || c.g === 'swap') { const h = G.hold, oo = G.f[o]; h.lock += TUNE.squeezeOne ? 1 : (cr ? 2 : 1); if (TUNE.squeezePt) score(G, k, TUNE.squeezePt); oo.st = Math.max(0, oo.st - TUNE.squeezeDrain - (TUNE.squeezeOne && cr ? TUNE.squeezeCritDrain : 0));
      if (h.lock >= TUNE.tapAt) { stat(G, 'tap'); stat(G, 'tap_' + (h.id0 || h.id || 'other')); if (h.sw) stat(G, 'tapSwap'); end(G, k, 'submission'); } } }
  else { if (res === 'failed' && TUNE.map && G.pos === 'ground' && !G.hold) failTo(G, k, id); cur.gfail = TUNE.mapKeep && res === 'failed' && chainWayAny(G, k, id) ? -1 : k; if (TUNE.botTry && (c.g === 'sub' || c.g === 'sweep') && posOf(G, k) === 'bot') { score(G, k, TUNE.botTry); stat(G, 'botTryPt'); }
    if (res === 'stopped' && c.g === 'shot') { f.st = Math.max(0, f.st - TUNE.stuffCost); stat(G, 'stuffed'); setRange(G, 1); const fo = G.f[o], opts = [{ t: 'knee' }, { t: 'up' }]; if (fo.st >= 2) opts.unshift({ t: 'choke' }, { t: 'spin' }); openWindow(G, o, 'stuffed', opts); return res; }
    if (c.g === 'sub' && G.pos === 'ground') { const wasFramed = G.framed > 0; G.framed = 0; if (mapLand() && res === 'failed') holdFailed(G, id); else if (mapLand()) {} else if (posOf(G, k) === 'top') G.rung = Math.max(0, G.rung - 1); else if (!wasFramed && TUNE.triMiss) G.rung = 1; stat(G, 'subLost'); }
    if ((c.g === 'squeeze' || c.g === 'swap') && G.hold && TUNE.failLoosen && !(TUNE.defNoFree && (res === 'stopped' || G.hold.lock <= 1))) { G.hold.lock -= TUNE.failLoosen; stat(G, 'lockLoosened');
      if (G.hold.lock <= 0) { const h0 = G.hold, from = h0.from; G.hold = null; cur.gwin = o; if (mapLand()) holdGone(G, h0); else G.rung = from === 'top' ? 0 : 1; stat(G, 'escaped'); say(G, G.f[o].n + ' works free of the hold', { note: 1 }); }
      else say(G, 'The hold loosens to lock ' + G.hold.lock, { note: 1 }); }
    if (c.g === 'lock' && TUNE.clinchTies && G.pos === 'clinch') shiftTies(G, o, 1);
    if (TUNE.scramble && G.pos === 'ground' && !G.hold && !G.over && (['pass', 'esc', 'sweep'].includes(c.g) || (TUNE.map && TUNE.riseDef && c.g === 'rise')) && G.f[o].st >= 2 && !gated(G.f[o], 'gsub') && (TUNE.scrFramed || !(posOf(G, k) === 'bot' && cur.framedAt))) { stat(G, 'scrOpen'); say(G, f.n + ' fails the ' + c.n + ': a scramble', { note: 1 }); openWindow(G, o, 'scramble', (TUNE.scrLet ?? 1) ? [{ t: 'sub' }, { t: 'let' }] : [{ t: 'sub' }]); } }
  return res; }
function tryClinch(G) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], r = roll(G); cur.clinchDone = 1;
  if (r <= TUNE.clinch) { cur.ended = 'clinch'; stat(G, 'clinch'); if (TUNE.grapple) { G.pos = 'clinch'; G.clEx = 0; G.clRun = 0; G.ties = 0; if (TUNE.clinchTies && TUNE.tieStart) shiftTies(G, o, TUNE.tieStart); setRange(G, 1); say(G, f.n + ' ties him up: the clinch', { clinch: 1, k: o }); }
    else { for (const x of G.f) x.st = Math.min(x.stMax, x.st + TUNE.clinchBack); setRange(G, 2); say(G, f.n + ' ties him up: the referee breaks them at Mid', { clinch: 1, k: o }); } }
  else { cur.ans = { t: 'none', failed: 'clinch' }; say(G, f.n + ' cannot tie him up', { note: 1 }); } }
// GRAPPLEMAP4: the Arm Drag - he reaches for the ties, the jiu-jitsu man drags the arm and takes the Back (before the card; a miss gives the card +mapDragMiss)
function armDrag(G) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], l = G.f[cur.k], p = clamp(TUNE.mapDrag + TUNE.gSk * (f.a.bjj - l.a.wrestle) - (f.st <= TUNE.tired ? TUNE.tiredHit : 0), 5, 95), r = roll(G); stat(G, 'dragTry');
  if (r <= p) { toGround(G, o, 1); enter(G, 'back', o); score(G, o, TUNE.tdPt); stat(G, 'dragBack'); cur.gwin = o; cur.ended = 'drag'; say(G, f.n + ' drags the arm and takes his back', { note: 1, k: o }); }
  else { cur.ans = { t: 'none', failed: 'drag' }; say(G, f.n + ' reaches for the arm drag and misses', { note: 1 }); } }
function tryPummel(G) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], l = G.f[cur.k], p = clamp((TUNE.pummelAns0 ?? 50) + TUNE.gSk * (f.a.wrestle - l.a.wrestle) - (f.st <= TUNE.tired ? TUNE.tiredHit : 0), 10, 90), r = roll(G); cur.pummelDone = 1; stat(G, 'pummelAns');
  if (r <= p) { shiftTies(G, o, 1); cur.ended = 'pummel'; if (cur.lastCrit < 0 && cur.gwin < 0) cur.gwin = o; stat(G, 'pummeled'); say(G, f.n + ' pummels inside for the ties', { note: 1, k: o }); }
  else say(G, f.n + ' cannot swim inside', { note: 1 }); }
function tradePunch(G) { const cur = G.cur, o = 1 - cur.k, a = cur.ans; cur.tradeDone = 1; const res = punch(G, o, a.id, { paid: 1 });
  if ((res === 'hit' || res === 'crit') && !G.over && !cur.ended && G.phase !== 'react') cur.ended = 'stopped'; }
const kickedAlready = (G, k) => !!(TUNE.kickLast && TUNE.noKickAfterKick && G.cur && G.cur.thrown.some((t) => t.k === k && CARDS[t.id].line === 'kick'));
export const payable = (G, k, extra = 0) => strikesAt(G, k, dist(G)).filter((id) => cardCost(G, k, id) + extra <= G.f[k].st && !(kickedAlready(G, k) && CARDS[id].line === 'kick')).sort((x, y) => dmgOf(G.f[k], CARDS[y]) * odds(G, k, y).hit - dmgOf(G.f[k], CARDS[x]) * odds(G, k, x).hit);
function openWindow(G, who, kind, opts) { G.cur.win = 1; G.win = { who, kind, opts }; G.phase = 'react'; stat(G, 'win_' + kind); return G; }
export function advance(G) { const cur = G.cur, k = cur.k, o = 1 - k;
  while (!G.over && !cur.ended && G.phase !== 'react') { const a = cur.ans, firstIsKick = cur.combo.length && CARDS[cur.combo[0]].line === 'kick';
    if (a.t === 'trade' && !cur.tradeDone && cur.i >= 1) { const next = cur.combo[cur.i]; if (!next || cur.tradeLate || isG(next) || CARDS[a.id].w <= CARDS[next].w) { tradePunch(G); continue; } cur.tradeLate = 1; }
    if (a.t === 'clinch' && !cur.clinchDone && (cur.i >= 1 || dist(G) <= 1)) { tryClinch(G); continue; }
    if (a.t === 'drag' && !cur.dragDone) { cur.dragDone = 1; armDrag(G); continue; }
    if (a.t === 'pummel' && !cur.pummelDone && cur.i >= (TUNE.pummelFirst ? 0 : 1) && G.pos === 'clinch') { tryPummel(G); continue; }
    if (a.t === 'esc' && !cur.escDone) { cur.escDone = 1; holdEscape(G); continue; }
    if (a.t === 'stack' && !cur.stackDone) { cur.stackDone = 1; holdStack(G); continue; }
    if (a.t === 'legcatch' && !cur.catchDone && cur.i === 0) { cur.catchDone = 1; legCatch(G); continue; }
    if (a.t === 'shoot' && !cur.shootDone && ((TUNE.shootKickFirst && firstIsKick) ? cur.i === 0 : cur.i >= 1)) { cur.shootDone = 1; shootUnder(G, cur.combo[Math.max(0, cur.i - 1)]); continue; }
    if (cur.i >= cur.combo.length) break;
    while (cur.mvDone <= cur.i) { for (const st of cur.mv[cur.mvDone]) midMove(G, k, st); cur.mvDone++; }
    const id = cur.combo[cur.i]; if (cardCost(G, k, id) > G.f[k].st) { say(G, G.f[k].n + ' is too tired to go on', { note: 1 }); break; }
    if (G.pos !== cur.pos0) { cur.ended = 'moved'; break; }
    if (G.pos !== 'stand' && !canPlay(G, k, id)) { cur.ended = 'moved'; break; }
    cur.i++;
    if (isG(id)) { grapple(G, k, id); if (!G.over && G.phase !== 'react' && !(cur.mapMoved && G.pos === 'ground' && TUNE.mapChain)) cur.ended = cur.ended || 'grapple'; cur.mapMoved = 0; continue; }
    const res = punch(G, k, id, { def: a, first: cur.i === 1 }); if (G.over || cur.ended || cur.win || G.phase === 'react') continue;
    const more = cur.i < cur.combo.length, fo = G.f[o];
    if (res === 'caught') { const opts = [{ t: 'hit' }, { t: 'push' }]; if (TUNE.grapple) opts.unshift({ t: 'dump' }); return openWindow(G, o, 'caught', opts); }
    if ((res === 'slipped' && CARDS[id].w >= TUNE.counterMinW) || (res === 'jammed' && TUNE.jamCounter)) { const opts = payable(G, o).filter((x) => CARDS[x].w <= TUNE.counterW && !(res === 'slipped' && TUNE.noKickSlipCounter && CARDS[x].line === 'kick')).map((x) => ({ t: 'counter', id: x })); if (TUNE.slipEnd) cur.slipEnded = 1; if (opts.length) return openWindow(G, o, 'counter', [...opts, { t: 'stay' }]); if (cur.slipEnded) cur.ended = 'slip'; }
    else if ((res === 'crit' || cur.justHurt) && more) { const opts = [];
      if (fo.st >= 1 && !fo.broken && fo.gm > 0 && a.t !== 'cover') opts.push({ t: 'cover' }); if (G.pos === 'stand' && dist(G) <= 2 && fo.st >= TUNE.clinchCost && a.t !== 'clinch') opts.push({ t: 'clinch' });
      if (a.t !== 'trade') for (const x of payable(G, o).slice(0, 3)) opts.push({ t: 'fire', id: x });
      if (opts.length) return openWindow(G, o, 'hurt', [...opts, { t: 'keep' }]); } }
  if (G.phase === 'react') return G;
  if (!G.over && !cur.ended && !cur.win && cur.combo.length && !G.hold && !cur.combo.some(isG) && (cur.broke || cur.madeHurt || cur.lastLead === 'crit')) { const opts = payable(G, k, TUNE.pressCost).map((x) => ({ t: 'press', id: x })); if (opts.length) return openWindow(G, k, 'press', [...opts, { t: 'bank' }]); }
  return finish(G); }
export const shootP = (G, o, id) => { const f = G.f[o], l = G.f[1 - o], c = CARDS[id], d = dist(G);
  const commit = c.line === 'kick' ? TUNE.shootKick : c.w === 3 ? TUNE.shootHeavy : d >= 2 ? -TUNE.shootUncommit : 0;
  const hips = G.cur && G.cur.hips ? -TUNE.hipsPen : 0;
  return clamp((TUNE.shootAnsBase ?? CARDS.shot.base) + TUNE.gSk * (f.a.wrestle - l.a.wrestle) + commit + hips - (f.st <= TUNE.tired ? TUNE.tiredHit : 0), 5, 95); };
function legCatch(G) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], fk = G.f[cur.k], p = clamp(TUNE.legCatch0 + TUNE.gSk * (f.a.bjj - (fk.a.kick ?? 5)), 5, 95), r = roll(G); stat(G, 'legCatchTry');
  if (r <= p) { toGround(G, cur.k, 0); stat(G, 'legCatch'); stat(G, 'pullBy_' + f.style + '_catch'); cur.gwin = o; cur.ended = 'legcatch'; say(G, f.n + ' catches the leg and sits to his back with it', { note: 1, k: o }); }
  else { cur.ans = { t: 'grd' }; cur.gfail = o; say(G, f.n + ' grabs for the leg and misses', { note: 1, k: o }); } }
function shootUnder(G, id) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], fk = G.f[cur.k];
  if (TUNE.kneeShot && !cur.kneeAsked && dist(G) <= 2 && fk.list.includes('kneeshot') && fk.st >= CARDS.kneeshot.cost) { cur.kneeAsked = 1; cur.shootId = id; return openWindow(G, cur.k, 'kneeshot', [{ t: 'knee' }, { t: 'no' }]); }
  const p = clamp(shootP(G, o, id) + (cur.kneeR && cur.kneeR.missed ? TUNE.kneeShotMiss : 0), 5, 95), r = roll(G); stat(G, 'shootAns');
  if (dist(G) > 2) { cur.gfail = o; say(G, f.n + ' shoots from too far', { note: 1 }); return; }
  if (r <= p) { toGround(G, o, r <= 10 + 3 * (f.a.wrestle - 5) ? 1 : 0); score(G, o, TUNE.tdPt); stat(G, 'td'); stat(G, 'shootAnsTd'); cur.gwin = o; cur.ended = 'shot'; say(G, f.n + ' shoots under it: a takedown', { note: 1, k: o }); }
  else if (cur.hips) { f.st = Math.max(0, f.st - TUNE.stuffCost); stat(G, 'stuffed'); stat(G, 'shootAnsStuffed'); setRange(G, 1); cur.gfail = o; cur.gwin = cur.k; cur.ended = 'stuffed';
    const fk = G.f[cur.k], opts = [{ t: 'knee' }, { t: 'up' }]; if (fk.st >= 2) opts.unshift({ t: 'choke' }, { t: 'spin' });
    say(G, fk.n + ' sprawls on the shot', { note: 1, k: cur.k }); openWindow(G, cur.k, 'stuffed', opts); }
  else { cur.ans = { t: 'grd' }; cur.gfail = o; say(G, f.n + ' shoots and misses: he is bent over', { note: 1, k: o }); } }
export const escP = (G, k) => { const h = G.hold, f = G.f[k], o = G.f[h.k]; return clamp(TUNE.escHold0 + TUNE.escHoldD * (f.a.bjj - o.a.bjj) - TUNE.escHoldL * h.lock + (f.st > o.st ? 10 : 0) - (f.st <= TUNE.tired ? TUNE.tiredHit : 0), 5, 85); };
export const stackP = (G, k) => { const h = G.hold, f = G.f[k], o = G.f[h.k]; return clamp(TUNE.stack0 + TUNE.gSk * (f.a.wrestle - o.a.bjj) - TUNE.escHoldL * h.lock + (f.st > o.st ? 10 : 0) - (f.st <= TUNE.tired ? TUNE.tiredHit : 0), 5, 85); };
function holdEscape(G) { const cur = G.cur, h = G.hold, k = 1 - h.k, f = G.f[k], p = escP(G, k), r = roll(G); stat(G, 'escTry');
  if (r <= p) { stat(G, 'escaped'); say(G, f.n + ' escapes the hold', { note: 1 }); G.hold = null; cur.ended = 'escaped'; cur.gwin = k; if (mapLand()) holdGone(G, h); else G.rung = h.from === 'top' ? 0 : 1; }
  else say(G, f.n + ' cannot get out', { note: 1 }); }
function holdStack(G) { const cur = G.cur, h = G.hold, k = 1 - h.k, f = G.f[k], o = G.f[h.k], p = stackP(G, k), r = roll(G); stat(G, 'stackTry'); stat(G, 'escTry');
  if (r <= p) { stat(G, 'stacked'); stat(G, 'escaped'); say(G, f.n + ' stacks out of the hold', { note: 1 }); G.hold = null; cur.ended = 'stacked'; cur.gwin = k;
    if (mapLand()) { if (h.from === 'bot') enter(G, 'side', k); else holdGone(G, h); } else if (h.from === 'bot') { G.top = k; G.rung = 1; } else G.rung = 0;
    if (h.from === 'bot') { o.head -= 3; f.dealt += 3; stat(G, 'dmg_head', 3); if (o.head <= 0) end(G, k, 'knockout'); else if (TUNE.mapStackHit && mapLand()) { stat(G, 'stackHit'); punch(G, k, 'gpunch', { paid: 1 }); } } }
  else { cur.stackFailed = 1; say(G, f.n + ' drives in and gets caught deeper', { note: 1 }); } }
function midMove(G, k, st) { const f = G.f[k], d = dist(G); if (G.pos !== 'stand' || f.st < 1 || (st === 'in' ? d <= 1 : onRopes(G, k) || d >= 4)) return; f.st -= 1; move(G, k, st); stat(G, 'mv_mid'); }
export function react(G, ch) { const w = G.win, cur = G.cur, c = w && w.opts.find((x) => same(x, ch)); if (G.phase !== 'react' || !c) throw new Error('illegal reaction ' + JSON.stringify(ch));
  const who = w.who, f = G.f[who], o = 1 - who, fo = G.f[o]; G.win = null; G.phase = 'run'; stat(G, 're_' + w.kind + '_' + c.t);
  if (c.t === 'counter') { punch(G, who, c.id, { counter: 1 }); cur.countered = 1; if (!cur.ended) cur.ended = 'counter'; }
  else if (c.t === 'cover') { f.st -= 1; cur.ans = { t: 'cover' }; }
  else if (c.t === 'clinch') { f.st -= TUNE.clinchCost; cur.ans = { t: 'clinch' }; tryClinch(G); }
  else if (c.t === 'fire') { const tax = posOf(G, who) !== 'stand' ? TUNE.tradeTax : 0; f.st = Math.max(0, f.st - CARDS[c.id].cost - tax); cur.ans = { t: 'trade', id: c.id }; cur.tradeDone = 0; cur.tradeLate = 0; }
  else if (c.t === 'press') { punch(G, who, c.id, { press: 1 }); if (!cur.ended) cur.ended = 'press'; }
  else if (c.t === 'bank') { f.st = Math.min(f.stMax, f.st + TUNE.bank); cur.ended = 'bank'; }
  else if (w.kind === 'caught') { cur.ended = 'caught'; cur.gwin = who;
    if (c.t === 'dump') { const p = clamp(50 + TUNE.gSk * (f.a.wrestle - fo.a.wrestle), 10, 90), r = roll(G); if (r <= p) { toGround(G, who, 0); score(G, who, TUNE.tdPt); stat(G, 'td'); stat(G, 'caughtTd'); say(G, f.n + ' dumps him off the caught kick', { note: 1 }); } else say(G, fo.n + ' hops free', { note: 1 }); }
    else if (c.t === 'hit') { const id = payable(G, who).filter((x) => ['straight', 'hook', 'up'].includes(CARDS[x].line))[0]; if (id) punch(G, who, id, { caught: 1 }); }
    else if (c.t === 'push') { fo.st = Math.max(0, fo.st - 1); setRange(G, 3); stat(G, 'caughtPush'); say(G, f.n + ' shoves him off balance to Long', { note: 1 }); } }
  else if (w.kind === 'stuffed') { cur.ended = 'stuffed'; cur.gwin = who;
    if (c.t === 'knee') { if (TUNE.freeStuffKnee || f.st >= 2) punch(G, who, 'knee', { counter: 1, paid: !!TUNE.freeStuffKnee }); }
    else if (c.t === 'choke') { f.st -= 2; const p = clamp(TUNE.guilt + 6 * (f.a.bjj - fo.a.bjj), 5, 85), r = roll(G); toGround(G, o, 0); stat(G, 'guillTry');
      if (r <= p) { G.hold = { k: who, lock: TUNE.lock0, from: 'bot' }; score(G, who, TUNE.holdPt); stat(G, 'holdOn'); stat(G, 'holdBy' + who); stat(G, 'guillotine'); say(G, f.n + ' snaps on a guillotine', { hold: 1, k: who }); } else { cur.gwin = o; say(G, f.n + ' loses the choke: ' + fo.n + ' on top', { note: 1 }); } }
    else if (c.t === 'spin') { f.st -= 2; const p = clamp(35 + TUNE.gSk * (f.a.wrestle - fo.a.wrestle), 5, 85), r = roll(G); if (r <= p) { toGround(G, who, 1); if (TUNE.map && TUNE.mapTurtleSpin) { G.visit = ''; enter(G, 'turtle', who); stat(G, 'spinTurtle'); } score(G, who, TUNE.tdPt); stat(G, 'td'); stat(G, 'spinTd'); } else setRange(G, 2); }
    else setRange(G, 2); }
  else if (w.kind === 'kneeshot') { if (c.t === 'knee') { f.st -= CARDS.kneeshot.cost; if (!kneeTheShot(G, o)) shootUnder(G, cur.shootId); } else shootUnder(G, cur.shootId); }
  else if (w.kind === 'scramble') { if (c.t === 'sub') { f.st = Math.max(0, f.st - 2); const top = G.top === who, base = (top ? CARDS.tsub : CARDS.gsub).base, gap = f.a.bjj - fo.a.bjj, p = clamp(base + TUNE.gSk * gap + (f.a.bjj < 5 ? 6 * (f.a.bjj - 5) : 0) + TUNE.scrBonus, 5, 95), r = roll(G); stat(G, 'scrTry');
      if (r <= p) { G.hold = { k: who, lock: TUNE.scrLock0, from: top ? 'top' : 'bot' }; G.framed = 0; score(G, who, TUNE.holdPt); stat(G, 'holdOn'); stat(G, 'scrHold'); if (!G.sim) G.stats['holdBy' + who] = (G.stats['holdBy' + who] || 0) + 1; say(G, f.n + ' catches a hold in the scramble', { hold: 1, k: who }); }
      else say(G, f.n + ' grabs for a hold and misses', { note: 1 }); } }
  else if (w.kind === 'follow') { if (c.t === 'follow') { toGround(G, who, 1); stat(G, 'followDown'); } else setRange(G, 2); }
  if (cur.slipEnded && !cur.ended) cur.ended = 'slip';
  return advance(G); }
function finish(G) { const cur = G.cur, k = cur.k, o = 1 - k, F = G.f, was = G.lead, P0 = cur.pos0; let nl = k, why = 'he keeps it';
  if (cur.holdAt && !G.sim) { G.hRun = (G.hRun || 0) + 1; G.stats.holdRunMax = Math.max(G.stats.holdRunMax || 0, G.hRun); } else G.hRun = 0;
  if (TUNE.holdSlip && cur.holdAt && G.hold && G.hold.k === k && !G.over && !cur.combo.includes('squeeze') && !cur.combo.includes('swap')) { G.hold.lock--; stat(G, 'holdSlip');
    if (G.hold.lock <= 0) { const h0 = G.hold, from = h0.from; G.hold = null; cur.gwin = o; if (mapLand()) holdGone(G, h0); else G.rung = from === 'top' ? 0 : 1; stat(G, 'slipFree'); stat(G, 'escaped'); say(G, 'The hold slips: ' + F[o].n + ' is free', { note: 1 }); } else say(G, 'The hold slips to lock ' + G.hold.lock, { note: 1 }); }
  if (cur.kd >= 0) { nl = cur.kd; why = 'the knockdown'; } else if (G.hold) { nl = G.hold.k; why = 'he has the hold'; }
  else if (cur.gwin >= 0) { nl = cur.gwin; why = 'he won the grapple'; } else if (cur.gfail >= 0) { nl = 1 - cur.gfail; why = 'the grapple failed'; }
  else if (cur.lastCrit >= 0) { nl = cur.lastCrit; why = 'the critical hit'; }
  else if (cur.countered) { nl = o; why = 'made him miss and countered'; } else if (cur.slipEnded) { nl = o; why = 'he made him miss'; }
  else if (cur.ended === 'clinch') { const s = (i) => F[i].a.speed; nl = TUNE.grapple && TUNE.clinchWinnerLeads ? o : s(0) === s(1) ? k : s(0) > s(1) ? 0 : 1; why = TUNE.grapple && TUNE.clinchWinnerLeads ? 'he tied him up' : 'the faster man'; }
  else if (cur.heavyMiss && TUNE.heavyMiss) { nl = o; why = 'a missed heavy shot'; }
  else if (cur.landed[k] > 0) { nl = k; why = 'a clean shot landed'; } else if (cur.teepLanded) { nl = o; why = 'a teep does not keep the lead'; } else if (!cur.combo.length) { nl = G.hold ? k : o; why = 'he threw nothing'; }
  else if (cur.stopped > 0 || cur.landed[o] > 0) { nl = o; why = 'every shot was stopped'; }
  if (!G.sim && cur.combo.length) { const h = G.hab[k], th = cur.thrown.filter((t) => t.k === k).map((t) => t.id); th.forEach((id, i) => { const p = i ? th[i - 1] : '^'; h.follow[p] ||= {}; h.follow[p][id] = (h.follow[p][id] || 0) + 1; }); }
  if (cur.combo.length && cur.i >= cur.combo.length && cur.mvDone <= cur.combo.length && !G.over && G.pos === 'stand' && P0 === 'stand' && (!cur.ended || cur.ended === 'press' || cur.ended === 'bank')) { for (const st of cur.mv[cur.combo.length]) midMove(G, k, st); cur.mvDone = cur.combo.length + 1; }
  if (G.over) { G.phase = 'over'; G.cur = null; return G; }
  // the place: where this exchange was fought, the referee, the price of holding the ties or the top
  stat(G, 'px_' + P0); for (const kk of [0, 1]) if (ownPlace(F[kk].style, P0, cur.d0, cur.top0 === kk)) stat(G, 'own' + kk);
  if (G.pos === 'clinch' && P0 === 'clinch') { G.clEx++; G.clRun++; if (!G.sim) G.stats.clRunMax = Math.max(G.stats.clRunMax || 0, G.clRun);
    if (TUNE.clinchTies && G.ties !== 0 && TUNE.tieHoldCost) { const tk = G.ties > 0 ? 0 : 1; F[tk].st = Math.max(0, F[tk].st - TUNE.tieHoldCost); if (F[tk].st === 0) shiftTies(G, 1 - tk, 1); }
    if (G.clEx >= TUNE.clinchMax) { endClinchRun(G); G.pos = 'stand'; G.ties = 0; setRange(G, 2); stat(G, 'refBreak'); say(G, 'The referee breaks the clinch', { note: 1 }); } }
  if (G.pos === 'ground' && P0 === 'ground') { G.gRun++; if (!G.sim) G.stats.gRunMax = Math.max(G.stats.gRunMax || 0, G.gRun);
    if (G.framed > 0) G.framed--;
    if (!G.hold) { F[G.top].st = Math.max(0, F[G.top].st - TUNE.topCost); const cp = TUNE.ctrlByRung ? TUNE.ctrlRung[G.rung] : TUNE.ctrlPt; stat(G, 'gx_r' + G.rung); const work = !TUNE.ctrlWork || cur.landed[G.top] > 0 || cur.gwin === G.top || cur.gfail === 1 - G.top; if (cp && work) { score(G, G.top, cp); stat(G, 'ctrlPt_r' + G.rung, cp); } else if (cp) stat(G, 'ctrlIdle');
      const busy = cur.big || (cur.gwin >= 0 && (!cur.framedOnly || TUNE.frameBusy)) || (TUNE.mountBusy && G.rung === 2) || (TUNE.botBusy && cur.top0 !== k && cur.combo.some((id) => CARDS[id].g === 'sub' || CARDS[id].g === 'sweep')); G.quiet = busy ? 0 : G.quiet + 1;
      if (TUNE.map && TUNE.mapGuardQ && nodeOf(G) === 'guard' && cur.top0 === G.top) { const bot = 1 - G.top; G.gq = cur.k === bot && (cur.combo.some(isG) || (TUNE.mapGuardQWork && cur.combo.length)) ? 0 : TUNE.mapGuardQWork && !(cur.landed[G.top] > 0 || (cur.k === G.top && cur.combo.some(isG))) ? G.gq || 0 : (G.gq || 0) + 1; if (G.gq >= TUNE.mapGuardQ) { score(G, G.top, 1); stat(G, 'guardQPt'); G.gq = 0; } } // GRAPPLEMAP5: a quiet guard pays the top man
      if (G.quiet >= TUNE.standQ) { G.pos = 'stand'; G.framed = 0; setRange(G, 2); stat(G, 'refStand'); say(G, 'The referee stands them up', { note: 1 }); } } }
  if (P0 === 'ground' && G.pos !== 'ground') endRun(G);
  if (P0 === 'clinch' && G.pos !== 'clinch') endClinchRun(G);
  if (G.pos === 'ground' && TUNE.map) { stat(G, 'node_' + nodeOf(G) + (G.hold ? '_hold' : '')); G.visit = (G.visit || '') + '|' + nodeOf(G) + ':' + G.top; }
  if (G.pos !== 'ground') { G.gRun = 0; G.quiet = 0; G.top = -1; G.rung = 0; G.hold = null; G.framed = 0; G.node = ''; }
  if (G.pos !== 'clinch') { G.clEx = 0; G.clRun = 0; G.ties = 0; }
  for (const f of F) { f.st = Math.max(0, Math.min(f.stMax, f.st + TUNE.stBack - (hurtBody(f) ? 1 : 0))); if (f.broken) { f.broken--; if (!f.broken) f.gm = TUNE.breakBack; } else f.gm = Math.min(TUNE.gmax, f.gm + TUNE.regen); }
  G.lead = nl; if (nl !== was) stat(G, 'leadChange'); stat(G, 'exch'); say(G, F[nl].n + ' has the lead (' + why + ')', { lead: nl, why }); G.ex++; G.cur = null; G.phase = 'lead'; G.newEx = 1;
  if (G.ex >= TUNE.exch) { const r = G.roundDealt, q = G.kdR, w = q[0] !== q[1] ? (q[0] > q[1] ? 0 : 1) : r[0] === r[1] ? -1 : r[0] > r[1] ? 0 : 1, gap = w >= 0 ? Math.abs(q[0] - q[1]) : 0;
    if (w < 0) { G.score[0] += 10; G.score[1] += 10; } else { G.score[w] += 10; G.score[1 - w] += 9 - Math.min(2, gap); }
    say(G, 'END OF ROUND ' + G.round + ': points ' + r[0] + ' v ' + r[1] + ' - cards ' + G.score[0] + '-' + G.score[1], { round: 1 });
    if (G.round >= TUNE.rounds) { G.over = true; G.phase = 'over'; if (G.pos === 'ground') endRun(G); if (G.pos === 'clinch') endClinchRun(G); G.winner = G.score[0] === G.score[1] ? -1 : G.score[0] > G.score[1] ? 0 : 1; G.how = 'the judges';
      if (G.winner < 0 && TUNE.tie && G.pts[0] !== G.pts[1]) { G.winner = G.pts[0] > G.pts[1] ? 0 : 1; G.how = 'the judges (level on rounds)'; }
      say(G, G.winner < 0 ? 'A draw' : F[G.winner].n + ' wins by ' + G.how, { end: 1 }); return G; }
    if (G.pos === 'ground') endRun(G); if (G.pos === 'clinch') endClinchRun(G);
    G.round++; G.ex = 0; G.roundDealt = [0, 0]; G.kdR = [0, 0]; G.x = [...START_X]; G.pos = 'stand'; G.top = -1; G.rung = 0; G.hold = null; G.ties = 0; G.framed = 0; G.clEx = 0; G.clRun = 0; G.quiet = 0; G.gRun = 0;
    for (const f of F) { f.gm = TUNE.gmax; f.broken = 0; f.covered = 0; f.st = Math.min(f.stMax, f.st + TUNE.stRoundC * f.a.cardio); if (TUNE.corner) doCorner(G, f); } }
  return G; }
const ownPlace = (st, P0, d0, top) => (st === 'box' ? P0 === 'stand' : st === 'kick' ? P0 === 'stand' && d0 >= 2 : st === 'wrest' ? P0 === 'clinch' || (P0 === 'ground' && top) : P0 === 'ground');
function endRun(G) { if (G.sim || !G.gRun) return; G.stats.gRuns = (G.stats.gRuns || 0) + 1; G.stats.gRunSum = (G.stats.gRunSum || 0) + G.gRun; if (TUNE.map) { G.stats.chainN = (G.stats.chainN || 0) + 1; G.stats.chainSum = (G.stats.chainSum || 0) + (G.gChain || 0); G.stats['chain_' + Math.min(6, G.gChain || 0)] = (G.stats['chain_' + Math.min(6, G.gChain || 0)] || 0) + 1; G.stats.chainFull = (G.stats.chainFull || 0) + 1 + (G.gChain || 0) + (G.gHolds || 0); } G.gChain = 0; G.gHolds = 0; }
function endClinchRun(G) { if (G.sim || !G.clRun) return; G.stats.clRuns = (G.stats.clRuns || 0) + 1; G.stats.clRunSum = (G.stats.clRunSum || 0) + G.clRun; }
function doCorner(G, f) { const lack = [['cut', (f.headMax - f.head) / f.headMax, TUNE.cornerHead, 'head'], ['body', (f.bodyMax - f.body) / f.bodyMax, TUNE.cornerBody, 'body'], ['leg', (f.legsMax - f.legs) / f.legsMax, TUNE.cornerBody, 'legs']].sort((a, b) => b[1] - a[1])[0];
  if (f.st <= 0.6 * f.stMax && lack[1] < 0.3) { f.st = Math.min(f.stMax, f.st + TUNE.cornerSt); stat(G, 'corner_st'); return; }
  const key = lack[3]; f[key] = Math.min(f[key + 'Max'], f[key] + lack[2]); if (key === 'legs' && f.lowN) f.lowN--; stat(G, 'corner_' + lack[0]); }
