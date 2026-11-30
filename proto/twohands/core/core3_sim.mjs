// CORE v3 sim (S585): the fair bot v itself (every pairing, both corners) + the fixed lines, on core3_rules.mjs.
//   node proto/twohands/core/core3_sim.mjs [n=4] [seed=1] [lines=1] [N=90] [reveal=1 show=one] [tune=k:v,card.f:v,fighter.attr:v] [deck=out:+roll-feint] [ids=silk,iron] [log=1]
// The bars (CORE_SCOPE_S584 P1): every pairing 40-60, every style 42-58, 25-40% of bouts ending early, the random line
// under 10%, under 35% of punches blocked, under one beat in ten with nothing happening.
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, exchange, POOL, CARDS, TUNE, STYLES, kind, shapeLine, rngOf } from './core3_rules.mjs';
import { fairPlan, LINES, BOT } from './core3_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = +v; }
for (const ch of (arg.deck || '').split(',').filter(Boolean)) { const [stl, ops] = ch.split(':'); for (const m of ops.match(/[+-][a-z]+/g)) { if (m[0] === '+') STYLES[stl].push(m.slice(1)); else STYLES[stl].splice(STYLES[stl].indexOf(m.slice(1)), 1); } }
if (arg.level) BOT.level = +arg.level; if (arg.N) BOT.N = +arg.N;
const n = +(arg.n || 4), seed = +(arg.seed || 1), ids = arg.ids ? arg.ids.split(',') : Object.keys(POOL), t0 = Date.now();
const shapeOf = (s) => { const k = s.map(kind).join(''); return { P: 'punch alone', PD: 'punch + cover', DP: 'counter', MP: 'entry', PM: 'hit and move', D: 'defence alone', M: 'step alone', MD: 'step + guard', DM: 'guard + step' }[k] || k; };

function bout(a, b, s, who = [null, null]) { const G = newGame(a, b, s), r = rngOf(s * 7 + 3), use = {}, shapes = {}; let h = 0, slots = 0, ex = 0, starved = 0;
  while (!G.over && h++ < 120) { let plans = [0, 1].map((k) => (who[k] ? LINES[who[k]](G, k) : fairPlan(G, k, r)));
    if (+arg.reveal) { const sh = plans.map(shapeLine); const show = arg.show || 'all', seen = (k) => { const o = sh[1 - k]; if (show === 'none') return o.map(() => null); if (show === 'one') { const i = Math.floor(r() * o.length); return o.map((x, j) => (j === i ? x : null)); } return o; };
      plans = [0, 1].map((k) => (who[k] ? plans[k] : fairPlan(G, k, r, { mine: sh[k], his: seen(k), hisMode: show === 'count' ? 'count' : '', base: plans[k] }))); }
    for (const k of [0, 1]) if (!who[k]) { ex++; slots += plans[k].length; if (G.f[k].mo === 0) starved++; for (const sl of plans[k]) { shapes[shapeOf(sl)] = (shapes[shapeOf(sl)] || 0) + 1; for (const id of sl) use[id] = (use[id] || 0) + 1; } }
    exchange(G, plans); }
  if (arg.log && s === seed * 1000) console.log(G.log.map((l) => `  R${l.r}.${l.x} ${l.t}`).join('\n'));
  return { G, use, shapes, slots, ex, starved }; }

