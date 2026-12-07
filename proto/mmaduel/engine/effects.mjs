// Card play procedure (9.1), strikes (9.2), reactions and contests (9.3-9.5), positions (8), submissions (10.4).
import { opp, logEv, bump, mod2, zkey, rattled, limping, blockReduction, drawOne } from './state.mjs';
import { cardOf, staminaCost, placeOK, flexReset } from './rules.mjs';

const CTRL_KIND = { ENTER_CLINCH: 'CLINCH', BREAK_CLINCH: 'CLINCH', START_TAKEDOWN: 'TAKEDOWN', CHANGE_GROUND_POSITION: 'GROUND',
  SWAP_TOP_CONTROL: 'GROUND', GROUND_ESCAPE: 'GROUND', STAND_UP: 'GROUND', CREATE_SUBMISSION: 'SUBMISSION' };
const RX_FOR = { STRIKE: ['BLOCK', 'EVADE', 'PARRY'], TAKEDOWN: ['SPRAWL'], CLINCH: ['CLINCH_DEFENSE'],
  GROUND: ['GROUND_ESCAPE'], SUBMISSION: ['GROUND_ESCAPE'] };

export function contest(margin) { return margin >= 2 ? 'FULL' : margin >= 0 ? 'PARTIAL' : 'FAIL'; }

function useMod(f, stat) {
  let n = 0;
  for (const m of f.mods) if (m.stat === stat && m.uses > 0) { n += m.amount; m.uses--; }
  return n;
}
const peekMod = (f, stat) => f.mods.reduce((n, m) => n + (m.stat === stat && m.uses > 0 ? m.amount : 0), 0);

export function gainMomentum(st, pi, n = st.rules.momentumGain) {
  const f = st.f[pi];
  if (f.momAct) return; // at most once per activation (6.3)
  f.momAct = true;
  f.mom = Math.min(st.rules.momMax, f.mom + n);
}

function stop(st, winner, method) {
  if (st.over) return;
  st.over = { winner, method, round: st.round, act: st.act, actNo: st.actNo };
  logEv(st, 'OVER', st.over);
}

// Damage into a zone; single head hits of 5+ knock down and stun (10.2, 10.3). State check after every hit.
export function applyDamage(st, src, dst, zone, d, singleHead) {
  const t = st.f[dst], k = zkey(zone);
  t[k] = Math.max(0, t[k] - d);
  st.score[st.round - 1][src].damage += d;
  logEv(st, 'DMG', { p: src, z: zone, d });
  if (zone === 'HEAD' && singleHead && d >= 5) {
    st.score[st.round - 1][src].knockdown++;
    logEv(st, 'KNOCKDOWN', { p: src });
    if (t.stunRound !== st.round) { t.stunRound = st.round; t.stunPending = true; }
    if (!st.ground && st.rules.knockdownGround) { st.clinch = null; st.sub = null; st.ground = { pos: 'OPEN_GUARD', top: src }; }
  }
  if (t.head <= 0) stop(st, src, 'KO');
  else if (t.body <= 0) stop(st, src, 'TKO_BODY');
  else if (t.legs <= 0) stop(st, src, 'TKO_LEGS');
}

export function reactionApplies(st, di, c, q) {
  const d = st.f[di];
  if (!c.timing.includes('REACTION') || !c.reaction) return false;
  if (d.sta < c.stamina_cost) return false;
  if (!RX_FOR[q.kind].includes(c.reaction.kind)) return false;
  const tags = q.c.tags.concat([q.c.type]);
  if (!c.reaction.valid_attack_tags.some((t) => tags.includes(t))) return false;
  if (c.reaction.valid_zones && q.zone && !c.reaction.valid_zones.includes(q.zone)) return false;
  if (!placeOK(st, c)) return false;
  return true;
}

export function reactionScore(st, di, rc, q) {
  const d = st.f[di], k = rc.reaction.kind;
  let s = rc.reaction.reaction_strength || 0;
  if (k === 'EVADE' || k === 'PARRY') s += d.s.speed + mod2(d.s.defense) - (k === 'EVADE' && limping(d) ? 1 : 0);
  else if (k === 'SPRAWL' || k === 'CLINCH_DEFENSE') s += d.s.wrestling + mod2(d.s.defense);
  else if (k === 'GROUND_ESCAPE') s += d.s.grappling + mod2(d.s.composure);
  if (d.offBal) s -= 1;
  if (q.c.tags.includes('FAST')) s -= 1;
  if (q.c.tags.includes('SLOW')) s += 1;
  return s;
}

