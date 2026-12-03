// DEFENCE2 kick-deck probe (S597): fight4m with guard faces (head / body / legs / cover), Cover as an answer, Check as its own answer (mergeCheck 0).
//   node def2m_probe.mjs [n=10] [seed=1] [tune=k:v,...] [runs=base,think,ansHigh,...] [ids=hands,blade,anvil,vine] [out=file.jsonl] [name=label]
import os from 'node:os'; try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch {}
import fs from 'node:fs';
import { answers, planLegal, posOf, POOL, CARDS, TUNE } from './fight4m_rules.mjs';
import { oddsBot, BOT } from './fight4m_bots.mjs';
import { bout as play } from './fight4m_sim.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } TUNE[k] = +v; }
const n = +(arg.n || 10), seed = +(arg.seed || 1), ids = arg.ids ? arg.ids.split(',') : Object.keys(POOL), t0 = Date.now();
const one = oddsBot(1), two = oddsBot(2);
const stand = (G) => posOf(G, 1 - G.cur.k) === 'stand';
const fix = (want) => ({ ...one, answer: (G, r) => (stand(G) && answers(G).find((a) => want(a, G))) || one.answer(G, r) });
const face = (z) => ({ ...one, lead: (G, r) => { const p = one.lead(G, r); if (!p.combo.length || p.guard || p.hips || p.fake) return p; const q = { ...p, guard: TUNE.guardZ ? z : 1 }; return planLegal(G, q) ? q : p; } });
const HAB = { ansHigh: fix((a) => a.t === 'block' && a.zone === 'head'), ansLow: fix((a) => a.t === 'block' && a.zone === 'body'), ansCover: fix((a) => a.t === 'cover'), ansCheck: fix((a) => a.t === 'block' && a.zone === 'legs'),
  blockFirst: fix((a, G) => a.t === 'block' && a.zone === (CARDS[G.cur.combo[0]].zone || 'x')),
  guardHigh: face('head'), guardLow: face('body'), guardLegs: face('legs'), guardCover: face('cover') };
function run(name, botsFor) { const W = {}, PR = {}, A = {}; let bouts = 0, early = 0, hw = 0, i = 0;
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, k = j % 2, G = play(a, b, s, botsFor(k)); bouts++; if (!G.how.startsWith('the judges')) early++;
    for (const [k2, v] of Object.entries(G.stats)) if (k2.startsWith('ans_') || k2.startsWith('guard') || ['kd', 'checked', 'blocked'].includes(k2)) A[k2] = (A[k2] || 0) + v;
    for (const [kk, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === kk ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
    { const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q; PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++; }
    hw += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; } }
  const pc = (x, y) => +(100 * x / Math.max(1, y)).toFixed(1), per = (x) => +((x || 0) / bouts).toFixed(2), ansT = Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).reduce((t, x) => t + x[1], 0);
  return { name, deck: 'kick', cfg: arg.name || '-', tune: arg.tune || '-', seed, bouts, styles: Object.fromEntries(Object.entries(W).map(([id, [w, m]]) => [id, pc(w, m)])), pairs: Object.fromEntries(Object.entries(PR).map(([k2, [w, m]]) => [k2, pc(w, m)])), early: pc(early, bouts), corner0: pc(hw, bouts),
    ans: Object.fromEntries(Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).map(([k2, v]) => [k2.slice(4), pc(v, ansT)])), bout: Object.fromEntries(Object.entries(A).filter(([k2]) => !k2.startsWith('ans_')).map(([k2, v]) => [k2, per(v)])) }; }
const out = [];
for (const R of (arg.runs || 'base').split(',')) out.push(R === 'base' ? run('both bots', () => [one, one]) : R === 'think' ? run('think: two-step v one-step', (k) => (k ? [one, two] : [two, one])) : run('habit ' + R, (k) => (k ? [one, HAB[R]] : [HAB[R], one])));
for (const o of out) console.log('DEF2M ' + JSON.stringify(o));
if (arg.out) fs.appendFileSync(arg.out, out.map((o) => JSON.stringify(o)).join('\n') + '\n');
console.log('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
