// Legality, costs and the activation lifecycle (spec 5, 6, 9.7, 9.8, 25.1, 25.4).
import { opp, logEv, recovery, drawOne, newRoundScore, rattled, winded, limping } from './state.mjs';
import { decideBout } from './judges.mjs';

export const cardOf = (st, iid) => st.C[st.inst[iid]];
const GUARDS = ['OPEN_GUARD', 'CLOSED_GUARD', 'HALF_GUARD'];
export const DOMINANT = ['SIDE_CONTROL', 'MOUNT', 'BACK_CONTROL'];

// Where the fight is for a card's valid_positions / valid_ranges. Clinch is a standing state at CLOSE range
// (Spec hole H5: the data leaves range cards unrestricted in the clinch; read literally they stay legal there).
export function placeOK(st, c) {
  const vp = c.valid_positions || [], vr = c.valid_ranges || [];
  if (vp.length) {
    const here = st.ground ? st.ground.pos : st.clinch ? 'CLINCH' : 'STANDING';
    if (!(vp.includes(here) || (vp.includes('STANDING') && !st.ground))) return false;
  }
  if (vr.length) {
    if (st.ground) return false; // ranges exist only standing (12.2: "omit for clinch/ground cards")
    if (!vr.includes(st.clinch ? 'CLOSE' : st.range)) return false;
  }
  return true;
}

export function topBottomOK(st, pi, c) {
  const g = st.ground;
  const top = !!g && g.top === pi, bottom = !!g && g.top !== pi;
  const req = c.requirements || {};
  if ((req.self_must_be_top || c.tags.includes('TOP_ONLY')) && !top) return false;
  if ((req.self_must_be_bottom || c.tags.includes('BOTTOM_ONLY')) && !bottom) return false;
  if (!g) return true;
  // Spec 14.2 says guard_pass is a TOP card; its data has no top flag (Spec hole H6): a ground-control card
  // without BOTTOM_ONLY is a top card.
  if (c.tags.includes('GROUND_CONTROL') && !c.tags.includes('BOTTOM_ONLY') && !top) return false;
  // armbar: "BOTTOM in CLOSED_GUARD or TOP in MOUNT" (14.2) - submissions from guards are bottom, from dominant top.
  if (c.type === 'SUBMISSION' && !c.tags.includes('TOP_ONLY') && !c.tags.includes('BOTTOM_ONLY')) {
    if (GUARDS.includes(g.pos) && !bottom) return false;
    if (DOMINANT.includes(g.pos) && !top) return false;
  }
  return true;
}

export function staminaCost(st, pi, c) {
  const f = st.f[pi];
  let s = c.stamina_cost;
  if (c.tags.includes('TAKEDOWN') && f.passive.wrestlerDiscount) s -= 1;
  if (c.type === 'SUBMISSION' && f.id === 'fighter_bjj_technician' && st.ground && st.ground.top !== pi
      && f.passive.bjjRound !== st.round) s -= 1;
  return Math.max(0, s);
}

// Diagnostic rule switch "flexReset" (arm EXITS+, not in the spec): the core Reset Distance card, which is in every
// deck, moves one step either way while standing and is a Technical Stand-Up attempt for the bottom fighter.
export const flexReset = (st, c) => st && st.rules.flexReset && c.id === 'reset_distance';
export function zoneChoices(c, st) {
  if (flexReset(st, c)) {
    if (st.ground) return [null];
    const r = st.clinch ? 'CLINCH' : st.range;
    return r === 'LONG' ? ['CLOSER'] : r === 'CLINCH' ? ['AWAY'] : ['AWAY', 'CLOSER'];
  }
  for (const e of c.effects) {
    if (e.type !== 'DEAL_DAMAGE' && e.type !== 'DEAL_DAMAGE_SEQUENCE') continue;
    if (e.zone === 'SELECTED') return c.requirements?.target_zone || ['HEAD', 'BODY'];
    if (e.zone === 'SELECTED_HEAD_OR_BODY') return ['HEAD', 'BODY'];
    return [e.zone];
  }
  return [null];
}

export function canPlay(st, pi, iid) {
  const f = st.f[pi], c = cardOf(st, iid);
  if (!c.timing.includes('PLAY')) return false;
  if (f.ap < c.ap_cost || f.mom < c.momentum_cost || f.sta < staminaCost(st, pi, c)) return false;
  const req = c.requirements || {};
  if ((req.once_per_activation || c.tags.includes('ONCE_PER_ACTIVATION')) && f.onceAct.includes(c.id)) return false;
  if ((req.once_per_round || c.tags.includes('ONCE_PER_ROUND')) && f.onceRound.includes(c.id)) return false;
  if (req.combo_count_min && f.combo < req.combo_count_min) return false;
  if (req.requires_arena_edge_self && st.edge !== pi) return false;
  if (flexReset(st, c)) return !st.ground || st.ground.top !== pi;
  if (!placeOK(st, c) || !topBottomOK(st, pi, c)) return false;
  for (const e of c.effects) {
    if (e.type === 'ENTER_CLINCH' && st.clinch) return false;
    if (e.type === 'CHANGE_CLINCH_CONTROL' && !st.clinch) return false;
    if (e.type === 'CHANGE_GROUND_POSITION' && st.ground && st.ground.pos === e.success_position) return false;
  }
  return true;
}

