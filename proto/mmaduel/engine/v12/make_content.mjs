// MMACORE3: builds content_v12.json from content_v11.json + the v1.2 patch (sections 1-9). Run: node v12/make_content.mjs
// Every card gets the patch's fields (2): source_positions, legal_ranges, control_side, destination_position_on_success /
// _on_failure, attack_family, response_tags, requires_status, applies_status, effect_id, cost_ap, cost_stamina, cost_momentum.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const v11 = JSON.parse(readFileSync(join(HERE, '..', 'content_v11.json'), 'utf8'));
const G = ['OPEN_GUARD', 'CLOSED_GUARD', 'HALF_GUARD', 'SIDE_CONTROL', 'MOUNT', 'BACK_CONTROL'];
const TOP = G.map((g) => g + '_TOP'), BOT = G.map((g) => g + '_BOTTOM');
const STAND = ['STANDING', 'CLINCH'];
const PUNCH = { HEAD: 'HIGH_PUNCH', BODY: 'BODY_PUNCH' }, KICK = { HEAD: 'HIGH_KICK', BODY: 'BODY_KICK', LEGS: 'LOW_KICK' };
const famMap = (fam, zones) => Object.fromEntries(zones.map((z) => [z, fam === 'PUNCH' ? PUNCH[z] : fam === 'KICK' ? KICK[z] : 'GROUND_STRIKE']));

