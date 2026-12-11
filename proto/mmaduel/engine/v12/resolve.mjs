// v1.2 slot resolution (MMACORE3): v11's (3.6, 3.10-3.12, 4.3, 4.4, 6) with exact destinations, family-matched contested
// reactions, basic actions, CAGE_PRESSURE, LIMPING, momentum spenders and the scored-edge record (patch 2, 4, 5, 6, 7, 8).
import { opp, pmod, zkey, logEv, here, posOf, drawOne, goTo, addCage, limping, RANK } from './state.mjs';
import * as CG from '../cage1/bite.mjs'; // CAGE1 (off unless rules.cageBite)
import { randInt } from '../rng.mjs';
import * as NW from '../nwgrey1/thr.mjs'; // NWGREY1 thresholds (off unless rules.nwThr)
import * as G15 from '../v15g/guard.mjs'; // GUARDPOOL1 hooks (off unless a v15g key is set)
import * as A2 from '../answer2/a2.mjs'; // ANSWER2 hooks (off unless rules.answersPerTurn > 1)
import * as CB from '../comeback1/cb.mjs'; // COMEBACK1 hooks (off unless rules.comeback)
import * as KD2 from '../comeback2/kd2.mjs'; // COMEBACK2 hooks (off unless a kd2 key is set)
import * as CL from '../clinch1/cl.mjs'; // CLINCH1 hooks (off unless rules.clinch1)
import { tieUp } from '../answerrow1/ar1.mjs'; // ANSWERROW1 BA (content only in its arms)
import * as RI from '../ruleideas1/ri.mjs'; // RULEIDEAS1 (off unless a ruleideas1 key is set)
import { sigDmg, sigStrike, sigOpts, sigReacted, sigPaid, sigControl, sigSubGain, sigSubSpent } from '../v15s/sig.mjs'; // SIGNATURE1 hooks (off unless rules.sigStyle)
import * as WR from '../wrestle0/wr.mjs'; // WRESTLE0 (off unless a wr_ key is set)
import * as TR from '../artdecks1/traits.mjs'; // ARTDECKS1 traits (off unless rules.artTraits)
import { cardOf, placeOK, staCost, attackScore, defenseScore, hitChance, critChance, ctrlAtt, ctrlDef, ctrlChance,
  reactionLegal, reactionFits, reactionScore, contestOdds, destOf, blockFull, isBlock, familyOf, legalNow, rxOdds, misfitPunished } from './odds.mjs';

export function roll(st, chance, kind) {
  if (st.force) return st.force === 'success' && kind !== 'crit';
  return randInt(st, 100) + 1 <= chance;
}
export function rollContest(st, margin, rc = null) {
  if (st.force) return 'FAIL';
  const o = rc ? rxOdds(st, rc, margin) : contestOdds(margin), r = randInt(st, 100) + 1;
  return r <= o.full ? 'FULL' : r <= o.full + o.partial ? 'PARTIAL' : 'FAIL';
}
export function stop(st, winner, method) {
  if (st.over) return;
  st.over = { winner, method, round: st.round, act: st.act, actNo: st.actNo };
  logEv(st, 'OVER', st.over);
}
const combo = (f) => { f.combo = Math.min(3, f.combo + 1); };

export function applyDamage(st, src, dst, zone, d) {
  const t = st.f[dst];
  t[zkey(zone)] = Math.max(0, t[zkey(zone)] - d);
  st.score[st.round - 1][src].dmg[zone] += d;
  logEv(st, 'DMG', { p: src, z: zone, d });
  if (zone === 'LEGS' && !t.limp && limping(t)) { t.limp = true; logEv(st, 'LIMPING', { p: dst }); }
  if (zone === 'HEAD' && d >= st.rules.kdDamage && !st.ground && !st.kd) {
    st.kd = { down: dst, by: src }; st.clinch = false; st.score[st.round - 1][src].kd++; st.cage = { on: -1, n: 0 };
    logEv(st, 'KNOCKDOWN', { p: src });
    if (KD2.on(st) && KD2.knockdown(st, src, dst)) stop(st, src, 'TKO_KD'); // COMEBACK2: what the knockdown costs; KD3's count
  }
  if (t.head <= 0) stop(st, src, 'KO');
  else if (t.body <= 0) stop(st, src, 'TKO_BODY');
  else if (t.legs <= 0) stop(st, src, 'TKO_LEGS');
}

function changeRange(st, dir) {
  if (st.ground || st.kd) return;
  if (st.clinch) { if (dir === 'AWAY') { st.clinch = false; st.range = 'CLOSE'; } return; }
  const order = ['LONG', 'MID', 'CLOSE'];
  st.range = order[Math.max(0, Math.min(2, order.indexOf(st.range) + (dir === 'AWAY' ? -1 : 1)))];
}

