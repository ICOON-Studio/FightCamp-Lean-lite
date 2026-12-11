// ARTDECKS1 loader (S616): TEST 2.1 as wrestle0/load_wr.mjs builds it (LIVE 1.9 + rulings + kd_test + test21 + the Breathe
// basic) and, when `on`, the four new arts from artdecks1/content_arts.json (fighters, their decks, their new cards) merged in
// before the content is built. Off = the same content as loadWR('CTL') (check_artdecks1.mjs proves the logs byte-identical).
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ENGINE } from '../v13/content13.mjs';
import { readJson } from '../v14/content14.mjs';
import { loadRulesV15, contentV15From } from '../v15/content15.mjs';
import { rulingsOn } from '../deadturn2/load_d2.mjs';
import { BASE_KEYS } from '../wrestle0/load_wr.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
export const ARTS_FILE = join(HERE, 'content_arts.json');
export const hasArts = () => existsSync(ARTS_FILE);
export const readArts = () => JSON.parse(readFileSync(ARTS_FILE, 'utf8'));

// raw content (content_v19.json) + the arts: new fighters, their decks under the base deck key, cards the base lacks
// S616 first read: the design's three new meter kinds stand in on the nearest existing meter (v15s/sig.mjs KINDS) at that
// meter's global numbers until part B builds them: PLUM (knees in the clinch, which are KICK cards) -> CHOP, KUZUSHI (off-balance
// before a throw) -> CONTROL, KIME (clean points at range) -> COMBO. The design's kind stays in signature.design_kind.
export const SIG_STANDIN = { PLUM: 'CHOP', KUZUSHI: 'CONTROL', KIME: 'COMBO' };
// S616 part B 1: the three new meters run for real as the arm-2 traits that do the same thing (artdecks1/traits.mjs): Plum ->
// mt_plum_collar, Kuzushi -> judo_kuzushi, Kime -> karate_kime. REAL_METERS false = the first reads' stand-ins (kept to compare).
export const METER_TRAIT = { PLUM: 'mt_plum_collar', KUZUSHI: 'judo_kuzushi', KIME: 'karate_kime' };
export const REAL_METERS = true;
export function mergeArts(raw, arts, deckKey) {
  const out = JSON.parse(JSON.stringify(raw));
  const fighters = JSON.parse(JSON.stringify(arts.fighters || {}));
  for (const f of Object.values(fighters)) {
    const k = f.signature && f.signature.kind;
    if (SIG_STANDIN[k] && !REAL_METERS) f.signature = { ...f.signature, design_kind: k, kind: SIG_STANDIN[k] };
    else if (SIG_STANDIN[k]) f.signature = { ...f.signature, design_kind: k, kind: null }; // the meter runs as its trait (METER_TRAIT)
  }
  Object.assign(out.fighters, fighters);
  const decks = (arts.decks && (arts.decks[deckKey] || arts.decks.v15)) || {};
  out.decks[deckKey] = { ...out.decks[deckKey], ...decks };
  const have = new Set(out.cards.map((c) => c.id));
  for (const c of arts.cards || []) if (!have.has(c.id)) { out.cards.push(c); have.add(c.id); }
  return out;
}

export const ARM2_FILE = join(HERE, 'content_arts_arm2.json');
// arm 2 (the owner's "defined by perks and traits"): the same four fighters, arm 2's decks (shared pool + own set) and each
// art's traits on (rules.artTraits = { fighterId: [keys] }, artdecks1/traits.mjs)
export function arm2Of() {
  const r = JSON.parse(readFileSync(ARM2_FILE, 'utf8'));
  const traits = {};
  for (const [id, list] of Object.entries(r.fighters_traits)) traits[id] = list.map((t) => t.key);
  return { decks: r.decks, traits };
}
export function loadAD(on = false, over = {}, arm = 'DECKS') {
  const j = loadRulesV15(join(ENGINE, 'rules_v19.json'));
  let raw = readJson(j.content.file);
  let extra = {};
  if (on) {
    const arts = readArts();
    if (arm === 'TRAITS') { const r = arm2Of(); arts.decks = { [j.content.decks]: { ...(arts.decks.v15 || {}), ...(r.decks.v15 || {}) } }; extra = { artTraits: r.traits }; }
    if (arm !== 'TRAITS' && REAL_METERS) {
      const t = {};
      for (const [id, f] of Object.entries(arts.fighters || {})) { const m = METER_TRAIT[f.signature && f.signature.kind]; if (m) t[id] = [m]; }
      extra = { artTraits: t };
    }
    raw = mergeArts(raw, arts, j.content.decks);
  }
  const C = contentV15From(raw, { ...rulingsOn(j.rules), ...BASE_KEYS, ...(on ? { artDecks: 1 } : {}), ...extra, ...over }, j.content.decks);
  const rb = Object.values(C.cards).find((c) => c.kind === 'RECOVERY');
  if (rb && !C.cards.breathe_basic) { // as loadWR: TEST 2.1's Breathe basic (test21.breathe = 2)
    C.cards.breathe_basic = { ...rb, id: 'breathe_basic', name: 'Breathe', basic: true, amount: 2 };
    C.basics = C.basics.concat(['breathe_basic']);
  }
  return C;
}
