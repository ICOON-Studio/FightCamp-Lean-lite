// COMEBACK2 checks: "knockdowns worth more" (owner Q-S294-440), flag-gated keys off by default (comeback2/kd2.mjs).
// Default logs unchanged (v14 / v15 with rulings.json, chance off and on: 48 bouts hash to docs/comeback2/golden_logs.json, cut on
// the branch base before any edit); each arm does what its words say (KDB breath + places, KDR the rattled head + a Read, KDM
// Momentum + a Read, KD3 the standing count); the loops are capped; the bots price the dearer knockdown.
// node proto/mmaduel/engine/check_comeback2.mjs  ->  COMEBACK2 CHECK: x/y
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ENGINE } from './v13/content13.mjs';
import { hashSeed } from './rng.mjs';
import { armRules, armKeys, RULINGS, PARTS } from './comeback2/arms_k2.mjs';
import { engineAt, goldBouts, h, F } from './comeback1/golden_cb.mjs';
import { GOLD_SETS, GOLD } from './comeback2/golden_k2.mjs';
import * as KD2 from './comeback2/kd2.mjs';
import { createMatch, cloneState } from './v12/state.mjs';
import { checkPlan, advance } from './v12/turn.mjs';
import { applyDamage } from './v12/resolve.mjs';
import { harm } from './v12/bots.mjs';
import { cardOf, canPlay } from './v12/odds.mjs';

const M = await engineAt(ENGINE);
const results = [];
const T = (id, name, fn) => { let ok, msg = ''; try { const r = fn(); ok = r === true || (r && r.ok); msg = r && r.msg ? r.msg : ''; } catch (e) { ok = false; msg = 'threw ' + e.message; } results.push([id, name, ok, msg]); };
const load = (base, rules) => (base === 'v15' ? M.loadV15(undefined, rules) : M.loadV14(undefined, rules));
const ev = (s, t) => s.log.filter((e) => e.t === t);
function bouts(base, arm, n, key, wrap = (b) => b) {
  const C = load(base, armRules(arm));
  return Array.from({ length: n }, (_, i) => {
    const seed = hashSeed('k2chk', key, base, arm, i), fa = F[i % 4], fb = F[(i + 1 + (i >> 2)) % 4];
    return M.runMatch(C, fa, fb, wrap(M.makeLookahead(hashSeed(seed, 'a'))), wrap(M.makeLookahead(hashSeed(seed, 'b'))), seed, {}).st;
  });
}
// an attacker that throws the chance (alone, at the head) whenever it is lit, else as LOOKAHEAD (COMEBACK1's eager)
const eager = (bot) => ({ ...bot, commit(st, pi) {
  const cb = st.f[pi].cb;
  if (cb && st.f[pi].basics.includes(cb.iid) && canPlay(st, pi, cardOf(st, cb.iid))) return [{ iid: cb.iid, zone: 'HEAD' }];
  return bot.commit(st, pi);
} });
// a fresh v15 match with the arm's keys, round 1, fighter 0 active
const fresh = (arm, base = 'v15') => createMatch(load(base, armRules(arm)), F[0], F[2], hashSeed('k2unit', arm), {});

