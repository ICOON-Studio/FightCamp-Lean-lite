// MMAWEB1 game driver: one bout, the human in one seat, the LOOKAHEAD bot in the other, on the unchanged engine loop
// (v12/turn.mjs playActivation / advance - the loop of runMatch). The engine asks its questions synchronously (commit ->
// read -> react -> discard); a page cannot wait inside them, so the driver REPLAYS: every run starts the bout again from
// the seed, answers each question from the recorded answers, and stops (throws Need) at the first human question it has
// no answer for. The bot's answers are recorded the first time it gives them, so the bot is asked each question once, in
// the same order as runMatch asks it. Every log event is paired with a light snapshot of the state for the page to play.
import { createMatch, limping, posOf } from '../engine/v12/state.mjs';
import { playActivation, advance } from '../engine/v12/turn.mjs';
import { makeLookahead } from '../engine/v12/bots.mjs';
import { hashSeed } from '../engine/rng.mjs';
import { kindOf } from '../engine/v15s/sig.mjs';   // V15MIX1: which meter a fighter builds (null when off)
import { shownSta } from './rulefix.mjs';   // RULEFIX1 A: his breath before the card now resolving, until it is shown

export class Need { constructor(q) { this.q = q; } }
export const FIGHTERS = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];

// What the page needs to draw one moment: bars, tokens, where they are, the strip. Plain data.
// viewer = the player's seat (null: hide every unshown card's cost); id / sw feed rulefix.costShown.
export function snap(st, viewer = null) {
  const P = st.plan;
  return {
    round: st.round, act: st.act, actNo: st.actNo, active: st.active, first: st.first, range: st.range, clinch: st.clinch,
    ground: st.ground && { ...st.ground }, kd: st.kd && { ...st.kd }, sub: st.sub && { ...st.sub }, cage: { ...st.cage },
    over: st.over && { ...st.over },
    f: st.f.map((f) => ({ id: f.id, sw: !!(f.arm && f.arm.switchDisc), head: f.head, body: f.body, legs: f.legs, sta: shownSta(st, f.idx, viewer), fat: f.fat, mom: f.mom, reads: f.reads, token: f.token, a2n: f.a2n || 0, a2read: !!f.a2read, // ANSWER3
      hand: f.hand.length, draw: f.draw.length, limp: limping(f), at: posOf(st, f.idx), focus: f.focus, sureCrit: f.sureCrit,
      legsMax: f.legsMax, exposed: !!f.exposed, offBal: !!f.offBal, chop: f.chop || 0, ribPen: f.ribPen || 0, combo: f.combo || 0,
      gN: f.gN || 0, gZ: f.gZ || null, sig: st.rules.sigStyle ? kindOf(st, f.idx) : null, sigV: f.sigV || 0 })), // V15MIX1: the Guard pool, the meter
    plan: P && { pi: P.pi, cards: P.cards.map((s) => ({ start: s.start, width: s.width, tell: s.tell, revealed: !!s.revealed, resolved: !!s.resolved,
      fizzled: !!s.fizzled, readBy: !!s.readBy, id: st.inst[s.iid], zone: s.zone })) },
    score: st.score.map((r) => r.map((s) => ({ ...s, dmg: { ...s.dmg } }))),
  };
}

export class Duel {
  // seats: [kind, kind] with 'HUMAN' or a bot made by makeBot(seat). Bot seeds are run.mjs's: hashSeed(seed, 'a' | 'b').
  constructor(C, { fa, fb, seed, human = 0, makeBot = null }) {
    this.C = C; this.fa = fa; this.fb = fb; this.seed = seed >>> 0; this.human = human;
    const mk = makeBot || ((s) => makeLookahead(hashSeed(this.seed, s === 0 ? 'a' : 'b')));
    this.bots = [0, 1].map((s) => (s === human ? null : mk(s)));
    this.rec = [[], []];
    this.st = null; this.q = null; this.snaps = []; this.runs = 0;
  }
  get log() { return this.st ? this.st.log : []; }
  get over() { return this.st && this.st.over; }
  run() {
    const cur = [0, 0], st = createMatch(this.C, this.fa, this.fb, this.seed, {});
    const snaps = [], log = [];
    const me = this.human;
    log.push = function (e) { Array.prototype.push.call(this, e); snaps.push(snap(st, me)); return this.length; };
    st.log = log;
    const ctl = [0, 1].map((s) => this.seat(s, cur));
    this.q = null;
    try { while (!st.over) { playActivation(st, ctl); if (!st.over) advance(st); } }
    catch (e) { if (!(e instanceof Need)) throw e; this.q = e.q; }
    this.st = st; this.snaps = snaps; this.runs++;
    return this.q;
  }
  seat(s, cur) {
    const R = this.rec[s];
    const ask = (t, compute) => {
      if (cur[s] < R.length) { const r = R[cur[s]++]; if (r.t !== t) throw new Error('replay desync: seat ' + s + ' wanted ' + t + ' got ' + r.t); return r.v; }
      const v = compute();
      R.push({ t, v }); cur[s]++;
      return v;
    };
    if (s !== this.human) {
      const b = this.bots[s];
      return { commit: (st, pi) => ask('commit', () => b.commit(st, pi)), read: (st, d, k) => ask('read', () => b.read(st, d, k)),
        react: (st, d, k, opts) => ask('react', () => b.react(st, d, k, opts)) };
    }
    const need = (q) => () => { throw new Need(q); };
    return {
      commit: (st, pi) => ask('commit', need({ t: 'commit', st, pi })),
      read: (st, d, k) => ask('read', need({ t: 'read', st, pi: d, k })),
      react: (st, d, k, opts) => ask('react', need({ t: 'react', st, pi: d, k, opts: opts.slice() })),
      discard: (st, pi) => ask('discard', need({ t: 'discard', st, pi })),
    };
  }
  answer(v) {
    if (!this.q) throw new Error('no question open');
    this.rec[this.human].push({ t: this.q.t, v: v ?? null });
    return this.run();
  }
  // Take back the human's last answer (the page's undo is limited to the plan it is building; kept for tests / tools).
  undo() { if (this.rec[this.human].length) this.rec[this.human].pop(); return this.run(); }
}
