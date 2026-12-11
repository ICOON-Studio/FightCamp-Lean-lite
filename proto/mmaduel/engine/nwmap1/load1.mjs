// NWMAP1 loader (S615): LIVE 1.9 + the layer. Every key off by default — with `on` absent no
// fighter is touched, so the bout log is byte-identical to today's (check_nwmap1 N1).
//   rules.nwMap      the five attributes: the fold into the stats + the fine channels
//   rules.nwMapPerk  the 25 threshold perks ({ fighterId: { POW10: 1, ... } })
//   rules.nwMapSig   the signature meter at the tree's root (cap = min(full, 1 + node points))
//   rules.nwTree=4 + rules.nwThr[id] = NWGREY4's tree nodes, as they are
import { join } from 'node:path';
import { ENGINE } from '../v13/content13.mjs';
import { readJson } from '../v14/content14.mjs';
import { loadRulesV15, contentV15From } from '../v15/content15.mjs';
import { rulingsOn } from '../deadturn2/load_d2.mjs';
import { fold, legalBuild } from './attrs.mjs';
import { ownedOf } from './perks.mjs';
import { BASE_OF_ART, PRESETS, PRESETS_T2, PRESET_IDS, foldT2, todayAt, gauntletBuilds, TREE_ART } from './presets.mjs';

export const KIND = { BOXING: 'COMBO', DUTCH_KICKBOXING: 'CHOP', FREESTYLE: 'CONTROL', BJJ: 'THREAT' };
export { TREE_ART };

export function loadNWMap(opts = {}) {
  const j = loadRulesV15(opts.file || join(ENGINE, 'rules_v19.json'));
  const raw = readJson(j.content.file);
  const C = contentV15From(raw, { ...rulingsOn(j.rules) }, j.content.decks);
  const R = C.rules;
  R.nwMap = false; R.nwMapPerk = false; R.nwMapSig = false;
  if (!opts.on) return C; // keys off: nothing installed, byte-identical to LIVE
  R.nwMap = true;
  R.nwMapPerk = opts.perk === false ? false : {};
  R.nwMapSig = opts.sig !== false;
  R.nwThr = R.nwThr || {};
  R.nwTree = 4; // NWGREY4's trees on their hooks (no node codes = no node effects)
  for (const b of opts.builds || []) install(C, b);
  return C;
}

function install(C, b) {
  const R = C.rules;
  if (!b.id) throw new Error('NWMAP1 build without id: ' + JSON.stringify(b));
  if (!legalBuild(b)) throw new Error('NWMAP1 illegal build ' + b.id + ': ' + JSON.stringify(b));
  const base = BASE_OF_ART[b.art];
  if (!base || !C.fighters[base]) throw new Error('NWMAP1 no base fighter for art ' + b.art);
  const stats = (b.t2 ? foldT2 : fold)(b.attrs);
  C.fighters[b.id] = { ...C.fighters[base], id: b.id, stats };
  C.decks[b.id] = (b.deck && C.decks[b.deck]) || C.decks[base];
  R.nwMapAttrs = R.nwMapAttrs || {};
  R.nwMapArt = R.nwMapArt || {};
  R.nwMapAttrs[b.id] = { ...b.attrs };
  R.nwMapArt[b.id] = b.art;
  if (R.nwMapPerk) R.nwMapPerk[b.id] = ownedOf(b.attrs);
  // the meter: his discipline's kind from the art, root cap = min(full, 1 + node points)
  const kind = KIND[b.art];
  if (!kind) throw new Error('NWMAP1 no meter kind for art ' + b.art);
  R.sigStyle = R.sigStyle || {};
  R.sigStyle[b.id] = kind;
  const k = b.tree ? b.tree.length : 0;
  const full = kind === 'COMBO' ? R.comboMax : kind === 'CHOP' ? R.chopMax : kind === 'CONTROL' ? R.ctlMax : R.thrMax;
  R.nwMapSigCap = R.nwMapSigCap || {};
  R.nwMapSigCap[b.id] = Math.min(full, 1 + k);
  if (k) { const t = {}; for (const code of b.tree) t[code] = 1; R.nwThr[b.id] = t; }
}

// the standard build lists
export const presetBuilds = (t2 = false) => PRESET_IDS.map((id) => ({ id, ...(t2 ? PRESETS_T2[id] : PRESETS[id]) }));
export const levelBuild = (id, level) => ({ id: id + '_L' + level, ...todayAt(id, level) });
export { gauntletBuilds, todayAt };