T('K1', 'default logs unchanged: v14 / v15 with rulings.json, chance off and on (CBKA): 48 bouts hash to docs/comeback2/golden_logs.json (the base engine)', () => {
  if (!existsSync(GOLD)) return { ok: false, msg: 'no golden file' };
  const g = JSON.parse(readFileSync(GOLD, 'utf8')).logs, bad = [];
  for (const [k, f] of Object.entries(GOLD_SETS(M))) goldBouts(M, f()).forEach((s, i) => { if (h(s.log) !== g[k][i]) bad.push(k + '#' + i); });
  return { ok: !bad.length, msg: bad.length ? 'differ: ' + bad.join(' ') : '48 bouts equal' };
});
T('K2', 'the keys are off on the record: rules_v14.json / rules_v15.json carry no knockdown key; rulings.json LIVE carries none (a TEST set may); CTL = rulings', () => {
  const found = [];
  for (const f of ['rules_v14.json', 'rules_v15.json']) { const j = JSON.parse(readFileSync(join(ENGINE, f), 'utf8')); for (const k of KD2.KEYS) if ((j.rules && k in j.rules) || k in j) found.push(f + ':' + k); }
  for (const k of KD2.KEYS) if (k in RULINGS) found.push('rulings:' + k);
  const s = fresh('CTL');
  return { ok: !found.length && !s.rules.kd2 && JSON.stringify(armRules('CTL')) === JSON.stringify(RULINGS), msg: found.length ? 'found ' + found.join(' ') : 'clean' };
});
T('K3', 'KDB the count costs: the downed man loses 2 breath (not below 0); his next strip fits in 2 places; the turn after, 3 again', () => {
  const s = fresh('B'); s.f[1].sta = 5;
  KD2.knockdown(s, 0, 1);
  if (s.f[1].sta !== 3) return { ok: false, msg: 'breath ' + s.f[1].sta };
  const s2 = fresh('B'); s2.f[1].sta = 1; KD2.knockdown(s2, 0, 1); if (s2.f[1].sta !== 0) return { ok: false, msg: 'below 0' };
  // log check over whole bouts: the downed man's next COMMIT fits in 2 places; the cap is gone after that turn
  let seen = 0, after = 0, bad = [];
  for (const st of bouts('v15', 'B', 40, 'k3')) {
    let pend = -1;
    for (const e of st.log) {
      if (e.t === 'KD_COST') pend = e.p;
      if (e.t === 'COMMIT' && e.p === pend) { const w = e.tells ? e.tells.split(' ').reduce((n, t) => n + +t.slice(2), 0) : 0; if (w > 2) bad.push(w); seen++; pend = -2 - e.p; continue; }
      if (e.t === 'COMMIT' && pend === -2 - e.p) { after++; pend = -1; }
    }
  }
  const s3 = fresh('B'); KD2.knockdown(s3, 1, 0);
  const slotsNow = KD2.slotsOf(s3, 0), other = KD2.slotsOf(s3, 1);
  s3.actNo++; KD2.endTurn(s3, 0);
  return { ok: !bad.length && seen > 0 && slotsNow === 2 && other === 3 && KD2.slotsOf(s3, 0) === 3, msg: seen + ' strips after a knockdown, widest ' + (bad.length ? bad.join(',') : '<= 2') + '; ' + after + ' next turns back to 3' };
});
T('K4', 'KDR rattled for real: a landed head hit on him does +1 until the bell (a 0 hit stays 0, the body is untouched); he loses 1 Read (not below 0); the bell clears it', () => {
  const s = fresh('R'); s.f[1].reads = 2;
  KD2.knockdown(s, 0, 1);
  const ok1 = KD2.headDmg(s, 1, 'HEAD', 3) === 4 && KD2.headDmg(s, 1, 'HEAD', 0) === 0 && KD2.headDmg(s, 1, 'BODY', 3) === 3 && KD2.headDmg(s, 0, 'HEAD', 3) === 3 && s.f[1].reads === 1;
  const s0 = fresh('R'); s0.f[1].reads = 0; KD2.knockdown(s0, 0, 1);
  while (s.round === 1) advance(s);
  const ok2 = KD2.headDmg(s, 1, 'HEAD', 3) === 3 && s0.f[1].reads === 0;
  return { ok: ok1 && ok2, msg: 'during the round ' + ok1 + ', after the bell / floor ' + ok2 };
});
T('K5', 'KDM momentum swings: the scorer +2 Momentum (cap momMax) and +1 Read (cap readsMax); the downed man\'s Momentum goes to 0', () => {
  const s = fresh('M'); s.f[0].mom = 0; s.f[0].reads = 0; s.f[1].mom = 2;
  KD2.knockdown(s, 0, 1);
  const a = s.f[0].mom === Math.min(s.rules.momMax, 2) && s.f[0].reads === 1 && s.f[1].mom === 0;
  const t = fresh('M'); t.f[0].mom = t.rules.momMax; t.f[0].reads = t.rules.readsMax; KD2.knockdown(t, 0, 1);
  return { ok: a && t.f[0].mom === t.rules.momMax && t.f[0].reads === t.rules.readsMax, msg: 'mom ' + s.f[0].mom + ' reads ' + s.f[0].reads + ' downed mom ' + s.f[1].mom + '; caps hold' };
});
T('K6', 'KD3 the standing count: the 3rd knockdown of one man in a round is a TKO (TKO_KD), the 2nd is not; 4 in a bout is a TKO across rounds', () => {
  const s = fresh('T'), hit = () => { s.kd = null; applyDamage(s, 0, 1, 'HEAD', s.rules.kdDamage); };
  s.f[1].head = 99; hit(); const o1 = !s.over; hit(); const o2 = !s.over; hit();
  const r = s.over && s.over.method === 'TKO_KD' && s.over.winner === 0;
  const b = fresh('T'); b.f[1].head = 99;
  const hitB = () => { b.kd = null; applyDamage(b, 0, 1, 'HEAD', b.rules.kdDamage); };
  hitB(); hitB(); while (b.round === 1) advance(b); hitB(); const o3 = !b.over; hitB();
  return { ok: o1 && o2 && r && o3 && b.over && b.over.method === 'TKO_KD', msg: 'round rule ' + r + ', bout rule ' + (b.over && b.over.method) };
});
T('K7', 'the chance pays the cost too: with B+R+M+T+CB and an eager thrower, every CB_KD is followed by its KD_COST (and there are some)', () => {
  let n = 0, bad = 0;
  for (const st of bouts('v15', 'B+R+M+T+CB', 96, 'k7', eager)) st.log.forEach((e, i) => { if (e.t === 'CB_KD') { n++; if (!st.log.slice(i + 1, i + 3).some((x) => x.t === 'KD_COST')) bad++; } });
  return { ok: !bad && n > 0, msg: n + ' chance knockdowns, ' + bad + ' without their cost' };
});
for (const base of ['v14', 'v15']) {
  T('K8' + base, base + ': the loops are capped - every arm part and all together (+CB): 24 bouts each end inside 24 activations, nobody down more than 6, no chance above its cap, every KNOCKDOWN has its KD_COST, a TKO_KD only at 3 in a round / 4 in a bout', () => {
    let nb = 0, kds = 0, bad = [];
    for (const arm of ['B', 'R', 'M', 'T', 'B+R+M+T+CB']) for (const st of bouts(base, arm, 24, 'k8')) {
      nb++;
      if (st.actNo > 24) bad.push(arm + ':act');
      const kd = [0, 0], kr = {};
      for (const e of st.log) {
        if (e.t === 'KNOCKDOWN') { kds++; kd[e.p]++; kr[e.r + ':' + e.p] = (kr[e.r + ':' + e.p] || 0) + 1; }
        if (e.t === 'CB_FIRE' && e.used > 1) bad.push(arm + ':fire');
      }
      if (Math.max(...kd) > 6) bad.push(arm + ':down');
      if (ev(st, 'KNOCKDOWN').length !== ev(st, 'KD_COST').length) bad.push(arm + ':cost');
      if (st.over.method === 'TKO_KD') { const w = st.over.winner; if (!(kd[w] >= 4 || Object.entries(kr).some(([k, v]) => k.endsWith(':' + w) && v >= 3))) bad.push(arm + ':tko'); }
    }
    return { ok: !bad.length, msg: nb + ' bouts, ' + kds + ' knockdowns' + (bad.length ? ' BAD ' + bad.slice(0, 8).join(' ') : '') };
  });
}
T('K9', 'the bots price it: a knockdown weighs 4 today and more with each part (B, R, M, T); a fighter still carrying the cost is worth less', () => {
  const w = {};
  for (const a of ['CTL', 'B', 'R', 'M', 'T', 'B+R+M+T']) { const s = fresh(a); w[a] = s.rules.kd2 ? KD2.kdW(s) : 4; }
  const s = fresh('B+R'); KD2.knockdown(s, 0, 1);
  const ok = w.CTL === 4 && ['B', 'R', 'M', 'T'].every((k) => w[k] > 4) && w['B+R+M+T'] > Math.max(w.B, w.R, w.M, w.T) && KD2.sideCost(s, 1) > 0 && KD2.sideCost(s, 0) === 0;
  // harm() of a big head shot grows with the weight
  const c0 = fresh('CTL'), c1 = fresh('B+R+M+T');
  const big = Object.values(c0.C).find((c) => c.kind === 'STRIKE' && c.zones.includes('HEAD') && c.dmg >= c0.rules.kdDamage);
  const h0 = big ? harm(c0, 0, big, 'HEAD').v : 0, h1 = big ? harm(c1, 0, big, 'HEAD').v : 0;
  return { ok: ok && (!big || h1 > h0), msg: 'weights ' + JSON.stringify(w) + (big ? '; harm of ' + big.id + ' ' + h0.toFixed(2) + ' -> ' + h1.toFixed(2) : '') };
});
T('K10', 'the arms are the words: B / R / M / T / CB are the keys the result names, CTL = the rulings as the page plays today', () => {
  const ok = JSON.stringify(armKeys('B')) === JSON.stringify({ kdBreath: 2, kdPlaces: 2 }) && JSON.stringify(armKeys('R')) === JSON.stringify({ kdRattle: 1, kdReadLoss: 1 })
    && JSON.stringify(armKeys('M')) === JSON.stringify({ kdMomGain: 2, kdReadGain: 1, kdMomWipe: 1 }) && JSON.stringify(armKeys('T')) === JSON.stringify({ kdTkoRound: 3, kdTkoBout: 4 })
    && armKeys('CB').comeback === 'kd' && armKeys('CB').comebackBehind === 9 && RULINGS.slots === 3 && RULINGS.answersPerTurn === 2;
  return { ok, msg: Object.keys(PARTS).join(',') };
});
T('K11', 'the TEST set the page and the game offer (engine/kd_test.json, TEST 1.5kd) = rules_v15 + rulings + the measured arm B+R+M, key for key; LIVE (rulings) carries none of it', () => {
  const kd = JSON.parse(readFileSync(join(ENGINE, 'kd_test.json'), 'utf8'));
  const want = armKeys('B+R+M'), got = kd.rules;
  const same = JSON.stringify(Object.keys(want).sort().map((k) => [k, want[k]])) === JSON.stringify(Object.keys(got).sort().map((k) => [k, got[k]]));
  return { ok: same && kd.base === 'v15' && !Object.keys(got).some((k) => k in RULINGS), msg: JSON.stringify(got) };
});
for (const [id, name, ok, msg] of results) console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? ' - ' + msg : ''));
const pass = results.filter((r) => r[2]).length;
console.log('COMEBACK2 CHECK: ' + pass + '/' + results.length);
process.exitCode = pass === results.length ? 0 : 1;
