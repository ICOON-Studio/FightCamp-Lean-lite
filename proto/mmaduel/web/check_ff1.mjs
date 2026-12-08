// FIVEFIX1 (S608) checks, run by check_web.mjs (each red on main): the critics' five fixes on the page.
// Bots in both seats through the page's own Duel; the human seat's plan is played as the page's own clicks would play it.
// F1 CLICKS: the hand panel offers every legal card as a one-click row (or a one-click target chip) for exactly the
//    (card, target) the plan needs; the discard and his turns without an attack ask nothing; a standing turn <= 4 clicks.
// F2 WHY: the end card's line names a count that equals the log's own; the judges' rounds sum to the bout's cards; damage
//    by round sums to the log's DMG; a loss's answer family is what the Gauntlet offer leans to.
// F3 FIRST BOUT: a fresh save plays the one-step bot (GREEDY), Fighter after it, the Settings choice wins; the coach is on
//    only for the first bout (or when asked again); the pick screen says who reads.
// F5 RANGE: the sentence on top of the left panel on every turn; its cards = the engine's legal attacks; its "nothing reaches"
//    ranges = the ranges none of the fighter's attacks is legal from.
import { readFileSync } from 'node:fs';
import { defaultDiscard } from '../engine/v12/turn.mjs';
import { makeLookahead, makeGreedy } from '../engine/v12/bots.mjs';
import { cardOf } from '../engine/v12/odds.mjs';
import { hashSeed } from '../engine/rng.mjs';
import { Duel, FIGHTERS } from './duel.mjs';
import { planOptions } from './options.mjs';

const mem = {};
globalThis.localStorage = { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } };
const src = (f) => readFileSync(new URL('./' + f, import.meta.url), 'utf8');
const ATK = (c) => c.tell === 'ATTACK' && c.kind !== 'FEINT' && c.kind !== 'REACTION';

