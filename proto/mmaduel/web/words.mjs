// MMAWEB1: the page's plain words - names, what a card does, why nothing happened. Display only, no rule.
export const POS = { STANDING: 'Standing', CLINCH: 'Clinch', OPEN_GUARD: 'Open guard', CLOSED_GUARD: 'Closed guard', HALF_GUARD: 'Half guard',
  SIDE_CONTROL: 'Side control', MOUNT: 'Mount', BACK_CONTROL: 'Back control', KNOCKDOWN: 'Knockdown' };
export const FAM = { HIGH_PUNCH: 'head punch', BODY_PUNCH: 'body punch', HIGH_KICK: 'head kick', BODY_KICK: 'body kick', LOW_KICK: 'leg kick',
  TAKEDOWN: 'takedown', CLINCH_ENTRY: 'clinch', PUSH: 'push', GROUND_STRIKE: 'ground punch', POSITION_ADVANCE: 'pass',
  ARM_SUB: 'arm lock', NECK_SUB: 'choke', LEG_SUB: 'leg lock', FEINT: 'feint' };
export const ZONE = { HEAD: 'head', BODY: 'body', LEGS: 'legs' };
export const TARGET = { head: 'HIS HEAD', body: 'HIS BODY', legs: 'HIS LEGS', floor: 'THE FLOOR', self: 'YOURSELF' };
export const STYLE = {
  fighter_pressure_boxer: { short: 'BOXER', line: 'Hands and pressure: jab, cross, hooks, cage cuts', paint: 'boxing' },
  fighter_kickboxer: { short: 'KICKBOXER', line: 'Range and kicks: teeps, low kicks, roundhouses', paint: 'kickboxing' },
  fighter_chain_wrestler: { short: 'WRESTLER', line: 'Shots, top control, ground and pound', paint: 'wrestling' },
  fighter_bjj_technician: { short: 'BJJ', line: 'Guard pulls, sweeps and submissions', paint: 'bjj' },
};
// Our paintings per card (assets/decks/cards, copied light into img/cards). Cards with none show an icon face.
export const ART = { jab: 'mma_jab', cross: 'mma_cross', hook: 'mma_hook', body_jab: 'mma_bjab', teep: 'mma_teep', low_kick: 'mma_lowk',
  roundhouse: 'mma_headk', spinning_back_kick: 'mma_bodyk', ground_pound: 'mma_gpunch', ground_strike_basic: 'mma_bpunch',
  single_leg: 'mma_shot', double_leg: 'mma_shot', clinch_entry: 'mma_tie', bodylock_throw: 'mma_lock', pull_guard: 'mma_pull',
  armbar: 'mma_gsub', triangle_choke: 'mma_tsub', scissor_sweep: 'mma_tsub', rear_naked_choke: 'mma_hhit', take_the_back: 'mma_hhit',
  guard_pass: 'mma_gbody', half_guard_pass: 'mma_gbody', side_control_advance: 'mma_gbody', cage_cut: 'mma_tie' };
