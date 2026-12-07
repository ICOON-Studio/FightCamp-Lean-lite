// MMACORE3 validator adapter for MMACORE1's v1.0 engine (the literal ruleset): same questions as vmodel.mjs, asked of
// v1.0's own canPlay / playCard / reactionApplies. v1.0 has no hidden plan, no rolls for an unreacted action (H18), no
// knockdown state (a knockdown goes to the ground) and no basic actions.
import { loadContent } from '../content.mjs';
import { createMatch, cloneState, mod2, limping } from '../state.mjs';
import { canPlay, zoneChoices, cardOf } from '../rules.mjs';
import { playCard, reactionApplies, reactionScore, strikeScore, controlScore, contest } from '../effects.mjs';
import { blockReduction } from '../state.mjs';
import { makeLookahead, makeGreedy } from '../bots.mjs';
import * as rules10 from '../rules.mjs';
import { runMatch as run10 } from '../match.mjs';
import * as state10 from '../state.mjs';

const CTRL_KIND = { ENTER_CLINCH: 'CLINCH', BREAK_CLINCH: 'CLINCH', START_TAKEDOWN: 'TAKEDOWN', CHANGE_GROUND_POSITION: 'GROUND',
  SWAP_TOP_CONTROL: 'GROUND', GROUND_ESCAPE: 'GROUND', STAND_UP: 'GROUND', CREATE_SUBMISSION: 'SUBMISSION' };
const pass = { act: () => null, react: () => null };

export function makeModelV10() {
  const content = loadContent();
  const C = content.cards;
  const firstAttack = (c) => c.effects.find((e) => e.type === 'DEAL_DAMAGE' || e.type === 'DEAL_DAMAGE_SEQUENCE' || CTRL_KIND[e.type]);
  const pos = (st, pi) => (st.ground ? st.ground.pos + (st.ground.top === pi ? '_TOP' : '_BOTTOM') : st.clinch ? 'CLINCH' : 'STANDING');
  const M = {
    name: 'v10', v12: false, C, content, basics: [], basicActs: [], basicRx: [], rules: null, pos,
    deck: (f) => content.decks[f].card_ids,
    newState(fa, fb) {
      const st = createMatch(content, fa, fb, 12345);
      for (const f of st.f) { f.draw = f.draw.concat(f.hand); f.hand = []; }
      st.log = null; M.rules = st.rules;
      return M.refill(st);
    },
    refill(st0) {
      const st = cloneState(st0);
      for (const f of st.f) {
        f.draw = f.draw.concat(f.hand, f.discard, f.cooldown.map((c) => c.iid)); f.hand = []; f.discard = []; f.cooldown = [];
        f.sta = st.rules.maxSta; f.ap = st.rules.ap; f.mom = st.rules.momMax; f.fat = 0; f.onceAct = []; f.onceRound = []; f.mods = []; f.combo = 0;
      }
      st.over = null; st.sub = null; st.ops = 0;
      return st;
    },
    key(st) { const p = pos(st, 0); return p + '|' + (p === 'STANDING' ? st.range : '') + '|' + (st.edge == null ? '-' : 'E' + st.edge) + '|' + st.f.map((f) => (limping(f) ? 'L' : '-')).join(''); },
    hold(st, pi, id) {
      const f = st.f[pi];
      let iid = f.hand.find((i) => st.inst[i] === id);
      if (iid != null) return iid;
      const k = f.draw.findIndex((i) => st.inst[i] === id);
      if (k < 0) return null;
      iid = f.draw.splice(k, 1)[0]; f.hand.push(iid);
      return iid;
    },
    legal(st, pi, id) { const s = cloneState(st); const iid = M.hold(s, pi, id); return iid != null && canPlay(s, pi, iid); },
    zones: (id) => zoneChoices(C[id], null),
    step(st0, pi, id, zone, outcome) {
      const st = cloneState(st0);
      if (outcome === 'fail') return st; // v1.0: an unreacted action always succeeds (H18); "fail" = it was stopped
      const iid = M.hold(st, pi, id);
      st.ops = 0;
      try { playCard(st, [pass, pass], pi, iid, zone); } catch (e) { /* the 100-op cap */ }
      return st;
    },
    kdEdge() { return null; }, // v1.0 knockdowns already go to the ground inside playCard (10.3)
    limpEdge(st0, pi, id, zone) {
      const c = C[id], e = firstAttack(c);
      if (!e || !(e.type === 'DEAL_DAMAGE' || e.type === 'DEAL_DAMAGE_SEQUENCE') || zone !== 'LEGS' || limping(st0.f[1 - pi])) return null;
      const st = cloneState(st0); st.f[1 - pi].legs = 8; return st;
    },
    ruleEdges(st0) { // literal v1.0: no referee stand-up; a round break keeps the position (5.5)
      return [];
    },
    attackFamily(id, zone) {
      const c = C[id], e = firstAttack(c);
      if (!e || !c.tags.includes('REACTABLE') && !e.reactable) return null;
      return CTRL_KIND[e.type] || 'STRIKE:' + zone;
    },
    q(id, zone) { const c = C[id], e = firstAttack(c); return { kind: CTRL_KIND[e.type] || 'STRIKE', c, zone, pi: 0 }; },
    rxLegal: (st, di, rid) => C[rid].type === 'REACTION',
    rxFits: (st, rid, id, zone) => { const e = firstAttack(C[id]); if (!e) return false; const s = cloneState(st); s.f[1].sta = 10; return reactionApplies(s, 1, C[rid], M.q(id, zone)); },
    negateProb(st, di, rid, id, zone) {
      const rc = C[rid], c = C[id], e = firstAttack(c), a = 1 - di;
      if (!M.rxFits(st, rid, id, zone)) return 0;
      const q = M.q(id, zone);
      if (q.kind === 'STRIKE') {
        const raw = (e.type === 'DEAL_DAMAGE' ? [e.amount] : e.hits).reduce((s, h) => s + h, 0) + mod2(st.f[a].s.power);
        if (rc.reaction.kind === 'BLOCK') return blockReduction(rc, st.f[di]) >= raw ? 1 : 0; // blocks are never contested (9.3)
        const res = contest(reactionScore(st, di, rc, q) - strikeScore(st, a, c, e, false));
        return res === 'FULL' ? 1 : res === 'PARTIAL' && (rc.reaction.partial_effect?.amount || 0) >= raw ? 1 : 0;
      }
      return contest(reactionScore(st, di, rc, q) - controlScore(st, a, e, q.kind, false)) === 'FULL' ? 1 : 0;
    },
    policies: () => ({ LOOKAHEAD: () => makeLookahead(7), GREEDY: () => makeGreedy() }),
    cardOf, rules10, S: state10,
    run: (fa, fb, a, b, seed) => run10(content, fa, fb, a, b, seed, { noLog: true }),
    captureBot: () => makeLookahead(7),
  };
  return M;
}
