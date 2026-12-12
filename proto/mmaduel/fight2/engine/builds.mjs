// The test fighters: level 4 = three won cards, 6 points and one perk on top of the starting deck (what three wins would have given him).
import { deckOf } from './decks.mjs';

export const POINTS = 6, EXTRAS = 3, STATS = ['power', 'speed', 'tech', 'iq', 'cond'];
export const BUILDS = {
  box: { extra: ['uppercut', 'liver-shot', 'overhand'], attrs: { power: 0, speed: 0, tech: 2, iq: 0, cond: 4 }, perk: 'Every Third Punch' },
  wres: { extra: ['mat-return', 'heavy-hips', 'second-wind'], attrs: { power: 0, speed: 0, tech: 0, iq: 4, cond: 2 }, perk: 'Chain Wrestler' },
  kick: { extra: ['question-mark-kick', 'superman-punch', 'second-wind'], attrs: { power: 3, speed: 1, tech: 2, iq: 0, cond: 0 }, perk: 'Chopping Wood' },
  bjj: { extra: ['switch-the-attack', 'old-trick', 'rubber-guard'], attrs: { power: 0, speed: 2, tech: 2, iq: 0, cond: 2 }, perk: 'Spider' },
};
// b.deck = a whole deck picked by hand on the fighter screen (it replaces the starting deck + the three won cards)
export const fighter = (art, b = BUILDS[art], name = art) => ({ name, art, deck: b.deck ? [...b.deck] : [...deckOf(art), ...b.extra],
  attrs: Object.fromEntries(STATS.map(k => [k, 4 + (b.attrs[k] || 0)])), perks: b.perk ? [b.perk] : [] });
