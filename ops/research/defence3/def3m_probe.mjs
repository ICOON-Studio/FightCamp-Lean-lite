// DEFENCE3 kick-deck probe (S597): CHECK as its own answer (mergeCheck 0) with the bot fix, COVER as an answer that does not hurt the shin, CHECK always offered, off rhythm after a bitten fake.
//   node def3m_probe.mjs [n=5] [seed=1] [tune=k:v,...] [runs=base,think,ansCheck,...] [ids=hands,blade,anvil,vine] [out=file.jsonl] [name=label]
// Fixed from DEFENCE2 (critic B): no Guard-face habits (cut); habUsed / habFell say how often a fixed habit could answer (standing) and how often it fell back to the bot.
import os from 'node:os'; try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch {}
import fs from 'node:fs';
import { answers, posOf, POOL, CARDS, TUNE } from './fight4m_rules.mjs';
import { oddsBot, BOT } from './fight4m_bots.mjs';
import { bout as play } from './fight4m_sim.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } TUNE[k] = +v; }
const n = +(arg.n || 5), seed = +(arg.seed || 1), ids = arg.ids ? arg.ids.split(',') : Object.keys(POOL), t0 = Date.now();
const one = oddsBot(1), two = oddsBot(2);
let used = 0, fell = 0;
const stand = (G) => posOf(G, 1 - G.cur.k) === 'stand';
const fix = (want) => ({ ...one, answer: (G, r) => { const a = stand(G) && answers(G).find((x) => want(x, G)); if (a) { used++; return a; } fell++; return one.answer(G, r); } });
const HAB = { ansHigh: fix((a) => a.t === 'block' && a.zone === 'head'), ansLow: fix((a) => a.t === 'block' && a.zone === 'body'), ansCover: fix((a) => a.t === 'cover'), ansCheck: fix((a) => a.t === 'block' && a.zone === 'legs'),
  blockFirst: fix((a, G) => a.t === 'block' && a.zone === (CARDS[G.cur.combo[0]].zone || 'x')) };
function run(name, botsFor) { const W = {}, PR = {}, A = {}; let bouts = 0, early = 0, hw = 0, i = 0; used = 0; fell = 0;
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, k = j % 2, G = play(a, b, s, botsFor(k)); bouts++; if (!G.how.startsWith('the judges')) early++;
    for (const [k2, v] of Object.entries(G.stats)) A[k2] = (A[k2] || 0) + v;
    for (const [kk, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === kk ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
    { const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q; PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++; }
    hw += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; } }
  const per = (x) => +((x || 0) / bouts).toFixed(3), ansT = Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).reduce((t, x) => t + x[1], 0);
  const standT = A.btnN_stand || 0;
  return { name, deck: 'kick', cfg: arg.name || '-', tune: arg.tune || '-', seed, bouts, W, PR, early, hw, habUsed: used, habFell: fell,
    ans: Object.fromEntries(Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).map(([k2, v]) => [k2.slice(4), +(100 * v / Math.max(1, ansT)).toFixed(2)])),
    ansStand: { n: standT, check: A['ans_block:legs'] || 0, cover: A.ans_cover || 0, checkOffered: A['ansOffer_block:legs'] || 0 },
    bout: Object.fromEntries(['checked', 'checkHurt', 'blocked', 'kd', 'fakeL', 'fake_bit', 'offR_used', 'hurt_legs'].map((x) => [x, per(A[x])])) }; }
const out = [];
for (const R of (arg.runs || 'base').split(',')) out.push(R === 'base' ? run('base', () => [one, one]) : R === 'think' ? run('think', (k) => (k ? [one, two] : [two, one])) : run(R, (k) => (k ? [one, HAB[R]] : [HAB[R], one])));
for (const o of out) console.log('DEF3M ' + JSON.stringify({ name: o.name, cfg: o.cfg, seed: o.seed, bouts: o.bouts, hw: o.hw, early: o.early, ans: o.ans, ansStand: o.ansStand, bout: o.bout }));
if (arg.out) fs.appendFileSync(arg.out, out.map((o) => JSON.stringify(o)).join('\n') + '\n');
console.log('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
