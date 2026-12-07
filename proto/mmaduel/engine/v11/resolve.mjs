// v1.1 slot resolution (spec 3.6, 3.10-3.12, 4.3, 4.4, 6): strikes, feints, grappling, submissions, specials.
import { opp, pmod, zkey, logEv, here, drawOne } from './state.mjs';
import { randInt } from '../rng.mjs';
import { cardOf, placeOK, staCost, attackScore, defenseScore, hitChance, critChance, ctrlAtt, ctrlDef, ctrlChance,
  reactionLegal, reactionFits, reactionScore, contestOdds } from './odds.mjs';

// Seeded 1..100 rolls (3.7). st.force = 'success' is the commit projection: every roll succeeds, no crit, no reaction.
export function roll(st, chance, kind) {
  if (st.force) return st.force === 'success' && kind !== 'crit';
  return randInt(st, 100) + 1 <= chance;
}
export function rollContest(st, margin) {
  if (st.force) return 'FAIL';
  const o = contestOdds(margin), r = randInt(st, 100) + 1;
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
  // Knockdown (3.10): its own state, never a ground position.
  if (zone === 'HEAD' && d >= st.rules.kdDamage && !st.ground && !st.kd) {
    st.kd = { down: dst, by: src }; st.clinch = false; st.score[st.round - 1][src].kd++;
    logEv(st, 'KNOCKDOWN', { p: src });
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

function strike(st, a, c, zone, rc, sure) {
  const d = opp(a), f = st.f[a], o = st.f[d];
  const A = attackScore(st, a, c, true), D = defenseScore(st, d);
  let mit = 0, res = null;
  if (rc) {
    const fit = reactionFits(rc, c, zone);
    res = fit ? (sure ? 'FULL' : rollContest(st, reactionScore(st, d, rc, c) - A)) : 'FAIL';
    if (sure && fit) applyDamage(st, d, a, 'HEAD', st.rules.readStakes);
    if (st.over) return { res };
    logEv(st, 'CONTEST', { p: d, card: rc.id, vs: c.id, res, fit });
    const k = rc.reaction.kind;
    if (k === 'BLOCK') mit = res === 'FULL' ? rc.reaction.block + Math.max(0, Math.floor((o.s.defense - 1) / 2)) : res === 'PARTIAL' ? rc.reaction.partial : 0;
    else if (res === 'FULL') { if (k === 'PARRY') f.offBal = true; f.lastFamily = c.family; return { res }; }
    else if (res === 'PARTIAL') mit = rc.reaction.partial;
  }
  const hit = hitChance(A, D);
  if (st.log) logEv(st, 'ODDS', { p: a, card: c.id, hit, crit: f.sureCrit ? 100 : critChance(st, a, c) });
  if (!roll(st, hit, 'hit')) { logEv(st, 'MISS', { p: a, card: c.id, hit }); f.lastFamily = c.family; return { res, miss: true }; }
  let crit;
  if (f.sureCrit) { crit = true; f.sureCrit = 0; } else crit = roll(st, critChance(st, a, c), 'crit');
  let dmg = c.dmg + pmod(f.s.power) + (crit ? 2 : 0) + (c.combo_bonus && f.combo >= 1 ? c.combo_bonus : 0);
  if (f.arm.pwDmg && c.family === 'PUNCH') { dmg += 1; f.arm.pwDmg = false; }
  if (st.rules.coach && (f.id === 'fighter_pressure_boxer' || f.id === 'fighter_kickboxer') && !f.used.coach) { dmg += 1; f.used.coach = true; }
  dmg = Math.max(0, dmg - mit);
  if (crit) logEv(st, 'CRIT', { p: a, card: c.id });
  applyDamage(st, a, d, zone, dmg);
  combo(f); f.landed++; f.lastFamily = c.family;
  if (c.family === 'PUNCH') { f.punches++; if (f.arm.pw && f.punches === 2) { f.arm.pwReady = true; f.arm.pwDmg = true; } }
  if (zone === 'LEGS') { f.legHits++; if (f.arm.chop && f.legHits === 2) o.chop = 2; }
  if (zone === 'BODY' && dmg > 0) { f.bodyRound += dmg; if (f.roundArm.rib && f.bodyRound >= 3) { o.ribPen = 1; f.roundArm.rib = false; } }
  if (f.arm.longline && c.id === 'teep') f.arm.longReady = true;
  if (c.family === 'GROUND_STRIKE' && dmg > 0) f.meaningful = true;
  if (rc && res === 'FULL' && rc.reaction.counter && dmg === 0 && !st.over) applyDamage(st, d, a, 'LEGS', rc.reaction.counter);
  if (c.push && !st.over) changeRange(st, c.push);
  tape(st, f);
  return { res, dmg, crit };
}

function tape(st, f) {
  if (!f.arm.tape || f.landed < 2) return;
  f.arm.tape = false;
  while (f.bonusDrawn < 2) { if (!drawOne(st, f)) break; f.bonusDrawn++; } // bonus draw cap 2 an activation (6)
}

function control(st, a, c, rc, sure) {
  const d = opp(a), f = st.f[a], o = st.f[d];
  let att = ctrlAtt(st, a, c);
  const def = ctrlDef(st, d, c);
  let res = null;
  if (rc) {
    const fit = reactionFits(rc, c);
    res = fit ? (sure ? 'FULL' : rollContest(st, reactionScore(st, d, rc, c) - att)) : 'FAIL';
    if (sure && fit) applyDamage(st, d, a, 'HEAD', st.rules.readStakes);
    if (st.over) return { res };
    logEv(st, 'CONTEST', { p: d, card: rc.id, vs: c.id, res, fit });
    if (res === 'FULL') {
      if (c.kind === 'SUB' && st.sub && st.sub.att === a) { st.sub.progress -= 1; if (st.sub.progress <= 0) st.sub = null; }
      if (rc.reaction.away && !st.ground && !st.kd) changeRange(st, 'AWAY');
      if (rc.reaction.counter_body) applyDamage(st, d, a, 'BODY', rc.reaction.counter_body);
      if (c.kind === 'TAKEDOWN') f.defended = true;
      f.lastFamily = 'GRAPPLE';
      return { res };
    }
    if (res === 'PARTIAL') { att -= 2; if (rc.reaction.fatigue) f.fat = Math.min(st.rules.fatMax, f.fat + rc.reaction.fatigue); }
  }
  const ch = c.kind === 'STANDUP' && st.kd ? 100 : ctrlChance(st, a, c, att, def);
  if (st.log) logEv(st, 'ODDS', { p: a, card: c.id, chance: ch });
  if (st.rules.coach && ((f.id === 'fighter_chain_wrestler' && c.kind === 'TAKEDOWN') || (f.id === 'fighter_bjj_technician' && c.kind === 'SUB'))) f.used.coach = true;
  if (st.rules.edges && f.id === 'fighter_bjj_technician' && c.kind === 'SUB' && st.ground && st.ground.top !== a) f.used.bjjRound = st.round;
  f.lastFamily = 'GRAPPLE';
  if (!roll(st, ch, 'ctrl')) { logEv(st, 'FAILED', { p: a, card: c.id, ch }); if (c.kind === 'TAKEDOWN') f.defended = true; return { res, failed: true }; }
  const sc = st.score[st.round - 1][a];
  switch (c.kind) {
    case 'TAKEDOWN':
      st.clinch = false; st.sub = null; st.ground = { pos: c.to, top: a }; sc.td++; f.meaningful = true; combo(f);
      if (f.arm.ride) { f.arm.ride = false; rideAdvance(st, a); }
      break;
    case 'CLINCH': st.clinch = true; st.range = 'CLOSE'; combo(f); break;
    case 'PULL_GUARD': st.clinch = false; st.sub = null; st.ground = { pos: c.to, top: d }; combo(f); break;
    case 'GROUND': st.ground.pos = c.to; st.sub = null; sc.adv++; combo(f); if (st.ground.top === a) f.meaningful = true; break;
    case 'SUB': {
      let gain = c.progress;
      if (f.roundArm.chainLock) { gain += 1; f.roundArm.chainLock = false; }
      if (st.sub && st.sub.att === a) st.sub.progress += gain; else st.sub = { att: a, progress: gain, type: c.sub };
      sc.sub += gain; combo(f);
      if (st.ground && st.ground.top === a) f.meaningful = true;
      if (st.sub.progress >= st.rules.subMax) stop(st, a, 'SUBMISSION');
      break;
    }
    case 'ESCAPE':
      if (c.sweep) st.ground.top = a;
      st.ground.pos = c.map[st.ground.pos] || st.ground.pos; st.sub = null; sc.adv++;
      break;
    case 'STANDUP':
      if (st.kd) { st.kd = null; st.range = 'MID'; } else { st.ground = null; st.sub = null; st.clinch = false; st.range = 'CLOSE'; }
      break;
    case 'FOLLOW': st.kd = null; st.ground = { pos: c.to, top: a }; sc.adv++; f.meaningful = true; combo(f); break;
  }
  if (st.ground && st.ground.top !== a && (c.kind === 'SUB' || c.kind === 'GROUND' || c.kind === 'ESCAPE')) st.bottomProg = true;
  logEv(st, 'CONTROL_OK', { p: a, card: c.id, pos: here(st), sub: st.sub ? st.sub.progress : 0, ch });
  return { res, ok: true };
}

// Ride Clock: one free positional advance attempt after a takedown (control 2, Grappling).
function rideAdvance(st, a) {
  const next = { OPEN_GUARD: 'HALF_GUARD', CLOSED_GUARD: 'HALF_GUARD', HALF_GUARD: 'SIDE_CONTROL', SIDE_CONTROL: 'MOUNT' }[st.ground.pos];
  if (!next) return;
  const c = { kind: 'GROUND', control: 2 };
  if (roll(st, ctrlChance(st, a, c, ctrlAtt(st, a, c), ctrlDef(st, opp(a), c)), 'ctrl')) {
    st.ground.pos = next; st.score[st.round - 1][a].adv++; st.f[a].meaningful = true; logEv(st, 'RIDE_ADVANCE', { p: a, pos: next });
  }
}

function special(st, a, c) {
  const f = st.f[a];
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
      if (best >= 0) { const iid = f.discard.splice(best, 1)[0]; f.hand.push(iid); f.recycled.push(iid); logEv(st, 'RECYCLED', { p: a, card: st.inst[iid] }); }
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
  }
}

// Resolve the k-th committed card of the active plan (3.6 steps 1-12) with the defender's Read / reaction window.
export function resolveSlot(st, ctl, k) {
  const P = st.plan, a = P.pi, d = opp(a), f = st.f[a], o = st.f[d], s = P.cards[k];
  const c = cardOf(st, s.iid);
  s.resolved = true;
  const extraOK = !(c.kind === 'MOVE' && (c.dir || s.zone) === 'CLOSER' && st.clinch) && !(c.kind === 'GROUND' && st.ground && st.ground.pos === c.to);
  const cost = staCost(st, a, c);
  if (!placeOK(st, a, c) || !extraOK || f.sta < cost) {
    s.fizzled = true; s.revealed = true; f.discard.push(s.iid);
    logEv(st, 'FIZZLE', { p: a, card: c.id, at: here(st) });
    st.hist.push({ p: a, card: c.id, zone: s.zone, k, tell: s.tell, timing: s.timing, at: here(st), r: st.round, fizzled: true });
    return;
  }
  f.sta -= cost; if (cost > 0) f.spent = true;
  if (f.arm.switchDisc) f.arm.switchDisc = false;
  if (st.rules.edges && f.id === 'fighter_chain_wrestler' && c.kind === 'TAKEDOWN' && f.defended && !f.used.fsEdge) f.used.fsEdge = true;
  const at = here(st), prevFam = f.lastFamily;
  logEv(st, 'SLOT', { p: a, k, card: c.id, zone: s.zone, sta: f.sta, at });
  let rc = null, readHere = !!s.readBy;
  if (ctl && !st.force) {
    for (let n = 0; n < 2 && o.reads > 0 && ctl[d].read; n++) {
      const sl = ctl[d].read(st, d, k);
      const j = sl == null ? -1 : P.cards.findIndex((x) => sl >= x.start && sl < x.start + x.width);
      if (j < k || P.cards[j].revealed) break;
      o.reads--; P.cards[j].revealed = true; P.cards[j].readBy = true; if (j === k) readHere = true;
      logEv(st, 'READ', { p: d, k: j, card: st.inst[P.cards[j].iid], zone: P.cards[j].zone });
    }
    if (s.tell === 'ATTACK' && o.token > 0) {
      const opts = o.hand.filter((i) => cardOf(st, i).kind === 'REACTION' && reactionLegal(st, d, cardOf(st, i)));
      if (opts.length) {
        const pick = ctl[d].react(st, d, k, opts);
        if (pick != null && opts.includes(pick)) {
          rc = cardOf(st, pick); o.token--; o.hand.splice(o.hand.indexOf(pick), 1); o.discard.push(pick); o.offBal = false;
          logEv(st, 'REACT', { p: d, card: rc.id, vs: c.id, k, read: readHere });
        }
      }
    }
  }
  s.revealed = true;
  let out = null;
  switch (c.kind) {
    case 'STRIKE': out = strike(st, a, c, s.zone, rc, !!st.rules.readStakes && readHere); break;
    case 'FEINT':
      if (rc) { f.mom = Math.min(st.rules.momMax, f.mom + 1); logEv(st, 'BAITED', { p: a, by: rc.id }); }
      else f.exposed = true;
      f.lastFamily = 'FEINT';
      break;
    case 'MOVE': changeRange(st, c.dir || s.zone); break;
    case 'RECOVERY': f.sta = Math.min(st.rules.maxSta, f.sta + c.amount); f.fat = Math.max(0, f.fat - 1); break;
    case 'SETUP': case 'SPECIAL': special(st, a, c); break;
    default: out = control(st, a, c, rc, !!st.rules.readStakes && readHere);
  }
  // Perfect Read: after a Read + a FULL reaction, one reaction returns from discard to hand (once a round).
  if (rc && readHere && out && out.res === 'FULL' && o.roundArm.perfectRead) {
    const i = o.discard.findIndex((x) => cardOf(st, x).kind === 'REACTION');
    if (i >= 0) { o.hand.push(o.discard.splice(i, 1)[0]); o.roundArm.perfectRead = false; }
  }
  if (f.arm.switch && !f.arm.switchUsed && prevFam && ((prevFam === 'GRAPPLE') !== (f.lastFamily === 'GRAPPLE'))) { f.arm.switchDisc = true; f.arm.switchUsed = true; }
  st.hist.push({ p: a, card: c.id, zone: s.zone, k, tell: s.tell, timing: s.timing, at, r: st.round, read: readHere, rx: rc ? rc.id : null });
  if (c.cd > 0) f.cooldown.push({ iid: s.iid, rem: c.cd }); else f.discard.push(s.iid);
}
