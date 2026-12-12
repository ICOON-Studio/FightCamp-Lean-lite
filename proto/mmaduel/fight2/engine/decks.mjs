// The starting decks, built from the approved list: the main art's starting cards plus the glue cards every style starts with.
export const START = {
  box: ['jab', 'jab', 'cross', 'cross', 'lead-hook', 'body-hook', 'breathe-behind-the-jab', 'shoulder-feint', 'slip', 'high-guard'],
  kick: ['low-kick', 'low-kick', 'teep', 'teep', 'roundhouse', 'roundhouse', 'head-kick', 'switch-stance', 'check', 'lean-back', 'short-knee'],
  wres: ['double-leg', 'double-leg', 'single-leg', 'single-leg', 'ground-and-pound', 'ground-and-pound', 'grind', 'level-change', 'pass', 'sprawl', 'underhook'],
  bjj: ['pull-guard', 'trip', 'trip', 'armbar', 'armbar', 'triangle', 'angle', 'squeeze', 'patience', 'hip-escape', 'post-and-frame'],
  any: ['deep-breath', 'read-him'] };
export const deckOf = art => [...START[art], ...START.any];