// One reaction window (5.3): the defender may spend the token on one legal reaction or pass.
function offerReaction(st, ctl, di, q) {
  const d = st.f[di];
  if (d.token <= 0) return null;
  const opts = [];
  for (const iid of d.hand) if (reactionApplies(st, di, cardOf(st, iid), q)) opts.push(iid);
  if (!opts.length) return null;
  const pick = ctl[di].react(st, di, q, opts);
  if (pick == null || !opts.includes(pick)) { logEv(st, 'PASS', { p: di, vs: q.c.id }); return null; }
  const rc = cardOf(st, pick);
  d.token--; d.sta -= rc.stamina_cost; if (rc.stamina_cost > 0) d.spent = true;
  d.hand.splice(d.hand.indexOf(pick), 1);
  if (rc.cooldown > 0) d.cooldown.push({ iid: pick, rem: rc.cooldown }); else d.discard.push(pick);
  if (d.offBal) d.offBal = 0; // OFF_BALANCE is used by this defensive contest
  logEv(st, 'REACT', { p: di, card: rc.id, vs: q.c.id, ap: st.f[q.pi].ap });
  return rc;
}

export function strikeScore(st, pi, c, e, consume) {
  const f = st.f[pi];
  const kick = c.tags.includes('KICK');
  const m = consume ? useMod : peekMod;
  return e.attack_accuracy + f.s.accuracy + mod2(f.s.speed) - (rattled(f) ? 1 : 0)
    + m(f, 'STRIKE_ATTACK_SCORE') + (kick ? m(f, 'KICK_ATTACK_SCORE') : 0);
}

function strike(st, ctl, ctx, e) {
  const pi = ctx.pi, di = opp(pi), f = st.f[pi], o = st.f[di], c = ctx.c;
  const zone = e.zone.startsWith('SELECTED') ? ctx.zone : e.zone;
  const hits = e.type === 'DEAL_DAMAGE' ? [e.amount] : e.hits.slice();
  const score = strikeScore(st, pi, c, e, true);
  const close = !st.ground && (st.clinch || st.range === 'CLOSE');
  let first = mod2(f.s.power) + ctx.bonus + (close ? useMod(f, 'STRIKE_DAMAGE') : 0);
  ctx.bonus = 0;
  if (o.exposed) { first += 1; o.exposed = 0; }
  const raw = hits.map((h, i) => Math.max(0, h + mod2(f.s.power) * (i ? 1 : 0) + (i ? 0 : first)));
  const reactable = e.reactable && !e.unreactable && !ctx.windowUsed;
  let rc = null;
  if (reactable) { ctx.windowUsed = true; rc = offerReaction(st, ctl, di, { kind: 'STRIKE', c, zone, score, pi, raw }); }
  let pool = 0;
  if (rc) {
    const k = rc.reaction.kind;
    if (k === 'BLOCK') pool = blockReduction(rc, o);
    else {
      const res = contest(reactionScore(st, di, rc, { c }) - score);
      logEv(st, 'CONTEST', { p: di, res, card: rc.id });
      if (res === 'FULL') {
        ctx.negated = true;
        if (k === 'PARRY') f.offBal = st.actNo + 1;
        for (const ce of rc.reaction.on_full_success_effects || []) {
          bump(st, 'counter');
          applyDamage(st, di, pi, ce.zone, Math.max(0, ce.amount + mod2(o.s.power)), true); // unreactable counter
          gainMomentum(st, di);
        }
        return;
      }
      if (res === 'PARTIAL') pool = rc.reaction.partial_effect?.amount || 0;
    }
  }
  const rawTotal = raw.reduce((a, b) => a + b, 0);
  let total = 0;
  for (const r of raw) {
    if (st.over) break;
    const take = Math.min(pool, r); pool -= take;
    const d = r - take;
    bump(st, 'hit');
    applyDamage(st, pi, di, zone, d, true);
    total += d;
  }
  ctx.dealt += total;
  if (total >= 1) { ctx.offensive = true; if (!ctx.comboDone) { ctx.comboDone = true; f.combo = Math.min(3, f.combo + 1); } }
  if (total >= 3) gainMomentum(st, pi);
  if (f.id === 'fighter_pressure_boxer' && close && total >= 2 && !f.passive.boxer) { f.passive.boxer = true; gainMomentum(st, pi); }
  if (rc && rc.reaction.on_damage_prevented_effects && total === 0 && rawTotal > 0 && !st.over) {
    for (const ce of rc.reaction.on_damage_prevented_effects) { bump(st, 'check'); applyDamage(st, di, pi, ce.zone, ce.amount, false); }
  }
}

