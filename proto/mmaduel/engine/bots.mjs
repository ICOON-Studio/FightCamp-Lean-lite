// Bots (visible information only: the opponent's hand and both draw orders are hidden).
// RANDOM legal; GREEDY best immediate value; LOOKAHEAD 1-ply over own action sequences x sampled opponent hands.
import { cloneState, opp, zkey, mod2, blockReduction } from './state.mjs';
import { legalPlays, cardOf, canPlay, zoneChoices, DOMINANT } from './rules.mjs';
import { playCard, reactionScore, contest, strikeScore, controlScore } from './effects.mjs';
import { roundPoints } from './judges.mjs';
import { makeRng, shuffle } from './rng.mjs';

const POS = { OPEN_GUARD: 1.5, CLOSED_GUARD: -0.5, HALF_GUARD: 2.5, SIDE_CONTROL: 4, MOUNT: 6, BACK_CONTROL: 7 };
const SUBV = [0, 4, 10, 30];
const hurt = (h, max) => (max - h) + 20 * Math.pow(1 - h / max, 3);

function side(st, p) {
  const f = st.f[p], R = st.rules;
  let v = -(hurt(f.head, R.head) * 1.3 + hurt(f.body, R.body) * 1.0 + hurt(f.legs, R.legs) * 0.9);
  v += 0.45 * f.sta - 1.2 * f.fat - 1.5 * f.gassed - (f.stunPending ? 1.5 : 0) + 0.2 * f.mom;
  let rx = 0; for (const iid of f.hand) if (cardOf(st, iid).type === 'REACTION') rx++;
  v += 0.35 * f.hand.length + 0.6 * Math.min(rx, 3);
  if (st.ground) v += (st.ground.top === p ? 1 : -1) * POS[st.ground.pos];
  if (st.clinch && st.clinch.ctrl === p) v += st.clinch.adv * 0.8;
  if (st.sub && st.sub.att === p) v += SUBV[Math.min(3, st.sub.progress)];
  v += 0.3 * roundPoints(st.score[st.round - 1][p], R.judges.profiles.BALANCED);
  return v;
}
export function evaluate(st, me) {
  if (st.over) return st.over.winner === me ? 1e4 : st.over.winner < 0 ? 0 : -1e4;
  return side(st, me) - side(st, opp(me));
}

// What an attack would do, read from visible numbers only (the attacker's printed card and state).
export function threat(st, pi, c, zone) {
  const f = st.f[pi], o = st.f[opp(pi)];
  for (const e of c.effects) {
    if (e.type === 'DEAL_DAMAGE' || e.type === 'DEAL_DAMAGE_SEQUENCE') {
      const z = e.zone.startsWith('SELECTED') ? zone : e.zone;
      const hits = e.type === 'DEAL_DAMAGE' ? [e.amount] : e.hits;
      let bonus = 0;
      for (const b of c.effects) if (b.type === 'CONDITIONAL_DAMAGE_BONUS') {
        const k = b.condition;
        if ((k.combo_count_min != null && f.combo >= k.combo_count_min) || (k.target_has_status && o.exposed) || (k.self_is_clinch_controller && st.clinch && st.clinch.ctrl === pi)) bonus += b.amount;
      }
      const raw = hits.map((h, i) => Math.max(0, h + mod2(f.s.power) + (i ? 0 : bonus + (o.exposed ? 1 : 0))));
      return { kind: 'STRIKE', c, zone: z, score: strikeScore(st, pi, c, e, false), raw, pi };
    }
    const K = { ENTER_CLINCH: 'CLINCH', BREAK_CLINCH: 'CLINCH', START_TAKEDOWN: 'TAKEDOWN', CREATE_SUBMISSION: 'SUBMISSION',
      CHANGE_GROUND_POSITION: 'GROUND', SWAP_TOP_CONTROL: 'GROUND', GROUND_ESCAPE: 'GROUND', STAND_UP: 'GROUND' }[e.type];
    if (K) return { kind: K, c, zone: null, score: controlScore(st, pi, e, K, false), raw: [], pi };
  }
  return null;
}

