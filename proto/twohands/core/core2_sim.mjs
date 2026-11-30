// CORE v2 sim (S582): fair bot v itself (every pairing, both corners) + the fixed lines; which pair shapes get played.
//   node proto/twohands/core/core2_sim.mjs [n=4] [seed=1] [lines=1] [level=2] [tune=k:v,card.f:v,fighter.attr:v] [log=1]
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, exchange, POOL, CARDS, TUNE, STYLES, COOL, BASIC, kind, shapeLine } from './core2_rules.mjs';
import { rngOf } from './core_rules.mjs';
import { fairPlan, LINES, BOT } from './core2_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('cool.')) { COOL[k.slice(5)] = +v; continue; } if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = +v; }
for (const ch of (arg.deck || '').split(',').filter(Boolean)) { const [stl, ops] = ch.split(':'); for (const m of ops.match(/[+-][a-z]+/g)) { if (m[0] === '+') STYLES[stl].push(m.slice(1)); else STYLES[stl].splice(STYLES[stl].indexOf(m.slice(1)), 1); } }
if (arg.basic) for (const s of Object.keys(STYLES)) STYLES[s] = arg.basicdeck ? arg.basicdeck.split('+') : [...BASIC];   /* basicdeck=jab+jab+bjab+... */   /* basic=1: every fighter the same untrained deck */
if (arg.level) BOT.level = +arg.level; if (arg.N) BOT.N = +arg.N;
const n = +(arg.n || 4), seed = +(arg.seed || 1), ids = arg.ids ? arg.ids.split(',') : Object.keys(POOL),   /* ids=silk,iron: one matchup */ t0 = Date.now();
const shapeOf = (s) => { const k = s.map(kind).join(''); return { P: 'bare punch', PD: 'punch + cover', DP: 'counter', MP: 'entry', PM: 'hit and move', D: 'defence alone', M: 'step alone', MD: 'step + guard', DM: 'guard + step' }[k] || k; };

let blindK = -1;   /* blind=1: one corner fills its shapes without looking at his (the value of reading) */
function bout(a, b, s, who = [null, null]) { const G = newGame(a, b, s), r = rngOf(s * 7 + 3), use = {}, shapes = {}; let h = 0, slots = 0, ex = 0;
  while (!G.over && h++ < 40) { let plans = [0, 1].map((k) => (who[k] ? LINES[who[k]](G, k) : fairPlan(G, k, r)));
    if (+arg.reveal) { const sh = plans.map(shapeLine); const show = arg.show || 'all', seen = (k) => { const o = sh[1 - k]; if (show === 'blindboth') return null; if (show === 'none') return o.map(() => null); if (show === 'one') { const i = Math.floor(r() * o.length); return o.map((x, j) => (j === i ? x : null)); } return o; };
    plans = [0, 1].map((k) => (who[k] ? plans[k] : fairPlan(G, k, r, { mine: sh[k], his: blindK === k ? null : seen(k), hisMode: show === 'count' ? 'count' : '', base: plans[k] }))); S.reveals = (S.reveals || 0) + 1; }
    for (const k of [0, 1]) if (!who[k]) { ex++; slots += plans[k].length; for (const sl of plans[k]) { shapes[shapeOf(sl)] = (shapes[shapeOf(sl)] || 0) + 1; for (const id of sl) use[id] = (use[id] || 0) + 1; } }
    exchange(G, plans); }
  if (arg.log && s === seed * 1000) console.log(G.log.map((l) => `  R${l.r}.${l.x} ${l.t}`).join('\n'));
  return { G, use, shapes, slots, ex }; }

