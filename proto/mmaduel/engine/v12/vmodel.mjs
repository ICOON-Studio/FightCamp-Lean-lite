// MMACORE3 validator adapter for the v11 and v12 engines: the gates in vgates.mjs ask these questions through the
// engines' own legality and resolution functions (never a re-implementation), so a gate reads what the game would do.
import * as S11 from '../v11/state.mjs';
import * as O11 from '../v11/odds.mjs';
import * as R11 from '../v11/resolve.mjs';
import * as T11 from '../v11/turn.mjs';
import { loadV11 } from '../v11/content.mjs';
import * as S12 from './state.mjs';
import * as O12 from './odds.mjs';
import * as R12 from './resolve.mjs';
import * as T12 from './turn.mjs';
import { loadV12 } from './content.mjs';
import { makeLookahead as L11, makeGreedy as G11 } from '../v11/bots.mjs';
import { makeLookahead as L12, makeGreedy as G12, makeReactive } from './bots.mjs';
import { makePlan as P11 } from '../v11/plans.mjs';
import { makePlan as P12 } from './plans.mjs';

export const FIGHTERS = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
export const GROUND = S12.GROUND;

export function makeModel(name, over = {}, contentOverride = null) {
  const v12 = name !== 'v11';
  const S = v12 ? S12 : S11, O = v12 ? O12 : O11, R = v12 ? R12 : R11, T = v12 ? T12 : T11;
  // MMACORE4: a loaded content object (v13: rules_v13.json + content_v13.json) may be passed in; default unchanged
  const content = contentOverride || (v12 ? loadV12('v12', over) : loadV11('v11', over));
  const C = content.cards;
  const basics = v12 ? content.basics : [];
  const pos = (st, pi) => (v12 ? S12.posOf(st, pi) : st.kd ? (st.kd.down === pi ? 'KNOCKED_DOWN' : 'OVER_DOWNED') : st.ground ? st.ground.pos + (st.ground.top === pi ? '_TOP' : '_BOTTOM') : st.clinch ? 'CLINCH' : 'STANDING');
  const M = {
    name, v12, C, content, basics, rules: content.rules,
    basicActs: basics.filter((id) => C[id].kind !== 'REACTION'), basicRx: basics.filter((id) => C[id].kind === 'REACTION'),
    deck: (f) => content.decks[f], pos,
    // A clean state for fighters fa / fb: whole decks in the draw pile (instances to hold), empty hands, full tanks.
    newState(fa, fb) {
      const st = S.createMatch(content, fa, fb, 12345);
      for (const f of st.f) { f.draw = f.draw.concat(f.hand); f.hand = []; }
      st.log = null;
      return M.refill(st);
    },
    refill(st0) {
      const st = S.cloneState(st0);
      for (const f of st.f) {
        f.draw = f.draw.concat(f.hand, f.discard, f.cooldown.map((c) => c.iid)); f.hand = []; f.discard = []; f.cooldown = [];
        f.sta = st.rules.maxSta; f.mom = st.rules.momMax; f.fat = 0; f.onceAct = []; f.onceRound = []; f.onceFight = [];
        f.arm = {}; f.roundArm = {}; if (f.usedBasics) f.usedBasics = []; f.combo = 0; f.focus = 0; f.exposed = false;
      }
      st.plan = null; st.force = null; st.over = null; st.stall = [0, 0]; st.sub = null;
      return st;
    },
    key(st) {
      const p = pos(st, 0), standing = p === 'STANDING';
      const cage = v12 && st.cage.n ? st.cage.on + ':' + st.cage.n : '-';
      return p + '|' + (standing ? st.range : '') + '|' + cage + '|' + st.f.map((f) => (S.limping(f) ? 'L' : '-')).join('');
    },
    // the instance of card id held by fighter pi (a basic: its rules-level instance)
    hold(st, pi, id) {
      const f = st.f[pi];
      if (C[id].basic) return f.basics.find((i) => st.inst[i] === id);
      let iid = f.hand.find((i) => st.inst[i] === id);
      if (iid != null) return iid;
      for (const pile of [f.draw, f.discard]) {
        const k = pile.findIndex((i) => st.inst[i] === id);
        if (k >= 0) { iid = pile.splice(k, 1)[0]; f.hand.push(iid); return iid; }
      }
      return null;
    },
    legal(st, pi, id) { const s = S.cloneState(st); s.log = null; const iid = M.hold(s, pi, id); return iid != null && O.canPlay(s, pi, C[id]); },
    zones: (id) => (C[id].zones.length ? C[id].zones : [null]),
    // One card resolved on a projection (success: every roll succeeds, no reaction; fail: every roll fails).
    step(st0, pi, id, zone, outcome) {
      const st = S.cloneState(st0); st.log = null;
      const iid = M.hold(st, pi, id);
      if (iid == null) throw new Error('step: ' + id + ' not available to fighter ' + pi);
      const c = C[id];
      if (c.basic) st.f[pi].usedBasics.push(id); else st.f[pi].hand.splice(st.f[pi].hand.indexOf(iid), 1);
      st.force = outcome; st.plan = { pi, cards: [{ iid, zone, start: 0, width: Math.max(1, c.ap), tell: c.tell, timing: c.timing }] };
      R.resolveSlot(st, null, 0);
      st.force = null; st.plan = null;
      return st;
    },
    // Knockdown edge (3.10): a head strike that can deal kdDamage with a crit.
    kdEdge(st0, pi, id, zone) {
      const c = C[id];
      if (c.kind !== 'STRIKE' || zone !== 'HEAD' || st0.ground || st0.kd) return null;
      const f = st0.f[pi];
      if (c.dmg + S.pmod(f.s.power) + 2 + (c.combo_bonus || 0) < st0.rules.kdDamage) return null;
      const st = S.cloneState(st0); st.kd = { down: 1 - pi, by: pi }; st.clinch = false; if (v12) st.cage = { on: -1, n: 0 };
      return st;
    },
    limpEdge(st0, pi, id, zone) {
      if (C[id].kind !== 'STRIKE' || zone !== 'LEGS' || S.limping(st0.f[1 - pi])) return null;
      const st = S.cloneState(st0); st.f[1 - pi].legs = Math.floor(st.f[1 - pi].legs / 2) - (v12 ? 0 : 0); if (!S.limping(st.f[1 - pi])) st.f[1 - pi].legs = 1;
      return st;
    },
    // Rule edges: the downed man rises at MID at the end of his turn; the referee stands a stalled ground fight up at
    // CLOSE; a round break clears a knockdown and (v12) the cage track.
    ruleEdges(st0) {
      const out = [];
      if (st0.kd) { const s = S.cloneState(st0); s.kd = null; s.range = 'MID'; out.push(s); }
      if (st0.ground) { const s = S.cloneState(st0); s.ground = null; s.sub = null; s.clinch = false; s.range = 'CLOSE'; if (v12) s.gseq = []; out.push(s); }
      if (v12 && st0.cage.n) { const s = S.cloneState(st0); s.cage = { on: -1, n: 0 }; out.push(s); }
      if (!v12 && st0.rules.resetStandingAtBreak && (st0.ground || st0.clinch)) { const s = S.cloneState(st0); s.ground = null; s.clinch = false; s.range = 'MID'; out.push(s); }
      return out;
    },
    attackFamily(id, zone) {
      const c = C[id];
      if (c.tell !== 'ATTACK' || c.kind === 'FEINT') return null;
      if (v12) return O12.familyOf(c, zone);
      return c.kind === 'STRIKE' ? c.family + ':' + zone : c.kind;
    },
    rxLegal: (st, di, rid) => O.reactionLegal(st, di, C[rid]),
    rxFits: (st, rid, id, zone) => (v12 ? O12.reactionFits(st, C[rid], C[id], zone) != null : O11.reactionFits(C[rid], C[id], zone)),
    // P(the reaction alone leaves the attack with no effect), over the contest odds - 1 = unconditional immunity.
    negateProb(st, di, rid, id, zone) {
      const rc = C[rid], c = C[id], a = 1 - di;
      if (!M.rxFits(st, rid, id, zone)) return 0;
      const att = c.kind === 'STRIKE' ? O.attackScore(st, a, c, false) : O.ctrlAtt(st, a, c);
      const sc = v12 ? O12.reactionScore(st, di, rc, c, zone) : O11.reactionScore(st, di, rc, c);
      const o = O.contestOdds(sc - att);
      if (c.kind !== 'STRIKE') return o.full / 100;
      const dmg = Math.max(0, c.dmg + S.pmod(st.f[a].s.power));
      const R0 = rc.reaction, isBlk = v12 ? O12.isBlock(rc) : R0.kind === 'BLOCK';
      const fullStops = isBlk ? (R0.block + Math.max(0, Math.floor((st.f[di].s.defense - 1) / 2))) >= dmg : true;
      const partStops = (R0.partial || 0) >= dmg;
      return ((fullStops ? o.full : 0) + (partStops ? o.partial : 0)) / 100;
    },
    // the bots of patch 9 for the fairness probe (fresh instance per call: same seed, same decisions)
    policies: () => v12 ? { LOOKAHEAD: () => L12(7), GREEDY: () => G12(), REACTIVE: () => makeReactive(), FIXED: () => P12('HEAD', 'NEVER', 4, 'IGN'), FIXED_READ: () => P12('TD', 'FIRST', 4, 'READ') }
      : { LOOKAHEAD: () => L11(7), GREEDY: () => G11(), FIXED: () => P11('HEAD', 'NEVER', 4, 'IGN'), FIXED_READ: () => P11('TD', 'FIRST', 4, 'READ') },
    S, O, R, T,
    run: (fa, fb, a, b, seed) => T.runMatch(content, fa, fb, a, b, seed, { noLog: true }),
    captureBot: () => (v12 ? L12(7) : L11(7)),
  };
  return M;
}
