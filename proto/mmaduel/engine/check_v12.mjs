// MMACORE3 checks: one regression test per MMACORE1 spec hole H1-H18 (the patch's section 12 table) + the v1.2 rule
// tests. node proto/mmaduel/engine/check_v12.mjs  ->  MMACORE3 CHECK: x/y
import { makeModel } from './v12/vmodel.mjs';
import { checkCard, loadV12 } from './v12/content.mjs';
import { contestOdds, attackScore, ctrlAtt, oddsFor, reactionScore, staCost } from './v12/odds.mjs';
import { explore, gateSubReach, gateFinish, gateCoverage } from './v12/vgates.mjs';
import { gateFairness, gateStall } from './v12/vgates2.mjs';
import { makeGreedy, makeLookahead } from './v12/bots.mjs';
import { runMatch } from './v12/turn.mjs';
import { makeModelV10 } from './v12/vmodel_v10.mjs';
import { gateSoftLock } from './v12/vgates.mjs';

const M = makeModel('v12');
const BX = 'fighter_pressure_boxer', KB = 'fighter_kickboxer', WR = 'fighter_chain_wrestler', BJ = 'fighter_bjj_technician';
const results = [];
const T = (id, name, fn) => { let ok, msg = ''; try { const r = fn(); ok = r === true || (r && r.ok); msg = r && r.msg ? r.msg : ''; } catch (e) { ok = false; msg = 'threw ' + e.message; } results.push([id, name, ok, msg]); };
const at = (fa, fb, set = {}) => { const s = M.newState(fa, fb); for (const f of s.f) f.mom = 0; Object.assign(s, set); s.log = []; return s; };
const G = (pos, top) => ({ ground: { pos, top }, clinch: false });
// one activation of fighter a playing items [[id, zone]] with the defender's scripted answer
function act(st, a, items, def = {}) {
  const s = M.S.cloneState(st); s.log = []; s.inst = st.inst; s.active = a; if (def.seed != null) s.rng = def.seed >>> 0;
  s.f[1 - a].token = 1;
  if (def.react && !M.C[def.react].basic) M.hold(s, 1 - a, def.react);
  const plan = holdAll(s, a, items);
  const err = M.T.commitPlan(s, a, plan);
  if (err) return { err, s };
  const ctl = [];
  ctl[a] = { read: () => null, react: () => null };
  ctl[1 - a] = { read: () => null, react: (x, d, k, opts) => (def.react && (def.at == null || def.at === k) ? opts.find((i) => x.inst[i] === def.react) ?? null : null) };
  for (let k = 0; k < s.plan.cards.length && !s.over; k++) M.R.resolveSlot(s, ctl, k);
  s.plan = null;
  return { s };
}
const ev = (s, t) => s.log.filter((e) => e.t === t);
// distinct instances for a plan (two Jabs = the deck's two Jab cards)
function holdAll(s, a, items) {
  const taken = [];
  return items.map(([id, z]) => {
    const f = s.f[a];
    let iid = M.C[id].basic ? f.basics.find((i) => s.inst[i] === id) : f.hand.find((i) => s.inst[i] === id && !taken.includes(i));
    if (iid == null) { const k = f.draw.findIndex((i) => s.inst[i] === id); if (k >= 0) { iid = f.draw.splice(k, 1)[0]; f.hand.push(iid); } }
    taken.push(iid);
    return { iid, zone: z ?? null };
  });
}
const seeds = (n, fn) => { const out = []; for (let i = 1; i <= n; i++) out.push(fn(i * 7919)); return out; };

