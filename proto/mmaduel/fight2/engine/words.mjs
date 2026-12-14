// One plain line for every thing that happens, from the player's seat (you = the side he plays). null = nothing to say.
import { TEXT } from './cards_text.mjs';
// a card is called what it IS where the men are: Slip on the feet, Frame on the ground (at = 'feet' | 'top' | 'under')
export const N = (id, at) => (!id ? null : at === 'top' ? TEXT[id].top || TEXT[id].name : at === 'under' ? TEXT[id].un || TEXT[id].name : at === 'feet' ? TEXT[id].ft || TEXT[id].name : TEXT[id].name);
const PL = { guard: 'full guard', side: 'side control', mount: 'mount', back: 'back control' };
const ZONE = { head: 'to the head', body: 'to the body', legs: 'to the legs' };
// what every label printed on a card means, for the tooltip (owner S618: "when you put a label in the card like boost you
// need to explain what it does in the tooltip")
// the name on the screen: the cards of your defence hand are Defence cards (the data calls them Answer)
export const TY = t => (t === 'Answer' ? 'Defence' : t === 'Junk' ? 'Injury' : t);
export const LABEL = {
  Attack: 'He can defend it.',
  Answer: 'Played on his turn, to stop his attack.',
  Boost: 'Takes effect at once. He cannot defend it.',
  Power: 'Played once a bout. It does not come back to your deck.',
  Junk: 'Stays in your hand until you play it. Then it is removed.',
  'critical': 'A hit is always critical: +50% damage.',
  'unblockable': 'He cannot defend it.' };
// the same labels on HIS cards (his hand, shown by Read Him)
export const LABEL_HIS = { Attack: 'Aimed at you. You may answer it.', Answer: 'He plays it in YOUR turn, to stop your attack.', Boost: 'Works the moment he plays it. You cannot answer it.', Power: 'Played once a bout. It does not come back to his deck.' };
export const RANGE = w => (w === 'clinch' ? 'Only with clinch control.' : w === 'feet' ? 'Only standing.'
  : `Only from ${w.replace(', ', ' or ')} range. Step in or back to change it.`);
