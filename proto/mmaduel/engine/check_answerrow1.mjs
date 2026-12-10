// ANSWERROW1 check (node check_answerrow1.mjs): the arms' rules, one by one, and the control untouched.
//   RED on main / LIVE 1.9: an answer card is dropped by the 8-card hand limit (A1 counts them); with AR it is 0 (A2).
import { createMatch } from './v12/state.mjs';
import { playActivation, advance, checkPlan, endActivation, defaultDiscard } from './v12/turn.mjs';
import { attackScore, placeOK, cardOf } from './v12/odds.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { hashSeed } from './rng.mjs';
import * as A2 from './answer2/a2.mjs';
import { loadAR1 } from './answerrow1/load_ar1.mjs';
import { doTrade } from './answerrow1/ar1.mjs';
import { arWrap, newAr } from './answerrow1/stats_ar1.mjs';
import { fingerprint } from './answerrow1/fp_ar1.mjs';
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
let pass = 0, fail = 0;
const ok = (name, cond, info = '') => { if (cond) pass++; else fail++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (info ? ' - ' + info : '')); };
const isRx = (st, iid) => cardOf(st, iid).kind === 'REACTION';

// F1: every hook is off on the bases (whole-log fingerprints taken before the hooks went in)
const FP = { CTL: 'e84ddea252f514ff', 'FLR+BRE': '883e528ea87abbe2', BRM: '902c1b0db5e5c977' };
for (const [a, h] of Object.entries(FP)) ok('F1 ' + a + ' logs byte-identical with the hooks in', fingerprint(loadAR1(a), 16) === h);

// A: the answers dropped by the hand limit, 24 bouts LOOKAHEAD v LOOKAHEAD, every pairing
function bouts(arm, n = 24) {
  const C = loadAR1(arm), out = { drop: 0, rowMax: 0, handMax: 0, rowGo: 0 };
  for (let i = 0; i < n; i++) {
    const s = hashSeed('checkAR1', i), ar = newAr();
    const st = createMatch(C, F[i % 4], F[(i >> 2) % 4], s);
    const ctl = [arWrap(makeLookahead(hashSeed(s, 'a')), ar), arWrap(makeLookahead(hashSeed(s, 'b')), ar)];
    while (!st.over) {
      playActivation(st, ctl);
      const f = st.f[st.active], rx = f.hand.filter((x) => isRx(st, x)).length;
      if (!st.over) { out.rowMax = Math.max(out.rowMax, rx); out.handMax = Math.max(out.handMax, f.hand.length - rx); }
      if (!st.over) advance(st);
    }
    out.drop += ar.cdrop[0] + ar.cdrop[1];
    for (const e of st.log) if (e.t === 'DROP') { if (e.from === 'row') out.rowGo++; else if (st.C[e.card].kind === 'REACTION') out.drop++; }
  }
  return out;
}
const c = bouts('CTL');
console.log('INFO LIVE 1.9: ' + c.drop + ' answers dropped by the 8-card hand limit in 24 bouts (the RED this task fixes)');
ok('A1 LIVE 1.9 has no answer dropped by the hand limit (RED on main, by design)', c.drop === 0, c.drop + ' dropped');
for (const arm of ['CTL+AR', 'CTL+AR+TR+BA', 'FLR+BRE+AR+TR', 'BRM+AR']) {
  const a = bouts(arm);
  ok('A2 ' + arm + ': 0 answers dropped by the hand limit', a.drop === 0, a.drop + ' dropped');
  ok('A3 ' + arm + ': the row holds at most 3 at every turn end, the hand at most 7 others', a.rowMax <= 3 && a.handMax <= 7, 'row ' + a.rowMax + ', hand ' + a.handMax + ', let go ' + a.rowGo);
}