// ---------------- H1-H18 (MMACORE1 spec holes) ----------------
T('H1', 'unknown effect types are rejected at load; no fighter passive uses an uncatalogued effect', () => {
  const good = M.C.focus, bad = checkCard({ ...good, effect_id: 'ADD_TEMP_COST_MODIFIER' });
  return { ok: bad.some((e) => e.includes('unknown effect')) && Object.values(M.content.fighters).every((f) => !f.passive_ability), msg: bad.join(';') };
});
T('H2', 'Check Kick counter resolves (FULL v a low kick with no damage through deals 1 to the kicker legs)', () => {
  const hits = seeds(300, (sd) => { const { s } = act(at(KB, KB), 0, [['low_kick', 'LEGS']], { react: 'check_kick', seed: sd }); return s; })
    .filter((s) => ev(s, 'CONTEST').some((e) => e.res === 'FULL') && ev(s, 'DMG').some((e) => e.p === 0 && e.d === 0));
  return { ok: hits.length > 0 && hits.every((s) => ev(s, 'DMG').some((e) => e.p === 1 && e.z === 'LEGS' && e.d === 1)), msg: hits.length + ' FULL checks' };
});
T('H3', 'strikers have a legal way up from every BOTTOM node and a knockdown with an empty hand', () => {
  for (const f of [BX, KB]) {
    for (const g of ['OPEN_GUARD', 'CLOSED_GUARD', 'HALF_GUARD', 'SIDE_CONTROL', 'MOUNT', 'BACK_CONTROL']) if (!['technical_standup_basic', 'hip_escape_basic'].some((id) => M.legal(at(f, WR, G(g, 1)), 0, id))) return { ok: false, msg: f + ' ' + g };
    if (!M.legal(at(f, WR, { kd: { down: 0, by: 1 } }), 0, 'technical_standup_basic')) return { ok: false, msg: f + ' knockdown' };
  }
  return true;
});
T('H4', 'every starter at LONG with an empty hand can Step In to MID', () => [BX, KB, WR, BJ].every((f) => { const s = at(f, KB, { range: 'LONG' }); return M.legal(s, 0, 'step_in_basic') && M.step(s, 0, 'step_in_basic', null, 'success').range === 'MID'; }));
T('H5', 'the clinch: Reset Distance illegal, Step Back is a contested break, strikes legal', () => {
  const s = at(WR, BX, { clinch: true, range: 'CLOSE' });
  const rolls = seeds(60, (sd) => act(s, 0, [['step_back']], { seed: sd }).s);
  const broke = rolls.filter((x) => !x.clinch).length;
  return { ok: !M.legal(s, 0, 'reset_distance') && M.legal(s, 0, 'jab') && broke > 0 && broke < rolls.length, msg: 'broke ' + broke + '/60' };
});
T('H6', 'exact sides: Guard Pass top only; Armbar from CLOSED_GUARD_BOTTOM and MOUNT_TOP only', () =>
  !M.legal(at(BJ, WR, G('OPEN_GUARD', 1)), 0, 'guard_pass') && M.legal(at(BJ, WR, G('OPEN_GUARD', 0)), 0, 'guard_pass')
  && M.legal(at(BJ, WR, G('CLOSED_GUARD', 1)), 0, 'armbar') && M.legal(at(BJ, WR, G('MOUNT', 0)), 0, 'armbar')
  && !M.legal(at(BJ, WR, G('MOUNT', 1)), 0, 'armbar') && !M.legal(at(BJ, WR, G('CLOSED_GUARD', 0)), 0, 'armbar'));
