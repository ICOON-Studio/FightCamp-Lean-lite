// One plain line for every thing that happens, from the player's seat (you = the side he plays). null = nothing to say.
import { TEXT } from './cards_text.mjs';
// a card is called what it IS where the men are: Slip on the feet, Frame on the ground (at = 'feet' | 'top' | 'under')
export const N = (id, at) => (!id ? null : at === 'top' ? TEXT[id].top || TEXT[id].name : at === 'under' ? TEXT[id].un || TEXT[id].name : at === 'feet' ? TEXT[id].ft || TEXT[id].name : TEXT[id].name);
const PL = { guard: 'in guard', side: 'in side control', mount: 'in mount', back: 'on the back' };
const ZONE = { head: 'to the head', body: 'to the body', legs: 'to the legs' };
// what every label printed on a card means, for the tooltip (owner S618: "when you put a label in the card like boost you
// need to explain what it does in the tooltip")
export const LABEL = {
  Attack: 'Aimed at him. He may play an Answer to stop it.',
  Answer: 'Played in HIS turn, to stop his attack. It stays in your hand when your turn ends.',
  Boost: 'Works the moment you play it. No Answer stops it.',
  Power: 'Played once a bout. It does not come back to your deck.',
  'sure crit': 'If it lands it is certain to hit half as hard again.',
  'no answer': 'He cannot stop this one.' };
// the same labels on HIS cards (his hand, shown by Read Him)
export const LABEL_HIS = { Attack: 'Aimed at you. You may answer it.', Answer: 'He plays it in YOUR turn, to stop your attack. It stays in his hand.', Boost: 'Works the moment he plays it. You cannot answer it.', Power: 'Played once a bout. It does not come back to his deck.' };
export const RANGE = w => (w === 'clinch' ? 'Only while you hold him in the clinch.' : w === 'feet' ? 'Only standing up.'
  : `Only from ${w.replace(', ', ' or ')} range. Step in or back to change it.`);
