// LOCK1A boxing probe (S600): the cup's three faults - the clinch, the tired bot's lone jabs, stacked crits - on a scratch copy of proto/twohands/core
// (git archive of main 1c214d2c7 + docs/lock1a/scratch.patch; every new switch 0 = today). Pattern: ops/research/defence5/def5_probe.mjs.
//   node lock1a_probe.mjs [n=20] [seed=1] [tune=k:v,...] [runs=one,two,two@one,...] [out=file.jsonl] [name=label]   |   node lock1a_probe.mjs probe=trial
// Population: the three pool men - Silk (out-boxer), Iron (pressure), Ghost (counter): different numbers, cards and plans - in all six ordered pairings,
// n bouts each (n=20 -> 120 bouts a seed), corners alternate; never two identical fighters. A row "X@Y" = bot / habit X against Y (default Y = the level-1 bot).
import os from 'node:os'; try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch {}
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const CORE = process.env.LOCK1A_CORE || 'E:/FightCamp/wt_tmp/lock1a/core';
const { newGame, setLead, setAnswer, react, answers, POOL, CARDS, TUNE, rngOf, dmgOf, ansKey, odds } = await import(pathToFileURL(path.join(CORE, 'fight4_rules.mjs')).href);
const { oddsBot, BOT, LOCK } = await import(pathToFileURL(path.join(CORE, 'fight4_bots.mjs')).href);
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const setTune = (s) => { for (const kv of (s || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) BOT[k.slice(4)] = +v; else { if (!(k in TUNE)) throw new Error('no switch ' + k); TUNE[k] = +v; } } };
setTune(arg.tune);
const n = +(arg.n || 20), seed = +(arg.seed || 1), ids = Object.keys(POOL), t0 = Date.now();
const one = oddsBot(1), two = oddsBot(2);
const UP = ['upper', 'bhook'];
const HAB = {
  one, two,
  clAll: { ...one, answer: (G, r) => answers(G).find((a) => a.t === 'clinch') || one.answer(G, r) },   /* always clinches when he can */
  trTired: { ...one, answer: (G, r) => { if (G.f[G.cur.k].st < 3) { const T = answers(G).filter((a) => a.t === 'trade'); if (T.length) { const f = G.f[1 - G.cur.k]; return T.sort((x, y) => dmgOf(f, CARDS[y.id]) * CARDS[y.id].hit - dmgOf(f, CARDS[x.id]) * CARDS[x.id].hit)[0]; } } return one.answer(G, r); } },   /* always trades into a man under 3 stamina */
  clSmart: { ...one, answer: (G, r) => { const f = G.f[1 - G.cur.k]; if (G.cur.combo.length >= 2 && (f.clR || 0) < TUNE.holdWarn - 1) { const a = answers(G).find((x) => x.t === 'clinch'); if (a) return a; } return one.answer(G, r); } },   /* the cup's line: clinch every lead of 2+ cards while a hold is free of the referee's point */
  upRead1: { ...one, lead: (G, r) => { const h = (G.ah && G.ah[1 - G.lead]) || [], o = G.f[1 - G.lead]; if (h.length >= 1 && h[h.length - 1] === 'clinch' && (o.clR || 0) < TUNE.holdWarn - 1) { LOCK.leadFilter = (p) => p.combo.length > 1 && UP.includes(p.combo[0]); try { return one.lead(G, r); } finally { LOCK.leadFilter = null; } } return one.lead(G, r); } },   /* he clinched the last one and has a free hold left: open with the inside punch */
  ...Object.fromEntries([['fxHigh', (a) => a.t === 'block' && a.zone === 'head'], ['fxLow', (a) => a.t === 'block' && a.zone === 'body'], ['fxFirst', (a, G) => a.t === 'block' && a.zone === CARDS[G.cur.combo[0]].zone], ['fxRead', (a, G) => a.t === (CARDS[G.cur.combo[0]].line === 'straight' ? 'slip' : CARDS[G.cur.combo[0]].line === 'hook' ? 'roll' : 'x')], ['fxBack', (a) => a.t === 'back'], ['fxNone', (a) => a.t === 'none']].map(([k, want]) => [k, { ...one, answer: (G, r) => answers(G).find((x) => want(x, G)) || one.answer(G, r) }])),   /* fixed answers: the search for the best never-thinking answer */
  upRead: { ...one, lead: (G, r) => { const h = (G.ah && G.ah[1 - G.lead]) || []; if (h.length >= 2 && h[h.length - 1] === 'clinch' && h[h.length - 2] === 'clinch') { LOCK.leadFilter = (p) => p.combo.length > 1 && UP.includes(p.combo[0]); try { return one.lead(G, r); } finally { LOCK.leadFilter = null; } } return one.lead(G, r); } },   /* he clinched the last two: open with the inside punch */
};
function bout(a, b, s, bots, A, log) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let g = 0; G.ah = [[], []];
  while (!G.over && g++ < 4000) {
    if (G.phase === 'lead') { for (const kk of [0, 1]) { A.stN = (A.stN || 0) + 1; if (G.f[kk].st <= 1) A.st1 = (A.st1 || 0) + 1; if (G.f[kk].st < 3) A.st3 = (A.st3 || 0) + 1; } setLead(G, bots[G.lead].lead(G, r[G.lead])); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k, L = G.f[G.cur.k]; if (L.st < 3 && G.cur.combo.length === 1 && CARDS[G.cur.combo[0]].w === 1) { A.lone = (A.lone || 0) + 1; if (arg.probe === 'trial' && TUNE.gasOne) console.log('  r' + G.round + ' x' + (G.ex + 1) + ' ' + L.n + ' (' + L.st + ' stamina) leads a lone ' + CARDS[G.cur.combo[0]].n + ': trades priced ' + answers(G).filter((x) => x.t === 'trade').map((x) => CARDS[x.id].n + ' ' + x.cost + ' (card ' + CARDS[x.id].cost + ')').join(', ')); } setAnswer(G, bots[o].answer(G, r[o])); G.ah[o].push(G.cur ? G.cur.ans0 : 'x'); if (G.ah[o].length > 4) G.ah[o].shift(); }
    else if (G.phase === 'react') react(G, bots[G.win.who].react(G, r[G.win.who]));
    else if (G.phase === 'corner') throw new Error('corner phase');
    else throw new Error('phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end'); for (const [k, v] of Object.entries(G.stats)) A[k] = (A[k] || 0) + v; A.rounds = (A.rounds || 0) + G.round;
  if (log) log(G); return G; }