// --- v11 cards rewritten with exact positions (patch 2, 11) ------------------------------------------------------------
const EXACT = {
  // standing strikes: STANDING or CLINCH (the clinch is CLOSE range); hook CLOSE only
  jab: { src: STAND }, cross: { src: STAND }, hook: { src: STAND }, body_jab: { src: STAND },
  low_kick: { src: ['STANDING'] }, teep: { src: ['STANDING'], cage_push: 1 }, roundhouse: { src: ['STANDING'] }, spinning_back_kick: { src: ['STANDING'] },
  ground_pound: { src: ['HALF_GUARD_TOP', 'SIDE_CONTROL_TOP', 'MOUNT_TOP'] },
  shoulder_feint: { src: STAND }, focus: { src: ['STANDING', 'CLINCH', ...TOP, ...BOT] },
  step_in: { src: ['STANDING'] },
  reset_distance: { src: ['STANDING'], retreat: true, why: 'H5: no longer leaves the clinch for free (the clinch is left by the contested Step Back)' },
  recover_breath: { src: ['STANDING', 'CLINCH', ...TOP, ...BOT, 'KNOCKED_DOWN', 'OVER_DOWNED'] },
  single_leg: { src: STAND, dst: 'OPEN_GUARD_TOP' }, double_leg: { src: ['STANDING'], dst: 'OPEN_GUARD_TOP' },
  clinch_entry: { src: ['STANDING'], dst: 'CLINCH' }, bodylock_throw: { src: ['CLINCH'], dst: 'HALF_GUARD_TOP' },
  pull_guard: { src: STAND, dst: 'CLOSED_GUARD_BOTTOM' },
  guard_pass: { src: ['OPEN_GUARD_TOP', 'CLOSED_GUARD_TOP'], dst: 'HALF_GUARD_TOP' },
  half_guard_pass: { src: ['HALF_GUARD_TOP'], dst: 'SIDE_CONTROL_TOP' },
  side_control_advance: { src: ['SIDE_CONTROL_TOP'], dst: 'MOUNT_TOP', name: 'Mount Advance' },
  close_guard: { src: ['OPEN_GUARD_BOTTOM'], dst: 'CLOSED_GUARD_BOTTOM' },
  armbar: { src: ['CLOSED_GUARD_BOTTOM', 'MOUNT_TOP'], fam: 'ARM_SUB' },
  triangle_choke: { src: ['CLOSED_GUARD_BOTTOM'], fam: 'NECK_SUB' },
  hip_escape: { src: ['HALF_GUARD_BOTTOM', 'SIDE_CONTROL_BOTTOM', 'MOUNT_BOTTOM', 'BACK_CONTROL_BOTTOM'],
    dst: { HALF_GUARD_BOTTOM: 'OPEN_GUARD_BOTTOM', SIDE_CONTROL_BOTTOM: 'HALF_GUARD_BOTTOM', MOUNT_BOTTOM: 'HALF_GUARD_BOTTOM', BACK_CONTROL_BOTTOM: 'SIDE_CONTROL_BOTTOM' } },
  bridge_escape: { src: ['MOUNT_BOTTOM'], dst: 'CLOSED_GUARD_TOP' },
  technical_standup: { src: ['KNOCKED_DOWN', 'OPEN_GUARD_BOTTOM', 'CLOSED_GUARD_BOTTOM', 'HALF_GUARD_BOTTOM'], dst: 'STANDING' },
  follow_down: null, reset_distance_flex: null, // follow-down is a basic action in v1.2 (6.2); the flex reset was a v11x diagnostic
};
// --- reactions: what each answers (patch 4), as a strength modifier per attack family (0 = its own family) -------------
const ANSWERS = {
  high_guard: { HIGH_PUNCH: 0, HIGH_KICK: 0, BODY_PUNCH: -2, BODY_KICK: -2, LOW_KICK: -3 },
  slip: { HIGH_PUNCH: 0 }, parry: { HIGH_PUNCH: 0, BODY_PUNCH: -1 },
  check_kick: { LOW_KICK: 0, BODY_KICK: -2 }, sprawl: { TAKEDOWN: 0 },
  underhook_frame: { CLINCH_ENTRY: 0, PUSH: 0, TAKEDOWN: -1 },
  frame_and_circle: { CLINCH_ENTRY: 0, TAKEDOWN: 0, PUSH: 0 }, intercept_teep: { CLINCH_ENTRY: 0, TAKEDOWN: 0 },
  hip_escape_reaction: { POSITION_ADVANCE: 0, ARM_SUB: -1, NECK_SUB: -1, GROUND_STRIKE: -2 },
};
const RX_SRC = { hip_escape_reaction: [...BOT, 'KNOCKED_DOWN'], intercept_teep: ['STANDING'] };
const out = [];
for (const c0 of v11.cards) {
  if (EXACT[c0.id] === null) continue;
  const c = { ...c0 }, e = EXACT[c0.id] || {};
  delete c.positions; delete c.side; delete c.map; delete c.to; delete c.ap; delete c.sta;
  if (e.name) c.name = e.name;
  c.source_positions = c0.kind === 'REACTION' ? (RX_SRC[c0.id] || STAND) : (e.src || ['STANDING', 'CLINCH', ...TOP, ...BOT]);
  c.legal_ranges = c0.ranges; delete c.ranges;
  c.control_side = sideOf(c.source_positions);
  c.destination_position_on_success = e.dst || 'no_change';
  c.destination_position_on_failure = 'no_change';
  c.attack_family = c0.kind === 'STRIKE' ? famMap(c0.family, c0.zones) : c0.kind === 'FEINT' ? 'FEINT'
    : e.fam || { TAKEDOWN: c0.id === 'bodylock_throw' ? 'CLINCH_ENTRY' : 'TAKEDOWN', CLINCH: 'CLINCH_ENTRY', PULL_GUARD: 'CLINCH_ENTRY', GROUND: 'POSITION_ADVANCE' }[c0.kind] || null;
  if (c0.tell !== 'ATTACK') c.attack_family = null;
  c.response_tags = c0.kind === 'REACTION' ? Object.keys(ANSWERS[c0.id]) : [];
  if (c0.kind === 'REACTION') c.reaction = { ...c0.reaction, answers: ANSWERS[c0.id] };
  if (c0.id === 'frame_and_circle') c.retreat = true;
  if (e.retreat) c.retreat = true;
  if (e.cage_push) c.cage_push = e.cage_push;
  c.requires_status = []; c.applies_status = c0.id === 'low_kick' ? ['LIMPING'] : e.cage_push ? ['CAGE_PRESSURE'] : [];
  c.effect_id = c0.effect_id || null;
  c.cost_ap = c0.ap; c.cost_stamina = c0.sta; c.cost_momentum = 0; // reactions: 0 stamina (v1.1 4.3, patch 4 rule 5)
  if (e.why) c.src = c0.src + '; v12 ' + e.why;
  out.push(c);
}
function sideOf(src) {
  const t = src.some((p) => p.endsWith('_TOP')), b = src.some((p) => p.endsWith('_BOTTOM') || p === 'KNOCKED_DOWN');
  const s = src.some((p) => p === 'STANDING' || p === 'CLINCH' || p === 'OVER_DOWNED');
  return s && !t && !b ? 'STANDING' : t && !b && !s ? 'TOP' : b && !t && !s ? 'BOTTOM' : 'EITHER';
}
// --- new content (DEFINED by MMACORE3 from the patch) -------------------------------------------------------------------
const base = { rarity: 'COMMON', cd: 0, legal_ranges: [], zones: [], hit_bonus: 0, crit_bonus: 0, dmg: 0, tags: [], requires_status: [], applies_status: [], effect_id: null, cost_momentum: 0, destination_position_on_failure: 'no_change', response_tags: [], attack_family: null, destination_position_on_success: 'no_change' };
const rx = (id, name, kind, stat, strength, answers, src, extra = {}) => ({ ...base, id, name, kind: 'REACTION', type: 'REACTION', family: 'REACTION', tell: 'NO_ATTACK', timing: 'STANDARD',
  source_positions: src, control_side: sideOf(src), cost_ap: 0, cost_stamina: 0, response_tags: Object.keys(answers),
  reaction: { kind, stat, strength, vs: [], answers, ...extra }, src: 'DEFINED (v1.2 4)' });
