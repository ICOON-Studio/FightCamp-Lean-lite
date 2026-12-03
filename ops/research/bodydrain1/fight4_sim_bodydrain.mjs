// FIGHT4 sim (S587): the odds bot v itself (every pairing, both corners), the fixed lines, the thinking premium, the one-roll test.
//   node proto/twohands/core/fight4_sim.mjs [n=10] [seed=1] [level=1] [lines=1] [think=0] [flip=0] [N=60] [tune=k:v,card.f:v,fighter.attr:v,bot.k:v] [ids=silk,iron] [log=1]
// The bars (FIGHT_SCOPE_S586): styles 42-58, pairings 40-60, fixed lines under 10% (random under 10 = the bot beats random 90%+),
// level 2 beats level 1 70-85%, one re-rolled roll changes the winner in under 15% of bouts, crits 3-6 a bout a man,
// knockdowns 0.3-0.8 a bout, 25-40% of bouts ending early.
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, POOL, CARDS, TUNE, rngOf } from './fight4_rules.mjs';
import { oddsBot, LINES, BOT } from './fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = +v; }
if (arg.N) BOT.N = +arg.N;
const n = +(arg.n || 10), seed = +(arg.seed || 1), level = +(arg.level || 1), ids = arg.ids ? arg.ids.split(',') : Object.keys(POOL), t0 = Date.now();

function bout(a, b, s, bots, flip) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)], led = [0, 0], combo = {}; let guard = 0, re = 0; if (flip) { G.flipAt = flip[0]; G.flipTo = flip[1]; G.flipSeed = flip[2]; }
  while (!G.over && guard++ < 3000) { if (flip && !re && G.rolls >= flip[0]) { re = 1; r[0] = rngOf(flip[2] * 3 + 1); r[1] = rngOf(flip[2] * 5 + 2); }
    if (G.phase === 'lead') { const k = G.lead, p = bots[k].lead(G, r[k]); led[k]++; { const at = `${G.f[k].id} leads at ${G.x[1] - G.x[0]}`; combo[at] = (combo[at] || 0) + 1; } const key = p.combo.length ? p.combo.length + ' punches' : p.step === 'none' ? 'a breath' : 'step only'; combo[key] = (combo[key] || 0) + 1; for (const id of p.combo) combo['#' + id] = (combo['#' + id] || 0) + 1; if (p.step !== 'none') combo['step ' + p.step] = (combo['step ' + p.step] || 0) + 1; setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bots[o].answer(G, r[o])); }
    else if (G.phase === 'react') { const w = G.win.who; react(G, bots[w].react(G, r[w])); }
    else throw new Error('stuck in phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end');
  return { G, led, combo }; }

