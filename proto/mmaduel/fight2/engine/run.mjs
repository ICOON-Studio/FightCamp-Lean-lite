// The short run: four bouts against better and better men. After every win your fighter grows: one move on his deck (take one of three
// cards, make a card stronger, or throw one out), 2 points for his numbers, and a perk at level 3. By the last bout he is what the
// level 4 test fighters are. Pure rules: the page (web/run.mjs) and the bench (runlab.mjs) use the same ones, and they port as they are.
import { deckOf } from './decks.mjs';
import { BUILDS, STATS } from './builds.mjs';
import { startOf, won as wonCards, isAnswer, BUILDS as BUILDS2 } from './twohands.mjs';
import { TEXT } from './cards_text.mjs';
import { makeRng } from './rng.mjs';

export const BOUTS = 4, PTS = 2, PERK_AT = 3, MAXPT = 6, MINDECK = 9;
export const RANK = ['Novice', 'Amateur', 'Contender', 'Champion'], MIND = ['novice', 'amateur', 'contender', 'champion'];   // MIND = a bot of bots.mjs
export const RANKSAYS = ['Plays by habit, never looks ahead.', 'Thinks about a third of his moves through.', 'Thinks most of his moves through.', 'Thinks every move through.'];
// what "thinks a move through" means, for the fighter screen (owner S618: "how the other difficulties work, why they ar emore difficult")
const AHEAD = 'he tries every move he could make, plays the rest of his turn and your next turn out in his head, and takes the best one';
export const RANKWHY = [
  'He plays by habit: an attack when he has the stamina, an answer now and then, a step in when he is too far. He never looks ahead, so he does not set anything up, does not save stamina for your turn on purpose, and walks into the same thing twice.',
  `About one move in three he thinks through: ${AHEAD}. The other two are habit, so he still leaves openings.`,
  `About seven moves in ten he thinks through: ${AHEAD}. He keeps stamina to answer you, sets his big cards up, and goes where your deck is weak.`,
  `Every move he thinks through: ${AHEAD}. He makes no careless move. He still cannot see your hand or the order of the cards: he guesses, as you do.`];
// The cards a run offers: those measured as a gain of 3 points or more for a plain man of that style, his own style's, any style's or
// another's, best first (runlab.mjs won / far after the S618 card rework, 12 Dec 2026, 120-150 bouts a card, noise about 4 points).
export const GOOD = {
  box: ['switch-the-attack', 'uppercut', 'question-mark-kick', 'liver-shot', 'elbow', 'overhand', 'cradle', 'corner-advice', 'counter-right', 'superman-punch', 'cage-pressure', 'one-two', 'dirty-boxing', 'flying-knee', 'pour-it-on', 'second-wind'],
  kick: ['kick-off-the-jab', 'counter-right', 'question-mark-kick', 'thai-clinch', 'conditioned-shins', 'second-wind', 'switch-the-attack', 'corner-advice'],
  wres: ['cage-pressure', 'second-wind', 'switch-the-attack', 'heavy-hips', 'counter-right', 'old-trick', 'thai-clinch', 'body-lock', 'mat-return', 'flying-knee', 'overhand', 'cradle'],
  bjj: ['switch-the-attack', 'back-take', 'choke', 'corner-advice', 'liver-shot', 'old-trick', 'elbow', 'rubber-guard', 'second-wind', 'question-mark-kick', 'cradle'] };
