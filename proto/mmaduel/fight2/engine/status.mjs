// What is ON a man right now (S623, owner: "where did the status indicators go ?"; S606: "add statuses and make their thresholds known and
// visible to the player"; S610: a status shows only while it is on). Read off the fight's own state and nothing else, so the page, the game
// and the agents' table show the same list. check_status.mjs fails when a card sets something that is neither here nor in SILENT.
import { top, under, shelled } from './fight.mjs';

// [icon, the state it comes from]: the icons are ours (proto/mmaduel/web/make_art.mjs, img/status/<icon>.svg)
export const ICON = { shell: 'guard', dead: 'limping', wind: 'winded', cut: 'cut', zero: 'gassed', dear: 'pushed', lessBreath: 'ribs', cradle: 'lock', calm: 'calm', fence: 'cage', rhythm: 'combo', feint: 'opening', sure: 'surecrit', level: 'focus',
  shotOff: 'shot', free: 'freehit', kickFree: 'freehit', buck: 'offbal', room: 'up', angle: 'lock', bodyLock: 'grip', thai: 'grip', matReturn: 'return', pour: 'breath', reading: 'eye', cards: 'cards', hands: 'shot', grit: 'grit', free_armbar: 'freehit', free_triangle: 'freehit',
  lift: 'focus', low: 'opening', side: 'offbal', ring: 'cage', bait: 'guard', invest: 'ribs', philly: 'guard',
  noin: 'pushed', indear: 'pushed', chop: 'chopped', look: 'opening', skip: 'focus', stepFree: 'up', south: 'freehit', base: 'limping',
  rock: 'rattled', fewer: 'cards', post: 'focus', ridden: 'lock', freeRoll: 'freehit', brace: 'guard', gripOff: 'grip', hidden: 'lock', sees: 'eye', trap: 'lock', cage: 'cage', motor: 'breath', closed: 'guard', finisher: 'lock', vet: 'guard' };
// set by a card or the flow, and not a chip: [where the player reads it instead]
export const SILENT = { loaded: 'the card shows LOADED',  missed: 'Re-Shot lights up', stomp: 'the card says Once a turn', inn: 'the Spinning Backfist shows a sure crit', cameIn: 'the Spinning Backfist shows a sure crit', curled: 'the cards say why',  stance: 'the Switch Kick shows its damage', stepped: 'the step buttons show their price', cards: 'this turn\'s cards', landed: 'this turn\'s cards', head: 'the head meter', last: 'the Cross shows its price', kicked: 'the Superman Punch shows its price', shot: 'Triangle and Flying Knee say it', second: 'the card shows its price', single: 'the Single Leg comes back once',
  sniped: 'the perk Sniper, once a turn', step: 'the step buttons say it', switched: 'the card says Once a turn', trick: 'the power Old Trick, once a turn', chainW: 'the perk Chain Wrestler, once a turn', kd: 'the knockdown itself', double: 'Technique 10, once a turn', dirty: 'Dirty Boxing counts for Rhythm',
  chin: 'the perk Iron Chin, once a round', slipCrit: 'shown as sure', feinted: 'shown as sure', freePunch: 'shown as free' };

