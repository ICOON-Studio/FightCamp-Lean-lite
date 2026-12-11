// v1.2 activation lifecycle (MMACORE3): v11's with basic actions in the hidden plan (one slot each, once per activation),
// 0-AP cards taking one slot, the patch-8 stall rule (scored edges only), CAGE / LIMPING bookkeeping and the activation
// classes of patch 1.2 (forced_idle / voluntary_pass / no_attack) logged for the report.
import { opp, logEv, recovery, drawOne, cloneState, newRoundScore, roundOrder, createMatch, here, posOf, limping } from './state.mjs';
import { cardOf, canPlay } from './odds.mjs';
import { resolveSlot } from './resolve.mjs';
import { decideBout } from '../v11/judges.mjs';
import { decideBout13, roundEdge } from '../v13/judge13.mjs';
import { PROFILES } from '../v11/judges.mjs';
import { earnRead } from './resolve.mjs';
import * as G15 from '../v15g/guard.mjs'; // GUARDPOOL1 hook (off unless a v15g key is set)
import { sigStart, sigEnd, sigBreak, sigAp, sigStall } from '../v15s/sig.mjs'; // SIGNATURE1 (off unless rules.sigStyle)
import * as A2 from '../answer2/a2.mjs'; // ANSWER2 (off unless rules.answersPerTurn > 1)
import * as CB from '../comeback1/cb.mjs'; // COMEBACK1 (off unless rules.comeback)
import * as KD2 from '../comeback2/kd2.mjs'; // COMEBACK2 (off unless a kd2 key is set)
import * as NW from '../nwgrey1/thr.mjs'; // NWGREY1 thresholds (off unless rules.nwThr)
import * as AR1 from '../answerrow1/ar1.mjs'; // ANSWERROW1 (off unless an ar1 key is set)
import { turnStart as nwSigTurn } from '../nwgrey3/sig3.mjs'; // NWGREY3 signatures (off unless rules.nwSig)
import * as CL from '../clinch1/cl.mjs'; // CLINCH1 (off unless rules.clinch1)
import * as TR from '../artdecks1/traits.mjs'; // ARTDECKS1 traits (off unless rules.artTraits)
import * as RI from '../ruleideas1/ri.mjs'; // RULEIDEAS1 (off unless a ruleideas1 key is set)

export const width = (c) => Math.max(1, c.ap);
const hpSum = (st) => st.f[0].head + st.f[0].body + st.f[0].legs + st.f[1].head + st.f[1].body + st.f[1].legs; // S610 STANDNODMG
export function startActivation(st) {
  const a = st.active, f = st.f[a], o = st.f[opp(a)];
  st.actNo++;
  const still = [];
  for (const cd of f.cooldown) { cd.rem -= 1; if (cd.rem <= 0) f.discard.push(cd.iid); else still.push(cd); }
  f.cooldown = still;
  f.sta = Math.min(st.rules.maxSta, f.sta + recovery(st, f));
  if (st.rules.nwCar) f.nwCarN = (f.nwCarN || 0) + 1; // NWGREY2 live Cardio: his turns
  if (st.rules.nwSig) nwSigTurn(st, f); // NWGREY3 signatures: cooldowns tick on his own turn (before usedBasics is cleared)
  f.ribPen = 0;
  if (st.rules.clinch1) CL.turnStart(st, a); // CLINCH1: his trap expires, the turn's health
  if (st.rules.sigStyle) sigStart(st, a); // SIGNATURE1: chain reset, Rhythm, Control drain
  if (st.rules.artTraits) TR.traitStart(st, a); // ARTDECKS1: per-turn flags, plum decay, kime clears off range
  if (CB.on(st)) CB.turnStart(st, a); // COMEBACK1: the chance arms while he is behind, disarms when he is not
  for (let i = 0; i < st.rules.drawPerAct; i++) drawOne(st, f);
  f.combo = 0; f.onceAct = []; f.arm = {}; f.punches = 0; f.legHits = 0; f.landed = 0; f.bonusDrawn = 0; f.usedBasics = [];
  if (f.ri) RI.turnStart(st, a); // RULEIDEAS1 A: a kept punch bonus comes back
  if (st.rules.standNoDmg) st.hp0 = hpSum(st); // S610 STANDNODMG: the health of both at the start of the turn
  f.meaningful = false; f.spent = false; f.exposed = false; f.focus = 0; f.lastFamily = null;
  o.token = 1;
  if (A2.on(st)) A2.turnStart(st, o); // ANSWER2: answersPerTurn tokens
  if (G15.on(st)) G15.turnStart(st); // GUARDPOOL1: last turn's pool is lost, the passive pool is set
  if (st.log) logEv(st, 'START', { p: a, sta: f.sta, fat: f.fat, mom: f.mom, reads: [st.f[0].reads, st.f[1].reads], hand: f.hand.map((i) => st.inst[i]).join(','), at: posOf(st, a), range: st.range, cage: st.cage.on === a ? st.cage.n : 0, limp: limping(f) });
}