T('H7', 'the starter decks walk the graph: every submission source and the Wrestler mount reachable', () => {
  const w = [...explore(M, WR, BX, [0]).values()].some((s) => M.pos(s, 0) === 'MOUNT_TOP');
  return { ok: w && gateSubReach(M).pass && gateFinish(M).pass, msg: 'wrestler mount ' + w };
});
T('H8', 'momentum is spent: Pressure Burst +2 hit score once, Chain Drive +2 control once', () => {
  const s = at(BX, KB); s.f[0].mom = 1;
  const base = oddsFor(s, 0, M.C.jab, 'HEAD').hit;
  const s0 = at(BX, KB); s0.f[0].mom = 0;
  const r = act(s, 0, [['pressure_burst'], ['jab', 'HEAD'], ['jab', 'HEAD']], { seed: 5 });
  const odds = ev(r.s, 'ODDS').map((e) => e.hit);
  const illegal = !M.legal(s0, 0, 'pressure_burst');
  return { ok: odds[0] === Math.min(90, base + 14) && odds[1] === base && r.s.f[0].mom === 0 && illegal, msg: 'base ' + base + ' then ' + odds.join(',') };
});
T('H9', 'Hip Escape Reaction FULL: an advance does not happen; a submission loses 1 progress', () => {
  const pass = seeds(200, (sd) => act(at(WR, BJ, G('OPEN_GUARD', 0)), 0, [['guard_pass']], { react: 'hip_escape_reaction', seed: sd }).s).filter((x) => ev(x, 'CONTEST').some((e) => e.res === 'FULL'));
  const s = at(BJ, BJ, G('MOUNT', 0)); s.sub = { att: 0, progress: 2, type: 'ARM' };
  const sub = seeds(300, (sd) => act(s, 0, [['armbar']], { react: 'hip_escape_reaction', seed: sd }).s).filter((x) => ev(x, 'CONTEST').some((e) => e.res === 'FULL'));
  return { ok: pass.length > 0 && pass.every((x) => x.ground.pos === 'OPEN_GUARD') && sub.length > 0 && sub.every((x) => x.sub && x.sub.progress === 1), msg: pass.length + ' / ' + sub.length + ' FULL' };
});
T('H10', 'Pivot Out (the cage escape) is the pressured fighter\'s only, never the presser\'s', () => {
  const s = at(BX, KB); s.cage = { on: 1, n: 2 };
  return !M.legal(s, 0, 'pivot_out') && M.legal(s, 1, 'pivot_out') && !M.legal(at(BX, KB), 1, 'pivot_out');
});
T('H11', 'the cage is live: a landed Teep adds pressure, a blocked one does not; at 3 no retreat; Pivot Out clears', () => {
  const s = at(KB, BX, { range: 'MID' });
  const up = M.step(s, 0, 'teep', 'BODY', 'success');
  const blocked = seeds(200, (sd) => act(s, 0, [['teep', 'BODY']], { react: 'basic_cover', seed: sd }).s).filter((x) => ev(x, 'CONTEST').some((e) => e.res !== 'FAIL'));
  const p3 = at(KB, BX, { range: 'CLOSE' }); p3.cage = { on: 1, n: 3 };
  const cleared = M.step(p3, 1, 'pivot_out', null, 'success');
  return { ok: up.cage.on === 1 && up.cage.n === 1 && blocked.length > 0 && blocked.every((x) => x.cage.n === 0) && !M.legal(p3, 1, 'step_back') && M.legal(p3, 1, 'pivot_out') && cleared.cage.n === 0, msg: blocked.length + ' blocked teeps' };
});
T('H12', 'LIMPING is real: at half leg health retreats cost +1 stamina and evasions -1; low kicks cause it', () => {
  const s = at(KB, BX, { range: 'MID' }); const t = s.f[1]; const c0 = staCost(s, 1, M.C.reset_distance), e0 = reactionScore(s, 1, M.C.slip, M.C.jab, 'HEAD');
  t.legs = 9; const r = act(s, 0, [['low_kick', 'LEGS']], { seed: 3 });
  const limp = ev(r.s, 'LIMPING').length === 1 || r.s.f[1].legs > 8;
  t.legs = 8;
  return { ok: staCost(s, 1, M.C.reset_distance) === c0 + 1 && reactionScore(s, 1, M.C.slip, M.C.jab, 'HEAD') === e0 - 1 && limp, msg: 'legs after kick ' + r.s.f[1].legs };
});
T('H13', 'body kicks have answers: Body Shell, Step-Out, Basic Cover; no universal gap anywhere', () =>
  ['body_shell', 'step_out', 'basic_cover'].every((r) => M.C[r].reaction.answers.BODY_KICK != null) && gateCoverage(M).pass);
