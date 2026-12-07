// GUARDPOOL1 checks: each variant's rule on hand-built states (a 4-pool soaks 2+2 then lets 3 through; a zone pool only its zone;
// B soaks only unanswered hits; C charges breath and hides an answer he cannot pay; D turns Basic Cover into a pool with no contest),
// the pool is lost at turn end, the log carries GUARD_SET / GUARD_SOAK, every v15g key is off in v12 / v13 / v14, v14 is unchanged
// (the trial log line for line, bouts identical to READCARD1's rows), rules_v15g.json loads.
// node proto/mmaduel/engine/check_guard.mjs  ->  GUARDPOOL1 CHECK: x/y
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { makeModel } from './v12/vmodel.mjs';
import { RULES_V12 } from './v12/content.mjs';
import { runMatch } from './v12/turn.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { loadRulesV13, ENGINE } from './v13/content13.mjs';
import { loadRulesV14, loadV14 } from './v14/content14.mjs';
import { KEYS15, on, soak, turnStart, ctrlSoak } from './v15g/guard.mjs';
import { content15, build15, loadRulesV15g, loadV15g, hasFinal15, rulesV14 } from './v15g/content15.mjs';
import { readJson } from './v14/content14.mjs';
import { FIGHTERS } from './v11/report.mjs';
import { hashSeed } from './rng.mjs';

const BX = 'fighter_pressure_boxer', KB = 'fighter_kickboxer', WR = 'fighter_chain_wrestler';
const results = [];
const T = (id, name, fn) => { let ok, msg = ''; try { const r = fn(); ok = r === true || (r && r.ok); msg = r && r.msg ? r.msg : ''; } catch (e) { ok = false; msg = 'threw ' + e.message; } results.push([id, name, ok, msg]); };
const ev = (s, t) => s.log.filter((e) => e.t === t);
const seeds = (n, fn) => { const out = []; for (let i = 1; i <= n; i++) out.push(fn(i * 7919)); return out; };
const MOD = {};
const M = (keys = {}) => { const k = JSON.stringify(keys); if (!MOD[k]) { const C = content15(keys); MOD[k] = makeModel('v12', C.rules, C); } return MOD[k]; };
// fighter 0 plays [[id, zone]...] in one activation; fighter 1 answers the first attack with rx (a card id) or not at all
function act(N, fa, fb, cards, rx, sd, setup) {
  const s = N.newState(fa, fb); for (const f of s.f) f.mom = 0; s.log = []; s.rng = sd >>> 0; s.active = 0; s.actNo = 1; s.f[1].token = 1;
  s.f[0].reads = 0; s.f[1].reads = 0;
  if (on(s)) turnStart(s);
  if (setup) setup(s);
  if (rx && !N.C[rx].basic) N.hold(s, 1, rx);
  const plan = cards.map(([id, zone]) => ({ iid: N.hold(s, 0, id), zone: zone ?? null }));
  const err = N.T.commitPlan(s, 0, plan); if (err) throw new Error(err);
  let seen = null;
  const ctl = [{ read: () => null, react: () => null }, { read: () => null, react: (x, d, k, opts) => { seen = opts.map((i) => x.inst[i]); return rx && k === 0 ? opts.find((i) => x.inst[i] === rx) ?? null : null; } }];
  for (let k = 0; k < s.plan.cards.length && !s.over; k++) N.R.resolveSlot(s, ctl, k);
  s.seen = seen;
  return s;
}
const dmgTo = (s, p) => ev(s, 'DMG').filter((e) => e.p !== p).reduce((a, e) => a + e.d, 0);
const allHit = (s, n) => ev(s, 'DMG').filter((e) => e.p === 0).length === n && !ev(s, 'CRIT').length && !ev(s, 'MISS').length;

