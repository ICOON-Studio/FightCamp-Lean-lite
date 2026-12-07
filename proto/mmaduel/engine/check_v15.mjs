// V15MIX1 checks: the combined rules (v14 + the Guard + the four meters) load from rules_v15.json; the Guard and the meters both
// fire in a hand-built bout and in whole bouts; v14 / v15g / v15s are unchanged (the engine files they use are byte-identical to
// the branch base, and 12 bouts each log exactly what they logged before V15MIX1: docs/v15mix1/golden_logs.json).
// node proto/mmaduel/engine/check_v15.mjs  ->  V15MIX1 CHECK: x/y     (--golden writes the golden file; only on the base tree)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { makeModel } from './v12/vmodel.mjs';
import { runMatch } from './v12/turn.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { ENGINE } from './v13/content13.mjs';
import { loadV14, readJson } from './v14/content14.mjs';
import { loadV15g } from './v15g/content15.mjs';
import { loadV15s } from './v15s/content15.mjs';
import { loadV15, loadRulesV15, buildV15, hasV15 } from './v15/content15.mjs';
import { armContent, arm15 } from './v15/arms15.mjs';
import { rulesV15Json } from './v15/write_rulesv15.mjs';
import { hashSeed } from './rng.mjs';

const BX = 'fighter_pressure_boxer', KB = 'fighter_kickboxer', WR = 'fighter_chain_wrestler', BJ = 'fighter_bjj_technician', F = [BX, KB, WR, BJ];
const BASE = '7f97d9fb4'; // the branch base (origin/main when V15MIX1 was cut)
const GOLD = join(ENGINE, '..', '..', '..', 'docs', 'v15mix1', 'golden_logs.json');
const results = [];
const T = (id, name, fn) => { let ok, msg = ''; try { const r = fn(); ok = r === true || (r && r.ok); msg = r && r.msg ? r.msg : ''; } catch (e) { ok = false; msg = 'threw ' + e.message; } results.push([id, name, ok, msg]); };
const ev = (s, t) => s.log.filter((e) => e.t === t);
const h = (x) => createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 16);
const bouts = (C, n = 12, tag = 'v15mix1') => Array.from({ length: n }, (_, i) => {
  const seed = hashSeed(tag, i), fa = F[i % 4], fb = F[(i >> 2) % 4];
  return runMatch(C, fa, fb, makeLookahead(hashSeed(seed, 'a')), makeLookahead(hashSeed(seed, 'b')), seed, {}).st;
});
const RULESETS = { v14: () => loadV14(), v15g: () => loadV15g(), v15s: () => loadV15s() };

if (process.argv.includes('--golden')) {
  const out = { base: BASE, note: 'sha256 (16 hex) of each bout log, 12 bouts per ruleset, check_v15.mjs bouts(); cut before any V15MIX1 run', logs: {} };
  for (const [k, f] of Object.entries(RULESETS)) out.logs[k] = bouts(f()).map((s) => h(s.log));
  writeFileSync(GOLD, JSON.stringify(out, null, 1) + '\n');
  console.log('wrote', GOLD);
  process.exit(0);
}

