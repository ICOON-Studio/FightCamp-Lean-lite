// DEFENCE4 boxing probe (S597): round 3's harness (def3_probe.mjs) + the shell break, the bots' price, coverMulti, guess over the whole menu, the isolating read rows - on a scratch copy of main 889fb99dc (tiredDef 5 ON).
//   node def3_probe.mjs [n=20] [seed=1] [tune=k:v,...] [runs=base,think,ansHigh,...] [out=file.jsonl] [name=label]
// n = bouts per ordered pairing (3 styles -> 6 ordered pairings: n=20 -> 120 bouts a seed). A habit plays the level-1 odds bot, corners alternate.
// Fixed from DEFENCE2 (critic B): no Guard face (cut; no module counter, a seed replays); noFeint never feints (the feint switch is off while it plans);
// every row carries raw counts (hw = the habit's / two-step bot's wins, draws 0.5) so the 95% range is computed on the pooled seeds.
import os from 'node:os'; try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch {}
import fs from 'node:fs';
import { newGame, setLead, setAnswer, react, answers, planLegal, POOL, CARDS, TUNE, rngOf } from './fight4_rules.mjs';
import { oddsBot, BOT } from './fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } TUNE[k] = +v; }
const n = +(arg.n || 20), seed = +(arg.seed || 1), ids = Object.keys(POOL), t0 = Date.now();
const one = oddsBot(1), two = oddsBot(2);
let used = 0, fell = 0;
const fix = (want) => ({ ...one, answer: (G, r) => { const a = answers(G).find((x) => want(x, G)); if (a) { used++; return a; } fell++; return one.answer(G, r); } });
const HAB = {
  ansHigh: fix((a) => a.t === 'block' && a.zone === 'head'), ansLow: fix((a) => a.t === 'block' && a.zone === 'body'), ansCover: fix((a) => a.t === 'cover'),
  blockFirst: fix((a, G) => a.t === 'block' && a.zone === CARDS[G.cur.combo[0]].zone),
  feinter: { ...one, lead: (G, r) => { const p = one.lead(G, r); if (p.combo.length > 1 && !p.feint) { const q = { ...p, feint: 1 }; delete q.fi; if (planLegal(G, q)) return q; } return p; } },
  guess: { ...one, answer: (G, r) => { const A = answers(G).filter((x) => ['block', 'cover', 'slip', 'roll'].includes(x.t)); if (!A.length) { fell++; return one.answer(G, r); } used++; return A[Math.floor(r() * A.length)]; } },   /* reading v guessing: picks a defence at random */
  coverMulti: fix((a, G) => G.cur.combo.length > 1 ? a.t === 'cover' : a.t === 'block' && a.zone === CARDS[G.cur.combo[0]].zone),   /* critic B's hedge: COVER any combination, block the shown zone on a single punch (falls back to block-the-shown when COVER is not offered) */
  guessAll: { ...one, answer: (G, r) => { const A = answers(G); used++; return A[Math.floor(r() * A.length)]; } },   /* a guess over the WHOLE answer menu (none, trade, back, clinch too) */
  readDef: { ...one, answer: two.answer, react: two.react },   /* the isolating row: a level-2 DEFENDER with a level-1 LEADER v the plain level-1 bot (same leader on both sides) */
  cross: { ...one, answer: two.answer, react: two.react },   /* the literal reverse: level-2 defence + level-1 lead v level-1 defence + level-2 lead (opponent set in run()) */
  noFeint: { ...one, lead: (G, r) => { const was = TUNE.feint; TUNE.feint = 0; try { return one.lead(G, r); } finally { TUNE.feint = was; } } },
};
function bout(a, b, s, bots, A) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let g = 0;
  while (!G.over && g++ < 4000) { if (G.phase === 'lead') setLead(G, bots[G.lead].lead(G, r[G.lead])); else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bots[o].answer(G, r[o])); } else if (G.phase === 'react') react(G, bots[G.win.who].react(G, r[G.win.who])); else throw new Error('phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end'); for (const [k, v] of Object.entries(G.stats)) A[k] = (A[k] || 0) + v; return G; }
function run(name, botsFor) { const W = {}, PR = {}, A = {}; let bouts = 0, early = 0, hw = 0, hEarlyW = 0, hEarlyL = 0, i = 0; used = 0; fell = 0;
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, k = j % 2, G = bout(a, b, s, botsFor(k), A); bouts++; const ea = !G.how.startsWith('the judges'); if (ea) { early++; if (G.winner === k) hEarlyW++; else if (G.winner >= 0) hEarlyL++; }
    for (const [kk, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === kk ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
    { const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q; PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++; }
    hw += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; } }
  const per = (x) => +((x || 0) / bouts).toFixed(3), ansT = Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).reduce((t, x) => t + x[1], 0);
  return { name, cfg: arg.name || '-', tune: arg.tune || '-', seed, bouts, W, PR, early, hw, hEarlyW, hEarlyL, habUsed: used, habFell: fell,
    ans: Object.fromEntries(Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).map(([k2, v]) => [k2.slice(4), +(100 * v / Math.max(1, ansT)).toFixed(2)])),
    bout: Object.fromEntries(['catch_open', 'shell_break', 'win_counter', 're_counter', 'coverGen', 'feint', 'feint_bit', 'feint_bitB', 'feint_held', 'feint_punish', 'kd', 'breaks', 'clinch', 'guardL', 'guardStop', 'exch'].map((x) => [x, per(A[x])])) }; }
const out = [];
for (const R of (arg.runs || 'base').split(',')) out.push(R === 'base' ? run('base', () => [one, one]) : R === 'think' ? run('think', (k) => (k ? [one, two] : [two, one])) : R === 'cross' ? run(R, (k) => { const rev = { ...one, lead: two.lead }; return k ? [rev, HAB[R]] : [HAB[R], rev]; }) : run(R, (k) => (k ? [one, HAB[R]] : [HAB[R], one])));
for (const o of out) console.log('DEF4 ' + JSON.stringify({ name: o.name, cfg: o.cfg, seed: o.seed, bouts: o.bouts, hw: o.hw, early: o.early, bout: o.bout }));
if (arg.out) fs.appendFileSync(arg.out, out.map((o) => JSON.stringify(o)).join('\n') + '\n');
console.log('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
