// LOCK2 boxing probe (S603): the cup's round 2 - the sticky lead, stacked crits, the tired man's defence, the judges - on a scratch copy of
// proto/twohands/core (git archive of 61b62c15a + the LOCK2 switches; every new switch 0 = today). Pattern: tools/lock1a/lock1a_probe.mjs.
//   node lock2_probe.mjs [n=20] [seed=1] [tune=k:v,...] [runs=one,two@one,fxHigh@one,...] [out=file.jsonl] [name=label]
//   node lock2_probe.mjs n=20 seed=1 only=identity      (one-rep trial: the scratch copy with every switch 0 against the live core, log hash)
// Population: the three pool men - Silk (out-boxer), Iron (pressure), Ghost (counter): different numbers, cards and plans - in all six ordered
// pairings, n bouts each (n=20 -> 120 bouts a seed), corners alternate; never two identical fighters. "X@Y" = habit X against Y (default one).
import os from 'node:os'; try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch {}
import fs from 'node:fs';
import crypto from 'node:crypto';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url));
const CORE = process.env.LOCK2_CORE || 'E:/FightCamp/wt_tmp/lock2/proto/twohands/core';
const LIVE = path.resolve(here, '../../core');
const load = async (dir) => ({ ...(await import(pathToFileURL(path.join(dir, 'fight4_rules.mjs')).href)), ...(await import(pathToFileURL(path.join(dir, 'fight4_bots.mjs')).href)) });
const M = await load(CORE);
const { newGame, setLead, setAnswer, react, answers, POOL, CARDS, TUNE, rngOf, BOT, oddsBot, plansOf } = M;
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const setTune = (s) => { for (const kv of (s || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) BOT[k.slice(4)] = +v; else { if (!(k in TUNE)) throw new Error('no switch ' + k); TUNE[k] = +v; } } };
setTune(arg.tune);
const n = +(arg.n || 20), seed = +(arg.seed || 1), ids = Object.keys(POOL), t0 = Date.now();
const one = oddsBot(1), two = oddsBot(2);
const fixedLead = (combo) => ({ ...one, lead: (G, r) => { const P = plansOf(G).filter((p) => !p.feint && !p.guard); for (const c of [combo, combo.slice(0, 2), combo.slice(0, 1)]) { const q = P.filter((p) => p.combo.join() === c.join()); if (q.length) return q.find((p) => (p.step || 'none') === 'none') || q[0]; } return one.lead(G, r); } });
const HAB = {
  one, two,
  clAll: { ...one, answer: (G, r) => answers(G).find((a) => a.t === 'clinch') || one.answer(G, r) },
  clSmart: { ...one, answer: (G, r) => { const f = G.f[1 - G.cur.k]; if (G.cur.combo.length >= 2 && (f.clR || 0) < TUNE.holdWarn - 1) { const a = answers(G).find((x) => x.t === 'clinch'); if (a) return a; } return one.answer(G, r); } },
  ...Object.fromEntries([['fxHigh', (a) => a.t === 'block' && a.zone === 'head'], ['fxLow', (a) => a.t === 'block' && a.zone === 'body'], ['fxFirst', (a, G) => a.t === 'block' && a.zone === CARDS[G.cur.combo[0]].zone], ['fxRead', (a, G) => a.t === (CARDS[G.cur.combo[0]].line === 'straight' ? 'slip' : CARDS[G.cur.combo[0]].line === 'hook' ? 'roll' : 'x')], ['fxBack', (a) => a.t === 'back'], ['fxNone', (a) => a.t === 'none']].map(([k, want]) => [k, { ...one, answer: (G, r) => answers(G).find((x) => want(x, G)) || one.answer(G, r) }])),
  ...Object.fromEntries([['opBJH', ['bjab', 'hook']], ['opJC', ['jab', 'cross']], ['opJH', ['jab', 'hook']], ['opBJC', ['bjab', 'cross']], ['opCH', ['cross', 'hook']], ['opJCH', ['jab', 'cross', 'hook']]].map(([k, c]) => [k, fixedLead(c)])),
};
function bout(Mx, a, b, s, bots, A) { const G = Mx.newGame(a, b, s), r = [Mx.rngOf(s * 7 + 3), Mx.rngOf(s * 11 + 5)]; let g = 0;
  while (!G.over && g++ < 4000) {
    if (G.phase === 'lead') { for (const kk of [0, 1]) { A.stN = (A.stN || 0) + 1; if (G.f[kk].st <= 1) A.st1 = (A.st1 || 0) + 1; } Mx.setLead(G, bots[G.lead].lead(G, r[G.lead])); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; if (G.f[o].st <= 1) A.ansT1 = (A.ansT1 || 0) + 1; Mx.setAnswer(G, bots[o].answer(G, r[o])); }
    else if (G.phase === 'react') Mx.react(G, bots[G.win.who].react(G, r[G.win.who]));
    else throw new Error('phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end'); for (const [k, v] of Object.entries(G.stats)) A[k] = (A[k] || 0) + v; A.rounds = (A.rounds || 0) + G.round;
  // the lead: why it was kept / passed; the longest run one man led in a round
  for (const e of G.log) if (e.lead !== undefined && e.why) { const kk = (e.lead === e.lk ? 'keep: ' : 'pass: ') + e.why.replace(/\d+ in a row/, 'N in a row'); A['why_' + kk] = (A['why_' + kk] || 0) + 1; }
  { let run = 0, best = 0, last = -1, rd = 1; for (const e of G.log) { if (e.round) { best = Math.max(best, run); A.runMax = (A.runMax || 0) + best; A.runRounds = (A.runRounds || 0) + 1; run = 0; best = 0; last = -1; continue; } if (e.lead !== undefined && e.lk !== undefined) { run = e.lk === last ? run + 1 : 1; last = e.lk; best = Math.max(best, run); } } }
  // the judges: rounds where the damage differed - did the man who dealt more win the round?
  for (const R of G.rStat || []) { if (R.d[0] === R.d[1]) continue; const m = R.d[0] > R.d[1] ? 0 : 1; A.jR = (A.jR || 0) + 1; if (R.w === m) A.jDmgWin = (A.jDmgWin || 0) + 1; else if (R.w === 1 - m) A.jDmgLose = (A.jDmgLose || 0) + 1; if (R.w === 1 - m && R.kd[0] === R.kd[1]) A.jDmgLoseNoKd = (A.jDmgLoseNoKd || 0) + 1; }
  return G; }
const lastPunch = (G) => { for (let i = G.log.length - 1; i >= 0; i--) if (G.log[i].p) return G.log[i]; return null; };
function run(name, botsFor) { const W = {}, PR = {}, PE = {}, A = {}; let bouts = 0, early = 0, hw = 0, critEnd = 0, kdJudge = 0, i = 0;
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, k = j % 2, G = bout(M, a, b, s, botsFor(k), A); bouts++; const ea = !G.how.startsWith('the judges');
    const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q;
    if (ea) { early++; PE[key] = (PE[key] || 0) + 1; const lp = lastPunch(G); if (lp && lp.res === 'crit') critEnd++; }
    else if (G.winner >= 0 && G.kds[G.winner] > G.kds[1 - G.winner]) kdJudge++;
    for (const [kk, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === kk ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
    PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++;
    hw += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; } }
  const ansT = Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).reduce((t, x) => t + x[1], 0);
  return { name, cfg: arg.name || '-', tune: arg.tune || '-', seed, bouts, W, PR, PE, early, hw, critEnd, kdJudge, ansT,
    ans: Object.fromEntries(Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).map(([k2, v]) => [k2.slice(4), v])),
    why: Object.fromEntries(Object.entries(A).filter(([k2]) => k2.startsWith('why_')).map(([k2, v]) => [k2.slice(4), v])),
    c: Object.fromEntries(['stN', 'st1', 'ansT1', 'exch', 'rounds', 'kd', 'clinch', 'leadChange', 'runMax', 'runRounds', 'jR', 'jDmgWin', 'jDmgLose', 'jDmgLoseNoKd', 'critA', 'crit' ].map((x) => [x, A[x] || 0])) }; }
