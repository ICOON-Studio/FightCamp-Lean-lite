// KICKFIGHT2 (S597) balance probe - the population and bots both KICKFIGHT1 critics asked for.
//   node proto/twohands/tools/kickfight2/kb_probe.mjs mode=kk|bk|think|trial seed=1 n=240 lv=1|2 [kick=4,6,8] [tune=k:v,...] [bot=k:v,...] [card=id.field:v,...]
// kk = kickboxer v kickboxer; bk = a boxing-deck man v a kickboxing-deck man (both orders, boxer kicking 3);
// think = the THINKING PREMIUM: in kk bouts red answers every hidden kick by a fixed rule (pol=read|body|head|in|roll|back) and
//   lets his bot play the rest; the premium is read's win % minus the best fixed habit's;
// trial = one printed kk bout with every legs change (the feedback-loop rep), then a 24-bout kk run.
// Each kickboxer's kicking cycles through kick= (4 / 6 / 8) by bout, so the check and the kick hit are tested across a spread.
import * as R from '../../core/fight4_rules.mjs'; import * as B from '../../core/fight4_bots.mjs';
const A = Object.fromEntries(process.argv.slice(2).map((x) => x.split('='))), mode = A.mode || 'kk', seed = +(A.seed || 1), N = +(A.n || (mode === 'trial' ? 24 : 240)), lv = +(A.lv || 1);
const KS = (A.kick || '4,6,8').split(',').map(Number), pol = A.pol || 'read';
if (A.tune) for (const kv of A.tune.split(',')) { const [k, v] = kv.split(':'); R.TUNE[k] = +v; }
if (A.bot) for (const kv of A.bot.split(',')) { const [k, v] = kv.split(':'); B.BOT[k] = +v; }
if (A.card) for (const kv of A.card.split(',')) { const [k, v] = kv.split(':'), [id, f] = k.split('.'); R.CARDS[id][f] = +v; }
const ids = Object.keys(R.POOL), pairs = []; for (const a of ids) for (const b of ids) if (a !== b) pairs.push([a, b]);
const man = (id, ks) => ({ ...R.POOL[id], id, a: { ...R.POOL[id].a, kick: ks } });
const POL = { body: { t: 'block', zone: 'body' }, head: { t: 'block', zone: 'head' }, in: { t: 'in' }, roll: { t: 'roll' }, back: { t: 'back' } };
const hidden = (G) => G.kb && R.TUNE.kickHide && R.CARDS[G.cur.combo[0]].line === 'kick';
function polAnswer(G, r, bot) { if (!hidden(G)) return bot.answer(G, r); const A0 = R.answers(G), want = pol === 'read' ? (R.kickHigh(G.cur.combo[0]) ? POL.head : POL.body) : POL[pol];
  return A0.find((a) => a.t === want.t && (!want.zone || a.zone === want.zone)) || bot.answer(G, r); }