// What the active fighter could do at commit time (patch 1.2's classes need it).
export function availability(st, pi) {
  const f = st.f[pi], A = (c) => c.tell === 'ATTACK' && c.kind !== 'FEINT';
  let card = false, basic = false, attack = false;
  for (const iid of f.hand) { const c = cardOf(st, iid); if (canPlay(st, pi, c)) { card = true; if (A(c)) attack = true; } }
  for (const iid of f.basics) { const c = cardOf(st, iid); if (canPlay(st, pi, c)) { basic = true; if (A(c)) attack = true; } }
  return { card, basic, attack };
}

export function checkPlan(st, pi, plan) {
  const f = st.f[pi], R = st.rules;
  let ap = 0, slots = 0;
  const seen = new Set();
  for (const x of plan) {
    if (seen.has(x.iid)) return 'card twice';
    seen.add(x.iid);
    if (!f.hand.includes(x.iid) && !f.basics.includes(x.iid)) return 'not in hand';
    const c = cardOf(st, x.iid);
    ap += c.ap; slots += width(c);
  }
  if (ap > R.ap + sigAp(st, pi) - AR1.apMinus(st, pi)) return 'AP cap'; // ANSWERROW1 TR: a trade costs its points // SIGNATURE1: sigAp is 0 unless sigStyle (Rhythm)
  if (slots > (KD2.on(st) ? KD2.slotsOf(st, pi) : R.slots)) return 'slots'; // COMEBACK2 KDB: fewer places after a knockdown
  const P = ['success', 'fail'].map((force) => { const p = cloneState(st); p.force = force; p.plan = { pi, cards: [] }; return p; });
  for (let i = 0; i < plan.length; i++) {
    const c = cardOf(st, plan[i].iid);
    if (c.zones.length ? !c.zones.includes(plan[i].zone) : plan[i].zone != null) return 'bad target ' + c.id;
    if (!P.some((p) => p.over || canPlay(p, pi, c))) return 'illegal ' + c.id + ' at slot ' + (i + 1);
    for (const p of P) {
      if (p.over) continue;
      take(p.f[pi], c, plan[i].iid);
      p.plan.cards.push({ iid: plan[i].iid, zone: plan[i].zone, tell: c.tell, timing: c.timing, start: 0, width: width(c) });
      resolveSlot(p, null, i);
    }
  }
  return null;
}
export function take(f, c, iid) {
  if (c.basic) f.usedBasics.push(c.id); else f.hand.splice(f.hand.indexOf(iid), 1);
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
    const s = { iid: x.iid, zone: x.zone ?? null, start: slot, width: width(c), tell: c.tell, timing: c.timing, revealed: false, resolved: false };
    slot += width(c);
    return s;
  }) };
  if (st.rules.seenIt) RI.seenReveal(st); // RULEIDEAS1 D: a card he saw land unanswered this round shows face up
  if (st.log) logEv(st, 'COMMIT', { p: pi, ap: plan.reduce((n, x) => n + cardOf(st, x.iid).ap, 0), tells: st.plan.cards.map((s) => s.tell[0] + s.timing[0] + s.width).join(' '), cards: st.plan.cards.map((s) => st.inst[s.iid] + (s.zone ? ':' + s.zone : '')).join(' ') });
  return null;
}

