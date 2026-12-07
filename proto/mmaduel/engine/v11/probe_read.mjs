// MMACORE2 probe: at every defender window of LOOKAHEAD v LOOKAHEAD bouts, does knowing the hidden card change the best
// reaction, and by how much? (the Read premium's ceiling, window by window). node v11/probe_read.mjs v11 [bouts]
import { loadV11 } from './content.mjs';
import { createMatch } from './state.mjs';
import { startActivation, endActivation, advance, commitPlan } from './turn.mjs';
import { resolveSlot } from './resolve.mjs';
import { makeLookahead, belief, prevented } from './bots.mjs';
import { publicStrip, currentSlot } from './view.mjs';
import { cardOf, reactionLegal } from './odds.mjs';
import { hashSeed } from '../rng.mjs';

const rs = process.argv[2] || 'v11', N = +(process.argv[3] || 400);
const C = loadV11(rs);
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const S = { windows: 0, attackWindows: 0, withAnswer: 0, changes: 0, gain: 0, feint: 0, blindMisfit: 0, top: {} };
for (let i = 0; i < N; i++) {
  const st = createMatch(C, F[i % 4], F[(i >> 2) % 4], hashSeed('probe_read', rs, i));
  st.log = null;
  const ctl = [makeLookahead(hashSeed(i, 'a')), makeLookahead(hashSeed(i, 'b'))];
  while (!st.over) {
    startActivation(st);
    const a = st.active, d = 1 - a;
    commitPlan(st, a, ctl[a].commit(st, a));
    for (let k = 0; k < st.plan.cards.length && !st.over; k++) {
      const s = st.plan.cards[k];
      S.windows++;
      const opts = st.f[d].hand.filter((x) => cardOf(st, x).kind === 'REACTION' && reactionLegal(st, d, cardOf(st, x)));
      if (s.tell === 'ATTACK' && st.f[d].token > 0) {
        S.attackWindows++;
        if (opts.length) {
          S.withAnswer++;
          const B = belief(st, a, publicStrip(st)[currentSlot(st, k)], st.decks[a]);
          const c = cardOf(st, s.iid);
          if (c.kind === 'FEINT') S.feint++;
          const val = (iid, cc, z) => prevented(st, a, cardOf(st, iid), cc, z) - 0.7;
          let blind = null, bv = 0;
          for (const iid of opts) { let v = 0; for (const b of B) v += b.w * val(iid, b.c, b.z); if (v > bv) { bv = v; blind = iid; } }
          let best = null, tv = 0;
          for (const iid of opts) { const v = val(iid, c, s.zone); if (v > tv) { tv = v; best = iid; } }
          const blindTrue = blind == null ? 0 : val(blind, c, s.zone);
          if ((blind == null ? null : st.inst[blind]) !== (best == null ? null : st.inst[best])) { S.changes++; S.gain += tv - Math.max(0, blindTrue); const key = (blind == null ? 'none' : st.inst[blind]) + ' -> ' + (best == null ? 'none' : st.inst[best]) + ' v ' + c.id; S.top[key] = (S.top[key] || 0) + 1; }
        }
      }
      resolveSlot(st, ctl, k);
    }
    if (!st.over) endActivation(st, ctl);
    st.plan = null;
    if (!st.over) advance(st);
  }
}
const top = Object.entries(S.top).sort((x, y) => y[1] - x[1]).slice(0, 12);
console.log(JSON.stringify({ rs, bouts: N, windows: S.windows, attackWindowsWithToken: S.attackWindows, withALegalReaction: S.withAnswer,
  answerChangesIfKnown: S.changes, shareOfAnsweredWindows: +(S.changes / S.withAnswer).toFixed(3), meanGainWhenItChanges: +(S.gain / Math.max(1, S.changes)).toFixed(2),
  gainPerBout: +(S.gain / N).toFixed(2), feintWindows: S.feint, top }, null, 1));
