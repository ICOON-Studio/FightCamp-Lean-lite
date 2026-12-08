// COMEBACK1 checks: the comeback rule (off by default) and its arms. Default logs are unchanged (12 bouts each of v14 and v15 with
// slots 3 hash to docs/comeback1/golden_logs.json, cut on the branch base before any COMEBACK1 edit); the chance is armed exactly
// while he is behind by the threshold; it fires at most comebackUses times; an answer that does not FAIL (a cover, a Read + a
// fitting answer) still stops the knockdown - the chance is never unanswerable; the bots know it.
// node proto/mmaduel/engine/check_comeback.mjs  ->  COMEBACK1 CHECK: x/y
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ENGINE } from './v13/content13.mjs';
import { hashSeed } from './rng.mjs';
import { ARMS, armRules, TA, TB } from './comeback1/arms_cb.mjs';
import { engineAt, goldBouts, SETS, h, F } from './comeback1/golden_cb.mjs';
import * as CB from './comeback1/cb.mjs';
import { createMatch } from './v12/state.mjs';
import { belief, harm, prevented, tellDefender } from './v12/bots.mjs';
import { cardOf, canPlay } from './v12/odds.mjs';

const GOLD = join(ENGINE, '..', '..', '..', 'docs', 'comeback1', 'golden_logs.json');
const M = await engineAt(ENGINE);
const results = [];
const T = (id, name, fn) => { let ok, msg = ''; try { const r = fn(); ok = r === true || (r && r.ok); msg = r && r.msg ? r.msg : ''; } catch (e) { ok = false; msg = 'threw ' + e.message; } results.push([id, name, ok, msg]); };
const load = (base, rules) => (base === 'v15' ? M.loadV15(undefined, rules) : M.loadV14(undefined, rules));
const ev = (s, t) => s.log.filter((e) => e.t === t);
// whole bouts; wrap = (bot, side) -> controller
function bouts(base, rules, n, key, wrap = (b) => b) {
  const C = load(base, rules);
  return Array.from({ length: n }, (_, i) => {
    const seed = hashSeed('cbchk', key, base, i), fa = F[i % 4], fb = F[(i + 1 + (i >> 2)) % 4];
    return M.runMatch(C, fa, fb, wrap(M.makeLookahead(hashSeed(seed, 'a')), 0), wrap(M.makeLookahead(hashSeed(seed, 'b')), 1), seed, {}).st;
  });
}
// an attacker that plays the chance (alone, at the head) whenever it can, else as LOOKAHEAD
const eager = (bot) => ({ ...bot, commit(st, pi) {
  const cb = st.f[pi].cb;
  if (cb && st.f[pi].basics.includes(cb.iid) && canPlay(st, pi, cardOf(st, cb.iid))) return [{ iid: cb.iid, zone: 'HEAD' }];
  return bot.commit(st, pi);
} });

