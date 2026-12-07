// v1.2 (MMACORE3): the v11 grid unchanged in kind; reactions by family, Basic Cover as the blind fallback.
// v1.1 fixed plans (MMACORE1's 52-plan grid ported, plus Read-using twins). A plan never looks at the opponent's
// cards or tells beyond the rule it is named for. Offence = how to score a legal plan; reaction rule; Read mode; recover-at.
import { cardOf, reactionFits } from './odds.mjs';
import { pmod } from './state.mjs';
import { enumeratePlans, stripPlan } from './sim.mjs';
import { publicStrip, currentSlot, readCard } from './view.mjs';

const dmgOf = (p, pi, c) => Math.max(0, c.dmg + pmod(p.f[pi].s.power));
const OFF = {
  MAX: (x, c, pi) => (c.kind === 'STRIKE' ? dmgOf(x.proj, pi, c) : 0),
  HEAD: (x, c, pi) => (c.kind === 'STRIKE' ? (x.zone === 'HEAD' ? 1 : 0.1) * dmgOf(x.proj, pi, c) : 0),
  BODY: (x, c, pi) => (c.kind === 'STRIKE' ? (x.zone === 'BODY' ? 1 : 0.1) * dmgOf(x.proj, pi, c) : 0),
  LEGS: (x, c, pi) => (c.kind === 'STRIKE' ? (x.zone === 'LEGS' ? 1 : 0.1) * dmgOf(x.proj, pi, c) : 0),
  TD: (x, c, pi) => ({ TAKEDOWN: 10, GROUND: 6, SUB: 4, FOLLOW: 5, CLINCH: 3 }[c.kind] || (c.family === 'GROUND_STRIKE' ? 3 : c.kind === 'STRIKE' ? 0.1 * dmgOf(x.proj, pi, c) : 0)),
  SUB: (x, c, pi) => ({ SUB: 10, PULL_GUARD: 8, GROUND: 6, TAKEDOWN: 5, CLINCH: 3, FOLLOW: 4 }[c.kind] || (c.kind === 'STRIKE' ? 0.1 * dmgOf(x.proj, pi, c) : 0)),
  COMBO: (x, c) => (c.kind === 'STRIKE' ? 3 - c.sta : 0),
  CLINCH: (x, c, pi) => ({ CLINCH: 8, TAKEDOWN: c.source_positions.includes('CLINCH') ? 6 : 1, PULL_GUARD: 4 }[c.kind] || (c.kind === 'STRIKE' && c.ranges.includes('CLOSE') ? 0.5 * dmgOf(x.proj, pi, c) : 0)),
  FEINT: (x, c, pi, i) => (c.kind === 'FEINT' ? (i === 0 ? 10 : 0) : c.kind === 'STRIKE' ? dmgOf(x.proj, pi, c) : 0),
  SETUP: (x, c, pi, i) => (c.kind === 'SETUP' || c.kind === 'SPECIAL' || c.kind === 'MOMENTUM' ? (i === 0 ? 10 : 0) : c.kind === 'STRIKE' ? dmgOf(x.proj, pi, c) : 0),
  PASSIVE: () => -100,
};
export const OFFENCES = Object.keys(OFF);
function offencePlan(st, pi, off, rec) {
  if (off === 'PASSIVE') return [];
  let best = [], bv = 0, bs = 0;
  const low = rec && st.f[pi].sta < rec;
  for (const p of enumeratePlans(st, pi)) {
    let v = 0, sta = 0;
    p.forEach((x, i) => {
      const c = cardOf(st, x.iid);
      v += OFF[off](x, c, pi, i); sta += c.sta;
      if (c.kind === 'RECOVERY') v += low ? 20 : 0;
      if (c.kind === 'MOVE' && (x.zone || c.dir) === 'CLOSER') v += 0.3;
      if (c.kind === 'STANDUP' || c.kind === 'ESCAPE') v += 2;
    });
    if (v > bv || (v === bv && v > 0 && sta < bs)) { bv = v; best = p; bs = sta; }
  }
  return stripPlan(best);
}

const KIND_FOR = (s, st) => (st.ground || st.kd ? ['GROUND_ESCAPE', 'BLOCK'] : s.timing === 'SLOW' ? ['SPRAWL', 'CLINCH_DEFENSE', 'FRAME', 'BLOCK'] : ['BLOCK', 'EVADE', 'PARRY']);
function firstAttack(st, k) { const strip = publicStrip(st), cur = currentSlot(st, k); for (let t = 0; t < cur; t++) if (strip[t] && strip[t].tell === 'ATTACK') return false; return true; }
function blindPick(st, k, opts, onlyBlock) {
  const s = publicStrip(st)[currentSlot(st, k)];
  for (const kind of KIND_FOR(s, st)) {
    if (onlyBlock && kind !== 'BLOCK') continue;
    const i = opts.find((x) => cardOf(st, x).reaction.kind === kind); if (i != null) return i;
  }
  return onlyBlock ? null : opts.find((x) => cardOf(st, x).basic) ?? opts[0];
}
const REACT = {
  NEVER: () => null,
  FIRST: (st, d, k, opts) => blindPick(st, k, opts, false),
  BIG: (st, d, k, opts) => (publicStrip(st)[currentSlot(st, k)].timing === 'SLOW' ? blindPick(st, k, opts, false) : null),
  BLOCK: (st, d, k, opts) => blindPick(st, k, opts, true),
};
export const REACTIONS = Object.keys(REACT);

export function makePlan(off, rx, rec = 4, readMode = 'IGN') {
  return {
    name: off + '/' + rx + '/rec' + rec + (readMode === 'READ' ? '/READ' : ''),
    commit: (st, pi) => offencePlan(st, pi, off, rec),
    read(st, d, k) {
      if (readMode !== 'READ' || rx === 'NEVER') return null;
      const s = publicStrip(st)[currentSlot(st, k)];
      return s.tell === 'ATTACK' && firstAttack(st, k) ? currentSlot(st, k) : null;
    },
    react(st, d, k, opts) {
      if (!firstAttack(st, k)) return null;
      const r = readMode === 'READ' ? readCard(st, k) : null;
      if (!r) return REACT[rx](st, d, k, opts);
      if (rx === 'NEVER') return null;
      const c = st.C[r.id];
      if (rx === 'BIG' && !(c.dmg >= 4 || (c.tell === 'ATTACK' && c.kind !== 'STRIKE' && c.kind !== 'FEINT'))) return null;
      return opts.find((x) => (rx !== 'BLOCK' || cardOf(st, x).reaction.kind === 'BLOCK') && reactionFits(st, cardOf(st, x), c, r.zone) != null) ?? null;
    },
  };
}
export function allPlans() {
  const out = [];
  for (const o of OFFENCES) for (const r of REACTIONS) for (const m of ['IGN', 'READ']) if (!(r === 'NEVER' && m === 'READ')) out.push([o, r, 4, m]);
  for (const o of ['MAX', 'TD', 'HEAD', 'BODY']) for (const rec of [0, 6]) out.push([o, 'BLOCK', rec, 'IGN']);
  return out;
}
export const planName = ([o, r, rec, m]) => o + '/' + r + '/rec' + rec + (m === 'READ' ? '/READ' : '');
export function parsePlan(name) { const [o, r, rec, m] = name.split('/'); return makePlan(o, r, +rec.replace('rec', ''), m || 'IGN'); }
