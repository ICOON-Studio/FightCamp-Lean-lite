// RULEIDEAS1 check R2-R6 (called by check_ruleideas1.mjs): the four keys on built states and a short run with all of them on.
import { createMatch, cloneState } from '../v12/state.mjs';
import { commitPlan, startActivation, endActivation, advance, runMatch } from '../v12/turn.mjs';
import { resolveSlot } from '../v12/resolve.mjs';
import { publicStrip } from '../v12/view.mjs';
import { makeLookahead, makeDefender } from '../v12/bots.mjs';
import { hashSeed, makeRng } from '../rng.mjs';
import * as RI from './ri.mjs';
const BX = 'fighter_pressure_boxer', KB = 'fighter_kickboxer', WR = 'fighter_chain_wrestler', BJ = 'fighter_bjj_technician';
const give = (st, p, id) => { const f = st.f[p]; let i = f.hand.concat(f.draw).find((x) => st.inst[x] === id && !f.hand.includes(x)) ?? f.hand.find((x) => st.inst[x] === id); if (i == null) { st.inst.push(id); i = st.inst.length - 1; } if (f.draw.includes(i)) f.draw.splice(f.draw.indexOf(i), 1); if (!f.hand.includes(i)) f.hand.push(i); return i; };
const toDiscard = (st, p, id) => { const f = st.f[p]; const i = give(st, p, id); f.hand.splice(f.hand.indexOf(i), 1); f.discard.push(i); return i; };
const evs = (st, t) => st.log.filter((e) => e.t === t);
// play one turn of fighter a: the plan, every slot resolved with no answers; land = force every roll to succeed
function turn(st, a, plan, land = true) {
  st.active = a; startActivation(st);
  const err = commitPlan(st, a, plan.map(([iid, zone]) => ({ iid, zone: zone ?? null })));
  if (err) throw new Error('plan: ' + err);
  if (land) st.force = 'success';
  for (let k = 0; k < st.plan.cards.length && !st.over; k++) resolveSlot(st, null, k);
  st.force = null;
  if (!st.over) endActivation(st, null);
  st.plan = null;
}
const fresh = (C, a = BX, b = KB, s = 7) => { const st = createMatch(C, a, b, s, {}); st.log = []; st.f[0].sta = st.f[1].sta = 10; st.range = 'MID'; return st; };
export async function run({ ok, loadRI }) {
  // ---------- R2 A: kept counters
  const CA = loadRI('A'), CA0 = loadRI('A0');
  { // Pressure Wave: armed by the card, one landed punch this turn, one next turn = full (2) -> the bonus, then starts again
    const st = fresh(CA), f = st.f[0];
    turn(st, 0, [[give(st, 0, 'pressure_wave')], [give(st, 0, 'jab'), 'HEAD']]);
    ok(f.ri && f.ri.kc.pw === 1, 'R2 A Pressure Wave: armed, 1 landed punch counted (' + JSON.stringify(f.ri && f.ri.kc) + ')');
    turn(st, 1, []);
    ok(f.ri.kc.pw === 1, 'R2 A ... kept through his opponent\'s turn');
    turn(st, 0, [[give(st, 0, 'jab'), 'HEAD']]);
    ok(f.ri.kc.pw === 0 && evs(st, 'COUNTER_PAY').length === 1 && f.ri.pwHold && f.ri.pwHold.r, 'R2 A ... the 2nd punch across turns fills it: pays once, starts again, the bonus is kept for his next punch');
    st.active = 0; startActivation(st);
    ok(f.arm.pwReady && f.arm.pwDmg, 'R2 A ... the +2 to hit / +1 damage is ready at his next turn');
    ok(RI.counters(st, 0).some((c) => c.kind === 'pw' && c.at === 2), 'R2 A ... shown (counters() for the view, COUNTER in the log)');
    // today (key off): the same two punches across two turns never fire
    const s0 = fresh(CA0), g = s0.f[0];
    turn(s0, 0, [[give(s0, 0, 'pressure_wave')], [give(s0, 0, 'jab'), 'HEAD']]); turn(s0, 1, []); turn(s0, 0, [[give(s0, 0, 'jab'), 'HEAD']]);
    ok(!g.ri && !g.arm.pwReady, 'R2 A today: one punch a turn never fills Pressure Wave');
  }
  { // Read the Tape: 2 landed hits across turns -> draw 2 (real dice: a forced roll is a commit projection, which never draws)
    let got = false, why = '';
    for (let s = 1; s < 300 && !got; s++) {
      const st = fresh(CA, KB, BX, s), f = st.f[0];
      turn(st, 0, [[give(st, 0, 'read_the_tape')], [give(st, 0, 'teep'), 'BODY']], false);
      if (!f.ri || f.ri.kc.tape !== 1) continue;
      turn(st, 1, []);
      st.active = 0; startActivation(st);
      const t = give(st, 0, 'teep'), h = f.hand.length, dr = f.draw.length + f.discard.length;
      commitPlan(st, 0, [{ iid: t, zone: 'BODY' }]); resolveSlot(st, null, 0);
      if (!evs(st, 'COUNTER_PAY').some((e) => e.kind === 'tape')) continue;
      got = f.ri.kc.tape === 0 && f.bonusDrawn === 2 && f.hand.length === h - 1 + 2; why = h + ' -> ' + f.hand.length + ' (' + dr + ')';
    }
    ok(got, 'R2 A Read the Tape: the 2nd landed hit, a turn later, draws 2 ' + why);
  }
  { // Chop Down: 2 leg hits across turns -> he is -2 to hit on his next turn
    const st = fresh(CA, KB, BX), f = st.f[0], o = st.f[1];
    turn(st, 0, [[give(st, 0, 'chop_down')], [give(st, 0, 'low_kick'), 'LEGS']]);
    turn(st, 1, []);
    turn(st, 0, [[give(st, 0, 'low_kick'), 'LEGS']]);
    ok(o.chop === 2 && f.ri.kc.chop === 0, 'R2 A Chop Down: the 2nd leg hit across turns: he is -2 to hit (chop ' + o.chop + ')');
  }
  { // Rib Tax: 3 body damage across turns -> his recovery -1
    const st = fresh(CA), f = st.f[0], o = st.f[1];
    turn(st, 0, [[give(st, 0, 'rib_tax')], [give(st, 0, 'body_jab'), 'BODY']]);
    const v1 = f.ri.kc.rib;
    turn(st, 1, []);
    turn(st, 0, [[give(st, 0, 'body_jab'), 'BODY']]);
    ok(v1 >= 1 && evs(st, 'COUNTER_PAY').some((e) => e.kind === 'rib') && o.ribPen === 1, 'R2 A Rib Tax: body damage kept across turns fills it: his recovery -1 (first turn ' + v1 + ')');
  }
  // ---------- R3 B: pair returns
  const CB = loadRI('B'), OFF = loadRI('OFF');
  for (const fid of Object.keys(CB.decks).filter((x) => x.startsWith('fighter_'))) ok(CB.decks[fid].length === OFF.decks[fid].length, 'R3 B ' + fid + ' deck stays ' + OFF.decks[fid].length);
  {
    const st = fresh(CB), f = st.f[0];
    toDiscard(st, 0, 'jab'); toDiscard(st, 0, 'cross');
    const h = f.hand.length, d = f.discard.length;
    const oc = give(st, 0, 'one_two');
    turn(st, 0, [[oc]], false);
    const ids = f.hand.map((i) => st.inst[i]);
    ok(ids.includes('jab') && ids.includes('cross') && f.discard.filter((i) => ['jab', 'cross'].includes(st.inst[i])).length === 0, 'R3 B One-Two returns Jab and Cross from the discard to the hand');
    ok(f.hand.length === h + 2 + 2 - 0 - 0 - (1 - 1) - 0 || f.hand.length >= h + 2, 'R3 B ... the hand grows by the pair (' + h + ' -> ' + f.hand.length + ', discard ' + d + ' -> ' + f.discard.length + ')');
    const oc2 = give(st, 0, 'one_two'); st.active = 0; startActivation(st);
    ok(!commitPlan(st, 0, [{ iid: oc2, zone: null }]), 'R3 B ... playable again next turn');
    st.plan = null;
    const st2 = fresh(CB); const a1 = give(st2, 0, 'one_two'), a2 = (() => { st2.inst.push('one_two'); const i = st2.inst.length - 1; st2.f[0].hand.push(i); return i; })();
    st2.active = 0; startActivation(st2);
    ok(!!commitPlan(st2, 0, [{ iid: a1, zone: null }, { iid: a2, zone: null }]), 'R3 B ... once a turn (two in one strip refused)');
  }
  // ---------- R4 C: the corner
  const CC = loadRI('C');
  {
    const st = fresh(CC); st.f[0].sta = 3; st.f[0].fat = 3; st.f[1].reads = 1; st.f[1].fat = 0;
    const d0 = st.f[0].draw.length, h0 = st.f[0].hand.length;
    st.riCtl = [{ corner: () => 'WATER' }, { corner: () => 'ADVICE' }];
    st.act = st.order.length - 1; advance(st);
    const R = CC.rules;
    ok(st.round === 2 && evs(st, 'CORNER').length === 2, 'R4 C the bell after round 1: both men pick');
    ok(st.f[0].sta === Math.min(R.maxSta, 3 + R.breakSta + 2) && st.f[0].fat === 3 - R.breakFat - 1, 'R4 C WATER: +2 breath and 1 more fatigue off (' + st.f[0].sta + ', ' + st.f[0].fat + ')');
    ok(st.f[1].reads === 2, 'R4 C ADVICE: +1 Read');
    st.f[1].reads = R.readsMax; st.riCtl = [{ corner: () => 'PLAN' }, { corner: () => 'ADVICE' }];
    const d1 = st.f[0].draw.length, h1 = st.f[0].hand.length;
    st.act = st.order.length - 1; advance(st);
    ok(st.round === 3 && st.f[0].hand.length === h1 + 1 && st.f[0].draw.length === d1 - 1 && evs(st, 'CORNER_CARD').length === 1, 'R4 C GAME PLAN: one card of his choice from his deck to his hand');
    ok(st.f[1].reads === R.readsMax, 'R4 C ADVICE stays inside the cap of ' + R.readsMax);
    st.act = st.order.length - 1; advance(st);
    ok(st.over && evs(st, 'CORNER').length === 4, 'R4 C no corner after the last bell');
    const s2 = fresh(CC); s2.f[0].reads = 0;
    ok(RI.PICKS.includes(RI.statePick(s2, 0)) && RI.statePick(s2, 0, false) !== 'ADVICE', 'R4 C the state evaluator picks one of the three; a bot that never Reads never picks ADVICE');
    void d0; void h0;
  }
  // ---------- R5 D: seen it
  const CD = loadRI('D');
  {
    const st = fresh(CD, BX, WR);
    const j1 = give(st, 0, 'jab');
    turn(st, 0, [[j1, 'HEAD']]);
    ok(RI.seenOf(st, 1).includes('jab'), 'R5 D a Jab that landed unanswered joins his seen list');
    turn(st, 1, []);
    const j2 = give(st, 0, 'jab'), c2 = give(st, 0, 'cross');
    st.active = 0; startActivation(st);
    commitPlan(st, 0, [{ iid: c2, zone: 'HEAD' }, { iid: j2, zone: 'HEAD' }]);
    const ps = publicStrip(st);
    ok(ps[1] && ps[1].card === 'jab' && ps[1].seen && !st.plan.cards[1].readBy, 'R5 D ... played again that round: shown face up (card + target), marked Seen it, not a Read');
    ok(ps[0] && ps[0].card == null, 'R5 D ... the Cross he has not seen stays a ?');
    // the hidden-card check: scramble his hidden cards (the hidden slot, his hand and draw order); the public strip and a bot's answers stay
    const scr = (s, r) => {
      const x = cloneState(s); x.log = []; x.inst = s.inst.slice(); const him = x.f[0];
      const pool = him.hand.concat(him.draw); for (let i = pool.length - 1; i > 0; i--) { const j = r.int(i + 1); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      him.hand = pool.slice(0, him.hand.length); him.draw = pool.slice(him.hand.length);
      const sl = x.plan.cards[0], seen = RI.seenOf(x, 1);
      const cand = pool.find((i) => { const c = x.C[x.inst[i]]; return c.kind === 'STRIKE' && c.ap === 1 && x.inst[i] !== x.inst[sl.iid] && !seen.includes(x.inst[i]); });
      if (cand != null) { const was = x.inst[sl.iid]; x.inst[sl.iid] = x.inst[cand]; x.inst[cand] = was; }
      return x;
    };
    let same = 0, N = 6;
    for (let t = 0; t < N; t++) {
      const x = scr(st, makeRng(hashSeed('scr', t)));
      const d1 = makeDefender(), d2 = makeDefender();
      const a = JSON.stringify(publicStrip(st)) + '|' + d1.read(st, 1, 0) + '|' + d1.react(st, 1, 0, st.f[1].basics.filter((i) => st.C[st.inst[i]].kind === 'REACTION'));
      const b = JSON.stringify(publicStrip(x)) + '|' + d2.read(x, 1, 0) + '|' + d2.react(x, 1, 0, x.f[1].basics.filter((i) => x.C[x.inst[i]].kind === 'REACTION'));
      if (a === b) same++;
    }
    ok(same === N, 'R5 D hidden-card check: his hidden cards scrambled ' + N + ' times, the public strip and the bot\'s Read / answer stay the same (' + same + '/' + N + ')');
    st.plan = null;
    st.act = st.order.length - 1; advance(st);
    ok(RI.seenOf(st, 1).length === 0, 'R5 D the bell resets the seen lists');
    // answered: not seen
    const s3 = fresh(CD, BX, WR); const j3 = give(s3, 0, 'jab');
    s3.active = 0; startActivation(s3); commitPlan(s3, 0, [{ iid: j3, zone: 'HEAD' }]);
    const cover = s3.f[1].basics.find((i) => s3.inst[i] === 'basic_cover');
    resolveSlot(s3, [{ read: () => null, react: () => null }, { read: () => null, react: () => cover }], 0);
    ok(RI.seenOf(s3, 1).length === 0, 'R5 D an answered Jab is not seen');
    // the seen-blind control bot does not see it
    const s4 = fresh(CD, BX, WR); turn(s4, 0, [[give(s4, 0, 'jab'), 'HEAD']]); turn(s4, 1, []);
    const j4 = give(s4, 0, 'jab'); s4.active = 0; startActivation(s4); commitPlan(s4, 0, [{ iid: j4, zone: 'HEAD' }]);
    let shownToBlind = null; RI.blindTo((s) => { shownToBlind = publicStrip(s)[0].card; })(s4);
    ok(publicStrip(s4)[0].card === 'jab' && shownToBlind == null, 'R5 D the control bot LOOKAHEAD_SEENBLIND sees a ? where the rule shows the Jab');
  }
  // ---------- R6 a short run with every key on
  const ALL = loadRI('A+B+C+D'), F = [BX, KB, WR, BJ];
  let okRun = 0, n = 0;
  for (const fa of F) for (const fb of F) { const s = hashSeed('checkRI6', fa, fb); const { st } = runMatch(ALL, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}); n++; if (st.over && st.actNo <= 24) okRun++; }
  ok(okRun === n, 'R6 all four keys on: ' + okRun + '/' + n + ' bouts end within their 24 turns');
}
