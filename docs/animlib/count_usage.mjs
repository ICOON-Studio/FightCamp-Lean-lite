// ANIMLIB1: record 200 bouts of the live card-fight rules (rules_v15.json, LOOKAHEAD v LOOKAHEAD, the four fighters
// round-robin, seeds ANIMLIB1_<i>) and count how often each animation piece of docs/animlib/pieces.csv is called.
// Run from the repo root: node docs/animlib/count_usage.mjs [n=200]  -> docs/animlib/usage.json
// Read-only on the engine (imports it; writes only docs/animlib/usage.json).
import { writeFileSync, readFileSync } from 'node:fs';
import { loadV15 } from '../../proto/mmaduel/engine/v15/content15.mjs';
import { runMatch } from '../../proto/mmaduel/engine/v12/turn.mjs';
import { makeLookahead } from '../../proto/mmaduel/engine/v12/bots.mjs';
import { hashSeed } from '../../proto/mmaduel/engine/rng.mjs';

const N = +(process.argv[2] || 200);
const C = loadV15(undefined, {});
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
// The log's SLOT 'at' names a ground position without TOP / BOTTOM: the top man is tracked from START (posOf) and from each
// successful position change (the card's destination says whether the actor ends on top).
const DEST = Object.fromEntries(JSON.parse(readFileSync(new URL('../../proto/mmaduel/engine/content_v15.json', import.meta.url))).cards.map((c) => [c.id, c.destination_position_on_success]));
const use = {}; const why = {}; const misc = { fizzle: 0, bouts: 0, activations: 0, slots: 0, unmapped: {} };
const add = (id, n = 1, w = '') => { if (!id) return; use[id] = (use[id] || 0) + n; if (w) why[id + ' <- ' + w] = (why[id + ' <- ' + w] || 0) + n; };

const G = { OPEN_GUARD: 'GUARD', CLOSED_GUARD: 'GUARD', HALF_GUARD: 'HALF', SIDE_CONTROL: 'SIDE', MOUNT: 'MOUNT', BACK_CONTROL: 'BACK' };
const split = (at) => { const m = /^(.*)_(TOP|BOTTOM)$/.exec(at || ''); return m ? { g: G[m[1]], side: m[2], base: m[1] } : { g: at, side: null, base: at }; };
const flip = (at) => at === 'KNOCKED_DOWN' ? 'OVER_DOWNED' : at === 'OVER_DOWNED' ? 'KNOCKED_DOWN' : /_TOP$/.test(at) ? at.replace(/_TOP$/, '_BOTTOM') : /_BOTTOM$/.test(at) ? at.replace(/_BOTTOM$/, '_TOP') : at;
const pinned = (g) => g === 'SIDE' || g === 'MOUNT' || g === 'BACK';

