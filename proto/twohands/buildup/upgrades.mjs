// BUILDUP1 (S581, seat BUILDER) - CARD UPGRADES and INJURY CARDS for the grid fight (proto/twohands/grid_rules.mjs).
// Rule (design doc 6.4, owner map "upgrades change what a card does, never +damage, max 2 per card"): an upgrade never
// touches dmg. It changes reach, adds a side effect the engine already knows (move / stop / heavy / round), or adds a side
// effect this folder's bout runner applies after the action (post: ...). Each card takes at most two upgrades.
//
// HOW THE ENGINE PLAYS THEM (the brief: "build the fighter's own card table and pass it, or a wrapper - explain"):
// grid_rules.mjs reads the module-level CARDS[id] everywhere (act, why, the bots' look-ahead). Card ids are also hard-wired
// in the engine and the bots ('jab' -> 'cross' chain, 'checkh' on a step, the bots' counter picks), so an upgraded card
// must KEEP ITS ID and its name. So each fighter gets his own TABLE (a copy of the card objects with his upgrades and
// injuries applied - tableFor below), and bout.mjs swaps that table into CARDS only while that fighter plans and acts
// (his punches from his table, the counter waiting for him from the other man's table) and puts the originals back after
// every action. Nothing in grid_*.mjs is edited. Known limit: inside one fighter's look-ahead, the other man's replies are
// pictured with the planner's own table (he does not know your upgrades - like a man who has not seen your tape).
import { CARDS } from '../grid_rules.mjs';

const BASE = Object.fromEntries(Object.entries(CARDS).map(([id, c]) => [id, c]));   // the original objects, never edited
export const baseCard = (id) => BASE[id];
const copy = (c) => { const o = {}; for (const k of Object.keys(c)) o[k] = c[k]; return o; };   // evaluates getters (cross reach) once

// 12 upgrades over 10 cards. eng: fields the engine reads. post: what bout.mjs does after the action (see bout.mjs POST).
export const UPGRADES = {
  jab_short:    { card: 'jab',     n: 'Short Jab',          t: 'The Jab also lands at Close.', eng: { reach: [1, 2, 3] } },
  jab_go:       { card: 'jab',     n: 'Jab and Go',         t: 'After the Jab you slide off: a free step away.', eng: { move: 1 } },
  bjab_stop:    { card: 'bjab',    n: 'Stop Jab',           t: 'The Body Jab also stops him: his momentum is gone.', eng: { stop: 1 } },
  cross_long:   { card: 'cross',   n: 'Long Cross',         t: 'The Cross also lands at Long.', eng: { reach: [2, 3] } },
  lhook_turn:   { card: 'lhook',   n: 'Hook and Turn',      t: 'A Lead Hook that lands at Close turns him: your next punch this turn goes past his guard.', post: 'turn' },
  liver_dig:    { card: 'liver',   n: 'Dig',                t: 'The Liver Hook also takes his legs: his first step next turn costs 1 more.', eng: { heavy: 1 } },
  upper_split:  { card: 'upper',   n: 'Splitting Upper',    t: 'The Uppercut comes up between his gloves: 1 of his guard does not stop it.', eng: { round: 1 } },
  slip_close:   { card: 'slip',    n: 'Slip in the Pocket', t: 'Slip & Cross also works at Close.', eng: { reach: [1, 2, 3] } },
  pullc_roll:   { card: 'pullc',   n: 'Roll Under',         t: 'When the Pull Counter lands he is turned round: he loses 1 action point.', post: 'roll' },
  checkh_pivot: { card: 'checkh',  n: 'Pivot Hook',         t: 'When the Check Hook meets him, every other step he takes this turn costs 2.', post: 'pivot' },
  feint_slide:  { card: 'feint',   n: 'Feint and Slide',    t: 'After the Feint you slide off: a free step away.', eng: { move: 1 } },
  breathe_move: { card: 'breathe', n: 'Breathe on the Move', t: 'After Breathe your free step of the turn comes back.', post: 'breath' },
};
export const MAX_PER_CARD = 2;
export const upgradesFor = (card) => Object.entries(UPGRADES).filter(([, u]) => u.card === card).map(([id]) => id);
export function canUpgrade(ups, id) { const u = UPGRADES[id]; if (!u || ups.includes(id)) return false; return ups.filter((x) => UPGRADES[x].card === u.card).length < MAX_PER_CARD; }

// INJURY CARDS (design doc 6.4: "injuries are cards on your board"). Each one takes a move slot and is always brought, so a
// hurt fighter brings fewer real cards. eng: card fields it changes; fight: what bout.mjs applies.
export const INJURIES = {
  cut:   { n: 'Cut Eye',    t: 'Your guard blocks 1 less at the end of every turn.', fight: { guardLess: 1 } },
  scar:  { n: 'Scarred Brow', t: 'Three cuts: the brow opens every fight. Your guard blocks 1 less. It never heals.', fight: { guardLess: 1 }, lasting: 1 },
  hand:  { n: 'Hurt Hand',  t: 'Cross, Lead Hook and Uppercut cost 1 more action point.', eng: { cross: { ap: +1 }, lhook: { ap: +1 }, upper: { ap: +1 } } },
  ribs:  { n: 'Sore Ribs',  t: 'Your most stamina is 3 less.', fight: { stMax: -3 } },
  leg:   { n: 'Bad Leg',    t: 'A step away from him costs 1 more action point.', fight: { backCost: 1 } },
};

// the fighter's own card table: every card he brings, with his upgrades, then his injuries' card changes
export function tableFor(cards, ups, injuries) { const T = {};
  for (const id of cards) { if (!BASE[id]) continue; let c = copy(BASE[id]);
    for (const u of ups) if (UPGRADES[u].card === id && UPGRADES[u].eng) c = { ...c, ...UPGRADES[u].eng };
    for (const j of injuries) { const ch = (INJURIES[j].eng || {})[id]; if (ch) c = { ...c, ap: c.ap + (ch.ap || 0) }; }
    T[id] = c; }
  return T; }
export const postsOf = (ups) => new Set(ups.map((u) => UPGRADES[u].post).filter(Boolean));
export function injuryFight(injuries) { const out = { guardLess: 0, stMax: 0, backCost: 0 };
  for (const j of injuries) for (const [k, v] of Object.entries(INJURIES[j].fight || {})) out[k] += v; return out; }