T('V0', 'the engine files v14 / v15g / v15s run on are byte-identical to the branch base (v12/, v13/, v14/, v15g/, v15s/, their rules and content JSON)', () => {
  const paths = ['v11', 'v12', 'v13', 'v14', 'v15g', 'v15s', 'rng.mjs', 'rules_v13.json', 'rules_v14.json', 'rules_v15g.json', 'rules_v15s.json', 'content_v13.json', 'content_v14.json', 'content_v15g.json', 'content_v15s.json'];
  const d = execFileSync('git', ['diff', '--name-only', BASE, '--', ...paths], { cwd: ENGINE }).toString().trim();
  return { ok: d === '', msg: d ? 'changed: ' + d.replace(/\n/g, ', ') : paths.length + ' paths clean' };
});
T('V1', 'v14 / v15g / v15s unchanged by one log line: 12 bouts each hash to docs/v15mix1/golden_logs.json', () => {
  if (!existsSync(GOLD)) return { ok: false, msg: 'no golden file' };
  const g = JSON.parse(readFileSync(GOLD, 'utf8')).logs, bad = [];
  for (const [k, f] of Object.entries(RULESETS)) bouts(f()).forEach((s, i) => { if (h(s.log) !== g[k][i]) bad.push(k + '#' + i); });
  return { ok: !bad.length, msg: bad.length ? 'differ: ' + bad.join(' ') : '36 bouts equal' };
});
T('V2', 'rules_v15.json loads: every key described, every v14 / v15g / v15s key present, the Guard card and the four signatures in content_v15.json, the content equals its build', () => {
  if (!hasV15()) return { ok: false, msg: 'no rules_v15.json' };
  const j = loadRulesV15(), C = loadV15(), keys = new Set(Object.keys(j.rules));
  const miss = ['rules_v14.json', 'rules_v15g.json', 'rules_v15s.json'].flatMap((f) => Object.keys(readJson(f).rules).filter((k) => !keys.has(k)).map((k) => f + ':' + k));
  const raw = readJson('content_v15.json'), rebuilt = buildV15(j.rules, j.content.patches);
  const sigs = F.map((f) => C.fighters[f].signature && C.fighters[f].signature.kind).join(',');
  return { ok: !miss.length && !!C.cards.guard && C.basics.includes('guard') && sigs === 'COMBO,CHOP,CONTROL,THREAT' && JSON.stringify(raw) === JSON.stringify(rebuilt) && Object.keys(C.rules.sigStyle).length === 4,
    msg: keys.size + ' keys, arm ' + j.arm + ', patches ' + j.content.patches.join(',') + (miss.length ? ', missing ' + miss.join(' ') : '') + ', meters ' + sigs };
});
T('V3', 'rules_v15.json is the arm it names: the loaded content equals armContent(arm), and rulesV15Json(arm) regenerates the file byte for byte', () => {
  const j = loadRulesV15(), a = armContent(j.arm), C = loadV15(), { out } = rulesV15Json(j.arm);
  const sk = (v) => (Array.isArray(v) ? v.map(sk) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sk(v[k])])) : v);
  return { ok: JSON.stringify(sk(a)) === JSON.stringify(sk(C)) && JSON.stringify(out, null, 1) + '\n' === readFileSync(join(ENGINE, 'rules_v15.json'), 'utf8').replace(/\r\n/g, '\n'), msg: 'arm ' + j.arm };
});
T('V4', 'the halves on the v15 code: GONLY (meters off) logs exactly what rules_v15g.json logs; SONLY (no Guard, Boxer Accuracy 4) exactly what rules_v15s.json logs (8 bouts each)', () => {
  const eq = (A, B) => bouts(A, 8, 'halves').every((s, i) => h(s.log) === h(bouts(B, 8, 'halves')[i].log));
  const g = eq(armContent('GONLY'), loadV15g()), s = eq(armContent('SONLY'), loadV15s());
  return { ok: g && s, msg: 'GONLY ' + g + ', SONLY ' + s };
});
T('V5', 'hand-built: the Boxer at Combo 2 throws a jab into a Guard: the chain adds 2, the Guard takes 1 (DMG = the plain jab + 2 - 1), the pool drains 3 -> 2, METER_PAY dmg 2 and GUARD_SOAK both logged', () => {
  const C = hasV15() ? loadV15() : armContent('MIX'), N = makeModel('v12', C.rules, C);
  const off = armContent('MIX', { sigCombo: 0 }), N0 = makeModel('v12', off.rules, off);
  const run = (M, guard, combo, sd) => {
    const s = M.newState(BX, KB); for (const f of s.f) f.mom = 0; s.log = []; s.rng = sd >>> 0; s.active = 0; s.actNo = 1; s.f[1].token = 1; s.range = 'MID';
    s.f[0].sigV = combo; s.f[0].reads = 0; s.f[1].reads = 0;
    const plan = [{ iid: M.hold(s, 0, 'jab'), zone: 'HEAD' }];
    const err = M.T.commitPlan(s, 0, plan); if (err) throw new Error(err);
    const ctl = [{ read: () => null, react: () => null }, { read: () => null, react: (x, d, k, opts) => (guard ? opts.find((i) => x.inst[i] === 'guard') ?? null : null) }];
    M.R.resolveSlot(s, ctl, 0);
    return s;
  };
  for (let sd = 1; sd < 60; sd++) {
    const a = run(N, true, 2, sd * 7919), b = run(N0, false, 0, sd * 7919);
    const da = ev(a, 'DMG').filter((e) => e.p === 0), db = ev(b, 'DMG').filter((e) => e.p === 0);
    if (da.length !== 1 || db.length !== 1 || ev(a, 'CRIT').length || ev(b, 'CRIT').length) continue;
    const soak = ev(a, 'GUARD_SOAK')[0], pay = ev(a, 'METER_PAY').find((e) => e.kind === 'COMBO');
    return { ok: da[0].d === db[0].d + 2 - 1 && soak && soak.d === 1 && soak.left === 2 && pay && pay.n === 2 && ev(a, 'GUARD_SET')[0].n === 3,
      msg: 'seed ' + sd + ': plain ' + db[0].d + ', Guard + Combo 2 -> ' + da[0].d + ', pool left ' + (soak && soak.left) };
  }
  return { ok: false, msg: 'no landed seed' };
});
T('V6', 'whole bouts on rules_v15.json (32, LOOKAHEAD v LOOKAHEAD): the Guard is set and soaks, all four meters build (METER) and pay (METER_PAY), no meter leaves its cap, no pool goes below 0', () => {
  const C = hasV15() ? loadV15() : armContent('MIX'), R = C.rules, cap = { COMBO: R.comboMax, CHOP: R.chopMax, CONTROL: R.ctlMax, THREAT: R.thrMax };
  const S = bouts(C, 32, 'v15whole'), kinds = new Set(), paid = new Set();
  let sets = 0, soaks = 0, bad = 0;
  for (const s of S) for (const e of s.log) {
    if (e.t === 'GUARD_SET') sets++;
    if (e.t === 'GUARD_SOAK') { soaks++; if (e.left < 0) bad++; }
    if (e.t === 'METER') { kinds.add(e.kind); if (e.v < 0 || e.v > cap[e.kind]) bad++; }
    if (e.t === 'METER_PAY') paid.add(e.kind);
  }
  return { ok: sets > 0 && soaks > 0 && kinds.size === 4 && paid.size === 4 && !bad, msg: sets + ' Guards set, ' + soaks + ' soaks, meters built ' + [...kinds].join(',') + ', paid ' + [...paid].join(',') + (bad ? ', ' + bad + ' out of range' : '') };
});
T('V7', 'the arms: MIX = rules_v15g.json + rules_v15s.json keys (no key differs from either file), patches BOXA5; a tuning arm changes only its own keys', () => {
  const m = arm15('MIX'), g = readJson('rules_v15g.json').rules, s = readJson('rules_v15s.json').rules;
  const bad = Object.keys(m.rules).filter((k) => (k in s ? s[k] : g[k]) !== m.rules[k]);
  const t = arm15('MIX+G2'), d = Object.keys(t.rules).filter((k) => t.rules[k] !== m.rules[k]);
  return { ok: !bad.length && m.patches.join() === 'BOXA5' && d.join() === 'guardPool', msg: Object.keys(m.rules).length + ' keys; MIX+G2 changes ' + d.join(',') };
});

for (const [id, name, ok, msg] of results) console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? ' | ' + msg : ''));
const n = results.filter((r) => r[2]).length;
console.log('V15MIX1 CHECK: ' + n + '/' + results.length);
process.exitCode = n === results.length ? 0 : 1;