export function controlScore(st, pi, e, kind, consume) {
  const f = st.f[pi];
  const m = consume ? useMod : peekMod;
  const ctrl = e.control ?? e.attack_control;
  if (kind === 'TAKEDOWN' || kind === 'CLINCH') return ctrl + f.s.wrestling + mod2(f.s.power);
  if (kind === 'SUBMISSION') return ctrl + f.s.grappling + mod2(f.s.composure) + m(f, 'SUBMISSION_SCORE');
  return ctrl + f.s.grappling + mod2(f.s.composure) + m(f, 'GROUND_CONTROL_SCORE');
}

function advanceScore(st, pi, ctx) {
  st.score[st.round - 1][pi].position_advance++;
  ctx.offensive = true;
  if (!ctx.comboDone) { ctx.comboDone = true; st.f[pi].combo = Math.min(3, st.f[pi].combo + 1); }
}

function control(st, ctl, ctx, e) {
  const pi = ctx.pi, di = opp(pi), f = st.f[pi], c = ctx.c;
  const kind = CTRL_KIND[e.type];
  const score = controlScore(st, pi, e, kind, true);
  let rc = null, res = 'NONE';
  if (e.reactable && !ctx.windowUsed) { ctx.windowUsed = true; rc = offerReaction(st, ctl, di, { kind, c, zone: null, score, pi, raw: [] }); }
  if (rc) { res = contest(reactionScore(st, di, rc, { c }) - score); logEv(st, 'CONTEST', { p: di, res, card: rc.id }); }
  if (res === 'FULL') {
    ctx.negated = true;
    if (kind === 'TAKEDOWN' && f.id === 'fighter_chain_wrestler' && !f.passive.wrestler) { f.passive.wrestler = true; f.passive.wrestlerDiscount = true; }
    if (rc.reaction.kind === 'GROUND_ESCAPE') {
      // full escape: the attempt adds nothing and the threat drops by 2 (T009 reading; the card prints no full amount, H9)
      if (kind === 'SUBMISSION' && st.sub) { st.sub.progress -= 2; if (st.sub.progress <= 0) st.sub = null; }
      if (st.ground && st.ground.pos === 'MOUNT' && st.ground.top === pi) { st.ground.pos = 'HALF_GUARD'; st.sub = null; }
    }
    logEv(st, 'FAILED', { p: pi, card: c.id });
    return;
  }
  if (kind === 'TAKEDOWN' && c.tags.includes('TAKEDOWN')) f.passive.wrestlerDiscount = false;
  switch (e.type) {
    case 'ENTER_CLINCH':
      st.clinch = { ctrl: null, adv: 0, type: e.clinch_type }; st.range = 'CLOSE';
      ctx.offensive = true; if (!ctx.comboDone) { ctx.comboDone = true; f.combo = Math.min(3, f.combo + 1); }
      break;
    case 'BREAK_CLINCH': st.clinch = null; st.range = e.success_range; break;
    case 'START_TAKEDOWN':
      st.clinch = null; st.sub = null; st.ground = { pos: e.success_position, top: pi };
      st.score[st.round - 1][pi].takedown++; gainMomentum(st, pi);
      ctx.offensive = true; if (!ctx.comboDone) { ctx.comboDone = true; f.combo = Math.min(3, f.combo + 1); }
      break;
    case 'CHANGE_GROUND_POSITION': st.ground.pos = e.success_position; st.sub = null; advanceScore(st, pi, ctx); break;
    case 'SWAP_TOP_CONTROL': st.ground.top = pi; st.ground.pos = e.success_position; st.sub = null; advanceScore(st, pi, ctx); break;
    case 'GROUND_ESCAPE': st.ground.pos = e.success_position_by_current[st.ground.pos] || st.ground.pos; st.sub = null; advanceScore(st, pi, ctx); break;
    case 'STAND_UP': st.ground = null; st.sub = null; st.range = e.success_range; advanceScore(st, pi, ctx); break;
    case 'CREATE_SUBMISSION': {
      if (st.sub && st.sub.att === pi) { st.sub.progress += e.progress; st.sub.type = e.submission_type; }
      else st.sub = { att: pi, def: di, type: e.submission_type, progress: e.progress };
      st.score[st.round - 1][pi].submission_progress += e.progress;
      ctx.offensive = true; if (!ctx.comboDone) { ctx.comboDone = true; f.combo = Math.min(3, f.combo + 1); }
      if (f.id === 'fighter_bjj_technician' && st.ground.top !== pi) f.passive.bjjRound = st.round;
      break;
    }
  }
  logEv(st, 'CONTROL_OK', { p: pi, card: c.id, pos: st.ground ? st.ground.pos : st.clinch ? 'CLINCH' : st.range, sub: st.sub ? st.sub.progress : 0 });
  if (res === 'PARTIAL') {
    const pe = rc.reaction.partial_effect;
    if (pe.type === 'ADD_FATIGUE') f.fat = Math.min(st.rules.fatMax, f.fat + pe.amount);
    else if (pe.type === 'REDUCE_SUBMISSION_PROGRESS' && st.sub) { st.sub.progress -= pe.amount; if (st.sub.progress <= 0) st.sub = null; }
    else if (pe.type === 'CHANGE_CLINCH_CONTROL' && st.clinch && st.clinch.ctrl === pi) clinchShift(st, di);
  }
  if (st.sub && st.sub.progress >= 3) stop(st, st.sub.att, 'SUBMISSION');
}

