// DEFENCE2 probe (S597): the defence vocabulary (guard faces, Cover as an answer, off rhythm after a feint) on the scratch rules.
//   node def2_probe.mjs [n=20] [seed=1] [tune=k:v,...] [runs=base,think,ansHigh,...] [out=file.jsonl] [name=label]
// n = bouts per ordered pairing (6 ordered pairings: n=20 -> 120 bouts a seed). Each habit plays the level-1 odds bot (corner alternates).
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import fs from 'node:fs';
import { newGame, setLead, setAnswer, react, answers, planLegal, POOL, CARDS, TUNE, rngOf } from './fight4_rules.mjs';
import { oddsBot, BOT } from './fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } TUNE[k] = +v; }
const n = +(arg.n || 20), seed = +(arg.seed || 1), ids = Object.keys(POOL), t0 = Date.now();
const one = oddsBot(1), two = oddsBot(2);
const fix = (want) => ({ ...one, answer: (G, r) => answers(G).find((a) => want(a, G)) || one.answer(G, r) });
const face = (z) => ({ ...one, lead: (G, r) => { const p = one.lead(G, r); if (!p.combo.length) return p; const q = { ...p, guard: TUNE.guardZ ? z : 1 }; return planLegal(G, q) ? q : p; } });
const HAB = {
  ansHigh: fix((a) => a.t === 'block' && a.zone === 'head'), ansLow: fix((a) => a.t === 'block' && a.zone === 'body'), ansCover: fix((a) => a.t === 'cover'),
  blockFirst: fix((a, G) => a.t === 'block' && a.zone === CARDS[G.cur.combo[0]].zone),
  guardHigh: face('head'), guardLow: face('body'), guardCover: face('cover'),
  noGuard: { ...one, lead: (G, r) => { const p = one.lead(G, r); if (!p.guard) return p; const q = { ...p }; delete q.guard; return planLegal(G, q) ? q : p; } },
  feinter: { ...one, lead: (G, r) => { const p = one.lead(G, r); if (p.combo.length > 1 && !p.feint) { const q = { ...p, feint: 1 }; if (planLegal(G, q)) return q; } return p; } },
  noFeint: { ...one, lead: (G, r) => { const p = one.lead(G, r); if (!p.feint) return p; const fi = p.fi || 0, q = { ...p, combo: p.combo.filter((_, i) => i !== fi) }; delete q.feint; delete q.fi; if (q.mv) q.mv = [...q.mv.slice(0, fi + 1).map((x, i) => (i === fi ? [...x, ...(p.mv[fi + 1] || [])] : x)), ...q.mv.slice(fi + 2)]; return planLegal(G, q) ? q : one.lead(G, r); } },
};
function bout(a, b, s, bots, A) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let g = 0;
  while (!G.over && g++ < 4000) { if (G.phase === 'lead') setLead(G, bots[G.lead].lead(G, r[G.lead])); else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bots[o].answer(G, r[o])); } else if (G.phase === 'react') react(G, bots[G.win.who].react(G, r[G.win.who])); else throw new Error('phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end'); for (const [k, v] of Object.entries(G.stats)) A[k] = (A[k] || 0) + v; return G; }
function run(name, botsFor) { const W = {}, PR = {}, A = {}; let bouts = 0, early = 0, hw = 0, i = 0;
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, k = j % 2, G = bout(a, b, s, botsFor(k), A); bouts++; if (!G.how.startsWith('the judges')) early++;
    for (const [kk, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === kk ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
    { const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q; PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++; }
    hw += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; } }
  const pc = (x, y) => +(100 * x / Math.max(1, y)).toFixed(1), per = (x) => +((x || 0) / bouts).toFixed(2), ansT = Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).reduce((t, x) => t + x[1], 0);
  return { name, cfg: arg.name || '-', tune: arg.tune || '-', seed, bouts, styles: Object.fromEntries(Object.entries(W).map(([id, [w, m]]) => [id, pc(w, m)])), pairs: Object.fromEntries(Object.entries(PR).map(([k2, [w, m]]) => [k2, pc(w, m)])), early: pc(early, bouts), corner0: pc(hw, bouts),
    ans: Object.fromEntries(Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).map(([k2, v]) => [k2.slice(4), pc(v, ansT)])),
    bout: { guardL: per(A.guardL), gHead: per(A.guardZ_head), gBody: per(A.guardZ_body), gCover: per(A.guardZ_cover), guardStop: per(A.guardStop), feint: per(A.feint), bit: per(A.feint_bit), bitB: per(A.feint_bitB), held: per(A.feint_held), punish: per(A.feint_punish), kd: per(A.kd), breaks: per(A.breaks), clinch: per(A.clinch) } }; }
const out = [];
for (const R of (arg.runs || 'base').split(',')) out.push(R === 'base' ? run('both bots', () => [one, one]) : R === 'think' ? run('think: two-step v one-step', (k) => (k ? [one, two] : [two, one])) : run('habit ' + R, (k) => (k ? [one, HAB[R]] : [HAB[R], one])));
for (const o of out) console.log('DEF2 ' + JSON.stringify(o));
if (arg.out) fs.appendFileSync(arg.out, out.map((o) => JSON.stringify(o)).join('\n') + '\n');
console.log('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
