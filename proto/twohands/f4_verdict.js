/* f4_verdict.js (RESOLVE4, S601) - THE VERDICT, ONE CARD. The RESOLVE3 critic (docs/resolve3/critic_review.md, list item 1): "One
   verdict card, one place": line 1 the deciding event in the winner's colour ("IRON'S CROSS GOT THROUGH" / "YOUR JAB GOT THROUGH" /
   "NOTHING LANDED" (the critic's "ALL BLOCKED": a slip or a miss is not a block) / "EVEN"), line 2 a tug bar with both damage numbers, line 3 a Why of at most 10 words, and the one next action.
   Pure words, no page: f4_resolve.js draws it; the .exe twin is scripts/ui/fight4/Fight4Verdict.gd (the same words table VW, held
   equal by proto/twohands/tools/narrate_check.mjs; the same verdicts over every fixture bout, tests/fight4_verdict_card_test.gd). */
import { decided, beatsWith, whyShort } from './f4_resolve_why.js';
/* THE ONE WORDS TABLE of the verdict and of every outcome word (stamp, tile, ticker, History say the same word for the same thing) */
export const VW = { "through_you": "YOUR %s GOT THROUGH", "through_him": "%s'S %s GOT THROUGH", "even": "EVEN", "blocked": "NOTHING LANDED", "none": "NO PUNCHES", "why_blocked": "Every punch missed or was stopped.", "why_none": "Nobody threw a punch.", "why_even": "Both men did %s damage.", "lead_you": "YOUR LEAD", "lead_you_sub": "PICK PUNCHES", "lead_him": "%s LEADS", "lead_him_sub": "READY", "next_round": "NEXT ROUND", "the_result": "THE RESULT", "go_sub": "CONTINUE", "you": "YOU", "damage": "DAMAGE", "round_so_far": "ROUND SO FAR", "the_card": "THE CARD", "out": { "land": "LANDED", "crit": "CRIT", "trade": "TRADED", "stop": "BLOCKED", "dodge": "SLIPPED", "miss": "MISSED", "feint": "FEINT USED", "kd": "DOWN", "none": "NOT THROWN", "nobite": "DID NOT BITE", "step": "MOVED" } };
const fmt = (s, ...a) => { let i = 0; return s.replace(/%s/g, () => String(a[i++])); };
const isMe = (N, k) => k === N.me && !N.spec;
const NAME = (N, k) => String(N.names[k]).toUpperCase();
/* the verdict of one exchange: L its lines (the verdict line e.lead excluded), lead who leads next (-1: none).
   { head, side (whose colour: 0 / 1, -1 neither), dmg [yours, his], names [left, right], why, next: { k, word, sub }, i (the deciding beat, 1-based; 0 none) } */
export function verdictOf(N, L, lead) { const B = beatsWith(N, L), t = [0, 0]; let punches = 0;
  for (const { b } of B) if (b.kind === 'punch') { punches++; t[b.k] += b.dmg; }
  const m = N.spec ? 0 : N.me, h = 1 - m, d = decided(N, L); let head, side = -1, why, i = 0;
  if (!t[0] && !t[1]) { head = punches ? VW.blocked : VW.none; why = punches ? VW.why_blocked : VW.why_none; }
  else if (!d || d.w < 0) { head = VW.even; why = fmt(VW.why_even, t[0]); i = d ? d.i : 0; }
  else { const nm = String((N.CARDS[d.b.id] || {}).n || d.b.id).toUpperCase(); side = d.w; i = d.i;
    head = isMe(N, d.b.k) ? fmt(VW.through_you, nm) : fmt(VW.through_him, NAME(N, d.b.k), nm); why = whyShort(N, d.e, L); }
  const next = lead == null || lead < 0 ? { k: -1, word: VW.next_round, sub: VW.go_sub } : isMe(N, lead) ? { k: lead, word: VW.lead_you, sub: VW.lead_you_sub } : { k: lead, word: fmt(VW.lead_him, NAME(N, lead)), sub: VW.lead_him_sub };
  return { head, side, dmg: [t[m], t[h]], names: [isMe(N, m) ? VW.you : NAME(N, m), NAME(N, h)], why, next, i }; }
/* ONE WORD PER OUTCOME (critic items 3 and 11): a beat's stamp word, from VW.out by its tone (CHECKED / JAMMED say BLOCKED, ROLLED says
   SLIPPED, SHORT says MISSED, FEINT says FEINT USED); a step keeps its move ("STEP IN") */
export const stampWord = (b) => (b.kind === 'step' ? b.stamp : VW.out[b.tone] || b.stamp);
/* COLOUR = WHOSE GOOD NEWS (critic item 4): the side a beat's result is good for - a landed punch (or a knockdown, or a bitten feint)
   is the thrower's, a stopped / slipped / missed punch (or an unbitten feint) is the other man's; a step is nobody's (-1) */
export function goodSide(b) { if (b.kind === 'step') return -1; if (b.kind === 'kd') return b.k; if (b.kind === 'feint') return /^Bit/.test(b.ans) ? b.k : b.d;
  return b.tone === 'land' || b.tone === 'crit' || b.tone === 'trade' ? b.k : b.d; }
/* one line of it for the tests and the twin dump */
export const verdictLine = (v) => [v.head, v.side, v.dmg.join(':'), v.why, v.next.word, v.i].join(' | ');
