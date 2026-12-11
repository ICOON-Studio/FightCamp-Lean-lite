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
// TEST21 (S611, his play-through): the referee's 5 quiet turns, the breath floor and a Breathe basic join the TEST keys
export const T21_KEYS = ['standNoDmg', 'recFloor', 'recFloorStanding', 'breathe', 'tellGround', 'wr_pullNeedsGrip', 'wr_pullAnswered', 'wr_pullPrice'];   // GROUNDLADDER1: tellGround; WRESTLE0B (his yes, Q-S294-469): the grip rule
export function applyTestSet(C, testJson) {
  if (!testJson || !testJson.rules) return C;
  for (const k of Object.keys(testJson.rules)) if (!KD_KEYS.includes(k) && !T21_KEYS.includes(k)) throw new Error('test set: unknown rule key ' + k);
  const out = { ...C, rules: { ...C.rules, ...testJson.rules } };
  const n = testJson.rules.breathe || 0, rb = C.cards.recover_breath;
  if (n > 0 && rb) {   // TEST21 (owner: "how come i dont have any options to rest on my turn ?"): BREATHE, a basic for everyone - Recover Breath's card, +n breath
    out.cards = { ...C.cards, breathe_basic: { ...rb, id: 'breathe_basic', name: 'Breathe', basic: true, amount: n } };
    out.basics = C.basics.concat(['breathe_basic']);
  }
  return out;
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
// S609 owner Q-S294-447 "Yes, make 1.9 LIVE": v19 (TEST 1.7 kit cards + TEST 1.8 off-range price + CAGE1 cage) is the live set for
// new fights and the Gauntlet; v16 stays pickable as OLD 1.6; v17 / v18 are inside 1.9 and leave the list.
export const RULES_DEFAULT = 'v19';
// S607 owner: "add option to select versions that are not retired". The rule sets a player may pick on the pick screen (a
// retired set - v12, v13 - is not listed). A new set goes live here: add it, with plain words for what it changes.
export const RULESETS = [
  { v: 'v19', name: 'LIVE', line: 'The rules the fight plays now (v1.9): the Kickboxer holds a Short Knee and the Boxer a Long Jab, a strike one range out costs +1 breath and hits less, and a cage that matters: a clean shot up close walks him back onto the cage (+1, up to 3), and each point makes his punches and kicks 7% less likely to land. Pivot Out takes it all off; at 3 he cannot step back.' },   // CAGE1
  // KD20 (S609 owner "Yes, make TEST 2.0"): LIVE 1.9 + engine/kd_test.json (knockdowns worth more), measured on 1.9 (docs/KD20_RESULT.md);
  // label: the name the player and the board see (TEST 2.0), else the id ('v19' -> 1.9). TEST 1.6kd (its old base 1.6) left the list.
  // TEST21 (S611, his play-through of TEST 2.0): TEST 2.0 + engine/test21.json; TEST 2.0 left the list (kept loadable for the fixtures)
  { v: 'v19t21', name: 'TEST', label: '2.1', line: 'TEST 2.0 + your play-through: the referee stands them up after 5 turns in a row with no damage, you always get at least 1 breath back a turn on your feet, BREATHE is always in your hand (1 point, +2 breath, once a turn), and on the ground his ? says STRIKE, PASS, SUBMIT or TAKEDOWN.' },
  { v: 'v19kd', name: 'TEST', label: '2.0', line: 'LIVE 1.9 + knockdowns worth more: the man knocked down gets up with 2 less breath, only 2 places on his next turn, takes +1 on every head hit until the bell and loses a Read; the man who dropped him gains 2 Momentum and a Read.' },
  { v: 'v15', name: 'OLD', line: 'v1.5: GUARD as a third answer and a style meter for each fighter, without the extra cards and the hint of 1.6.' },
  { v: 'v16', name: 'OLD', line: 'The rules before 1.9 (v1.6): the Guard and a style meter for each fighter, a strike from the bottom of a guard for everyone, a jab for the Wrestler and the BJJ man, and each ? says STRIKE or GRAPPLE.' },
  { v: 'v14', name: 'OLD', line: 'The old rules (v1.4): no Guard, no style meters - kept to compare.' },
];
export const currentRules = () => {   // the address wins, then the Settings choice (S607 pc_rules), then the live set
  const q = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('rules') : null;
  let s = null; try { s = typeof localStorage !== 'undefined' ? localStorage.getItem('pc_rules') : null; } catch (e) { /* private */ }
  return RULESETS.some((r) => r.v === q) ? q : RULESETS.some((r) => r.v === s) ? s : RULES_DEFAULT;
};
export const rulesFile = (v) => 'rules_' + (/^v1[456789]/.test(v || '') ? v.slice(0, 3) : RULES_DEFAULT) + '.json';   // COMEBACK2: a <set>kd plays rules_<set>.json + kd_test.json; FIVEFIX1: v17; DEADTURN2: v18; CAGE1: v19
export const isKdSet = (v) => /^v1[456789]kd$/.test(v || '');   // KD20: v19kd = TEST 2.0
export const isT21Set = (v) => v === 'v19t21';   // TEST21: TEST 2.0 (its knockdown keys) + test21.json
// KD20: how a rule set is named on screen: 'TEST 2.0' (its label), 'LIVE 1.9' (its id)
export const rulesTag = (r) => (r && r.label) || String((r && r.v) || '').replace('v1', '1.');
export const rulesName = (r) => (r && r.name ? r.name + ' ' : '') + rulesTag(r);
export async function loadBrowser(engineUrl, which = typeof location !== 'undefined' ? currentRules() : null) {
  const get = (f) => fetch(engineUrl + f, { cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error(f + ' ' + r.status); return r.json(); });
  const rules = await get(rulesFile(which));
  const content = await get(rules.content.file);
  const rulings = await get('rulings.json');
  const C = applyRulings(buildContent(rules, content), rulings);
  setCageRules(C.rules);   // CAGE1: the cage words follow the rule set
  const T = isKdSet(which) || isT21Set(which) ? applyTestSet(C, await get('kd_test.json')) : C;
  return { C: isT21Set(which) ? applyTestSet(T, await get('test21.json')) : T, version: rules.rules_version };
}
