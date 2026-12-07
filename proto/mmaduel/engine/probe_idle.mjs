// Diagnostic: when an activation ends with no card played, was a strike / control play legal?
import { loadContent } from './content.mjs';
import { runMatch } from './match.mjs';
import { makeLookahead } from './bots.mjs';
import { legalPlays, cardOf } from './rules.mjs';
const C = loadContent();
const F = Object.keys(C.decks);
const rules = { resetStandingAtBreak: true, knockdownGround: false, flexReset: true };
let idle = 0, idleWithAttack = 0, idleWithAny = 0, acts = 0, firstCalls = 0, offered = 0, reacted = 0;
function wrap(bot) {
  let lastAct = -1;
  return {
    act(st, pi) {
      const first = lastAct !== st.actNo; lastAct = st.actNo;
      const v = bot.act(st, pi);
      if (first) { acts++; if (!v) { idle++; const P = legalPlays(st, pi); if (P.length) idleWithAny++;
        if (P.some((p) => cardOf(st, p.iid).effects.some((e) => /DAMAGE|TAKEDOWN|SUBMISSION|GROUND|CLINCH/.test(e.type)))) idleWithAttack++; } }
      return v;
    },
    react(st, pi, q, opts) { offered++; const r = bot.react(st, pi, q, opts); if (r != null) reacted++; return r; },
  };
}
for (let i = 0; i < 200; i++) runMatch(C, F[i % 4], F[(i >> 2) % 4], wrap(makeLookahead(i * 2 + 1)), wrap(makeLookahead(i * 2 + 2)), 5000 + i, { rules, noLog: true });
console.log({ acts, idle, idleWithAny, idleWithAttack, offered, reacted });
