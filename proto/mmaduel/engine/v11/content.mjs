// MMA Duel v1.1 content loader (MMACORE2). Reads content_v11.json; rejects unknown kinds / effect ids and illegal decks.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
export const CONTENT_FILE = join(HERE, '..', 'content_v11.json');
const KINDS = ['STRIKE', 'FEINT', 'SETUP', 'MOVE', 'RECOVERY', 'REACTION', 'TAKEDOWN', 'CLINCH', 'PULL_GUARD', 'GROUND', 'SUB',
  'FOLLOW', 'ESCAPE', 'STANDUP', 'SPECIAL'];
const EFFECTS = ['FOCUS', 'RECYCLE', 'TAPE', 'SURE_CRIT', 'PRESSURE_WAVE', 'PERFECT_READ', 'LONGLINE', 'RIB_TAX', 'RIDE_CLOCK',
  'CHAIN_LOCK', 'CHOP_DOWN', 'SWITCH_STANCE'];

// The v1.1 rule numbers (spec 3.1-3.13, 4.2); a ruleset or an arm overrides single numbers.
export const RULES_V11 = {
  rounds: 3, acts: 4, ap: 3, slots: 4, hand0: 5, handLimit: 7, head: 18, body: 20, legs: 16, maxSta: 10, sta0: 8,
  momMax: 3, fatMax: 6, breakSta: 3, breakFat: 1, breakMom: 1, reads0: 1, readsMax: 2, readsPerRound: 1,
  recBase: 1, recCardio5: 1, recCap: 2, subMax: 4, subMinus: 8, standAfter: 2, tenEightMargin: 6, kdDamage: 5,
  initiative: 'round', resetStandingAtBreak: false, edges: false, coach: false,
  // diagnostic arms (NOT in the spec): draws a turn, a health scale, Read stakes (a read + fitting reaction = FULL + counter)
  drawPerAct: 1, hpScale: 1, readStakes: 0, stallBoth: false,
};
export const RULESETS = {
  v11: { deck: 'v11', rules: {} },
  v11x: { deck: 'v11x', rules: { resetStandingAtBreak: true } },
};

export const RARE_SWAP = { fighter_pressure_boxer: ['focus', 'pressure_wave'], fighter_kickboxer: ['focus', 'longline_trap'],
  fighter_chain_wrestler: ['step_in', 'ride_clock'], fighter_bjj_technician: ['guard_pass', 'chain_lock'] };
export function validateDeck(content, ids) {
  const errs = [], n = {};
  if (ids.length < 16 || ids.length > 24) errs.push('DECK_SIZE ' + ids.length);
  for (const id of ids) {
    if (!content.cards[id]) { errs.push('UNKNOWN ' + id); continue; }
    n[id] = (n[id] || 0) + 1;
    const lim = (content.cards[id].tags || []).includes('COPY_LIMIT:3') ? 3 : 2;
    if (n[id] > lim) errs.push('COPIES ' + id + ' x' + n[id]);
  }
  return errs;
}

export function loadV11(name = 'v11', over = {}) {
  const raw = JSON.parse(readFileSync(CONTENT_FILE, 'utf8'));
  const rs = RULESETS[name];
  if (!rs) throw new Error('unknown ruleset ' + name);
  const cards = {};
  for (const c of raw.cards) {
    if (!KINDS.includes(c.kind)) throw new Error(c.id + ': unknown kind ' + c.kind);
    if (c.effect_id && !EFFECTS.includes(c.effect_id)) throw new Error(c.id + ': unknown effect ' + c.effect_id);
    if (cards[c.id]) throw new Error('duplicate id ' + c.id);
    cards[c.id] = c;
  }
  const content = { name, cards, fighters: raw.fighters, decks: JSON.parse(JSON.stringify(raw.decks[rs.deck])), rules: { ...RULES_V11, ...rs.rules, ...over } };
  // Arm RARES: each starter deck carries its archetype's build-around rare (spec 6) in place of one card.
  if (over.rares) for (const [f, [out, inn]] of Object.entries(RARE_SWAP)) { const d = content.decks[f], i = d.lastIndexOf(out); if (i >= 0) d[i] = inn; }
  for (const [f, ids] of Object.entries(content.decks)) {
    const e = validateDeck(content, ids);
    if (e.length) throw new Error('deck ' + f + ': ' + e.join(', '));
  }
  return content;
}