const lastPunch = (G) => { for (let i = G.log.length - 1; i >= 0; i--) if (G.log[i].p) return G.log[i]; return null; };
function run(name, botsFor) { const W = {}, PR = {}, PE = {}, A = {}; let bouts = 0, early = 0, hw = 0, hL = 0, hEarlyL = 0, critEnd = 0, kdJudge = 0, i = 0;
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, k = j % 2, G = bout(a, b, s, botsFor(k), A); bouts++; const ea = !G.how.startsWith('the judges');
    const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q;
    if (ea) { early++; PE[key] = (PE[key] || 0) + 1; if (G.winner >= 0 && G.winner !== k) hEarlyL++; const lp = lastPunch(G); if (lp && lp.res === 'crit') critEnd++; }
    else if (G.winner >= 0 && G.kds[G.winner] > G.kds[1 - G.winner]) kdJudge++;
    for (const [kk, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === kk ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
    PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++;
    hw += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; if (G.winner >= 0 && G.winner !== k) hL++; } }
  const ansT = Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).reduce((t, x) => t + x[1], 0);
  return { name, cfg: arg.name || '-', tune: arg.tune || '-', seed, bouts, W, PR, PE, early, hw, hL, hEarlyL, critEnd, kdJudge,
    ans: Object.fromEntries(Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).map(([k2, v]) => [k2.slice(4), v])), ansT,
    c: Object.fromEntries(['stN', 'st1', 'st3', 'lone', 'exch', 'rounds', 'kd', 'clinch', 'clinch_up', 'breath', 'leadChange', 'chinHeld'].map((x) => [x, A[x] || 0])) }; }
