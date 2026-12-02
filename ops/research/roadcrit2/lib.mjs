// ROADCRIT1 critic A scratch harness (outside the repo). Imports the repo's rules and bots; edits nothing.
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, POOL, CARDS, STYLES, BASICS, TUNE, rngOf } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4_rules.mjs';
import { oddsBot } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4_bots.mjs';
const bot = oddsBot(1);
export function fighter(id, mod = {}) { const P = POOL[id]; const a = { ...P.a, ...(mod.a || {}) }; for (const [k, v] of Object.entries(mod.add || {})) a[k] = (a[k] ?? 0) + v;
  let cards = mod.cards ? [...mod.cards] : [...STYLES[P.style]]; return { id, n: P.n, style: P.style, a, cards }; }
// one bout: you (A) v him (B); side alternates by seed; opts.head = your head fraction at the bell, opts.st = extra stamina
export function bout(A, B, s, opts = {}) { const side = s % 2, G = newGame(side ? B : A, side ? A : B, s), me = side, r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)];
  if (opts.head != null) G.f[me].head = Math.round(G.f[me].headMax * opts.head);
  if (opts.st) G.f[me].st += opts.st;
  let guard = 0; while (!G.over && guard++ < 3000) { if (G.phase === 'lead') setLead(G, bot.lead(G, r[G.lead])); else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bot.answer(G, r[o])); } else react(G, bot.react(G, r[G.win.who])); }
  const f = G.f[me]; return { win: G.winner === me ? 1 : G.winner < 0 ? 0.5 : 0, draw: G.winner < 0, early: !G.how.startsWith('the judges'), headEnd: f.head / f.headMax, stopWin: G.winner === me && !G.how.startsWith('the judges') };
}