const NEW = [
  // basic actions (patch 1.1) - rules-level, never in a deck, once each per activation
  { ...base, id: 'step_in_basic', name: 'Step In (basic)', basic: true, kind: 'MOVE', type: 'MOVEMENT', family: 'MOVEMENT', dir: 'CLOSER', tell: 'NO_ATTACK', timing: 'STANDARD', source_positions: ['STANDING'], legal_ranges: ['LONG'], control_side: 'STANDING', cost_ap: 1, cost_stamina: 0, src: 'BASIC (1.1): LONG -> MID' },
  { ...base, id: 'close_distance', name: 'Close Distance', basic: true, kind: 'MOVE', type: 'MOVEMENT', family: 'MOVEMENT', dir: 'CLOSER', tell: 'NO_ATTACK', timing: 'STANDARD', source_positions: ['STANDING'], legal_ranges: ['MID'], control_side: 'STANDING', cost_ap: 1, cost_stamina: 1, src: 'BASIC (1.1): MID -> CLOSE' },
  { ...base, id: 'technical_standup_basic', name: 'Technical Stand-Up (basic)', basic: true, kind: 'STANDUP', type: 'GRAPPLE', family: 'ESCAPE', tell: 'NO_ATTACK', timing: 'STANDARD', control: 1, source_positions: ['KNOCKED_DOWN', ...BOT], control_side: 'BOTTOM', destination_position_on_success: 'STANDING', cost_ap: 1, cost_stamina: 1, src: 'BASIC (1.1): contested; success = standing at CLOSE' },
  { ...base, id: 'hip_escape_basic', name: 'Hip Escape (basic)', basic: true, kind: 'ESCAPE', type: 'GRAPPLE', family: 'ESCAPE', tell: 'NO_ATTACK', timing: 'STANDARD', control: 1, source_positions: BOT, control_side: 'BOTTOM',
    destination_position_on_success: { OPEN_GUARD_BOTTOM: 'CLOSED_GUARD_BOTTOM', CLOSED_GUARD_BOTTOM: 'OPEN_GUARD_BOTTOM', HALF_GUARD_BOTTOM: 'OPEN_GUARD_BOTTOM', SIDE_CONTROL_BOTTOM: 'HALF_GUARD_BOTTOM', MOUNT_BOTTOM: 'HALF_GUARD_BOTTOM', BACK_CONTROL_BOTTOM: 'SIDE_CONTROL_BOTTOM' }, cost_ap: 1, cost_stamina: 1, src: 'BASIC (1.1): the 2.1 bottom edge from each node' },
  { ...base, id: 'ground_strike_basic', name: 'Basic Ground Strike', basic: true, kind: 'STRIKE', type: 'STRIKE', family: 'GROUND_STRIKE', tell: 'ATTACK', timing: 'FAST', zones: ['HEAD'], dmg: 2, hit_bonus: 0, crit_bonus: 0, source_positions: TOP, control_side: 'TOP', attack_family: { HEAD: 'GROUND_STRIKE' }, cost_ap: 1, cost_stamina: 1, src: 'BASIC (1.1): low damage (2; 1 for Power 2), answered by ground defence' },
  { ...rx('basic_cover', 'Basic Cover', 'COVER', null, 0, Object.fromEntries(['HIGH_PUNCH', 'BODY_PUNCH', 'HIGH_KICK', 'BODY_KICK', 'LOW_KICK', 'TAKEDOWN', 'CLINCH_ENTRY', 'PUSH', 'GROUND_STRIKE', 'POSITION_ADVANCE', 'ARM_SUB', 'NECK_SUB', 'LEG_SUB'].map((f) => [f, 0])),
    ['STANDING', 'CLINCH', 'KNOCKED_DOWN', 'OVER_DOWNED', ...TOP, ...BOT], { block: 1, partial: 1 }), basic: true, src: 'BASIC (1.1, 4 rule 1): weak universal reaction, strength 0, blocks 1 (+Defense bonus); the reaction token, no card' },
  // basic actions the patch's six leave out (Patch holes P1, P2) - DEFINED
  { ...base, id: 'step_back', name: 'Step Back', basic: true, kind: 'MOVE', type: 'MOVEMENT', family: 'MOVEMENT', dir: 'AWAY', retreat: true, clinch_break: 1, tell: 'NO_ATTACK', timing: 'STANDARD', source_positions: ['STANDING', 'CLINCH'], legal_ranges: ['CLOSE'], control_side: 'STANDING', cost_ap: 1, cost_stamina: 0, src: 'DEFINED BASIC (P1): CLOSE -> MID; from the clinch a contested break (control 1, Wrestling) to CLOSE' },
  { ...base, id: 'pivot_out', name: 'Pivot Out', basic: true, kind: 'MOVE', type: 'MOVEMENT', family: 'MOVEMENT', tell: 'NO_ATTACK', timing: 'STANDARD', effect_id: 'PIVOT_OUT', requires_status: ['CAGE_PRESSURE'], source_positions: STAND, control_side: 'STANDING', cost_ap: 1, cost_stamina: 1, src: 'DEFINED BASIC (7): the cage escape every fighter has; clears CAGE_PRESSURE on himself' },
  { ...base, id: 'follow_down_basic', name: 'Follow Down', basic: true, kind: 'FOLLOW', type: 'GRAPPLE', family: 'GRAPPLE', tell: 'ATTACK', timing: 'STANDARD', control: 2, source_positions: ['OVER_DOWNED'], control_side: 'STANDING', destination_position_on_success: 'OPEN_GUARD_TOP', attack_family: 'POSITION_ADVANCE', cost_ap: 1, cost_stamina: 1, src: 'DEFINED BASIC (6.2 "add a follow-down decision"): contested, control 2 (Grappling)' },
  // reactions (4)
  rx('body_shell', 'Body Shell', 'BLOCK', 'defense', 3, { BODY_PUNCH: 0, BODY_KICK: 0 }, STAND, { block: 3, partial: 2 }),
  { ...rx('step_out', 'Step-Out', 'EVADE', 'speed', 2, { BODY_KICK: 0, HIGH_KICK: 0, LOW_KICK: -1 }, ['STANDING'], { partial: 1 }), retreat: true },
  rx('ground_cover', 'Ground Cover', 'BLOCK', 'defense', 3, { GROUND_STRIKE: 0 }, BOT, { block: 3, partial: 2 }),
  rx('chin_tuck', 'Chin Tuck', 'GROUND_ESCAPE', 'grappling', 3, { NECK_SUB: 0, ARM_SUB: -2 }, [...TOP, ...BOT]),
  rx('arm_defence', 'Hide the Arm', 'GROUND_ESCAPE', 'grappling', 3, { ARM_SUB: 0, NECK_SUB: -2 }, [...TOP, ...BOT]),
  // ground routes (2.3)
  { ...base, id: 'take_the_back', name: 'Take the Back', kind: 'GROUND', type: 'GRAPPLE', family: 'GRAPPLE', tell: 'ATTACK', timing: 'STANDARD', control: 2, source_positions: ['MOUNT_TOP'], control_side: 'TOP', destination_position_on_success: 'BACK_CONTROL_TOP', attack_family: 'POSITION_ADVANCE', cost_ap: 2, cost_stamina: 2, src: 'DEFINED (2.1, 2.3 BJJ back-take edge)' },
  { ...base, id: 'rear_naked_choke', name: 'Rear Naked Choke', kind: 'SUB', type: 'GRAPPLE', family: 'GRAPPLE', tell: 'ATTACK', timing: 'STANDARD', control: 3, progress: 1, sub: 'NECK', source_positions: ['BACK_CONTROL_TOP'], control_side: 'TOP', attack_family: 'NECK_SUB', cost_ap: 2, cost_stamina: 3, src: 'DEFINED (2.2): BACK_CONTROL_TOP only' },
  { ...base, id: 'scissor_sweep', name: 'Scissor Sweep', kind: 'GROUND', sweep: true, type: 'GRAPPLE', family: 'GRAPPLE', tell: 'ATTACK', timing: 'STANDARD', control: 2, source_positions: ['CLOSED_GUARD_BOTTOM'], control_side: 'BOTTOM', destination_position_on_success: 'MOUNT_TOP', attack_family: 'POSITION_ADVANCE', cost_ap: 2, cost_stamina: 2, src: 'DEFINED (2.3 BJJ: a sweep that reaches a top route)' },
  { ...base, id: 'stand_away', name: 'Stand Away', kind: 'DISENGAGE', type: 'GRAPPLE', family: 'GRAPPLE', tell: 'NO_ATTACK', timing: 'STANDARD', source_positions: TOP, control_side: 'TOP', destination_position_on_success: 'STANDING', cost_ap: 1, cost_stamina: 0, src: 'DEFINED (2.3 Wrestler: a legal disengage choice): uncontested, both up at CLOSE' },
  // cage and momentum (7)
  { ...base, id: 'cage_cut', name: 'Cage Cut', kind: 'CAGE', type: 'MOVEMENT', family: 'MOVEMENT', tell: 'ATTACK', timing: 'STANDARD', control: 2, source_positions: ['STANDING'], legal_ranges: ['MID', 'CLOSE'], control_side: 'STANDING', attack_family: 'PUSH', applies_status: ['CAGE_PRESSURE'], cost_ap: 1, cost_stamina: 1, src: 'DEFINED (7): contested (Speed + Power v Speed + Defense); success = CLOSE and +1 CAGE_PRESSURE on the opponent' },
  { ...base, id: 'pressure_burst', name: 'Pressure Burst', rarity: 'UNCOMMON', kind: 'MOMENTUM', type: 'SETUP', family: 'SETUP', tell: 'NO_ATTACK', timing: 'STANDARD', once_act: true, effect_id: 'PRESSURE_BURST', amount: 2, source_positions: ['STANDING', 'CLINCH', ...TOP], control_side: 'EITHER', cost_ap: 0, cost_stamina: 0, cost_momentum: 1, src: 'DEFINED (7): spend 1 Momentum; the next strike this activation +2 hit score, once; 0 AP, one slot' },
  { ...base, id: 'chain_drive', name: 'Chain Drive', rarity: 'UNCOMMON', kind: 'MOMENTUM', type: 'SETUP', family: 'SETUP', tell: 'NO_ATTACK', timing: 'STANDARD', once_act: true, effect_id: 'CHAIN_DRIVE', amount: 2, source_positions: ['STANDING', 'CLINCH', ...TOP], control_side: 'EITHER', cost_ap: 0, cost_stamina: 0, cost_momentum: 1, src: 'DEFINED (7): spend 1 Momentum; the next takedown or positional advance this activation +2 control, once; 0 AP, one slot' },
];
for (const c of NEW) { c.control_side = c.control_side || sideOf(c.source_positions); out.push(c); }
const core = ['jab', 'cross', 'high_guard', 'slip', 'reset_distance', 'step_in', 'sprawl', 'recover_breath'];
const decks = {
  fighter_pressure_boxer: [...core, 'hook', 'body_jab', 'shoulder_feint', 'focus', 'parry', 'hook', 'body_jab', 'jab', 'cross', 'teep', 'body_shell', 'underhook_frame', 'pressure_burst', 'cage_cut', 'ground_cover'],
  fighter_kickboxer: [...core, 'low_kick', 'roundhouse', 'teep', 'spinning_back_kick', 'check_kick', 'teep', 'low_kick', 'roundhouse', 'focus', 'shoulder_feint', 'step_out', 'underhook_frame', 'pressure_burst', 'ground_cover'],
  fighter_chain_wrestler: [...core, 'single_leg', 'double_leg', 'clinch_entry', 'guard_pass', 'ground_pound', 'half_guard_pass', 'single_leg', 'double_leg', 'bodylock_throw', 'side_control_advance', 'ground_pound', 'arm_defence', 'chain_drive', 'stand_away', 'cage_cut', 'chin_tuck'],
  fighter_bjj_technician: [...core, 'clinch_entry', 'single_leg', 'pull_guard', 'armbar', 'hip_escape', 'pull_guard', 'scissor_sweep', 'triangle_choke', 'armbar', 'guard_pass', 'triangle_choke', 'hip_escape_reaction', 'close_guard', 'take_the_back', 'rear_naked_choke'],
};
const res = {
  schema_version: 2, rules_version: '1.2.0-mmacore3',
  note: 'MMA Duel v1.2 content (MMACORE3), generated by v12/make_content.mjs from content_v11.json + the v1.2 content repair patch. Positions are fighter-relative and exact (patch 2): STANDING, CLINCH, KNOCKED_DOWN, OVER_DOWNED and the twelve paired ground states. Reactions cost 0 stamina (the one authoritative value, v1.1 4.3). basic:true = a rules-level action, never in a deck.',
  fighters: v11.fighters, decks: { v12: decks }, cards: out,
};
writeFileSync(join(HERE, '..', 'content_v12.json'), JSON.stringify(res, null, 1));
console.log('content_v12.json:', out.length, 'cards;', Object.entries(decks).map(([f, d]) => f + ' ' + d.length).join(', '));