const W = {}, PR = {}, S = { bouts: 0, ko: 0, draws: 0, use: {}, shapes: {}, st: {}, slots: 0, ex: 0, stEnd: 0, how: {}, starved: 0 }; let i = 0;
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++; const { G, use, shapes, slots, ex, starved } = bout(a, b, s);
  S.bouts++; if (!G.how.startsWith('the judges')) S.ko++; if (G.winner < 0) S.draws++; S.slots += slots; S.ex += ex; S.starved += starved; S.stEnd += G.f[0].st / G.f[0].stMax + G.f[1].st / G.f[1].stMax; S.how[G.how] = (S.how[G.how] || 0) + 1;
  { const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q; PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++; }   /* per PAIRING (the first name's share) */
  for (const [k, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
  for (const [id, c] of Object.entries(use)) S.use[id] = (S.use[id] || 0) + c; for (const [id, c] of Object.entries(shapes)) S.shapes[id] = (S.shapes[id] || 0) + c;
  for (const [k, v] of Object.entries(G.stats)) { if (typeof v === 'number') S.st[k] = (S.st[k] || 0) + v; else { S.st[k] ||= {}; for (const [z, x] of Object.entries(v)) S.st[k][z] = (S.st[k][z] || 0) + x; } } } }
const pc = (x, y) => `${Math.round((100 * x) / Math.max(1, y))}%`, st = S.st, z = st.zone || { head: 0, body: 0 }, shs = Object.values(S.shapes).reduce((a, b) => a + b, 0), per = (x) => ((x || 0) / S.bouts).toFixed(1);
console.log(`CORE3_SIM n=${n} seed=${seed} N=${BOT.N} tune=${arg.tune || '-'} deck=${arg.deck || '-'} bouts=${S.bouts} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
console.log(`win %: ${Object.entries(W).map(([id, [w, m]]) => `${id} ${pc(w, m)}`).join(', ')}; stoppages ${pc(S.ko, S.bouts)}, draws ${pc(S.draws, S.bouts)}`);
console.log(`how: ${Object.entries(S.how).map(([k, c]) => `${k} ${pc(c, S.bouts)}`).join(', ')}; knockdowns a bout ${per(st.kd)} (counter ${per(st.kdCtr)}, heavy ${per(st.kdHeavy)})`);
console.log(`beats with nothing happening ${pc(st.dead || 0, st.beats)}; slots a line ${(S.slots / S.ex).toFixed(2)}; stamina left at the end ${pc(S.stEnd, S.bouts * 2)}; momentum earned a bout ${per(st.mo)}, exchanges begun with none ${pc(S.starved, S.ex)}`);
console.log(`thrown ${st.thrown || 0}: blocked ${pc(st.blocked || 0, st.thrown)}, fell short ${pc(st.whiff || 0, st.thrown)}, slipped or rolled ${pc(st.dodge || 0, st.thrown)}; guard breaks ${st.breaks || 0}; reads wrong ${st.misread || 0}, feinted ${st.feintSpent || 0}; counters landed ${st.ctr || 0} of ${st.ctrSet || 0}; heavy stopped ${st.interrupt || 0}; walked onto ${st.walkOnto || 0}; busy hand open ${st.busyOpen || 0}; stopped at the door ${st.stop || 0}; turned on the ropes ${st.pivot || 0}; body ${pc(z.body, z.body + z.head)}`);
console.log(`shapes: ${Object.entries(S.shapes).sort((x, y) => y[1] - x[1]).map(([k, c]) => `${k} ${pc(c, shs)}`).join(', ')}`);
console.log(`cards a bout: ${Object.entries(S.use).sort((x, y) => y[1] - x[1]).map(([id, c]) => `${id} ${(c / S.bouts / 2).toFixed(1)}`).join(', ')}`);
if (+(arg.lines ?? 1)) for (const L of Object.keys(LINES)) { let w = 0, m = 0;
  for (const a of ids) for (const b of ids) for (let j = 0; j < Math.max(1, n / 2); j++) { const s = seed * 5000 + i++, k = j % 2, who = k ? [null, L] : [L, null], pair = k ? [b, a] : [a, b]; const { G } = bout(pair[0], pair[1], s, who); w += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; m++; }
  console.log(`LINE ${L}: wins ${pc(w, m)} of ${m} v the fair bot`); }
console.log(`pairs: ${Object.entries(PR).map(([k, [w, m]]) => `${k} ${pc(w, m)} of ${m}`).join(', ')}`);
console.log(`(${((Date.now() - t0) / 1000).toFixed(0)} s)`);
