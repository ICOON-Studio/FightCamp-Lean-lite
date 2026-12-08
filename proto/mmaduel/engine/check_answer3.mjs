// ANSWER3 checks (S608): "a Read earns a second answer" + the Boxer fix, as the owner's ruling (rulings.json) on both rule sets.
// node proto/mmaduel/engine/check_answer3.mjs  ->  ANSWER3 CHECK: x/y
// B1 default logs unchanged (ANSWER2's golden file, keys off); B2 the fix keys touch only bouts with a Combo-chain fighter;
// B3 each fix key holds in the log (BX1 no second answer on a chained punch, BX2 a Read against him adds a link, BX5 a second
// answer's stop keeps his chain); B4 never 3 answers a turn, never a second answer without a Read; B5 the ruling: rulings.json
// carries the chosen keys, the page and the Godot copy load them on v14 and v15; B6 the page offers exactly what the engine
// offers at every answer window and its counter reads 1 -> 2 after a Read; B7 the loops end.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { ENGINE } from './v13/content13.mjs';
import { hashSeed } from './rng.mjs';
import { loadV14 } from './v14/content14.mjs';
import { loadV15 } from './v15/content15.mjs';
import { runMatch } from './v12/turn.mjs';
import { makeLookahead, makeGreedy } from './v12/bots.mjs';
import { cardOf } from './v12/odds.mjs';
import { ARMS, armRules } from './answer3/arms_a3.mjs';
import { applyRulings, RULING_KEYS } from '../web/loader.mjs';
import { answerOptions } from '../web/options.mjs';
import { ansState } from '../web/answer3.mjs';

const BX = 'fighter_pressure_boxer', KB = 'fighter_kickboxer', WR = 'fighter_chain_wrestler', BJ = 'fighter_bjj_technician', F = [BX, KB, WR, BJ];
const ROOT = join(ENGINE, '..', '..', '..');
const GOLD = join(ROOT, 'docs', 'answer2', 'golden_logs.json');
const RULINGS = JSON.parse(readFileSync(join(ENGINE, 'rulings.json'), 'utf8'));
const h = (x) => createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 16);
const load = (base, over) => (base === 'v15' ? loadV15(undefined, over) : loadV14(undefined, over));
const results = [];
const T = (id, name, fn) => { let ok, msg = ''; try { const r = fn(); ok = r === true || (r && r.ok); msg = r && r.msg ? r.msg : ''; } catch (e) { ok = false; msg = 'threw ' + e.stack.split('\n').slice(0, 2).join(' '); } results.push([id, name, ok, msg]); };
function gold(C, n = 12) { // check_answer2.mjs bouts(): LOOKAHEAD v LOOKAHEAD (8) and v GREEDY (4)
  return Array.from({ length: n }, (_, i) => {
    const seed = hashSeed('answer2gold', i), fa = F[i % 4], fb = F[(i >> 2) % 4];
    return runMatch(C, fa, fb, makeLookahead(hashSeed(seed, 'a')), i < 8 ? makeLookahead(hashSeed(seed, 'b')) : makeGreedy(), seed, {}).st;
  });
}
// whole bouts; the controller wraps LOOKAHEAD and records each answer window (what the engine offered, what the page offers)
function bouts(C, n, tag, pairs = null, hook = null) {
  return Array.from({ length: n }, (_, i) => {
    const seed = hashSeed('answer3chk', tag, i), [fa, fb] = pairs ? pairs[i % pairs.length] : [F[i % 4], F[(i + 1 + (i >> 2)) % 4]];
    const wrap = (bot) => ({ ...bot, react: (st, d, k, opts) => { if (hook) hook(st, d, k, opts); return bot.react(st, d, k, opts); } });
    return runMatch(C, fa, fb, wrap(makeLookahead(hashSeed(seed, 'a'))), wrap(makeLookahead(hashSeed(seed, 'b'))), seed, {}).st;
  });
}
const FIX = ['answer2Chain', 'answer2Feed', 'answer2Keep'];
const chosen = Object.fromEntries(Object.entries(RULINGS.rules).filter(([k]) => k !== 'slots'));

