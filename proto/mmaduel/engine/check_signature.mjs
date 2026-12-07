// SIGNATURE1 checks: each meter's rule on hand-built states (build, payoff, break, caps), the Chop + LIMPING cap, the
// switches default off, v14 unchanged by one log line, the bouts identical with the meter code loaded but every switch off,
// rules_v15s.json / content_v15s.json load and describe every key, the caps hold over whole bouts.
// node proto/mmaduel/engine/check_signature.mjs  ->  SIGNATURE1 CHECK: x/y
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { makeModel } from './v12/vmodel.mjs';
import { RULES_V12 } from './v12/content.mjs';
import { runMatch } from './v12/turn.mjs';
import { staCost } from './v12/odds.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { ENGINE } from './v13/content13.mjs';
import { loadV14, loadRulesV14, readJson } from './v14/content14.mjs';
import { armContent, loadV15s, loadRulesV15s } from './v15s/content15.mjs';
import { SIG_DEFAULTS, arm15 } from './v15s/arms15.mjs';
import { build15 } from './v15s/make_content15.mjs';
import { kindOf, sigStart, sigEnd, sigBreak, sigOpts, sigRxCost, sigStrike, sigValue, KINDS } from './v15s/sig.mjs';
import { hashSeed } from './rng.mjs';

const BX = 'fighter_pressure_boxer', KB = 'fighter_kickboxer', WR = 'fighter_chain_wrestler', BJ = 'fighter_bjj_technician';
const FIGHTERS = [BX, KB, WR, BJ];
const results = [];
const T = (id, name, fn) => { let ok, msg = ''; try { const r = fn(); ok = r === true || (r && r.ok); msg = r && r.msg ? r.msg : ''; } catch (e) { ok = false; msg = 'threw ' + e.message; } results.push([id, name, ok, msg]); };
const ev = (s, t) => s.log.filter((e) => e.t === t);
const MOD = {};
const M = (arm, extra = {}) => { const k = arm + JSON.stringify(extra); if (!MOD[k]) { const C = armContent(arm, extra); MOD[k] = makeModel('v12', C.rules, C); } return MOD[k]; };
// a hand-built state: fighter "me" active, position set by setup, meters preset; force = 'success' (every roll lands, no crit) or 'fail'
function state(N, fa, fb, { setup, meters = [0, 0], force = 'success', me = 0 } = {}) {
  const s = N.newState(fa, fb); s.log = []; s.active = me; s.actNo = 1; s.force = force; s.f[1 - me].token = 0;
  s.f[0].sigV = meters[0]; s.f[1].sigV = meters[1];
  if (setup) setup(s);
  return s;
}
function play(N, s, pi, cards) {
  const plan = cards.map(([id, zone]) => ({ iid: N.hold(s, pi, id), zone: zone ?? null }));
  const err = N.T.commitPlan(s, pi, plan); if (err) throw new Error(err);
  for (let k = 0; k < s.plan.cards.length && !s.over; k++) N.R.resolveSlot(s, null, k);
  s.plan = null;
  return s;
}
const ground = (top, pos = 'SIDE_CONTROL') => (s) => { s.ground = { pos, top }; s.range = 'CLOSE'; };
const dmgs = (s, p) => ev(s, 'DMG').filter((e) => e.p === p).map((e) => e.d);
const meterLog = (s, p) => ev(s, 'METER').filter((e) => e.p === p).map((e) => e.v);
const TUNED = 'ALL4+T';
// the final candidate (rules_v15s.json + content_v15s.json) with optional overrides
const MF = (extra = {}) => { const k = 'FINAL' + JSON.stringify(extra); if (!MOD[k]) { const C = loadV15s(undefined, extra); MOD[k] = makeModel('v12', C.rules, C); } return MOD[k]; };