T('H14', 'blocks are contested: High Guard v a Cross gives FULL, PARTIAL and FAIL; FAIL never below 10', () => {
  const res = new Set(seeds(300, (sd) => ev(act(at(BX, WR), 0, [['cross', 'HEAD']], { react: 'high_guard', seed: sd }).s, 'CONTEST')[0].res));
  const floor = [-9, -3, 0, 2, 4, 9].every((m) => contestOdds(m).fail >= 10 && contestOdds(m).full >= 10);
  return { ok: res.size === 3 && floor, msg: [...res].join(',') };
});
T('H15', 'feint: a reaction to it is spent (card to discard, token gone, no stamina) and the feinter gains 1 momentum; unanswered it gives +1 to the next strike this activation only', () => {
  const s = at(BX, KB); const sta = s.f[1].sta;
  const r = act(s, 0, [['shoulder_feint'], ['jab', 'HEAD']], { react: 'slip', at: 0, seed: 1 });
  const ok1 = r.s.f[0].mom === 1 && r.s.f[1].token === 0 && r.s.f[1].sta === sta && r.s.f[1].discard.some((i) => r.s.inst[i] === 'slip');
  const base = oddsFor(at(BX, KB), 0, M.C.jab, 'HEAD').hit;
  const u = act(at(BX, KB), 0, [['shoulder_feint'], ['jab', 'HEAD']], { seed: 1 });
  return { ok: ok1 && ev(u.s, 'ODDS')[0].hit === base + 7, msg: 'odds ' + ev(u.s, 'ODDS')[0].hit + ' v ' + base };
});
T('H16', 'Underhook PARTIAL v a clinch entry lowers its chance by 12', () => {
  const s = at(WR, BX, { range: 'CLOSE' }), base = oddsFor(s, 0, M.C.clinch_entry).chance;
  const part = seeds(300, (sd) => act(s, 0, [['clinch_entry']], { react: 'underhook_frame', seed: sd }).s).find((x) => ev(x, 'CONTEST')[0].res === 'PARTIAL');
  return { ok: !!part && ev(part, 'ODDS')[0].chance === base - 12, msg: part ? ev(part, 'ODDS')[0].chance + ' v ' + base : 'no partial' };
});
T('H17', 'a submission threat clears on a position change and a stand-up; single leg legal in the clinch, double leg not; Sprawl partial = -12 and +1 fatigue', () => {
  const s = at(WR, BJ, G('CLOSED_GUARD', 0)); s.sub = { att: 1, progress: 2, type: 'ARM' };
  const moved = M.step(s, 0, 'guard_pass', null, 'success'), up = M.step(s, 1, 'technical_standup_basic', null, 'success');
  const cl = at(WR, BX, { clinch: true, range: 'CLOSE' });
  const sp = seeds(300, (sd) => act(at(WR, BX, { range: 'MID' }), 0, [['single_leg']], { react: 'sprawl', seed: sd }).s).find((x) => ev(x, 'CONTEST')[0].res === 'PARTIAL');
  const base = oddsFor(at(WR, BX, { range: 'MID' }), 0, M.C.single_leg).chance;
  return { ok: moved.sub == null && up.sub == null && M.legal(cl, 0, 'single_leg') && !M.legal(cl, 0, 'double_leg') && !!sp && ev(sp, 'ODDS')[0].chance === base - 12 && sp.f[0].fat === 1, msg: sp ? 'partial ' + ev(sp, 'ODDS')[0].chance : 'no partial' };
});
T('H18', 'an unreacted action is rolled: a Jab misses and a Single Leg fails sometimes', () => {
  const j = seeds(100, (sd) => act(at(BX, WR), 0, [['jab', 'HEAD']], { seed: sd }).s), t = seeds(100, (sd) => act(at(WR, BX, { range: 'MID' }), 0, [['single_leg']], { seed: sd }).s);
  return j.some((x) => ev(x, 'MISS').length) && j.some((x) => !ev(x, 'MISS').length) && t.some((x) => ev(x, 'FAILED').length) && t.some((x) => !ev(x, 'FAILED').length);
});

