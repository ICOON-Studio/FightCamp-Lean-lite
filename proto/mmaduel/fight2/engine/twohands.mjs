// TWO HANDS (S626, TEST 3.11): attack cards on your turn, defence cards on his. The rules the new game is played by, the starting
// decks (12 + 6), what a deck may hold, and what a win offers. The bench (tools/fight2) and the page read the same ones.
import { TEXT } from './cards_text.mjs';
import { STATS } from './builds.mjs';

export const RULES = { health: 30, hand: 5, twoHands: 3, dealPlace: 1, autoStep: 1, reshuffle: 2, dealDef: 2, counter2: 45, counterBig: 3, keepHand: 3, handCap: 7, holdDef: 1, junk: 1, load: 1,   // the hands, measured: ops/research/TWOHANDS_LAPTOP_S626.md
  slBack: 2, chainHit: 1, mixShot: 40, holdDmg: 1, grit: 0, tie: 1 };                                        // P2: the Wrestler who strikes
const D = t => t.split(' ');
export const START = {
  box: D('jab jab jab cross cross lead-hook lead-hook body-hook body-hook breathe-behind-the-jab shoulder-feint deep-breath slip slip high-guard elbows-in pivot-out pivot-out'),
  kick: D('range-jab range-jab low-kick low-kick low-kick teep teep roundhouse roundhouse head-kick switch-stance deep-breath check check lean-back lean-back frame-off frame-off'),
  wres: D('level-jab level-jab jab double-leg double-leg single-leg single-leg ground-and-pound ground-and-pound pass grind deep-breath sprawl sprawl cover-and-drive cover-and-drive underhook crossface'),
  bjj: D('stiff-jab stiff-jab low-line-kick low-line-kick collar-tie-knee trip trip armbar armbar triangle squeeze deep-breath pull-guard pull-guard hip-escape hip-escape post-and-frame arm-drag') };
export const startOf = art => [...START[art]];
export const isAnswer = id => TEXT[id].type === 'Answer';
export const split = deck => [deck.filter(id => !isAnswer(id)), deck.filter(isAnswer)];
// how many cards each part holds: thin enough to see your best cards, never so thin that every turn is the same hand
export const SIZE = { atk: [12, 16], def: [6, 8] }, COPIES = 3;
export function deckWhy(deck) {
  const [a, d] = split(deck), say = (n, [lo, hi], what) => (n < lo ? `${lo - n} more ${what} card${lo - n > 1 ? 's' : ''}` : n > hi ? `${n - hi} ${what} card${n - hi > 1 ? 's' : ''} too many` : null);
  return [say(a.length, SIZE.atk, 'attack'), say(d.length, SIZE.def, 'defence')].filter(Boolean).join(', ') || null;
}
// what a win can offer him: his own style's cards and the ones any style may use, that are not in his starting deck
const ARTS = ['box', 'kick', 'wres', 'bjj'];
export const won = (art, def) => Object.keys(TEXT).filter(id => (TEXT[id].art === art || TEXT[id].art === 'any' || !ARTS.includes(TEXT[id].art)) && TEXT[id].type !== 'Junk' && isAnswer(id) === !!def && !START[art].includes(id));
// the test fighters: level 4 = the cards, points and perk three wins would have given them
export const BUILDS = {
  box: { extra: ['uppercut', 'liver-shot', 'shovel-hook'], attrs: { tech: 2, cond: 4 }, perk: 'Every Third Punch' },
  kick: { extra: ['calf-kick', 'chop-the-tree', 'axe-kick'], attrs: { power: 3, speed: 1, tech: 2 }, perk: 'Chopping Wood' },
  wres: { extra: ['mat-return', 'hammer-fists', 'cage-pressure'], attrs: { iq: 4, cond: 2 }, perk: 'Chain Wrestler' },
  bjj: { extra: ['back-take', 'choke', 'hidden-hand'], attrs: { speed: 2, tech: 2, cond: 2 }, perk: 'Spider' } };
export const fighter = (art, b = BUILDS[art], name = art) => ({ name, art, deck: b.deck ? [...b.deck] : [...startOf(art), ...b.extra],
  attrs: Object.fromEntries(STATS.map(k => [k, 4 + (b.attrs[k] || 0)])), perks: b.perk ? [b.perk] : [] });
