// FIGHT4M sim (S594, TASK FIGHT4MMA1): level-1 and level-2 bots, Critic A's two habits (shoot, grind), and the fixed lines, by pairing.
//   node proto/twohands/core/fight4m_sim.mjs [n=30] [seed=41] [level=1] [habits=1] [lines=1] [hn=15] [ln=10] [think=0] [tune=...] [ids=...] [log=a,b]
// n = bouts for each ordered pair (so 2n a pairing a seed; n=30 -> 60 a pairing a seed).
import os from 'node:os'; try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch {}
import { newGame, setLead, setAnswer, react, POOL, CARDS, TUNE, rngOf } from './fight4m_rules.mjs';
import { oddsBot, makeHabits, LINES, BOT } from './fight4m_bots.mjs';
import { NODES, MAP_TUNE, MAP_BOT, WAYS } from './fight4m_map.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
if (+arg.map) { Object.assign(TUNE, MAP_TUNE); Object.assign(BOT, MAP_BOT); }
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } if (k.startsWith('w.')) { const [wid, wf, wr] = k.slice(2).split('/'), w = WAYS.find((x) => x[0] === wid && x[1] === wf && x[2] === wr); w[5] = +v; continue; } if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else if (NODES[id]) NODES[id][f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = v.includes('/') ? v.split('/').map(Number) : +v; }
if (arg.N) BOT.N = +arg.N; if (arg.K) BOT.K = +arg.K;
const n = arg.n !== undefined ? +arg.n : 15, level = +(arg.level || 1), seed = +(arg.seed || 1), ids = arg.ids ? arg.ids.split(',') : Object.keys(POOL), t0 = Date.now(), GR = ['anvil', 'vine'];

// S596 (FIGHT4MMA3): one bout's log, for the trials read by hand (log=a,b logN=4; logH=<habit or line> logs that agent's bouts instead)
export const fmtLog = (G) => G.log.map((l) => '  R' + l.r + '.' + l.x + ' [' + l.pos + (l.pos === 'ground' ? ' top ' + l.top + ' r' + l.rung : l.pos === 'clinch' ? ' ties ' + (l.ties || 0) : '') + ' d' + l.d + '] ' + l.t + '   (' + l.s.map((x) => x.join('/')).join(' | ') + ')').join('\n') + '\n  => ' + (G.winner < 0 ? 'draw' : G.f[G.winner].n + ' by ' + G.how) + ' | own place ' + (G.stats.own0 || 0) + ' / ' + (G.stats.own1 || 0) + ' of ' + (G.stats.exch || 0);
export function bout(a, b, s, bots) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let guard = 0;
  while (!G.over && guard++ < 3000) { if (G.phase === 'lead') { const k = G.lead; setLead(G, bots[k].lead(G, r[k])); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bots[o].answer(G, r[o])); }
    else if (G.phase === 'react') { const w = G.win.who; react(G, bots[w].react(G, r[w])); }
    else throw new Error('stuck in phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end');
  return G; }

