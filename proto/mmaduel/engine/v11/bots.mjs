// v1.1 bots (MMACORE2). They see the board through view.mjs only: tells, revealed cards, public piles, history.
// LOOKAHEAD: commit = every legal plan x determinized samples (1-ply); defence = a belief over each hidden slot built from the
// attacker's public deck and the revealed history, Reads spent where the value of knowing is highest (the answer changes).
// LOOKAHEAD_NOREAD: the same bot that never Reads. GREEDY / RANDOM / ATTACK_NODEF / DEFEND: the baselines.
import { opp, pmod, here } from './state.mjs';
import { cardOf, placeOK, reactionFits, reactionScore, contestOdds, attackScore, defenseScore, hitChance, critChance,
  ctrlAtt, ctrlDef, ctrlChance } from './odds.mjs';
import { publicStrip, currentSlot, readCard, knownOut } from './view.mjs';
import { enumeratePlans, stripPlan, simulate, planEV } from './sim.mjs';
import { makeRng } from '../rng.mjs';

// ---------------- defence: belief and values ----------------
const CARD_COST = 0.7;
function harm(st, a, c, zone) {
  const f = st.f[a], d = opp(a);
  if (c.kind === 'STRIKE') {
    const hit = hitChance(attackScore(st, a, c, false), defenseScore(st, d)) / 100, cr = critChance(st, a, c) / 100;
    const dm = Math.max(0, c.dmg + pmod(f.s.power));
    const zw = zone === 'HEAD' ? 1.3 : zone === 'BODY' ? 1.0 : 0.9;
    return { hit, dm, cr, v: hit * (dm + 2 * cr) * zw + (zone === 'HEAD' && !st.ground && dm + 2 >= st.rules.kdDamage ? hit * (dm >= st.rules.kdDamage ? 4 : 4 * cr) : 0) };
  }
  if (c.kind === 'FEINT' || c.tell !== 'ATTACK') return { v: 0 };
  const ch = ctrlChance(st, a, c, ctrlAtt(st, a, c), ctrlDef(st, d, c)) / 100;
  const ch2 = ctrlChance(st, a, c, ctrlAtt(st, a, c) - 2, ctrlDef(st, d, c)) / 100;
  const prog = st.sub && st.sub.att === a ? st.sub.progress : 0;
  const w = { TAKEDOWN: 4 + 1.5 * (st.f[a].s.grappling - st.f[d].s.grappling), CLINCH: 1.2, PULL_GUARD: 2 + st.f[a].s.grappling - st.f[d].s.grappling,
    GROUND: 2.5, SUB: prog + 1 >= st.rules.subMax ? 60 : 3 + 3 * prog, FOLLOW: 3 }[c.kind] || 1;
  return { ch, ch2, v: ch * Math.max(0.5, w), w: Math.max(0.5, w) };
}
// What reaction card rc prevents against card c aimed at zone (in harm units); a reaction that does not fit FAILS.
export function prevented(st, a, rc, c, zone) {
  if (c.kind === 'FEINT') return -0.6; // the attacker gains momentum; the card and token are gone
  if (!reactionFits(rc, c, zone)) return 0;
  const h = harm(st, a, c, zone), d = opp(a);
  const att = c.kind === 'STRIKE' ? attackScore(st, a, c, false) : ctrlAtt(st, a, c);
  const o = contestOdds(reactionScore(st, d, rc, c) - att);
  const full = o.full / 100, part = o.partial / 100;
  if (c.kind === 'STRIKE') {
    const R = rc.reaction, eff = Math.max(0.5, h.dm + 2 * h.cr), pf = Math.min(1, (R.partial || 1) / eff);
    if (R.kind === 'BLOCK') {
      const blk = R.block + Math.max(0, Math.floor((st.f[d].s.defense - 1) / 2));
      return h.v * (full * Math.min(1, blk / eff) + part * pf);
    }
    return h.v * (full + part * pf);
  }
  return full * h.v + part * (h.ch - h.ch2) * h.w;
}

