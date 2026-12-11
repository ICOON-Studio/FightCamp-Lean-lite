// v1.2 (MMACORE3): the v11 bots, reactions by family (patch 4) with Basic Cover always an option; REACTIVE added (patch 9
// policy 3: greedy offence, blind tell/history defence, no Reads). v1.1 bots (MMACORE2). They see the board through view.mjs only: tells, revealed cards, public piles, history.
// LOOKAHEAD: commit = every legal plan x determinized samples (1-ply); defence = a belief over each hidden slot built from the
// attacker's public deck and the revealed history, Reads spent where the value of knowing is highest (the answer changes).
// LOOKAHEAD_NOREAD: the same bot that never Reads. GREEDY / RANDOM / ATTACK_NODEF / DEFEND: the baselines.
import { opp, pmod, here } from './state.mjs';
import { cardOf, placeOK, reactionFits, reactionScore, contestOdds, attackScore, defenseScore, hitChance, critChance,
  ctrlAtt, ctrlDef, ctrlChance, isBlock, blockFull, rxOdds, misfitPunished } from './odds.mjs';
import { coverLeft } from './resolve.mjs';
import { publicStrip, currentSlot, readCard, knownOut, kindBand } from './view.mjs';
import { enumeratePlans, stripPlan, simulate, planEV } from './sim.mjs';
import { makeRng } from '../rng.mjs';
import * as G15 from '../v15g/guard.mjs'; // GUARDPOOL1 hooks (off unless a v15g key is set)
import * as A2 from '../answer2/a2.mjs'; // ANSWER2 hooks (off unless rules.answersPerTurn > 1)
import * as CB from '../comeback1/cb.mjs'; // COMEBACK1 hooks (off unless rules.comeback)
import * as KD2 from '../comeback2/kd2.mjs'; // COMEBACK2 (off unless a kd2 key is set)
import * as CL from '../clinch1/cl.mjs'; // CLINCH1 (off unless rules.clinch1)
import { simulateCL } from '../clinch1/sim_cl.mjs'; // CLINCH1: the simulation with the clinch values
import * as RI from '../ruleideas1/ri.mjs'; // RULEIDEAS1 D (off unless rules.seenIt)
import { simulateRI } from '../ruleideas1/sim_ri.mjs'; // RULEIDEAS1 A: the kept counters' value (off unless rules.keptCounters)

