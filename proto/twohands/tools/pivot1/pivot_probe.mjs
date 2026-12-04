// PIVOT1 probe (S597): the Pivot answer on the rules COPY, look-ahead (level-1) bots, every pairing, both corners.
//   node proto/twohands/tools/pivot1/pivot_probe.mjs mode=off|on|all|reader|blind [seed=1] [n=40] [q=0.2] [tune=k:v,...] [trial=1]
// FINAL numbers (after two tuning rounds) are the TUNE defaults below via FINAL; tune= overrides.
// mode off = pivot 0 (today), on = pivot 1 both plain bots; all = one corner pivots whenever it may (the hole check);
// reader = one corner pivots when the first punch shown is STRAIGHT in a combination of 2+, never on a hook; blind = one
// corner pivots at rate q whatever it sees. The tracked ("habit") corner alternates; its opponent is the plain bot.
// One JSON line out: PIVOT1_PROBE {...}. n = bouts for each ordered pairing (6 pairings: n 40 = 240 bouts).
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, answers, POOL, CARDS, TUNE, rngOf } from './fight4_rules_pivot.mjs';
import { oddsBot, BOT } from './fight4_bots_pivot.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const mode = arg.mode || 'on', seed = +(arg.seed || 1), n = +(arg.n || 40), q = +(arg.q || 0.2);
TUNE.pivot = mode === 'off' ? 0 : 1;
const FINAL = { pvStr: 40, pvHook: 15, pvHookCrit: 8, pvAngle: 15, pvAngleDef: 15, pvHookCut: 1 }; if (!+arg.raw) { Object.assign(TUNE, FINAL); BOT.ang = 4; }
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) BOT[k.slice(4)] = +v; else TUNE[k] = +v; }
const base = oddsBot(1), pv = (G) => answers(G).find((a) => a.t === 'pivot');
const noPv = (G, r) => { const a = base.answer(G, r); return a.t === 'pivot' ? answers(G).find((x) => x.t === 'block' && x.zone === CARDS[G.cur.combo[0]].zone) || { t: 'none' } : a; };
const HAB = {
  off: base, on: base,
  all: { ...base, answer: (G, r) => pv(G) || base.answer(G, r) },
  reader: { ...base, answer: (G, r) => { const c = CARDS[G.cur.combo[0]]; return (c.line === 'straight' && G.cur.combo.length >= 2 && pv(G)) || noPv(G, r); } },
  /* P5b: the look-ahead bot, but its own pivot choices are replaced by pivots at random at rate q (the same rate, no reading) */
  blindq: { ...base, answer: (G, r) => { const a = base.answer(G, r), p = pv(G); if (p && r() < q) return p; return a.t === 'pivot' ? answers(G).find((x) => x.t === 'block' && x.zone === CARDS[G.cur.combo[0]].zone) || { t: 'none' } : a; } },
  heavy: { ...base, answer: (G, r) => (CARDS[G.cur.combo[0]].line !== 'hook' && pv(G)) || base.answer(G, r) },
  blind: { ...base, answer: (G, r) => (r() < q && pv(G)) || noPv(G, r) },
};
const hab = HAB[mode]; if (!hab) throw new Error('mode ' + mode);
const ids = Object.keys(POOL), S = { bouts: 0, hw: 0, early: 0, style: {}, st: {}, hookAt: [0, 0], hookFirst: [0, 0], habAns: 0, habPv: 0, ms: Date.now() };
let i = 0;
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, k = j % 2, G = newGame(k ? b : a, k ? a : b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)], bots = k ? [base, hab] : [hab, base]; let g = 0;
  while (!G.over && g++ < 3000) {
    if (G.phase === 'lead') { const L = G.lead, p = bots[L].lead(G, r[L]); if (L !== k) { for (const id of p.combo) { S.hookAt[1]++; if (CARDS[id].line === 'hook') S.hookAt[0]++; } if (p.combo.length) { S.hookFirst[1]++; if (CARDS[p.combo[0]].line === 'hook') S.hookFirst[0]++; } } setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k, x = bots[o].answer(G, r[o]); if (o === k) { S.habAns++; if (x.t === 'pivot') S.habPv++; } setAnswer(G, x); }
    else if (G.phase === 'react') { const w = G.win.who; react(G, bots[w].react(G, r[w])); } else throw new Error('stuck ' + G.phase); }
  if (+arg.trial && i === 1) console.log(G.log.map((l) => `  R${l.r}.${l.x} [${l.d}] ${l.t}`).join('\n'));
  S.bouts++; const v = G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; S.hw += v; if (!G.how.startsWith('the judges')) S.early++;
  for (const [kk, id] of [[0, G.f[0].id], [1, G.f[1].id]]) { S.style[id] ||= [0, 0]; S.style[id][0] += G.winner === kk ? 1 : G.winner < 0 ? 0.5 : 0; S.style[id][1]++; }
  for (const [kk, x] of Object.entries(G.stats)) S.st[kk] = (S.st[kk] || 0) + x; } }
S.ms = Date.now() - S.ms;
console.log('PIVOT1_PROBE ' + JSON.stringify({ mode, seed, n, q, tune: arg.tune || '', ...S }));