// Every legal play of the active fighter: {iid, zone}. Duplicate card ids are listed once (same card, same result).
export function legalPlays(st, pi) {
  const out = [], seen = new Set();
  for (const iid of st.f[pi].hand) {
    const id = st.inst[iid];
    if (seen.has(id)) continue;
    seen.add(id);
    if (!canPlay(st, pi, iid)) continue;
    for (const z of zoneChoices(st.C[id], st)) out.push({ iid, zone: z });
  }
  return out;
}

export function startActivation(st) {
  const f = st.f[st.active], o = st.f[opp(st.active)];
  st.actNo++;
  let pen = f.gassed;
  if (f.stunPending) { pen += 1; f.stunPending = false; f.stunActive = true; }
  f.ap = pen ? Math.max(1, st.rules.ap - pen) : st.rules.ap;
  const still = [];
  for (const cd of f.cooldown) { cd.rem -= 1; if (cd.rem <= 0) f.discard.push(cd.iid); else still.push(cd); }
  f.cooldown = still;
  f.sta = Math.min(st.rules.maxSta, f.sta + recovery(st, f));
  drawOne(st, f);
  f.combo = 0; f.mods = []; f.onceAct = []; f.momAct = false; f.spent = false;
  f.passive.boxer = false; f.passive.kick = false; f.passive.wrestler = false; f.passive.wrestlerDiscount = false;
  o.token = st.rules.tokens;
  if (st.log) logEv(st, 'START', { p: st.active, ap: f.ap, sta: f.sta, hand: f.hand.map((i) => st.inst[i]).join(','), pos: st.ground ? st.ground.pos : st.clinch ? 'CLINCH' : st.range });
}

export function defaultDiscard(st, pi) {
  // Hand over 7: drop the costliest non-reaction card first (bots may override via ctl.discard).
  const f = st.f[pi];
  let best = 0, bestV = -1;
  f.hand.forEach((iid, i) => { const c = cardOf(st, iid); const v = (c.type === 'REACTION' ? 0 : 10) + c.stamina_cost; if (v > bestV) { bestV = v; best = i; } });
  return f.hand[best];
}

export function endActivation(st, ctl) {
  const pi = st.active, f = st.f[pi], o = st.f[opp(pi)];
  o.token = 0;
  while (f.hand.length > st.rules.handLimit) {
    const pick = (ctl && ctl[pi].discard) ? ctl[pi].discard(st, pi) : defaultDiscard(st, pi);
    const k = f.hand.indexOf(pick);
    f.discard.push(f.hand.splice(k >= 0 ? k : 0, 1)[0]);
  }
  if (f.sta === 0 && f.spent) f.fat = Math.min(st.rules.fatMax, f.fat + 1);
  const sc = st.score[st.round - 1][pi];
  if ((st.ground && st.ground.top === pi && DOMINANT.includes(st.ground.pos)) || (st.clinch && st.clinch.ctrl === pi && st.clinch.adv >= 2)) {
    if (sc.dominant_control < 2) { sc.dominant_control++; logEv(st, 'CONTROL', { p: pi }); }
  }
  f.stunActive = false;
  if (f.gassed > 0) f.gassed--;
  f.gassed = Math.min(3, f.gassed + f.gassedNew); f.gassedNew = 0;
  for (const x of st.f) {
    if (x.exposed && st.actNo >= x.exposed) x.exposed = 0;
    if (x.offBal && st.actNo >= x.offBal) x.offBal = 0;
  }
  f.mods = [];
  logEv(st, 'END', { p: pi, sta: f.sta, fat: f.fat });
}

export function advance(st) {
  st.act++;
  if (st.act < 2 * st.rules.acts) { st.active = opp(st.active); return; }
  // Round break (5.5)
  logEv(st, 'ROUND_END', { sta: st.f.map((f) => f.sta), fat: st.f.map((f) => f.fat),
    hp: st.f.map((f) => [f.head, f.body, f.legs]), ground: st.ground ? st.ground.pos : st.clinch ? 'CLINCH' : st.range,
    status: st.f.map((f) => [rattled(f), winded(f), limping(f)]) });
  if (st.round >= st.rules.rounds) { decideBout(st); return; }
  for (const f of st.f) {
    f.sta = Math.min(st.rules.maxSta, f.sta + st.rules.breakSta);
    f.fat = Math.max(0, f.fat - st.rules.breakFat);
    f.mom = Math.max(0, f.mom - st.rules.breakMom);
    f.onceRound = [];
  }
  if (st.rules.resetStandingAtBreak) { st.ground = null; st.clinch = null; st.sub = null; st.range = 'MID'; }
  st.round++; st.act = 0;
  st.active = (st.first + st.round - 1) % 2;
  st.score.push(newRoundScore());
}
