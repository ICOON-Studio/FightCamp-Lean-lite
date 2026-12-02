// RUNDESIGN2 road harness (copy of critic A's lib.mjs, extended; A's file is untouched). Imports the repo's rules and bots; edits nothing.
// New: opts.drill = {id, rate}: HIS CAMP REACTS - he drilled the answer to your best punch. When your shown first punch is that
// card (anywhere in the combination: a drilled reflex to your pattern), he gives the drilled answer (slip a straight, roll a hook, block high an uppercut, block low a body punch) at that rate
// if it is legal; otherwise the house bot answers. The result also returns the damage you landed with each card (best punch).
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, answers, react, POOL, CARDS, STYLES, rngOf } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4_rules.mjs';
import { oddsBot } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4_bots.mjs';
const bot = oddsBot(1);
export function fighter(id, mod = {}) { const P = POOL[id]; const a = { ...P.a, ...(mod.a || {}) }; for (const [k, v] of Object.entries(mod.add || {})) a[k] = (a[k] ?? 0) + v;
  const cards = mod.cards ? [...mod.cards] : [...STYLES[P.style]]; return { id, n: P.n, style: P.style, a, cards }; }
export const drillOf = (id) => { const c = CARDS[id]; return c.zone === 'body' ? { t: 'block', zone: 'body' } : c.line === 'straight' ? { t: 'slip' } : c.line === 'hook' ? { t: 'roll' } : { t: 'block', zone: 'head' }; };
const same = (a, b) => a.t === b.t && (a.zone || '') === (b.zone || '') && (a.id || '') === (b.id || '');
export function bout(A, B, s, opts = {}) { const side = s % 2, G = newGame(side ? B : A, side ? A : B, s), me = side, r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)], dr = rngOf(s * 13 + 7);
  if (opts.head != null) G.f[me].head = Math.round(G.f[me].headMax * opts.head);
  if (opts.st) G.f[me].st += opts.st;
  const D = opts.drill; let drilled = 0;
  let guard = 0; while (!G.over && guard++ < 3000) { if (G.phase === 'lead') setLead(G, bot.lead(G, r[G.lead]));
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; let ans = null;
      if (D && o !== me && G.cur.combo.includes(D.id) && dr() < D.rate) { const want = drillOf(D.id); ans = answers(G).find((x) => same(x, want)) || null; if (ans) drilled++; }
      setAnswer(G, ans || bot.answer(G, r[o])); }
    else react(G, bot.react(G, r[G.win.who])); }
  const f = G.f[me], byCard = {}; for (const e of G.log) if (e.p && e.k === me && e.dmg) byCard[e.id] = (byCard[e.id] || 0) + e.dmg;
  return { win: G.winner === me ? 1 : G.winner < 0 ? 0.5 : 0, draw: G.winner < 0, early: !G.how.startsWith('the judges'), headEnd: f.head / f.headMax, stopWin: G.winner === me && !G.how.startsWith('the judges'), stopLoss: G.winner === 1 - me && !G.how.startsWith('the judges'), byCard, drilled };
}
