// REVIEWFIX1 (S608) checks, run by check_web.mjs: the defects the REVIEW608 critics found in play, each a check that was red
// on main. Bots in both seats through the page's own Duel (the human seat answered by a LOOKAHEAD bot), seeds
// hashSeed('reviewfix1', i), the four fighters in all pairings; the page's rules (+ rulings).
// D1 his unresolved card is never named in the log; D2 no "undefined"; D3 one outcome a card (no "stopped it" on a card
// that hit or missed); D4 no "from on top" / "on the feet only" refusal that contradicts the position box; D5 every fizzle
// has its own line and a reason; D6 a refusal read after the strip says "after <card>"; D7 Space never passes an empty
// strip and HOW TO PLAY says so; D8 a pass at 0 breath says so.
import { readFileSync } from 'node:fs';
import { defaultDiscard } from '../engine/v12/turn.mjs';
import { makeLookahead } from '../engine/v12/bots.mjs';
import { cardOf } from '../engine/v12/odds.mjs';
import { posOf } from '../engine/v12/state.mjs';
import { hashSeed } from '../engine/rng.mjs';
import { Duel, FIGHTERS } from './duel.mjs';
import { logLines } from './flog.mjs';
import * as OPT from './options.mjs';
const { whyNot, planOptions } = OPT;
// the reasons a strip card can change (options.mjs STRIP_MOVES; the same pattern when run against an older page)
const STRIP_MOVES = OPT.STRIP_MOVES || /^(needs (?!momentum|the cage|him knocked)|on the|not in|pass his|too tired|already)/;
import { HOW_TO_PLAY } from './words.mjs';

const txt = (l) => l.html.replace(/<[^>]+>/g, ' ');
export function checkFix1(C, ok, bouts = 16) {
  const n = { d1: 0, d4: 0, d5: 0, d6: 0, d8: 0, lines: 0 };
  for (let i = 0; i < bouts; i++) {
    const seed = hashSeed('reviewfix1', i), fa = FIGHTERS[i % 4], fb = FIGHTERS[(i >> 2) % 4], human = i % 2;
    const duel = new Duel(C, { fa, fb, seed, human }), hb = makeLookahead(hashSeed(seed, human === 0 ? 'a' : 'b'));
    const U = { human, C, duel };
    let q = duel.run();
    while (q) {
      let v;
      if (q.t === 'read' || q.t === 'react') {
        const s = q.st.plan.cards[q.k], c = cardOf(q.st, s.iid);
        if (!s.revealed) {   // D1: the last log line is his open card - "ATTACK ?" / "NO ATTACK ?", never its name
          const L = logLines(duel.log, duel.log.length, U), last = L.length ? txt(L[L.length - 1]) : '';
          n.d1++;
          ok(!last.includes(c.name.replace(' (basic)', '')) && /\?/.test(last), 'D1 seed ' + i + ' his hidden ' + c.id + ' named in the log: ' + last);
        }
        v = q.t === 'read' ? hb.read(q.st, q.pi, q.k) : hb.react(q.st, q.pi, q.k, q.opts);
      } else if (q.t === 'commit') {
        const st = q.st, pi = q.pi, at = posOf(st, pi), opts = planOptions(st, pi, []);
        const plan = opts.length ? [{ iid: opts[0].iid, zone: opts[0].zone }] : [];
        for (const iid of st.f[pi].hand.concat(st.f[pi].basics)) {
          const c = cardOf(st, iid);
          if (c.kind === 'REACTION' || opts.some((o) => o.iid === iid)) continue;
          const w = whyNot(st, pi, [], iid);
          n.d4++;
          ok(!(w === 'from on top' && at.endsWith('_TOP')), 'D4 seed ' + i + ' ' + c.id + ' refused "from on top" at ' + at);
          ok(!(w.startsWith('on the feet only') && at === 'CLINCH'), 'D4 seed ' + i + ' ' + c.id + ' "on the feet only" in the clinch');
          if (plan.length && plan[0].iid !== iid) {
            const w2 = whyNot(st, pi, plan, iid);
            if (STRIP_MOVES.test(w2.replace(/ after strip$/, ''))) { n.d6++; ok(w2.endsWith(' after strip'), 'D6 seed ' + i + ' ' + c.id + ' "' + w2 + '" read after the strip without saying so'); }
          }
        }
        v = hb.commit(st, pi);
      } else v = defaultDiscard(q.st, q.pi);
      q = duel.answer(v);
    }
    const L = logLines(duel.log, duel.log.length, U), T = L.map(txt);
    n.lines += L.length;
    for (const t of T) {
      ok(!/undefined/.test(t), 'D2 seed ' + i + ' "undefined" in: ' + t);
      ok(!(/stopped it/.test(t) && /(missed|HIT \d|CRIT \d)/.test(t)), 'D3 seed ' + i + ' two outcomes: ' + t);
      ok(!(/\bstopped\b/.test(t) && /took some off/.test(t)), 'TOURNEY1B bug 2 seed ' + i + ' a stopped card says "took some off": ' + t);
      if (/fizzled/.test(t)) ok(/fizzled: \w/.test(t), 'D5 seed ' + i + ' fizzle with no reason: ' + t);
    }
    const fz = duel.log.filter((e) => e.t === 'FIZZLE').length, fl = T.filter((t) => /fizzled/.test(t)).length;
    n.d5 += fz;
    ok(fz === fl, 'D5 seed ' + i + ' ' + fz + ' fizzles in the engine log, ' + fl + ' fizzle lines');
    let start = null;
    for (const e of duel.log) { if (e.t === 'START') start = e; if (e.t === 'COMMIT' && !e.cards && start && start.sta === 0) n.d8++; }
    const dry = T.filter((t) => /passed with 0 breath/.test(t)).length;
    ok(dry === duel.log.filter((e, j) => e.t === 'COMMIT' && !e.cards && (() => { for (let x = j - 1; x >= 0; x--) if (duel.log[x].t === 'START') return duel.log[x].sta === 0; return false; })()).length, 'D8 seed ' + i + ' a pass at 0 breath not said');
  }
  // D7: Space with an empty strip does nothing (play.mjs onKey), and HOW TO PLAY says so
  const src = readFileSync(new URL('./play.mjs', import.meta.url), 'utf8');
  const key = src.slice(src.indexOf('function onKey'), src.indexOf('function onKey') + 900);
  ok(/q\.t === 'commit'\)\s*\{[^}]*!U\.draft\.length/.test(key), 'D7 Space on an empty strip still presses GO / PASS');
  ok(HOW_TO_PLAY.some(([, t]) => /Space/.test(t) && /PASS/.test(t)), 'D7 HOW TO PLAY does not say Space never passes');
  ok(n.d1 > 20 && n.d4 > 20 && n.d5 > 0, 'REVIEWFIX1 population too thin ' + JSON.stringify(n));
  return n;
}