T('G0', 'every v15g key is off in RULES_V12, rules_v13.json and rules_v14.json; on() is false there (their logs do not move)', () => {
  const sets = [RULES_V12, loadRulesV13().rules, loadRulesV14().rules];
  const lit = sets.flatMap((R) => KEYS15.filter((k) => R[k]));
  return { ok: !lit.length && sets.every((R) => !on({ rules: R })), msg: KEYS15.length + ' keys' + (lit.length ? ', on: ' + lit.join(',') : '') };
});
T('G1', 'A pure: a 4-pool soaks 2 then 2, then lets a 3 through whole; GUARD_SOAK logs what is left (2, 0)', () => {
  const st = { rules: { guardPool: 4 }, f: [{ gN: 4, gZ: 'ALL', pN: 0 }, {}], log: [], round: 1, actNo: 1, g15ans: true };
  const a = soak(st, 0, 'HEAD', 2), b = soak(st, 0, 'BODY', 2), c = soak(st, 0, 'HEAD', 3);
  const L = st.log.filter((e) => e.t === 'GUARD_SOAK').map((e) => e.d + '/' + e.left).join(' ');
  return { ok: a === 0 && b === 0 && c === 3 && L === '2/2 2/0', msg: 'through ' + [a, b, c].join(',') + '; log ' + L };
});
T('G1b', 'the per-hit cap (guardPerHit 1): a 3-pool takes 1 off each of three hits (2, 2, 5 -> 1, 1, 4) and nothing off a fourth', () => {
  const st = { rules: { guardPool: 3, guardPerHit: 1 }, f: [{ gN: 3, gZ: 'ALL', pN: 0 }, {}], log: [], round: 1, actNo: 1, g15ans: true };
  const out = [2, 2, 5, 2].map((d) => soak(st, 0, 'HEAD', d));
  return { ok: out.join(',') === '1,1,4,2' && st.f[0].gN === 0, msg: 'through ' + out.join(',') };
});
T('G1c', 'guardCtrl 1: a takedown into a whole-body Guard with points left loses 1 control and uses one point; a zone Guard, an empty Guard or a non-attack never does', () => {
  const st = (gN, gZ) => ({ rules: { guardPool: 3, guardCtrl: 1 }, f: [{ gN, gZ, pN: 0 }, {}], log: [], round: 1, actNo: 1 });
  const td = { tell: 'ATTACK', kind: 'TAKEDOWN' }, esc = { tell: 'NO_ATTACK', kind: 'ESCAPE' };
  const a = st(3, 'ALL'), r1 = ctrlSoak(a, 0, td, 7), b = st(3, 'HEAD'), r2 = ctrlSoak(b, 0, td, 7), c = st(0, 'ALL'), r3 = ctrlSoak(c, 0, td, 7), e = st(3, 'ALL'), r4 = ctrlSoak(e, 0, esc, 7);
  return { ok: r1 === 6 && a.f[0].gN === 2 && a.log[0].zone === 'CONTROL' && r2 === 7 && r3 === 7 && r4 === 7 && e.f[0].gN === 3, msg: [r1, r2, r3, r4].join(',') };
});
T('G2', 'A in play: the Guard answer (guardPool 4) sets a pool of 4 with no contest; jab + body jab + cross, all landed: the first two are soaked whole, the cross only by what is left; lost at the next turn start', () => {
  const N = M({ guardPool: 4 }), N0 = M({});
  const plan = [['jab', 'HEAD'], ['body_jab', 'BODY'], ['cross', 'HEAD']];
  const ok = [], bad = [];
  for (const sd of [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]) {
    const s = act(N, BX, KB, plan, 'guard', sd * 7919), s0 = act(N0, BX, KB, plan, null, sd * 7919);
    if (!allHit(s, 3) || !allHit(s0, 3)) continue;
    const raw = ev(s0, 'DMG').filter((e) => e.p === 0).map((e) => e.d), got = ev(s, 'DMG').filter((e) => e.p === 0).map((e) => e.d);
    const exp = []; let pool = 4; for (const d of raw) { const k = Math.min(pool, d); pool -= k; exp.push(d - k); }
    (JSON.stringify(got) === JSON.stringify(exp) && ev(s, 'GUARD_SET').length === 1 && ev(s, 'GUARD_SET')[0].n === 4 && !ev(s, 'CONTEST').length ? ok : bad).push(raw.join('+') + '->' + got.join('+'));
  }
  const s = act(N, BX, KB, plan, 'guard', 7919); s.active = 1; turnStart(s);
  return { ok: ok.length > 0 && !bad.length && s.f[1].gN === 0, msg: ok.length + ' all-landed seeds ok (e.g. ' + ok[0] + ')' + (bad.length ? ', bad ' + bad.join(' ') : '') };
});
T('G3', 'A zone: a head Guard (guardZonePool 5) soaks the jab to the head, never the body jab', () => {
  const N = M({ guardZonePool: 5 });
  const L = seeds(40, (sd) => act(N, BX, KB, [['jab', 'HEAD'], ['body_jab', 'BODY']], 'guard_head', sd)).filter((s) => allHit(s, 2));
  return { ok: L.length > 0 && L.every((s) => ev(s, 'GUARD_SOAK').every((e) => e.zone === 'HEAD') && ev(s, 'GUARD_SOAK').length === 1 && ev(s, 'DMG').find((e) => e.z === 'BODY').d > 0), msg: L.length + ' seeds' };
});
T('G4', 'B: the passive Guard (guardPassive 2) soaks an unanswered hit, never an answered one', () => {
  const N = M({ guardPassive: 2 });
  const un = seeds(40, (sd) => act(N, BX, KB, [['cross', 'HEAD']], null, sd)).filter((s) => allHit(s, 1));
  const an = seeds(80, (sd) => act(N, BX, KB, [['cross', 'HEAD']], 'basic_cover', sd)).filter((s) => ev(s, 'DMG').some((e) => e.p === 0 && e.d > 0));
  const set = act(N, BX, KB, [['jab', 'HEAD']], null, 5);
  return { ok: un.length > 0 && un.every((s) => ev(s, 'GUARD_SOAK').length === 1 && ev(s, 'GUARD_SOAK')[0].pool === 'passive' && ev(s, 'GUARD_SOAK')[0].d === Math.min(2, ev(s, 'GUARD_SOAK')[0].d + ev(s, 'DMG')[0].d))
      && an.length > 0 && an.every((s) => !ev(s, 'GUARD_SOAK').length) && ev(set, 'GUARD_SET').some((e) => e.by === 'passive' && e.n === 2 && e.p === 1),
    msg: 'unanswered ' + un.length + ', answered ' + an.length };
});
T('G5', 'C: a specialist answer costs 1 breath, a Guard 1, Basic Cover 0 (RX_BREATH); an answer he cannot pay is not offered', () => {
  const N = M({ rxBreathSpec: 1, rxBreathGuard: 1, rxBreathCover: 0, guardPool: 4 });
  const sp = act(N, BX, KB, [['jab', 'HEAD']], 'high_guard', 5), co = act(N, BX, KB, [['jab', 'HEAD']], 'basic_cover', 5), gu = act(N, BX, KB, [['jab', 'HEAD']], 'guard', 5);
  const s0 = N.newState(BX, KB); const st0 = s0.f[1].sta;
  const broke = act(N, BX, KB, [['jab', 'HEAD']], 'high_guard', 5, (s) => { s.f[1].sta = 0; });
  const b = (s) => ev(s, 'RX_BREATH').reduce((a, e) => a + e.sta, 0);
  return { ok: b(sp) === 1 && sp.f[1].sta === st0 - 1 && b(co) === 0 && co.f[1].sta === st0 && b(gu) === 1 && broke.seen && !broke.seen.includes('high_guard') && !broke.seen.includes('guard') && broke.seen.includes('basic_cover'),
    msg: 'breath spec ' + b(sp) + ' cover ' + b(co) + ' guard ' + b(gu) + '; at 0 breath offered ' + (broke.seen || []).join(',') };
});
T('G6', 'D: under coverGuard 2 Basic Cover sets a pool of 2 (GUARD_SET by basic_cover), no contest is rolled', () => {
  const N = M({ coverGuard: 2 });
  const L = seeds(30, (sd) => act(N, BX, KB, [['jab', 'HEAD'], ['cross', 'HEAD']], 'basic_cover', sd));
  return { ok: L.every((s) => !ev(s, 'CONTEST').length && ev(s, 'GUARD_SET').length === 1 && ev(s, 'GUARD_SET')[0].by === 'basic_cover' && ev(s, 'GUARD_SET')[0].n === 2) && L.some((s) => ev(s, 'GUARD_SOAK').length), msg: L.filter((s) => ev(s, 'GUARD_SOAK').length).length + ' of 30 soaked' };
});
T('G7', 'no Guard card is offered when its key is off; the v14 content with no v15g key has no Guard card and the same basics', () => {
  const N = M({ guardZonePool: 5 }), s = act(N, BX, KB, [['jab', 'HEAD']], null, 5), C0 = content15({});
  return { ok: !s.seen.includes('guard') && s.seen.includes('guard_head') && !C0.cards.guard && JSON.stringify(C0.basics) === JSON.stringify(loadV14().basics), msg: 'offered ' + s.seen.join(',') };
});
T('G8', 'a real bout logs the pool for the page: GUARD_SET {p, n, zone, by} and GUARD_SOAK {p, d, left, zone, pool}', () => {
  const C = content15({ guardPool: 4 });
  let set = 0, sk = 0, okF = true;
  for (let i = 0; i < 4; i++) {
    const { st } = runMatch(C, FIGHTERS[i], FIGHTERS[(i + 1) % 4], makeLookahead(hashSeed('g8a', i), { k1: 1, k2: 2, top: 3 }), makeLookahead(hashSeed('g8b', i), { k1: 1, k2: 2, top: 3 }), hashSeed('g8', i));
    for (const e of st.log) {
      if (e.t === 'GUARD_SET') { set++; okF = okF && [e.p, e.n, e.zone, e.by].every((x) => x != null); }
      if (e.t === 'GUARD_SOAK') { sk++; okF = okF && [e.p, e.d, e.left, e.zone, e.pool].every((x) => x != null) && e.left >= 0; }
    }
  }
  return { ok: set > 0 && sk > 0 && okF, msg: set + ' sets, ' + sk + ' soaks in 4 bouts' };
});
T('G9', 'v14 unchanged: run14 trial --final (three pairs) matches docs/readcard1/trial_FINAL14.txt line for line', () => {
  const ref = join(ENGINE, '..', '..', '..', 'docs', 'readcard1', 'trial_FINAL14.txt');
  const now = execFileSync(process.execPath, ['v14/run14.mjs', 'trial', '--final', '--kinds', 'LOOKAHEAD:LOOKAHEAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,FARM/FIRST/READ:LOOKAHEAD'], { cwd: ENGINE, env: { ...process.env, MMA_ROWS: join(process.env.TEMP || '.', 'gp1chk') }, maxBuffer: 1 << 26 }).toString();
  const clean = (s) => s.replace(/\r/g, '').split('\n').filter((l) => l && !l.startsWith('DONE'));
  const a = clean(now), b = clean(readFileSync(ref, 'utf8'));
  const k = a.findIndex((l, i) => l !== b[i]);
  return { ok: a.length === b.length && k < 0, msg: a.length + ' lines' + (k >= 0 ? ', first diff at ' + (k + 1) : '') };
});
T('G10', 'v14 through the v15g loader with no key = v14: 16 bouts (one per pairing) identical to the same seeds on loadV14()', () => {
  const A = content15({}), B = loadV14();
  let same = 0;
  for (const fa of FIGHTERS) for (const fb of FIGHTERS) {
    const sd = hashSeed('g10', fa, fb), r = (C) => runMatch(C, fa, fb, makeLookahead(hashSeed(sd, 'a'), { k1: 1, k2: 2, top: 3 }), makeLookahead(hashSeed(sd, 'b'), { k1: 1, k2: 2, top: 3 }), sd).st.log;
    if (JSON.stringify(r(A)) === JSON.stringify(r(B))) same++;
  }
  return { ok: same === 16, msg: same + '/16 logs identical' };
});
T('G11', 'rules_v15g.json loads (every key described once, v14 keys all there), its content file = build15(its rules), loadV15g works', () => {
  if (!hasFinal15()) return { ok: false, msg: 'rules_v15g.json not written yet (node v15g/write_rules15.mjs ARM)' };
  const j = loadRulesV15g(), C = loadV15g();
  const v14k = Object.keys(rulesV14()).filter((k) => !(k in j.rules));
  const regen = JSON.stringify(build15(j.rules, j.content.patches || [])) === JSON.stringify(readJson(j.content.file));
  return { ok: !v14k.length && regen && Object.keys(C.decks).length === 4 && KEYS15.every((k) => k in j.rules), msg: Object.keys(j.rules).length + ' keys, arm ' + j.arm + (regen ? '' : ', content differs') };
});

let pass = 0;
for (const [id, name, ok, msg] of results) { if (ok) pass++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? '  [' + msg + ']' : '')); }
console.log('GUARDPOOL1 CHECK: ' + pass + '/' + results.length);
process.exitCode = pass === results.length ? 0 : 1;
