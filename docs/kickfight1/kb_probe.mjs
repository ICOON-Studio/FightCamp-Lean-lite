// KICKFIGHT1 (S597) balance probe: node docs/kickfight1/kb_probe.mjs mode=kk|bk seed=1 n=240 [lv=1] [tune=k:v,k:v] [card=id.field:v,...]
// kk = kickboxer v kickboxer; bk = a boxing-deck man v a kickboxing-deck man (both orders). House bot (oddsBot), the pairs of POOL, mirror bouts left out.
import * as R from '../../proto/twohands/core/fight4_rules.mjs'; import * as B from '../../proto/twohands/core/fight4_bots.mjs';
const A = Object.fromEntries(process.argv.slice(2).map((x) => x.split('='))), mode = A.mode || 'kk', seed = +(A.seed || 1), N = +(A.n || 240), lv = +(A.lv || 1);
if (A.tune) for (const kv of A.tune.split(',')) { const [k, v] = kv.split(':'); R.TUNE[k] = +v; }
if (A.card) for (const kv of A.card.split(',')) { const [k, v] = kv.split(':'), [id, f] = k.split('.'); R.CARDS[id][f] = +v; }   /* card=bodyk.dmg:7,bodyk.hit:74 */
const ids = Object.keys(R.POOL), pairs = []; for (const a of ids) for (const b of ids) if (a !== b) pairs.push([a, b]);
const out = { mode, seed, n: N, lv, side: [0, 0, 0], styles: {}, boxer: [0, 0, 0], leads: 0, inLead: {}, thrown: {}, thrownAll: 0, how: {}, kicks: {}, legsHurt: 0, limpStops: 0, ex: 0, ans: {} };
for (let i = 0; i < N; i++) { const [a, b] = pairs[i % pairs.length], s = seed * 100003 + i, bx = mode === 'bk' ? (Math.floor(i / pairs.length) % 2) : -1, deck = mode === 'bk' ? [bx === 0 ? 'boxing' : 'kickboxing', bx === 1 ? 'boxing' : 'kickboxing'] : 'kickboxing';
  const G = R.newGame(a, b, s, deck), r = [R.rngOf(s * 7 + 3), R.rngOf(s * 11 + 5)], bots = [B.oddsBot(lv), B.oddsBot(lv)]; let g = 0;
  while (!G.over && g++ < 3000) { if (G.phase === 'lead') { const p = bots[G.lead].lead(G, r[G.lead]); if (p.combo.length) { out.leads++; for (const id of new Set(p.combo)) out.inLead[id] = (out.inLead[id] || 0) + 1; } R.setLead(G, p); }
    else if (G.phase === 'answer') R.setAnswer(G, bots[1 - G.cur.k].answer(G, r[1 - G.cur.k])); else if (G.phase === 'react') R.react(G, bots[G.win.who].react(G, r[G.win.who])); else for (const k of [0, 1]) if (G.cornerDone[k] === null) R.setCorner(G, k, R.cornerAuto(G, k)); }
  const w = G.winner; out.side[w < 0 ? 2 : w]++; for (const k of [0, 1]) { const st = G.f[k].style; out.styles[st] ||= [0, 0]; out.styles[st][1]++; if (w === k) out.styles[st][0]++; }
  if (bx >= 0) out.boxer[w < 0 ? 2 : w === bx ? 0 : 1]++;
  out.how[G.how.split(' (')[0]] = (out.how[G.how.split(' (')[0]] || 0) + 1;
  for (const e of G.log) { if (e.p) { out.thrown[e.id] = (out.thrown[e.id] || 0) + 1; out.thrownAll++; if (R.CARDS[e.id].line === 'kick' || e.id === 'knee') { const q = (out.kicks[e.id] ||= {}); q[e.res] = (q[e.res] || 0) + 1; } } }
  for (const [kk, v] of Object.entries(G.stats)) if (kk.startsWith('ans_')) out.ans[kk] = (out.ans[kk] || 0) + v;
  out.ex += G.stats.exch || 0; if (G.f.some((f) => R.hurtLegs(f))) out.legsHurt++; if (/legs/.test(G.how)) out.limpStops++; }
console.log('KBPROBE ' + JSON.stringify(out));
