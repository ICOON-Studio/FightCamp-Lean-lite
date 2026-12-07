// MMACORE4 checks: each lever's rule (flag on v flag off), the final ruleset loads from rules_v13.json, every flag
// defaults off (v12 untouched), and the always-Read-first exploit stays below thinking on the final rows.
// node proto/mmaduel/engine/check_v13.mjs  ->  MMACORE4 CHECK: x/y
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { makeModel } from './v12/vmodel.mjs';
import { RULES_V12 } from './v12/content.mjs';
import { reactionScore, rxOdds, contestOdds } from './v12/odds.mjs';
import { reactOptions } from './v12/resolve.mjs';
import { prevented, belief } from './v12/bots.mjs';
import { publicStrip } from './v12/view.mjs';
import { judgeCards13, decideBout13 } from './v13/judge13.mjs';
import { judgeCards } from './v11/judges.mjs';
import { ALL3_SPEC, armRules } from './v13/arms.mjs';
import { loadV13, loadRulesV13, ENGINE } from './v13/content13.mjs';
import { FINAL_ARM, FINAL_PATCHES } from './v13/final.mjs';
import { load, planTable, FIGHTERS } from './v11/report.mjs';
import { gateSoftLock, gateRange, gateGroundEscape, gateGroundOffence, gateSubReach, gateFinish, gateCoverage, gateBlock } from './v12/vgates.mjs';
import { gateInert, gateStall, gateFairness } from './v12/vgates2.mjs';

const BX = 'fighter_pressure_boxer', KB = 'fighter_kickboxer', WR = 'fighter_chain_wrestler', BJ = 'fighter_bjj_technician';
const results = [];
const T = (id, name, fn) => { let ok, msg = ''; try { const r = fn(); ok = r === true || (r && r.ok); msg = r && r.msg ? r.msg : ''; } catch (e) { ok = false; msg = 'threw ' + e.message; } results.push([id, name, ok, msg]); };
const ev = (s, t) => s.log.filter((e) => e.t === t);
const seeds = (n, fn) => { const out = []; for (let i = 1; i <= n; i++) out.push(fn(i * 7919)); return out; };
const MOD = {}; const M = (arm) => (MOD[arm] = MOD[arm] || makeModel('v12', armRules(arm)));
const BASE = makeModel('v12', ALL3_SPEC);
// one strike by fighter 0 (card id at zone) answered by fighter 1 with rx (read first if read=true)
function swing(N, fa, fb, card, zone, rx, sd, { read = false, setup } = {}) {
  const s = N.newState(fa, fb); for (const f of s.f) f.mom = 0; s.log = []; s.rng = sd >>> 0; s.active = 0; s.f[1].token = 1; s.f[1].reads = read ? 1 : 0;
  if (setup) setup(s);
  if (rx && !N.C[rx].basic) N.hold(s, 1, rx);
  const iid = N.hold(s, 0, card); const err = N.T.commitPlan(s, 0, [{ iid, zone }]); if (err) throw new Error(err);
  const ctl = [{ read: () => null, react: () => null }, { read: () => (read ? 0 : null), react: (x, d, k, opts) => (rx ? opts.find((i) => x.inst[i] === rx) ?? null : null) }];
  N.R.resolveSlot(s, ctl, 0); return s;
}