const DEST = (c) => { const d = c.destination_position_on_success; const s = d && typeof d === 'object' ? Object.values(d)[0] : d; return s && s !== 'no_change' ? POS[s.replace(/_(TOP|BOTTOM)$/, '')] || s : ''; };
const EFFECT = {
  FOCUS: (c) => '+' + (c.amount || 1) + ' to hit on your next strike',
  RECYCLE: () => 'your best used card comes back to your hand',
  TAPE: () => 'land 2 hits this turn: draw 2 cards',
  SURE_CRIT: () => 'your next strike is a sure crit',
  PRESSURE_WAVE: () => 'after 2 punches land: next punch +2 to hit, +1 damage',
  PERFECT_READ: () => 'a Read + a full answer: the answer card comes back',
  LONGLINE: () => 'after a Teep lands: next kick +1 to hit',
  RIB_TAX: () => '3 body damage this round: his recovery -1',
  RIDE_CLOCK: () => 'your next takedown rides on one position',
  CHAIN_LOCK: () => 'your next submission +1 progress',
  CHOP_DOWN: () => 'after 2 leg hits: he is -2 to hit',
  SWITCH_STANCE: () => 'switch strikes and grappling: next card -1 breath',
  PRESSURE_BURST: (c) => '+' + (c.amount || 1) + ' to hit for the rest of this turn',
  CHAIN_DRIVE: (c) => '+' + (c.amount || 1) + ' to your next takedown or pass',
  PIVOT_OUT: () => 'off the cage: cage pressure back to 0',
};
// What a card does, first words first (no rule text, the effect in a line).
export function does(c) {
  if (c.effect_id && EFFECT[c.effect_id]) return EFFECT[c.effect_id](c);
  switch (c.kind) {
    case 'STRIKE': return 'hits his ' + c.zones.map((z) => ZONE[z]).join(' or ');
    case 'FEINT': return 'looks like an attack - if he answers it, his answer is spent and you get +1 momentum; if not, your next strike +1 to hit';
    case 'RECOVERY': return '+' + (c.amount || 2) + ' breath, 1 fatigue off';
    case 'MOVE': return c.dir === 'CLOSER' ? 'one step closer' : c.dir === 'AWAY' ? 'one step back' : 'a step';
    case 'TAKEDOWN': return 'takes him down - you on top' + (DEST(c) ? ' in ' + DEST(c).toLowerCase() : '');
    case 'CLINCH': return 'tie him up in the clinch';
    case 'PULL_GUARD': return 'pull him down into your guard';
    case 'GROUND': return DEST(c) ? 'to ' + DEST(c).toLowerCase() : 'a better position';
    case 'SUB': return 'submission: +' + (c.progress || 1) + ' - at 3 he taps';
    case 'FOLLOW': return 'follow him down to the ground, on top';
    case 'ESCAPE': return 'escape' + (DEST(c) ? ' to ' + DEST(c).toLowerCase() : '');
    case 'STANDUP': return 'back to your feet';
    case 'DISENGAGE': return 'stand up out of his guard';
    case 'CAGE': return 'push him on the cage: cage pressure +1';
  }
  return '';
}
// The families an answer card stops (the NARROW rule: a specialist only its first one; Basic Cover all, weakly).
export function answers(rules, rc) {
  const k = Object.keys(rc.reaction.answers);
  return (rules.narrow && !rc.basic ? k.slice(0, 1) : k).map((f) => FAM[f] || f);
}
export const RES = {
  READ: { name: 'READ', does: 'Uncovers one ? of his turn: you see the exact card. A fitting answer card after a Read is a sure stop and hits him back 4.', get: '2 at the start, +2 at each round break, 3 at most.' },
  ANSWER: { name: 'ANSWER', does: 'One answer a turn of his: an answer card (or Basic Cover) against one of his attacks.', get: 'Back at the start of each of his turns.' },
  MOM: { name: 'MOMENTUM', does: 'Pays for the power cards (Pressure Burst, Chain Drive).', get: '+1 when he answers your feint, +1 when the referee stands you up from the bottom; -1 at each round break; 3 at most.' },
  STA: { name: 'BREATH', does: 'Every card costs breath (the green number on it). A card you cannot pay is greyed out: TOO TIRED. Spend down to 0 and you gain 1 fatigue.', get: '+1 at the start of each of your turns (+2 at Cardio 5), less when fatigued or your body is hurt. Recover Breath (click yourself on the stage) fills it faster and takes 1 fatigue off.' },
  FAT: { name: 'FATIGUE', does: 'Takes recovery away: 3+ = -1 breath a turn, 5+ = -2.', get: 'Comes from running out of breath; 1 off at each round break and with Recover Breath.' },
  HEAD: { name: 'HEAD', does: '0 = knocked out. One hit of 5+ to the head = knockdown. 6 or less: -1 to hit.', get: '' },
  BODY: { name: 'BODY', does: '0 = stoppage. 10 or less: your recovery -1.', get: '' },
  LEGS: { name: 'LEGS', does: '0 = stoppage. Half or less: limping (steps back +1 breath, slips -1).', get: '' },
  AP: { name: 'ACTION POINTS', does: 'A turn holds 3 points of cards on 4 slots; a 2-point card takes 2 slots.', get: 'Every turn.' },
  CAGE: { name: 'CAGE PRESSURE', does: 'On the cage he cannot step back at 3; Cage Cut cards need it.', get: 'Cage Cut and landed pushes; stepping off or Pivot Out takes it away.' },
};
// Why a committed card did nothing when it came up (FIZZLE): two or three words.
export function fizzleWhy(c, at, range, sta) {
  if (!c.source_positions.includes(at)) return 'FIGHT MOVED';
  if (c.ranges.length && (at === 'STANDING' || at === 'CLINCH') && !c.ranges.includes(at === 'CLINCH' ? 'CLOSE' : range)) return 'OUT OF RANGE';
  if (sta < c.sta) return 'TOO TIRED';
  return 'NOT POSSIBLE';
}
export const METHOD = { KO: 'KNOCKOUT', TKO_BODY: 'TKO - BODY', TKO_LEGS: 'TKO - LEGS', SUBMISSION: 'SUBMISSION', DECISION: 'DECISION', DRAW: 'DRAW' };