T('S0', 'every meter switch is off by default: SIG_DEFAULTS, RULES_V12 and rules_v14.json carry no switch on and no sigStyle; v14 content reaches no meter', () => {
  const r14 = loadRulesV14().rules, sw = ['sigCombo', 'sigChop', 'sigControl', 'sigThreat'];
  const on = sw.filter((k) => SIG_DEFAULTS[k] || RULES_V12[k] || r14[k]);
  const C14 = loadV14(), s = makeModel('v12', C14.rules, C14).newState(BX, KB);
  const V = M('V14'), s2 = V.newState(WR, BJ);
  return { ok: !on.length && !RULES_V12.sigStyle && !r14.sigStyle && !C14.rules.sigStyle && [0, 1].every((p) => kindOf(s, p) == null && kindOf(s2, p) == null),
    msg: 'switches on: ' + (on.join(',') || 'none') };
});
T('S1', 'v14 unchanged by one log line: run14 trial --final (four pairs, 842 lines) matches docs/signature1/v14_golden_trial.txt (cut on clean main)', () => {
  const ref = join(ENGINE, '..', '..', '..', 'docs', 'signature1', 'v14_golden_trial.txt');
  const now = execFileSync(process.execPath, ['v14/run14.mjs', 'trial', '--final', '--kinds', 'LOOKAHEAD:LOOKAHEAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,FARM/FIRST/READ:LOOKAHEAD,TD/FIRST/rec4/READ:LOOKAHEAD'], { cwd: ENGINE, env: { ...process.env, MMA_ROWS: join(process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/SIGNATURE1', 'tmp') }, maxBuffer: 1 << 26 }).toString();
  const clean = (x) => x.replace(/\r/g, '').split('\n').filter((l) => l && !l.startsWith('DONE'));
  const a = clean(now), b = clean(readFileSync(ref, 'utf8'));
  const k = a.findIndex((l, i) => l !== b[i]);
  return { ok: a.length === b.length && k < 0 && a.length > 800, msg: a.length + ' lines' + (k >= 0 ? ', first diff at ' + (k + 1) : '') };
});
T('S2', 'the meter code loaded with every switch off plays the v14 bout: 12 bouts on the V14 arm (sigStyle set, switches 0) log exactly what loadV14 logs', () => {
  const A = armContent('V14'), B = loadV14();
  let same = 0;
  for (let i = 0; i < 12; i++) {
    const fa = FIGHTERS[i % 4], fb = FIGHTERS[(i + 1 + (i >> 2)) % 4], sd = hashSeed('s2', i);
    const bot = (t) => makeLookahead(hashSeed('s2', t, i), { k1: 1, k2: 2, top: 3 });
    const x = runMatch(A, fa, fb, bot('a'), bot('b'), sd).st.log, y = runMatch(B, fa, fb, bot('a'), bot('b'), sd).st.log;
    if (JSON.stringify(x) === JSON.stringify(y)) same++;
  }
  return { ok: same === 12, msg: same + '/12 identical' };
});
T('S3', 'COMBO: each landed punch adds a link and the next punch does +1 a link (jab 2, body jab 2+1, cross 3+2 +1 its own combo bonus); METER logged each step; capped at comboMax; a pay logged', () => {
  const N = MF(), s = play(N, state(N, BX, KB), 0, [['jab', 'HEAD'], ['body_jab', 'BODY'], ['cross', 'BODY']]);
  const t = play(N, state(N, BX, KB, { meters: [3, 0] }), 0, [['jab', 'HEAD']]);
  return { ok: JSON.stringify(dmgs(s, 0)) === '[2,3,6]' && JSON.stringify(meterLog(s, 0)) === '[1,2,3]' && ev(s, 'METER_PAY').length === 2
    && dmgs(t, 0)[0] === 5 && t.f[0].sigV === 3 && !ev(t, 'METER').length, msg: 'damage ' + dmgs(s, 0) + ', chain ' + meterLog(s, 0) + ', at the cap ' + dmgs(t, 0) };
});
T('S4', 'COMBO breaks: a missed punch and a FULL stop set the chain to 0; it carries into his next turn (comboCarry 1) but not with comboCarry 0; the bell clears it', () => {
  const N = MF(), miss = play(N, state(N, BX, KB, { meters: [2, 0], force: 'fail' }), 0, [['jab', 'HEAD']]);
  const st = state(N, BX, KB, { meters: [2, 0] }); sigStrike(st, 0, N.C.jab, 'HEAD', 0, 'FULL', false);
  const carry = state(N, BX, KB, { meters: [2, 0] }); sigStart(carry, 0);
  const N0 = MF({ comboCarry: 0 }), nc = state(N0, BX, KB, { meters: [2, 0] }); sigStart(nc, 0);
  const bell = state(N, BX, KB, { meters: [2, 0] }); sigBreak(bell);
  return { ok: miss.f[0].sigV === 0 && st.f[0].sigV === 0 && carry.f[0].sigV === 2 && nc.f[0].sigV === 0 && bell.f[0].sigV === 0,
    msg: 'miss ' + miss.f[0].sigV + ', stop ' + st.f[0].sigV + ', carry ' + carry.f[0].sigV + ', no carry ' + nc.f[0].sigV + ', bell ' + bell.f[0].sigV };
});
T('S5', 'CHOP (final: any landed kick builds it, line 2): a leg kick and a body kick each +1 on him (chopFrom 0: only the leg kick); from 2 his steps and slips cost +1 and he recovers 1 less (his own kicks only under chopHis); capped at chopMax', () => {
  const N = MF(), R = N.rules;
  const s = play(N, state(N, KB, BX), 0, [['low_kick', 'LEGS'], ['teep', 'BODY']]);
  const s0 = play(MF({ chopFrom: 0 }), state(MF({ chopFrom: 0 }), KB, BX), 0, [['low_kick', 'LEGS'], ['teep', 'BODY']]);
  const step = N.C.step_in, kick = N.C.teep, slip = N.C.slip;
  const tax = (x, lv) => { const t = state(x, KB, BX, { meters: [lv, 0] }); return [staCost(t, 1, step), staCost(t, 1, kick), sigRxCost(t, 1, slip)]; };
  const rec = (lv) => { const t = state(N, KB, BX, { meters: [lv, 0] }); t.f[1].sta = 5; sigStart(t, 1); return t.f[1].sta; };
  const cap = state(N, KB, BX, { meters: [3, 0] }); play(N, cap, 0, [['low_kick', 'LEGS']]);
  const his = tax(MF({ chopHis: 1 }), 2)[1];
  return { ok: JSON.stringify(meterLog(s, 0)) === '[1,2]' && JSON.stringify(meterLog(s0, 0)) === '[1]' && JSON.stringify(tax(N, 2)) === JSON.stringify([step.sta + 1, kick.sta, 1])
    && JSON.stringify(tax(N, 1)) === JSON.stringify([step.sta, kick.sta, 0]) && rec(2) === 4 && rec(1) === 5 && his === kick.sta + 1 && cap.f[0].sigV === R.chopMax && R.chopMax === 3 && R.chopAt === 2,
    msg: 'chop ' + meterLog(s, 0) + ' (leg kicks only: ' + meterLog(s0, 0) + '), taxed at 2 ' + tax(N, 2) + ' / at 1 ' + tax(N, 1) + ', breath 5 -> ' + rec(2) };
});
T('S6', 'CHOP + LIMPING cap: a limping fighter retreating pays max(limp, Chop) (+1), not the sum (+2), unless chopStack', () => {
  const c = MF().C.reset_distance;
  const limp = (x) => { const s = state(x, KB, BX, { meters: [2, 0] }); s.f[1].legs = 4; return staCost(s, 1, c); };
  const plain = staCost(state(MF(), KB, BX, { meters: [2, 0] }), 1, c);
  return { ok: limp(MF()) === c.sta + 1 && limp(MF({ chopStack: 1 })) === c.sta + 2 && plain === c.sta + 1, msg: 'limping ' + limp(MF()) + ', stacked ' + limp(MF({ chopStack: 1 })) + ', not limping ' + plain };
});
T('S7', 'CONTROL (final): +1 for each of his turns ended on top / with him on the cage (cap 3); escapes cost +min(2, level); from 2 he loses 1 breath a turn under and the referee waits one turn longer (the +1 of that same turn counts); an escape clears 2; the bell takes 1; ctlGuard N spares the guard below N', () => {
  const N = MF(), R = N.rules, s = state(N, WR, BX, { setup: ground(0) });
  for (let i = 0; i < 5; i++) sigEnd(s, 0);
  const cage = state(N, WR, BX); cage.cage = { on: 1, n: 1 }; sigEnd(cage, 0);
  const esc = N.C.hip_escape_basic, cost = (lv) => staCost(state(N, WR, BX, { setup: ground(0), meters: [lv, 0] }), 1, esc);
  const dr = (lv) => { const t = state(N, WR, BX, { setup: ground(0), meters: [lv, 0] }); t.f[1].sta = 5; sigStart(t, 1); return t.f[1].sta; };
  const ref = (lv) => { const t = state(N, WR, BX, { setup: ground(0), meters: [lv, 0] }); t.force = null; t.stall = [1, 0]; t.f[0].meaningful = false; N.T.endActivation(t, null); return !!t.ground; };
  const out = play(N, state(N, WR, BX, { setup: ground(0), meters: [3, 0], me: 1 }), 1, [['technical_standup_basic']]);
  const bell = state(N, WR, BX, { meters: [3, 0] }); sigBreak(bell);
  const G = MF({ ctlGuard: 3 }), sup = N.C.technical_standup_basic, g = (lv) => staCost(state(G, WR, BX, { setup: ground(0, 'CLOSED_GUARD'), meters: [lv, 0] }), 1, sup);
  return { ok: JSON.stringify(meterLog(s, 0)) === '[1,2,3]' && s.f[0].sigV === R.ctlMax && cage.f[0].sigV === 1 && [0, 1, 2, 3].map(cost).join() === [esc.sta, esc.sta + 1, esc.sta + 2, esc.sta + 2].join()
    && dr(1) === 5 && dr(2) === 4 && ref(0) === false && ref(1) === true && out.f[0].sigV === 1 && bell.f[0].sigV === 2 && g(2) === sup.sta && g(3) === sup.sta + 2,
    msg: 'levels ' + meterLog(s, 0) + ', escape cost ' + [0, 1, 2, 3].map(cost) + ', drain at 1 / 2: ' + dr(1) + ' / ' + dr(2) + ', still on the ground after a stalled turn from Control 0 / 1 (+1 that turn): ' + ref(0) + ' / ' + ref(1) + ', guard stand-up at 2 / 3 (ctlGuard 3): ' + g(2) + ' / ' + g(3) };
});
T('S8', 'THREAT (final, cap 3): a pass, a guard pull, a failed submission each +1; at 3 his next submission gains double and spends it; no Basic Cover against it; a stand-up against him -1', () => {
  const N = MF(), R = N.rules;
  const pass = play(N, state(N, BJ, WR, { setup: ground(0, 'OPEN_GUARD') }), 0, [['guard_pass']]);
  const pull = play(N, state(N, BJ, WR, { setup: (s) => { s.range = 'MID'; } }), 0, [['pull_guard']]);
  const fail = play(N, state(N, BJ, WR, { setup: ground(1, 'CLOSED_GUARD'), force: 'fail' }), 0, [['armbar']]);
  const pay = play(N, state(N, BJ, WR, { setup: ground(1, 'CLOSED_GUARD'), meters: [3, 0] }), 0, [['triangle_choke']]);
  const two = play(N, state(N, BJ, WR, { setup: ground(1, 'CLOSED_GUARD'), meters: [2, 0] }), 0, [['triangle_choke']]);
  const sx = state(N, BJ, WR, { setup: ground(1, 'CLOSED_GUARD'), meters: [3, 0] }), cover = sx.f[1].basics.filter((i) => sx.inst[i] === 'basic_cover');
  const noCover = sigOpts(sx, 1, N.C.triangle_choke, cover).length === 0 && sigOpts(sx, 1, N.C.jab, cover).length === 1;
  const sw = play(N, state(N, BJ, WR, { setup: ground(0, 'CLOSED_GUARD'), meters: [2, 0], me: 1 }), 1, [['technical_standup_basic']]);
  return { ok: pass.f[0].sigV === 1 && pull.f[0].sigV === 1 && fail.f[0].sigV === 1 && pay.sub.progress === 2 && pay.f[0].sigV === 1 && two.sub.progress === 1 && two.f[0].sigV === 3 && noCover && sw.f[0].sigV === 1 && R.thrMax === 3,
    msg: 'pass ' + pass.f[0].sigV + ', pull ' + pull.f[0].sigV + ', failed sub ' + fail.f[0].sigV + ', progress at the cap ' + pay.sub.progress + ' (below ' + two.sub.progress + '), after a stand-up ' + sw.f[0].sigV };
});
T('S9', 'the caps over whole bouts: 24 bouts with all four meters on (the final), every METER value within 0..max, every change logged, at least one pay of each kind', () => {
  const C = loadV15s(), R = C.rules, max = { COMBO: R.comboMax, CHOP: R.chopMax, CONTROL: R.ctlMax, THREAT: R.thrMax };
  let bad = 0, n = 0; const paid = {};
  for (let i = 0; i < 24; i++) {
    const { st } = runMatch(C, FIGHTERS[i % 4], FIGHTERS[(i + 1 + (i >> 2)) % 4], makeLookahead(hashSeed('s9a', i), { k1: 1, k2: 2, top: 3 }), makeLookahead(hashSeed('s9b', i), { k1: 1, k2: 2, top: 3 }), hashSeed('s9', i));
    const cur = [0, 0];
    for (const e of st.log) {
      if (e.t === 'METER') { n++; if (e.v < 0 || e.v > max[e.kind] || e.kind !== kindOf(st, e.p)) bad++; cur[e.p] = e.v; }
      if (e.t === 'METER_PAY') paid[e.kind] = (paid[e.kind] || 0) + 1;
    }
    if (cur[0] !== (st.f[0].sigV || 0) || cur[1] !== (st.f[1].sigV || 0)) bad++;
  }
  return { ok: bad === 0 && n > 0 && KINDS.every((k) => paid[k] > 0), msg: n + ' changes, ' + bad + ' out of range or unlogged, pays ' + JSON.stringify(paid) };
});
T('S10', 'a meter is worth something to the bot only when it is on: sigValue 0 with the switch off or the seat masked', () => {
  const on = MF(), off = M('V14'), mask = MF({ sigMask: [0, 1] });
  const v = (N) => { const s = state(N, WR, BJ, { meters: [3, 2] }); return [sigValue(s, 0), sigValue(s, 1)]; };
  return { ok: v(on)[0] > 0 && v(on)[1] > 0 && v(off).every((x) => x === 0) && v(mask)[0] === 0 && v(mask)[1] > 0, msg: JSON.stringify([v(on), v(off), v(mask)]) };
});
T('S11', 'rules_v15s.json + content_v15s.json: every key described once, the arm it names gives the same numbers, content = build15(), every fighter has a meter and two face-up traits (an edge, a gap)', () => {
  const f = join(ENGINE, 'rules_v15s.json');
  if (!existsSync(f)) return { ok: false, msg: 'rules_v15s.json not written yet (v15s/write_rules15.mjs)' };
  const j = loadRulesV15s(), C = loadV15s(), a = arm15(j.arm).rules;
  const same = Object.keys(a).every((k) => JSON.stringify(a[k]) === JSON.stringify(j.rules[k]));
  const regen = JSON.stringify(build15()) === JSON.stringify(readJson(j.content.file));
  const fit = FIGHTERS.every((x) => { const g = C.fighters[x]; return g.signature && KINDS.includes(g.signature.kind) && g.signature.text && g.traits && g.traits.edge && g.traits.gap; });
  return { ok: same && regen && fit && Object.keys(C.rules.sigStyle).length === 4, msg: Object.keys(j.rules).length + ' keys, arm ' + j.arm + (regen ? '' : ', content differs from build15') };
});

let pass = 0;
for (const [id, name, ok, msg] of results) { if (ok) pass++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? '  [' + msg + ']' : '')); }
console.log('SIGNATURE1 CHECK: ' + pass + '/' + results.length);
process.exitCode = pass === results.length ? 0 : 1;