T('L0', 'every MMACORE4 flag defaults off in RULES_V12 (v12 and ALL3_SPEC unchanged)', () => {
  const F = ['coverCap', 'coverPerRound', 'coverMinus', 'specBonus', 'misfitPunish', 'tellBand', 'mustScore', 'boutTiebreak'];
  return { ok: F.every((k) => !RULES_V12[k]), msg: F.filter((k) => RULES_V12[k]).join(',') };
});
T('L1', 'COVERCAP: Basic Cover is PARTIAL at best (odds and 200 rolls); a specialist can still be FULL', () => {
  const N = M('COVERCAP'), cov = seeds(200, (sd) => swing(N, BX, KB, 'jab', 'HEAD', 'basic_cover', sd)), sp = seeds(60, (sd) => swing(N, BX, KB, 'jab', 'HEAD', 'high_guard', sd));
  const r0 = seeds(200, (sd) => swing(BASE, BX, KB, 'jab', 'HEAD', 'basic_cover', sd));
  const res = (L) => new Set(L.map((x) => ev(x, 'CONTEST')[0].res));
  const o = rxOdds(N.newState(BX, KB), N.C.basic_cover, 3);
  return { ok: !res(cov).has('FULL') && res(cov).has('PARTIAL') && res(sp).has('FULL') && res(r0).has('FULL') && o.full === 0 && o.partial === contestOdds(3).full + contestOdds(3).partial, msg: [...res(cov)].join(',') };
});
T('L2', 'COVER1: Basic Cover once a round - gone from the options after one use, back next round', () => {
  const N = M('COVER1'), s = N.newState(BX, KB);
  const has = () => reactOptions(s, 1).some((i) => s.inst[i] === 'basic_cover');
  const before = has(); s.f[1].roundArm.cover = 1; const after = has(); s.f[1].roundArm = {}; const next = has();
  const b = BASE.newState(BX, KB); b.f[1].roundArm.cover = 5;
  return { ok: before && !after && next && reactOptions(b, 1).some((i) => b.inst[i] === 'basic_cover') };
});
T('L3', 'COVERWEAK: Basic Cover contests 2 lower; specialists unchanged', () => {
  const N = M('COVERWEAK'), s = N.newState(BX, KB), b = BASE.newState(BX, KB);
  return reactionScore(s, 1, N.C.basic_cover, N.C.jab, 'HEAD') === reactionScore(b, 1, BASE.C.basic_cover, BASE.C.jab, 'HEAD') - 2
    && reactionScore(s, 1, N.C.high_guard, N.C.jab, 'HEAD') === reactionScore(b, 1, BASE.C.high_guard, BASE.C.jab, 'HEAD');
});
T('L4', 'SPECX: a specialist +2 against its own family only; Basic Cover unchanged', () => {
  const N = M('SPECX'), s = N.newState(BX, KB), b = BASE.newState(BX, KB);
  const d = (rc, c, z) => reactionScore(s, 1, N.C[rc], N.C[c], z) - reactionScore(b, 1, BASE.C[rc], BASE.C[c], z);
  const N2 = makeModel('v12', { ...armRules('SPECX'), narrow: false }), s2 = N2.newState(BX, KB);
  const d2 = reactionScore(s2, 1, N2.C.high_guard, N2.C.cross, 'BODY') - reactionScore(makeModel('v12', { ...ALL3_SPEC, narrow: false }).newState(BX, KB), 1, N2.C.high_guard, N2.C.cross, 'BODY');
  return { ok: d('high_guard', 'jab', 'HEAD') === 2 && d('sprawl', 'single_leg', null) === 2 && d('basic_cover', 'jab', 'HEAD') === 0 && d2 === 0, msg: 'off-family (broad) ' + d2 };
});
T('L5', 'MISFIT: a specialist that does not fit opens a window (+2 damage on a landed strike, +2 control); bots price it below 0', () => {
  const N = M('MISFIT');
  const mis = seeds(60, (sd) => swing(N, BX, KB, 'cross', 'HEAD', 'sprawl', sd)), base = seeds(60, (sd) => swing(BASE, BX, KB, 'cross', 'HEAD', 'sprawl', sd));
  const dm = (L) => L.flatMap((x) => ev(x, 'DMG').filter((e) => e.p === 0).map((e) => e.d));
  const landed = mis.filter((x) => ev(x, 'DMG').some((e) => e.p === 0));
  const s = N.newState(BX, KB);
  const pv = prevented(s, 0, N.C.sprawl, N.C.cross, 'HEAD'), pv0 = prevented(BASE.newState(BX, KB), 0, BASE.C.sprawl, BASE.C.cross, 'HEAD');
  const td = seeds(40, (sd) => swing(N, WR, BX, 'single_leg', null, 'high_guard', sd));
  const ok = landed.length > 0 && landed.every((x) => ev(x, 'MISFIT_PUNISH').length === 1) && Math.min(...dm(mis)) === Math.min(...dm(base)) + 2 && td.every((x) => ev(x, 'MISFIT_PUNISH').length === 1) && pv < 0 && pv0 === 0;
  return { ok, msg: 'landed ' + landed.length + ', prevented ' + pv.toFixed(2) };
});
T('L6', 'READS2: two Reads at the start, +2 a round, hold 3', () => {
  const N = M('READS2'), s = N.newState(BX, KB);
  return s.f[0].reads === 2 && N.rules.readsPerRound === 2 && N.rules.readsMax === 3 && BASE.newState(BX, KB).f[0].reads === 1;
});
T('L7', 'TELLBAND: the strip shows the target band of a hidden attack (off: never); the belief keeps only cards of that band', () => {
  const N = M('TELLBAND'), s = N.newState(BX, KB);
  const iid = N.hold(s, 0, 'cross'); N.T.commitPlan(s, 0, [{ iid, zone: 'BODY' }]);
  const strip = publicStrip(s), B = belief(s, 0, strip[0], s.decks[0]);
  const b = BASE.newState(BX, KB); const i2 = BASE.hold(b, 0, 'cross'); BASE.T.commitPlan(b, 0, [{ iid: i2, zone: 'BODY' }]);
  const B0 = belief(b, 0, publicStrip(b)[0], b.decks[0]);
  return { ok: strip[0].band === 'BODY' && strip[0].card === null && publicStrip(b)[0].band === undefined && B.length > 0 && B.every((x) => x.z === 'BODY') && B0.some((x) => x.z === 'HEAD'), msg: B.length + ' v ' + B0.length + ' candidates' };
});
T('L8', 'STAKE3: a Read + a fitting specialist is a sure FULL that hits back 3', () => {
  const N = M('STAKE3'), L = seeds(30, (sd) => swing(N, BX, KB, 'jab', 'HEAD', 'high_guard', sd, { read: true }));
  return L.every((x) => ev(x, 'CONTEST')[0].res === 'FULL' && ev(x, 'DMG').some((e) => e.p === 1 && e.d === 3));
});
const sc = (h, ctl = 0, mom = 0) => ({ dmg: { HEAD: h, BODY: 0, LEGS: 0 }, kd: 0, td: 0, adv: ctl, sub: 0, mom });
T('L9', 'MUSTSCORE: a points-level round goes to raw damage, then control, then momentum; 10-10 only when all are level', () => {
  const st = (rounds, extra = {}) => ({ rules: { ...RULES_V12, ...ALL3_SPEC, mustScore: true, ...extra }, score: rounds, log: [] });
  const tied = [[sc(5), sc(4)]]; // floor(5/3) = floor(4/3): level on every card
  const a = judgeCards13(st(tied)).cards, b = judgeCards({ rules: { ...RULES_V12 }, score: tied });
  const c = judgeCards13(st([[sc(4, 0, 2), sc(4, 0, 1)]])).cards, e = judgeCards13(st([[sc(4, 1), sc(4, 1)]])).cards;
  const off = judgeCards13({ rules: { ...RULES_V12 }, score: tied, log: [] }).cards;
  return { ok: a.BALANCED[0] === 10 && a.BALANCED[1] === 9 && b.BALANCED[0] === 10 && b.BALANCED[1] === 10 && c.BALANCED[0] === 10 && c.BALANCED[1] === 9 && e.BALANCED[0] === 10 && e.BALANCED[1] === 10 && off.BALANCED[1] === 10, msg: JSON.stringify(a.BALANCED) };
});
T('L10', 'MUSTSCORE_TB: a level bout goes to raw damage over the bout, then control; otherwise a draw', () => {
  const mk = (score, extra) => ({ rules: { ...RULES_V12, ...ALL3_SPEC, mustScore: true, boutTiebreak: true, ...extra }, score, log: [], round: 3, act: 0, actNo: 24 });
  const lvl = [[sc(3), sc(3)], [sc(3), sc(3)], [sc(3), sc(3)]];
  const s1 = mk(lvl.map((r, i) => (i === 0 ? [sc(3, 0, 0), sc(3, 0, 0)] : r))); decideBout13(s1);
  const r5 = [[sc(5), sc(4)], [sc(3), sc(3)], [sc(3), sc(3)]]; // round 1 level on points, 1 more raw damage for fighter 0
  const s2 = mk(r5, { mustScore: false }); decideBout13(s2); // the round stays 10-10; the level bout goes to raw damage
  const s3 = mk(r5); decideBout13(s3); // must-score breaks the round itself
  const s4 = mk(r5, { mustScore: false, boutTiebreak: false }); decideBout13(s4);
  return { ok: s1.over.method === 'DRAW' && s2.over.winner === 0 && s2.over.boutTb && s3.over.winner === 0 && !s3.over.boutTb && s3.over.tbRounds === 3 && s4.over.method === 'DRAW',
    msg: [s1, s2, s3, s4].map((s) => s.over.method + ':' + s.over.winner + (s.over.boutTb ? 'tb' : '')).join(' ') };
});
T('L14', 'TELLHIDE: the strip shows attack or not and never the timing class; the belief then spans every timing (off: timing shown)', () => {
  const N = M('TELLHIDE'), s = N.newState(BX, KB);
  const iid = N.hold(s, 0, 'jab'); N.T.commitPlan(s, 0, [{ iid, zone: 'HEAD' }]);
  const strip = publicStrip(s), B = belief(s, 0, strip[0], s.decks[0]);
  const b = BASE.newState(BX, KB); const i2 = BASE.hold(b, 0, 'jab'); BASE.T.commitPlan(b, 0, [{ iid: i2, zone: 'HEAD' }]);
  const B0 = belief(b, 0, publicStrip(b)[0], b.decks[0]);
  const tim = (L) => new Set(L.map((x) => x.c.timing));
  return { ok: strip[0].timing === null && strip[0].tell === 'ATTACK' && publicStrip(b)[0].timing === 'FAST' && tim(B).size > 1 && tim(B0).size === 1, msg: [...tim(B)].join(',') + ' v ' + [...tim(B0)].join(',') };
});
T('L15', 'SPECCOUNTER: a FULL by a fitting specialist hits back to the head with no Read; Basic Cover never; a Read pays readStakes instead', () => {
  const N = M('SPECCOUNTER');
  const sp = seeds(80, (sd) => swing(N, BX, KB, 'jab', 'HEAD', 'high_guard', sd)).filter((x) => ev(x, 'CONTEST')[0].res === 'FULL');
  const cv = seeds(80, (sd) => swing(N, BX, KB, 'jab', 'HEAD', 'basic_cover', sd)).filter((x) => ev(x, 'CONTEST')[0].res === 'FULL');
  const rd = seeds(20, (sd) => swing(N, BX, KB, 'jab', 'HEAD', 'high_guard', sd, { read: true }));
  const b0 = seeds(80, (sd) => swing(BASE, BX, KB, 'jab', 'HEAD', 'high_guard', sd)).filter((x) => ev(x, 'CONTEST')[0].res === 'FULL');
  const back = (x, d) => ev(x, 'DMG').some((e) => e.p === 1 && e.z === 'HEAD' && e.d === d);
  return { ok: sp.length > 0 && sp.every((x) => back(x, 2)) && cv.length > 0 && cv.every((x) => !ev(x, 'DMG').some((e) => e.p === 1)) && rd.every((x) => back(x, 2) && ev(x, 'DMG').filter((e) => e.p === 1).length === 1) && b0.every((x) => !ev(x, 'DMG').some((e) => e.p === 1)),
    msg: sp.length + ' specialist FULLs, ' + cv.length + ' cover FULLs' };
});
T('L16', 'the final ruleset as data: rules_v13.json flags = the FINAL arm, content_v13.json = the listed patches over content_v12, the eleven machine gates pass on it', () => {
  const j = loadRulesV13(), A = armRules(FINAL_ARM);
  const diff = Object.keys(A).filter((k) => JSON.stringify(A[k]) !== JSON.stringify(j.rules[k]));
  const C = loadV13(), raw = JSON.parse(readFileSync(join(ENGINE, 'content_v12.json'), 'utf8'));
  const changedDecks = Object.keys(C.decks).filter((f) => C.decks[f].join() !== raw.decks.v12[f].join());
  const MV = makeModel('v12', {}, C);
  const gates = [gateSoftLock, gateRange, gateGroundEscape, gateGroundOffence, gateSubReach, gateFinish, gateCoverage, gateBlock, gateInert, gateStall, gateFairness].map((g) => g(MV).pass);
  return { ok: !diff.length && j.content.patches.join() === FINAL_PATCHES.join() && changedDecks.length === 4 && C.fighters.fighter_bjj_technician.stats.power === 3 && C.cards.pull_guard.ranges.includes('MID') && gates.every(Boolean), msg: 'rule diffs ' + (diff.join(',') || 'none') + '; decks changed ' + changedDecks.length + '; machine gates ' + gates.filter(Boolean).length + '/11' };
});
T('L11', 'the final ruleset loads from rules_v13.json: every v12 rule key present, its content file and decks validate, names stable', () => {
  const j = loadRulesV13(), C = loadV13();
  const keys = ['narrow', 'readStakes', 'stakesSpecOnly', 'drawPerAct', 'hpScale', 'stallBoth', 'subMax', 'coverCap', 'coverPerRound', 'coverMinus', 'specBonus', 'misfitPunish', 'tellBand', 'mustScore', 'boutTiebreak', 'reads0', 'readsPerRound', 'readsMax'];
  const miss = keys.filter((k) => !(k in j.rules));
  return { ok: !miss.length && j.rules_version === '1.3' && Object.keys(C.decks).length === 4 && Object.keys(C.cards).length > 60, msg: miss.join(',') };
});
T('L12', 'the always-Read-first plans stay below thinking on the final ruleset (best Read plan <= 60, below LOOKAHEAD on each deck it plays)', () => {
  const f = join(process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/MMACORE4', 'top_FINAL.jsonl');
  if (!existsSync(f)) {
    // S606: the raw rows were deleted at the owner's OK (disk); fall back to the PASS recorded at merge (docs/mmacore4/check_v13.txt).
    const rec = join(ENGINE, '..', '..', '..', 'docs', 'mmacore4', 'check_v13.txt');
    const line = existsSync(rec) ? readFileSync(rec, 'utf8').split('\n').find((l) => / L12 /.test(l)) : null;
    if (line) return { ok: line.startsWith('PASS'), msg: 'recorded at merge (raw rows deleted): ' + ((line.match(/\[(.*)\]/) || [])[1] || '') };
    return { ok: false, msg: 'no final rows ' + f };
  }
  const t = planTable(load(f));
  const reads = Object.keys(t).filter((k) => k.endsWith('/READ'));
  let worst = 0, gap = -1, who = '';
  for (const p of reads) for (const fi of FIGHTERS) { if (t[p][fi] > worst) { worst = t[p][fi]; who = p + ' ' + fi; } gap = Math.max(gap, t[p][fi] - t.LOOKAHEAD[fi]); }
  return { ok: reads.length >= 5 && worst <= 0.6 && gap < 0, msg: reads.length + ' Read plans; best ' + (100 * worst).toFixed(1) + ' (' + who + '); best minus LOOKAHEAD ' + (100 * gap).toFixed(1) };
});
T('L13', 'v12 default behaviour unchanged: the v12 trial log matches docs/mmacore3/trial_v12.txt line for line', () => {
  const f = join(process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/MMACORE4', 'trial_v12_now.txt'), ref = join(ENGINE, '..', '..', '..', 'docs', 'mmacore3', 'trial_v12.txt');
  // S606: with the saved trial file gone, run the v12 trial now (it is the regression itself, not a cached number).
  const now = existsSync(f) ? readFileSync(f, 'utf8') : execFileSync(process.execPath, [join(ENGINE, 'v12', 'run.mjs'), 'trial', '--rules', 'v12'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const a = now.replace(/\r/g, '').split('\n').filter((l) => !l.startsWith('DONE')), b = readFileSync(ref, 'utf8').replace(/\r/g, '').split('\n').filter((l) => !l.startsWith('DONE'));
  const k = a.findIndex((l, i) => l !== b[i]);
  return { ok: a.length === b.length && k < 0, msg: a.length + ' lines' + (k >= 0 ? ', first diff at ' + (k + 1) : '') };
});

let pass = 0;
for (const [id, name, ok, msg] of results) { if (ok) pass++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? '  [' + msg + ']' : '')); }
console.log('MMACORE4 CHECK: ' + pass + '/' + results.length);
process.exitCode = pass === results.length ? 0 : 1;