const rowOf = (R) => { const [h, v] = R.split('@'), H = HAB[h], V = HAB[v || 'one']; if (!H || !V) throw new Error('row ' + R); return !v ? () => [H, H] : (k) => (k ? [V, H] : [H, V]); };
if (arg.probe === 'trial') {   // one printed bout per new switch: every clinch roll, reserve decision and capped crit
  const T0 = { ...TUNE }, B0 = { ...BOT };
  const set = (s) => { Object.assign(TUNE, T0); Object.assign(BOT, B0); setTune(s); };
  const cases = [['control (all 0)', '', 'one', 'one'], ['clinch2 60, always-clinch v level-1', 'clinch2:60', 'clAll', 'one'], ['clinchRise 1, always-clinch', 'clinchRise:1', 'clAll', 'one'],
    ['clinchUp 25, upper-reader v always-clinch', 'clinchUp:25', 'upRead', 'clAll', 'iron', 'silk'], ['bot.reserve 4, level-1 both', 'bot.reserve:4', 'one', 'one'], ['gasOne 1, trade-v-tired v level-1', 'gasOne:1', 'trTired', 'one', 'silk', 'iron', 4243], ['critCap 20, level-1 both', 'critCap:20', 'one', 'one', 'iron', 'ghost', 4244]];
  for (const [label, tune, h, v, fa = 'silk', fb = 'iron', sd = 4242] of cases) { set(tune); const A = {}, ev = []; LOCK.log = (kind, d) => ev.push(kind + ' st ' + d.st + (d.cut !== undefined ? ' (cut ' + d.cut + ' of ' + d.of + ' plans)' : ''));
    const G = bout(fa, fb, sd, [HAB[h], HAB[v]], A); LOCK.log = null;
    console.log('\n=== TRIAL ' + label + ' | ' + G.f[0].n + ' (' + h + ') v ' + G.f[1].n + ' (' + v + ') | ' + (G.winner < 0 ? 'draw' : G.f[G.winner].id + ' by ' + G.how));
    for (const e of G.log) if (/ties him up|cannot tie|the cap|CRIT|KNOCKDOWN|wins by|takes a breath|Trade|presses/.test(e.t)) console.log('  r' + e.r + ' x' + e.x + ' st ' + e.s.map((s) => s[2]).join('/') + ' | ' + e.t);
    if (ev.length) console.log('  reserve decisions (' + ev.length + '): ' + ev.slice(0, 40).join('; '));
    console.log('  counts: ' + JSON.stringify({ clinch: A.clinch || 0, clinch_up: A.clinch_up || 0, ans_clinch: A.ans_clinch || 0, ans_trade: A.ans_trade || 0, breath: A.breath || 0, kd: A.kd || 0, st1: A.st1 || 0, stN: A.stN, lone: A.lone || 0 })); }
  { const show = (cap) => { set(cap ? 'critCap:' + cap : ''); const G = newGame('iron', 'silk', 1); G.f[1].st = 0; G.f[1].body = 10; const od = odds(G, 0, 'bjab', { def: { t: 'trade' } }); return 'crit ' + od.crit + '% (' + od.parts.crit.map((p) => (p[1] > 0 ? '+' : '') + p[1] + ' ' + p[0]).join(', ') + ')'; };
    console.log('\n=== TRIAL the crit stack on one card: Iron\'s Body Jab into a gassed, body-hurt Silk who trades');
    for (const cap of [0, 30, 25, 20]) console.log('  critCap ' + cap + ': ' + show(cap)); set('critCap:20,critCapBW:1'); { const G = newGame('iron', 'silk', 1); G.f[1].st = 0; G.f[1].body = 10; const od = odds(G, 0, 'bjab', { def: { t: 'trade' } }); console.log('  critCap 20 + critCapBW 1: crit ' + od.crit + '% (' + od.parts.crit.map((p) => (p[1] > 0 ? '+' : '') + p[1] + ' ' + p[0]).join(', ') + ')'); } }
  console.log('LOCK1A TRIAL DONE (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
} else {
  const out = [];
  for (const R of (arg.runs || 'one').split(',')) { out.push(run(R, rowOf(R))); if (arg.out) fs.appendFileSync(arg.out, JSON.stringify(out[out.length - 1]) + '\n'); }
  for (const o of out) console.log('LOCK1A ' + JSON.stringify({ name: o.name, cfg: o.cfg, seed: o.seed, bouts: o.bouts, hw: o.hw, early: o.early, critEnd: o.critEnd, kdJudge: o.kdJudge, W: o.W }));
  console.log('DONE (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
}