if (process.argv[1] && process.argv[1].endsWith('fight4m_sim.mjs')) {
const fair = oddsBot(level), W = {}, PR = {}, S = { bouts: 0, early: 0, draws: 0, st: {}, how: {}, gx: [0, 0], gb: 0, gbHit: 0, gRunMax: 0, gRuns: 0, gRunSum: 0, clRunMax: 0, clRuns: 0, clRunSum: 0, own: {}, ownP: {}, plan: {}, legsK: [0, 0] }; let i = 0;
const pc = (x, y) => (Math.round((1000 * x) / Math.max(1, y)) / 10).toFixed(1) + '%';
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, G = bout(a, b, s, [fair, fair]);
  S.bouts++; if (!G.how.startsWith('the judges')) S.early++; if (G.winner < 0) S.draws++; S.how[G.how || 'draw'] = (S.how[G.how || 'draw'] || 0) + 1;
  const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q; PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++;
  for (const [k, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
  for (const [k2, v] of Object.entries(G.stats)) if (k2.startsWith('btnMax_') || k2 === 'holdRunMax') S.st[k2] = Math.max(S.st[k2] || 0, v); else if (!k2.startsWith('gRun') && !k2.startsWith('clRun')) S.st[k2] = (S.st[k2] || 0) + v;
  { const [p2, q2] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), pp = (S.pp ||= {})[p2 + ' v ' + q2] ||= [0, 0, 0]; pp[0] += G.stats.px_stand || 0; pp[1] += G.stats.px_clinch || 0; pp[2] += G.stats.px_ground || 0; }
  S.hRunMax = Math.max(S.hRunMax || 0, G.stats.holdRunMax || 0); S.gRunMax = Math.max(S.gRunMax, G.stats.gRunMax || 0); S.gRuns += G.stats.gRuns || 0; S.gRunSum += G.stats.gRunSum || 0;
  S.clRunMax = Math.max(S.clRunMax, G.stats.clRunMax || 0); S.clRuns += G.stats.clRuns || 0; S.clRunSum += G.stats.clRunSum || 0;
  { const ex = G.stats.exch || 1; for (const [k, id] of [[0, a], [1, b]]) { const o = k ? a : b, st = POOL[id].style, ow = G.stats['own' + k] || 0, pl = (G.plan || [])[k] || {};
      S.own[id] ||= [0, 0]; S.own[id][0] += ow; S.own[id][1] += ex; const pk = id + '>' + o; S.ownP[pk] ||= [0, 0]; S.ownP[pk][0] += ow; S.ownP[pk][1] += ex;
      const P = (S.plan[id] ||= { b: 0, r: 0, shots: 0, holds: 0, leads: 0, kicks: 0, teeps: 0, w: 0 }); P.b++; P.teeps += pl.teeps || 0; P.r += G.round; P.shots += pl.shotsAll || 0; P.holds += G.stats['holdBy' + k] || 0; P.leads += pl.leads || 0; P.kicks += pl.kicks || 0; P.w += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0;
      if (st === 'kick') { S.legsK[1]++; if (G.stats['legsHurt' + (1 - k)]) S.legsK[0]++; } } }
  if (GR.includes(a) || GR.includes(b)) { const g = G.stats; S.gb++; const tot = (g.px_stand || 0) + (g.px_clinch || 0) + (g.px_ground || 0); S.gx[0] += g.px_ground || 0; S.gx[1] += tot; if ((g.px_ground || 0) / Math.max(1, tot) > 0.1) S.gbHit++; }
  { const hw = (S.hw ||= {}), wid = G.winner < 0 ? 'draw' : G.f[G.winner].id, key2 = wid + ' ' + (G.how.startsWith('the judges') ? 'dec' : G.how === 'submission' ? 'sub' : 'ko'); hw[key2] = (hw[key2] || 0) + 1; }
  if (!arg.logH && arg.log && arg.log === a + ',' + b && j < +(arg.logN || 1)) console.log(fmtLog(G)); } }
