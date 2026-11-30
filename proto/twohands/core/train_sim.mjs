// TRAINING SIM (S582): does training pay, and does any one thing dominate?
//   node proto/twohands/core/train_sim.mjs test=week [n=40] [seed=1] [build=even] [part=0/3]
//     test=week : ONE week (3 points) in one move (learn + a 2nd copy) or one attribute (+1), v the same athlete untrained
//     test=month: FOUR weeks (12 points) spent at random, v untrained
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, exchange } from './core2_rules.mjs';
import { fairPlan } from './core2_bots.mjs';
import { rngOf } from './core_rules.mjs';
import { newAthlete, weekPasses, raiseMove, raiseAttr, toFighter, TRAINABLE, ATTRS, whyNotMove, whyNotAttr } from './train.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const n = +(arg.n || 40), seed = +(arg.seed || 1), build = arg.build || 'even', [pi, pn] = (arg.part || '0/1').split('/').map(Number);
function fight(A, B, s) { const G = newGame(A, B, s), r = rngOf(s * 13 + 5); let h = 0; while (!G.over && h++ < 40) exchange(G, [fairPlan(G, 0, r), fairPlan(G, 1, r)]); return G; }
function score(trained, base, tag) { let w = 0, m = 0, ko = 0; for (let i = 0; i < n; i++) { const s = seed * 100000 + i * 7 + 1, k = i % 2, G = k ? fight(base, trained, s) : fight(trained, base, s); w += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; m++; if (G.how !== 'the judges') ko++; }
  console.log(`${tag.padEnd(26)} wins ${String(Math.round((100 * w) / m)).padStart(3)}% of ${m} v untrained (stoppages ${Math.round((100 * ko) / m)}%)`); }
const base = toFighter(newAthlete(build, 'Untrained'));
if ((arg.test || 'week') === 'week') {
  const jobs = [...TRAINABLE.filter((id) => !['jab', 'cross', 'bjab'].includes(id)).map((id) => ['move', id]), ...ATTRS.map((k) => ['attr', k]), ['move', 'jab'], ['move', 'cross'], ['move', 'bjab']];
  jobs.forEach(([kind, id], j) => { if (j % pn !== pi) return; const A = newAthlete(build); weekPasses(A);
    if (kind === 'attr') raiseAttr(A, id); else { while (!whyNotMove(A, id)) raiseMove(A, id); }
    score(toFighter(A), base, `${kind === 'attr' ? '+1 ' + id : id + ' to level ' + A.lv[id]} (${A.points} left)`); });
} else {
  for (let t = 0; t < +(arg.plans || 4); t++) { if (t % pn !== pi) continue; const r = rngOf(seed * 31 + t), A = newAthlete(build);
    for (let wk = 0; wk < 4; wk++) { weekPasses(A); for (let g = 0; g < 20 && A.points > 0; g++) { if (r() < 0.25) { const k = ATTRS[Math.floor(r() * ATTRS.length)]; if (!whyNotAttr(A, k)) raiseAttr(A, k); } else { const id = TRAINABLE[Math.floor(r() * TRAINABLE.length)]; if (!whyNotMove(A, id)) raiseMove(A, id); } } }
    score(toFighter(A), base, `month plan ${t}: ${Object.entries(A.lv).filter(([, v]) => v).map(([k, v]) => k + v).join(' ')} ${ATTRS.map((k) => A.a[k]).join('/')}`); }
}