const ARTS = ['box', 'kick', 'wres', 'bjj'], NAMES = ['Blake', 'Dario', 'Kessler', 'Okoro', 'Varga', 'Molina', 'Ilves', 'Tanaka'];
const mix = (r, a) => { for (let i = a.length - 1; i > 0; i--) { const j = r.int(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// a man of this art after i wins, grown the way the test fighter was: his won cards one by one, 2 points a win, his perk at level 3
export function rung(art, i, two = false) {
  const B = (two ? BUILDS2 : BUILDS)[art], seq = [], attrs = {};
  // points pay in steps (power every 3, fight IQ every 4, the others every 2): dealt one of each round and round, nobody's points paid at
  // level 2 and only the Boxer's at level 3 (S622 bench rounds 2-4). Whole steps first, the cheapest first, then what is left over.
  const size = k => (k === 'power' ? 3 : k === 'iq' ? 4 : 2), put = (k, n) => { for (let j = 0; j < n; j++) seq.push(k); };
  for (let pass = 0; pass < MAXPT; pass++) for (const z of [2, 3, 4]) for (const k of STATS) if (size(k) === z && Math.floor((B.attrs[k] || 0) / z) > pass) put(k, z);
  for (const k of STATS) put(k, (B.attrs[k] || 0) % size(k));
  for (const k of seq.slice(0, PTS * i)) attrs[k] = (attrs[k] || 0) + 1;
  const extra = B.extra.slice(0, i);
  return { extra, ...(two ? { deck: [...startOf(art), ...extra] } : {}), attrs, perk: i >= PERK_AT - 1 ? B.perk : null };
}
// two = two hands (TEST 3.11): the 12 + 6 decks, and every second win adds a defence card too
export function newRun(me, seed, two = false) {
  const r = makeRng(seed), others = mix(r, ARTS.filter(a => a !== me)), names = mix(r, [...NAMES]);
  // the three other styles in any order, then the champion: one of the first two again (never the man you just fought)
  return { me, seed, ...(two ? { two } : {}), bout: 0, level: 1, deck: (two ? startOf(me) : deckOf(me)).map(id => ({ id, up: false })), attrs: {}, perks: [], points: 0, owe: null, lost: 0, done: false, cut: false,
    foes: [...others, others[r.int(2)]].map((art, i) => ({ art, name: names[i] })) };
}
export const foe = (run, i = run.bout) => ({ ...run.foes[i], rank: RANK[i], mind: MIND[i], says: RANKSAYS[i], build: rung(run.foes[i].art, i, run.two) });
export const man = run => ({ name: 'You', art: run.me, deck: run.deck.map(c => ({ ...c })), attrs: Object.fromEntries(STATS.map(k => [k, 4 + (run.attrs[k] || 0)])), perks: [...run.perks] });

// three cards to choose from, out of the ones that are a gain for his style and that he does not hold yet
export function offer(run) {
  const r = makeRng((run.seed ^ (run.level * 0x9e3779b1)) >>> 0), have = new Set(run.deck.map(c => c.id));
  return mix(r, (run.two ? wonCards(run.me) : GOOD[run.me]).filter(id => TEXT[id] && !have.has(id))).slice(0, 3);
}
// two hands: three defence cards to choose from, at levels 2 and 4
export function offerDef(run) {
  if (!run.two || run.level % 2) return null;
  const r = makeRng((run.seed ^ (run.level * 0x51ed270b)) >>> 0), have = new Set(run.deck.map(c => c.id)); return mix(r, wonCards(run.me, true).filter(id => !have.has(id))).slice(0, 3);
}
// the bout is over: a win moves him up and owes him his rewards; a loss or a draw is fought again
export function result(run, won) {
  if (!won) { run.lost++; return run; }
  run.bout++; if (run.bout >= BOUTS) { run.done = true; return run; }
  run.level++; run.points += PTS; const d = offerDef(run); run.owe = { offer: offer(run), card: true, ...(d && d.length ? { defs: d, def: true } : {}), perk: run.level === PERK_AT };
  return run;
}
// the one move on his deck: { k: 'card', id } | { k: 'up', i } | { k: 'cut', i } | { k: 'skip' }.  Returns why not, or null.
export function take(run, c) {
  const o = run.owe; if (!o || !o.card) return 'Nothing to pick now.';
  if (c.k === 'card') { if (!o.offer.includes(c.id)) return 'That card is not offered.'; run.deck.push({ id: c.id, up: false }); }
  else if (c.k === 'up') { const d = run.deck[c.i]; if (!d) return 'No such card.'; if (d.up) return 'That card is already stronger.'; d.up = true; }
  else if (c.k === 'cut') { if (!run.deck[c.i]) return 'No such card.'; const no = cutWhy(run, c.i); if (no) return no; run.deck.splice(c.i, 1); run.cut = true; }
  else if (c.k !== 'skip') return 'No such move.';
  o.card = false; return null;
}
// ONE card thrown out in a run: three thrown out took a plain Boxer from 39 % to 95 % (three won cards: 52 %, three made stronger: 67 %;
// runlab.mjs mix), so without the cap throwing out is the only pick. A thinner deck deals his best cards every turn.
export const cutWhy = (run, i = -1) => (run.cut ? 'You have thrown a card out already in this run.' : run.deck.length <= MINDECK ? `A deck needs ${MINDECK} cards.`
  : run.two && i >= 0 && isAnswer(run.deck[i].id) && run.deck.filter(c => isAnswer(c.id)).length <= 6 ? 'You need 6 defence cards.' : null);
// two hands: the defence card of this win
export function takeDef(run, id) { const o = run.owe; if (!o || !o.def) return 'No defence card to pick now.'; if (!o.defs.includes(id)) return 'That card is not offered.'; run.deck.push({ id, up: false }); o.def = false; return null; }
export function spend(run, k, n = 1) {
  const now = run.attrs[k] || 0; if (!STATS.includes(k)) return 'No such number.';
  if (n > 0 && (run.points < n || now + n > MAXPT)) return run.points < n ? 'No points left.' : 'That number is as high as it goes.';
  if (n < 0 && now + n < 0) return 'Nothing to take back.';
  run.attrs[k] = now + n; run.points -= n; return null;
}
export function perk(run, name) { const o = run.owe; if (!o || !o.perk) return 'No perk to pick now.'; run.perks = [name]; o.perk = false; return null; }
export const ready = run => !run.owe || (!run.owe.card && !run.owe.perk && !run.owe.def);
export const next = run => { if (ready(run)) run.owe = null; return run; };