T('C1', 'default logs unchanged: 12 bouts each of v14 and v15 with slots 3 hash to docs/comeback1/golden_logs.json (the base engine); comebackBehind / comebackUses set without comeback give the same 24 logs', () => {
  if (!existsSync(GOLD)) return { ok: false, msg: 'no golden file' };
  const g = JSON.parse(readFileSync(GOLD, 'utf8')).logs, bad = [];
  for (const [k, f] of Object.entries(SETS(M))) goldBouts(M, f()).forEach((s, i) => { if (h(s.log) !== g[k][i]) bad.push(k + '#' + i); });
  for (const [k, f] of Object.entries(SETS(M, { comebackBehind: 3, comebackUses: 2 }))) goldBouts(M, f()).forEach((s, i) => { if (h(s.log) !== g[k][i]) bad.push(k + '#' + i + '(keys)'); });
  return { ok: !bad.length, msg: bad.length ? 'differ: ' + bad.join(' ') : '48 bouts equal (24 default + 24 with the other keys set)' };
});
T('C2', 'the flags are off by default: rules_v14.json / rules_v15.json / rulings.json carry no COMEBACK1 key; CTL adds only slots 3', () => {
  const keys = ['comeback', 'comebackBehind', 'comebackUses'];
  const files = ['rules_v14.json', 'rules_v15.json', 'rulings.json'].map((f) => JSON.parse(readFileSync(join(ENGINE, f), 'utf8')));
  const found = files.flatMap((j, i) => keys.filter((k) => (j.rules && k in j.rules) || k in j).map((k) => i + ':' + k));
  return { ok: !found.length && JSON.stringify(armRules('CTL')) === '{"slots":3}' && Object.keys(ARMS).join() === 'CTL,CBKA,CBKB,CBKU', msg: found.length ? 'found ' + found.join(' ') : 'clean; arms ' + Object.keys(ARMS).join(',') + ' (A ' + TA + ', B ' + TB + ' points)' };
});
for (const base of ['v14', 'v15']) {
  T('C3' + base, base + ': armed exactly while behind - at every commit of 24 bouts each of CBKA, CBKB and CBKU, his flag = (not used up and behind by the rule); every CB_ARM was behind; the card is offered only while armed', () => {
    let commits = 0, armed = 0, bad = [];
    for (const arm of ['CBKA', 'CBKB', 'CBKU']) {
      const R = armRules(arm);
      const wrap = (bot) => ({ ...bot, commit(st, pi) {
        commits++;
        const cb = st.f[pi].cb, want = cb.used < CB.uses(st) && CB.behind(st, pi), inB = st.f[pi].basics.includes(cb.iid);
        if (cb.armed !== want || inB !== want) bad.push(arm + ' act' + st.actNo);
        if (cb.armed) armed++;
        return bot.commit(st, pi);
      } });
      for (const s of bouts(base, R, 24, 'c3' + arm, wrap)) for (const e of ev(s, 'CB_ARM')) {
        if (R.comeback === 'kd' && e.gap < R.comebackBehind) bad.push(arm + ' gap' + e.gap);
        if (R.comeback === 'unlock' && !(e.hp[0] <= 0.5 * s.rules.head || e.hp[1] <= 0.5 * s.rules.body || e.hp[2] <= 0.5 * s.rules.legs)) bad.push(arm + ' hp' + e.hp);
      }
    }
    return { ok: !bad.length && armed > 0, msg: bad.length ? bad.slice(0, 6).join(' ') : commits + ' commits, ' + armed + ' with the chance lit' };
  });
  T('C4' + base, base + ': fires at most comebackUses - an eager attacker (plays it whenever he can), 24 bouts each of CBKA and CBKU at uses 1 and of CBKA at uses 2: never above the cap, uses 2 reaches 2', () => {
    let worst1 = 0, worst2 = 0, fires = 0;
    for (const arm of ['CBKA', 'CBKU']) for (const s of bouts(base, armRules(arm), 24, 'c4' + arm, eager)) for (const p of [0, 1]) { const n = ev(s, 'CB_FIRE').filter((e) => e.p === p).length; fires += n; worst1 = Math.max(worst1, n); }
    for (const s of bouts(base, { ...armRules('CBKA'), comebackUses: 2 }, 24, 'c4u2', eager)) for (const p of [0, 1]) worst2 = Math.max(worst2, ev(s, 'CB_FIRE').filter((e) => e.p === p).length);
    return { ok: worst1 === 1 && worst2 === 2, msg: 'uses 1: most ' + worst1 + ' (' + fires + ' fired); uses 2: most ' + worst2 };
  });
  T('C5' + base, base + ': never unanswerable - an eager attacker v a defender who Reads the chance and answers it when he can, and v LOOKAHEAD: every chance answered without a FAIL made no knockdown; every unanswered or FAILED one that hit made one; Read + a fitting specialist is a sure stop', () => {
    let covered = 0, coveredKd = 0, open = 0, openKd = 0, readStop = 0, readNotFull = 0;
    const reader = (bot) => ({ ...bot,
      read(st, d, k) { const c = st.plan.cards[k]; return CB.isCb(cardOf(st, c.iid)) && !c.revealed && st.f[d].reads > 0 ? c.start : bot.read(st, d, k); },
      react(st, d, k, opts) { const c = st.plan.cards[k]; if (!CB.isCb(cardOf(st, c.iid))) return bot.react(st, d, k, opts); const spec = opts.find((x) => !cardOf(st, x).basic && cardOf(st, x).kind === 'REACTION' && cardOf(st, x).response_tags.includes('HIGH_PUNCH')); return spec ?? opts[0] ?? null; } });
    const both = (bot, side) => (side === 0 ? eager(bot) : reader(bot));
    const runs = [...bouts(base, armRules('CBKA'), 32, 'c5r', both), ...bouts(base, armRules('CBKA'), 32, 'c5l', (b, s) => (s === 0 ? eager(b) : b))];
    for (const s of runs) {
      const L = s.log;
      for (let i = 0; i < L.length; i++) {
        if (L[i].t !== 'CB_FIRE') continue;
        const p = L[i].p; let j = i + 2; // i + 1 is the chance's own SLOT line
        if (L[i + 1].t !== 'SLOT') { open = -999; break; }
        let react = null, res = null, read = false, miss = false, kd = false, guard = false;
        for (; j < L.length && L[j].t !== 'SLOT' && L[j].t !== 'END' && L[j].t !== 'OVER'; j++) {
          const e = L[j];
          if (e.t === 'REACT' && e.p !== p) { react = e; read = !!e.read; }
          if (e.t === 'CONTEST') res = e.res;
          if (e.t === 'GUARD_SET') guard = true;
          if (e.t === 'MISS') miss = true;
          if (e.t === 'KNOCKDOWN' && e.p === p) kd = true;
        }
        if (react && (res === 'FULL' || res === 'PARTIAL' || guard)) { covered++; if (L.slice(i, j).some((e) => e.t === 'CB_KD')) coveredKd++; if (read && !react.card.startsWith('basic') && react.card !== 'guard') { if (res === 'FULL') readStop++; else readNotFull++; } }
        else if (!miss && !L.slice(i, j).some((e) => e.t === 'OVER')) { open++; if (kd) openKd++; }
      }
    }
    return { ok: covered > 0 && coveredKd === 0 && open > 0 && openKd === open && readStop > 0 && readNotFull === 0, msg: 'covered ' + covered + ' (knockdowns ' + coveredKd + '), open and hit ' + open + ' (knockdowns ' + openKd + '), Read + specialist: ' + readStop + ' sure stops, ' + readNotFull + ' not' };
  });
}
T('C6', 'the bots know it: a lit chance is in the defender\'s belief over a hidden attack and its knockdown is priced (harm, prevented by any answer that does not FAIL); the blind defender keeps its answer for the last attack; the trailing LOOKAHEAD plays it', () => {
  const C = load('v15', armRules('CBKA')), st = createMatch(C, F[0], F[2], 7);
  st.log = null; st.f[0].head -= 6; st.f[0].body -= 4;
  CB.turnStart(st, 0);
  const B = belief(st, 0, { tell: 'ATTACK', timing: null }, st.decks[0]), inB = B.some((b) => b.c.id === CB.ID.kd);
  const c = st.C[CB.ID.kd], hk = harm(st, 0, c, 'HEAD'), cross = harm(st, 0, st.C.cross, 'HEAD');
  const cover = st.f[1].basics.map((i) => cardOf(st, i)).find((x) => x.id === 'basic_cover');
  const pv = prevented(st, 0, cover, c, 'HEAD');
  st.plan = { pi: 0, cards: [{ iid: 0, start: 0, width: 1, tell: 'ATTACK', timing: 'FAST', revealed: false }, { iid: st.f[0].cb.iid, start: 1, width: 2, tell: 'ATTACK', timing: 'SLOW', revealed: false }] };
  const td = tellDefender(), opts = st.f[1].basics.filter((i) => cardOf(st, i).kind === 'REACTION');
  const first = td.react(st, 1, 0, opts), last = td.react(st, 1, 1, opts);
  const fired = bouts('v15', armRules('CBKA'), 24, 'c6').reduce((n, s) => n + ev(s, 'CB_FIRE').length, 0);
  const ok = st.f[0].cb.armed && inB && hk.kv > 0 && hk.v > cross.v && pv >= hk.kv * 0.3 && first == null && last != null && fired > 0;
  return { ok, msg: 'armed ' + st.f[0].cb.armed + ', in belief ' + inB + ', harm ' + hk.v.toFixed(2) + ' (knockdown ' + (hk.kv || 0).toFixed(2) + ') v cross ' + cross.v.toFixed(2) + ', Basic Cover prevents ' + pv.toFixed(2) + ', blind answer first/last ' + (first != null) + '/' + (last != null) + ', LOOKAHEAD fired ' + fired + ' in 24 bouts' };
});
T('C7', 'CBKU (unlock) never makes a knockdown of its own and Last Stand is the card it lights', () => {
  let fires = 0, cbkd = 0, other = 0;
  for (const s of bouts('v15', armRules('CBKU'), 24, 'c7', eager)) { cbkd += ev(s, 'CB_KD').length; for (const e of ev(s, 'CB_FIRE')) { fires++; if (e.card !== CB.ID.unlock) other++; } }
  return { ok: fires > 0 && cbkd === 0 && other === 0, msg: fires + ' fired, ' + cbkd + ' chance knockdowns' };
});

let pass = 0;
for (const [id, name, ok, msg] of results) { if (ok) pass++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? ' -- ' + msg : '')); }
console.log('COMEBACK1 CHECK: ' + pass + '/' + results.length);
process.exit(pass === results.length ? 0 : 1);