// Value (in "points of damage") the defender di keeps by answering q with reaction card rc.
export function reactValue(st, di, q, rc) {
  const d = st.f[di];
  const cost = 0.45 * rc.stamina_cost + 0.6;
  if (q.kind === 'STRIKE') {
    const tot = q.raw.reduce((a, b) => a + b, 0);
    let prevented = 0, extra = 0;
    if (rc.reaction.kind === 'BLOCK') prevented = Math.min(tot, blockReduction(rc, d));
    else {
      const res = contest(reactionScore(st, di, rc, q) - q.score);
      if (res === 'FULL') { prevented = tot; if (rc.reaction.on_full_success_effects) extra += 2.5; if (rc.reaction.kind === 'PARRY') extra += 0.5; }
      else if (res === 'PARTIAL') prevented = Math.min(tot, rc.reaction.partial_effect?.amount || 0);
    }
    const k = zkey(q.zone), max = st.rules[k], h = d[k];
    const w = 1 + 2.5 * Math.pow(1 - h / max, 2) + (h - tot <= 0 ? 50 : 0);
    if (q.zone === 'HEAD' && q.raw.some((r) => r >= 5) && Math.max(...q.raw) - prevented < 5) extra += 5;
    return prevented * w + extra - cost;
  }
  const res = contest(reactionScore(st, di, rc, q) - q.score);
  const big = q.kind === 'TAKEDOWN' ? 6 : q.kind === 'SUBMISSION' ? 4 + 8 * ((st.sub && st.sub.att === q.pi ? st.sub.progress : 0) + 1) : q.kind === 'GROUND' ? 3 : 1.5;
  if (res === 'FULL') return big - cost;
  if (res === 'PARTIAL') return (q.kind === 'SUBMISSION' ? big * 0.9 : 1) - cost;
  return -cost;
}

const passCtl = { act: () => null, react: () => null };

function greedyReact(st, di, q, opts) {
  if (q.kind === 'FEINT') return null;
  let best = null, bv = 1.5;
  for (const iid of opts) { const v = reactValue(st, di, q, cardOf(st, iid)); if (v > bv) { bv = v; best = iid; } }
  return best;
}

export function makeRandom(seed) {
  const rng = makeRng(seed);
  return {
    name: 'RANDOM',
    act(st, pi) { const p = legalPlays(st, pi); const k = rng.int(p.length + 1); return k === p.length ? null : p[k]; },
    react(st, pi, q, opts) { return rng.int(2) ? opts[rng.int(opts.length)] : null; },
  };
}

export function makeGreedy() {
  return {
    name: 'GREEDY',
    act(st, pi) {
      const base = evaluate(st, pi);
      let best = null, bv = base + 0.05;
      const ctl = [passCtl, passCtl];
      for (const p of legalPlays(st, pi)) {
        const s = cloneState(st);
        playCard(s, ctl, pi, p.iid, p.zone);
        const v = evaluate(s, pi);
        if (v > bv) { bv = v; best = p; }
      }
      return best;
    },
    react: greedyReact,
  };
}

// Determinize: the opponent's hand is resampled from the cards it could hold; both draw orders reshuffled.
function determinize(st, me, rng) {
  const s = cloneState(st);
  const o = s.f[opp(me)], m = s.f[me];
  const pool = o.hand.concat(o.draw);
  const tmp = { rng: rng.u32() };
  shuffle(tmp, pool);
  o.hand = pool.slice(0, o.hand.length); o.draw = pool.slice(o.hand.length);
  shuffle(tmp, m.draw);
  s.rng = rng.u32();
  return s;
}

function endPreview(s, me) {
  const f = s.f[me];
  if (!s.over && f.sta === 0 && f.spent) f.fat = Math.min(s.rules.fatMax, f.fat + 1);
  return evaluate(s, me);
}

