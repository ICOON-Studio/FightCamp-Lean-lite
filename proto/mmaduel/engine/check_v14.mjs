// READCARD1 checks: each Read source's rule (flag on v off), the cap (one per source a turn, never above readsMax), v14 loads
// from rules_v14.json, Reads come only from the earn sources when the free grant is off, the farm plan stays below thinking,
// the dominated-card audit is clean on the final content, every new key is off in v12 / v13 (their logs do not move).
// node proto/mmaduel/engine/check_v14.mjs  ->  READCARD1 CHECK: x/y
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { makeModel } from './v12/vmodel.mjs';
import { RULES_V12 } from './v12/content.mjs';
import { runMatch } from './v12/turn.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { loadRulesV13, ENGINE } from './v13/content13.mjs';
import { contentFrom, loadV14, loadRulesV14, readJson } from './v14/content14.mjs';
import { build14 } from './v14/make_content14.mjs';
import { arm14 } from './v14/arms14.mjs';
import { audit } from './v14/audit14.mjs';
import { load, planTable, FIGHTERS } from './v11/report.mjs';
import { hashSeed } from './rng.mjs';

const BX = 'fighter_pressure_boxer', KB = 'fighter_kickboxer', WR = 'fighter_chain_wrestler', BJ = 'fighter_bjj_technician';
const ROWS = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/READCARD1';
const NEW_KEYS = ['readEarnLand', 'readEarnFeint', 'readEarnStop', 'readEarnRound'];
const results = [];
const T = (id, name, fn) => { let ok, msg = ''; try { const r = fn(); ok = r === true || (r && r.ok); msg = r && r.msg ? r.msg : ''; } catch (e) { ok = false; msg = 'threw ' + e.message; } results.push([id, name, ok, msg]); };
const ev = (s, t) => s.log.filter((e) => e.t === t);
const seeds = (n, fn) => { const out = []; for (let i = 1; i <= n; i++) out.push(fn(i * 7919)); return out; };
// a model on the v13 final rules + rule keys + content patches
const MOD = {};
const M = (name, patches = [], rules = {}) => {
  const k = name + JSON.stringify(rules);
  if (!MOD[k]) { const a = arm14('V13', rules); MOD[k] = makeModel('v12', a.rules, contentFrom(build14(patches), 'v14', a.rules)); }
  return MOD[k];
};
const OFF = M('off');
// fighter 0 plays the cards [[id, zone]...] in one activation; fighter 1 answers with rx (read first if read)
function act(N, fa, fb, cards, rx, sd, { read = false, reads = [0, 0], setup } = {}) {
  const s = N.newState(fa, fb); for (const f of s.f) f.mom = 0; s.log = []; s.rng = sd >>> 0; s.active = 0; s.actNo = 1; s.f[1].token = 1;
  s.f[0].reads = reads[0]; s.f[1].reads = read ? Math.max(1, reads[1]) : reads[1];
  if (setup) setup(s);
  if (rx && !N.C[rx].basic) N.hold(s, 1, rx);
  const plan = cards.map(([id, zone]) => ({ iid: N.hold(s, 0, id), zone: zone ?? null }));
  const err = N.T.commitPlan(s, 0, plan); if (err) throw new Error(err);
  const ctl = [{ read: () => null, react: () => null }, { read: (x, d, k) => (read && k === 0 ? 0 : null), react: (x, d, k, opts) => (rx && k === 0 ? opts.find((i) => x.inst[i] === rx) ?? null : null) }];
  for (let k = 0; k < s.plan.cards.length && !s.over; k++) N.R.resolveSlot(s, ctl, k);
  return s;
}
const earned = (s, p, src) => ev(s, 'READ_EARN').filter((e) => e.p === p && (!src || e.src === src)).reduce((a, e) => a + e.got, 0);