// Belief over the card in a hidden slot: public deck count minus public piles, filtered by the tell and the timing,
// legal where the fight is, weighted by how often this attacker showed it under the same tell before (history).
export function belief(st, a, slotInfo, deckIds) {
  const out = knownOut(st, a), cnt = {};
  for (const id of deckIds) cnt[id] = (cnt[id] || 0) + 1;
  const hist = {};
  for (const h of st.hist) if (h.p === a && h.tell === slotInfo.tell && h.timing === slotInfo.timing) {
    hist[h.card] = (hist[h.card] || 0) + 1;
    if (h.zone) hist[h.card + ':' + h.zone] = (hist[h.card + ':' + h.zone] || 0) + 1;
  }
  const B = [];
  let tot = 0;
  for (const id of Object.keys(cnt)) {
    const c = st.C[id];
    if (c.kind === 'REACTION' || c.tell !== slotInfo.tell || c.timing !== slotInfo.timing) continue;
    const n = cnt[id] - (out[id] || 0);
    if (n <= 0 || !placeOK(st, a, c)) continue;
    const w0 = n * (1 + 1.5 * (hist[id] || 0));
    const zs = c.zones.length ? c.zones : [null];
    let zt = 0; for (const z of zs) zt += 1 + (hist[id + ':' + z] || 0);
    for (const z of zs) { const w = w0 * (1 + (hist[id + ':' + z] || 0)) / zt; B.push({ c, z, w }); tot += w; }
  }
  if (!tot) return [];
  for (const b of B) b.w /= tot;
  return B;
}

const deckOf = (st, a) => st.decks[a]; // the public decklist

function bestReaction(st, a, B, opts) {
  let best = null, bv = -Infinity;
  for (const iid of opts) {
    const rc = cardOf(st, iid);
    let v = 0; for (const b of B) v += b.w * prevented(st, a, rc, b.c, b.z);
    if (v > bv) { bv = v; best = iid; }
  }
  return { iid: best, v: bv - CARD_COST };
}
function voi(st, a, B, opts) {
  if (!B.length) return 0;
  let informed = 0;
  for (const b of B) {
    let m = 0;
    for (const iid of opts) m = Math.max(m, prevented(st, a, cardOf(st, iid), b.c, b.z) - CARD_COST);
    informed += b.w * m;
  }
  return informed - Math.max(0, bestReaction(st, a, B, opts).v);
}

export function makeDefender({ reads = true, oracle = false } = {}) {
  const cache = { key: null };
  const reactOpts = (st, d) => st.f[d].hand.filter((i) => cardOf(st, i).kind === 'REACTION');
  function slotBelief(st, a, t, k) {
    if (oracle) { // CONTROL ARM ONLY: peeks at the hidden card (the most perfect information could buy)
      const s = st.plan.cards.find((x) => t >= x.start && t < x.start + x.width);
      return s ? [{ c: cardOf(st, s.iid), z: s.zone, w: 1 }] : [];
    }
    const strip = publicStrip(st);
    if (t === currentSlot(st, k)) { const r = readCard(st, k); if (r) return [{ c: st.C[r.id], z: r.zone, w: 1 }]; }
    const s = strip[t];
    if (s.card) return [{ c: st.C[s.card], z: s.zone, w: 1 }];
    return belief(st, a, s, deckOf(st, a));
  }
  return {
    read(st, d, k) {
      if (!reads || st.f[d].reads <= 0) return null;
      const a = opp(d), opts = reactOpts(st, d);
      if (!opts.length || st.f[d].token <= 0) return null;
      const strip = publicStrip(st), cur = currentSlot(st, k);
      let bestT = null, bv = 0;
      for (let t = cur; t < 4; t++) {
        const s = strip[t];
        if (!s || s.card || s.tell !== 'ATTACK') continue;
        const v = voi(st, a, slotBelief(st, a, t, k), opts) * (t === cur ? 1 : 0.7);
        if (v > bv) { bv = v; bestT = t; }
      }
      const R = st.rules, f = st.f[d];
      const theta = f.reads >= R.readsMax ? 0.15 : st.round === R.rounds ? 0.25 : 0.5;
      return bv >= theta ? bestT : null;
    },
    react(st, d, k, opts) {
      const a = opp(d), cur = currentSlot(st, k), strip = publicStrip(st);
      const now = bestReaction(st, a, slotBelief(st, a, cur, k), opts);
      let later = 0;
      for (let t = cur + 1; t < 4; t++) {
        const s = strip[t];
        if (!s || s.tell !== 'ATTACK' || s.resolved) continue;
        later = Math.max(later, bestReaction(st, a, slotBelief(st, a, t, k), opts).v * (s.card ? 0.95 : 0.8));
      }
      return now.v > Math.max(0.25, later) ? now.iid : null;
    },
  };
}