// READCARD1 (v14): Reads earned by play. earnRead gives fighter p one Read from source src, at most one per source per
// activation, never above readsMax (a Read earned at the cap is logged with got: false). Every source is a rule key that is
// off (undefined / 0) in v12 and v13, so their logs do not move.
export function earnRead(st, p, src, n = 1) {
  const f = st.f[p], tag = st.actNo + ':' + src, mine = (f.earned || '').split('|');
  if (mine.includes(tag)) return false;
  f.earned = (mine[0] && mine[0].startsWith(st.actNo + ':') ? f.earned + '|' : '') + tag;
  const got = Math.max(0, Math.min(n, st.rules.readsMax - f.reads));
  f.reads += got;
  logEv(st, 'READ_EARN', { p, src, got });
  return got > 0;
}
// The reaction contest (5): FULL / PARTIAL / FAIL from the published odds; a reaction that does not answer the family FAILS.
function contestRx(st, d, rc, c, zone, att, sure) {
  const fit = reactionFits(st, rc, c, zone);
  const res = fit == null ? 'FAIL' : sure ? 'FULL' : rollContest(st, reactionScore(st, d, rc, c, zone) - att, st.rules.coverCap ? rc : null);
  logEv(st, 'CONTEST', { p: d, card: rc.id, vs: c.id, res, fit: fit != null, fam: familyOf(c, zone) });
  if (st.rules.nwThr) NW.answered(st, d, rc, res); // NWGREY1 SPD7 / IQ4
  // READCARD1 readEarnStop: 1 = a FULL by a specialist card earns the defender a Read, 2 = any FULL (Basic Cover too);
  // a FULL that a Read already made sure never earns (the Read paid readStakes); 3 = a specialist FULL, sure or not.
  const E = st.rules.readEarnStop;
  if (E && res === 'FULL' && (E === 2 || !rc.basic) && (!sure || E === 3)) earnRead(st, d, 'stop');
  return res;
}