T('K0', 'every READCARD1 key is off in RULES_V12 and in rules_v13.json (v12 / v13 behaviour unchanged)', () => {
  const r13 = loadRulesV13().rules;
  const on = NEW_KEYS.filter((k) => RULES_V12[k] || r13[k]);
  return { ok: !on.length, msg: on.join(',') };
});
T('K1', 'STUDY: Study Him (basic, 1 point, 0 breath, no attack) earns 1 Read; capped at readsMax; once an activation', () => {
  const N = M('study', ['STUDY']);
  const a = act(N, BX, KB, [['study_him']], null, 11), cap = act(N, BX, KB, [['study_him']], null, 11, { reads: [3, 0] });
  const c = N.C.study_him, s2 = N.newState(BX, KB); s2.f[0].usedBasics = ['study_him'];
  return { ok: a.f[0].reads === 1 && earned(a, 0, 'study') === 1 && cap.f[0].reads === 3 && ev(cap, 'READ_EARN')[0].got === 0 && c.basic && c.ap === 1 && c.sta === 0 && c.tell === 'NO_ATTACK' && !N.O.canPlay(s2, 0, c) && !OFF.C.study_him,
    msg: 'reads ' + a.f[0].reads + ', at the cap ' + cap.f[0].reads };
});
T('K2', 'LAND: a landed FAST strike earns the attacker 1 Read (1), a landed non-FAST one only under 2; two landed FAST strikes in one turn earn 1', () => {
  const N1 = M('land1', [], { readEarnLand: 1 }), N2 = M('land2', [], { readEarnLand: 2 });
  const jab = seeds(40, (sd) => act(N1, BX, KB, [['jab', 'HEAD']], null, sd)).filter((s) => ev(s, 'DMG').some((e) => e.p === 0 && e.d > 0));
  const cross1 = seeds(40, (sd) => act(N1, BX, KB, [['cross', 'HEAD']], null, sd)).filter((s) => ev(s, 'DMG').some((e) => e.p === 0 && e.d > 0));
  const cross2 = seeds(40, (sd) => act(N2, BX, KB, [['cross', 'HEAD']], null, sd)).filter((s) => ev(s, 'DMG').some((e) => e.p === 0 && e.d > 0));
  const two = seeds(60, (sd) => act(N1, BX, KB, [['jab', 'HEAD'], ['body_jab', 'BODY']], null, sd)).filter((s) => ev(s, 'DMG').filter((e) => e.p === 0 && e.d > 0).length === 2);
  const off = seeds(20, (sd) => act(OFF, BX, KB, [['jab', 'HEAD']], null, sd));
  return { ok: jab.length > 0 && jab.every((s) => earned(s, 0, 'land') === 1) && cross1.every((s) => earned(s, 0) === 0) && cross2.length > 0 && cross2.every((s) => earned(s, 0, 'land') === 1)
    && two.length > 0 && two.every((s) => earned(s, 0, 'land') === 1 && ev(s, 'READ_EARN').length === 1) && off.every((s) => !ev(s, 'READ_EARN').length),
    msg: 'jab landed ' + jab.length + ', two landed ' + two.length };
});
T('K3', 'FEINT: a feint he does not bite on earns the feinter 1 Read; a feint he bites on earns none', () => {
  const N = M('feint', [], { readEarnFeint: 1 });
  const free = act(N, BX, KB, [['shoulder_feint']], null, 5), bit = act(N, BX, KB, [['shoulder_feint']], 'basic_cover', 5);
  return { ok: earned(free, 0, 'feint') === 1 && earned(bit, 0) === 0 && ev(bit, 'BAITED').length === 1 && !ev(act(OFF, BX, KB, [['shoulder_feint']], null, 5), 'READ_EARN').length };
});
T('K4', 'STOP: a FULL by a specialist earns the defender 1 (1); Basic Cover FULL only under 2; a FULL a Read made sure earns none (1, 2)', () => {
  const N1 = M('stop1', [], { readEarnStop: 1 }), N2 = M('stop2', [], { readEarnStop: 2 });
  const full = (L) => L.filter((s) => ev(s, 'CONTEST').some((e) => e.res === 'FULL'));
  const spec = full(seeds(80, (sd) => act(N1, BX, KB, [['jab', 'HEAD']], 'high_guard', sd)));
  const cov1 = full(seeds(120, (sd) => act(N1, BX, KB, [['jab', 'HEAD']], 'basic_cover', sd)));
  const cov2 = full(seeds(120, (sd) => act(N2, BX, KB, [['jab', 'HEAD']], 'basic_cover', sd)));
  const sure = seeds(20, (sd) => act(N1, BX, KB, [['jab', 'HEAD']], 'high_guard', sd, { read: true }));
  const nofull = seeds(80, (sd) => act(N1, BX, KB, [['jab', 'HEAD']], 'high_guard', sd)).filter((s) => !ev(s, 'CONTEST').some((e) => e.res === 'FULL'));
  return { ok: spec.length > 0 && spec.every((s) => earned(s, 1, 'stop') === 1) && cov1.length > 0 && cov1.every((s) => earned(s, 1) === 0) && cov2.length > 0 && cov2.every((s) => earned(s, 1, 'stop') === 1)
    && sure.every((s) => ev(s, 'CONTEST')[0].res === 'FULL' && earned(s, 1) === 0) && nofull.every((s) => earned(s, 1) === 0),
    msg: 'specialist FULL ' + spec.length + ', cover FULL ' + cov1.length + '/' + cov2.length };
});
T('K5', 'ROUND: the round won on the balanced card earns readEarnRound at the bell; a level round earns none', () => {
  const N = M('round', [], { readEarnRound: 1, reads0: 0, readsPerRound: 0 });
  const s = N.newState(BX, KB); s.log = []; s.act = s.order.length - 1; s.score[0][0].dmg.HEAD = 6;
  N.T.advance(s);
  const t = N.newState(BX, KB); t.log = []; t.act = t.order.length - 1; N.T.advance(t);
  return { ok: s.f[0].reads === 1 && s.f[1].reads === 0 && earned(s, 0, 'round') === 1 && t.f[0].reads === 0 && t.f[1].reads === 0, msg: 'winner ' + s.f[0].reads + ', level ' + t.f[0].reads + '/' + t.f[1].reads };
});
T('K6', 'the cap: in 40 bouts with every source on and no free grant, no fighter ever holds more than readsMax, at most one earn per source per turn', () => {
  const r = { ...arm14('STUDY+LANDA+FEINT+STOPA+ROUND').rules };
  const C = contentFrom(build14(['STUDY']), 'v14', r);
  let over = 0, dup = 0, n = 0;
  for (let i = 0; i < 40; i++) {
    const { st } = runMatch(C, FIGHTERS[i % 4], FIGHTERS[(i + 1) % 4], makeLookahead(hashSeed('k6a', i), { k1: 1, k2: 2, top: 3 }), makeLookahead(hashSeed('k6b', i), { k1: 1, k2: 2, top: 3 }), hashSeed('k6', i));
    const seen = new Set();
    for (const e of st.log) {
      if (e.reads && (e.reads[0] > r.readsMax || e.reads[1] > r.readsMax)) over++;
      if (e.t === 'READ_EARN') { n++; const k = e.a + ':' + e.p + ':' + e.src + ':' + e.r; if (seen.has(k) && e.src !== 'round') dup++; seen.add(k); }
    }
  }
  return { ok: over === 0 && dup === 0 && n > 0, msg: n + ' earns, ' + over + ' over the cap, ' + dup + ' twice a turn' };
});