function tech(card, at, zone) {
  const s = split(at), st = at === 'STANDING', cl = at === 'CLINCH';
  switch (card) {
    case 'jab': return st ? 'T_jab' : cl ? 'T_cl_lead' : null;
    case 'body_jab': return st ? 'T_body_jab' : cl ? 'T_cl_lead' : null;
    case 'cross': return st ? (zone === 'BODY' ? 'T_cross_body' : 'T_cross_head') : cl ? 'T_cl_rear' : null;
    case 'hook': return st ? (zone === 'BODY' ? 'T_hook_body' : 'T_hook_head') : cl ? 'T_cl_hook' : null;
    case 'teep': case 'intercept_teep': return 'T_teep';
    case 'low_kick': return 'T_low_kick';
    case 'roundhouse': return zone === 'HEAD' ? 'T_kick_head' : 'T_kick_body';
    case 'spinning_back_kick': return 'T_spin_back_kick';
    case 'ground_strike_basic': return { GUARD: 'T_gnp_guard', HALF: 'T_gnp_half', SIDE: 'T_gnp_side', MOUNT: 'T_gnp_mount', BACK: 'T_gnp_back' }[s.g];
    case 'ground_pound': return { HALF: 'T_gnp_heavy_half', SIDE: 'T_gnp_heavy_side', MOUNT: 'T_gnp_heavy_mount' }[s.g];
    case 'shoulder_feint': return cl ? 'T_feint_cl' : 'T_feint';
    case 'step_in': case 'step_in_basic': case 'close_distance': return 'T_step_in';
    case 'reset_distance': case 'step_back': return cl ? 'O_clinch_break' : 'T_step_back';
    case 'pivot_out': return cl ? 'T_pivot_cl' : 'T_pivot';
    case 'cage_cut': return 'T_cage_cut';
    case 'recover_breath': case 'second_wind': return 'L_breath';
    case 'single_leg': return cl ? 'G_single_leg_cl' : 'G_single_leg_st';
    case 'double_leg': return 'G_double_leg';
    case 'clinch_entry': return 'G_clinch_entry';
    case 'bodylock_throw': return 'G_bodylock';
    case 'pull_guard': return cl ? 'G_pull_cl' : 'G_pull_st';
    case 'guard_pass': return at === 'CLOSED_GUARD_TOP' ? 'G_pass_closed' : 'G_pass_open';
    case 'half_guard_pass': return 'G_pass_half';
    case 'side_control_advance': return 'G_side_mount';
    case 'take_the_back': return 'G_take_back';
    case 'close_guard': return 'G_close_guard';
    case 'hip_escape': case 'hip_escape_basic':
      return { OPEN_GUARD_BOTTOM: 'G_close_guard', CLOSED_GUARD_BOTTOM: 'G_open_guard', HALF_GUARD_BOTTOM: 'G_hip_half', SIDE_CONTROL_BOTTOM: 'G_hip_side', MOUNT_BOTTOM: 'G_hip_mount', BACK_CONTROL_BOTTOM: 'G_back_escape' }[at];
    case 'bridge_escape': return 'G_bridge';
    case 'technical_standup': case 'technical_standup_basic': return at === 'KNOCKED_DOWN' ? 'G_getup_kd' : pinned(s.g) ? 'G_standup_pinned' : 'G_standup_guard';
    case 'stand_away': return pinned(s.g) ? 'G_stand_away_pinned' : 'G_stand_away_guard';
    case 'follow_down_basic': return 'G_follow_down';
    case 'scissor_sweep': return 'G_scissor';
    case 'armbar': return at === 'MOUNT_TOP' ? 'G_armbar_mount' : 'G_armbar_guard';
    case 'triangle_choke': return 'G_triangle';
    case 'rear_naked_choke': return 'G_rnc';
  }
  return null; // setups / specials / focus / study: no body piece (the position idle plays)
}
function failPiece(card) {
  return ({ single_leg: 'A_sprawl_deny', double_leg: 'A_sprawl_deny', bodylock_throw: 'A_whizzer_cl', clinch_entry: 'A_frame_circle', pull_guard: 'O_pull_denied',
    guard_pass: 'O_pass_blocked', half_guard_pass: 'O_pass_blocked', side_control_advance: 'O_advance_blocked', take_the_back: 'O_advance_blocked',
    armbar: 'O_sub_released', triangle_choke: 'O_sub_released', rear_naked_choke: 'O_sub_released', hip_escape: 'O_escape_failed', hip_escape_basic: 'O_escape_failed',
    bridge_escape: 'O_escape_failed', close_guard: 'O_escape_failed', technical_standup: 'O_standup_failed', technical_standup_basic: 'O_standup_failed',
    scissor_sweep: 'O_sweep_failed', cage_cut: 'T_pivot', step_back: null })[card];
}
function answer(rc, dpos, zone, vs) {
  const s = split(dpos), up = dpos === 'STANDING' || dpos === 'CLINCH';
  const grap = ['single_leg', 'double_leg', 'bodylock_throw', 'clinch_entry', 'pull_guard', 'cage_cut'].includes(vs);
  const sub = ['armbar', 'triangle_choke', 'rear_naked_choke'].includes(vs);
  const subPiece = () => vs === 'triangle_choke' ? 'A_chin_tuck_triangle' : vs === 'rear_naked_choke' ? (rc === 'chin_tuck' ? 'A_chin_tuck_rnc' : 'A_hand_fight_rnc') : (dpos === 'MOUNT_BOTTOM' ? 'A_arm_def_mount' : 'A_arm_def_guard');
  const groundCover = () => s.g === 'BACK' ? 'A_ground_cover_back' : pinned(s.g) ? 'A_ground_cover_flat' : 'A_ground_cover_guard';
  if (dpos === 'KNOCKED_DOWN' || dpos === 'OVER_DOWNED') return 'A_cover_downed';
  switch (rc) {
    case 'guard': case 'basic_cover': case 'high_guard':
      if (sub) return subPiece();
      if (grap) return dpos === 'CLINCH' ? 'A_whizzer_cl' : vs === 'clinch_entry' || vs === 'cage_cut' ? 'A_frame_circle' : 'A_sprawl_deny';
      if (!up) return s.side === 'BOTTOM' ? groundCover() : 'A_cover_head';
      return zone === 'BODY' ? 'A_cover_body' : 'A_cover_head';
    case 'body_shell': return 'A_cover_body';
    case 'slip': return 'A_slip';
    case 'parry': return zone === 'BODY' ? 'A_parry_body' : 'A_parry_head';
    case 'check_kick': return 'A_check_kick';
    case 'step_out': return 'T_step_back';
    case 'sprawl': return dpos === 'CLINCH' ? 'A_whizzer_cl' : 'A_sprawl_deny';
    case 'underhook_frame': return 'A_underhook_frame';
    case 'frame_and_circle': return 'A_frame_circle';
    case 'intercept_teep': return 'T_teep';
    case 'hip_escape_reaction': return pinned(s.g) ? 'A_hip_react_pinned' : 'A_hip_react_guard';
    case 'ground_cover': return groundCover();
    case 'chin_tuck': case 'arm_defence': return sub ? subPiece() : groundCover();
  }
  return null;
}
const landed = (card, zone, dpos) => {
  const s = split(dpos);
  if (dpos === 'CLINCH') return zone === 'BODY' ? 'O_hit_cl_body' : 'O_hit_cl_head';
  if (card === 'ground_strike_basic' || card === 'ground_pound') return s.g === 'BACK' ? 'O_gnp_hit_back' : pinned(s.g) ? 'O_gnp_hit_flat' : 'O_gnp_hit_guard';
  if (dpos !== 'STANDING') return null;
  if (card === 'jab') return 'O_hit_jab';
  if (card === 'cross') return zone === 'BODY' ? 'O_hit_body_straight' : 'O_hit_cross';
  if (card === 'hook') return zone === 'BODY' ? 'O_hit_body_hook' : 'O_hit_hook';
  if (card === 'body_jab') return 'O_hit_body_straight';
  if (card === 'teep' || card === 'intercept_teep') return 'O_hit_teep';
  if (card === 'low_kick') return 'O_hit_legs';
  if (card === 'roundhouse') return zone === 'HEAD' ? 'O_hit_head_kick' : 'O_hit_body_kick';
  if (card === 'spinning_back_kick') return 'O_hit_body_kick';
  return null;
};
const missPiece = (card) => ['jab', 'cross', 'body_jab'].includes(card) ? 'O_miss_straight' : card === 'hook' ? 'O_miss_hook' : ['roundhouse', 'spinning_back_kick'].includes(card) ? 'O_miss_kick' : ['teep', 'low_kick'].includes(card) ? 'O_miss_teep' : null;
const kdPiece = (card, zone) => zone === 'BODY' || card === 'body_jab' ? 'O_kd_body' : ['hook', 'roundhouse', 'spinning_back_kick'].includes(card) ? 'O_kd_side' : 'O_kd_back';
const idleOf = (at) => ({ STANDING: 'I_stand', CLINCH: 'I_clinch', KNOCKED_DOWN: 'I_downed', OVER_DOWNED: 'I_downed' })[at] ||
  { OPEN_GUARD: 'I_open_guard', CLOSED_GUARD: 'I_closed_guard', HALF_GUARD: 'I_half', SIDE_CONTROL: 'I_side', MOUNT: 'I_mount', BACK_CONTROL: 'I_back' }[split(at).base];