export function endActivation(st, ctl) {
  const a = st.active, f = st.f[a], o = st.f[opp(a)], R = st.rules;
  o.token = 0;
  if (f.ri) RI.turnEnd(st, a); // RULEIDEAS1 A: keep the punch bonus
  if (R.sigStyle) sigEnd(st, a); // SIGNATURE1: Control +1, the full chain for Rhythm
  if (R.artTraits) TR.traitEnd(st, a); // ARTDECKS1: osaekomi
  if (R.ansRow) AR1.handLimit(st, a, ctl); // ANSWERROW1 AR: the answers row, the hand limit never drops an answer
  else while (f.hand.length > R.handLimit + (R.nwThr ? NW.freeHand(st, a) : 0)) { // NWGREY1 IQ7
    const pick = ctl && ctl[a].discard ? ctl[a].discard(st, a) : defaultDiscard(st, a);
    const k = f.hand.indexOf(pick);
    f.discard.push(f.hand.splice(k >= 0 ? k : 0, 1)[0]);
  }
  if (f.sta === 0 && f.spent) f.fat = Math.min(R.fatMax, f.fat + 1);
  if (AR1.on(st)) AR1.endTurn(st, a); // ANSWERROW1 RB: a quiet turn gives breath back; BA: the tie-up wears off
  if (f.sureCrit) f.sureCrit--;
  f.chop = 0; o.offBal = false; f.exposed = false; f.focus = 0;
  if (st.kd && st.kd.down === a) {
    if (st.kd.pullSit) { st.kd.pullSit = false; } // WRESTLE0 C: sit through the other man's turn
    else { st.kd = null; st.range = 'MID'; logEv(st, 'KD_RETREAT', { p: a }); }
  }
  if (KD2.on(st)) KD2.endTurn(st, a); // COMEBACK2 KDB: his places come back after his turn
  // Referee stand-up (patch 8): two top activations in a row with no meaningful event (a fresh, more dominant edge; a
  // ground strike of 1+; own submission progress; the back take). SUBFIX arm (stallBoth): bottom progress also resets it.
  if (R.standNoDmg) { // S610 STANDNODMG (owner: "referee stands them up only if no damage in 3 consqutive turns"): either man's turns
    if (st.ground) {
      const work = hpSum(st) < st.hp0 || (R.standProg && (f.meaningful || st.bottomProg)); // standProg: a submission step or a better position is work too (S610: damage alone dropped BJJ to 33%)
      st.noDmg = work ? 0 : (st.noDmg || 0) + 1; st.bottomProg = false;
      if (st.noDmg >= R.standNoDmg) {
        const top = st.ground.top, bot = st.f[opp(top)];
        st.ground = null; st.sub = null; st.clinch = false; st.range = 'CLOSE'; st.stall = [0, 0]; st.gseq = []; st.noDmg = 0;
        bot.mom = Math.min(R.momMax, bot.mom + 1);
        logEv(st, 'REF_STANDUP', { top });
      }
    } else st.noDmg = 0;
  } else if (st.ground && st.ground.top === a) {
    st.stall[a] = f.meaningful || (R.stallBoth && st.bottomProg) ? 0 : st.stall[a] + 1;
    st.bottomProg = false;
    if (st.stall[a] >= R.standAfter + (R.sigStyle ? sigStall(st, a) : 0)) { // SIGNATURE1: Control lets him ride longer
      st.ground = null; st.sub = null; st.clinch = false; st.range = 'CLOSE'; st.stall[a] = 0; st.gseq = [];
      o.mom = Math.min(R.momMax, o.mom + 1);
      logEv(st, 'REF_STANDUP', { top: a });
    }
  } else st.stall[a] = 0;
  if (R.nwThr) NW.endTurn(st, a); // NWGREY1 GRP7 / CAR10
  if (R.clinch1) CL.endTurn(st, a); // CLINCH1: grips age, the referee's clinch break
  logEv(st, 'END', { p: a, sta: f.sta, fat: f.fat, at: here(st) });
}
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
    else if (c.kind === 'MOVE' || c.kind === 'CAGE') v = n <= 1 ? 2.5 : 0.8;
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
  if (R.mustScore) st.score[st.round - 1].forEach((s, p) => { s.mom = st.f[p].mom; }); // MMACORE4: momentum at the bell
  if (R.clinch1 && CL.bell(st)) return; // CLINCH1: the doctor (grade 3 = TKO - CUT) at the end of rounds 1..R-1, the corner closes 2 -> 1
  if (st.round >= R.rounds) { if (R.mustScore || R.boutTiebreak) decideBout13(st); else decideBout(st); return; }
  if (R.readEarnRound) { // READCARD1: the round's winner on the balanced card (must-score tiebreak) earns readEarnRound Reads at the bell
    const e = roundEdge({ ...R, mustScore: true }, st.score[st.round - 1], PROFILES.BALANCED);
    if (e.win >= 0) earnRead(st, e.win, 'round', R.readEarnRound);
  }
  for (const f of st.f) {
    f.sta = Math.min(R.maxSta, f.sta + R.breakSta); f.fat = Math.max(0, f.fat - R.breakFat); f.mom = Math.max(0, f.mom - R.breakMom);
    f.reads = Math.min(R.readsMax, f.reads + R.readsPerRound); f.onceRound = []; f.roundArm = {}; f.recycled = []; f.bodyRound = 0;
  }
  if (R.nwThr) NW.bell(st); // NWGREY1 CAR4
  if (R.seenIt) RI.seenBell(st); // RULEIDEAS1 D: the seen lists reset
  if (R.sigStyle) sigBreak(st); // SIGNATURE1: meter decay at the break
  if (R.artTraits) TR.traitBreak(st); // ARTDECKS1: the bell clears the stacks
  if (R.kd2) KD2.roundEnd(st); // COMEBACK2 KDR: the rattle wears off at the bell
  if (st.kd) { st.kd = null; st.range = 'MID'; }
  st.cage = { on: -1, n: 0 };
  if (R.resetStandingAtBreak) { st.ground = null; st.clinch = false; st.sub = null; st.range = 'MID'; st.stall = [0, 0]; st.gseq = []; }
  st.round++; st.act = 0; st.order = roundOrder(st); st.active = st.order[0];
  st.score.push(newRoundScore());
  if (R.corner) RI.bell(st); // RULEIDEAS1 C: the corner at the bell (after the break, before round 2 / 3 starts)
}

