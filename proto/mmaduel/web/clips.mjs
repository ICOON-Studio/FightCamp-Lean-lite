// MMAART1 (S607) - THE TABLE: every card of the rules (content_v14 / content_v15, by id) -> what the rendered men play for it,
// and its painting. Owner S607: "will you add normal assets we have on this ?" The men, the paintings and the sounds are the old
// fight page's own (proto/twohands/img/anim, img/layers, img/cards_b, snd/), served at /img and /snd by the page server.
// A clip entry is one of:
//   { strike: fam | { HEAD: fam, BODY: fam } }  his strike: <colour>_<fam>_<landed|blocked|missed|slipped|rolled>[_r<d>]
//   { run: name }                                a one-off run: <colour>_<name>[_r<d>] (feint, step in, back off, circle out, clinch)
//   { answer: kind }                             the defender's answer to a strike: blockhigh | blocklow | zone (by the strike's zone) | slip | check
//   { hold: why }                                no honest clip: the men keep their guard and the page's effect icons tell it (a gap: see GAPS)
//   { ground: why }                              a card of the ground: the mat seen from above plays it (stage_mat.mjs), no rendered men
// The check (check_web.mjs) proves every card id of both rule sets has an entry and every run named exists in img/anim/frames.json.
export const ASSET = typeof location !== 'undefined' && /^\/proto\//.test(location.pathname) ? '/proto/twohands/' : '/';   // the 8796 repo server or the 8797 page server / the online copy
export const RANGE_D = { LONG: 3, MID: 2, CLOSE: 1 };
const S = (strike) => ({ strike }), R = (run) => ({ run }), A = (answer) => ({ answer }), H = (hold) => ({ hold }), G = (ground) => ({ ground });
export const CLIPS = {
  // strikes standing
  jab: S('jab'), cross: S({ HEAD: 'cross', BODY: 'body_cross' }), hook: S({ HEAD: 'lead_hook', BODY: 'body_hook' }), body_jab: S('body_jab'),
  teep: S('teep'), low_kick: S('low_kick'),
  roundhouse: H('no head or body kick is rendered'), spinning_back_kick: H('no spinning back kick is rendered'),
  // feints, steps, the cage
  shoulder_feint: R('feint'), step_in: R('step_in'), step_in_basic: R('step_in'), close_distance: R('step_in'), cage_cut: R('step_in'),
  reset_distance: R('back_off'), step_back: R('back_off'), pivot_out: R('circle_out'),
  // set-ups and breath: no technique, the men hold their guard (honest: nothing is thrown)
  focus: H('a set-up: nothing is thrown'), recover_breath: H('breath: nothing is thrown'), breathe_basic: H('breath: nothing is thrown'), study_him: H('a set-up: nothing is thrown'),
  second_wind: H('a set-up'), read_the_tape: H('a set-up'), perfect_window: H('a set-up'), pressure_wave: H('a set-up'), perfect_read: H('a set-up'),
  longline_trap: H('a set-up'), rib_tax: H('a set-up'), ride_clock: H('a set-up'), chain_lock: H('a set-up'), chop_down: H('a set-up'),
  switch_stance: H('no stance switch is rendered'), pressure_burst: H('momentum: nothing is thrown'), chain_drive: H('momentum: nothing is thrown'),
  // answers (his turn): played with the strike they meet
  high_guard: A('blockhigh'), chin_tuck: A('blockhigh'), parry: A('blockhigh'), basic_cover: A('zone'), body_shell: A('blocklow'),
  slip: A('slip'), check_kick: A('check'), step_out: R('back_off'), frame_and_circle: R('circle_out'),
  guard: A('zone'), guard_head: A('blockhigh'), guard_body: A('blocklow'), guard_legs: A('check'),
  intercept_teep: H('no teep counter is rendered'), sprawl: H('no sprawl is rendered'), underhook_frame: H('no underhook frame is rendered'),
  // grappling standing
  clinch_entry: R('clinch'),
  single_leg: H('no takedown shot is rendered'), double_leg: H('no takedown shot is rendered'), bodylock_throw: H('no throw is rendered'),
  pull_guard: H('no guard pull is rendered'), stand_away: R('back_off'),
  // the ground (the mat from above)
  ground_pound: G('ground punch'), ground_strike_basic: G('ground punch'), guard_pass: G('pass'), half_guard_pass: G('pass'), side_control_advance: G('advance'),
  close_guard: G('guard'), armbar: G('submission'), triangle_choke: G('submission'), rear_naked_choke: G('submission'), take_the_back: G('back take'),
  scissor_sweep: G('sweep'), hip_escape: G('escape'), bridge_escape: G('escape'), hip_escape_basic: G('escape'), hip_escape_reaction: G('escape'),
  // TOURNEY1 (TEST 1.6): the always-there basics play the clip of the card they are made from
  long_jab_w: S('jab'), short_knee: S('teep'),   // FIVEFIX1 TEST 1.7 (no knee clip yet: the teep stands in)
  basic_jab: S('jab'), basic_shot: H('no takedown shot is rendered'), basic_stand_away: R('back_off'), basic_pass: G('pass'), basic_upkick: G('ground punch'),
  technical_standup: G('stand-up'), technical_standup_basic: G('stand-up'), follow_down_basic: G('follow down'), ground_cover: G('cover'), arm_defence: G('cover'),
};
// The gaps for a later render job (one line each, plain words).
export const GAPS = ['head kick (roundhouse, both sides, three ranges)', 'body kick (roundhouse to the body)', 'spinning back kick', 'knee and elbow (the kickboxing / MMA decks)',
  'takedown shots: single leg, double leg; the body lock throw; the sprawl', 'guard pull', 'teep counter (intercept teep)', 'underhook frame', 'stance switch',
  'the ground from the side (only the mat from above exists)', 'a knockdown after a kick (the old knockdown clip stands in)'];