T('B1', 'default logs unchanged: 12 bouts each of v14 and v15 with slots 3 hash to docs/answer2/golden_logs.json; answersPerTurn 1 with every ANSWER3 key set gives the same 24', () => {
  if (!existsSync(GOLD)) return { ok: false, msg: 'no golden file' };
  const g = JSON.parse(readFileSync(GOLD, 'utf8')).logs, bad = [];
  for (const base of ['v14', 'v15']) {
    gold(load(base, { slots: 3 })).forEach((s, i) => { if (h(s.log) !== g[base][i]) bad.push(base + '#' + i); });
    gold(load(base, { slots: 3, answersPerTurn: 1, answer2Read: 1, answer2Chain: 1, answer2Feed: 1, answer2Keep: 1 })).forEach((s, i) => { if (h(s.log) !== g[base][i]) bad.push(base + '#' + i + '(keys)'); });
  }
  return { ok: !bad.length, msg: bad.length ? 'differ: ' + bad.join(' ') : '48 bouts equal' };
});
T('B2', 'the fix keys touch only a Combo-chain fighter: v14 (no meters) A2R + every fix key = A2R log for log (16 bouts); v15 bouts without the Boxer the same (12 bouts)', () => {
  const all = { answer2Chain: 1, answer2Feed: 1, answer2Keep: 1 };
  const nb = [[KB, WR], [WR, BJ], [BJ, KB], [WR, KB]];
  const a = bouts(load('v14', armRules('A2R')), 16, 'b2'), b = bouts(load('v14', { ...armRules('A2R'), ...all }), 16, 'b2');
  const c = bouts(load('v15', armRules('A2R')), 12, 'b2n', nb), d = bouts(load('v15', { ...armRules('A2R'), ...all }), 12, 'b2n', nb);
  const e = bouts(load('v15', armRules('A2R')), 12, 'b2b', [[BX, WR], [KB, BX]]), f = bouts(load('v15', { ...armRules('A2R'), ...all }), 12, 'b2b', [[BX, WR], [KB, BX]]);
  const s1 = a.filter((s, i) => h(s.log) !== h(b[i].log)).length, s2 = c.filter((s, i) => h(s.log) !== h(d[i].log)).length, s3 = e.filter((s, i) => h(s.log) !== h(f[i].log)).length;
  return { ok: s1 === 0 && s2 === 0 && s3 > 0, msg: 'v14 differ ' + s1 + '/16, v15 without the Boxer differ ' + s2 + '/12, v15 with him differ ' + s3 + '/12 (must be > 0)' };
});
// the Boxer's chain meter as the log shows it, and each second answer against him
function scan(st) {
  const out = { secondOnChained: 0, second: 0, feeds: 0, readsVsBoxer: 0, keepBreak: 0, keepFull: 0, three: 0, noRead: 0 };
  const m = [0, 0]; let n = 0, read = false, last = null, sec = null;
  for (const e of st.log) {
    if (e.t === 'START') { n = 0; read = false; }
    if (e.t === 'METER' && e.kind === 'COMBO') { if (e.why === 'read') out.feeds++; if (sec && sec.full && sec.p === e.p && e.v < m[e.p]) out.keepBreak++; m[e.p] = e.v; }
    if (e.t === 'SLOT') { last = { p: e.p, card: e.card, link: m[e.p] }; sec = null; }
    if (e.t === 'MISS') sec = null; // a miss after the answer breaks the chain by the old rule (the answer did not stop it)
    if (e.t === 'READ') { read = true; if (st.f[1 - e.p].id === BX) out.readsVsBoxer++; }
    if (e.t === 'REACT') {
      n++; if (n > 2) out.three++;
      if (n >= 2) { out.second++; if (!read) out.noRead++; if (last && st.f[last.p].id === BX && st.C[last.card].family === 'PUNCH' && last.link >= 1) out.secondOnChained++; sec = last && st.f[last.p].id === BX ? last : null; }
    }
    if (e.t === 'CONTEST' && sec && e.res === 'FULL') { out.keepFull++; sec.full = true; }
  }
  return out;
}
const sum = (S) => S.map(scan).reduce((a, b) => Object.fromEntries(Object.keys(a).map((k) => [k, a[k] + b[k]])));
const BXP = [[BX, WR], [BX, KB], [BJ, BX], [KB, BX], [BX, BJ], [WR, BX]];
T('B3', 'each fix key holds in the log (v15, the Boxer in every bout, 36 bouts an arm): BX1 no second answer on a chained punch (A2R gives some); BX2 a Read against him adds a link; BX5 a second answer\'s stop never breaks his chain', () => {
  const r = {};
  for (const arm of ['A2R', 'BX1', 'BX2', 'BX5']) r[arm] = sum(bouts(load('v15', armRules(arm)), 36, 'b3', BXP));
  const ok = r.A2R.secondOnChained > 0 && r.BX1.secondOnChained === 0 && r.BX2.feeds > 0 && r.A2R.feeds === 0 && r.BX5.keepBreak === 0 && r.BX5.keepFull > 0 && r.A2R.keepBreak > 0;
  return { ok, msg: Object.entries(r).map(([k, v]) => k + ' second ' + v.second + ' on chained ' + v.secondOnChained + ' feeds ' + v.feeds + ' (Reads v him ' + v.readsVsBoxer + ') second-answer stops ' + v.keepFull + ' chain broken by one ' + v.keepBreak).join('; ') };
});
T('B4', 'never 3 answers a turn, never a second answer without a Read this turn (every arm, v14 + v15, 24 bouts each)', () => {
  const msgs = []; let ok = true;
  for (const base of ['v14', 'v15']) for (const arm of Object.keys(ARMS)) {
    const s = sum(bouts(load(base, armRules(arm)), 24, 'b4'));
    if (s.three || s.noRead || (arm !== 'CTL' && !s.second) || (arm === 'CTL' && s.second)) ok = false;
    msgs.push(base + ' ' + arm + ' ' + s.second + '/' + s.three + '/' + s.noRead);
  }
  return { ok, msg: 'second / three / without a Read: ' + msgs.join(', ') };
});
T('B5', 'the ruling: rulings.json keeps slots 3 and carries answersPerTurn 2 + answer2Read 1 + the chosen fix; the page (applyRulings) and the Godot copy (assets/data/mmaduel_rulings.json) carry the same keys; both rule sets load with them', () => {
  const R = RULINGS.rules, godot = JSON.parse(readFileSync(join(ROOT, 'assets', 'data', 'mmaduel_rulings.json'), 'utf8')).rules;
  const fix = FIX.filter((k) => R[k]);
  const loads = ['v14', 'v15'].map((b) => applyRulings(load(b), RULINGS).rules).every((r) => r.slots === 3 && r.answersPerTurn === 2 && r.answer2Read === 1 && fix.every((k) => r[k] === R[k]));
  const keysOk = Object.keys(R).every((k) => k === 'slots' || RULING_KEYS.includes(k));
  return { ok: R.slots === 3 && R.answersPerTurn === 2 && R.answer2Read === 1 && fix.length > 0 && JSON.stringify(godot) === JSON.stringify(R) && loads && keysOk && RULINGS.why.answersPerTurn,
    msg: 'rulings ' + JSON.stringify(R) + '; Godot copy ' + (JSON.stringify(godot) === JSON.stringify(R) ? 'equal' : 'DIFFERS ' + JSON.stringify(godot)) + '; loads ' + loads };
});
T('B6', 'the page offers exactly what the engine offers at every answer window (both rule sets + the ruling, 24 bouts each), and its counter reads 1 before a Read and 2 after one (ansState)', () => {
  let windows = 0, bad = 0, seconds = 0, before = 0, after = 0, badCount = 0;
  for (const base of ['v14', 'v15']) {
    const C = applyRulings(load(base), RULINGS);
    bouts(C, 24, 'b6', null, (st, d, k, opts) => {
      windows++;
      const eng = [...new Set(opts.map((i) => st.inst[i]))].sort().join(), page = [...new Set(answerOptions(st, d, k).map((i) => st.inst[i]))].sort().join();
      if (eng !== page) bad++;
      const a = ansState(st.rules, st.f[d]);
      if (a.used >= 1) { seconds++; if (a.max !== 2 || !a.earned || a.left !== 1) badCount++; }
      if (st.f[d].a2read) after += a.max === 2 ? 1 : 0; else { before += 1; if (a.max !== 1) badCount++; }
    });
  }
  return { ok: windows > 0 && bad === 0 && badCount === 0 && seconds > 0 && after > 0, msg: windows + ' windows, ' + bad + ' differ; second-answer windows ' + seconds + '; counter 1 before a Read ' + before + ', 2 after ' + after + ', wrong ' + badCount };
});
T('B7', 'the loops end: 40 bouts an arm (v15) end within 24 activations', () => {
  const msgs = []; let ok = true;
  for (const arm of Object.keys(ARMS)) { const S = bouts(load('v15', armRules(arm)), 40, 'b7'); const mx = Math.max(...S.map((s) => s.actNo)); if (mx > 24 || S.some((s) => !s.over)) ok = false; msgs.push(arm + ' ' + mx); }
  return { ok, msg: msgs.join(', ') };
});
void cardOf; void chosen;
let pass = 0;
for (const [id, name, ok, msg] of results) { console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? '  [' + msg + ']' : '')); if (ok) pass++; }
console.log('ANSWER3 CHECK: ' + pass + '/' + results.length);
