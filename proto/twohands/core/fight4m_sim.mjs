// FIGHT4M sim (S591, TASK FIGHT4MMA0): the one-step house bot v itself, every style v every style, both corners; the fixed lines.
//   node proto/twohands/core/fight4m_sim.mjs [n=15] [seed=1] [lines=1] [tune=k:v,card.f:v,fighter.attr:v,bot.k:v] [ids=hands,blade] [log=a,b] [N=40]
// n = bouts for each ordered pair (so 2n a pairing a seed). Bars (TASK_FIGHT4MMA0): every style 42-58, every pairing 38-62;
// no one ending over 50% of the stoppages; no place over 70% of the exchanges, the ground over 10% when a wrestler or a
// submission man is in the bout; a card under 2% of leads (or answers) is dead; every fixed line under 15%.
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, POOL, CARDS, TUNE, rngOf } from './fight4m_rules.mjs';
import { oddsBot, LINES, BOT } from './fight4m_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = +v; }
if (arg.N) BOT.N = +arg.N; if (arg.K) BOT.K = +arg.K;
const n = +(arg.n || 15), seed = +(arg.seed || 1), ids = arg.ids ? arg.ids.split(',') : Object.keys(POOL), t0 = Date.now(), GR = ['anvil', 'vine'];
export function bout(a, b, s, bots) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let guard = 0;
  while (!G.over && guard++ < 3000) { if (G.phase === 'lead') { const k = G.lead; setLead(G, bots[k].lead(G, r[k])); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bots[o].answer(G, r[o])); }
    else if (G.phase === 'react') { const w = G.win.who; react(G, bots[w].react(G, r[w])); }
    else throw new Error('stuck in phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end');
  return G; }
