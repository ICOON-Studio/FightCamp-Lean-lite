// The test fighters: level 4 = three won cards, 6 points and one perk on top of the starting deck (what three wins would have given him).
import { deckOf } from './decks.mjs';

export const POINTS = 6, EXTRAS = 3, STATS = ['power', 'speed', 'tech', 'iq', 'cond'];
export const BUILDS = {
  box: { extra: ['one-two', 'liver-shot', 'overhand'], attrs: { power: 0, speed: 2, tech: 2, iq: 0, cond: 2 }, perk: 'Every Third Punch' },
  wres: { extra: ['mat-return', 'heavy-hips', 'body-lock'], attrs: { power: 0, speed: 0, tech: 0, iq: 4, cond: 2 }, perk: 'Chain Wrestler' },
  kick: { extra: ['kick-off-the-jab', 'question-mark-kick', 'conditioned-shins'], attrs: { power: 2, speed: 2, tech: 2, iq: 0, cond: 0 }, perk: 'Sniper' },
  bjj: { extra: ['back-take', 'rubber-guard', 'switch-the-attack'], attrs: { power: 0, speed: 2, tech: 2, iq: 0, cond: 2 }, perk: 'Comfortable Down There' },
};
export const fighter = (art, b = BUILDS[art], name = art) => ({ name, art, deck: [...deckOf(art), ...b.extra],
  attrs: Object.fromEntries(STATS.map(k => [k, 4 + (b.attrs[k] || 0)])), perks: b.perk ? [b.perk] : [] });