// Pummel algorithm (8.2)
function clinchShift(st, pi) {
  const k = st.clinch;
  if (k.ctrl == null) { k.ctrl = pi; k.adv = 1; }
  else if (k.ctrl === pi) k.adv = Math.min(2, k.adv + 1);
  else { k.adv -= 1; if (k.adv <= 0) { k.ctrl = pi; k.adv = 1; } }
}

function condOK(st, pi, cond) {
  if (cond.combo_count_min != null) return st.f[pi].combo >= cond.combo_count_min;
  if (cond.target_has_status === 'EXPOSED') return !!st.f[opp(pi)].exposed;
  if (cond.self_is_clinch_controller) return !!st.clinch && st.clinch.ctrl === pi;
  return false;
}

function feint(st, ctl, ctx, e) {
  const pi = ctx.pi, di = opp(pi), d = st.f[di];
  let pick = null;
  if (d.token > 0) {
    const opts = d.hand.filter((iid) => cardOf(st, iid).type === 'REACTION');
    if (opts.length) { const p = ctl[di].react(st, di, { kind: 'FEINT', c: ctx.c, zone: null, score: 0, pi }, opts); if (opts.includes(p)) pick = p; }
  }
  if (pick != null) {
    d.token--; d.hand.splice(d.hand.indexOf(pick), 1); d.discard.push(pick);
    logEv(st, 'REACT', { p: di, card: st.inst[pick], vs: ctx.c.id, feint: true, ap: st.f[pi].ap });
    for (const x of e.on_play) if (x.type === 'DRAW_CARDS') for (let i = 0; i < x.amount; i++) drawOne(st, st.f[pi]);
  } else {
    logEv(st, 'PASS', { p: di, vs: ctx.c.id });
    for (const x of e.on_pass) if (x.type === 'ADD_STATUS' && x.status === 'EXPOSED') d.exposed = st.actNo + 1;
  }
}

function changeRange(st, pi, e) {
  if (st.ground) return;
  const order = ['LONG', 'MID', 'CLOSE'];
  const prev = st.clinch ? 'CLINCH' : st.range;
  if (st.clinch) { if (e.direction === 'AWAY') { st.clinch = null; st.range = 'CLOSE'; } }
  else {
    const i = order.indexOf(st.range) + (e.direction === 'AWAY' ? -e.steps : e.steps);
    st.range = order[Math.max(0, Math.min(2, i))];
  }
  const f = st.f[pi];
  if (f.id === 'fighter_kickboxer' && !f.passive.kick && prev !== st.range && ['LONG', 'MID'].includes(prev) && ['LONG', 'MID'].includes(st.range)) {
    f.passive.kick = true; f.mods.push({ stat: 'KICK_ATTACK_SCORE', amount: 1, uses: 1 });
  }
}