if (process.argv[1] && process.argv[1].endsWith('fight4m_sim.mjs')) {
const fair = oddsBot(), W = {}, PR = {}, S = { bouts: 0, early: 0, draws: 0, st: {}, how: {}, gx: [0, 0, 0, 0], gb: 0, gbHit: 0, gRunMax: 0, gRuns: 0, gRunSum: 0 }; let i = 0;
const pc = (x, y) => (Math.round((1000 * x) / Math.max(1, y)) / 10).toFixed(1) + '%';
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, G = bout(a, b, s, [fair, fair]);
  S.bouts++; if (!G.how.startsWith('the judges')) S.early++; if (G.winner < 0) S.draws++; S.how[G.how || 'draw'] = (S.how[G.how || 'draw'] || 0) + 1;
  const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q; PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++;
  for (const [k, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
  for (const [k2, v] of Object.entries(G.stats)) if (!k2.startsWith('gRun')) S.st[k2] = (S.st[k2] || 0) + v;
  S.gRunMax = Math.max(S.gRunMax, G.stats.gRunMax || 0); S.gRuns += G.stats.gRuns || 0; S.gRunSum += G.stats.gRunSum || 0;
  if (GR.includes(a) || GR.includes(b)) { const g = G.stats; S.gb++; const tot = (g.px_stand || 0) + (g.px_clinch || 0) + (g.px_ground || 0); S.gx[0] += g.px_ground || 0; S.gx[1] += tot; if ((g.px_ground || 0) / Math.max(1, tot) > 0.1) S.gbHit++; }
  if (arg.log && arg.log === a + ',' + b && j < +(arg.logN || 1)) console.log(G.log.map((l) => '  R' + l.r + '.' + l.x + ' [' + l.pos + (l.pos === 'ground' ? ' top ' + l.top + ' ' + l.rung : '') + ' d' + l.d + '] ' + l.t + '   (' + l.s.map((x) => x.join('/')).join(' | ') + ')').join('\n')); } }
const st = S.st, g = (k) => st[k] || 0, per = (x) => ((x || 0) / S.bouts).toFixed(2), ex = g('px_stand') + g('px_clinch') + g('px_ground'), stops = S.bouts - (S.how['the judges'] || 0) - (S.how['the judges (level on rounds)'] || 0) - (S.how.draw || 0);
console.log('FIGHT4M_SIM n=' + n + ' seed=' + seed + ' N=' + BOT.N + ' K=' + BOT.K + ' tune=' + (arg.tune || '-') + ' bouts=' + S.bouts + ' (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
console.log('STYLES ' + Object.entries(W).map(([id, [w, m]]) => id + ' ' + pc(w, m)).join(', ') + '; ending early ' + pc(S.early, S.bouts) + ', draws ' + pc(S.draws, S.bouts));
console.log('PAIRS ' + Object.entries(PR).map(([k, [w, m]]) => k + ' ' + pc(w, m)).join(', '));
console.log('HOW (share of stoppages) ' + Object.entries(S.how).filter(([k]) => !k.startsWith('the judges') && k !== 'draw').sort((x, y) => y[1] - x[1]).map(([k, c]) => k + ' ' + pc(c, stops)).join(', ') + ' | stoppages ' + stops);
console.log('PLACES ' + ['stand', 'clinch', 'ground'].map((p) => p + ' ' + pc(g('px_' + p), ex)).join(', ') + '; ground in bouts with a wrestler or submission man ' + pc(S.gx[0], S.gx[1]) + ' (bouts over 10% ground: ' + pc(S.gbHit, S.gb) + ')');
console.log('GROUND runs ' + S.gRuns + ', mean ' + (S.gRunSum / Math.max(1, S.gRuns)).toFixed(2) + ' exchanges, longest ' + S.gRunMax + '; a bout: referee stand-ups ' + per(g('refStand')) + ', got up ' + per(g('gotUp')) + ', sweeps ' + per(g('swept')) + ', top stood ' + per(g('gw_rise')) + ', holds put on ' + per(g('holdOn')) + ', escapes ' + per(g('escaped')) + ' of ' + per(g('escTry')) + ' tries, let go ' + per(g('holdLet')) + ', taps ' + per(g('tap')));
console.log('WRESTLING a bout: shots ' + per(g('g_shot')) + ' (in ' + pc(g('g_shot_won') + g('g_shot_crit'), g('g_shot')) + ', sprawled ' + pc(g('g_shot_stopped'), g('g_shot')) + '), trips ' + per(g('g_trip')) + ' (' + pc(g('g_trip_won') + g('g_trip_crit'), g('g_trip')) + '), takedowns ' + per(g('td')) + ' (off a caught kick ' + per(g('caughtTd')) + ', spin ' + per(g('spinTd')) + '), pulls ' + per(g('pulled')) + ', clinches ' + per(g('clinch') + g('clinchIn')) + ', referee breaks ' + per(g('refBreak')) + ', guillotines ' + per(g('guillotine')) + ' of ' + per(g('guillTry')) + ', knockdown follow-downs ' + per(g('followDown')));
console.log('KICKS a bout: thrown ' + per(['hit', 'crit', 'miss', 'blocked', 'checked', 'caught', 'jammed', 'short'].reduce((t, r) => t + g('kick_' + r), 0)) + ' - ' + ['hit', 'crit', 'miss', 'blocked', 'checked', 'caught', 'jammed', 'short'].map((r) => r + ' ' + per(g('kick_' + r))).join(', ') + '; legs hurt ' + per(g('hurt_legs')) + ', checks that hurt the kicker ' + per(g('checkHurt')) + ', leg damage ' + per(g('dmg_legs')) + ' (head ' + per(g('dmg_head')) + ', body ' + per(g('dmg_body')) + ')');
console.log('a bout: knockdowns ' + per(g('kd')) + ', lead changes ' + per(g('leadChange')) + ' of ' + per(g('exch')) + ', breaths ' + per(g('breath')));
const L = Object.entries(st).filter(([k]) => k.startsWith('lead_')).sort((x, y) => y[1] - x[1]), A = Object.entries(st).filter(([k]) => k.startsWith('ans_')).sort((x, y) => y[1] - x[1]);
console.log('LEAD CARDS (share of leads, dead under 2%) ' + L.map(([k, c]) => k.slice(5) + ' ' + pc(c, g('leads'))).join(', '));
console.log('LEAD CARDS IN THEIR OWN PLACE (share of the leads made there) ' + ['stand', 'clinch', 'top', 'bot', 'hold'].map((P) => P + ' [' + g('leadsIn_' + P) + ' leads]: ' + Object.entries(st).filter(([k]) => k.startsWith('leadIn_' + P + '_')).sort((x, y) => y[1] - x[1]).map(([k, c]) => k.slice(8 + P.length) + ' ' + pc(c, g('leadsIn_' + P))).join(', ')).join(' | '));
console.log('  never led: ' + Object.keys(CARDS).filter((id) => !st['lead_' + id] && (!CARDS[id].sw || TUNE[CARDS[id].sw])).join(', '));
console.log('ANSWERS (share) ' + A.map(([k, c]) => k.slice(4) + ' ' + pc(c, g('ansN'))).join(', '));
console.log('WINDOWS a bout ' + Object.entries(st).filter(([k]) => k.startsWith('re_')).sort().map(([k, c]) => k.slice(3) + ' ' + per(c)).join(', '));
if (+(arg.lines ?? 1)) for (const Ln of (arg.only ? arg.only.split(',') : Object.keys(LINES))) { let w = 0, m = 0; const byF = {};
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < Math.max(2, Math.round(n / 3)); j++) { const s = seed * 5000 + i++, k = j % 2, G = bout(k ? b : a, k ? a : b, s, k ? [fair, LINES[Ln]] : [LINES[Ln], fair]), v = G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; w += v; m++; byF[a] ||= [0, 0]; byF[a][0] += v; byF[a][1]++; } }
  console.log('LINE ' + Ln + ': wins ' + pc(w, m) + ' of ' + m + ' v the bot (' + Object.entries(byF).map(([id, [x, y]]) => id + ' ' + pc(x, y)).join(', ') + ')'); }
console.log('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)'); }