if (n > 0) {
const st = S.st, g = (k) => st[k] || 0, per = (x) => ((x || 0) / S.bouts).toFixed(2), ex = g('px_stand') + g('px_clinch') + g('px_ground'), stops = S.bouts - (S.how['the judges'] || 0) - (S.how['the judges (level on rounds)'] || 0) - (S.how.draw || 0);
console.log('FIGHT4M_SIM n=' + n + ' seed=' + seed + ' level=' + level + ' N=' + BOT.N + ' K=' + BOT.K + ' map=' + (+arg.map || 0) + ' tune=' + (arg.tune || '-') + ' bouts=' + S.bouts + ' (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
console.log('STYLES ' + Object.entries(W).map(([id, [w, m]]) => id + ' ' + pc(w, m)).join(', ') + '; ending early ' + pc(S.early, S.bouts) + ', draws ' + pc(S.draws, S.bouts));
console.log('PAIRS ' + Object.entries(PR).map(([k, [w, m]]) => k + ' ' + pc(w, m)).join(', '));
console.log('HOW (share of stoppages) ' + Object.entries(S.how).filter(([k]) => !k.startsWith('the judges') && k !== 'draw').sort((x, y) => y[1] - x[1]).map(([k, c]) => k + ' ' + pc(c, stops)).join(', ') + ' | stoppages ' + stops);
console.log('HOLDS put on by card ' + Object.keys(st).filter((x) => x.startsWith('holdOn_')).sort().map((x) => x.slice(7) + ' ' + st[x]).join(', ') + ' | taps by card ' + Object.keys(st).filter((x) => x.startsWith('tap_')).sort().map((x) => x.slice(4) + ' ' + st[x]).join(', '));
console.log('POINTS a bout by style and place ' + Object.keys(st).filter((x) => x.startsWith('pts_')).sort().map((x) => x.slice(4) + ' ' + per(st[x])).join(', '));
console.log('STOPPAGES BY PLACE (where the exchange started, winner style) ' + Object.keys(st).filter((x) => x.startsWith('endAt_')).sort().map((x) => x.slice(6) + ' ' + st[x]).join(', '));
console.log('WINS BY HOW (fighter + dec / sub / ko) ' + Object.entries(S.hw || {}).sort().map(([k5, v5]) => k5 + ' ' + v5).join(', '));
console.log('PLACES ' + ['stand', 'clinch', 'ground'].map((p) => p + ' ' + pc(g('px_' + p), ex)).join(', ') + '; ground in bouts with a wrestler or submission man ' + pc(S.gx[0], S.gx[1]) + ' (bouts over 10% ground: ' + pc(S.gbHit, S.gb) + ')');
console.log('PLACES BY PAIRING stand/clinch/ground ' + Object.entries(S.pp || {}).map(([k3, v]) => { const t3 = v[0] + v[1] + v[2] || 1; return k3 + ' ' + v.map((x) => Math.round((100 * x) / t3)).join('/'); }).join(', '));
console.log('CLINCH runs ' + S.clRuns + ', mean ' + (S.clRunSum / Math.max(1, S.clRuns)).toFixed(2) + ' exchanges, longest ' + S.clRunMax + '; a bout: clinches ' + per(g('clinch') + g('clinchIn')) + ', pummels won ' + per(g('pummeled')) + ', pulls ' + per(g('pulled')) + ', referee breaks ' + per(g('refBreak')));
console.log('GROUND runs ' + S.gRuns + ', mean ' + (S.gRunSum / Math.max(1, S.gRuns)).toFixed(2) + ' exchanges, longest ' + S.gRunMax + '; a bout: referee stand-ups ' + per(g('refStand')) + ', got up ' + per(g('gotUp')) + ', sweeps ' + per(g('swept')) + ', frames ' + per(g('framed')) + ', top stood ' + per(g('topStood')) + ', holds put on ' + per(g('holdOn')) + ', escapes ' + per(g('escaped')) + ' of ' + per(g('escTry')) + ' tries (stacks ' + per(g('stacked')) + ' of ' + per(g('stackTry')) + ', loosened ' + per(g('lockLoosened')) + '), let go ' + per(g('holdLet')) + ', taps ' + per(g('tap')));
console.log('CONTROL BY RUNG a bout: Guard exch ' + per(g('gx_r0')) + ' (pts ' + per(g('ctrlPt_r0')) + '), Side exch ' + per(g('gx_r1')) + ' (pts ' + per(g('ctrlPt_r1')) + '), Mount exch ' + per(g('gx_r2')) + ' (pts ' + per(g('ctrlPt_r2')) + '); bottom got up ' + per(g('gotUp')) + ', recovered guard ' + per(g('reguard')) + ', reversed (sweep+stack) ' + per(g('swept') + g('stacked')));
const totShots = g('g_shot') + g('shootAns'), totStuff = g('g_shot_stopped') + g('shootAnsStuffed');
console.log('WRESTLING a bout: lead shots ' + per(g('g_shot')) + ' (in ' + pc(g('g_shot_won') + g('g_shot_crit'), g('g_shot')) + ', sprawled ' + pc(g('g_shot_stopped'), g('g_shot')) + '), answer shots ' + per(g('shootAns')) + ' (in ' + pc(g('shootAnsTd'), g('shootAns')) + ', stuffed ' + pc(g('shootAnsStuffed'), g('shootAns')) + '), all shots ' + per(totShots) + ' (stuffed ' + pc(totStuff, totShots) + '), hips back ' + per(g('hipsL')) + ', guard up ' + per(g('guardL')) + ', trips ' + per(g('g_trip')) + ' (' + pc(g('g_trip_won') + g('g_trip_crit'), g('g_trip')) + '), takedowns ' + per(g('td')) + ' (caught ' + per(g('caughtTd')) + ', spin ' + per(g('spinTd')) + '), guillotines ' + per(g('guillotine')) + ' of ' + per(g('guillTry')) + ', follow-downs ' + per(g('followDown')));
console.log('KICKS a bout: thrown ' + per(['hit', 'crit', 'miss', 'blocked', 'checked', 'caught', 'jammed', 'short'].reduce((t, r) => t + g('kick_' + r), 0)) + ' - ' + ['hit', 'crit', 'miss', 'blocked', 'checked', 'caught', 'jammed', 'short'].map((r) => r + ' ' + per(g('kick_' + r))).join(', ') + '; legs hurt ' + per(g('hurt_legs')) + ', checks that hurt the kicker ' + per(g('checkHurt')) + ', leg damage ' + per(g('dmg_legs')) + ' (head ' + per(g('dmg_head')) + ', body ' + per(g('dmg_body')) + ')');
console.log('OWN PLACE (box stand, kick stand at Mid/Long, wrest clinch or on top, sub ground; bar 40%+ v every other style) ' + Object.entries(S.ownP).map(([k, [x, y]]) => k + ' ' + pc(x, y)).join(', '));
console.log('PLANS ' + Object.entries(S.plan).map(([id, P]) => id + ': takedown tries a round ' + (P.shots / Math.max(1, P.r)).toFixed(2) + ', holds a bout ' + (P.holds / P.b).toFixed(2) + ', kick share of standing leads ' + pc(P.kicks, P.leads) + (P.teeps ? ' (teep ' + pc(P.teeps, P.leads) + ')' : '') + ', wins ' + pc(P.w, P.b)).join(' | ') + ' [bot.plan=' + BOT.plan + ']');
console.log('REV2 a bout: legs hurt in the kicker\'s bouts ' + pc(S.legsK[0], S.legsK[1]) + ', knee the shot ' + per(g('kneeShotHit')) + ' of ' + per(g('kneeShotTry')) + ', body locks ' + per(g('g_lock')) + ' (in ' + per(g('lockTd')) + '), scrambles ' + per(g('scrOpen')) + ' (holds ' + per(g('scrHold')) + ' of ' + per(g('scrTry')) + ' tries), get ups ' + per(g('gotUp')) + ' v referee stand-ups ' + per(g('refStand')) + ', holds ' + per(g('holdOn')) + ', taps ' + per(g('tap')) + ' (' + pc(S.how.submission || 0, stops) + ' of stoppages)');
console.log('WHO TAKES IT DOWN a bout ' + Object.keys(st).filter((k4) => k4.startsWith('pullBy_') || k4.startsWith('tdBy_')).sort().map((k4) => k4.slice(k4.indexOf('_') + 1) + (k4.startsWith('pull') ? ' pull' : '') + ' ' + per(st[k4])).join(', ') + ', shoot-under takedowns ' + per(g('shootAnsTd')));
console.log('REV4 answer buttons a beat (mean / max): ' + ['stand', 'clinch', 'top', 'bot', 'hold'].map((P) => P + ' ' + (g('btn_' + P) / Math.max(1, g('btnN_' + P))).toFixed(1) + ' / ' + g('btnMax_' + P)).join(', ') + ' | all ' + (['stand', 'clinch', 'top', 'bot', 'hold'].reduce((t, P) => t + g('btn_' + P), 0) / Math.max(1, ['stand', 'clinch', 'top', 'bot', 'hold'].reduce((t, P) => t + g('btnN_' + P), 0))).toFixed(1));
console.log('REV4 a bout: hold slips ' + per(g('holdSlip')) + ' (freed by the slip ' + per(g('slipFree')) + '), Hold and Hit leads ' + per(g('lead_hhit')) + ', squeezes ' + per(g('lead_squeeze')) + ', longest hold ' + (S.hRunMax || 0) + ' exchanges, top stood (Stand Up) ' + per(g('topStood')) + ', Frame Off ' + per(g('g_out')) + ' (out ' + per(g('g_out_won') + g('g_out_crit')) + '), body locks ' + per(g('g_lock')) + ', Body Shots ' + per(g('lead_gbody')) + ', idle control (no point) ' + per(g('ctrlIdle')) + ', fake shots ' + per(g('fakeL')) + ', knee the shot ' + per(g('kneeShotHit')) + ' of ' + per(g('kneeShotTry')) + ' (offered ' + per(g('ansOffer_kneeshot')) + ')');
if (TUNE.map) { const nodes = Object.keys(st).filter((x) => x.startsWith('node_')).sort(), nt = nodes.reduce((t, x) => t + st[x], 0);
  console.log('MAP places (share of ground exchanges) ' + nodes.map((x) => x.slice(5) + ' ' + pc(st[x], nt)).join(', ') + ' | chain a ground run: ways won inside ' + (g('chainSum') / Math.max(1, g('chainN'))).toFixed(2) + ', whole chain (the way down + ways won + holds put on) ' + (g('chainFull') / Math.max(1, g('chainN'))).toFixed(2) + ' (runs ' + g('chainN') + '; by length ' + [0, 1, 2, 3, 4, 5, 6].map((n2) => n2 + ':' + g('chain_' + n2)).join(' ') + ')');
  const W2 = {}; for (const [kk, v] of Object.entries(st)) { const m = kk.match(/^m([ow])_([a-z]+)_([TB])_([a-z]+)(?:_([a-z]+))?$/); if (!m) continue; const key = m[2] + ' ' + m[3], w = (W2[key] ||= {}), c = (w[m[4]] ||= { o: 0, p: 0, won: 0, failed: 0, stopped: 0, short: 0 }); if (m[1] === 'o') c.o += v; else { c.p += v; c[m[5]] = (c[m[5]] || 0) + v; } }
  for (const key of Object.keys(W2).sort()) { const w = W2[key], tp = Object.values(w).reduce((t, c) => t + c.p, 0); console.log('MAP ' + key + ' (ways tried ' + tp + '): ' + Object.entries(w).sort((a, b) => b[1].p - a[1].p).map(([id, c]) => id + ' picked ' + pc(c.p, c.o) + ' of offered, ' + pc(c.p, tp) + ' of tries, works ' + pc(c.won, c.p)).join('; ')); } }
if (TUNE.map) { const C2 = {}; for (const [kk, v] of Object.entries(st)) { let m = kk.match(/^cw_([a-z]+)_(won|lost)$/); if (m) { (C2[m[1]] ||= { o: 0, p: 0, won: 0, lost: 0 })[m[2]] += v; continue; } m = kk.match(/^ans(Offer)?_cw:([a-z]+)$/); if (m) (C2[m[2]] ||= { o: 0, p: 0, won: 0, lost: 0 })[m[1] ? 'o' : 'p'] += v; }
  console.log('COUNTERS (picked of offered, stopped the way) ' + Object.entries(C2).sort((a, b) => b[1].o - a[1].o).map(([id, c]) => id + ' ' + pc(c.p, c.o) + ' (' + c.p + '/' + c.o + '), stops ' + pc(c.won, c.won + c.lost)).join(', ') + ' | Defend v a hidden way picked ' + pc(g('ans_grd'), g('ansOffer_grd')) + ' | counters that moved him ' + per(g('cwMoved')) + ' a bout, stayed ' + per(g('cwMoved0')) + ' | turtle via spin ' + per(g('spinTurtle'))); }
console.log('a bout: knockdowns ' + per(g('kd')) + ', lead changes ' + per(g('leadChange')) + ' of ' + per(g('exch')) + ', breaths ' + per(g('breath')));

const activeLeadIds = Object.keys(CARDS).filter((id) => !CARDS[id].ans && !(id === 'out' && !TUNE.outLead) && !(id === 'rise' && !TUNE.riseCard) && !(id === 'lock' && !TUNE.bodyLock) && !(id === 'gbody' && !TUNE.gBody) && (!CARDS[id].sw || TUNE[CARDS[id].sw]) && !(id === 'tie' && !TUNE.tieLead) && !(id === 'bpunch' && TUNE.bpunchAnsOnly) && !(id === 'hhit' && !TUNE.holdHit) && !(id === 'pummel' && !TUNE.clinchTies) && !(id === 'frame' && !TUNE.botFrame));
const leadRates = activeLeadIds.map((id) => [id, g('lead_' + id), g('offer_' + id), g('offer_' + id) ? (100 * g('lead_' + id)) / g('offer_' + id) : 0]).sort((a, b) => a[3] - b[3]);
console.log('PICKED/OFFERED LEADS (bar >= 3%) ' + leadRates.map(([id, p, o, r]) => id + ' ' + r.toFixed(1) + '% (' + p + '/' + o + ')').join(', '));
console.log('  leads under 3% of offered: ' + (leadRates.filter((x) => x[3] < 3).map((x) => x[0] + ' ' + x[3].toFixed(1) + '%').join(', ') || 'NONE'));
const ansRates = Object.keys(st).filter((k) => k.startsWith('ansOffer_') && k !== 'ansOffer_none').map((k) => { const kk = k.slice(9), p = g('ans_' + kk), o = g(k); return [kk, p, o, (100 * p) / Math.max(1, o)]; }).sort((a, b) => a[3] - b[3]);
console.log('PICKED/OFFERED ANSWERS (bar >= 3%) ' + ansRates.map(([kk, p, o, r]) => kk + ' ' + r.toFixed(1) + '% (' + p + '/' + o + ')').join(', '));
console.log('  answers under 3% of offered: ' + (ansRates.filter((x) => x[3] < 3).map((x) => x[0] + ' ' + x[3].toFixed(1) + '%').join(', ') || 'NONE'));

const L = Object.entries(st).filter(([k]) => k.startsWith('lead_')).sort((x, y) => y[1] - x[1]), A = Object.entries(st).filter(([k]) => k.startsWith('ans_')).sort((x, y) => y[1] - x[1]);
console.log('LEAD CARDS IN THEIR OWN PLACE ' + ['stand', 'clinch', 'top', 'bot', 'hold'].map((P) => P + ' [' + g('leadsIn_' + P) + ']: ' + Object.entries(st).filter(([k]) => k.startsWith('leadIn_' + P + '_')).sort((x, y) => y[1] - x[1]).map(([k, c]) => k.slice(8 + P.length) + ' ' + pc(c, g('leadsIn_' + P))).join(', ')).join(' | '));
console.log('ANSWERS (share) ' + A.map(([k, c]) => k.slice(4) + ' ' + pc(c, g('ansN'))).join(', '));
console.log('WINDOWS a bout ' + Object.entries(st).filter(([k]) => k.startsWith('re_')).sort().map(([k, c]) => k.slice(3) + ' ' + per(c)).join(', '));
}

const runVsBot = (tag, name, agent, reps) => {
  let w = 0, m = 0; const byF = {}, byP = {};
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < reps; j++) { const s = seed * 7000 + i++, k = j % 2, G = bout(k ? b : a, k ? a : b, s, k ? [fair, agent] : [agent, fair]), v = G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0;
    if (arg.logH === name && arg.log === a + ',' + b && j < +(arg.logN || 1)) console.log('--- ' + name + ' plays ' + a + ' (corner ' + k + ') v the bot ' + b + '\n' + fmtLog(G));
    w += v; m++; byF[a] ||= [0, 0]; byF[a][0] += v; byF[a][1]++; const pk = a + '>' + b; byP[pk] ||= [0, 0]; byP[pk][0] += v; byP[pk][1]++; } }
  const pairs = Object.entries(byP).map(([pk, [x, y]]) => [pk, (100 * x) / y, pc(x, y)]).sort((a, b) => b[1] - a[1]);
  console.log(tag + ' ' + name + ': wins ' + pc(w, m) + ' of ' + m + ' v L' + level + ' (' + Object.entries(byF).map(([id, [x, y]]) => id + ' ' + pc(x, y)).join(', ') + ') | maxPair ' + pairs[0][0] + ' ' + pairs[0][2] + ' | pairs: ' + pairs.map((p) => p[0] + ' ' + p[2]).join(', '));
};

if (+(arg.habits ?? 1)) { const H = makeHabits(level), hn = +(arg.hn || Math.max(4, Math.round(n / 2))); for (const hnName of (arg.onlyH ? arg.onlyH.split(',') : Object.keys(H))) runVsBot('HABIT', hnName, H[hnName], hn); }
if (+(arg.lines ?? 1)) { const ln = +(arg.ln || Math.max(4, Math.round(n / 2))), want = arg.only ? arg.only.split(',') : ['headkick', 'underhook', 'kicklow', 'locker', 'toprider', 'legs', 'shots', 'pull', 'stall', 'random']; for (const Ln of want) if (LINES[Ln]) runVsBot('LINE', Ln, LINES[Ln], ln); }
if (+(arg.think ?? 0)) { let w = 0, m = 0; const two = oddsBot(2), one = oddsBot(1), tn = +(arg.tn || Math.max(4, Math.round(n / 2)));
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < tn; j++) { const s = seed * 9000 + i++, k = j % 2, G = bout(k ? b : a, k ? a : b, s, k ? [one, two] : [two, one]); w += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; m++; } }
  console.log('THINK: level-2 bot wins ' + pc(w, m) + ' of ' + m + ' v level-1 bot'); }
console.log('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)'); }