// every status on man w: { k, icon, name, n, good, tip }. good = good for the man it is on. me = the list is read by w himself
export function statuses(s, w, me = true) {
  // what a man set up for THIS turn is over when his turn is (played by hand, S623: "Catching breath" stood on him all through mine)
  const f = s.f[w], o = w === 'A' ? 'B' : 'A', t = s.turn === w ? f.t : {}, nx = f.next, out = [], Y = me ? 'You' : 'He', y = me ? 'you' : 'he', your = me ? 'your' : 'his', his = me ? 'his' : 'your', him = me ? 'him' : 'you', He = me ? 'He' : 'You', S = me ? '' : 's';
  const add = (k, name, n, good, tip) => out.push({ k, icon: ICON[k], name, n, good, tip }), mine = s.turn === w;
  if (shelled(s, w)) add('shell', 'Covering up', '-50%', true, `${s.R.shell} head damage in one turn: -50% damage for the rest of the turn.`);
  if (f.dead) add('dead', 'Dead Leg', `${f.dead}/3`, false, `Stand Up: +${f.dead} cost. Takedowns: +${Math.min(f.dead, s.R.deadShot)} cost, easier to defend. A Head Kick at ${me ? 'you' : 'him'}: -${f.dead} cost. ${s.f[o].perks.includes('Chopping Wood') ? 'Chopping Wood: stays all fight.' : 'Removed at the bell.'}`);
  if (f.wind) add('wind', 'Winded', `${f.wind}/3`, false, `Stamina recovery: -${f.wind} each turn. Removed at the bell.`);
  if (f.rock) add('rock', 'Rocked', `${f.rock}/2`, false, `Knockdown at ${s.R.kd - 2 * f.rock} head damage in one turn, not ${s.R.kd}.`);
  if (nx.fewer) add('fewer', 'Next draw', '-1', false, `${Y} draw${S} 1 card fewer next turn.`);
  if (f.cut) add('cut', 'Bleed', f.cut, false, `${f.cut} damage at the start of each of ${your} turns.${s.R.cutLeaves ? ' Bleed cannot knock out.' : ''}`);
  if (!f.breath && !mine) add('zero', 'Exhausted', '', false, `0 stamina: ${y} cannot defend.`);
  if (t.dear || nx.dear) add('dear', s.R.twoDecks ? 'Next attack' : 'Pushed back', `+${t.dear || nx.dear}`, false, `${me ? 'Your' : 'His'} next attack costs ${t.dear || nx.dear} more stamina.`);
  if (nx.lessBreath) add('lessBreath', 'Liver', `-${nx.lessBreath}`, false, `${Y} start${S} ${your} next turn with ${nx.lessBreath} less stamina.`);
  if (t.cradle || nx.cradle) add('cradle', 'Cradled', t.cradle || nx.cradle, false, `${Y} cannot play a card until ${y} pay${S} ${t.cradle || nx.cradle} stamina to break it.`);
  if (t.calm) add('calm', 'Recovering', '', false, `Play another card before your next attack.`);
  if (s.fence && s.fence.by === o) add('fence', 'Against the cage', '', false, `${s.R.twoDecks ? 'Stepping out costs 1 more' : 'No step back'}, Stand Up costs 1 more, and ${his} takedowns cost 1 less.`);
  if (f.rhythm && f.art === 'box') add('rhythm', 'Rhythm', f.rhythm, true, `Punches landed in a row. Lead Hook hits 1 harder for each, up to 3.`);
  if (t.feint) add('feint', 'Unblockable', '', true, `${me ? 'Your' : 'His'} next punch is unblockable.`);
  if ((t.feinted || t.slipCrit || nx.slipCrit) && (!s.R.twoDecks || ['hand', 'pile', 'disc'].some(k => f[k].some(c => c.id === 'overhand')))) add('sure', 'Critical', '', true, `${me ? 'Your' : 'His'} Overhand is critical ${mine ? 'this' : 'next'} turn.`);
  if (t.free || nx.freePunch) add('free', 'Free punch', '', true, `A clean Slip: ${your} next punch costs nothing.`);
  if (t.kickFree) add('kickFree', 'Free kick', '', true, `Switch Stance: ${your} next kick costs nothing.`);
  if (t.hands && ['wres', 'bjj'].includes(f.art)) add('hands', 'Takedown', `+${s.R.mixShot}%`, true, `After a head strike: ${your} next takedown this turn is ${s.R.mixShot}% harder to defend.`);
  if (t.grit || nx.grit) add('grit', 'Fired up', `+${t.grit || nx.grit}`, true, `${me ? 'Your' : 'His'} next attack hits ${t.grit || nx.grit} harder.`);
  if (t.level) add('level', 'Level change', '+2', true, `${me ? 'Your' : 'His'} next punch hits 2 harder, unless ${y} shoot${S}.`);
  if (t.lift) add('lift', 'Hands low', `+${t.lift}`, true, `Body Jab: ${your} next punch to the head this turn does ${t.lift} more.`);
  if (t.low) add('low', 'Open body', t.low > 1 ? t.low : '', true, `Feint High: ${your} next punch to the body cannot be answered.`);
  if (t.side || nx.side) add('side', 'Angle', `+${t.side || nx.side}`, true, `Pivot Out: ${your} next punch does ${t.side || nx.side} more.`);
  if (t.ring || nx.ring) add('ring', 'Cut off', '', false, `${Y} cannot step out ${mine ? 'this' : 'next'} turn.`);
  if (t.noin || nx.noin) add('noin', 'Jammed', '', false, `${Y} cannot step in ${mine ? 'this' : 'next'} turn.`);
  if (t.indear || nx.indear) add('indear', 'Kept out', `+${t.indear || nx.indear}`, false, `Stepping in costs ${me ? 'you' : 'him'} ${t.indear || nx.indear} more stamina.`);
  if (t.chop) add('chop', 'Leg kick', '', true, `${me ? 'Your' : 'His'} next leg kick is unblockable. Dead Leg +${t.chop}.`);
  if (t.look) add('look', 'Open head', '', true, `Look Down: ${your} next kick to the head cannot be answered.`);
  if (t.skip) add('skip', 'Skip Step', `+${t.skip}`, true, `${me ? 'Your' : 'His'} next kick does ${t.skip} more.`);
  if (t.stepFree) add('stepFree', 'Free step', '', true, `${me ? 'Your' : 'His'} next step costs nothing.`);
  if (f.powers.south) add('south', 'Southpaw', '-1', true, `${me ? 'Your' : 'His'} first kick each turn costs 1 less.`);
  if (f.powers.base) add('base', 'Break the Base', '+1', true, `${me ? 'Your' : 'His'} kicks to the legs do 1 more, and each Dead Leg on ${him} makes ${his} first step cost 1 more.`);
  if (f.bait) add('bait', 'Drawing him in', f.bait > 1 ? `+${f.bait}` : '+1', true, `${me ? 'Your' : 'His'} next answer this round is free, and a counter does ${f.bait} more.`);
  if (f.powers.invest) add('invest', 'Body Investment', '+1', true, `${me ? 'Your' : 'His'} punches to the body do 1 more, and the bell does not clear Winded on ${him}.`);
  if (f.powers.philly) add('philly', 'Philly Shell', '', true, `${me ? 'Your' : 'His'} first answer in each of ${his} turns is free.`);
  if (t.shotOff) add('shotOff', 'Takedown', `-${t.shotOff}`, true, `${me ? 'Your' : 'His'} next takedown costs ${t.shotOff} less stamina.`);
  if (t.free_armbar) add('free_armbar', 'Free Armbar', '', true, `The last hold was stopped: the Armbar costs nothing this turn.`);
  if (t.free_triangle) add('free_triangle', 'Free Triangle', '', true, `The last hold was stopped: the Triangle costs nothing this turn.`);
  if (t.buck) add('buck', 'Stand Up', '', true, `${me ? 'Your' : 'His'} next Stand Up is unblockable.`);
  if (t.room && under(s, w)) add('room', 'Stand Up', `-${t.room}`, true, `Stand Up costs ${t.room} less this turn.`);
  if (t.angle) add('angle', 'Angle', '+1', true, `Pulling free of ${your} next hold costs ${him} 1 more stamina.`);
  if (f.bodyLock && s.clinch === w) add('bodyLock', 'Body lock', '', true, `${He} cannot stop ${your} next takedown.`);
  if (f.thai && s.clinch === w) add('thai', 'Thai clinch', '-1', true, `${me ? 'Your' : 'His'} knees and elbows cost 1 less while ${y} hold${S} ${him}.`);
  if (f.matReturn && top(s, w)) add('matReturn', 'Mat return', '', true, `If ${me ? 'he gets' : 'you get'} up, ${me ? 'he goes' : 'you go'} straight back down.`);
  if (f.pour) add('pour', 'Pour it on', '+1', true, `Every punch that lands gives ${me ? 'you' : 'him'} 1 stamina back this turn.`);
  if (f.reading && !me) add('reading', 'Sees your hand', '', true, `Read Him: he sees every card you hold until his next turn.`);
  if (t.post) add('post', 'Posture', `+${t.post}`, true, `${me ? 'Your' : 'His'} next hit on the ground does ${t.post} more.`);
  if (t.ridden || nx.ridden) add('ridden', 'Leg Ride', '', false, `${Y} cannot stand up ${mine ? 'this' : 'next'} turn.`);
  if (t.freeRoll) add('freeRoll', 'Free takedown', '', true, `${me ? 'Your' : 'His'} next takedown or sweep costs nothing this turn.`);
  if (f.brace) add('brace', 'Posture broken', `-${f.brace}`, true, `${me ? 'His' : 'Your'} next hit on the ground does ${f.brace} less.`);
  if (t.gripOff) add('gripOff', 'Grips', '-1', true, `${me ? 'Your' : 'His'} next hold or clinch costs 1 less.`);
  if (t.hidden) add('hidden', 'Hidden hand', `+${t.hidden}`, true, `${me ? 'Your' : 'His'} next hold puts ${t.hidden} more Lock on.`);
  if (f.sees) add('sees', 'Reading him', '', true, `${Y} see${S} which card ${me ? 'he attacks' : 'you attack'} with.`);
  if (f.trap) add('trap', 'Trap', '+2', true, `A defence card that stops ${him} on the ground also puts Lock 2 on ${him}.`);
  if (f.powers.cage) add('cage', 'Cage Wrestler', '-1', true, `On the fence or in ${your} clinch ${me ? 'he loses' : 'you lose'} 1 stamina when ${your} turn ends.`);
  if (f.powers.motor) add('motor', 'Motor', '+1', true, `A takedown ${me ? 'he stops' : 'you stop'} gives ${me ? 'you' : 'him'} 1 stamina back.`);
  if (f.powers.closed) add('closed', 'Closed Guard', '+1', true, `Passing ${your} guard and standing out of it cost ${him} 1 more.`);
  if (f.powers.finisher) add('finisher', 'Finisher', s.R.lock - 1, true, `${me ? 'He taps' : 'You tap'} at Lock ${s.R.lock - 1}.`);
  if (f.powers.vet) add('vet', 'Veteran', f.vetAt === s.round ? 'used' : '', true, `${me ? 'Your' : 'His'} first defence card each round is never too late.`);
  if (nx.cards) add('cards', 'Next turn', `+${nx.cards} cards`, true, `Crowd Favourite: ${y} draw${S} ${nx.cards} more next turn.`);
  return out;
}