const W = {}, PR = {}, S = { bouts: 0, ko: 0, draws: 0, use: {}, shapes: {}, st: {}, slots: 0, ex: 0, stEnd: 0 }; let i = 0;
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++; blindK = +arg.blind ? j % 2 : -1; const { G, use, shapes, slots, ex } = bout(a, b, s); if (blindK >= 0) { S.blindN = (S.blindN || 0) + 1; S.blindW = (S.blindW || 0) + (G.winner === blindK ? 1 : G.winner < 0 ? 0.5 : 0); }
  S.bouts++; if (G.how !== 'the judges') S.ko++; if (G.winner < 0) S.draws++; S.slots += slots; S.ex += ex; S.stEnd += G.f[0].st / G.f[0].stMax + G.f[1].st / G.f[1].stMax;
  { const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q; PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++; }   /* S584: per PAIRING (the first name's share) - a style's line hides who beats whom */
  for (const [k, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
  for (const [id, c] of Object.entries(use)) S.use[id] = (S.use[id] || 0) + c; for (const [id, c] of Object.entries(shapes)) S.shapes[id] = (S.shapes[id] || 0) + c;
  for (const [k, v] of Object.entries(G.stats)) { if (typeof v === 'number') S.st[k] = (S.st[k] || 0) + v; else { S.st[k] ||= {}; for (const [z, x] of Object.entries(v)) S.st[k][z] = (S.st[k][z] || 0) + x; } } } }
const pc = (x, y) => `${Math.round((100 * x) / Math.max(1, y))}%`, st = S.st, z = st.zone || { head: 0, body: 0 }, shs = Object.values(S.shapes).reduce((a, b) => a + b, 0);
console.log(`CORE2_SIM n=${n} seed=${seed} level=${BOT.level} tune=${arg.tune || '-'} deck=${arg.deck || '-'} bouts=${S.bouts} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
console.log(`win %: ${Object.entries(W).map(([id, [w, m]]) => `${id} ${pc(w, m)}`).join(', ')}; stoppages ${pc(S.ko, S.bouts)}, draws ${pc(S.draws, S.bouts)}`);
console.log(`slots a line ${(S.slots / S.ex).toFixed(2)}; stamina left at the end ${pc(S.stEnd, S.bouts * 2)}; thrown ${st.thrown || 0}: blocked ${pc(st.blocked || 0, st.thrown)}, whiffed ${pc(st.whiff || 0, st.thrown)}, into a bare man ${st.bareHit || 0}; breaks ${st.breaks || 0}; reads dodged ${st.dodge || 0} / wrong ${st.misread || 0} / feinted ${st.feintSpent || 0}; counters landed ${st.ctr || 0} of ${st.ctrSet || 0}; heavy stopped ${st.interrupt || 0}; walked onto ${st.walkOnto || 0}; body ${pc(z.body, z.body + z.head)}`);
if (S.blindN) console.log(`BLIND (does not look at his shapes) wins ${pc(S.blindW, S.blindN)} of ${S.blindN} v the reader`);
console.log(`shapes: ${Object.entries(S.shapes).sort((x, y) => y[1] - x[1]).map(([k, c]) => `${k} ${pc(c, shs)}`).join(', ')}`);
{ const PU = ['jab', 'bjab', 'cross', 'hook', 'rhook', 'bhook', 'upper', 'over'], ps = PU.reduce((t, p) => t + (S.use[p] || 0), 0); console.log(`punch mix: ${PU.map((p) => `${p} ${pc(S.use[p] || 0, ps)}`).join(', ')} | real (amateur thrown): jab 35, cross 21, lead hook 27, rear hook 13, uppercuts 7`); }
console.log(`cards a bout: ${Object.entries(S.use).sort((x, y) => y[1] - x[1]).map(([id, c]) => `${id} ${(c / S.bouts / 2).toFixed(1)}`).join(', ')}`);
if (+(arg.lines ?? 1)) for (const L of Object.keys(LINES)) { let w = 0, m = 0;
  for (const a of ids) for (const b of ids) for (let j = 0; j < Math.max(1, n / 2); j++) { const s = seed * 5000 + i++, k = j % 2, who = k ? [null, L] : [L, null], pair = k ? [b, a] : [a, b]; const { G } = bout(pair[0], pair[1], s, who); w += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; m++; }
  console.log(`LINE ${L}: wins ${pc(w, m)} of ${m} v the fair bot`); }
console.log(`pairs: ${Object.entries(PR).map(([k, [w, m]]) => `${k} ${pc(w, m)} of ${m}`).join(', ')}`);
console.log(`(${((Date.now() - t0) / 1000).toFixed(0)} s)`);
