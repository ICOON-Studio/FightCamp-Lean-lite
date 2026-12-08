// ANSWER2 checks: answersPerTurn (default 1 = today) and its arms. Default logs are unchanged (12 bouts each of v14 and v15 with
// slots 3 hash to docs/answer2/golden_logs.json, cut on the branch base before any ANSWER2 edit); a second answer is offered
// only while a token is left; each arm's limit holds; a Read + a fitting specialist stays a sure stop with two answers.
// node proto/mmaduel/engine/check_answer2.mjs  ->  ANSWER2 CHECK: x/y
// (--golden <engine dir of the base tree> writes the golden file; only from an untouched copy of the base engine)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { ENGINE } from './v13/content13.mjs';
import { hashSeed } from './rng.mjs';
import { ARMS, armRules } from './answer2/arms_a2.mjs';
import { a2Fields } from './answer2/stats_a2.mjs';

const BX = 'fighter_pressure_boxer', KB = 'fighter_kickboxer', WR = 'fighter_chain_wrestler', BJ = 'fighter_bjj_technician', F = [BX, KB, WR, BJ];
const GOLD = join(ENGINE, '..', '..', '..', 'docs', 'answer2', 'golden_logs.json');
const h = (x) => createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 16);
async function engineAt(dir) {
  const u = (p) => pathToFileURL(join(dir, p)).href;
  const [turn, bots, c14, c15] = await Promise.all([import(u('v12/turn.mjs')), import(u('v12/bots.mjs')), import(u('v14/content14.mjs')), import(u('v15/content15.mjs'))]);
  return { runMatch: turn.runMatch, makeLookahead: bots.makeLookahead, makeGreedy: bots.makeGreedy, loadV14: c14.loadV14, loadV15: c15.loadV15 };
}
// 12 bouts per ruleset with the owner's slots 3: LOOKAHEAD v LOOKAHEAD (8) and LOOKAHEAD v GREEDY (4), every pairing kind
function bouts(M, C, n = 12) {
  return Array.from({ length: n }, (_, i) => {
    const seed = hashSeed('answer2gold', i), fa = F[i % 4], fb = F[(i >> 2) % 4];
    const b = i < 8 ? M.makeLookahead(hashSeed(seed, 'b')) : M.makeGreedy();
    return M.runMatch(C, fa, fb, M.makeLookahead(hashSeed(seed, 'a')), b, seed, {}).st;
  });
}
const SETS = (M, over = {}) => ({ v14: () => M.loadV14(undefined, { slots: 3, ...over }), v15: () => M.loadV15(undefined, { slots: 3, ...over }) });

if (process.argv.includes('--golden')) {
  const dir = resolve(process.argv[process.argv.indexOf('--golden') + 1]);
  const M = await engineAt(dir), out = { engine: dir, note: 'sha256 (16 hex) of each bout log, 12 bouts per ruleset with slots 3, check_answer2.mjs bouts(); cut from the base engine (origin/main at 88f0722c0) before any ANSWER2 edit', logs: {} };
  for (const [k, f] of Object.entries(SETS(M))) out.logs[k] = bouts(M, f()).map((s) => h(s.log));
  writeFileSync(GOLD, JSON.stringify(out, null, 1) + '\n');
  console.log('wrote', GOLD);
  process.exit(0);
}

const M = await engineAt(ENGINE);
const results = [];
const T = (id, name, fn) => { let ok, msg = ''; try { const r = fn(); ok = r === true || (r && r.ok); msg = r && r.msg ? r.msg : ''; } catch (e) { ok = false; msg = 'threw ' + e.message; } results.push([id, name, ok, msg]); };
// whole bouts on an arm; the controller wraps LOOKAHEAD and records what the engine offered at each answer window
function armBouts(base, arm, n, eager = false) {
  const C = base === 'v15' ? M.loadV15(undefined, armRules(arm)) : M.loadV14(undefined, armRules(arm));
  const offers = [];
  return Array.from({ length: n }, (_, i) => {
    const seed = hashSeed('answer2chk', base, arm, i), fa = F[i % 4], fb = F[(i + 1 + (i >> 2)) % 4];
    const wrap = (bot) => ({ ...bot, react: (st, d, k, opts) => {
      offers.push({ token: st.f[d].token, used: st.f[d].a2n || 0, sta: st.f[d].sta, a2read: !!st.f[d].a2read, opts: opts.map((x) => st.inst[x]) });
      if (eager) return opts[0];
      return bot.react(st, d, k, opts);
    } });
    const st = M.runMatch(C, fa, fb, wrap(M.makeLookahead(hashSeed(seed, 'a'))), wrap(M.makeLookahead(hashSeed(seed, 'b'))), seed, {}).st;
    st.offers = offers.splice(0);
    return st;
  });
}
const ev = (s, t) => s.log.filter((e) => e.t === t);