export function playActivation(st, ctl) {
  startActivation(st);
  const a = st.active;
  const av = st.log ? availability(st, a) : null;
  const plan = ctl[a].commit(st, a) || [];
  if (av) {
    const atk = plan.some((x) => { const c = cardOf(st, x.iid); return c.tell === 'ATTACK' && c.kind !== 'FEINT'; });
    const cls = !av.card && !av.basic ? 'forced_idle' : !plan.length ? 'voluntary_pass' : atk ? 'attack' : !av.attack ? 'no_attack' : 'chose_no_attack';
    logEv(st, 'AVAIL', { p: a, cls, card: av.card, basic: av.basic, attack: av.attack, basicOnly: plan.length > 0 && plan.every((x) => st.f[a].basics.includes(x.iid)) });
  }
  const err = commitPlan(st, a, plan);
  if (err) throw new Error('illegal plan by ' + a + ' (' + st.f[a].id + '): ' + err + ' ' + JSON.stringify(plan.map((x) => st.inst[x.iid])));
  for (let k = 0; k < st.plan.cards.length && !st.over; k++) resolveSlot(st, ctl, k);
  if (!st.over) endActivation(st, ctl);
  st.plan = null;
}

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
  if (st.rules.corner) st.riCtl = [ctlA, ctlB]; // RULEIDEAS1 C: who picks at the bell
  while (!st.over) { playActivation(st, ctl); if (!st.over) advance(st); }
  return { st, cmds };
}