function applyEffect(st, ctl, ctx, e) {
  bump(st, e.type);
  const pi = ctx.pi, f = st.f[pi];
  const tgt = (t) => (t === 'OPPONENT' || t === 'ATTACKER' ? st.f[opp(pi)] : f);
  switch (e.type) {
    case 'CONDITIONAL_DAMAGE_BONUS': if (condOK(st, pi, e.condition)) ctx.bonus += e.amount; break;
    case 'DEAL_DAMAGE': case 'DEAL_DAMAGE_SEQUENCE': strike(st, ctl, ctx, e); break;
    case 'BAIT_REACTION_WINDOW': feint(st, ctl, ctx, e); break;
    case 'CHANGE_RANGE': changeRange(st, pi, e); break;
    case 'RESTORE_STAMINA': { const t = tgt(e.target); t.sta = Math.min(st.rules.maxSta, t.sta + e.amount); break; }
    case 'REMOVE_FATIGUE': { const t = tgt(e.target); t.fat = Math.max(0, t.fat - e.amount); break; }
    case 'ADD_FATIGUE': { const t = tgt(e.target); t.fat = Math.min(st.rules.fatMax, t.fat + e.amount); break; }
    case 'GAIN_MOMENTUM': gainMomentum(st, pi, e.amount); break;
    case 'ADD_TEMP_MODIFIER': f.mods.push({ stat: e.stat, amount: e.amount, uses: e.uses || 1 }); break;
    case 'CONSUME_COMBO': f.combo = 0; break;
    case 'CHANGE_CLINCH_CONTROL': if (st.clinch) { clinchShift(st, pi); ctx.offensive = true; } break;
    case 'SET_ARENA_ZONE': if (e.zone === 'CENTER' && st.edge === pi) st.edge = null; break;
    case 'ADD_STATUS': if (e.status === 'EXPOSED') tgt(e.target).exposed = st.actNo + 1; break;
    case 'DRAW_CARDS': for (let i = 0; i < e.amount; i++) drawOne(st, tgt(e.target)); break;
    default:
      if (CTRL_KIND[e.type]) control(st, ctl, ctx, e);
      else throw new Error('no handler for ' + e.type);
  }
}

// play_card (25.2). Returns false when the play is illegal (nothing changes).
export function playCard(st, ctl, pi, iid, zone) {
  const f = st.f[pi], c = cardOf(st, iid);
  const sta = staminaCost(st, pi, c);
  f.ap -= c.ap_cost; f.sta -= sta; f.mom -= c.momentum_cost;
  if (sta > 0) f.spent = true;
  if (c.tags.includes('TAKEDOWN') && f.passive.wrestlerDiscount) f.passive.wrestlerDiscount = false;
  f.hand.splice(f.hand.indexOf(iid), 1);
  if (c.requirements?.once_per_activation || c.tags.includes('ONCE_PER_ACTIVATION')) f.onceAct.push(c.id);
  if (c.requirements?.once_per_round || c.tags.includes('ONCE_PER_ROUND')) f.onceRound.push(c.id);
  st.ops = 0;
  const ctx = { pi, c, iid, zone, bonus: 0, negated: false, windowUsed: false, dealt: 0, offensive: false, comboDone: false };
  logEv(st, 'PLAY', { p: pi, card: c.id, zone, ap: f.ap, sta: f.sta });
  let effects = c.effects;
  if (flexReset(st, c)) {
    effects = st.ground ? st.C.technical_standup.effects : [{ ...c.effects[0], direction: zone }];
    ctx.c = st.ground ? { ...c, tags: c.tags.concat(['GROUND_ESCAPE', 'REACTABLE']) } : c;
    ctx.zone = null;
  }
  for (const e of effects) { if (st.over || ctx.negated) break; applyEffect(st, ctl, ctx, e); }
  if (c.tags.includes('EXHAUST')) f.exhaust.push(iid);
  else if (c.cooldown > 0) f.cooldown.push({ iid, rem: c.cooldown });
  else f.discard.push(iid);
  return ctx;
}
