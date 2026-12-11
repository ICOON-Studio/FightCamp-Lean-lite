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
export function mergeArts(raw, arts, deckKey) {
  const out = JSON.parse(JSON.stringify(raw));
  const fighters = JSON.parse(JSON.stringify(arts.fighters || {}));
  for (const f of Object.values(fighters)) {
    const k = f.signature && f.signature.kind;
    if (SIG_STANDIN[k]) f.signature = { ...f.signature, design_kind: k, kind: SIG_STANDIN[k] };
  }
  Object.assign(out.fighters, fighters);
  const decks = (arts.decks && (arts.decks[deckKey] || arts.decks.v15)) || {};
  out.decks[deckKey] = { ...out.decks[deckKey], ...decks };
  const have = new Set(out.cards.map((c) => c.id));
  for (const c of arts.cards || []) if (!have.has(c.id)) { out.cards.push(c); have.add(c.id); }
  return out;
}

export function loadAD(on = false, over = {}) {
  const j = loadRulesV15(join(ENGINE, 'rules_v19.json'));
  let raw = readJson(j.content.file);
  if (on) raw = mergeArts(raw, readArts(), j.content.decks);
  const C = contentV15From(raw, { ...rulingsOn(j.rules), ...BASE_KEYS, ...(on ? { artDecks: 1 } : {}), ...over }, j.content.decks);
  const rb = Object.values(C.cards).find((c) => c.kind === 'RECOVERY');
  if (rb && !C.cards.breathe_basic) { // as loadWR: TEST 2.1's Breathe basic (test21.breathe = 2)
    C.cards.breathe_basic = { ...rb, id: 'breathe_basic', name: 'Breathe', basic: true, amount: 2 };
    C.basics = C.basics.concat(['breathe_basic']);
  }
  return C;
}
