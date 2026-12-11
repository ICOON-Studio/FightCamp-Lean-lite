// NWMAP1 items 2 + 7 (S615): the four presets re-fitted (Arm T1: five attributes, one Technique
// bar), todayAt(level) for the level screens, and the Gauntlet's eight men as legal builds
// (level + spread + picks). Arm T2 — Technique split into Wrestling / Ground, six attributes — is
// defined here too but runs ONLY if Arm T1 fails bar (a) (docs/NWMAP1_RESULT.md).
import { ATTRS, ATTRS_T2, FLOOR, budget, budgetOf, legalBuild } from './attrs.mjs';

export const BASE_OF_ART = { BOXING: 'fighter_pressure_boxer', DUTCH_KICKBOXING: 'fighter_kickboxer', FREESTYLE: 'fighter_chain_wrestler', BJJ: 'fighter_bjj_technician' };
export const ART_OF_BASE = Object.fromEntries(Object.entries(BASE_OF_ART).map(([a, b]) => [b, a]));
// content_v19's art names -> NWGREY4/tree4's (build2 ARTS) for the tree draws
export const TREE_ART = { BOXING: 'BOXING', DUTCH_KICKBOXING: 'KICKBOXING', FREESTYLE: 'WRESTLING', BJJ: 'BJJ' };

// Arm T1 (the locked pick): level 20, budget 102 (all four exactly on budget), fold aligned with
// LIVE's stats wherever one bar allows it (docs/nwmap1/scaling.md carries the table; wr = gr under
// T1 is the structural change: Wrestler gr 3 -> 5, BJJ wr 3 -> 5, Boxer gr 1 -> 2).
export const PRESETS = {
  fighter_pressure_boxer: { art: 'BOXING', level: 20, attrs: { POW: 21, SPD: 24, TEC: 14, IQ: 19, COND: 24 } },
  fighter_kickboxer: { art: 'DUTCH_KICKBOXING', level: 20, attrs: { POW: 19, SPD: 21, TEC: 19, IQ: 19, COND: 24 } },
  fighter_chain_wrestler: { art: 'FREESTYLE', level: 20, attrs: { POW: 18, SPD: 15, TEC: 25, IQ: 20, COND: 24 } },
  fighter_bjj_technician: { art: 'BJJ', level: 20, attrs: { POW: 18, SPD: 15, TEC: 25, IQ: 20, COND: 24 } },
};
export const PRESET_IDS = Object.keys(PRESETS);

// Arm T2 (only if T1 fails bar (a)): six attributes — Technique splits into WRE (takedowns) and
// GND (ground and submissions); folds wr = floor(WRE/5), gr = floor(GND/5), everything else as T1.
export { ATTRS_T2 };
export function foldT2(b) {
  const x = (v) => Math.max(0, Math.min(5, Math.floor(v / 5)));
  return { power: x(b.POW), speed: x(b.SPD), accuracy: x(b.POW), wrestling: x(b.WRE), grappling: x(b.GND), defense: x(b.IQ), cardio: x(b.COND), composure: x(b.IQ) };
}
export const PRESETS_T2 = {
  fighter_pressure_boxer: { art: 'BOXING', level: 20, attrs: { POW: 21, SPD: 24, WRE: 14, GND: 9, IQ: 19, COND: 15 } },
  fighter_kickboxer: { art: 'DUTCH_KICKBOXING', level: 20, attrs: { POW: 19, SPD: 21, WRE: 14, GND: 14, IQ: 19, COND: 15 } },
  fighter_chain_wrestler: { art: 'FREESTYLE', level: 20, attrs: { POW: 15, SPD: 15, WRE: 25, GND: 15, IQ: 20, COND: 12 } },
  fighter_bjj_technician: { art: 'BJJ', level: 20, attrs: { POW: 15, SPD: 15, WRE: 15, GND: 25, IQ: 20, COND: 12 } },
};

// todayAt(level): the preset scaled to that level's budget — proportional, integers, exactly on
// budget, floor 9 (level 1 = all 9s). Level 20 returns the preset itself.
export function todayAt(id, level, t2 = false) {
  const src = (t2 ? PRESETS_T2 : PRESETS)[id], keys = t2 ? ATTRS_T2 : ATTRS;
  const b = budgetOf(keys, level), base = keys.length * FLOOR;
  const full = budgetOf(keys, src.level), k = full === base ? 0 : (b - base) / (full - base);
  const raw = keys.map((a) => FLOOR + (src.attrs[a] - FLOOR) * k);
  const out = {}, floors = raw.map(Math.floor);
  let left = b - floors.reduce((n, x) => n + x, 0);
  const order = raw.map((x, i) => [x - floors[i], i]).sort((p, q) => q[0] - p[0]);
  for (let i = 0; i < keys.length; i++) out[keys[i]] = floors[i];
  for (let i = 0; left > 0; i = (i + 1) % keys.length, left--) out[keys[order[i][1]]] += 1;
  const build = { art: src.art, level, attrs: out };
  if (!legalBuild(build)) throw new Error('todayAt ' + id + ' L' + level + ' illegal: ' + JSON.stringify(out));
  return build;
}

// The Gauntlet's eight men (run/run_rules.json's ladder): each a legal build — his level is the
// level the player reaches at that bout (the player starts level 1 and gains a level a bout, so
// bout i is level 1+i and so is man i), his spread is themed on his intro, his picks are his
// slot art's kit (the base deck).
export const GAUNTLET = [
  { name: 'Danny Roe', nick: 'Short Fuse', base: 'fighter_pressure_boxer', level: 1, attrs: { POW: 9, SPD: 9, TEC: 9, IQ: 9, COND: 9 } },
  { name: 'Marco Vidal', nick: 'Cold Measure', base: 'fighter_kickboxer', level: 2, attrs: { POW: 9, SPD: 11, TEC: 9, IQ: 9, COND: 10 } },
  { name: 'Tomas Kerr', nick: 'Hard Patience', base: 'fighter_chain_wrestler', level: 3, attrs: { POW: 10, SPD: 9, TEC: 13, IQ: 9, COND: 10 } },
  { name: 'Ivo Brandt', nick: 'Heavy Rhythm', base: 'fighter_pressure_boxer', level: 4, attrs: { POW: 13, SPD: 11, TEC: 10, IQ: 10, COND: 10 } },
  { name: 'Sami Okoro', nick: 'Slow Burn', base: 'fighter_chain_wrestler', level: 5, attrs: { POW: 12, SPD: 10, TEC: 14, IQ: 11, COND: 10 } },
  { name: 'Lev Marsh', nick: 'Undertow', base: 'fighter_bjj_technician', level: 6, attrs: { POW: 13, SPD: 11, TEC: 16, IQ: 11, COND: 9 } },
  { name: 'Rui Castell', nick: 'Iron Pulse', base: 'fighter_kickboxer', level: 7, attrs: { POW: 16, SPD: 14, TEC: 14, IQ: 10, COND: 9 } },
  { name: 'Owen Hale', nick: 'Last Word', base: 'fighter_bjj_technician', level: 8, attrs: { POW: 15, SPD: 13, TEC: 17, IQ: 12, COND: 9 } },
];
export const gauntletId = (i) => 'nwm1_g' + i;
export function gauntletBuilds() {
  return GAUNTLET.map((m, i) => {
    const build = { id: gauntletId(i), art: ART_OF_BASE[m.base], level: m.level, attrs: { ...m.attrs }, deck: m.base };
    if (!legalBuild(build)) throw new Error('gauntlet man ' + i + ' illegal: ' + JSON.stringify(build));
    return build;
  });
}