// The answer kind the defender's card plays against a strike in a zone ('zone' = by where it goes).
export const answerKind = (cardId, zone) => { const e = CLIPS[cardId]; if (!e || !e.answer) return null; return e.answer === 'zone' ? (zone === 'BODY' ? 'blocklow' : zone === 'LEGS' ? 'check' : 'blockhigh') : e.answer; };
export const famOf = (cardId, zone) => { const e = CLIPS[cardId]; if (!e || !e.strike) return null; return typeof e.strike === 'string' ? e.strike : e.strike[zone] || e.strike.HEAD || null; };
// Every run base a card can play (for the check): strikes with landed / blocked / missed at Long, a run, the knockdown runs.
export function runsNamed(cardId) {
  const e = CLIPS[cardId]; if (!e) return [];
  const out = [];
  if (e.strike) for (const f of new Set(typeof e.strike === 'string' ? [e.strike] : Object.values(e.strike))) for (const c of ['blue', 'red']) for (const o of ['landed', 'blocked', 'missed']) out.push(c + '_' + f + '_' + o);
  if (e.run) for (const c of ['blue', 'red']) out.push(c + '_' + (e.run === 'back_off' ? 'back_off_r3' : e.run === 'step_in' ? 'step_in_r2' : e.run));
  if (e.answer === 'check') out.push('blue_check', 'red_check');
  return out;
}
export const ALWAYS = ['blue_guard_bob', 'blue_guard_bob_r1', 'blue_guard_bob_r2', 'blue_knockdown', 'red_knockdown', 'blue_clinch', 'red_clinch'];

// IDLEFIX1 (S608, his "bothe fighters start to have shaky legs and their movement becomes erratic"): THE WAITING PICTURE is
// one continuous run - at Long and Mid the LIVEGUARD6 take (wait_lg / wait_lg_r2: both men on their own 20 s chains, hops,
// a side step, feints in and out, played in order at its own picture times and looped; the .exe plays the same take, one
// man a layer, Fight4LifeTake.gd). The Mid take was rendered 47 px to the right of the guard pictures the clips start and
// end on: slid back by m (metres on the ring axis). Close keeps the guard bob (no take there), 0-4-0.
export const WAIT_TAKE = { 3: { run: 'wait_lg', m: 0 }, 2: { run: 'wait_lg_r2', m: -0.308 } };
export const BOB = [0, 1, 2, 3, 4, 3, 2, 1], BOB_MS = 130;
// what the stage shows while nobody acts at range d: { run, files, m, take: offs | null }
export function waitPlan(ANIM, d) {
  const w = WAIT_TAKE[d], t = w && ANIM && ANIM[w.run];
  if (t && t.files.length > 1 && t.offs) return { run: w.run, files: t.files, m: w.m, take: t.offs, loop: t.offs[t.offs.length - 1] - t.offs[0] + (t.offs[1] - t.offs[0]) };
  const n = d <= 2 ? 'blue_guard_bob_r' + d : 'blue_guard_bob', r = (ANIM && (ANIM[n] || ANIM.blue_guard_bob)) || null;
  return r ? { run: ANIM[n] ? n : 'blue_guard_bob', files: r.files, m: 0, take: null } : null;
}
// the take's HOME pictures (both men within 5 px of where the take starts, the guard spot the clips start from; docs/idlefix1:
// the take walks them up to 0.33 m apart and back for seconds at a time). A clip that starts while they are off home: the take's
// own pictures walk them home first, the shorter way (on or back), at most WALK_N pictures in WALK_MS each (the .exe: SETTLE_S 0.4 s).
export const WAIT_HOME = [[0, 9], [11, 11], [99, 100], [116, 121], [131, 137], [140, 141], [229, 241]], WALK_N = 12, WALK_MS = 33;
const isHome = (k) => WAIT_HOME.some(([a, b]) => k >= a && k <= b);
export function waitHomePath(P, k) {
  if (!P || !P.take || k == null || isHome(k)) return [];
  const n = P.files.length; let f = 1, b = 1;
  while (f < n && !isHome((k + f) % n)) f++;
  while (b < n && !isHome((k - b + n) % n)) b++;
  const dir = f <= b ? 1 : -1, len = Math.min(f, b), steps = Math.min(WALK_N, len), out = [];
  for (let s = 1; s <= steps; s++) out.push((k + dir * Math.round((s * len) / steps) + n) % n);
  return out;
}
// the picture of the plan ms after it started: the take by its own times (looped), the bob by its 0-4-0 steps
export function waitFrame(P, ms) {
  if (!P.take) return BOB[Math.floor(ms / BOB_MS) % BOB.length] % P.files.length;
  const o = P.take, t = (ms / 1000) % P.loop;
  let k = 0;
  while (k + 1 < o.length && o[k + 1] - o[0] <= t) k++;
  return k;
}