// ---------------- the bots ----------------
export function makeLookahead(seed, { k1 = 3, k2 = 8, top = 6, reads = true, oracle = false, react = true } = {}) {
  const rng = makeRng(seed), def = makeDefender({ reads: reads && !oracle, oracle });
  const simDef = tellDefender();
  return {
    name: oracle ? 'LOOKAHEAD_ORACLE' : reads ? 'LOOKAHEAD' : 'LOOKAHEAD_NOREAD',
    commit(st, pi) {
      const plans = enumeratePlans(st, pi);
      if (plans.length === 1) return [];
      const seeds1 = Array.from({ length: k1 }, () => rng.u32());
      const scored = plans.map((p) => {
        const sp = stripPlan(p);
        let v = 0; for (const s of seeds1) v += simulate(st, pi, sp, makeRng(s), simDef);
        return { sp, v: v / k1 };
      });
      scored.sort((x, y) => y.v - x.v);
      const seeds2 = Array.from({ length: k2 }, () => rng.u32());
      let best = scored[0], bv = -Infinity;
      for (const s of scored.slice(0, top)) {
        let v = s.v * k1; for (const x of seeds2) v += simulate(st, pi, s.sp, makeRng(x), simDef);
        v /= k1 + k2;
        if (v > bv) { bv = v; best = s; }
      }
      return best.sp;
    },
    read: react ? def.read : () => null, react: react ? def.react : () => null,
  };
}

// The defender used INSIDE simulations and by GREEDY: blind, by the tell alone, on the first ATTACK it sees.
export function tellDefender() {
  return {
    read: () => null,
    react(st, d, k, opts) {
      const strip = publicStrip(st), cur = currentSlot(st, k), s = strip[cur];
      for (let t = 0; t < cur; t++) if (strip[t] && strip[t].tell === 'ATTACK') return null; // only the first attack
      const want = st.ground || st.kd ? ['GROUND_ESCAPE', 'BLOCK'] : s.timing === 'SLOW' ? ['SPRAWL', 'CLINCH_DEFENSE', 'FRAME', 'BLOCK'] : ['BLOCK', 'EVADE', 'PARRY'];
      for (const kind of want) { const i = opts.find((x) => cardOf(st, x).reaction.kind === kind); if (i != null) return i; }
      return opts[0];
    },
  };
}
export function makeGreedy() {
  const td = tellDefender();
  return {
    name: 'GREEDY',
    commit(st, pi) {
      let best = [], bv = 0;
      for (const p of enumeratePlans(st, pi)) { const v = planEV(st, pi, p); if (v > bv) { bv = v; best = p; } }
      return stripPlan(best);
    },
    read: td.read, react: td.react,
  };
}
export function makeRandom(seed) {
  const rng = makeRng(seed);
  return {
    name: 'RANDOM',
    commit(st, pi) { const P = enumeratePlans(st, pi); return stripPlan(P[rng.int(P.length)]); },
    read(st, d, k) { if (rng.float() > 0.2) return null; const t = currentSlot(st, k) + rng.int(4 - currentSlot(st, k)); return t; },
    react(st, d, k, opts) { return rng.float() < 0.5 ? opts[rng.int(opts.length)] : null; },
  };
}
// Designer baselines (12.4): always attack, target-aware, no defence; always defend.
export function makeAttackNoDef() {
  return {
    name: 'ATTACK_NODEF',
    commit(st, pi) {
      const o = st.f[opp(pi)], R = st.rules;
      const zoneW = { HEAD: 1 + (1 - o.head / R.head) * 2, BODY: 1 + (1 - o.body / R.body) * 2, LEGS: 1 + (1 - o.legs / R.legs) * 2 };
      let best = [], bv = 0;
      for (const p of enumeratePlans(st, pi)) {
        let v = 0;
        for (const x of p) { const c = cardOf(st, x.iid); if (c.kind === 'STRIKE') v += (c.dmg + 0.5) * zoneW[x.zone]; else if (c.tell === 'ATTACK' && c.kind !== 'FEINT') v += 2; else if (c.kind === 'MOVE') v += 0.1; }
        if (v > bv) { bv = v; best = p; }
      }
      return stripPlan(best);
    },
    read: () => null, react: () => null,
  };
}
export function makeDefend() {
  return {
    name: 'DEFEND',
    commit(st, pi) {
      for (const p of enumeratePlans(st, pi)) if (p.length === 1 && ['RECOVERY', 'STANDUP', 'ESCAPE'].includes(cardOf(st, p[0].iid).kind) && st.f[pi].sta < 8) return stripPlan(p);
      return [];
    },
    read(st, d, k) { const s = publicStrip(st)[currentSlot(st, k)]; return s.tell === 'ATTACK' ? currentSlot(st, k) : null; },
    react(st, d, k, opts) { const r = readCard(st, k); if (!r) return opts[0]; const i = opts.find((x) => reactionFits(cardOf(st, x), st.C[r.id], r.zone)); return i ?? null; },
  };
}