// ---------------- defence: belief and values ----------------
const CARD_COST = 0.7;
const cost = (st, iid) => (cardOf(st, iid).basic ? 0.2 : CARD_COST) + G15.botCost(st, cardOf(st, iid)); // Basic Cover spends only the token; GUARDPOOL1: + breath
export function harm(st, a, c, zone) {
  const f = st.f[a], d = opp(a);
  if (c.kind === 'STRIKE') {
    const hit = hitChance(attackScore(st, a, c, false), defenseScore(st, d)) / 100, cr = critChance(st, a, c) / 100;
    const dm = Math.max(0, c.dmg + pmod(f.s.power));
    const zw = zone === 'HEAD' ? 1.3 : zone === 'BODY' ? 1.0 : 0.9;
    if (c.cb && CB.on(st)) { const kv = CB.kdValue(st, c, hit); if (kv) return { hit, dm, cr, kv, v: hit * (dm + 2 * cr) * zw + kv }; } // COMEBACK1: unanswered = a sure knockdown
    const cx = st.rules.clinch1 && !st.clBlind ? CL.cutHarm(st, a, c, zone, hit) : 0; // CLINCH1: a head strike on a cut man
    if (cx) return { hit, dm, cr, v: cx + hit * (dm + 2 * cr) * zw + (zone === 'HEAD' && !st.ground && dm + 2 >= st.rules.kdDamage ? (st.rules.kd2 ? hit * (dm >= st.rules.kdDamage ? 1 : cr) * KD2.kdW(st) : hit * (dm >= st.rules.kdDamage ? 4 : 4 * cr)) : 0) };
    return { hit, dm, cr, v: hit * (dm + 2 * cr) * zw + (zone === 'HEAD' && !st.ground && dm + 2 >= st.rules.kdDamage ? (st.rules.kd2 ? hit * (dm >= st.rules.kdDamage ? 1 : cr) * KD2.kdW(st) : hit * (dm >= st.rules.kdDamage ? 4 : 4 * cr)) : 0) }; // COMEBACK2: a knockdown worth more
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
export function prevented(st, a, rc, c, zone, noCtr = false) {
  if (c.kind === 'FEINT') return -0.6; // the attacker gains momentum; the card and token are gone
  if (CL.priceOn(st) && reactionFits(st, rc, c, zone) == null) return 0; // CLINCHTOOL1: a wrong priced guess cannot prevent the attack
  if (G15.isGuard(st, rc)) return 0; // GUARDPOOL1: a Guard is priced over the whole turn (pickGuard), not here
  if (misfitPunished(st, rc, c, zone)) return -misfitCost(st, a, c, zone); // MMACORE4 MISFIT: a wrong guess opens a window
  if (reactionFits(st, rc, c, zone) == null) return 0;
  const h = harm(st, a, c, zone), d = opp(a);
  const att = c.kind === 'STRIKE' ? attackScore(st, a, c, false) : ctrlAtt(st, a, c);
  const o = st.rules.coverCap ? rxOdds(st, rc, reactionScore(st, d, rc, c, zone) - att) : contestOdds(reactionScore(st, d, rc, c, zone) - att);
  const full = o.full / 100, part = o.partial / 100;
  const ctr = !noCtr && st.rules.specCounter && !rc.basic ? full * st.rules.specCounter * 1.3 : 0; // MMACORE4 SPECCOUNTER
  if (ctr) return ctr + prevented(st, a, rc, c, zone, true);
  if (c.kind === 'STRIKE') {
    const R = rc.reaction, eff = Math.max(0.5, h.dm + 2 * h.cr), pf = Math.min(1, (R.partial || 1) / eff);
    const kv = h.kv || 0, hv = h.v - kv; // COMEBACK1: any answer that does not FAIL stops the knockdown whole
    if (isBlock(rc)) {
      const blk = blockFull(st, d, rc);
      return hv * (full * Math.min(1, blk / eff) + part * pf) + kv * (full + part);
    }
    return hv * (full + part * pf) + kv * (full + part);
  }
  return full * h.v + part * (h.ch - h.ch2) * h.w;
}

// MMACORE4 MISFIT: the harm a wrong specialist adds (strike: +N damage when it lands; control: +N control score).
function misfitCost(st, a, c, zone) {
  const N = st.rules.misfitPunish, d = opp(a);
  if (c.kind === 'STRIKE') { const h = harm(st, a, c, zone); return h.hit * N * (zone === 'HEAD' ? 1.3 : zone === 'BODY' ? 1.0 : 0.9); }
  const h = harm(st, a, c, zone), ch3 = ctrlChance(st, a, c, ctrlAtt(st, a, c) + N, ctrlDef(st, d, c)) / 100;
  return (ch3 - h.ch) * h.w;
}

// Belief over the card in a hidden slot: public deck count minus public piles, filtered by the tell and the timing,
// legal where the fight is, weighted by how often this attacker showed it under the same tell before (history).
export function belief(st, a, slotInfo, deckIds) {
  const out = knownOut(st, a), cnt = {};
  for (const id of deckIds) cnt[id] = (cnt[id] || 0) + 1;
  const hist = {};
  for (const h of st.hist) if (h.p === a && h.tell === slotInfo.tell && (slotInfo.timing == null || h.timing === slotInfo.timing)) {
    hist[h.card] = (hist[h.card] || 0) + 1;
    if (h.zone) hist[h.card + ':' + h.zone] = (hist[h.card + ':' + h.zone] || 0) + 1;
  }
  const B = [];
  let tot = 0;
  for (const id of st.basicIds) if (st.C[id].kind !== 'REACTION') cnt[id] = 1; // basic actions: always available, public
  if (st.rules.kit) for (const id of st.rules.kit[st.f[a].id] || []) cnt[id] = 1; // TOURNEY1: his own kit is public too
  if (CB.on(st)) CB.beliefAdd(st, a, cnt); // COMEBACK1: his lit chance is public
  for (const id of Object.keys(cnt)) {
    const c = st.C[id];
    if (c.kind === 'REACTION' || c.tell !== slotInfo.tell || (slotInfo.timing != null && c.timing !== slotInfo.timing)) continue;
    const kindB = st.rules.tellBand === 'kind' && slotInfo.band; // TOURNEY1 BANDK: strike or grapple, no zone
    if (kindB) { if (kindBand(c, st.rules) !== slotInfo.band) continue; } else if (slotInfo.band && bandOf(c) !== 'ANY' && !bandOf(c).includes(slotInfo.band)) continue; // MMACORE4 TELLBAND
    if (st.rules.seenIt && RI.seenOf(st, opp(a)).includes(id)) continue; // RULEIDEAS1 D: a hidden slot is never a card he saw land (it would show)
    const n = cnt[id] - (out[id] || 0);
    if (n <= 0 || !placeOK(st, a, c, !!st.clBlind)) continue; // CLINCH1: the blind bot fears grip cards without the grip
    const w0 = n * (1 + 1.5 * (hist[id] || 0));
    const zs = c.zones.length ? c.zones : [null];
    let zt = 0; for (const z of zs) zt += 1 + (hist[id + ':' + z] || 0);
    for (const z of zs) { if (slotInfo.band && !kindB && z && z !== slotInfo.band) continue; const w = w0 * (1 + (hist[id + ':' + z] || 0)) / zt; B.push({ c, z, w }); tot += w; }
  }
  if (!tot) return [];
  for (const b of B) b.w /= tot;
  return B;
}

const deckOf = (st, a) => st.decks[a]; // the public decklist
// MMACORE4 TELLBAND: the band a card can show on the strip - its target zones for a strike, GRAPPLE for any other attack.
export const bandOf = (c) => (c.tell !== 'ATTACK' ? 'ANY' : c.zones.length ? c.zones : ['GRAPPLE']);

function bestReaction(st, a, B, opts) {
  let best = null, bv = -Infinity;
  for (const iid of opts) {
    const rc = cardOf(st, iid);
    let v = 0; for (const b of B) {
      v += b.w * prevented(st, a, rc, b.c, b.z);
      if (CL.priceOn(st) && reactionFits(st, rc, b.c, b.z) == null) v -= b.w * 0.8; // price=2 breath units at the bot's 0.4 value
      else if (CL.priceOn(st)) v -= b.w * 0.4;
    }
    v -= cost(st, iid);
    if (v > bv) { bv = v; best = iid; }
  }
  return { iid: best, v: bv };
}
function voi(st, a, B, opts) {
  if (!B.length) return 0;
  let informed = 0;
  for (const b of B) {
    let m = 0;
    for (const iid of opts) {
      const rc = cardOf(st, iid), price = CL.priceOn(st) ? (reactionFits(st, rc, b.c, b.z) == null ? 0.8 : 0.4) : 0;
      m = Math.max(m, prevented(st, a, rc, b.c, b.z) - cost(st, iid) - price);
    }
    informed += b.w * m;
  }
  return informed - Math.max(0, bestReaction(st, a, B, opts).v);
}

export function makeDefender({ reads = true, oracle = false, clBlind = false, seenBlind = false } = {}) {
  const cache = { key: null };
  const blind = (fn) => (clBlind ? (st, ...x) => { const o = st.clBlind; st.clBlind = 1; try { return fn(st, ...x); } finally { st.clBlind = o; } } : fn); // CLINCH1 control arm
  const reactOpts = (st, d) => st.f[d].hand.filter((i) => cardOf(st, i).kind === 'REACTION').concat(st.f[d].basics.filter((i) => cardOf(st, i).kind === 'REACTION' && coverLeft(st, d)));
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
  const D = {
    read(st, d, k) {
      // ORACLE (control arm): when a Read itself pays (arm readStakes), it spends its real Read tokens on the slot it is
      // about to answer, so the ceiling includes the Read payoff; with no stakes it never Reads (it already sees).
      if (oracle) {
        if (!st.rules.readStakes || st.f[d].reads <= 0 || st.f[d].token <= 0) return null;
        const opts = reactOpts(st, d), cur = currentSlot(st, k), s = publicStrip(st)[cur];
        if (!opts.length || !s || s.card || s.tell !== 'ATTACK') return null;
        return bestReaction(st, opp(d), slotBelief(st, opp(d), cur, k), opts).v > 0.25 ? cur : null;
      }
      if (!reads || st.f[d].reads <= 0) return null;
      const a = opp(d), opts = reactOpts(st, d);
      if (!opts.length || st.f[d].token <= 0) return null;
      const strip = publicStrip(st), cur = currentSlot(st, k);
      let bestT = null, bv = 0;
      for (let t = cur; t < 4; t++) {
        const s = strip[t];
        if (!s || s.card || s.tell !== 'ATTACK') continue;
        let v = voi(st, a, slotBelief(st, a, t, k), opts) * (t === cur ? 1 : 0.7);
        if (A2.on(st) && st.rules.answer2Read && A2.used(st, d) >= 1 && !st.f[d].a2read) v = Math.max(v, bestReaction(st, a, slotBelief(st, a, t, k), opts).v * (t === cur ? 1 : 0.7)); // ANSWER2: the Read also opens the second answer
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
      if (G15.on(st)) { const g = G15.pickGuard(st, a, k, opts, (t) => slotBelief(st, a, t, k), now.v, later, cost); if (g != null) return g; } // GUARDPOOL1
      if (A2.on(st)) { // ANSWER2: the same loop, the token count instead of the flag
        const pr = A2.price(st, d);
        if (st.f[d].token >= 2) { // a spare answer: what comes later is met by the next (perhaps limited) answer
          const lo = A2.laterOpts(st, d, opts);
          let later2 = 0;
          if (lo.length) for (let t = cur + 1; t < 4; t++) { const s = strip[t]; if (!s || s.tell !== 'ATTACK' || s.resolved) continue; later2 = Math.max(later2, (bestReaction(st, a, slotBelief(st, a, t, k), lo).v * (s.card ? 0.95 : 0.8) - 0.5 * (st.rules.answer2Cost || 0)) * A2.laterW(st, d, s)); } // ANSWER3: laterW (BX1)
          return now.v - pr > Math.max(0.25, later - Math.max(0, later2)) ? now.iid : null;
        }
        return now.v - pr > Math.max(0.25, later) ? now.iid : null;
      }
      return now.v > Math.max(0.25, later) ? now.iid : null;
    },
  };
  if (seenBlind) return { read: RI.blindTo(D.read), react: RI.blindTo(D.react) }; // RULEIDEAS1 D: the control bot blind to Seen it
  return clBlind ? { read: blind(D.read), react: blind(D.react) } : D; // CLINCH1
}

// ---------------- the bots ----------------
export function makeLookahead(seed, { k1 = 3, k2 = 8, top = 6, reads = true, oracle = false, react = true, readW, clBlind = false, planAgainstReader = false, seenBlind = false } = {}) {
  const rng = makeRng(seed), def = makeDefender({ reads: reads && !oracle, oracle, clBlind, seenBlind }); // RULEIDEAS1 D: seenBlind
  const sim = (st, ...x) => (st.rules.clinch1 ? simulateCL(st, ...x, clBlind) : st.rules.keptCounters ? simulateRI(st, ...x) : simulate(st, ...x)); // RULEIDEAS1 A // CLINCH1: the clinch values (none for the blind arm)
  // CLINCHTOOL1: diagnostic only. The attack planner can model the opponent's belief-based reaction policy;
  // default remains the historical tell-only defender, so all existing bouts are unchanged.
  const simDef = planAgainstReader ? makeDefender({ reads: false }) : tellDefender();
  const look = { // RULEIDEAS1 D: named so the seen-blind commit can call itself
    name: seenBlind ? 'LOOKAHEAD_SEENBLIND' : clBlind ? 'LOOKAHEAD_CLBLIND' : oracle ? 'LOOKAHEAD_ORACLE' : reads ? 'LOOKAHEAD' : 'LOOKAHEAD_NOREAD',
    commit(st, pi) {
      if (seenBlind && st.rules.seenIt && !st.riBlind) return RI.blindTo((s) => look.commit(s, pi))(st); // RULEIDEAS1 D: its simulations do not know the rule
      const plans = enumeratePlans(st, pi);
      if (plans.length === 1) return [];
      const seeds1 = Array.from({ length: k1 }, () => rng.u32());
      const scored = plans.map((p) => {
        const sp = stripPlan(p);
        let v = 0; for (const s of seeds1) v += sim(st, pi, sp, makeRng(s), simDef, readW);
        return { sp, v: v / k1 };
      });
      scored.sort((x, y) => y.v - x.v);
      const seeds2 = Array.from({ length: k2 }, () => rng.u32());
      let best = scored[0], bv = -Infinity;
      for (const s of scored.slice(0, top)) {
        let v = s.v * k1; for (const x of seeds2) v += sim(st, pi, s.sp, makeRng(x), simDef, readW);
        v /= k1 + k2;
        if (v > bv) { bv = v; best = s; }
      }
      return best.sp;
    },
    read: react ? def.read : () => null, react: react ? def.react : () => null,
  };
  return look;
}

// The defender used INSIDE simulations and by GREEDY: blind, by the tell alone, on the first ATTACK it sees.
export function tellDefender() {
  return {
    read: () => null,
    react(st, d, k, opts) {
      const strip = publicStrip(st), cur = currentSlot(st, k), s = strip[cur];
      const cap = A2.on(st) ? st.rules.answersPerTurn : 1; // ANSWER2: the first N attacks (N = the token count)
      let seen = 0; for (let t = 0; t < cur; t++) if (strip[t] && strip[t].tell === 'ATTACK') seen++;
      if (CB.on(st) && CB.threat(st, opp(d))) { const atk = st.plan.cards.filter((x) => x.tell === 'ATTACK'); if (atk.length && atk[atk.length - 1].start !== cur) return null; } // COMEBACK1: his chance is lit - keep the one answer for his last attack
      else if (seen >= cap) return null; // only the first attack (today)
      if (st.rules.seenIt && s.card) { const fit = opts.filter((x) => reactionFits(st, cardOf(st, x), st.C[s.card], s.zone) != null); if (fit.length) return fit.find((x) => !cardOf(st, x).basic) ?? fit[0]; } // RULEIDEAS1 D: a card shown face up is answered right
      if (G15.on(st)) { const g = G15.blindGuard(st, k, opts); if (g != null) return g; } // GUARDPOOL1
      const want = st.ground || st.kd ? ['GROUND_ESCAPE', 'BLOCK'] : s.timing === 'SLOW' ? ['SPRAWL', 'CLINCH_DEFENSE', 'FRAME', 'BLOCK'] : ['BLOCK', 'EVADE', 'PARRY'];
      for (const kind of want) { const i = opts.find((x) => cardOf(st, x).reaction.kind === kind); if (i != null) return i; }
      return opts.find((x) => cardOf(st, x).basic) ?? opts[0];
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
// Patch 9 policy 3: greedy offence; defence from the public tells / history / decklist only, one token, never a Read.
export function makeReactive() {
  const def = makeDefender({ reads: false });
  return { name: 'REACTIVE', commit: makeGreedy().commit, read: () => null, react: def.react };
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
    react(st, d, k, opts) { const r = readCard(st, k); if (!r) return opts[0]; const i = opts.find((x) => reactionFits(st, cardOf(st, x), st.C[r.id], r.zone) != null); return i ?? null; },
  };
}
