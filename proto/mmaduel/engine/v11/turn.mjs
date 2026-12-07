// v1.1 activation lifecycle (3.1, 3.3, 4.1-4.3): start, hidden four-slot commit, slot-by-slot resolution with the
// defender's Read / reaction window, end (fatigue, knockdown retreat, referee stand-up), round break, the bout driver.
import { opp, logEv, recovery, drawOne, cloneState, newRoundScore, roundOrder, createMatch, here } from './state.mjs';
import { cardOf, canPlay } from './odds.mjs';
import { resolveSlot } from './resolve.mjs';
import { decideBout } from './judges.mjs';

export function startActivation(st) {
  const a = st.active, f = st.f[a], o = st.f[opp(a)];
  st.actNo++;
  const still = [];
  for (const cd of f.cooldown) { cd.rem -= 1; if (cd.rem <= 0) f.discard.push(cd.iid); else still.push(cd); }
  f.cooldown = still;
  f.sta = Math.min(st.rules.maxSta, f.sta + recovery(st, f));
  f.ribPen = 0;
  for (let i = 0; i < st.rules.drawPerAct; i++) drawOne(st, f);
  f.combo = 0; f.onceAct = []; f.arm = {}; f.punches = 0; f.legHits = 0; f.landed = 0; f.bonusDrawn = 0;
  f.meaningful = false; f.spent = false; f.exposed = false; f.focus = 0; f.lastFamily = null;
  f.used.boxEdge = false; f.used.dkEdge = false;
  o.token = 1; // one reaction per opposing activation (4.3)
  if (st.log) logEv(st, 'START', { p: a, sta: f.sta, fat: f.fat, reads: [st.f[0].reads, st.f[1].reads], hand: f.hand.map((i) => st.inst[i]).join(','), at: here(st) });
}

// Commit (3.3, 4.1): AP <= 3 over at most 4 slots, each card legal on one of the plan's two projections (every earlier
// card succeeds / every earlier roll fails; Spec hole V3). Returns null or the reason. On success the cards leave the hand.
export function checkPlan(st, pi, plan) {
  const f = st.f[pi], R = st.rules;
  let ap = 0;
  const seen = new Set();
  for (const x of plan) {
    if (seen.has(x.iid)) return 'card twice';
    seen.add(x.iid);
    if (!f.hand.includes(x.iid)) return 'not in hand';
    ap += cardOf(st, x.iid).ap;
  }
  if (ap > R.ap) return 'AP cap';
  if (ap > R.slots) return 'slots';
  const P = ['success', 'fail'].map((force) => { const p = cloneState(st); p.force = force; p.plan = { pi, cards: [] }; return p; });
  for (let i = 0; i < plan.length; i++) {
    const c = cardOf(st, plan[i].iid);
    if (c.zones.length ? !c.zones.includes(plan[i].zone) : plan[i].zone != null) return 'bad target ' + c.id;
    if (!P.some((p) => p.over || canPlay(p, pi, c))) return 'illegal ' + c.id + ' at slot ' + (i + 1);
    for (const p of P) {
      if (p.over) continue;
      take(p.f[pi], c, plan[i].iid);
      p.plan.cards.push({ iid: plan[i].iid, zone: plan[i].zone, tell: c.tell, timing: c.timing });
      resolveSlot(p, null, i);
    }
  }
  return null;
}
function take(f, c, iid) {
  f.hand.splice(f.hand.indexOf(iid), 1);
  if (c.once_act) f.onceAct.push(c.id);
  if (c.once_round) f.onceRound.push(c.id);
  if (c.once_fight) f.onceFight.push(c.id);
}
export function commitPlan(st, pi, plan) {
  const err = checkPlan(st, pi, plan);
  if (err) return err;
  let slot = 0;
  st.plan = { pi, cards: plan.map((x) => {
    const c = cardOf(st, x.iid);
    take(st.f[pi], c, x.iid);
    const s = { iid: x.iid, zone: x.zone ?? null, start: slot, width: c.ap, tell: c.tell, timing: c.timing, revealed: false, resolved: false };
    slot += c.ap;
    return s;
  }) };
  if (st.log) logEv(st, 'COMMIT', { p: pi, tells: st.plan.cards.map((s) => s.tell[0] + s.timing[0] + s.width).join(' '), cards: st.plan.cards.map((s) => st.inst[s.iid] + (s.zone ? ':' + s.zone : '')).join(' ') });
  return null;
}

