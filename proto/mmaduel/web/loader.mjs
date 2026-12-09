import { setCageRules } from './words.mjs';   // CAGE1: the cage words follow the rule set
// MMAWEB1 browser loader: the same content object as the engine's loadV15() (engine/v15/content15.mjs), built from the two JSON
// files the browser fetches (the engine reads them with node:fs). No rule lives here: check_web.mjs proves the result equals loadV15().
// V15MIX1: the Guard answer card(s) come after Basic Cover (v15g contentFrom15); rules.sigStyle (fighter -> meter) is read from
// the fighters' signatures (v15 contentV15From), so the switch keys alone turn the meters on and off.
export function buildContent(rulesJson, contentJson) {
  const cards = {}, basics = [];
  for (const c0 of contentJson.cards) {
    if (cards[c0.id]) throw new Error('duplicate id ' + c0.id);
    const c = { ...c0, ap: c0.cost_ap, sta: c0.cost_stamina, mom: c0.cost_momentum, ranges: c0.legal_ranges, zones: c0.zones || [] };
    cards[c.id] = c;
    if (c.basic && !c.kit && c.kind !== 'REACTION') basics.push(c.id);   // TOURNEY1: a kit card is one fighter's (rules.kit)
  }
  if (cards.basic_cover) basics.push('basic_cover');
  for (const id of ['guard', 'guard_head', 'guard_body', 'guard_legs']) if (cards[id]) basics.push(id);
  const key = rulesJson.content.decks;
  if (!contentJson.decks[key]) throw new Error('no deck set ' + key);
  const sigStyle = {};
  for (const [id, f] of Object.entries(contentJson.fighters)) if (f.signature) sigStyle[id] = f.signature.kind;
  const rules = Object.keys(sigStyle).length ? { ...rulesJson.rules, sigStyle } : { ...rulesJson.rules };
  return { name: key, cards, basics, fighters: contentJson.fighters, decks: JSON.parse(JSON.stringify(contentJson.decks[key])), rules };
}

// The owner's rulings (engine/rulings.json) on top of a loaded ruleset: the same keys, his values. check_web applies them to the
// engine's content too, so the page and the engine still agree card for card.
// ANSWER3: the measured engine keys a rules file does not carry (off when absent) may come from rulings.json too.
export const RULING_KEYS = ['answersPerTurn', 'answer2Read', 'answer2Chain', 'answer2Feed'];
// COMEBACK2: a TEST set's extra keys (engine/kd_test.json, "knockdowns worth more") on top of its base + the rulings
export const KD_KEYS = ['kdBreath', 'kdPlaces', 'kdRattle', 'kdReadLoss', 'kdMomGain', 'kdReadGain', 'kdMomWipe', 'kdTkoRound', 'kdTkoBout'];
export function applyTestSet(C, testJson) {
  if (!testJson || !testJson.rules) return C;
  for (const k of Object.keys(testJson.rules)) if (!KD_KEYS.includes(k)) throw new Error('kd_test.json: unknown rule key ' + k);
  return { ...C, rules: { ...C.rules, ...testJson.rules } };
}
export function applyRulings(C, rulingsJson) {
  if (!rulingsJson || !rulingsJson.rules) return C;
  for (const k of Object.keys(rulingsJson.rules)) if (!(k in C.rules) && !RULING_KEYS.includes(k)) throw new Error('rulings.json: unknown rule key ' + k);
  // TOURNEY1B: a rules file may keep a ruling key for itself (rules.rulingsSkip: TEST 1.6 keeps answer2Feed 0 - measured, docs/TOURNEY1B_RESULT.md)
  const keep = C.rules.rulingsSkip || [];
  const add = Object.fromEntries(Object.entries(rulingsJson.rules).filter(([k]) => !keep.includes(k)));
  return { ...C, rules: { ...C.rules, ...add } };
}