// T: the trade
{
  const C = loadAR1('CTL+TR'), st = createMatch(C, F[0], F[1], 7);
  st.actNo = 1; const f = st.f[0], h0 = f.hand.length, put = f.hand.slice(0, 2);
  ok('T1 trade done', doTrade(st, 0, put));
  ok('T2 put back before the draw: the 2 at the bottom of the pile, 2 drawn', f.draw[0] === put[1] && f.draw[1] === put[0] && f.hand.length === h0 && !put.some((x) => f.hand.includes(x)));
  ok('T3 once a turn', !doTrade(st, 0, []));
  const atk = f.hand.concat(f.basics).filter((i) => cardOf(st, i).ap >= 1 && cardOf(st, i).kind !== 'REACTION');
  let ap = 0; const plan = []; for (const i of atk) { if (ap >= 3) break; const c2 = cardOf(st, i); if (ap + c2.ap > 3) continue; ap += c2.ap; plan.push({ iid: i, zone: c2.zones[0] ?? null }); }
  ok('T4 a 3-point plan is over the cap after a trade', ap < 3 || checkPlan(st, 0, plan) === 'AP cap', 'plan ap ' + ap + ': ' + checkPlan(st, 0, plan));
  st.actNo = 2; ok('T5 the next turn has its 3 points back', ap < 3 || checkPlan(st, 0, plan) !== 'AP cap');
}
// B: the basics, each legal in one place
{
  const C = loadAR1('CTL+BA'), st = createMatch(C, F[2], F[3], 9), pb = C.cards.pass_basic, tu = C.cards.tie_up_basic, so = C.cards.step_off_basic;
  const at = (g, top, range = 'MID') => { st.ground = g ? { pos: g, top } : null; st.clinch = false; st.kd = null; st.range = range; };
  at('CLOSED_GUARD', 0); ok('B1 Basic Pass: on top in his guard', placeOK(st, 0, pb) && !placeOK(st, 1, pb) && !placeOK(st, 0, so) && !placeOK(st, 0, tu));
  at('HALF_GUARD', 0); ok('B2 Basic Pass not in half guard / side', !placeOK(st, 0, pb));
  at('MOUNT', 0); ok('B3 Tie Him Up: underneath only', placeOK(st, 1, tu) && !placeOK(st, 0, tu));
  at(null, 0, 'MID'); ok('B4 Step Off: standing at MID only', placeOK(st, 0, so) && !placeOK(st, 0, pb) && !placeOK(st, 0, tu));
  at(null, 0, 'CLOSE'); ok('B5 Step Off not at CLOSE / LONG', !placeOK(st, 0, so) && (at(null, 0, 'LONG'), !placeOK(st, 0, so)));
  at('MOUNT', 0); const gs = C.cards.ground_strike_basic, a0 = attackScore(st, 0, gs, false); st.f[0].tied = 1;
  ok('B6 tied up: his ground strike -1 to hit', attackScore(st, 0, gs, false) === a0 - 1);
}
// RB: a quiet turn gives +1 breath at its end
for (const arm of ['CTL', 'CTL+RB']) {
  const C = loadAR1(arm), st = createMatch(C, F[0], F[1], 11);
  st.active = 0; st.actNo = 1; st.plan = { pi: 0, cards: [] }; st.f[0].sta = 4;
  endActivation(st, null);
  ok('R1 ' + arm + ': breath after a quiet turn', st.f[0].sta === (arm === 'CTL' ? 4 : 5), 'sta ' + st.f[0].sta);
}
// RS: the best range
{
  const base = loadAR1('CTL'), rs = loadAR1('CTL+RS');
  const sc = (C, id, range, clinch = false) => { const st = createMatch(C, F[0], F[1], 13); st.range = range; st.clinch = clinch; return attackScore(st, 0, C.cards[id], false); };
  ok('S1 jab at MID +1', sc(rs, 'jab', 'MID') === sc(base, 'jab', 'MID') + 1);
  ok('S2 jab at CLOSE -1', sc(rs, 'jab', 'CLOSE') === sc(base, 'jab', 'CLOSE') - 1);
  ok('S3 hook in the clinch +1', sc(rs, 'hook', 'CLOSE', true) === sc(base, 'hook', 'CLOSE', true) + 1);
  ok('S4 teep at LONG +1, at MID -1', sc(rs, 'teep', 'LONG') === sc(base, 'teep', 'LONG') + 1 && sc(rs, 'teep', 'MID') === sc(base, 'teep', 'MID') - 1);
  ok('S5 a ground strike has no range', (() => { const a = createMatch(rs, F[0], F[1], 13), b = createMatch(base, F[0], F[1], 13); for (const s of [a, b]) s.ground = { pos: 'MOUNT', top: 0 }; return attackScore(a, 0, rs.cards.ground_pound, false) === attackScore(b, 0, base.cards.ground_pound, false); })());
}
// D2: the second answer every turn, for 1 breath, no Read needed
{
  const C = loadAR1('CTL+D2'), st = createMatch(C, F[0], F[1], 17), d = 1, o = st.f[d];
  A2.turnStart(st, o); o.sta = 5; A2.answered(st, d);
  const opts = o.hand.concat(o.basics).filter((i) => isRx(st, i));
  ok('D1 the second answer is offered without a Read', A2.filter(st, d, opts, C.cards.jab).length === opts.length && opts.length > 0);
  A2.answered(st, d); ok('D2 it costs 1 breath', o.sta === 4);
  const L = loadAR1('CTL'), s2 = createMatch(L, F[0], F[1], 17); A2.turnStart(s2, s2.f[d]); A2.answered(s2, d);
  ok('D3 on LIVE 1.9 the second needs a Read', A2.filter(s2, d, opts, L.cards.jab).length === 0);
}
console.log('RESULT: check_answerrow1 -> ' + pass + '/' + (pass + fail) + ' passed' + (fail ? ' (' + fail + ' FAIL)' : ''));