for (let i = 0; i < N; i++) {
  const fa = F[i % 4], fb = F[Math.floor(i / 4) % 4], seed = 'ANIMLIB1_' + i;
  const { st } = runMatch(C, fa, fb, makeLookahead(hashSeed(seed, 'a')), makeLookahead(hashSeed(seed, 'b')), seed, {});
  misc.bouts++;
  const L = st.log; let cur = null; let hurt = false; let top = null; let lastKd = false;
  const full = (at, p) => /^(OPEN_GUARD|CLOSED_GUARD|HALF_GUARD|SIDE_CONTROL|MOUNT|BACK_CONTROL)$/.test(at) ? at + (top === p ? '_TOP' : '_BOTTOM') : at;
  const close = () => {
    if (!cur) return;
    const c = cur;
    if (c.fizzle) { misc.fizzle++; cur = null; lastKd = false; return; }
    const t = tech(c.card, c.at, c.zone);
    if (t) add(t, 1, c.card + '@' + c.at); else if (!/focus|study|read_the_tape|perfect|pressure|longline|rib_tax|ride_clock|chain|chop_down|switch_stance/.test(c.card)) misc.unmapped[c.card + '@' + c.at] = (misc.unmapped[c.card + '@' + c.at] || 0) + 1;
    const dpos = flip(c.at);
    for (const r of c.reacts) add(answer(r.card, dpos, c.zone, c.card), 1, r.card + ' v ' + c.card);
    if (c.failed) add(failPiece(c.card), 1, c.card + ' FAILED');
    if (c.miss) add(missPiece(c.card), 1, c.card + ' miss');
    for (const ct of c.contests) {
      if (ct.res === 'FULL') {
        const o = { slip: missPiece(c.card), parry: 'O_parried', check_kick: 'O_check_impact', step_out: 'O_miss_kick', ground_cover: 'O_gnp_blocked', body_shell: 'O_block_body', high_guard: c.zone === 'BODY' ? 'O_block_body' : 'O_block_head' }[ct.card];
        add(o, 1, ct.card + ' FULL v ' + c.card);
      } else if (ct.res === 'PARTIAL') add(dpos === 'STANDING' ? (c.zone === 'BODY' ? 'O_block_body' : 'O_block_head') : !['STANDING', 'CLINCH'].includes(dpos) ? 'O_gnp_blocked' : null, 1, ct.card + ' PARTIAL');
    }
    if (c.soak && !c.dmg) add(!['STANDING', 'CLINCH'].includes(dpos) ? 'O_gnp_blocked' : c.zone === 'BODY' ? 'O_block_body' : 'O_block_head', 1, 'guard soak');
    if (c.dmg) add(landed(c.card, c.zone, dpos), 1, c.card + ' landed');
    if (c.crit) { add('O_rocked', 1, 'crit'); hurt = true; }
    if (c.kd) { add(kdPiece(c.card, c.zone), 1, 'knockdown'); add('G_getup_kd', 1, 'get up after a knockdown'); lastKd = true; hurt = true; } else lastKd = false;
    cur = null;
  };
  for (const e of L) {
    switch (e.t) {
      case 'START': close(); misc.activations++;
        if (/_TOP$/.test(e.at)) top = e.p; else if (/_BOTTOM$/.test(e.at)) top = 1 - e.p;
        add(idleOf(e.at), 1, 'activation');
        if (e.at === 'STANDING') { add('I_loc_side', 1, 'standing wait'); if (e.cage) add('I_cage', 1, 'cage'); }
        if (e.fat >= 3 || e.sta <= 3) add('L_tired', 1, 'tired');
        if (hurt) add('L_hurt', 1, 'hurt this round');
        if (e.limp) add('L_limp', 1, 'limping');
        break;
      case 'SLOT': close(); misc.slots++; cur = { p: e.p, card: e.card, at: full(e.at, e.p), zone: e.zone, reacts: [], contests: [] }; break;
      case 'CONTROL_OK': case 'PROGRESS': {
        if (!cur) break;
        const d = DEST[cur.card]; const to = typeof d === 'object' && d ? d[cur.at] : d;
        if (typeof to === 'string' && /_TOP$/.test(to)) top = cur.p; else if (typeof to === 'string' && /_BOTTOM$/.test(to)) top = 1 - cur.p;
        break; }
      case 'FIZZLE': if (cur) cur.fizzle = true; break;
      case 'REACT': if (cur) cur.reacts.push({ card: e.card }); break;
      case 'CONTEST': if (cur) cur.contests.push({ card: e.card, res: e.res }); break;
      case 'GUARD_SOAK': if (cur) cur.soak = true; break;
      case 'DMG': if (cur) cur.dmg = true; break;
      case 'MISS': if (cur) cur.miss = true; break;
      case 'CRIT': if (cur) cur.crit = true; break;
      case 'KNOCKDOWN': if (cur) cur.kd = true; break;
      case 'FAILED': if (cur) cur.failed = true; break;
      case 'CLINCH_BREAK': add('O_clinch_break', 1, 'clinch break'); break;
      case 'KD_RETREAT': add('I_loc_fwd', 1, 'walk to neutral'); break;
      case 'REF_STANDUP': add('R_ref_standup', 1, 'ref stand-up'); break;
      case 'ROUND_END': close(); add('R_bell', 1, 'bell'); hurt = false; break;
      case 'END': close(); break;
      case 'OVER': close();
        if (e.method === 'KO') { add('O_ko_limp', 1, 'KO'); add('R_ref_stop', 1, 'KO'); if (lastKd) add('G_getup_kd', -1, 'no get-up: KO'); }
        if (e.method === 'TKO_BODY' || e.method === 'TKO_LEGS') { add('O_kd_body', 1, e.method); add('R_ref_stop', 1, e.method); }
        if (e.method === 'SUBMISSION') add('R_tap', 1, 'sub');
        if (e.method === 'DECISION') add('R_decision', 1, 'decision');
        add('R_win', 1, 'winner');
        break;
    }
  }
  close();
  add('R_round_start', (L.filter((e) => e.t === 'ROUND_END').length) + 1, 'rounds');
}
writeFileSync(new URL('./usage.json', import.meta.url), JSON.stringify({ rules: 'rules_v15.json (content_v15.json)', bots: 'LOOKAHEAD v LOOKAHEAD', fighters: F, seeds: 'ANIMLIB1_0..' + (N - 1), misc, use, why }, null, 1));
console.log('bouts', misc.bouts, 'activations', misc.activations, 'slots', misc.slots, 'fizzle', misc.fizzle, 'pieces called', Object.keys(use).length, 'unmapped', JSON.stringify(misc.unmapped));