// MMACORE4 lever SPECCOUNTER (rule specCounter, default 0): a FULL by a fitting specialist card hits back N to the head,
// Read or not (a Read still makes it sure and pays readStakes instead).
const specCounters = (st, rc, c, zone, res) => !!st.rules.specCounter && res === 'FULL' && !rc.basic && reactionFits(st, rc, c, zone) != null;
// Arm stakesSpecOnly: the Read payoff (a sure FULL + the counter) only for a specialist card, never Basic Cover.
const staked = (st, rc, sure) => !!sure && !!rc && !(st.rules.stakesSpecOnly && rc.basic);
function strike(st, a, c, zone, rc, sure0) {
  const d = opp(a), f = st.f[a], o = st.f[d], sure = staked(st, rc, sure0);
  const A = attackScore(st, a, c, true), D = defenseScore(st, d);
  let mit = 0, res = null;
  if (rc) {
    res = contestRx(st, d, rc, c, zone, A, sure);
    if (st.rules.clinch1 && res === 'FULL') { CL.answered(st, a, rc, c); CL.missed(st, a, c); } // CLINCH1: a right answer breaks his grip; a stopped Spinning Elbow gives his back
    if (st.rules.clinch1 && rc.tieUp && res !== 'FAIL' && CL.canTie(st)) { goTo(st, d, 'CLINCH'); CL.tiedCost(st, d); } // CLINCH1: Smother - the punch is smothered, he is tied up
    if (sure && res === 'FULL') applyDamage(st, d, a, 'HEAD', st.rules.readStakes);
    else if (specCounters(st, rc, c, zone, res)) applyDamage(st, d, a, 'HEAD', st.rules.specCounter);
    if (st.over) return { res };
    if (st.rules.artTraits && res === 'FULL') { const t = TR.stopped(st, a, d, rc, c); if (t.legs) applyDamage(st, d, a, 'LEGS', t.legs); if (t.sta) o.sta = Math.min(st.rules.maxSta, o.sta + t.sta); if (st.over) return { res }; } // ARTDECKS1: iron shins, zanshin, kime
    if (isBlock(rc)) mit = res === 'FULL' ? blockFull(st, d, rc) : res === 'PARTIAL' ? rc.reaction.partial : 0;
    else if (res === 'FULL') { if (rc.reaction.kind === 'PARRY') f.offBal = true; f.lastFamily = c.family; if (st.rules.sigStyle && !A2.keeps(st, opp(a), rc)) sigStrike(st, a, c, zone, 0, res, false); return { res }; } // ANSWER3 BX5: keeps
    else if (res === 'PARTIAL') mit = rc.reaction.partial || 0;
  }
  const hit = hitChance(A, D);
  if (st.log) logEv(st, 'ODDS', { p: a, card: c.id, hit, crit: f.sureCrit ? 100 : critChance(st, a, c) });
  if (!roll(st, hit, 'hit')) { logEv(st, 'MISS', { p: a, card: c.id, hit }); if (st.rules.clinch1) CL.missed(st, a, c); f.lastFamily = c.family; if (st.rules.sigStyle) sigStrike(st, a, c, zone, 0, res, true); return { res, miss: true }; }
  let crit;
  if (f.sureCrit) { crit = true; f.sureCrit = 0; } else crit = roll(st, critChance(st, a, c), 'crit');
  let dmg = c.dmg + pmod(f.s.power) + (crit ? 2 : 0) + (c.combo_bonus && f.combo >= 1 ? c.combo_bonus : 0);
  if (misfitPunished(st, rc, c, zone)) { dmg += st.rules.misfitPunish; logEv(st, 'MISFIT_PUNISH', { p: a, card: c.id, by: rc.id }); }
  if (st.rules.sigStyle) dmg += sigDmg(st, a, c); // SIGNATURE1 COMBO: +comboDmg a chain step
  if (f.arm.pwDmg && c.family === 'PUNCH') { dmg += 1; f.arm.pwDmg = false; }
  if (st.rules.nwThr) dmg += NW.dmgPlus(st, a, c, zone); // NWGREY1 POW4 / POW10
  if (st.rules.artTraits) dmg += TR.dmgPlus(st, a, c); // ARTDECKS1: kime at 3
  dmg = Math.max(0, dmg - mit);
  if (G15.on(st)) dmg = G15.soak(st, d, zone, dmg); // GUARDPOOL1: the Guard / passive pool soaks
  if (KD2.on(st)) dmg = KD2.headDmg(st, d, zone, dmg); // COMEBACK2 KDR: a rattled head takes more
  if (crit) logEv(st, 'CRIT', { p: a, card: c.id });
  applyDamage(st, a, d, zone, dmg);
  if (st.rules.clinch1 && !st.over && dmg > 0 && res !== 'FULL') CL.landed(st, a, c, zone, dmg, crit); // CLINCH1: knee breath, cuts, posture, space
  if (st.rules.nwThr && !st.over) NW.landed(st, a, zone, dmg); // NWGREY1 POW7
  if (st.rules.artTraits && !st.over) { const t = TR.landed(st, a, c, zone, dmg, res); if (t.sta) o.sta = Math.max(0, o.sta - t.sta); } // ARTDECKS1: plum, rib wear, kime, maai, casting entry
  if (c.cb && CB.on(st)) { const kd0 = st.kd; CB.landed(st, a, c, res); if (!kd0 && st.kd && KD2.on(st) && KD2.knockdown(st, a, d)) stop(st, a, 'TKO_KD'); } // COMEBACK1: the chance landed on an opening = a knockdown (COMEBACK2: its cost)
  // READCARD1 readEarnLand: 1 = a landed FAST strike (jab, body jab, teep: finding the range) earns a Read, 2 = any landed strike
  if (st.rules.readEarnLand && !st.over && dmg > 0 && (st.rules.readEarnLand === 2 || c.timing === 'FAST')) earnRead(st, a, 'land');
  if (st.rules.sigStyle && !st.over && !(res === 'FULL' && A2.keeps(st, opp(a), rc))) sigStrike(st, a, c, zone, dmg, res, false); // SIGNATURE1: chain / Chop (ANSWER3 BX5: a second answer's FULL block keeps the chain)
  if (st.rules.riTally) RI.todayStrike(st, a, c, zone, dmg); // RULEIDEAS1: today's fires, counted only (no play change)
  combo(f); f.landed++; f.lastFamily = c.family;
  if (c.family === 'PUNCH') { f.punches++; if (f.arm.pw && f.punches === 2) { f.arm.pwReady = true; f.arm.pwDmg = true; } }
  if (zone === 'LEGS') { f.legHits++; if (f.arm.chop && f.legHits === 2) o.chop = 2; }
  if (zone === 'BODY' && dmg > 0) { f.bodyRound += dmg; if (f.roundArm.rib && f.bodyRound >= 3) { o.ribPen = 1; f.roundArm.rib = false; } }
  if (f.arm.longline && c.id === 'teep') f.arm.longReady = true;
  if (c.family === 'GROUND_STRIKE' && dmg >= 1 && st.ground && st.ground.top === a) { f.meaningful = true; logEv(st, 'PROGRESS', { p: a, why: 'gnp' }); }
  if (rc && res === 'FULL' && rc.reaction.counter && dmg === 0 && !st.over) applyDamage(st, d, a, 'LEGS', rc.reaction.counter);
  // a push builds CAGE_PRESSURE only when it lands unblocked (7: never from a blocked or failed push)
  if (c.cage_push && !st.over && dmg > 0 && (!rc || res === 'FAIL')) addCage(st, d, c.cage_push);
  else if (st.rules.cageBite && CG.landPush(st, a, d, rc, res, dmg)) addCage(st, d, CG.landPts(st)); // CAGE1 land: a clean shot up close walks him back
  if (c.push && !st.over) changeRange(st, c.push);
  tape(st, f);
  if (f.ri) RI.landed(st, a, c, zone, dmg); // RULEIDEAS1 A: the kept counters fill
  return { res, dmg, crit };
}