function candidates(st, me, depthLeft, prefix, out, ctl) {
  out.push(prefix);
  if (depthLeft === 0 || st.over || out.length > 400) return;
  for (const p of legalPlays(st, me)) {
    const s = cloneState(st);
    playCard(s, ctl, me, p.iid, p.zone);
    candidates(s, me, depthLeft - 1, prefix.concat([{ id: st.inst[p.iid], zone: p.zone }]), out, ctl);
  }
}

function runSeq(s, me, seq, ctl) {
  for (const step of seq) {
    if (s.over) break;
    const iid = s.f[me].hand.find((i) => s.inst[i] === step.id && canPlay(s, me, i));
    if (iid == null) break;
    playCard(s, ctl, me, iid, step.zone);
  }
  return endPreview(s, me);
}

export function makeLookahead(seed, K = 12) {
  const rng = makeRng(seed);
  let plan = null;
  const bot = {
    name: 'LOOKAHEAD', K,
    act(st, pi) {
      if (plan && plan.actNo === st.actNo && plan.ok(st)) {
        const step = plan.seq[plan.i++];
        if (!step) return null;
        const iid = st.f[pi].hand.find((i) => st.inst[i] === step.id && canPlay(st, pi, i));
        if (iid != null) return { iid, zone: step.zone };
      }
      const samples = [];
      for (let k = 0; k < K; k++) samples.push(determinize(st, pi, rng));
      const cands = [];
      const pass = [passCtl, passCtl];
      candidates(samples[0], pi, 3, [], cands, pass);
      const sim = []; sim[pi] = passCtl; sim[opp(pi)] = { act: () => null, react: greedyReact };
      let best = cands[0], bv = -Infinity;
      for (const seq of uniq(cands)) {
        let tot = 0;
        for (const s0 of samples) tot += runSeq(cloneState(s0), pi, seq, sim);
        const v = tot / K - 0.001 * seq.length;
        if (v > bv) { bv = v; best = seq; }
      }
      if (!best.length) { plan = null; return null; }
      // keep the plan while the defender has not reacted (a reaction changes what the rest is worth)
      const tok = st.f[opp(pi)].token;
      plan = { actNo: st.actNo, seq: best, i: 1, ok: (s) => s.f[opp(pi)].token === tok };
      const iid = st.f[pi].hand.find((i) => st.inst[i] === best[0].id && canPlay(st, pi, i));
      return iid == null ? null : { iid, zone: best[0].zone };
    },
    react(st, di, q, opts) {
      if (q.kind === 'FEINT') return null;
      let best = null, now = 0;
      for (const iid of opts) { const v = reactValue(st, di, q, cardOf(st, iid)); if (v > now) { now = v; best = iid; } }
      if (best == null) return null;
      const ai = q.pi, a = st.f[ai];
      if (a.ap <= 0) return best;
      // Value of keeping the token: the best answer to what the attacker could still play this activation.
      const rest = st.f[di].hand.filter((i) => i !== best).map((i) => cardOf(st, i)).filter((c) => c.type === 'REACTION');
      if (!rest.length && st.f[di].hand.filter((i) => cardOf(st, i).type === 'REACTION').length <= 1) {
        // only this one answer: compare against the same card on a later threat
        rest.push(cardOf(st, best));
      }
      let save = 0;
      for (let k = 0; k < K; k++) {
        const s = determinize(st, di, rng);
        let m = 0;
        for (const iid of s.f[ai].hand) {
          const c = cardOf(s, iid);
          if (!canPlay(s, ai, iid) || !c.tags.includes('REACTABLE')) continue;
          for (const z of zoneChoices(c)) {
            const t = threat(s, ai, c, z);
            if (!t) continue;
            for (const rc of rest) {
              if (rc.stamina_cost > st.f[di].sta) continue;
              const v = reactValue(s, di, t, rc);
              if (v > m) m = v;
            }
          }
        }
        save += m;
      }
      save = 0.75 * save / K;
      return now >= save ? best : null;
    },
  };
  return bot;
}

function uniq(list) { const seen = new Set(), out = []; for (const s of list) { const k = s.map((x) => x.id + '/' + x.zone).join('|'); if (!seen.has(k)) { seen.add(k); out.push(s); } } return out; }