const fair0 = oddsBot(level); if (+arg.split) { LINES.comboL = { ...fair0, lead: LINES.combo.lead }; LINES.comboD = { ...LINES.combo, lead: fair0.lead }; LINES.blockHi = { ...fair0, answer: LINES.combo.answer }; for (const k of Object.keys(LINES)) if (!['combo', 'comboL', 'comboD', 'blockHi'].includes(k)) delete LINES[k]; }   /* FIGHT4BAL1 split=1: the combo line's lead half and answer half apart */
const fair = fair0, W = {}, PR = {}, LED = {}, FS = {}, S = { bouts: 0, early: 0, draws: 0, st: {}, how: {}, combo: {}, flips: 0, flipN: 0, stEnd: 0 }; let i = 0; const Z = { mex: 0, zero: 0, tex: 0, thr: 0, body: 0, tired: 0, drain: 0 };
const pc = (x, y) => `${Math.round((100 * x) / Math.max(1, y))}%`;
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, { G, led, combo } = bout(a, b, s, [fair, fair]);
  S.bouts++; { let tir = 0; for (const l of G.log) { if (l.s && l.s.some((x) => x[2] <= TUNE.tired)) tir = 1; if (l.start && l.s) for (const x of l.s) { Z.mex++; if (x[2] <= 0) Z.zero++; if (x[2] <= TUNE.tired) Z.tex++; } if (l.p && l.id) { Z.thr++; if (CARDS[l.id].zone === 'body') Z.body++; } } Z.tired += tir; Z.drain += G.stats.drain || 0; } if (!G.how.startsWith('the judges')) S.early++; if (G.winner < 0) S.draws++; S.how[G.how || 'draw'] = (S.how[G.how || 'draw'] || 0) + 1; S.stEnd += G.f[0].st / G.f[0].stMax + G.f[1].st / G.f[1].stMax;
  { const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q; PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++; }
  for (const [k, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; LED[id] ||= [0, 0]; LED[id][0] += led[k]; LED[id][1] += led[0] + led[1]; const f = G.f[k]; FS[id] ||= [0, 0, 0, 0, 0]; FS[id][0] += f.dealt; FS[id][1] += f.thrownN || 0; FS[id][2] += f.landedN || 0; FS[id][3] += f.crits || 0; FS[id][4]++; }
  for (const [k, v] of Object.entries(G.stats)) S.st[k] = (S.st[k] || 0) + v; for (const [k, v] of Object.entries(combo)) S.combo[k] = (S.combo[k] || 0) + v;
  if (arg.log && s === seed * 1000) console.log(G.log.map((l) => `  R${l.r}.${l.x} ${l.t}`).join('\n'));
  if (+arg.flip && j % 3 === 0) { const fr = rngOf(s * 13 + 1), at = 1 + Math.floor(fr() * G.rolls), M = +(arg.flipM || 6), p = [0, 0]; for (const [q, to] of [[0, 1], [1, 100]]) for (let m = 0; m < M; m++) { const w = bout(a, b, s, [fair, fair], [at, to, 1000 + m * 17 + q]).G.winner; p[q] += (w === 0 ? 1 : w < 0 ? 0.5 : 0) / M; }
    S.flipN++; S.flips += Math.abs(p[0] - p[1]); if (Math.abs(p[0] - p[1]) >= 0.5) S.flipBig = (S.flipBig || 0) + 1; } } }