function tape(st, f) {
  if (!f.arm.tape || f.landed < 2) return;
  f.arm.tape = false;
  if (st.rules.riTally) RI.tally(st, f.idx, 'fire_tape'); // RULEIDEAS1: today's fire, counted only
  while (f.bonusDrawn < 2) { if (!drawOne(st, f)) break; f.bonusDrawn++; }
}

// A ground edge (patch 8): scored for the judges only the first time in the current ground sequence; meaningful for the
// stall count only if the top man reaches a more dominant node by it.
function edge(st, a, from, to) {
  const key = (st.ground.top === a ? 'T' : 'B') + a + ':' + from + '>' + to;
  const fresh = !st.rules.edgeFarm || !st.gseq.includes(key);
  if (fresh) { st.gseq.push(key); st.score[st.round - 1][a].adv++; } else logEv(st, 'EDGE_REPEAT', { p: a, key });
  return fresh;
}

function control(st, a, c, rc, sure0) {
  const d = opp(a), f = st.f[a], sure = staked(st, rc, sure0);
  let att = ctrlAtt(st, a, c, true);
  if (G15.on(st)) att = G15.ctrlSoak(st, d, c, att); // GUARDPOOL1 guardCtrl: a control attack into a Guard
  const def = ctrlDef(st, d, c);
  let res = null;
  if (rc) {
    res = contestRx(st, d, rc, c, null, att, sure);
    if (sure && res === 'FULL') applyDamage(st, d, a, 'HEAD', st.rules.readStakes);
    else if (specCounters(st, rc, c, null, res)) applyDamage(st, d, a, 'HEAD', st.rules.specCounter);
    if (st.over) return { res };
    if (res === 'FULL') {
      if (st.rules.clinch1) CL.answered(st, a, rc, c); // CLINCH1: Pummel takes the underhook; a right answer breaks his grip
      if (st.rules.sigStyle) { sigSubSpent(st, a, c); sigControl(st, a, c, posOf(st, a), false); } // SIGNATURE1
      if (c.kind === 'SUB' && st.sub && st.sub.att === a) { st.sub.progress -= 1; if (st.sub.progress <= 0) st.sub = null; }
      if (rc.reaction.away && !st.ground && !st.kd) changeRange(st, 'AWAY');
      if (rc.reaction.counter_body) applyDamage(st, d, a, 'BODY', rc.reaction.counter_body);
      if (c.kind === 'TAKEDOWN') f.defended = true;
      if (st.rules.wr_pullPrice) WR.pullFailed(st, a, c); // WRESTLE0 C: a stopped pull leaves the puller sitting
      if (st.rules.artTraits) TR.ctlStopped(st, a, d, c); // ARTDECKS1: kuzushi on a stuffed takedown
      f.lastFamily = 'GRAPPLE';
      return { res };
    }
    if (res === 'PARTIAL') { att -= 2; if (rc.reaction.fatigue) f.fat = Math.min(st.rules.fatMax, f.fat + rc.reaction.fatigue); }
    if (misfitPunished(st, rc, c, null)) { att += st.rules.misfitPunish; logEv(st, 'MISFIT_PUNISH', { p: a, card: c.id, by: rc.id }); }
  }
  const ch = ctrlChance(st, a, c, att, def);
  if (st.log) logEv(st, 'ODDS', { p: a, card: c.id, chance: ch });
  f.lastFamily = 'GRAPPLE';
  if (!roll(st, ch, 'ctrl')) { logEv(st, 'FAILED', { p: a, card: c.id, ch }); if (st.rules.sigStyle) { sigSubSpent(st, a, c); sigControl(st, a, c, posOf(st, a), false); } if (c.kind === 'TAKEDOWN') f.defended = true; if (st.rules.wr_pullPrice) WR.pullFailed(st, a, c); if (st.rules.artTraits) TR.ctlStopped(st, a, d, c); return { res, failed: true }; }
  const sc = st.score[st.round - 1][a], from = posOf(st, a), dest = destOf(st, a, c);
  switch (c.kind) {
    case 'TAKEDOWN':
      st.sub = null; goTo(st, a, dest); st.gseq = []; sc.td++; f.meaningful = true; combo(f);
      if (f.arm.ride) { f.arm.ride = false; rideAdvance(st, a); }
      break;
    case 'CLINCH': goTo(st, a, dest); combo(f); break;
    case 'PULL_GUARD': st.sub = null; goTo(st, a, dest); st.gseq = []; combo(f); break;
    case 'FOLLOW': goTo(st, a, dest); st.gseq = []; sc.adv++; f.meaningful = true; combo(f); break;
    case 'GROUND': case 'ESCAPE': {
      const g0 = st.ground.pos, top0 = st.ground.top;
      goTo(st, a, dest); st.sub = null; combo(f);
      const fresh = edge(st, a, from, dest);
      const better = st.ground.top === a && (top0 !== a || RANK[st.ground.pos] > RANK[g0]);
      if (fresh && better && top0 === a) { f.meaningful = true; logEv(st, 'PROGRESS', { p: a, why: 'advance', to: dest }); }
      if (fresh && st.ground.top === a && top0 !== a) logEv(st, 'PROGRESS', { p: a, why: 'sweep', to: dest });
      if (top0 !== a) st.bottomProg = true;
      break;
    }
    case 'SUB': {
      let gain = c.progress;
      if (f.roundArm.chainLock) { gain += 1; f.roundArm.chainLock = false; }
      if (st.rules.sigStyle) gain = sigSubGain(st, a, gain); // SIGNATURE1 THREAT payoff
      if (st.rules.artTraits) gain = TR.subGain(st, a, c, gain); // ARTDECKS1: throw-to-lock at 3
      if (st.sub && st.sub.att === a) st.sub.progress += gain; else st.sub = { att: a, progress: gain, type: c.sub };
      sc.sub += gain; combo(f);
      if (st.ground && st.ground.top === a) { f.meaningful = true; logEv(st, 'PROGRESS', { p: a, why: 'sub' }); } else st.bottomProg = true;
      if (st.sub.progress >= st.rules.subMax) stop(st, a, 'SUBMISSION');
      break;
    }
    case 'STANDUP': goTo(st, a, 'STANDING', 'CLOSE'); st.stall = [0, 0]; break;
    case 'CAGE': if (st.range === 'MID') st.range = 'CLOSE'; addCage(st, d, st.rules.cageBite ? CG.cutPts(st) : 1); combo(f); break; // CAGE1 cut: a harder push
  }
  if (st.rules.clinch1) CL.ctlOK(st, a, c); // CLINCH1: a grip card sets its grip; the judges count it once
  if (st.rules.sigStyle) sigControl(st, a, c, from, true); // SIGNATURE1: THREAT / CONTROL
  if (st.rules.artTraits && !st.over) { const t = TR.ctlOK(st, a, c, from, dest); if (t.sta) st.f[d].sta = Math.max(0, st.f[d].sta - t.sta); } // ARTDECKS1: kuzushi, ippon, pin, throw-to-lock
  logEv(st, 'CONTROL_OK', { p: a, card: c.id, pos: here(st), sub: st.sub ? st.sub.progress : 0, ch });
  return { res, ok: true };
}