export const HINT = { head: 'He goes for your HEAD', body: 'He goes for your BODY', legs: 'He goes for your LEGS', shot: 'He SHOOTS for a takedown', clinch: 'He reaches to TIE YOU UP', grip: 'He LOCKS HIS HANDS round you', hold: 'He goes for a HOLD', pass: 'He tries to get PAST YOUR LEGS', sweep: 'He tries to ROLL YOU OVER', escape: 'He tries to GET UP', shrimp: 'He SLIDES OUT from under you' };
// a takedown card used from mount is an elbow: the line says what was thrown, not the card's name
const HIT = e => (e.kind === 'elbow' && ['double-leg', 'single-leg', 'pass'].includes(e.card) && e.at !== 'under' ? 'The elbow' : N(e.card, e.at));
const KIND = { shot: 'takedown', clinch: 'clinch', hold: 'hold', pass: 'pass', sweep: 'sweep', escape: 'getting up' };
export function words(e, me, names) {
  const mine = e.w === me, S = mine ? 'You' : names[e.w], V = mine ? names[me === 'A' ? 'B' : 'A'] : 'you', s = mine ? '' : 's', his = mine ? 'your' : 'his', got = k => (mine ? k : k === 'have' ? 'has' : k + 's');
  switch (e.t) {
    case 'round': return `ROUND ${e.n}`;
    case 'turn': return mine ? 'YOUR TURN' : `${S.toUpperCase()}'S TURN`;
    case 'play': return `${S} play${s} ${N(e.id, e.where)}${e.cost ? ` (${e.cost} breath)` : ' (free)'}.`;
    case 'try': return `${S} tr${mine ? 'y' : 'ies'} to get up (${e.cost} breath).`;
    case 'answer': return `${S} answer${s} with ${N(e.id, e.at)}.`;
    case 'cover': { const h = e.hard ? ' hard' : '', b = ` (${e.cost} breath).`, him = mine ? 'him' : 'you', tr = `${S} ${mine ? 'try' : 'tries'} to`;
      return { hold: `${S} pull${s} free${b}`, shot: `${tr} resist the takedown${h}${b}`, clinch: `${tr} push ${him} off${b}`, escape: `${tr} hold ${him} down${b}`, pass: `${tr} block ${him}${b}`, sweep: `${tr} keep ${his} balance${b}` }[e.kind] || `${S} cover${s} up (1 breath): 1 less damage.`; }
    case 'fooled': return e.trick ? `${S} went for the legs: the kick goes high.` : `${N(e.id)} was the wrong answer.`;
    case 'late': return `${N(e.id, e.at)} comes too late.`;
    case 'hit': return e.dmg ? `${HIT(e)} lands: ${e.dmg} ${ZONE[e.zone]}${e.crit ? '. CRIT, half as hard again' : ''}.` : e.zone === 'legs' ? `${HIT(e)} is taken on the shin: no damage.` : `${HIT(e)} lands on the guard: no damage.`;
    case 'hurt': return e.why === 'cut' ? `${mine ? 'Your' : 'His'} cut bleeds: ${e.n}.` : e.why === 'slam' ? `${S} hit${s} the mat: ${e.n} to the body.` : e.why === 'counter' ? `The counter lands: ${e.n} to the head.` : null;
    case 'shell': return `${S} shell${s} up: the rest of this turn does half the damage.`;
    case 'stop': { if (!e.card && e.kind === 'escape') return `${S} stop${s} ${mine ? 'him' : 'you'} getting up${e.clean ? '. Clean: the turn is over' : ''}.`;   // S621: it read "You stop the getting up."
      const what = e.kind === 'elbow' && HIT(e) === 'The elbow' ? 'elbow' : e.card && e.kind !== 'pass' ? N(e.card, e.at) : KIND[e.kind]; return `${S} stop${s} the ${what}${e.clean ? '. Clean: the turn is over' : ''}.`; }
    case 'sure': return e.kind === 'set' ? null : `${mine ? 'He' : 'You'} cannot answer this one.`;
    case 'draw': return mine ? `You draw ${e.n === 1 ? N(e.ids[0]) : e.n + ' cards'}.` : null;
    case 'breath': return e.why === 'turn' ? `${S} get${s} ${e.n} breath back.` : ['step', 'getup', 'break', 'feint', 'cradle', 'letup'].includes(e.why) ? null : e.n > 0 ? `${S} get${s} ${e.n} breath back.` : `${S} lose${s} ${-e.n} breath.`;
    case 'mark': return `${S} ${got('have')} ${e.k === 'dead' ? 'a Dead Leg' : 'been Winded'} (${e.at}).`;
    case 'lock': { // a Lock that moves without a hold card says what moved it (S619: a low kick into Rubber Guard ended a bout with no reason given)
      const who = mine ? 'you' : S, by = { rubber: 'Rubber Guard: the hit tightens it. ', frame: 'Post and Frame: the hit tightens it. ', pull: '', slack: 'The hold slips: ', loose: 'The hits loosen the grip: ' }[e.why] || '';
      if (e.less) return e.n > 0 ? `Heavy Hips takes ${e.less} off the hold: the Lock on ${who} goes up to ${e.at} of 6.` : `Heavy Hips: the hold does not tighten (the Lock on ${who} stays at ${e.at}).`;
      return e.n > 0 ? `${by}The Lock on ${who} goes up to ${e.at} of 6.` : `${by}${by ? 't' : 'T'}he Lock on ${who} goes down to ${e.at}.`; }
    case 'ground': return e.why === 'up' || e.why === 'back' ? `${S} move${s} up: ${PL[e.place]}.` : e.why === 'hips' ? `Back to guard.` : e.why === 'hold' ? `${mine ? 'He wins his' : 'You win your'} guard back on the way to it.` : e.why === 'shrimp' ? `${mine ? 'He slides' : 'You slide'} out: ${PL[e.place]}.` : e.why === 'catch' ? `${S} catch${mine ? '' : 'es'} the kick and put${s} ${mine ? 'him' : 'you'} down: on top, ${PL[e.place]}.` : `${S} land${s} on top, ${PL[e.place]}.`;
    case 'pull': return `The trip fails: ${mine ? 'you sit back and pull him' : `${S} sits back and pulls you`} into the guard.`;
    case 'tear': return `${S} tear${s} free of the hold and stand${s} up (${e.cost} breath).`;
    case 'stand': return e.why === 'tear' ? null : e.why === 'letup' ? `${S} let${s} ${mine ? 'him' : 'you'} up.` : `${S} get${s} back to ${his} feet.`;
    case 'step': return e.d === 'knocked' ? `${S} ${mine ? 'are' : 'is'} knocked back.` : e.w === null ? null : e.d === 'lean' ? `${S} lean${s} back out of reach (long range).` : `${S} step${s} ${e.d === 'in' ? 'in' : 'out'} (${e.range} range).`;
    case 'clinch': return `${S} tie${s} ${mine ? 'him' : 'you'} up in the clinch.`;
    case 'free': return `${S} break${s} the clinch.`;
    case 'room': return `${S} make${s} room: getting up costs ${e.n} less this turn.`;
    case 'feint': if (e.buck) return e.paid ? `${S} ${mine ? 'ride' : 'rides'} it out (${mine ? 'your' : 'his'} breath pays).` : `${S} ${mine ? 'are' : 'is'} off balance: ${mine ? 'you' : 'he'} cannot stop the next get-up.`;
      return e.paid ? `${S} react${s} to the feint (${mine ? 'your' : 'his'} breath pays).` : `${S} do${mine ? '' : 'es'} not react: ${mine ? 'you' : 'he'} cannot answer the next one.`;
    case 'return': return `${N(e.id)} comes back to ${his} hand.`;
    case 'fetch': return e.from === 'disc' ? `${N(e.id)} goes back to ${his} hand.` : mine ? `You take ${N(e.id)} from your draw pile.` : `${S} take${s} a card from ${his} draw pile.`;
    case 'throw': return mine ? `You throw away ${N(e.id)}.` : null;
    case 'snap': return e.id ? `${S} lose${s} ${N(e.id)}.` : `${S} had no answer card to lose.`;
    case 'liver': return `${S} start${s} the next turn with 1 less breath.`;
    case 'push': return e.why === 'elbow' ? `${S} ${mine ? 'are' : 'is'} pushed off to mid range.` : `${S} ${mine ? 'are' : 'is'} pushed back. ${mine ? 'Your' : 'His'} next attack costs 1 more.`;
    case 'cut': return `${S} ${mine ? 'are' : 'is'} cut.`;
    case 'fence': return `${S} walk${s} ${mine ? 'him' : 'you'} to the fence.`;
    case 'wait': return `${S} wait${s} for ${mine ? 'him' : 'you'} to get up.`;
    case 'matreturn': return `${S} drag${s} ${mine ? 'him' : 'you'} straight back down.`;
    case 'cradle': return `${S} ${mine ? 'are' : 'is'} held in the cradle: ${e.n} breath to play a card.`;
    case 'uncradle': return `${S} break${s} the cradle.`;
    case 'read': return mine ? 'You see his hand.' : `${S} read${s} your hand.`;
    case 'down': return `KNOCKDOWN. ${S} ${mine ? 'are' : 'is'} down.`;
    case 'stumble': return `${S} stumble${s} but stay${s} up.`;
    case 'end': return e.why === 'stopped' ? null : `${S} stop${s} with ${e.breath} breath.`;
    case 'bell': { // S621 (player P1: "one log line 'The round: 9-10'. Whose is the 9, why?"): who took it, then the damage each man did
      const sc = me === 'A' ? e.score : [...e.score].reverse(), d = e.dmg ? (me === 'A' ? e.dmg : [...e.dmg].reverse()) : null, him = names[me === 'A' ? 'B' : 'A'];
      return `The bell. ${sc[0] > sc[1] ? 'Your round' : sc[0] < sc[1] ? `${him}'s round` : 'An even round'}, ${sc.join('-')}.${d ? ` Damage: you ${d[0]}, ${him} ${d[1]}.` : ''}`; }
    case 'over': return !e.w ? 'A draw.' : `${S} WIN${mine ? '' : 'S'} ${{ ko: 'by knockout', body: 'by a body shot', legs: 'on leg kicks', tap: 'by submission', points: 'on points' }[e.how]}.`;
  }
  return null;
}