// engineUrl: the folder that holds rules_v15.json (e.g. '../engine/').
// V15MIX1: the page stays on v14 (READCARD1) by default; ?rules=v15 plays rules_v15.json (v14 + the Guard + the four style meters),
// which did not pass every bar (docs/V15MIX1_RESULT.md) - switching the default is one line here once it does.
// S608 owner Q-S294-442 "Yes, make 1.6 default": v16 (TOURNEY1/1B: 10/10 gates, no-attack turns 36% -> 14%) is the live set for
// new fights and the Gauntlet; v14 stays pickable as OLD 1.4.
export const RULES_DEFAULT = 'v16';
// S607 owner: "add option to select versions that are not retired". The rule sets a player may pick on the pick screen (a
// retired set - v12, v13 - is not listed). A new set goes live here: add it, with plain words for what it changes.
export const RULESETS = [
  { v: 'v16', name: 'LIVE', line: 'The rules the fight plays now (v1.6): the Guard and a style meter for each fighter, a strike from the bottom of a guard for everyone, a jab for the Wrestler and the BJJ man, and each ? says STRIKE or GRAPPLE.' },
  { v: 'v19', name: 'TEST', line: 'TEST 1.8 + a cage that matters: a clean shot up close walks him back onto the cage (+1, up to 3), and each point makes his punches and kicks 7% less likely to land. Pivot Out takes it all off; at 3 he cannot step back.' },   // CAGE1
  { v: 'v18', name: 'TEST', line: 'LIVE 1.6 + a strike one range out of its reach: you may throw it from one step too far or too close for +1 breath and a lower hit chance, both shown on the card. Never a takedown or a knee from long range.' },   // DEADTURN2
  { v: 'v17', name: 'TEST', line: 'LIVE 1.6 + fewer dead turns for the strikers: the Kickboxer always holds a Short Knee at close range, the Boxer a Long Jab at long range.' },   // FIVEFIX1
  { v: 'v16kd', name: 'TEST', line: 'LIVE 1.6 + knockdowns worth more: the man knocked down gets up with 2 less breath, only 2 places on his next turn, takes +1 on every head hit until the bell and loses a Read; the man who dropped him gains 2 Momentum and a Read.' },
  { v: 'v15', name: 'TEST', line: 'v1.5: GUARD as a third answer and a style meter for each fighter, without the extra cards and the hint of 1.6.' },
  { v: 'v14', name: 'OLD', line: 'The old rules (v1.4): no Guard, no style meters - kept to compare.' },
];
export const currentRules = () => {   // the address wins, then the Settings choice (S607 pc_rules), then the live set
  const q = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('rules') : null;
  let s = null; try { s = typeof localStorage !== 'undefined' ? localStorage.getItem('pc_rules') : null; } catch (e) { /* private */ }
  return RULESETS.some((r) => r.v === q) ? q : RULESETS.some((r) => r.v === s) ? s : RULES_DEFAULT;
};
export const rulesFile = (v) => 'rules_' + (/^v1[456789]/.test(v || '') ? v.slice(0, 3) : RULES_DEFAULT) + '.json';   // COMEBACK2: a <set>kd plays rules_<set>.json + kd_test.json; FIVEFIX1: v17; DEADTURN2: v18; CAGE1: v19
export const isKdSet = (v) => /^v1[45678]kd$/.test(v || '');
export async function loadBrowser(engineUrl, which = typeof location !== 'undefined' ? currentRules() : null) {
  const get = (f) => fetch(engineUrl + f, { cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error(f + ' ' + r.status); return r.json(); });
  const rules = await get(rulesFile(which));
  const content = await get(rules.content.file);
  const rulings = await get('rulings.json');
  const C = applyRulings(buildContent(rules, content), rulings);
  setCageRules(C.rules);   // CAGE1: the cage words follow the rule set
  return { C: isKdSet(which) ? applyTestSet(C, await get('kd_test.json')) : C, version: rules.rules_version };
}