function rideAdvance(st, a) {
  const next = { OPEN_GUARD: 'HALF_GUARD', CLOSED_GUARD: 'HALF_GUARD', HALF_GUARD: 'SIDE_CONTROL', SIDE_CONTROL: 'MOUNT' }[st.ground.pos];
  if (!next) return;
  const c = { kind: 'GROUND', control: 2 };
  if (roll(st, ctrlChance(st, a, c, ctrlAtt(st, a, c), ctrlDef(st, opp(a), c)), 'ctrl')) {
    const from = posOf(st, a);
    st.ground.pos = next; if (edge(st, a, from, next + '_TOP')) st.f[a].meaningful = true; logEv(st, 'RIDE_ADVANCE', { p: a, pos: next });
  }
}

function special(st, a, c) {
  const f = st.f[a];
  if (RI.kept(st, c)) { RI.armKept(st, a, c); return; } // RULEIDEAS1 A: the card starts a counter kept across his turns
  if (st.rules.riTally) RI.todaySpecial(st, a, c); // RULEIDEAS1: today's fires, counted only
  switch (c.effect_id) {
    case 'FOCUS': f.focus += c.amount; break;
    case 'RECYCLE': {
      let best = -1, bv = -1;
      f.discard.forEach((iid, i) => {
        const x = cardOf(st, iid);
        if (x.kind === 'REACTION' || f.recycled.includes(iid)) return;
        const v = x.dmg * 2 + (x.control || 0) * 2 + x.ap;
        if (v > bv) { bv = v; best = i; }
      });
      if (best >= 0) { const iid = f.discard.splice(best, 1)[0]; f.hand.push(iid); f.recycled.push(iid); }
      break;
    }
    case 'TAPE': f.arm.tape = true; tape(st, f); break;
    case 'SURE_CRIT': f.sureCrit = 2; break;
    case 'PRESSURE_WAVE': f.arm.pw = true; if (f.punches >= 2) { f.arm.pwReady = true; f.arm.pwDmg = true; } break;
    case 'PERFECT_READ': f.roundArm.perfectRead = true; break;
    case 'LONGLINE': f.arm.longline = true; break;
    case 'RIB_TAX': f.roundArm.rib = true; if (f.bodyRound >= 3) { st.f[opp(a)].ribPen = 1; f.roundArm.rib = false; } break;
    case 'RIDE_CLOCK': f.arm.ride = true; break;
    case 'CHAIN_LOCK': f.roundArm.chainLock = true; break;
    case 'CHOP_DOWN': f.arm.chop = true; if (f.legHits >= 2) st.f[opp(a)].chop = 2; break;
    case 'SWITCH_STANCE': f.arm.switch = true; break;
    case 'PRESSURE_BURST': f.mom -= c.mom; f.momSpent += c.mom; f.arm.burst = c.amount; logEv(st, 'MOM_SPENT', { p: a, card: c.id }); break;
    case 'CHAIN_DRIVE': f.mom -= c.mom; f.momSpent += c.mom; f.arm.chain = c.amount; logEv(st, 'MOM_SPENT', { p: a, card: c.id }); break;
    case 'PIVOT_OUT': st.cage = { on: -1, n: 0 }; logEv(st, 'PIVOT_OUT', { p: a }); break;
    case 'TIE_UP': tieUp(st, a); break; // ANSWERROW1 BA: Tie Him Up (a basic only in its arms)
    case 'STUDY': earnRead(st, a, 'study', c.amount || 1); break;
    case 'PAIR_RETURN': RI.pairReturn(st, a, c); break; // RULEIDEAS1 B (content_ri.json only)
    case 'BREAK_ELBOW': CL.armTrap(st, a, c); break; // CLINCH1: Elbow on the Break (content_clinch1 only) // READCARD1: the Read card (content_v14 only)
  }
}

