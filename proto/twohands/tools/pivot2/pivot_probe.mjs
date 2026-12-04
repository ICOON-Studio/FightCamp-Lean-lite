// PIVOT2 probe (S597): the pivot WINDOW (his next card shown after his first straight punch) on the rules COPY, look-ahead (level-1) bots.
//   node proto/twohands/tools/pivot2/pivot_probe.mjs mode=off|on|all|never|reader|blind|trial [seed=1] [n=40] [q=0.5] [tune=k:v,bot.k:v] [lead=0|1]
// off = pivot 0 (today); on = pivot on, both men the plain look-ahead bot; the tracked corner (alternating) v the plain bot in the rest:
// all = pivots in every pivot window; never = never pivots; reader = pivots when the SHOWN card is straight, stays on anything else;
// blind = pivots in a window at rate q whatever it shows. trial = one bout of mode on, every log line printed.
// One JSON line out: PIVOT2_PROBE {...}. n = bouts for each ordered pairing (6 pairings: n 40 = 240 bouts).
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, POOL, CARDS, TUNE, rngOf } from './fight4_rules_pivot.mjs';
import { oddsBot, BOT } from './fight4_bots_pivot.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const trial = arg.mode === 'trial', mode = trial ? 'on' : arg.mode || 'on', seed = +(arg.seed || 1), n = trial ? 1 : +(arg.n || 40), q = +(arg.q || 0.5);
TUNE.pivot = mode === 'off' ? 0 : 1; TUNE.pvHookCut = 1; BOT.ang = 4;
if (arg.lead !== undefined) TUNE.pvLead = +arg.lead;
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) BOT[k.slice(4)] = +v; else TUNE[k] = +v; }
const base = oddsBot(1), pvOf = (G) => G.win.opts.find((x) => x.t === 'pivot'), stay = (G) => G.win.opts.find((x) => x.t === 'stay');
const habReact = (f) => ({ ...base, react: (G, r) => (G.win.kind === 'pivot' ? (f(G, r) ? pvOf(G) : stay(G)) : base.react(G, r)) });
const HAB = { off: base, on: base, all: habReact(() => 1), never: habReact(() => 0),
  reader: habReact((G) => CARDS[G.win.opts[0].show].line === 'straight'), blind: habReact((G, r) => r() < q) };
const hab = HAB[mode]; if (!hab) throw new Error('mode ' + mode);
const ids = Object.keys(POOL), S = { bouts: 0, hw: 0, early: 0, style: {}, st: {}, hookAt: [0, 0], second: [0, 0], habAns: 0, habWin: 0, habPv: 0, habOff: 0, habInto: 0, habFeint: 0, habShowS: 0, habPvS: 0, ms: Date.now() };
let i = 0;
outer: for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, k = j % 2, G = newGame(k ? b : a, k ? a : b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)], bots = k ? [base, hab] : [hab, base], mine = []; let g = 0;
  while (!G.over && g++ < 3000) {
    if (G.phase === 'lead') { const L = G.lead, p = bots[L].lead(G, r[L]); if (L !== k) { for (const id of p.combo) { S.hookAt[1]++; if (CARDS[id].line === 'hook') S.hookAt[0]++; } if (p.combo.length > 1 && CARDS[p.combo[0]].line === 'straight') { S.second[1]++; if (CARDS[p.combo[1]].line !== 'straight') S.second[0]++; } } setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k, x = bots[o].answer(G, r[o]); if (o === k) S.habAns++; setAnswer(G, x); }
    else if (G.phase === 'react') { const w = G.win.who, kind = G.win.kind, cur = G.cur, sh = kind === 'pivot' ? CARDS[G.win.opts[0].show].line === 'straight' : 0, x = bots[w].react(G, r[w]);
      if (kind === 'pivot' && w === k) { S.habWin++; if (sh) S.habShowS++; if (x.t === 'pivot') { S.habPv++; if (sh) S.habPvS++; mine.push(cur); } } react(G, x); } else throw new Error('stuck ' + G.phase); }
  for (const c of mine) { if (c.pvAng) S.habOff++; if (c.pvInto) S.habInto++; if (c.pvFeint) S.habFeint++; }
  if (trial) console.log(G.log.map((l) => `  R${l.r}.${l.x} [${l.d}] ${l.t}`).join('\n'));
  S.bouts++; const v = G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; S.hw += v; if (!G.how.startsWith('the judges')) S.early++;
  for (const [kk, id] of [[0, G.f[0].id], [1, G.f[1].id]]) { S.style[id] ||= [0, 0]; S.style[id][0] += G.winner === kk ? 1 : G.winner < 0 ? 0.5 : 0; S.style[id][1]++; }
  for (const [kk, x] of Object.entries(G.stats)) S.st[kk] = (S.st[kk] || 0) + x;
  if (trial) break outer; } }
S.ms = Date.now() - S.ms;
console.log('PIVOT2_PROBE ' + JSON.stringify({ mode, seed, n, q, lead: TUNE.pvLead, tune: arg.tune || '', ...S }));