export function endActivation(st, ctl) {
  const a = st.active, f = st.f[a], o = st.f[opp(a)], R = st.rules;
  o.token = 0;
  while (f.hand.length > R.handLimit) {
    const pick = ctl && ctl[a].discard ? ctl[a].discard(st, a) : defaultDiscard(st, a);
    const k = f.hand.indexOf(pick);
    f.discard.push(f.hand.splice(k >= 0 ? k : 0, 1)[0]);
  }
  if (f.sta === 0 && f.spent) f.fat = Math.min(R.fatMax, f.fat + 1);
  if (f.sureCrit) f.sureCrit--;
  f.chop = 0; o.offBal = false; f.exposed = false; f.focus = 0;
  // A man still down at the end of his own activation retreats to standing range (3.10, Spec hole V6).
  if (st.kd && st.kd.down === a) { st.kd = null; st.range = 'MID'; logEv(st, 'KD_RETREAT', { p: a }); }
  // Referee stand-up (3.12): two own top activations in a row without a meaningful ground action.
  if (st.ground && st.ground.top === a) {
    st.stall[a] = f.meaningful || (R.stallBoth && st.bottomProg) ? 0 : st.stall[a] + 1;
    st.bottomProg = false;
    if (st.stall[a] >= R.standAfter) {
      st.ground = null; st.sub = null; st.clinch = false; st.range = 'CLOSE'; st.stall[a] = 0;
      o.mom = Math.min(R.momMax, o.mom + 1);
      logEv(st, 'REF_STANDUP', { top: a });
    }
  } else st.stall[a] = 0;
  logEv(st, 'END', { p: a, sta: f.sta, fat: f.fat, at: here(st) });
}
// Over the hand limit (7, carried from v1.0: v1.1 is silent): drop the card this fighter can least use. Shared by every bot.
export function defaultDiscard(st, pi) {
  const f = st.f[pi], seen = {};
  let worst = 0, wv = Infinity;
  f.hand.forEach((iid, i) => {
    const c = cardOf(st, iid), n = (seen[c.kind] = (seen[c.kind] || 0) + 1);
    let v;
    if (c.kind === 'REACTION') v = n <= 2 ? 4 : 1.5;
    else if (c.kind === 'STRIKE') v = 1 + c.dmg;
    else if (['TAKEDOWN', 'PULL_GUARD', 'GROUND', 'SUB', 'FOLLOW', 'CLINCH'].includes(c.kind)) v = Math.max(f.s.wrestling, f.s.grappling) >= 4 ? 5 : 1.2;
    else if (c.kind === 'ESCAPE' || c.kind === 'STANDUP') v = 3;
    else if (c.kind === 'MOVE') v = n <= 1 ? 2.5 : 0.8;
    else v = n <= 1 ? 2 : 0.7;
    if (v < wv) { wv = v; worst = i; }
  });
  return f.hand[worst];
}

export function advance(st) {
  st.act++;
  if (st.act < st.order.length) { st.active = st.order[st.act]; return; }
  const R = st.rules;
  logEv(st, 'ROUND_END', { sta: st.f.map((f) => f.sta), fat: st.f.map((f) => f.fat), hp: st.f.map((f) => [f.head, f.body, f.legs]), at: here(st) });
  if (st.round >= R.rounds) { decideBout(st); return; }
  for (const f of st.f) {
    f.sta = Math.min(R.maxSta, f.sta + R.breakSta); f.fat = Math.max(0, f.fat - R.breakFat); f.mom = Math.max(0, f.mom - R.breakMom);
    f.reads = Math.min(R.readsMax, f.reads + R.readsPerRound); f.onceRound = []; f.roundArm = {}; f.recycled = []; f.bodyRound = 0;
  }
  if (st.kd) { st.kd = null; st.range = 'MID'; }
  if (R.resetStandingAtBreak) { st.ground = null; st.clinch = false; st.sub = null; st.range = 'MID'; st.stall = [0, 0]; }
  st.round++; st.act = 0; st.order = roundOrder(st); st.active = st.order[0];
  st.score.push(newRoundScore());
}

export function playActivation(st, ctl) {
  startActivation(st);
  const a = st.active;
  const plan = ctl[a].commit(st, a) || [];
  const err = commitPlan(st, a, plan);
  if (err) throw new Error('illegal plan by ' + a + ' (' + st.f[a].id + '): ' + err + ' ' + JSON.stringify(plan.map((x) => st.inst[x.iid])));
  for (let k = 0; k < st.plan.cards.length && !st.over; k++) resolveSlot(st, ctl, k);
  if (!st.over) endActivation(st, ctl);
  st.plan = null;
}

// Recording / replay (17.1, test 10): every decision is logged so the same seed + commands replays the same events.
export function recording(ctl, cmds, who) {
  const rec = (t, v) => { cmds.push({ who, t, v: v ?? null }); return v; };
  return {
    commit: (st, pi) => rec('commit', ctl.commit(st, pi)),
    read: (st, pi, k) => rec('read', ctl.read ? ctl.read(st, pi, k) : null),
    react: (st, pi, k, opts) => rec('react', ctl.react(st, pi, k, opts)),
    discard: (st, pi) => rec('discard', ctl.discard ? ctl.discard(st, pi) : defaultDiscard(st, pi)),
  };
}
export function scripted(cmds) {
  let i = 0;
  const next = (t) => { const c = cmds[i++]; if (!c || c.t !== t) throw new Error('replay desync at ' + (i - 1)); return c.v; };
  const one = { commit: () => next('commit'), read: () => next('read'), react: () => next('react'), discard: () => next('discard') };
  return [one, one];
}
export function runMatch(content, fA, fB, ctlA, ctlB, seed, opts = {}) {
  const st = createMatch(content, fA, fB, seed, opts.rules || {});
  if (opts.noLog) st.log = null;
  const cmds = [];
  const ctl = opts.replay ? scripted(opts.replay) : opts.record ? [recording(ctlA, cmds, 0), recording(ctlB, cmds, 1)] : [ctlA, ctlB];
  while (!st.over) { playActivation(st, ctl); if (!st.over) advance(st); }
  return { st, cmds };
}