T('A1', 'default logs unchanged: 12 bouts each of v14 and v15 with slots 3 hash to docs/answer2/golden_logs.json (the base engine); answersPerTurn 1 written out gives the same 24 logs', () => {
  if (!existsSync(GOLD)) return { ok: false, msg: 'no golden file' };
  const g = JSON.parse(readFileSync(GOLD, 'utf8')).logs, bad = [];
  for (const [k, f] of Object.entries(SETS(M))) bouts(M, f()).forEach((s, i) => { if (h(s.log) !== g[k][i]) bad.push(k + '#' + i); });
  for (const [k, f] of Object.entries(SETS(M, { answersPerTurn: 1, answer2Cost: 1, answer2Basic: 1, answer2Read: 1 }))) bouts(M, f()).forEach((s, i) => { if (h(s.log) !== g[k][i]) bad.push(k + '#' + i + '(apt1)'); });
  return { ok: !bad.length, msg: bad.length ? 'differ: ' + bad.join(' ') : '48 bouts equal (24 default + 24 with answersPerTurn 1 and the other keys set)' };
});
T('A2', 'the flags are off by default: rules_v14.json / rules_v15.json / rulings.json carry no ANSWER2 key; CTL adds only slots 3', () => {
  const keys = ['answersPerTurn', 'answer2Cost', 'answer2Basic', 'answer2Read'];
  const files = ['rules_v14.json', 'rules_v15.json', 'rulings.json'].map((f) => JSON.parse(readFileSync(join(ENGINE, f), 'utf8')));
  const found = files.flatMap((j, i) => keys.filter((k) => (j.rules && k in j.rules) || k in j).map((k) => i + ':' + k));
  return { ok: !found.length && JSON.stringify(armRules('CTL')) === '{"slots":3}' && Object.keys(ARMS).join() === 'CTL,A2,A2B1,A2BC,A2R', msg: found.length ? 'found ' + found.join(' ') : 'clean; arms ' + Object.keys(ARMS).join(',') };
});
for (const base of ['v14', 'v15']) {
  T('A3' + base, base + ': an answer is offered only while a token is left: eager answering (every offer taken), 24 bouts each of CTL and A2: CTL never more than 1 a turn, A2 never more than 2, every offer had a token, A2 reaches 2', () => {
    const msgs = []; let ok = true;
    for (const arm of ['CTL', 'A2']) {
      const cap = arm === 'CTL' ? 1 : 2, S = armBouts(base, arm, 24, true);
      let maxN = 0, offers = 0, badOffer = 0, two = 0, refused = 0;
      for (const s of S) {
        const a = a2Fields(s); maxN = Math.max(maxN, a.maxN); two += a.ansHist[0][2] + a.ansHist[1][2];
        for (const o of s.offers) { offers++; if (o.token <= 0 || o.used >= cap) badOffer++; }
        refused += ev(s, 'RXOPP').filter((e) => !e.token).length;
      }
      if (maxN > cap || badOffer || (cap === 2 && !two)) ok = false;
      msgs.push(arm + ': most a turn ' + maxN + ', offers ' + offers + ' (no token ' + badOffer + '), turns with 2 answers ' + two + ', attacks after the tokens ran out ' + refused);
    }
    return { ok, msg: msgs.join('; ') };
  });
}
T('A4', 'each arm\'s limit (v14, eager, 24 bouts each): A2BC offers only Basic Cover second; A2R offers a second only after his Read this turn; A2B1 offers a second only with 1 breath and takes it', () => {
  const r = {};
  for (const arm of ['A2BC', 'A2R', 'A2B1']) {
    const S = armBouts('v14', arm, 24, true);
    const sec = S.flatMap((s) => s.offers.filter((o) => o.used >= 1));
    let dropN = 0;
    for (const s of S) ev(s, 'REACT').forEach((e) => { if (e.n === 2) dropN++; });
    r[arm] = { sec: sec.length, bad: sec.filter((o) => arm === 'A2BC' ? o.opts.some((x) => x !== 'basic_cover') : arm === 'A2R' ? !o.a2read : o.sta < 1).length, taken: dropN };
  }
  const S = armBouts('v14', 'A2B1', 24, true);
  let costOk = 0, costBad = 0;
  for (const s of S) { let prev = null; for (const e of s.log) { if (e.t === 'REACT' && e.n === 2) { if (prev != null && e.sta === prev - 1) costOk++; else costBad++; } if (e.t === 'REACT' && e.n === 1) prev = e.sta; if (e.t === 'START') prev = null; } }
  const ok = Object.values(r).every((x) => x.sec > 0 && x.bad === 0 && x.taken > 0) && costBad === 0 && costOk > 0;
  return { ok, msg: Object.entries(r).map(([k, v]) => k + ' second offers ' + v.sec + ' (out of rule ' + v.bad + '), taken ' + v.taken).join('; ') + '; A2B1 breath: ' + costOk + ' seconds paid 1 (no other breath between the two answers), ' + costBad + ' not' };
});
T('A5', 'a Read still makes a fitting specialist a sure stop with two answers (A2, v14 + v15, 48 bouts each): every Read + fitting specialist answer is FULL, first answer or second', () => {
  let n = 0, bad = 0, onSecond = 0;
  for (const base of ['v14', 'v15']) for (const s of armBouts(base, 'A2', 48)) {
    const L = s.log;
    for (let i = 0; i < L.length; i++) {
      const e = L[i];
      if (e.t !== 'REACT' || !e.read || s.C[e.card].basic) continue;
      const c = L.slice(i + 1, i + 6).find((x) => x.t === 'CONTEST');
      if (!c || !c.fit) continue;
      n++; if (e.n === 2) onSecond++;
      if (c.res !== 'FULL') bad++;
    }
  }
  return { ok: n > 0 && bad === 0, msg: n + ' Read + fitting specialist answers (' + onSecond + ' of them the second answer), ' + bad + ' not FULL' };
});
T('A6', 'the bots use a second answer when they hold one: LOOKAHEAD and GREEDY (the blind defender) give second answers on A2, none on CTL (v14, 24 bouts LOOKAHEAD v GREEDY each)', () => {
  const run = (arm) => {
    const C = M.loadV14(undefined, armRules(arm)); let sec = [0, 0];
    for (let i = 0; i < 24; i++) { const seed = hashSeed('a2bots', arm, i); const s = M.runMatch(C, F[i % 4], F[(i + 2) % 4], M.makeLookahead(hashSeed(seed, 'a')), M.makeGreedy(), seed, {}).st; const a = a2Fields(s); sec = [sec[0] + a.second[0], sec[1] + a.second[1]]; }
    return sec;
  };
  const a = run('A2'), c = run('CTL');
  return { ok: a[0] > 0 && a[1] > 0 && c[0] === 0 && c[1] === 0, msg: 'A2 second answers LOOKAHEAD ' + a[0] + ', GREEDY ' + a[1] + '; CTL ' + c.join('/') };
});
T('A7', 'the loops end: 40 bouts on each arm (v14, LOOKAHEAD v LOOKAHEAD) end within 24 activations, never more answers in a turn than the arm\'s tokens', () => {
  const msgs = []; let ok = true;
  for (const arm of Object.keys(ARMS)) {
    const cap = ARMS[arm].answersPerTurn || 1, S = armBouts('v14', arm, 40);
    const maxAct = Math.max(...S.map((s) => s.actNo)), maxN = Math.max(...S.map((s) => a2Fields(s).maxN));
    if (maxAct > 24 || maxN > cap || S.some((s) => !s.over)) ok = false;
    msgs.push(arm + ' act<=' + maxAct + ' n<=' + maxN);
  }
  return { ok, msg: msgs.join(', ') };
});

let pass = 0;
for (const [id, name, ok, msg] of results) { console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? '  [' + msg + ']' : '')); if (ok) pass++; }
console.log('ANSWER2 CHECK: ' + pass + '/' + results.length);
