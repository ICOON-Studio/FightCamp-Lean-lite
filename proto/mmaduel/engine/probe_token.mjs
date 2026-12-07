// Diagnostic: how often does the ONE reaction token bind? For every reactable play: defender has token + legal answer /
// legal answer but token already spent / no legal answer in hand. node probe_token.mjs [literal|exitsplus]
import { loadContent } from './content.mjs';
import { runMatch } from './match.mjs';
import { makeLookahead, threat } from './bots.mjs';
import { cardOf, zoneChoices } from './rules.mjs';
import { reactionApplies } from './effects.mjs';
const C = loadContent();
const F = Object.keys(C.decks);
const rules = process.argv[2] === 'exitsplus' ? { resetStandingAtBreak: true, knockdownGround: false, flexReset: true } : {};
const n = { reactable: 0, open: 0, spent: 0, none: 0, multiAttackActs: 0, acts: 0 };
function wrap(bot) {
  let cur = -1, count = 0;
  return {
    act(st, pi) {
      if (cur !== st.actNo) { if (count >= 2) n.multiAttackActs++; cur = st.actNo; count = 0; n.acts++; }
      const v = bot.act(st, pi);
      if (v) {
        const c = cardOf(st, v.iid);
        if (c.tags.includes('REACTABLE')) {
          count++; n.reactable++;
          const q = threat(st, pi, c, v.zone);
          const d = st.f[1 - pi];
          const has = q && d.hand.some((i) => reactionApplies(st, 1 - pi, cardOf(st, i), q));
          if (!has) n.none++; else if (d.token > 0) n.open++; else n.spent++;
        }
      }
      return v;
    },
    react: (...a) => bot.react(...a),
  };
}
for (let i = 0; i < 400; i++) runMatch(C, F[i % 4], F[(i >> 2) % 4], wrap(makeLookahead(i * 2 + 1)), wrap(makeLookahead(i * 2 + 2)), 9000 + i, { rules, noLog: true });
console.log(JSON.stringify({ ...n, perBout: (n.reactable / 400).toFixed(2), spentShare: (n.spent / n.reactable).toFixed(3), noneShare: (n.none / n.reactable).toFixed(3), multiShare: (n.multiAttackActs / n.acts).toFixed(3) }));