function move(st, a, c) {
  if (c.effect_id) { special(st, a, c); return; }
  if (c.clinch_break && st.clinch) { // Step Back from the clinch: a contested break (H5)
    const ch = ctrlChance(st, a, c, ctrlAtt(st, a, c), ctrlDef(st, opp(a), c));
    if (roll(st, ch, 'ctrl')) { st.clinch = false; st.range = 'CLOSE'; logEv(st, 'CLINCH_BREAK', { p: a, ch }); if (st.rules.clinch1) trapShot(st, a, CL.broke(st, a, c, true)); } // CLINCH1: Push Off to MID; the trap
    else { logEv(st, 'FAILED', { p: a, card: c.id, ch }); if (st.rules.clinch1) CL.broke(st, a, c, false); } // CLINCH1: +1 to his next break
    return;
  }
  changeRange(st, c.dir || null);
  if (c.dir === 'AWAY' && st.cage.on === a && st.cage.n > 0) st.cage.n--; // stepping off the cage eases it
}

// CLINCH1: the Elbow on the Break fires on a man leaving by Step Back / Push Off (t from CL.broke; null = no trap)
function trapShot(st, a, t) {
  if (!t) return;
  const d = opp(a);
  logEv(st, 'TRAP_HIT', { p: d, hit: t.hit });
  if (!roll(st, t.hit, 'hit')) { logEv(st, 'MISS', { p: d, card: 'break_elbow', hit: t.hit }); return; }
  applyDamage(st, d, a, 'HEAD', t.dmg);
  if (!st.over && t.dmg > 0) CL.landed(st, d, t.card, 'HEAD', t.dmg, false);
}