export const HINT = { head: 'Head strike', body: 'Body strike', legs: 'Leg kick', shot: 'Takedown attempt', clinch: 'Clinch attempt', grip: 'Body lock attempt', hold: 'Submission attempt', pass: 'Guard pass attempt', sweep: 'Sweep attempt', escape: 'Stand-up attempt', shrimp: 'Escape attempt' };
// a takedown card used from mount is an elbow: the line says what was thrown, not the card's name
const HIT = e => (e.kind === 'elbow' && ['double-leg', 'single-leg', 'pass'].includes(e.card) && e.at !== 'under' ? 'The elbow' : N(e.card, e.at));
const KIND = { shot: 'takedown', clinch: 'clinch', hold: 'submission', pass: 'guard pass', sweep: 'sweep', escape: 'stand-up' };
export function words(e, me, names) {
  const mine = e.w === me, S = mine ? 'You' : names[e.w], V = mine ? names[me === 'A' ? 'B' : 'A'] : 'you', s = mine ? '' : 's', his = mine ? 'your' : 'his', got = k => (mine ? k : k === 'have' ? 'has' : k + 's');
  switch (e.t) {
    case 'round': return `ROUND ${e.n}`;
    case 'turn': return mine ? 'YOUR TURN' : `${S.toUpperCase()}'S TURN`;
    case 'play': return `${S} play${s} ${N(e.id, e.where)}${e.cost ? ` (${e.cost} stamina)` : ''}.`;
    case 'try': return `${S} attempt${s} to stand up (${e.cost} stamina).`;
    case 'answer': return `${S} defend${s}: ${N(e.id, e.at)}.`;
    case 'cover': { const h = e.hard ? ' hard' : '', b = ` (${e.cost} stamina).`, him = mine ? 'him' : 'you', tr = `${S} ${mine ? 'try' : 'tries'} to`;
      return { hold: `${S} escape${s} the submission${b}`, shot: `${S} defend${s} the takedown${h}${b}`, clinch: `${S} defend${s} the clinch${h}${b}`, escape: `${S} defend${s} the stand-up${h}${b}`, pass: `${S} defend${s} the guard pass${h}${b}`, sweep: `${S} defend${s} the sweep${h}${b}` }[e.kind] || `${S} block${s}: 1 less damage.`; }
    case 'fooled': return e.trick ? `${S} defended low. The kick goes high.` : `${N(e.id)} does not defend this.`;
    case 'late': return `${N(e.id, e.at)} fails.`;
    case 'hit': return e.dmg ? `${HIT(e)} ${e.crit ? ': CRITICAL,' : ':'} ${e.dmg} ${{ head: 'head', body: 'body', legs: 'leg' }[e.zone]} damage.` : e.zone === 'legs' ? `${HIT(e)} is checked. No damage.` : `${HIT(e)} is blocked. No damage.`;
    case 'hurt': return e.why === 'cut' ? `${mine ? 'You bleed' : 'He bleeds'}: ${e.n} damage.` : e.why === 'hold' ? `Submission pressure: ${e.n} body damage.` : e.why === 'slam' ? `Takedown: ${e.n} body damage.` : e.why === 'counter' ? `Counter: ${e.n} damage.` : null;
    case 'shell': return `${S} cover${s} up: -50% damage for the rest of the turn.`;
    case 'stop': { if (!e.card && e.kind === 'escape') return `${S} stop${s} the stand-up${e.dear ? `. ${mine ? 'His' : 'Your'} next attack costs ${e.dear} more` : e.clean ? '. Clean: the turn is over' : ''}.`;   // S621: it read "You stop the getting up."
      const what = e.kind === 'elbow' && HIT(e) === 'The elbow' ? 'elbow' : e.card && e.kind !== 'pass' ? N(e.card, e.at) : KIND[e.kind]; return `${S} stop${s} the ${what}${e.dear ? `. ${mine ? 'His' : 'Your'} next attack costs ${e.dear} more` : e.clean ? '. Clean: the turn is over' : ''}.`; }
    case 'sure': return e.kind === 'set' ? null : `Unblockable.`;
    case 'draw': return mine ? `You draw ${e.n === 1 ? N(e.ids[0]) : e.n + ' cards'}.` : null;
    case 'breath': return e.why === 'turn' ? `${S} recover${s} ${e.n} stamina.` : ['step', 'getup', 'break', 'feint', 'cradle', 'letup'].includes(e.why) ? null : e.n > 0 ? `${S} recover${s} ${e.n} stamina.` : `${S} lose${s} ${-e.n} stamina.`;
    case 'mark': return e.n < 0 ? `${S} shake${s} off ${e.k === 'dead' ? 'a Dead Leg' : 'Winded'} (${e.at} left).` : `${S} ${got('have')} ${e.k === 'rock' ? 'been Rocked' : e.k === 'dead' ? 'a Dead Leg' : 'been Winded'} (${e.at}).`;
    case 'burn': return `${S} get${s} rid of ${e.k === 'rock' ? 'a Rocked' : e.k === 'dead' ? 'a Dead Leg' : 'a Winded'}.`;
    case 'setup': case 'setupoff': return null;
    case 'deck': return e.at === 'mat' ? 'Ground decks in play.' : 'Standing decks in play.';
    case 'load': return `${S} load${s} ${mine ? N(e.id) : 'a big one'} for next turn.`;
    case 'knock': return e.why === 'hit' ? `${N(e.id)} is interrupted.` : `${S} discard${s} ${N(e.id)}.`;
    case 'fewer': return `${S} draw${s} 1 less next turn.`;
    case 'lock': { // a Lock that moves without a hold card says what moved it (S619: a low kick into Rubber Guard ended a bout with no reason given)
      const who = mine ? 'you' : S, by = { rubber: 'Rubber Guard: +Submission. ', frame: 'Post and Frame: +Submission. ', pull: '', slack: '', loose: '' }[e.why] || '';
      if (e.less) return e.n > 0 ? `Heavy Hips takes ${e.less} off the hold: the submission on ${who}: ${e.at} of 6.` : `Heavy Hips: the hold does not tighten (the Lock on ${who} stays at ${e.at}).`;
      return e.n > 0 ? `${by}The submission on ${who}: ${e.at} of 6.` : `${by}${by ? 't' : 'T'}he submission on ${who} drops to ${e.at} of 6.`; }
    case 'ground': return e.why === 'roll' ? `${mine ? 'He rolls' : 'You roll'} under for the leg: in guard.` : e.why === 'up' || e.why === 'back' ? `${S} advance${s} to ${PL[e.place]}.` : e.why === 'hips' ? `Back to guard.` : e.why === 'hold' ? `${mine ? 'He wins his' : 'You win your'} guard back on the way to it.` : e.why === 'shrimp' ? `${mine ? 'He improves' : 'You improve'} position: ${PL[e.place]}.` : e.why === 'catch' ? `${S} catch${mine ? '' : 'es'} the kick and put${s} ${mine ? 'him' : 'you'} down: top position, ${PL[e.place]}.` : `${S} take${s} top position: ${PL[e.place]}.`;
    case 'pull': return `The trip fails: ${mine ? 'you sit back and pull him' : `${S} sits back and pulls you`} into the guard.`;
    case 'tear': return `${S} tear${s} free of the hold and stand${s} up (${e.cost} stamina).`;
    case 'stand': return e.why === 'tear' ? null : e.why === 'scramble' ? 'A scramble: both men are back on their feet.' : e.why === 'letup' ? `Both men stand up.` : `${S} stand${s} up.`;
    case 'step': return e.d === 'knocked' ? `${S} ${mine ? 'are' : 'is'} knocked back.` : e.w === null ? null : e.d === 'lean' ? `${S} lean${s} back out of reach (${e.range} range).` : e.d === 'drive' ? `${S} cover${s} up and drive${s} in to close range.` : e.d === 'pivot' ? `${S} pivot${s} out to ${his} side (${e.range} range).` : `${S} step${s} ${e.d === 'in' ? 'in' : 'out'} (${e.range} range).`;
    case 'clinch': return `${S} tie${s} ${mine ? 'him' : 'you'} up in the clinch.`;
    case 'free': return `${S} break${s} the clinch.`;
    case 'room': return `Stand Up costs ${e.n} less this turn.`;
    case 'feint': if (e.buck) return e.paid ? `${S} react${s} (1 stamina).` : `No reaction: the next stand-up is unblockable.`;
      return e.paid ? `${S} react${s} to the feint (1 stamina).` : `No reaction: the next attack is unblockable.`;
    case 'return': return `${N(e.id)} returns to ${his} hand.`;
    case 'fetch': return e.from === 'disc' ? `${N(e.id)} goes back to ${his} hand.` : mine ? `You take ${N(e.id)} from your draw pile.` : `${S} take${s} a card from ${his} draw pile.`;
    case 'throw': return mine ? `You throw away ${N(e.id)}.` : null;
    case 'snap': return e.id ? `${S} lose${s} ${N(e.id)}.` : `${S} had no defence card to lose.`;
    case 'rhythm': return `${S} find${s} the rhythm: ${e.at}.`;
    case 'feinthigh': return `${S} show${s} a punch upstairs: the next one to the body cannot be answered.`;
    case 'fold': return `${S} fold${s} over it: ${mine ? 'your' : 'his'} next attack costs 1 more.`;
    case 'ring': return `${S} ${mine ? 'are' : 'is'} cut off: no step out next turn.`;
    case 'bait': return `${S} drop${s} ${his} hands and wait${s}: the next answer is free.`;
    case 'jam': return e.dear ? `${S} pay${s} ${e.dear} more to step in next turn.` : `${S} cannot step in next turn.`;
    case 'aim': return { chop: `Next leg kick: unblockable.`, skip: `${S} skip${s}: the next step is free, the next kick harder.`, look: `${S} look${s} at the leg: the next kick to the head cannot be answered.`,
      shot: `${mine ? 'Your' : 'His'} next takedown costs ${e.n} less.`, post: `Next ground strike: +2 damage.`, ride: `${V === 'you' ? 'You' : V} cannot stand up next turn.`, freeroll: `The next takedown or sweep is free.`, brace: `${S} break${s} ${mine ? 'his' : 'your'} posture: the next hit on the ground is softer.`,
      grip: `${S} win${s} the grips: the next hold or clinch costs 1 less.`, hidden: `${S} hide${s} a hand: the next hold is tighter.`, sees: `${S} watch${mine ? '' : 'es'} ${mine ? 'his' : 'your'} shoulders.`, crowd: `The crowd is behind ${mine ? 'you' : 'him'}: the next attack hits 2 harder.`, centre: `${S} take${s} the centre: the next step is free.`, curl: `${S} cover${s} everything: no more defence cards this turn.` }[e.k];
    case 'dealdef': return null;
    case 'reshuffle': return mine ? 'Discard pile shuffled into the draw pile.' : null;
    case 'counter': return e.ok ? `${S} counter${s}.` : `${S} miss${mine ? '' : 'es'} the counter.`;
    case 'liver': return `${S} start${s} the next turn with 1 less stamina.`;
    case 'push': return e.why === 'kick' ? `${S} ${mine ? 'are' : 'is'} pushed back (${e.range} range).` : e.why === 'elbow' ? `${S} ${mine ? 'are' : 'is'} pushed off to mid range.` : `${S} ${mine ? 'are' : 'is'} pushed back. ${mine ? 'Your' : 'His'} next attack costs 1 more.`;
    case 'cut': return !e.n ? `${mine ? 'Your' : 'His'} cut is closed.` : `${S} ${mine ? 'are' : 'is'} bleeding.`;
    case 'fence': return `${S} push${mine ? '' : 'es'} ${mine ? 'him' : 'you'} to the cage.`;
    case 'wait': return `${S} wait${s} for ${mine ? 'him' : 'you'} to get up.`;
    case 'matreturn': return `${S} drag${s} ${mine ? 'him' : 'you'} straight back down.`;
    case 'cradle': return `${S} ${mine ? 'are' : 'is'} held in the cradle: ${e.n} stamina to play a card.`;
    case 'uncradle': return `${S} break${s} the cradle.`;
    case 'read': return mine ? 'You see his hand.' : `${S} read${s} your hand.`;
    case 'down': return `KNOCKDOWN: ${S}.`;
    case 'stumble': return `${S} stumble${s} but stay${s} up.`;
    case 'end': return e.why === 'stopped' ? null : `${S} end${s} the turn with ${e.breath} stamina.`;
    case 'bell': { // S621 (player P1: "one log line 'The round: 9-10'. Whose is the 9, why?"): who took it, then the damage each man did
      const sc = me === 'A' ? e.score : [...e.score].reverse(), d = e.dmg ? (me === 'A' ? e.dmg : [...e.dmg].reverse()) : null, him = names[me === 'A' ? 'B' : 'A'];
      return `The bell. ${sc[0] > sc[1] ? 'Your round' : sc[0] < sc[1] ? `${him}'s round` : 'An even round'}, ${sc.join('-')}.${d ? ` Damage: you ${d[0]}, ${him} ${d[1]}.` : ''}`; }
    case 'over': return !e.w ? 'A draw.' : `${S} WIN${mine ? '' : 'S'} ${{ ko: 'by knockout', body: 'by a body shot', legs: 'on leg kicks', tap: 'by submission', points: 'on points' }[e.how]}.`;
  }
  return null;
}
