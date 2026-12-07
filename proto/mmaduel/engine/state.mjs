// Match state: plain data, cloned by hand for the bots' look-ahead (spec 24).
import { shuffle, randInt } from './rng.mjs';

export const GROUND = ['OPEN_GUARD', 'CLOSED_GUARD', 'HALF_GUARD', 'SIDE_CONTROL', 'MOUNT', 'BACK_CONTROL'];
export const ZONES = ['HEAD', 'BODY', 'LEGS'];
const ZKEY = { HEAD: 'head', BODY: 'body', LEGS: 'legs' };
export const zkey = (z) => ZKEY[z];

// Default rule numbers come from game_config.json; tuning arms override single numbers.
export function rulesFrom(config, over = {}) {
  const m = config.match, r = config.resources;
  return {
    rounds: m.rounds, acts: m.activations_per_fighter_per_round, ap: m.action_points_per_activation,
    hand0: m.opening_hand_size, handLimit: m.hand_limit,
    head: r.head_health, body: r.body_health, legs: r.leg_health, maxSta: r.max_stamina, sta0: r.starting_stamina,
    momMax: r.momentum_max, fatMax: r.fatigue_max, tokens: r.reaction_tokens_per_defending_activation,
    breakSta: r.round_break_stamina_recovery, breakFat: r.round_break_fatigue_reduction,
    breakMom: r.round_break_momentum_reduction, recoveryBonus: 0, momentumGain: 1,
    judges: config.judges, tenEight: config.judges.ten_eight_score_difference_gte,
    resetStandingAtBreak: false, knockdownGround: true, opCap: config.contest.effect_queue_max_operations_per_command,
    ...over,
  };
}

function newFighter(content, fighterId, rules, owner, st) {
  const f = content.fighters[fighterId];
  const ids = content.decks[fighterId].card_ids;
  const draw = ids.map((id) => { st.inst.push(id); return st.inst.length - 1; });
  return {
    idx: owner, id: fighterId, s: { ...f.stats },
    draw, hand: [], discard: [], cooldown: [], exhaust: [],
    head: rules.head, body: rules.body, legs: rules.legs,
    sta: rules.sta0, ap: 0, mom: 0, fat: 0, token: 0, combo: 0,
    stunPending: false, stunActive: false, stunRound: 0, gassed: 0, gassedNew: 0,
    offBal: 0, exposed: 0, // activation number at which the status expires (0 = none)
    mods: [], onceAct: [], onceRound: [], momAct: false, spent: false,
    passive: { boxer: false, kick: false, wrestler: false, bjjRound: 0 },
  };
}

export function createMatch(content, fA, fB, seed, rulesOver = {}) {
  const rules = rulesFrom(content.config, rulesOver);
  const st = {
    rules, C: content.cards, rng: seed >>> 0, inst: [], round: 1, act: 0, actNo: 0, active: 0, first: 0,
    range: 'MID', clinch: null, ground: null, edge: null, sub: null, over: null,
    score: [[], []], // per round, per fighter: scoring event counts
    log: [], ops: 0, stats: null,
  };
  st.f = [newFighter(content, fA, rules, 0, st), newFighter(content, fB, rules, 1, st)];
  for (const f of st.f) { shuffle(st, f.draw); for (let i = 0; i < rules.hand0; i++) f.hand.push(f.draw.pop()); }
  st.first = randInt(st, 2);
  st.active = st.first;
  st.score = [newRoundScore()];
  return st;
}
export function newRoundScore() {
  const z = () => ({ damage: 0, knockdown: 0, takedown: 0, position_advance: 0, submission_progress: 0, dominant_control: 0 });
  return [z(), z()];
}

const cloneF = (f) => ({
  ...f, s: f.s, draw: f.draw.slice(), hand: f.hand.slice(), discard: f.discard.slice(),
  cooldown: f.cooldown.map((c) => ({ ...c })), exhaust: f.exhaust.slice(), mods: f.mods.map((m) => ({ ...m })),
  onceAct: f.onceAct.slice(), onceRound: f.onceRound.slice(), passive: { ...f.passive },
});
// Fast clone for the look-ahead: no log, no stats, shared immutable rules / instance table.
export function cloneState(st) {
  return {
    ...st, f: [cloneF(st.f[0]), cloneF(st.f[1])],
    clinch: st.clinch && { ...st.clinch }, ground: st.ground && { ...st.ground }, sub: st.sub && { ...st.sub },
    over: st.over && { ...st.over }, score: st.score.map((r) => [{ ...r[0] }, { ...r[1] }]), log: null, stats: null,
  };
}

export const opp = (i) => 1 - i;
export const standing = (st) => !st.ground;
export const mod2 = (v) => Math.floor((v - 3) / 2);
export function logEv(st, type, data) { if (st.log) st.log.push({ t: type, r: st.round, a: st.actNo, ...data }); }
export function bump(st, kind) { st.ops++; if (st.ops > st.rules.opCap) throw new Error('EFFECT_QUEUE_CAP ' + kind); }

// Threshold statuses are read from health, so they apply exactly once and clear when health rises (spec 10.2).
export const rattled = (f) => f.head <= 6;
export const winded = (f) => f.body <= 10;
export const limping = (f) => f.legs <= 8;

export function recovery(st, f) {
  const base = 1 + Math.floor((f.s.cardio - 1) / 2);
  return Math.max(0, base - Math.floor(f.fat / 3) - (winded(f) ? 1 : 0) + st.rules.recoveryBonus);
}
export const blockReduction = (card, f) => card.reaction.block_value + Math.max(0, Math.floor((f.s.defense - 1) / 2));

export function drawOne(st, f) {
  if (!f.draw.length) {
    if (f.discard.length) { f.draw = shuffle(st, f.discard); f.discard = []; logEv(st, 'RESHUFFLE', { p: f.idx }); }
    else { if (f.gassed + f.gassedNew < 3) f.gassedNew++; logEv(st, 'GASSED', { p: f.idx }); return false; }
  }
  f.hand.push(f.draw.pop());
  return true;
}