// Resolve the k-th committed card (3.6) with the defender's Read / reaction window. Basic actions never leave the
// fighter (no discard); Basic Cover is a reaction option with no card.
export function resolveSlot(st, ctl, k) {
  const P = st.plan, a = P.pi, d = opp(a), f = st.f[a], o = st.f[d], s = P.cards[k];
  const c = cardOf(st, s.iid), basic = !!c.basic;
  s.resolved = true;
  if (k === 0 && st.rules.seenIt) RI.seenReveal(st); // RULEIDEAS1 D: idempotent (the bots' simulations commit without commitPlan)
  const park = () => { if (!basic) { if (c.cd > 0) f.cooldown.push({ iid: s.iid, rem: c.cd }); else f.discard.push(s.iid); } };
  const cost = staCost(st, a, c);
  if (!legalNow(st, a, c)) {
    s.fizzled = true; s.revealed = true; if (!basic) f.discard.push(s.iid);
    logEv(st, 'FIZZLE', { p: a, card: c.id, at: posOf(st, a) });
    st.hist.push({ p: a, card: c.id, zone: s.zone, k, tell: s.tell, timing: s.timing, at: here(st), r: st.round, fizzled: true });
    return;
  }
  s.paid = cost; // RULEFIX1 A: the page shows his breath without this cost until the card is shown (web/rulefix.mjs shownSta)
  f.sta -= cost; if (cost > 0) f.spent = true;
  if (st.rules.sigStyle) sigPaid(st, a, c); // SIGNATURE1: a step / escape taxed by his meter
  if (c.cb && CB.on(st)) CB.fired(st, a, c); // COMEBACK1: one use spent
  if (f.arm.switchDisc) f.arm.switchDisc = false;
  const at = here(st), prevFam = f.lastFamily;
  logEv(st, 'SLOT', { p: a, k, card: c.id, zone: s.zone, sta: f.sta, at, basic });
  let rc = null, readHere = !!s.readBy, wrongPricedAnswer = false;
  if (ctl && !st.force) {
    for (let n = 0; n < 2 && o.reads > 0 && (!st.rules.clinch1 || o.reads >= CL.readCost(st, d)) && ctl[d].read; n++) { // CLINCH1: a bleeding cut makes a Read cost 2
      const sl = ctl[d].read(st, d, k);
      const j = sl == null ? -1 : P.cards.findIndex((x) => sl >= x.start && sl < x.start + x.width);
      if (j < k || P.cards[j].revealed) break;
      o.reads -= st.rules.clinch1 ? CL.readCost(st, d) : 1; if (A2.on(st)) A2.readSpent(st, d); P.cards[j].revealed = true; P.cards[j].readBy = true; if (j === k) readHere = true;
      logEv(st, 'READ', { p: d, k: j, card: st.inst[P.cards[j].iid], zone: P.cards[j].zone });
    }
    if (s.tell === 'ATTACK') {
      let opts = o.token > 0 ? sigOpts(st, d, c, reactOptions(st, d)) : []; // SIGNATURE1: sigOpts returns opts unchanged unless sigStyle
      if (A2.on(st) && opts.length) opts = A2.filter(st, d, opts, c); // ANSWER2: the second answer's limits (ANSWER3: c for the chain rule)
      if (st.rules.clinch1 && opts.length) opts = CL.gripOpts(st, d, opts, c); // CLINCH1: a grip's own threat is met only by the right specialist card
      if (st.rules.clinch1 && opts.length && !CL.answerAllowed(st, d)) opts = []; // CLINCHTOOL1: one priced clinch answer per defender turn
      if (st.log) { const fits = opts.filter((i) => reactionFits(st, cardOf(st, i), c, s.zone) != null); logEv(st, 'RXOPP', { p: d, token: o.token > 0 && (!A2.on(st) || !A2.used(st, d) || opts.length > 0), fit: fits.length > 0, spec: fits.some((i) => !cardOf(st, i).basic) }); }
      if (opts.length) {
        const pick = ctl[d].react(st, d, k, opts);
        if (pick != null && opts.includes(pick)) {
          rc = cardOf(st, pick); o.token--; o.offBal = false;
          if (st.rules.clinch1) { const charge = CL.chargeAnswer(st, d, rc, c, s.zone); wrongPricedAnswer = charge.correct === false; } // CLINCHTOOL1: a misfit costs twice and cannot stop the attack
          if (A2.on(st)) A2.answered(st, d); // ANSWER2: count it, the second's breath
          if (st.rules.sigStyle) sigReacted(st, d, rc); // SIGNATURE1: a slip taxed by Chop
          if (rc.basic && st.rules.coverPerRound) o.roundArm.cover = (o.roundArm.cover || 0) + 1;
          if (!rc.basic) { o.hand.splice(o.hand.indexOf(pick), 1); o.discard.push(pick); }
          if (st.rules.cageBite) { const cb = CG.rxPlus(st, d, rc); if (cb) { o.sta = Math.max(0, o.sta - cb); logEv(st, 'CAGE_BITE', { p: d, card: rc.id, sta: cb }); } } // CAGE1: an answer on the cage costs breath
          logEv(st, 'REACT', { p: d, card: rc.id, vs: c.id, k, read: readHere, ...(A2.on(st) ? { n: A2.used(st, d), sta: o.sta } : {}) });
        }
      }
    }
  }
  if (CB.on(st)) st.cbAns = !!rc; // COMEBACK1: was it answered at all (a Guard counts: it covers)
  const rcx = G15.on(st) ? G15.afterReact(st, d, rc) : rc; // GUARDPOOL1: breath, GUARD_SET; a Guard is no contest
  const appliedReaction = wrongPricedAnswer ? null : rcx; // CLINCHTOOL1: a wrong guess is paid for, but cannot block the threat
  s.revealed = true;
  let out = null;
  switch (c.kind) {
    case 'STRIKE': out = strike(st, a, c, s.zone, appliedReaction, !!st.rules.readStakes && readHere); break;
    case 'FEINT': {
      const feintReaction = wrongPricedAnswer ? null : rc; // Preserve GUARDPOOL1's distinction between a played card and its resolved contest.
      if (feintReaction) { f.mom = Math.min(st.rules.momMax, f.mom + 1); logEv(st, 'BAITED', { p: a, by: feintReaction.id }); }
      else { f.exposed = true; if (st.rules.readEarnFeint) earnRead(st, a, 'feint'); } // READCARD1 readEarnFeint: a feint he did not bite on
      f.lastFamily = 'FEINT';
      break;
    }
    case 'MOVE': move(st, a, c); break;
    case 'RECOVERY': f.sta = Math.min(st.rules.maxSta, f.sta + c.amount); f.fat = Math.max(0, f.fat - 1); break;
    case 'SETUP': case 'SPECIAL': case 'MOMENTUM': special(st, a, c); break;
    case 'DISENGAGE': goTo(st, a, 'STANDING', 'CLOSE'); st.stall = [0, 0]; logEv(st, 'DISENGAGE', { p: a }); break;
    default: out = control(st, a, c, appliedReaction, !!st.rules.readStakes && readHere);
  }
  if (st.rules.seenIt) RI.seenAfter(st, a, c, rc, out); // RULEIDEAS1 D: landed with no answer = seen
  if (rc && readHere && out && out.res === 'FULL' && o.roundArm.perfectRead) {
    const i = o.discard.findIndex((x) => cardOf(st, x).kind === 'REACTION');
    if (i >= 0) { o.hand.push(o.discard.splice(i, 1)[0]); o.roundArm.perfectRead = false; }
  }
  if (f.arm.switch && !f.arm.switchUsed && prevFam && ((prevFam === 'GRAPPLE') !== (f.lastFamily === 'GRAPPLE'))) { f.arm.switchDisc = true; f.arm.switchUsed = true; }
  st.hist.push({ p: a, card: c.id, zone: s.zone, k, tell: s.tell, timing: s.timing, at, r: st.round, read: readHere, rx: rc ? rc.id : null });
  park();
}
// The defender's options: legal reaction cards in hand + Basic Cover (always, with the token).
export function reactOptions(st, d) {
  const o = st.f[d];
  const opts = o.hand.filter((i) => cardOf(st, i).kind === 'REACTION' && reactionLegal(st, d, cardOf(st, i)));
  for (const i of o.basics) if (cardOf(st, i).kind === 'REACTION' && reactionLegal(st, d, cardOf(st, i)) && coverLeft(st, d)) opts.push(i);
  const op2 = st.rules.cageBite ? opts.filter((i) => o.sta >= CG.rxPlus(st, d, cardOf(st, i)) + (G15.on(st) ? G15.breathOf(st, cardOf(st, i)) : 0)) : opts; // CAGE1: he must pay the cage price
  return G15.on(st) ? G15.filterOpts(st, d, op2) : op2; // GUARDPOOL1: Guard cards by their key, breath
}
// MMACORE4 lever COVER1 (rule coverPerRound, default 0 = no limit): Basic Cover this many times a round.
export const coverLeft = (st, d) => !st.rules.coverPerRound || (st.f[d].roundArm.cover || 0) < st.rules.coverPerRound;