const rowOf = (R) => { const [h, v] = R.split('@'), H = HAB[h], V = HAB[v || 'one']; if (!H || !V) throw new Error('row ' + R); return !v ? () => [H, H] : (k) => (k ? [V, H] : [H, V]); };
if (arg.only === 'identity') {   // one pairing, n bouts, level-1 both: the scratch copy (switches 0) against the live core - the same log, line for line
  const L = await load(LIVE); const h = [crypto.createHash('sha1'), crypto.createHash('sha1')]; let lines = 0;
  for (let j = 0; j < n; j++) { const s = seed * 1000 + j; const Gs = [M, L].map((Mx) => { const b1 = Mx.oddsBot(1); return bout(Mx, 'silk', 'iron', s, [b1, b1], {}); });
    Gs.forEach((G, x) => { for (const e of G.log) h[x].update(e.t + '\n'); }); lines += Gs[1].log.length;
    if (Gs[0].log.length !== Gs[1].log.length || Gs[0].winner !== Gs[1].winner) console.log('DIFF bout ' + j + ': scratch ' + Gs[0].log.length + ' lines / winner ' + Gs[0].winner + ', live ' + Gs[1].log.length + ' / ' + Gs[1].winner); }
  const [a, b] = h.map((x) => x.digest('hex').slice(0, 16));
  console.log('LOCK2 IDENTITY silk v iron, n=' + n + ', seed=' + seed + ', ' + lines + ' log lines: scratch ' + a + ' live ' + b + ' -> ' + (a === b ? 'SAME' : 'DIFFERENT'));
} else {
  const out = [];
  for (const R of (arg.runs || 'one').split(',')) { out.push(run(R, rowOf(R))); if (arg.out) fs.appendFileSync(arg.out, JSON.stringify(out[out.length - 1]) + '\n'); }
  for (const o of out) console.log('LOCK2 ' + JSON.stringify({ name: o.name, cfg: o.cfg, seed: o.seed, bouts: o.bouts, hw: o.hw, early: o.early, lc: +(o.c.leadChange / o.c.rounds).toFixed(2), W: o.W }));
  console.log('DONE (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
}