export async function checkFF1(C, ok, bouts = 16) {
  let FF;
  try { FF = await import('./fivefix.mjs'); } catch (e) { ok(false, 'FIVEFIX1: no fivefix.mjs (' + e.message + ')'); return { red: true }; }
  const T = await import('./turnui.mjs'), S = await import('./screens.mjs');
  const n = { turns: 0, standing: 0, clicks: 0, clicksStanding: 0, over4: 0, sentences: 0, why: 0, autoDrop: 0, autoHis: 0, hisStops: 0 };
  for (let i = 0; i < bouts; i++) {
    const seed = hashSeed('fivefix1', i), fa = FIGHTERS[i % 4], fb = FIGHTERS[(i + 1 + (i >> 2)) % 4], human = i % 2;
    const duel = new Duel(C, { fa, fb, seed, human }), hb = makeLookahead(hashSeed(seed, human === 0 ? 'a' : 'b'));
    const U = { human, C, duel, draft: [], focus: -1, pickT: null, hints: false, handOpen: false, msg: null, decor: { stamps: {}, answers: {}, odds: {}, lines: {} }, lastT: null };
    let q = duel.run();
    while (q) {
      let v;
      if (q.t === 'commit') {
        const st = q.st, pi = q.pi;
        // F5: the sentence, first in the left panel; its cards are the engine's legal attacks now
        const html = T.leftPanel(U, null, q), want = FF.rangeSentence(st, pi);
        ok(html.startsWith('<div class="rsent" data-rsent="1">' + want + '</div>'), 'F5 the range sentence is not on top of the left panel');
        const F = FF.rangeFacts(st, pi), legal = [...new Set(planOptions(st, pi, []).filter((o) => ATK(o.card)).map((o) => o.card.name))];
        ok(F.reach.join('|') === legal.join('|'), 'F5 reach ' + F.reach + ' v legal ' + legal);
        if (!st.ground && !st.kd) {
          const own = [...new Set(st.f[pi].hand.concat(st.f[pi].basics))].map((x) => cardOf(st, x)).filter((c) => ATK(c) && c.source_positions.includes('STANDING'));
          for (const r of ['LONG', 'MID', 'CLOSE']) if (r !== st.range) ok(F.none.includes(r) === !own.some((c) => c.legal_ranges.includes(r)), 'F5 nothing-reaches ' + r);
          ok(want.startsWith(st.clinch ? 'You are in the CLINCH' : 'You are at ' + st.range), 'F5 where: ' + want);
        }
        n.sentences++;
        // F1: the plan, one click a card on the hand panel, then GO
        v = hb.commit(st, pi);
        U.draft = []; let clicks = 0;
        for (const x of v) {
          const opts = planOptions(st, pi, U.draft), h = T.leftPanel(U, null, q);
          const j = opts.findIndex((o) => o.iid === x.iid && o.zone === x.zone) >= 0 ? opts.findIndex((o) => o.iid === x.iid && o.zone === x.zone) : opts.findIndex((o) => o.id === cardOf(st, x.iid).id && o.zone === x.zone);
          ok(j >= 0 && h.includes('data-act="add:' + j + '"'), 'F1 seed ' + i + ' act ' + st.actNo + ': ' + cardOf(st, x.iid).id + ' ' + x.zone + ' is not one click on the hand panel');
          clicks++;
          U.draft.push({ iid: j >= 0 ? opts[j].iid : x.iid, zone: x.zone, target: j >= 0 ? opts[j].target : null });
        }
        clicks++;   // GO (or PASS)
        U.draft = [];
        n.turns++; n.clicks += clicks; if (clicks > 4) n.over4++;
        if (!st.ground && !st.kd) { n.standing++; n.clicksStanding += clicks; }
      } else if (q.t === 'read') {
        const auto = !q.st.plan.cards.some((x, j) => j >= q.k && x.tell === 'ATTACK');
        if (auto) n.autoHis++; else if (q.k === 0) n.hisStops++;
        v = hb.read(q.st, q.pi, q.k);
        if (auto) v = null;
      } else if (q.t === 'react') v = hb.react(q.st, q.pi, q.k, q.opts);
      else { v = defaultDiscard(q.st, q.pi); n.autoDrop++; }
      q = duel.answer(v);
    }
    // F2: the why line and the rounds
    const st = duel.st, w = FF.whyOf(st, human), J = FF.judgeRounds(st), D = FF.dmgByRound(st);
    ok(!!w && w.text.length > 10, 'F2 no why line');
    if (st.over.cards) for (const [k, rs] of Object.entries(J)) ok(rs.reduce((a, s) => a + s[0], 0) === st.over.cards[k][0] && rs.reduce((a, s) => a + s[1], 0) === st.over.cards[k][1], 'F2 judge ' + k + ' rounds do not sum to the card');
    const dl = [0, 0]; for (const e of st.log) if (e.t === 'DMG') dl[e.p] += e.d;
    ok(D.reduce((a, d) => a + d[0], 0) === dl[0] && D.reduce((a, d) => a + d[1], 0) === dl[1], 'F2 damage by round ' + JSON.stringify(D) + ' v log ' + dl);
    const m = /(\d+) landed of (\d+)/.exec(w.text);
    if (m && /takedown/.test(w.text)) { const by = w.won ? human : 1 - human; let td = 0, cur = null; for (const e of st.log) { if (e.t === 'SLOT') cur = e.p === by ? e.card : null; if (e.t === 'CONTROL_OK' && e.p === by && cur && C.cards[cur].kind === 'TAKEDOWN') td++; } ok(+m[1] === td, 'F2 takedowns said ' + m[1] + ' v log ' + td); }
    const b = /out of breath in (\d+) of (\d+)/.exec(w.text);
    if (b && !w.won) { const tt = st.log.filter((e) => e.t === 'START' && e.p === human); ok(+b[2] === tt.length && +b[1] === tt.filter((e) => e.sta <= 2).length, 'F2 breath count'); }
    const end = S.endHTML({ human, names: ['A', 'B'], seed: 's' }, st);
    ok(end.includes('data-why="1"') && end.includes(w.text) && end.includes('class="erounds"') && end.includes('data-act="endlog"'), 'F2 the end card lacks the why line / rounds / the log button');
    n.why++;
  }
  // F2 Gauntlet: the loss card's line and the offer lean to its family
  const G = src('gauntlet.mjs');
  ok(/whyOf\(st, 0\)/.test(G) && /why && why\.fam/.test(G) && /data-why="1"/.test(G), 'F2 the Gauntlet loss card does not use the why line / its family');
  // F1 the page: auto-drop, his no-attack turns, speed remembered
  const P = src('play.mjs');
  ok(/q\.t === 'discard'\) \{ const v = defaultDiscard/.test(P), 'F1 the page still stops on "drop one"');
  ok(/q\.t === 'read' && !st\.plan\.cards\.some\(\(x, j\) => j >= q\.k && x\.tell === 'ATTACK'\)\) return answer\(null\)/.test(P), 'F1 his no-attack turn still stops');
  ok(/U\.speed = savedSpeed\(\)/.test(P) && /saveSpeed\(U\.speed\)/.test(P), 'F1 SPEED is not remembered');
  ok(/U\.focus = -1; U\.handOpen = false; if \(U\.coach >= 0\) U\.coach = 2; \}/.test(P), 'F1 a hand click does not keep the hand on screen');
  // F3: a fresh save, then after one bout, then the Settings choice
  for (const k of Object.keys(mem)) delete mem[k];
  ok(FF.difficulty() === 'learner' && FF.coachOn(), 'F3 a fresh save does not start on the Learner with the coach');
  FF.noteBout(); FF.coachDone();
  ok(FF.difficulty() === 'fighter' && !FF.coachOn(), 'F3 after bout 1 the default is not Fighter / the coach stays on');
  FF.coachAgain(); ok(FF.coachOn(), 'F3 HOW TO PLAY cannot re-open the coach'); FF.coachDone();
  mem.pc_diff = 'learner'; ok(FF.difficulty() === 'learner', 'F3 the Settings choice Learner is ignored');
  ok(FF.learnerBot().name === makeGreedy().name && FF.DIFF.learner.bot === 'GREEDY', 'F3 the Learner is not GREEDY');
  ok(/makeBot: U\.diff === 'learner' \? \(\) => learnerBot\(\) : null/.test(P), 'F3 the page does not build the duel with the Learner bot');
  ok(/data-set="' \+ key|pc_diff/.test(src('menu.mjs')) && /'pc_diff', \[\['learner', 'LEARNER'\], \['fighter', 'FIGHTER'\]\]/.test(src('menu.mjs')), 'F3 no DIFFICULTY in Settings');
  ok(/data-help="coach"/.test(src('help.mjs')), 'F3 HOW TO PLAY has no "show me again"');
  ok(S.pickHTML(C, { you: FIGHTERS[0], him: FIGHTERS[1], seed: '1' }).includes('THE COMPUTER'), 'F3 the pick screen does not say who reads');
  // a Learner duel plays to the end with GREEDY's own answers
  { const seed = hashSeed('fivefix1', 'learner'), d = new Duel(C, { fa: FIGHTERS[0], fb: FIGHTERS[2], seed, human: 0, makeBot: () => FF.learnerBot() }), hb = makeLookahead(1);
    let q = d.run(), k = 0; while (q && k++ < 400) q = d.answer(q.t === 'commit' ? hb.commit(q.st, q.pi) : q.t === 'read' ? hb.read(q.st, q.pi, q.k) : q.t === 'react' ? hb.react(q.st, q.pi, q.k, q.opts) : defaultDiscard(q.st, q.pi));
    ok(!!d.over && d.bots[1].name === 'GREEDY' && !d.log.some((e) => e.t === 'READ' && e.p === 1), 'F3 the Learner bout: over ' + !!d.over + ', bot ' + d.bots[1].name + ', no Read by him'); }
  const avg = n.clicks / Math.max(1, n.turns), avgS = n.clicksStanding / Math.max(1, n.standing);
  ok(avgS <= 4, 'F1 a standing turn takes ' + avgS.toFixed(2) + ' clicks (target 4 or fewer)');
  return { ...n, clicksTurn: +avg.toFixed(2), clicksStanding: +avgS.toFixed(2) };
}
