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
  guard_pass: 'mma_gbody', half_guard_pass: 'mma_gbody', side_control_advance: 'mma_gbody', cage_cut: 'mma_tie',
  basic_jab: 'mma_jab', basic_shot: 'mma_shot', basic_pass: 'mma_gbody', basic_upkick: 'mma_bpunch',   // TOURNEY1
  long_jab_w: 'mma_jab', short_knee: 'mma_teep' };   // FIVEFIX1 TEST 1.7
const DEST = (c) => { const d = c.destination_position_on_success; const s = d && typeof d === 'object' ? Object.values(d)[0] : d; return s && s !== 'no_change' ? POS[s.replace(/_(TOP|BOTTOM)$/, '')] || s : ''; };
const EFFECT = {
  STUDY: (c) => '+' + (c.amount || 1) + ' Read: watch him, then uncover one ? of his next turn',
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
// S606 (owner, on Step In (basic) and Close Distance both saying "one step closer": "these do the same thing ?"): a step names
// the ranges it moves between, from the card's own legal ranges.
const NEXT = { CLOSER: { LONG: 'MID', MID: 'CLOSE' }, AWAY: { CLOSE: 'MID', MID: 'LONG' } };
function steps(c) {
  const t = (c.ranges || []).filter((r) => NEXT[c.dir][r]).map((r) => r.toLowerCase() + ' to ' + NEXT[c.dir][r].toLowerCase());
  return (c.dir === 'CLOSER' ? 'step in: ' : 'step back: ') + (t.length ? t.join(' or ') : 'one step');
}
export function does(c) {
  if (c.effect_id && EFFECT[c.effect_id]) return EFFECT[c.effect_id](c);
  switch (c.kind) {
    case 'STRIKE': return 'hits his ' + c.zones.map((z) => ZONE[z]).join(' or ');
    case 'FEINT': return 'looks like an attack - if he answers it, his answer is spent and you get +1 momentum; if not, your next strike +1 to hit';
    case 'RECOVERY': return '+' + (c.amount || 2) + ' breath, 1 fatigue off';
    case 'MOVE': return c.dir === 'CLOSER' || c.dir === 'AWAY' ? steps(c) : 'a step';
    case 'TAKEDOWN': return 'takes him down - you on top' + (DEST(c) ? ' in ' + DEST(c).toLowerCase() : '');
    case 'CLINCH': return 'tie him up in the clinch';
    case 'PULL_GUARD': return 'pull him down into your guard';
    case 'GROUND': return DEST(c) ? 'to ' + DEST(c).toLowerCase() : 'a better position';
    case 'SUB': return 'submission: +' + (c.progress || 1) + ' - at 3 he taps';
    case 'FOLLOW': return 'follow him down to the ground, on top';
    case 'ESCAPE': return 'escape' + (DEST(c) ? ' to ' + DEST(c).toLowerCase() : '');
    case 'STANDUP': return 'back to your feet';
    case 'DISENGAGE': return 'stand up out of his guard';
    case 'CAGE': return cageCard(CAGE_R);
  }
  return '';
}
// The families an answer card stops (the NARROW rule: a specialist only its first one; Basic Cover all, weakly).
export function answers(rules, rc) {
  const k = Object.keys(rc.reaction.answers);
  return (rules.narrow && !rc.basic ? k.slice(0, 1) : k).map((f) => FAM[f] || f);
}
// S607: the position box's names, for a new player (who is better off where).
export const POS_TIP = {
  STANDING: 'Both on your feet. Strikes, kicks, takedowns and clinch entries, each at its range (LONG, MID, CLOSE).',
  CLINCH: 'Tied up standing. Knees, short punches, throws and takedowns, or the cage push. Break away to strike at range again.',
  OPEN_GUARD: 'On the ground, the bottom man\'s legs are open. Top: strike or pass to a better position. Bottom: sweep, stand up or catch a submission.',
  CLOSED_GUARD: 'On the ground, the bottom man\'s legs are locked around the top man. Top: strike or open it; bottom: sweeps and submissions.',
  HALF_GUARD: 'On the ground, one of the top man\'s legs is trapped. Better for the top man than guard, but he cannot reach everything yet.',
  SIDE_CONTROL: 'On the ground, the top man is across the chest, past the legs. Good for the top man: strikes, mount, submissions. Bottom: escape.',
  MOUNT: 'The top man sits on the chest. The best place to strike from. The bottom man must escape or get hit.',
  BACK_CONTROL: 'One man is behind the other. The best place for chokes. The man in front must escape.',
  KNOCKDOWN: 'A man is down from a big hit. He gets up, or the other follows him to the ground.',
};
export const HOW_TO_PLAY = [
  ['WIN', 'Knock him out (his HEAD to 0), stop him (BODY or LEGS to 0), make him tap (a submission at 3), or win more rounds with the judges. 3 rounds.'],
  ['YOUR TURN', 'Your hand is on the left: click a card and it goes on your strip (3 places, 3 points). Or click his head, body or legs on the stage, the floor to step, yourself to set up. The line on top says where you are and what reaches him.'],
  ['CARDS', 'Each card costs points (gold) and breath (green). Out of breath = fatigue. You draw 2 a turn and keep 7: an 8th card drops by itself (the log says which).'],
  ['GO', 'GO (or Space) plays your strip left to right. Each card can land, miss, be answered, or fizzle if the fight moved. To pass, click PASS: Space with an empty strip does nothing.'],
  ['HIS TURN', 'His cards show as ?. You see only ATTACK or NO ATTACK (from rules 1.6 on, an attack also says STRIKE, GRAPPLE or PUSH - a push onto the cage; in TEST 2.1 a grapple says PASS, SUBMIT or TAKEDOWN). You have ONE answer for his whole turn: use it, or TAKE IT and wait for a bigger attack. Read one of his ? and you earn a SECOND answer for that turn (ANSWERS 1 -> 2).'],
  ['READ', 'Click a ? to Read it and see the exact card. After a Read, the right answer card (not Basic Cover) is a sure stop and hits him back. Earn Reads with Study Him.'],
  ['STATUS', 'Damage brings statuses (rattled, winded, limping, gassed). Hover anything - every word and number explains itself.'],
  ['THE COMPUTER', 'Your first bout is against the LEARNER (plays its best strip, never Reads). After it, the FIGHTER reads its hand two turns ahead and Reads you. SETTINGS changes it. The end card says why the bout went the way it did.'],
  ['HINT', 'HINT (bottom right) shows the card and the answer the computer would pick. Off, you choose everything yourself.'],
];
export const RES = {
  READ: { name: 'READ', does: 'Uncovers one ? of his turn: you see the exact card. A fitting answer card after a Read is a sure stop and hits him back 3.', get: 'Play Study Him (1 point, no breath, click yourself): +1 Read. You start with 1; 3 at most.' },
  ANSWER: { name: 'ANSWER', does: 'One answer a turn of his: an answer card (or Basic Cover) against one of his attacks.', get: 'Back at the start of each of his turns.' },
  MOM: { name: 'MOMENTUM', does: 'Pays for the power cards (Pressure Burst, Chain Drive).', get: '+1 when he answers your feint, +1 when the referee stands you up from the bottom; -1 at each round break; 3 at most.' },
  STA: { name: 'BREATH', does: 'Every card costs breath (the green number on it). A card you cannot pay is greyed out: TOO TIRED. End a turn at 0 after spending breath and you gain 1 fatigue.', get: '+1 at the start of each of your turns (+2 at Cardio 5), less when fatigued or your body is hurt. Recover Breath (click yourself on the stage) fills it faster and takes 1 fatigue off.' },
  FAT: { name: 'FATIGUE', does: 'Takes recovery away: 3+ = -1 breath a turn, 5+ = -2.', get: '+1 when you end a turn at 0 breath after spending some; 1 off at each round break and with Recover Breath.' },
  // S606 (owner: "where can i see power ? 2+power = how can i calculate that ?"): the fighter's stats, shown in his panel.
  // BONUS: the engine's pmod - 1-2 gives -1, 3-4 gives +0, 5-6 gives +1, 7 gives +2.
  POWER: { name: 'POWER', does: 'Strike damage: power 1-2 = -1, 3-4 = +0, 5-6 = +1. Also takedowns and the cage push.', get: 'His own stat.' },
  SPEED: { name: 'SPEED', does: 'To hit: 3-4 = +0, 5-6 = +1. Also the cage push and breaking the clinch.', get: 'His own stat.' },
  ACCURACY: { name: 'ACCURACY', does: 'To hit: + each point. Crit: +2% for each point above 2.', get: 'His own stat.' },
  DEFENSE: { name: 'DEFENSE', does: 'Your answers on his turn, and holding off takedowns and ground moves.', get: 'His own stat.' },
  CARDIO: { name: 'CARDIO', does: 'At 5: +1 breath back every turn.', get: 'His own stat.' },
  WRESTLING: { name: 'WRESTLING', does: 'Takedowns, the clinch, and stopping his takedowns.', get: 'His own stat.' },
  GRAPPLING: { name: 'GRAPPLING', does: 'Ground moves, escapes and submissions - and stopping his.', get: 'His own stat.' },
  COMPOSURE: { name: 'COMPOSURE', does: 'Ground moves and submissions: 3-4 = +0, 5-6 = +1.', get: 'His own stat.' },
  RATTLED: { name: 'RATTLED', does: '-1 to hit with every strike.', get: 'At HEAD 6 or less (the mark on the head bar). Stays: head does not heal in the fight.' },
  WINDED: { name: 'WINDED', does: '-1 breath back at the start of each turn.', get: 'At BODY 10 or less (the mark on the body bar).' },
  LIMPING: { name: 'LIMPING', does: 'Steps back cost +1 breath; slips and step-outs -1.', get: 'At LEGS half or less (the mark on the legs bar).' },
  GASSED: { name: 'GASSED', does: '-1 breath back a turn; at fatigue 5, -2.', get: 'At FATIGUE 3 (the fatigue meter then says -1 BREATH A TURN). Fatigue comes from ending a turn at 0 breath after spending some.' },
  FOCUS: { name: 'FOCUS', does: 'Your next strike: + this much to hit.', get: 'From set-up cards (Focus). Gone after that strike or at the end of the turn.' },
  OPENING: { name: 'OPENING', does: 'Your next strike: +1 to hit.', get: 'He did not answer your feint. Gone after that strike or at the end of the turn.' },
  COMBO: { name: 'COMBO', does: 'Each landed strike this turn: +2% crit on the next, and combo cards hit harder.', get: 'Land strikes in a row in one turn. Back to 0 at your next turn.' },
  OFFBAL: { name: 'OFF BALANCE', does: '-1 to your answers on his next turn.', get: 'He parried your strike clean. Gone after his turn.' },
  CHOPPED: { name: 'CHOPPED', does: '-2 to hit with your strikes this turn.', get: 'His Chop Down after two leg kicks. Gone after your turn.' },
  RIBS: { name: 'RIBS HURT', does: '-1 breath back next turn.', get: 'His Rib Tax with 3+ body damage in a round.' },
  SURECRIT: { name: 'SURE CRIT', does: 'Your next landed strikes crit.', get: 'From a few special cards.' },
  HEAD: { name: 'HEAD', does: '0 = knocked out. One hit of 5+ to the head = knockdown. 6 or less: -1 to hit.', get: '' },
  BODY: { name: 'BODY', does: '0 = stoppage. 10 or less: your recovery -1.', get: '' },
  LEGS: { name: 'LEGS', does: '0 = stoppage. Half or less: limping (steps back +1 breath, slips -1).', get: '' },
  AP: { name: 'ACTION POINTS', does: 'A turn holds 3 points of cards on 3 slots; a 2-point card takes 2 slots.', get: 'Every turn.' },
  // V15MIX1: the Guard answer (rules_v15.json guardPool / guardPerHit / guardCtrl)
  GUARD: { name: 'GUARD', does: 'Your third kind of answer. It puts a Guard of 3 on your whole body for his whole turn: every hit that lands loses 1 damage and the Guard loses 1, until it is empty. A takedown or a submission into it is 2 harder and also uses 1. What is left goes away when his turn ends.', get: 'Answer one of his attacks with GUARD (it uses an answer, like Basic Cover). Best against many small hits; Basic Cover is better against one big shot.' },
  // S607 owner: "check if the tooltip explains everything and all rules are clear for unexperienced players" - the words a
  // new player met with no tip: the position box, the odds on the cards and answers, the four buttons, the log.
  RANGE: { name: 'RANGE', does: 'How far apart you stand. Each strike reaches only some ranges (shown on the card): a jab reaches LONG and MID, a hook only CLOSE. Step cards (click the floor) change it.', get: '' },
  REACH: { name: 'YOU REACH', does: 'The attacks you can play from where you are now. Change the range or position to reach others.', get: '' },
  SUB: { name: 'SUBMISSION', does: 'A lock or choke in progress. It finishes the fight at 3. The man caught escapes with escape cards or ground moves.', get: '' },
  HIT: { name: 'HIT %', does: 'The chance the strike lands if he does not stop it with an answer. Your speed, accuracy and focus raise it; his defense lowers it.', get: '' },
  DMG: { name: 'DAMAGE', does: 'What a landed strike takes off his head, body or legs: the card number + your power bonus.', get: '' },
  CRIT: { name: 'CRIT', does: 'A critical hit: the strike does the bigger number in brackets. The % is its chance when the strike lands.', get: '' },
  WORKS: { name: 'WORKS %', does: 'The chance a takedown, clinch, sweep or submission step succeeds if he does not stop it.', get: '' },
  FITS: { name: 'FITS / STOPS', does: 'You cannot see his card. FITS: the chance your answer is the right kind for it (a parry stops punches, not takedowns). STOPS: the chance it stops the attack fully. Read the ? first to know.', get: '' },
  STOPS: { name: 'STOP CHANCE', does: 'Against the card you see: the chance your answer stops it fully, or only partly (less damage). SURE STOP: after a Read the right answer always stops it. +N BACK: damage your answer does to his head.', get: '' },
  GO: { name: 'GO / PASS', does: 'GO plays the cards on your strip, left to right. Each can still miss, be answered, or fizzle (do nothing) if the fight moved. PASS plays nothing this turn (a click only: Space never passes).', get: '' },
  TAKE: { name: 'TAKE IT', does: 'Do not answer this attack. Your answer stays for a later attack of this turn.', get: '' },
  GOON: { name: 'GO ON', does: 'Let this card play. It is not an attack, so there is nothing to answer.', get: '' },
  FLOG: { name: 'FIGHT LOG', does: 'Every card played, by whom, and what it did. HE = him, YOU = you. Scroll to see older turns.', get: '' },
  get CAGE() { return cageTip(CAGE_R); },   // CAGE1: what a point does under the rule set being played (setCageRules)
};
// Why a committed card did nothing when it came up (FIZZLE), in a few plain words (REVIEWFIX1 D5: every fizzle names why).
// at = where the card's owner was (posOf), range / sta / mom from the snapshot of that moment.
const GROUNDED = (p) => /_(TOP|BOTTOM)$/.test(p);
// RULEFIX1 D: x = rulefix.fizzleExtra (cost = the taxed cost, tax = what added to it, mine = the player's card) - optional
export function fizzleWhy(c, at, range, sta, mom = 9, x = {}) {
  const src = c.source_positions;
  if (!src.includes(at)) {
    if (at === 'KNOCKED_DOWN') return x.mine === false ? 'he was knocked down' : x.mine ? 'you were knocked down' : 'knocked down';
    if (at === 'OVER_DOWNED') return x.mine === false ? 'you were knocked down' : 'he was knocked down';
    const feet = src.some((x) => x === 'STANDING' || x === 'CLINCH'), ground = src.some(GROUNDED);
    if (GROUNDED(at) && !ground) return 'the fight went to the ground';
    if (!GROUNDED(at) && !feet) return 'already back on the feet';
    if (at === 'CLINCH' && !src.includes('CLINCH')) return 'tied up in the clinch';
    if (at === 'STANDING' && !src.includes('STANDING')) return 'the clinch was broken';
    if (GROUNDED(at)) return 'the position changed: ' + (POS[at.replace(/_(TOP|BOTTOM)$/, '')] || at).toLowerCase() + (at.endsWith('_TOP') ? ', on top' : ', underneath');
    return 'the fight moved';
  }
  if (c.ranges.length && range && (at === 'STANDING' || at === 'CLINCH') && !c.ranges.includes(at === 'CLINCH' ? 'CLOSE' : range)) return 'out of range - ' + range.toLowerCase() + ', needs ' + c.ranges.join(' or ').toLowerCase();
  if (c.kind === 'MOVE' && c.dir === 'CLOSER') return 'already close';
  if (c.kind === 'MOVE' && c.dir === 'AWAY') return 'already far';
  if ((c.mom || 0) > mom) return 'not enough momentum';
  const cost = x.cost ?? c.sta;
  if (sta < cost) return cost > c.sta ? 'too tired: ' + (x.tax ? x.tax + ', costs ' : 'costs ') + cost + ', ' + (x.mine === false ? 'he has ' : 'you have ') + sta : 'too tired';
  if ((c.requires_status || []).includes('CAGE_PRESSURE')) return 'not on the cage';
  if (c.kind === 'GROUND' || c.kind === 'ESCAPE') return 'already there';
  return 'too tired or not possible from there';
}
export const METHOD = { KO: 'KNOCKOUT', TKO_BODY: 'TKO - BODY', TKO_LEGS: 'TKO - LEGS', TKO_KD: 'TKO - KNOCKDOWNS', SUBMISSION: 'SUBMISSION', DECISION: 'DECISION', DRAW: 'DRAW' };

// CAGE1 (S609): the cage words follow the rule set being played (loader.mjs calls setCageRules once the rules are loaded). TEST 1.8 and
// older: a point does nothing until the pin at 3. TEST 1.9 (rules.cageBite): what each point does, in plain words, from the rule's own numbers.
let CAGE_R = null;
export function setCageRules(R) { CAGE_R = R || null; }
const HIT_PCT = 7;   // odds.mjs hitChance: 7% a point of attack
export function cageBits(R) {
  const b = (R && R.cage !== false && R.cageBite) || null, out = [];
  if (!b) return out;
  if (b.hit) out.push('he is ' + (HIT_PCT * b.hit) + '% easier to hit');
  if (b.cramp) out.push('his punches and kicks are ' + (HIT_PCT * b.cramp) + '% less likely to land');
  if (b.rec) out.push(b.rec + ' less breath back each turn');
  if (b.esc) out.push('stepping back costs him +' + b.esc + ' breath');
  if (b.ans) out.push('at ' + (b.ansAt || 2) + '+ every answer costs him +' + b.ans + ' breath');
  return out;
}
export function cageCard(R) {
  if (R && R.cage === false) return 'step in: mid to close (a contest)';
  const b = R && R.cageBite, n = 1 + ((b && b.cut) || 0), bits = cageBits(R);
  return 'push him on the cage: cage pressure +' + n + (bits.length ? ' - each point: ' + bits.join(', ') : '');
}
export function cageTip(R) {
  const bits = cageBits(R), b = R && R.cageBite;
  if (!bits.length) return { name: 'CAGE PRESSURE', does: 'The man with his back on the cage, 0 to 3. It does nothing until 3: at 3 he cannot step back. Pivot Out (only on the cage) takes it all off.', get: 'Cage Cut and a clean Teep add 1. Stepping back takes 1 off; Pivot Out, a knockdown, the ground and the bell clear it.' };
  return { name: 'CAGE PRESSURE', does: 'The man with his back on the cage, 0 to 3. Each point: ' + bits.join(', ') + '. At 3 he cannot step back. Pivot Out (only on the cage) takes it all off.',
    get: 'Cage Cut adds ' + (1 + ((b && b.cut) || 0)) + ', a clean Teep 1' + (b && b.land ? ', a clean shot up close ' + b.land : '') + '. Stepping back takes 1 off; Pivot Out, a knockdown, the ground and the bell clear it.' };
}