// ---------------- v1.2 rules (patch 1-9) ----------------
T('P1', 'basic actions are never in a deck and never leave the fighter; once each per activation', () => {
  const decks = Object.values(M.content.decks).flat();
  const s = at(BX, KB, { range: 'CLOSE' });
  const twice = M.T.checkPlan(s, 0, [{ iid: M.hold(s, 0, 'step_back') }, { iid: M.hold(s, 0, 'step_back') }]);
  const { st } = runMatch(M.content, BX, WR, makeGreedy(), makeGreedy(), 99, { noLog: true });
  const kept = st.f.every((f) => f.basics.every((i) => !f.hand.includes(i) && !f.discard.includes(i) && !f.draw.includes(i)));
  return { ok: !decks.some((id) => M.C[id].basic) && twice === 'card twice' && kept, msg: String(twice) };
});
T('P2', 'forced idle happens only at 0 stamina (200 GREEDY bouts, every pairing)', () => {
  let forced = 0, bad = 0;
  const F = [BX, KB, WR, BJ];
  for (let i = 0; i < 200; i++) {
    const { st } = runMatch(M.content, F[i % 4], F[(i >> 2) % 4], makeGreedy(), makeGreedy(), 500 + i);
    let sta = {};
    for (const e of st.log) { if (e.t === 'START') sta[e.p] = e.sta; if (e.t === 'AVAIL' && e.cls === 'forced_idle') { forced++; if (sta[e.p] > 0) bad++; } }
  }
  return { ok: bad === 0, msg: forced + ' forced idle activations, ' + bad + ' with stamina left' };
});
T('P3', 'referee stand-up clears submission progress and gives the bottom man 1 momentum (patch 8)', () => {
  const s = at(WR, BJ, G('CLOSED_GUARD', 0)); s.sub = { att: 1, progress: 2, type: 'NECK' }; s.log = [];
  const pass = { commit: () => [], read: () => null, react: () => null };
  for (let i = 0; i < 3 && s.ground; i++) { s.active = i % 2; M.T.playActivation(s, [pass, pass]); }
  return !s.ground && s.sub == null && s.f[1].mom === 1 && s.range === 'CLOSE';
});
T('P4', 'stall rule: a 0-damage ground strike and a repeated edge are not meaningful; the gate passes', () => {
  const s = at(WR, BJ, G('HALF_GUARD', 0));
  const blocked = seeds(200, (sd) => act(s, 0, [['ground_strike_basic', 'HEAD']], { react: 'basic_cover', seed: sd }).s).filter((x) => ev(x, 'DMG').some((e) => e.d === 0));
  return { ok: blocked.length > 0 && blocked.every((x) => !x.f[0].meaningful) && gateStall(M).pass, msg: blocked.length + ' zero-damage strikes' };
});
T('P5', 'Chain Drive: +2 control on the next takedown, then gone', () => {
  const s = at(WR, BX, { range: 'MID' }); s.f[0].mom = 1;
  const base = ctrlAtt(s, 0, M.C.double_leg);
  const r = act(s, 0, [['chain_drive'], ['double_leg']], { seed: 9 });
  const ch = ev(r.s, 'ODDS')[0].chance, plain = oddsFor(s, 0, M.C.double_leg).chance;
  return { ok: ch === Math.min(90, plain + 12) && !r.s.f[0].arm.chain && r.s.f[0].momSpent === 1, msg: ch + ' v ' + plain + ' (att ' + base + ')' };
});
T('P6', 'content contract: a card missing a patch-2 field or naming a generic GROUND position is rejected', () => {
  const c = { ...M.C.armbar }; delete c.control_side;
  return checkCard(c).some((e) => e.includes('missing control_side')) && checkCard({ ...M.C.armbar, source_positions: ['GROUND'] }).some((e) => e.includes('unknown position'));
});
T('P7', 'replay: the same seed twice and the recorded commands give identical logs', () => {
  const a = runMatch(M.content, KB, BJ, makeLookahead(3), makeGreedy(), 77, { record: true });
  const b = runMatch(M.content, KB, BJ, makeLookahead(3), makeGreedy(), 77);
  const c = runMatch(M.content, KB, BJ, null, null, 77, { replay: a.cmds });
  const j = (x) => JSON.stringify(x.st.log);
  return j(a) === j(b) && j(a) === j(c);
});
T('P8', 'the fairness gate catches a peeking bot (mutant: commit depends on the opponent\'s hidden hand)', () => {
  const peek = { ...M, policies: () => ({ PEEK: () => { const g = makeGreedy(); return { commit: (st, pi) => (st.f[1 - pi].hand.some((i) => st.inst[i] === 'sprawl') ? [] : g.commit(st, pi)), read: () => null, react: () => null }; } }) };
  return !gateFairness(peek).pass && gateFairness(M).pass;
});
T('P9', 'the validator reads worse: v11 and v10 fail most gates; v12 passes the soft-lock gate', () => {
  const v11 = makeModel('v11'), v10 = makeModelV10();
  return !gateSoftLock(v11).pass && !gateSoftLock(v10).pass && gateSoftLock(M).pass && !gateCoverage(v11).pass;
});
T('P10', 'reactions cost 0 stamina (the one authoritative value)', () => {
  const r = act(at(BX, KB), 0, [['cross', 'HEAD']], { react: 'high_guard', seed: 4 });
  return Object.values(M.C).filter((c) => c.kind === 'REACTION').every((c) => c.cost_stamina === 0) && r.s.f[1].sta === at(BX, KB).f[1].sta;
});
T('P11', 'knockdown: the standing man may Follow Down; the downed man\'s stand-up is contested and lands at CLOSE', () => {
  const s = at(WR, BX, { kd: { down: 1, by: 0 } });
  const ups = seeds(100, (sd) => act(s, 1, [['technical_standup_basic']], { seed: sd }).s);
  const okUp = ups.filter((x) => !x.kd);
  return { ok: M.legal(s, 0, 'follow_down_basic') && M.step(s, 0, 'follow_down_basic', null, 'success').ground.pos === 'OPEN_GUARD' && okUp.length > 0 && okUp.length < 100 && okUp.every((x) => x.range === 'CLOSE'), msg: okUp.length + '/100 up' };
});
T('P12', 'a 0-AP card takes a slot on the strip (its own NO_ATTACK tell); AP stays capped at 3', () => {
  const s = at(BX, KB, { range: 'MID' }); s.f[0].mom = 1;
  const err = M.T.commitPlan(s, 0, holdAll(s, 0, [['pressure_burst'], ['jab', 'HEAD'], ['body_jab', 'BODY'], ['close_distance']]));
  const starts = s.plan ? s.plan.cards.map((c) => c.start).join(',') : '';
  const s2 = at(BX, KB, { range: 'MID' }); s2.f[0].mom = 1;
  const err2 = M.T.checkPlan(s2, 0, holdAll(s2, 0, [['pressure_burst'], ['jab', 'HEAD'], ['body_jab', 'BODY'], ['jab', 'HEAD'], ['cross', 'HEAD']]));
  return { ok: err == null && starts === '0,1,2,3' && s.plan.cards[0].tell === 'NO_ATTACK' && err2 === 'AP cap', msg: err + ' / ' + starts + ' / ' + err2 };
});
T('P13', 'the BJJ route: Pull Guard -> CLOSED_GUARD_BOTTOM; Scissor Sweep -> MOUNT_TOP; Take the Back -> BACK_CONTROL_TOP; RNC there only', () => {
  const a = M.step(at(BJ, WR, { range: 'CLOSE' }), 0, 'pull_guard', null, 'success');
  const b = M.step(a, 0, 'scissor_sweep', null, 'success');
  const c = M.step(b, 0, 'take_the_back', null, 'success');
  return M.pos(a, 0) === 'CLOSED_GUARD_BOTTOM' && M.pos(b, 0) === 'MOUNT_TOP' && M.pos(c, 0) === 'BACK_CONTROL_TOP' && M.legal(c, 0, 'rear_naked_choke') && !M.legal(b, 0, 'rear_naked_choke');
});
T('P14', 'a wrong-family reaction FAILS (Sprawl v a Jab), it never silently blocks', () => {
  const r = seeds(30, (sd) => act(at(BX, KB), 0, [['jab', 'HEAD']], { react: 'sprawl', seed: sd }).s);
  return r.every((x) => ev(x, 'CONTEST')[0].res === 'FAIL' && ev(x, 'CONTEST')[0].fit === false);
});
T('P15', 'arm stakesSpecOnly: a Read + a fitting specialist card is a sure block that hits back 2; a Read + Basic Cover is an ordinary contest', () => {
  const N = makeModel('v12', { narrow: true, readStakes: 2, stakesSpecOnly: true });
  const run = (rx, sd) => { const s = N.newState(BX, WR); for (const f of s.f) f.mom = 0; s.log = []; s.rng = sd; s.active = 0; s.f[1].token = 1; s.f[1].reads = 1;
    if (!N.C[rx].basic) N.hold(s, 1, rx);
    const iid = N.hold(s, 0, 'jab'); N.T.commitPlan(s, 0, [{ iid, zone: 'HEAD' }]);
    const ctl = [{ read: () => null, react: () => null }, { read: () => 0, react: (x, d, k, opts) => opts.find((i) => x.inst[i] === rx) ?? null }];
    N.R.resolveSlot(s, ctl, 0); return s; };
  const spec = seeds(40, (sd) => run('high_guard', sd)), cov = seeds(80, (sd) => run('basic_cover', sd));
  return { ok: spec.every((x) => ev(x, 'CONTEST')[0].res === 'FULL' && ev(x, 'DMG').some((e) => e.p === 1 && e.d === 2)) && new Set(cov.map((x) => ev(x, 'CONTEST')[0].res)).size > 1, msg: 'cover results ' + [...new Set(cov.map((x) => ev(x, 'CONTEST')[0].res))].join(',') };
});

let pass = 0;
for (const [id, name, ok, msg] of results) { if (ok) pass++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? '  [' + msg + ']' : '')); }
console.log('MMACORE3 CHECK: ' + pass + '/' + results.length);
process.exitCode = pass === results.length ? 0 : 1;