const out = { mode, seed, n: N, lv, pol: mode === 'think' ? pol : undefined, kick: KS, side: [0, 0, 0], boxer: [0, 0, 0], leadsK: 0, inLeadK: {}, leadsAll: 0, inLeadAll: {}, kicks: {}, legsHurt: 0, legsEnd: 0, how: {}, ansK: { low: {}, high: {} }, checks: [0, 0] };
function play(i, verbose) { const [a, b] = pairs[i % pairs.length], s = seed * 100003 + i, bx = mode === 'bk' ? Math.floor(i / pairs.length) % 2 : -1;
  const deck = mode === 'bk' ? [bx === 0 ? 'boxing' : 'kickboxing', bx === 1 ? 'boxing' : 'kickboxing'] : 'kickboxing';
  const ks = [0, 1].map((j) => (deck === 'kickboxing' || deck[j] === 'kickboxing' ? KS[(i + j) % KS.length] : R.TUNE.bxKick));
  const G = R.newGame(man(a, ks[0]), man(b, ks[1]), s, deck), r = [R.rngOf(s * 7 + 3), R.rngOf(s * 11 + 5)], bots = [B.oddsBot(lv), B.oddsBot(lv)]; let g = 0, lastLegs = G.f.map((f) => f.legs), hurtAt = 0;
  while (!G.over && g++ < 3000) {
    if (G.phase === 'lead') { const p = bots[G.lead].lead(G, r[G.lead]), kbMan = G.f[G.lead].deck === 'kickboxing';
      if (p.combo.length) { out.leadsAll++; for (const id of new Set(p.combo)) out.inLeadAll[id] = (out.inLeadAll[id] || 0) + 1; if (kbMan) { out.leadsK++; for (const id of new Set(p.combo)) out.inLeadK[id] = (out.inLeadK[id] || 0) + 1; } }
      R.setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k, hk = hidden(G), a = mode === 'think' && o === 0 ? polAnswer(G, r[o], bots[o]) : bots[o].answer(G, r[o]);
      if (hk) { const h = R.kickHigh(G.cur.combo[0]) ? 'high' : 'low', key = R.ansKey(a); out.ansK[h][key] = (out.ansK[h][key] || 0) + 1; } R.setAnswer(G, a); }
    else if (G.phase === 'react') R.react(G, bots[G.win.who].react(G, r[G.win.who]));
    else for (const k of [0, 1]) if (G.cornerDone[k] === null) R.setCorner(G, k, R.cornerAuto(G, k));
    if (!hurtAt && G.f.some((f) => R.hurtLegs(f))) hurtAt = 1;
    if (verbose) G.f.forEach((f, j) => { if (f.legs !== lastLegs[j]) { console.log(`  R${G.round} x${G.ex + 1} ${f.n} legs ${lastLegs[j]} -> ${f.legs}/${f.legsMax}${R.hurtLegs(f) ? ' HURT' : ''} (low kicks taken ${f.lowN})`); lastLegs[j] = f.legs; } }); }
  const w = G.winner; out.side[w < 0 ? 2 : w]++; if (bx >= 0) out.boxer[w < 0 ? 2 : w === bx ? 0 : 1]++;
  const hw = G.how.split(' (')[0]; out.how[hw] = (out.how[hw] || 0) + 1;
  for (const e of G.log) if (e.p && R.CARDS[e.id].kb) { const q = (out.kicks[e.id] ||= {}); q[e.res] = (q[e.res] || 0) + 1; if (e.id === 'lowk') { out.checks[1]++; if (e.res === 'checked') out.checks[0]++; } }
  if (hurtAt) out.legsHurt++; if (/legs/.test(G.how)) out.legsEnd++;
  if (verbose) console.log(`  ${G.f[0].n} v ${G.f[1].n}: ${w < 0 ? 'draw' : G.f[w].n + ' wins by ' + G.how}, cards ${G.score.join('-')}`);
  return G; }
if (mode === 'trial') { console.log('KBTRIAL one bout, every legs change:'); play(0, true); }
for (let i = 0; i < N; i++) play(i, false);
const pc = (x, t) => Math.round((1000 * x) / Math.max(1, t)) / 10;
const sum = { mode, seed, n: N, lv, pol: out.pol, red: pc(out.side[0], N), boxer: out.boxer[0] + out.boxer[1] ? pc(out.boxer[0], N) : undefined,
  kickerPlays: Object.fromEntries(Object.entries(out.inLeadK).sort((x, y) => y[1] - x[1]).map(([k, v]) => [k, pc(v, out.leadsK)])),
  allPlays: Object.fromEntries(Object.entries(out.inLeadAll).sort((x, y) => y[1] - x[1]).slice(0, 4).map(([k, v]) => [k, pc(v, out.leadsAll)])),
  trueKicks: pc(['lowk', 'bodyk', 'headk', 'teep'].reduce((t, id) => t + (out.inLeadK[id] || 0), 0), out.leadsK),
  legsHurt: pc(out.legsHurt, N), legsEnd: pc(out.legsEnd, N), checkRate: pc(out.checks[0], out.checks[1]), how: out.how, kicks: out.kicks, ansK: out.ansK };
console.log('KBPROBE2 ' + JSON.stringify(sum));