const st = S.st, per = (x) => ((x || 0) / S.bouts).toFixed(1), g = (k) => st[k] || 0, thr = g('thrownL') + g('thrownD'), ansN = Object.entries(st).filter(([k]) => k.startsWith('ans_')), ansT = ansN.reduce((t, x) => t + x[1], 0);
console.log(`FIGHT4_SIM n=${n} seed=${seed} level=${level} N=${BOT.N} tune=${arg.tune || '-'} bouts=${S.bouts} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
console.log(`win %: ${Object.entries(W).map(([id, [w, m]]) => `${id} ${pc(w, m)}`).join(', ')}; ending early ${pc(S.early, S.bouts)}, draws ${pc(S.draws, S.bouts)}`);
console.log(`how: ${Object.entries(S.how).map(([k, c]) => `${k} ${pc(c, S.bouts)}`).join(', ')}`);
console.log(`a bout: knockdowns ${per(g('kd'))}, crits a man ${((g('critL') + g('critD')) / S.bouts / 2).toFixed(1)}, lead changes ${per(g('leadChange'))} of ${per(g('exch'))} exchanges, breaths ${per(g('breath'))}, clinches ${per(g('clinch'))}, guard breaks ${per(g('breaks'))}, stamina left at the end ${pc(S.stEnd, S.bouts * 2)}`);
console.log(`the lead: ${Object.entries(LED).map(([id, [x, y]]) => `${id} ${pc(x, y)}`).join(', ')}`);
console.log(`a man a bout: ${Object.entries(FS).map(([id, x]) => `${id} damage ${(x[0] / x[4]).toFixed(0)}, thrown ${(x[1] / x[4]).toFixed(0)}, landed ${(x[2] / x[4]).toFixed(0)}, crits ${(x[3] / x[4]).toFixed(1)}`).join('; ')}`);
console.log(`punches ${thr} (leader ${g('thrownL')}): hit ${pc(g('hitL') + g('hitD'), thr)}, crit ${pc(g('critL') + g('critD'), thr)}, blocked ${pc(g('blockedL'), thr)}, slipped ${pc(g('slippedL'), thr)}, missed ${pc(g('missL') + g('missD'), thr)}, short ${pc(g('shortL') + g('shortD'), thr)}; body damage ${pc(g('dmg_body'), g('dmg_body') + g('dmg_head'))}`);
console.log(`answers: ${ansN.sort((x, y) => y[1] - x[1]).map(([k, c]) => `${k.slice(4)} ${pc(c, ansT)}`).join(', ')}`);
console.log(`windows a bout: ${['counter', 'hurt', 'press'].map((k) => `${k} ${per(g('win_' + k))}`).join(', ')}; chosen: ${Object.entries(st).filter(([k]) => k.startsWith('re_')).map(([k, c]) => `${k.slice(3)} ${per(c)}`).join(', ')}`);
console.log(`leads: ${Object.entries(S.combo).filter(([k]) => !k.startsWith('#') && !k.includes(' leads at ')).sort((x, y) => y[1] - x[1]).map(([k, c]) => `${k} ${per(c)}`).join(', ')}`);
if (TUNE.leadGuard) console.log(`the leader's guard a bout: played ${per(g('guardL'))}, stopped a trade ${per(g('guardStop'))}`);
if (TUNE.feintAny || +arg.feintStats) console.log(`feints a bout: ${per(g('feint'))} (slot 1 ${per(g('feint_s1'))}, slot 2 ${per(g('feint_s2'))}, slot 3 ${per(g('feint_s3'))}), bit ${per(g('feint_bit'))}, held ${per(g('feint_held'))}, punished ${per(g('feint_punish'))}, in a 3-punch combination slot 1 ${per(g('feint3_s1'))} slot 2 ${per(g('feint3_s2'))}; an extra fake (3 real + 1) slot 1 ${per(g('feintX_s1'))} slot 2 ${per(g('feintX_s2'))} slot 3 ${per(g('feintX_s3'))}; the leader lands by answer: ${Object.keys(st).filter((k) => k.startsWith('lt_')).sort().map((k) => `${k.slice(3)} ${pc(g('ll_' + k.slice(3)), g(k))} of ${g(k)}`).join(', ')}`);   /* FEINTANY1 */
if (TUNE.corner) console.log(`the corner a bout: legs ${per(g('corner_legs'))}, body ${per(g('corner_body'))}, head ${per(g('corner_cut'))}`);
if (TUNE.moves) console.log(`moves a bout: before the punches ${per(g('mv_pre'))}, between two punches ${per(g('mv_mid'))}, after the last ${per(g('mv_exit'))}`);
console.log(`punches a bout: ${Object.entries(S.combo).filter(([k]) => k.startsWith('#')).sort((x, y) => y[1] - x[1]).map(([k, c]) => `${k.slice(1)} ${per(c)}`).join(', ')}`);
console.log(`where: ${Object.entries(S.combo).filter(([k]) => k.includes(' leads at ')).sort().map(([k, c]) => `${k} ${per(c)}`).join(', ')}`);
if (+arg.flip) console.log(`ONE ROLL forced low v high (${+(arg.flipM || 6)} fresh continuations each): it moves the win chance by ${pc(S.flips, S.flipN)} on average over ${S.flipN} rolls; by half or more in ${pc(S.flipBig || 0, S.flipN)} of them`);
if (+(arg.lines ?? 1)) for (const L of Object.keys(LINES)) { let w = 0, m = 0;
  for (const a of ids) for (const b of ids) for (let j = 0; j < Math.max(1, Math.round(n / 3)); j++) { const s = seed * 5000 + i++, k = j % 2, bots = k ? [fair, LINES[L]] : [LINES[L], fair], { G } = bout(a, b, s, bots); w += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; m++; }
  console.log(`LINE ${L}: wins ${pc(w, m)} of ${m} v the odds bot`); }
if (+arg.think) { let w = 0, m = 0; const two = oddsBot(2), one = oddsBot(1);
  for (const a of ids) for (const b of ids) for (let j = 0; j < Math.max(2, Math.round(n / 3)); j++) { const s = seed * 9000 + i++, k = j % 2, { G } = bout(a, b, s, k ? [one, two] : [two, one]); w += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; m++; }
  console.log(`THINK: the two-step bot wins ${pc(w, m)} of ${m} v the one-step bot`); }
console.log(`BODYDRAIN: body punches ${pc(Z.body, Z.thr)} of punches thrown; tired reached in ${pc(Z.tired, S.bouts)} of bouts; a man at 0 stamina ${pc(Z.zero, Z.mex)} of man-exchanges (tired ${pc(Z.tex, Z.mex)}); stamina drained a bout ${(Z.drain / S.bouts).toFixed(1)}`);
console.log(`pairs: ${Object.entries(PR).map(([k, [w, m]]) => `${k} ${pc(w, m)} of ${m}`).join(', ')}`);
console.log(`(${((Date.now() - t0) / 1000).toFixed(0)} s)`);
