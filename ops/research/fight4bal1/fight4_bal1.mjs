// FIGHT4BAL1 (S596): the style table with one card taken from one fighter (paired seeds), and how each fighter uses his light openers.
//   node fight4_bal1.mjs [n=30] [seed=30] [level=1] [tune=k:v,...] [drop=silk:bjab] [ids=silk,iron,ghost]
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, POOL, CARDS, TUNE, rngOf } from './fight4_rules.mjs';
import { oddsBot, BOT } from './fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = +v; }
const drop = {}; for (const x of (arg.drop || '').split(',').filter(Boolean)) { const [id, c] = x.split(':'); (drop[id] ||= []).push(c); }
const n = +(arg.n || 30), seed = +(arg.seed || 30), level = +(arg.level || 1), ids = arg.ids ? arg.ids.split(',') : Object.keys(POOL), bot = oddsBot(level), t0 = Date.now();
const W = {}, PR = {}, U = {}; let i = 0, early = 0, m = 0;
const u = (id) => (U[id] ||= { leads: 0, open: {}, bjabHead: 0, bjabLanded: 0, followCrit: 0, follow: 0, dmg: 0, ex: {} });
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let guard = 0, pend = null; const close = (q) => { const x = u(q.id), key = q.op, a = (q.cur && q.cur.ans0) || (q.cur && q.cur.ans && q.cur.ans.t) || '?'; const o = (x.ex[key] ||= { n: 0, net: 0, keep: 0, ans: {} }); o.n++; o.net += (G.f[q.k].dealt - q.d0) - (G.f[1 - q.k].dealt - q.e0); if (!G.over && G.lead === q.k) o.keep++; o.ans[a] = (o.ans[a] || 0) + 1; pend = null; };
  for (const f of G.f) if (drop[f.id]) f.list = f.list.filter((c) => !drop[f.id].includes(c));
  while (!G.over && guard++ < 3000) { if (G.phase === 'lead') { const k = G.lead, p = bot.lead(G, r[k]); const x = u(G.f[k].id); if (pend) close(pend); if (p.combo.length) { pend = { id: G.f[k].id, k, op: p.combo[0], n: p.combo.length, d0: G.f[k].dealt, e0: G.f[1 - k].dealt, lead: k }; x.leads++; x.open[p.combo[0]] = (x.open[p.combo[0]] || 0) + 1; if (p.combo[0] === 'bjab' && p.combo.slice(1).some((c) => CARDS[c].zone === 'head')) x.bjabHead++; } setLead(G, p); if (pend) pend.cur = G.cur; }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bot.answer(G, r[o])); } else if (G.phase === 'react') { const w = G.win.who; react(G, bot.react(G, r[w])); } else throw new Error('stuck ' + G.phase); }
  if (pend) close(pend); pend = null;
  m++; if (!G.how.startsWith('the judges')) early++;
  for (const [k, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; u(id).dmg += G.f[k].dealt; }
  { const key = a < b ? a + ' v ' + b : b + ' v ' + a, first = a < b ? 0 : 1; PR[key] ||= [0, 0]; PR[key][0] += G.winner === first ? 1 : G.winner < 0 ? 0.5 : 0; PR[key][1]++; } } }
const pc = (x, y) => (100 * x / Math.max(1, y)).toFixed(1);
console.log('BAL1 n=' + n + ' seed=' + seed + ' level=' + level + ' tune=' + (arg.tune || '-') + ' drop=' + (arg.drop || '-') + ' bouts=' + m);
console.log('STYLES ' + ids.map((id) => id + ' ' + pc(W[id][0], W[id][1])).join(' / ') + '; early ' + pc(early, m));
console.log('PAIRS ' + Object.entries(PR).map(([k, [w, t]]) => k + ' ' + pc(w, t)).join(' / '));
for (const id of ids) { const x = U[id]; console.log('USE ' + id + ': leads ' + x.leads + ', opens ' + Object.entries(x.open).sort((p, q) => q[1] - p[1]).map(([c, v]) => c + ' ' + pc(v, x.leads)).join(' ') + '; bjab then head ' + pc(x.bjabHead, x.leads) + '; damage a bout ' + (x.dmg / W[id][1]).toFixed(1)); }
for (const id of ids) console.log('OPEN ' + id + ': ' + Object.entries(U[id].ex).filter(([, o]) => o.n >= 20).sort((p, q) => q[1].n - p[1].n).map(([c, o]) => c + ' n' + o.n + ' net ' + (o.net / o.n).toFixed(2) + ' keeps ' + pc(o.keep, o.n) + ' ans[' + Object.entries(o.ans).sort((p, q) => q[1] - p[1]).slice(0, 4).map(([t, v]) => t + ' ' + pc(v, o.n)).join(' ') + ']').join(' | '));
console.log('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
