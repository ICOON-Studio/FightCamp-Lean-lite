// GRID STATS (GRIDIDEAS1, seat FABLE): what actually happens in fair v fair bouts - which cards and moves get used, how many
// turns have no punch, how much the guard eats, where they stand, how bouts end, and what a TURTLE (one pot-shot, the rest guard)
// or a RUNNER does against the fair bot.   node tools/grid_stats.mjs [n=2] [seed=31] [tune=k:v,..] [strat=turtle|runner] [part=0/4]
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);   /* the PC is shared: idle priority */
import { newGame, act, POOL, TUNE, CARDS, dist } from '../grid_rules.mjs';
import { fairAction, BOTCFG } from '../grid_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); TUNE[k] = +v; }
BOTCFG.info = 'none'; BOTCFG.reply = 'fair';
const n = +(arg.n || 2), seed = +(arg.seed || 31), ids = Object.keys(POOL), [pi, pn] = (arg.part || '0/1').split('/').map(Number);
const S = { bouts: 0, ko: 0, draws: 0, turns: 0, punchless: 0, acts: {}, dealt: 0, blocked: 0, ctrHit: 0, ctrWaste: 0, ctrSet: 0, ctrLate: 0, feintCtr: 0, feintGuard: 0, feintNone: 0, box: 0, rocks: 0, kd: 0, distEnd: {}, guardEnd: 0, apLeft: 0,
  r1winnerWins: 0, r1decided: 0, sweep2: 0, sweep2Lost: 0, margins: [], byStyle: {}, stratW: 0, stratN: 0, koRound: {}, stEnd: {}, tiredTurns: 0, body: 0, head: 0, W: {} };