// CARD PAINTINGS (img/cards_b): the MMA one first, then the style's own (kb_ kickboxing, wr_ wrestling, bjj_, mt_), then the boxing one.
// A card with none keeps today's face (its icon). Chosen by looking at each painting (S607): a painting shows the card's technique.
export const CARD_ART = {
  jab: 'mma_jab', cross: 'mma_cross', hook: 'mma_hook', body_jab: 'mma_bjab', teep: 'mma_teep', low_kick: 'mma_lowk', roundhouse: 'mma_headk',
  spinning_back_kick: 'mma_bodyk', ground_pound: 'mma_gpunch', ground_strike_basic: 'mma_bpunch', shoulder_feint: 'feint',
  step_in: 'stepin', step_in_basic: 'stepin', close_distance: 'stepin', cage_cut: 'stepin', reset_distance: 'back', step_back: 'back', step_out: 'back', stand_away: 'back',
  pivot_out: 'circle', frame_and_circle: 'circle', high_guard: 'blockhigh', guard_head: 'blockhigh', basic_cover: 'guard', guard: 'guard', body_shell: 'blocklow', guard_body: 'blocklow',
  slip: 'slip', check_kick: 'check', guard_legs: 'check', intercept_teep: 'kb_teep', underhook_frame: 'wr_tie',
  single_leg: 'mma_shot', double_leg: 'wr_shot', clinch_entry: 'mma_tie', bodylock_throw: 'mma_lock', pull_guard: 'mma_pull',
  guard_pass: 'mma_gbody', half_guard_pass: 'mma_gbody', side_control_advance: 'mma_gbody', armbar: 'mma_gsub', triangle_choke: 'mma_tsub', scissor_sweep: 'mma_tsub',
  rear_naked_choke: 'mma_hhit', take_the_back: 'mma_hhit',
  long_jab_w: 'mma_jab', short_knee: 'mma_teep',   // FIVEFIX1
  basic_jab: 'mma_jab', basic_shot: 'mma_shot', basic_stand_away: 'back', basic_pass: 'mma_gbody', basic_upkick: 'mma_bpunch',   // TOURNEY1
};
// the painting's url (the old page's folder), and the page's own light copy under it as a fallback (img/cards, MMAWEB1)
export const artUrl = (id) => (CARD_ART[id] ? ASSET + 'img/cards_b/' + CARD_ART[id] + '.webp' : null);

// SOUND (snd/): event -> file. No voice lines (MMAART1).
export const SOUNDS = {
  bellStart: 'bell_round_start_1', bellEnd: 'bell_round_end_1', jab: 'punch_jab_head_1', power: ['punch_power_head_2', 'punch_power_head_3'], body: 'punch_body_1',
  big: 'punch_big_1', block: ['punch_block_1', 'punch_block_2'], miss: ['punch_miss_whoosh_1', 'punch_miss_whoosh_2'], fall: 'knockdown_fall_4',
  oooh: 'crowd_club_oooh_1', cheer: 'crowd_club_cheer_1',
};

// Where each rendered man stands in the guard picture (480 px picture units, measured from the one-man layers of
// blue_guard_bob[_r<d>] frame 0 and blue_clinch frame 5: x0 y0 x1 y1, head x) - the click zones are placed from these.
export const FIG = {
  3: { blue: [307, 97, 415, 358, 346.5], red: [125, 105, 228, 355, 180.5] },
  2: { blue: [253, 97, 365, 360, 292.5], red: [125, 105, 230, 355, 180.5] },
  1: { blue: [223, 97, 336, 360, 262.5], red: [125, 105, 230, 355, 180.5] },
  clinch: { blue: [205, 111, 339, 353, 249.5], red: [182, 112, 334, 344, 272] },
};