T('K7', 'v14 loads from rules_v14.json: every key described, content_v14.json is the patches applied to content_v13.json, decks validate, slots stays 4', () => {
  const j = loadRulesV14(), C = loadV14();
  const regen = JSON.stringify(build14(j.content.patches)) === JSON.stringify(readJson(j.content.file));
  const und = Object.keys(j.rules).filter((k) => !j.keys[k]);
  const a = arm14(j.arm), same = Object.keys(a.rules).every((k) => JSON.stringify(a.rules[k]) === JSON.stringify(j.rules[k]));
  return { ok: regen && !und.length && same && C.rules.slots === 4 && Object.keys(C.decks).length === 4 && !!C.cards.study_him && C.basics.includes('study_him'),
    msg: Object.keys(j.rules).length + ' keys, arm ' + j.arm + ', patches ' + j.content.patches.join('+') + (regen ? '' : ', content differs from its patches') };
});
// replay the ledger: Reads held at each turn start = the free grant + earned - spent (nothing else may add a Read)
function ledger(C, n, tag) {
  let bad = 0, earnedN = 0, spentN = 0;
  for (let i = 0; i < n; i++) {
    const { st } = runMatch(C, FIGHTERS[i % 4], FIGHTERS[(i + 2 + (i >> 2)) % 4], makeLookahead(hashSeed(tag, 'a', i), { k1: 1, k2: 2, top: 3 }), makeLookahead(hashSeed(tag, 'b', i), { k1: 1, k2: 2, top: 3 }), hashSeed(tag, i));
    const R = st.rules, bal = [R.reads0, R.reads0];
    for (const e of st.log) {
      if (e.t === 'START' && (e.reads[0] !== bal[0] || e.reads[1] !== bal[1])) bad++;
      if (e.t === 'READ_EARN') { bal[e.p] += e.got; earnedN += e.got; }
      if (e.t === 'READ') { bal[e.p]--; spentN++; }
      if (e.t === 'ROUND_END' && R.readsPerRound) for (const p of [0, 1]) bal[p] = Math.min(R.readsMax, bal[p] + R.readsPerRound);
    }
  }
  return { bad, earnedN, spentN };
}
T('K8', 'Reads come only from the earn sources when the free grant is off: with reads0 0 and readsPerRound 0, every Read held at a turn start is earned minus spent (and on the final: 1 + earned - spent)', () => {
  const off = ledger(loadV14(undefined, { reads0: 0, readsPerRound: 0 }), 24, 'k8off'), fin = ledger(loadV14(), 24, 'k8fin');
  const j = loadRulesV14();
  return { ok: off.bad === 0 && fin.bad === 0 && off.earnedN > 0 && off.spentN > 0 && j.rules.readsPerRound === 0 && j.rules.reads0 <= 1,
    msg: 'grant off: ' + off.earnedN + ' earned, ' + off.spentN + ' spent, ' + off.bad + ' mismatches; final: ' + fin.bad + ' mismatches' };
});
T('K9', 'the farm plan (Study Him, never attack, Read and answer) and the answer-only plan stay below thinking on the final rows (best deck <= 60 and below LOOKAHEAD on every deck)', () => {
  const f = join(ROWS, 'top_FINAL14.jsonl');
  if (!existsSync(f)) {
    // S606: the raw rows were deleted at the owner's OK (disk). Fall back to the PASS recorded on those rows at merge time
    // (docs/readcard1/check_v14.txt); re-run `v14/final14.sh B` to measure again.
    const rec = join(ENGINE, '..', '..', '..', 'docs', 'readcard1', 'check_v14.txt');
    const line = existsSync(rec) ? readFileSync(rec, 'utf8').split('\n').find((l) => l.startsWith('PASS K9') || l.startsWith('FAIL K9')) : null;
    if (line) return { ok: line.startsWith('PASS'), msg: 'recorded at merge (raw rows deleted): ' + (line.match(/\[(.*)\]/) || [, ''])[1] };
    return { ok: false, msg: 'run the final instrument first (v14/final14.sh B)' };
  }
  const t = planTable(load(f)), L = t.LOOKAHEAD;
  const chk = (p) => t[p] && FIGHTERS.every((x) => t[p][x] <= 0.6 && t[p][x] < L[x]);
  const mx = (p) => (t[p] ? Math.max(...FIGHTERS.map((x) => t[p][x])) : NaN);
  return { ok: chk('FARM/FIRST/READ') && chk('FARM/BLOCK/READ') && chk('PASSIVE/FIRST/rec4/READ'), msg: 'farm ' + (100 * mx('FARM/FIRST/READ')).toFixed(1) + ' / ' + (100 * mx('FARM/BLOCK/READ')).toFixed(1) + ', answer-only ' + (100 * mx('PASSIVE/FIRST/rec4/READ')).toFixed(1) + ', LOOKAHEAD min ' + (100 * Math.min(...FIGHTERS.map((x) => L[x]))).toFixed(1) };
});
T('K10', 'the bots price the Read card: the never-Read bot (held Read worth 0) never plays Study Him, the thinking bot does', () => {
  const C = loadV14(); let noread = 0, look = 0;
  for (let i = 0; i < 12; i++) {
    const { st } = runMatch(C, FIGHTERS[i % 4], FIGHTERS[(i + 1) % 4], makeLookahead(hashSeed('k10a', i), { k1: 1, k2: 2, top: 3 }), makeLookahead(hashSeed('k10b', i), { k1: 1, k2: 2, top: 3, reads: false, readW: 0 }), hashSeed('k10', i));
    for (const e of st.log) if (e.t === 'SLOT' && e.card === 'study_him') { if (e.p === 1) noread++; else look++; }
  }
  return { ok: noread === 0 && look > 0, msg: 'thinking ' + look + ', never-Read ' + noread };
});
T('K11', 'the dominated-card audit on the final content: no deck card is dominated by another card it sits beside; the only dominated cards are basics under the deck Step In (kept: the drawn upgrade)', () => {
  const j = loadRulesV14(), rows = audit(readJson(j.content.file), j.content.decks);
  const deckWorse = rows.filter((r) => !r.worseBasic), kept = [...new Set(rows.map((r) => r.better + '>' + r.worse))];
  return { ok: deckWorse.length === 0 && kept.every((k) => k.startsWith('step_in>')), msg: kept.join(', ') };
});
T('K12', 'v13 unchanged by one log line: run13 trial --final (three pairs) matches docs/mmacore4/trial_FINAL.txt', () => {
  const ref = join(ENGINE, '..', '..', '..', 'docs', 'mmacore4', 'trial_FINAL.txt');
  const now = execFileSync(process.execPath, ['v13/run13.mjs', 'trial', '--final', '--kinds', 'LOOKAHEAD:LOOKAHEAD,LOOKAHEAD_ORACLE:LOOKAHEAD_NOREAD,TD/FIRST/rec4/READ:LOOKAHEAD'], { cwd: ENGINE, env: { ...process.env, MMA_ROWS: join(ROWS, 'tmp') }, maxBuffer: 1 << 26 }).toString();
  const clean = (s) => s.replace(/\r/g, '').split('\n').filter((l) => l && !l.startsWith('DONE'));
  const a = clean(now), b = clean(readFileSync(ref, 'utf8'));
  const k = a.findIndex((l, i) => l !== b[i]);
  return { ok: a.length === b.length && k < 0, msg: a.length + ' lines' + (k >= 0 ? ', first diff at ' + (k + 1) : '') };
});

let pass = 0;
for (const [id, name, ok, msg] of results) { if (ok) pass++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? '  [' + msg + ']' : '')); }
console.log('READCARD1 CHECK: ' + pass + '/' + results.length);
process.exitCode = pass === results.length ? 0 : 1;