const bump = (o, k, v = 1) => { o[k] = (o[k] || 0) + v; };
let t = 0;
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let i = 0; i < n; i++) { if (t++ % pn !== pi) continue;
  let s = (seed * 2654435761 + ids.indexOf(a) * 97 + ids.indexOf(b) * 13 + i * 7919) >>> 0 || 1; Math.random = () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  const G = newGame(a, b); const sk = arg.strat ? i % 2 : -1; if (sk >= 0) G.f[sk].strat = arg.strat;
  let h = 0, cur = -1, threw = 0, mark = '', st1 = 0, d1 = 0;
  const close = () => { if (cur < 0) return; S.turns++; if (!threw) { S.punchless++; S.why ||= {}; const st0 = G.f[cur].style, w = st1 <= 2 ? 'no stamina (2 or less)' : d1 >= 4 && dist(G.f[0], G.f[1]) >= 4 ? 'out of reach all turn' : dist(G.f[0], G.f[1]) >= 4 ? 'stepped out of reach' : 'in reach, chose not to'; S.why[w] = (S.why[w] || 0) + 1; S.whyS ||= {}; S.whyS[st0 + ': ' + w] = (S.whyS[st0 + ': ' + w] || 0) + 1; } const st = G.f[cur].style; S.byStyle[st] ||= { turns: 0, punchless: 0, punches: 0 }; S.byStyle[st].turns++; if (!threw) S.byStyle[st].punchless++; S.byStyle[st].punches += threw; };
  while (!G.over && h++ < 600) { const k = G.turn, m = `${G.round}.${G.half}`; if (m !== mark) { close(); mark = m; cur = k; threw = 0; st1 = G.f[k].st; d1 = dist(G.f[0], G.f[1]); if (G.f[k].st < G.f[k].stMax / 3) S.tiredTurns++; }
    const act1 = fairAction(G); const key = act1.kind === 'card' ? act1.card : act1.kind; bump(S.acts, key); if (act1.kind === 'card' && CARDS[act1.card].type === 'A') threw++;
    if (act1.kind === 'end' || (act1.kind === 'card' && act1.card === 'guard')) { S.apLeft += G.f[k].ap; bump(S.distEnd, Math.min(5, dist(G.f[0], G.f[1]))); }
    act(G, act1); }
  close(); S.bouts++; if (G.how !== 'the judges') { S.ko++; bump(S.koRound, G.round); } if (G.winner < 0) S.draws++;
  for (const [k, id] of [[0, a], [1, b]]) { S.W[id] ||= [0, 0]; S.W[id][0] += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; S.W[id][1]++; }
  if (sk >= 0) { S.stratN++; S.stratW += G.winner === sk ? 1 : G.winner < 0 ? 0.5 : 0; S.stratBy ||= {}; const st = G.f[sk].style; S.stratBy[st] ||= [0, 0]; S.stratBy[st][0] += G.winner === sk ? 1 : G.winner < 0 ? 0.5 : 0; S.stratBy[st][1]++; }
  const rw = []; for (const l of G.log) { const x = l.t; let m;
    if ((m = x.match(/lands (\d+) to the (head|body)/))) { S.dealt += +m[1]; S[m[2]] += +m[1]; }
    if ((m = x.match(/guard takes (\d+) off/))) S.blocked += +m[1];
    if (/ reads the /.test(x)) S.ctrHit++; if (/wasted$/.test(x) && /does not answer/.test(x)) S.ctrWaste++; if (/^sets /.test(x)) S.ctrSet++; if (/is too late/.test(x)) S.ctrLate++;
    if (/^Feint: it breaks/.test(x)) S.feintCtr++; if (/^Feint: his hands/.test(x)) S.feintGuard++; if (/^Feint: nothing/.test(x)) S.feintNone++;
    if (/'Box!'/.test(x)) S.box++; if (/ROCKS/.test(x)) S.rocks++; if (/KNOCKDOWN/.test(x)) S.kd++;
    if ((m = x.match(/^Round (\d) to (.+) \((\d+)-(\d+) landed\)/))) { rw.push(+m[3] === +m[4] ? -1 : +m[3] > +m[4] ? 0 : 1); S.margins.push(Math.abs(+m[3] - +m[4])); } }
  if (rw.length && rw[0] >= 0) { S.r1decided++; if (G.winner === rw[0]) S.r1winnerWins++; }
  if (rw.length >= 2 && rw[0] >= 0 && rw[0] === rw[1]) { S.sweep2++; if (G.winner !== rw[0]) S.sweep2Lost++; }
} }
if (arg.json) { console.log(JSON.stringify(S)); } else {
const pc = (x, y) => `${Math.round((100 * x) / Math.max(1, y))}%`;
console.log(`GRID_STATS n=${n} seed=${seed} tune=${arg.tune || '-'} strat=${arg.strat || '-'} bouts=${S.bouts}`);
console.log(`ends: stoppage ${pc(S.ko, S.bouts)} (by round ${JSON.stringify(S.koRound)}), draws ${pc(S.draws, S.bouts)}; round-1 winner wins the bout ${pc(S.r1winnerWins, S.r1decided)}; up 2-0 after two: ${pc(S.sweep2, S.bouts)} of bouts, the man behind still wins ${pc(S.sweep2Lost, S.sweep2)}`);
const mg = S.margins.sort((x, y) => x - y); console.log(`round margins (damage): median ${mg[Math.floor(mg.length / 2)]}, within 2: ${pc(mg.filter((x) => x <= 2).length, mg.length)}, even: ${pc(mg.filter((x) => x === 0).length, mg.length)}`);
console.log(`turns ${S.turns}: no punch thrown ${pc(S.punchless, S.turns)}; tired at turn start ${pc(S.tiredTurns, S.turns)}; points left as guard a turn ${(S.apLeft / S.turns).toFixed(2)}`);
console.log(`why no punch: ${Object.entries(S.why || {}).sort((x, y) => y[1] - x[1]).map(([w, c]) => `${w} ${pc(c, S.punchless)}`).join(', ')}`); console.log(`  by style (share of ALL his turns): ${Object.entries(S.whyS || {}).sort().map(([w, c]) => `${w} ${pc(c, S.byStyle[w.split(':')[0]].turns)}`).join(' | ')}`);
console.log(`by style: ${Object.entries(S.byStyle).map(([st, v]) => `${st} punches/turn ${(v.punches / v.turns).toFixed(2)}, punchless ${pc(v.punchless, v.turns)}`).join(' | ')}`);
console.log(`damage landed ${S.dealt} (head ${pc(S.head, S.dealt)}, body ${pc(S.body, S.dealt)}); guard ate ${S.blocked} = ${pc(S.blocked, S.blocked + S.dealt)} of what was thrown on target`);
console.log(`counters: set ${S.ctrSet}, landed ${S.ctrHit} (${pc(S.ctrHit, S.ctrSet)}), wrong punch ${S.ctrWaste}, too late ${S.ctrLate}; feints: broke a counter ${S.feintCtr}, dropped a guard ${S.feintGuard}, nothing ${S.feintNone}; Box! ${S.box}; rocked ${S.rocks}; knockdowns ${S.kd}`);
console.log(`distance when a turn ends: ${Object.entries(S.distEnd).map(([d, c]) => `${['', 'Close', 'Mid', 'Long', 'out4', 'out5+'][d]} ${pc(c, S.turns)}`).join(', ')}`);
console.log(`uses per bout: ${Object.entries(S.acts).sort((x, y) => y[1] - x[1]).map(([k, c]) => `${k} ${(c / S.bouts).toFixed(1)}`).join(', ')}`);
console.log(`win %: ${Object.entries(S.W).map(([id, [w, m]]) => [id, Math.round((100 * w) / m)]).sort((x, y) => y[1] - x[1]).map(([id, p]) => `${id} ${p}`).join(', ')}`);
if (arg.strat) console.log(`STRAT ${arg.strat}: wins ${pc(S.stratW, S.stratN)} of ${S.stratN} v the fair bot | ${Object.entries(S.stratBy).map(([st, [w, m]]) => `${st} ${pc(w, m)}`).join(', ')}`);
}
