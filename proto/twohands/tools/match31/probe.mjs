// MATCH31 (S597) probe: AGONIA's match-the-last-card (A), 31's bust (B), both (C) v today (0), on the COPY of the rules.
//   node proto/twohands/tools/match31/probe.mjs v=A seed=30 n=240 [arms=R,B,D,S] [tune=k:v,...] [margin=2] > E:/FightCamp/wt_tmp/MATCH31/x.log
// Arms (every pairing of the three boxers, corners alternating, the same bout seeds in each arm), the tested man v the level-1 look-ahead bot:
//   R  reader v reader: balance (leads, lead kept, endings), DEPTH (real choices a turn, "you pass"), counters, specials, busts
//   B  BLIND answerer: leads and reacts as the bot, ANSWERS at random among the legal answers (HIDDEN1's measure) -> PREMIUM = 50 - win %
//   D  always the LONGEST legal chain (the best of those by the bot's look-ahead) - the degenerate check, must not win 60%+
//   S  always SITS AT THE LINE: the plan with the most load under the line (bust variants only) - must not win 60%+
// One JSON line per arm (RESULT ...).
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, answers, ansKey, POOL, CARDS, TUNE, rngOf, setVariant, loadOf, fiOf } from './fight4_rules.mjs';
import { oddsBot, BOT, LAST } from './fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const v = setVariant(arg.v || '0');
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, x] = kv.split(':'); if (k.startsWith('bot.')) BOT[k.slice(4)] = +x; else TUNE[k] = +x; }
if (TUNE.bust) TUNE.comboMax = TUNE.seqMax;
const seed = +(arg.seed || 30), n = +(arg.n || 240), margin = +(arg.margin || 2), arms = (arg.arms || (TUNE.bust ? 'R,B,D,S' : 'R,B,D')).split(','), nDeg = +(arg.nDeg || n);
const ids = Object.keys(POOL).filter((id) => !POOL[id].kb && !(POOL[id].deck && POOL[id].deck !== 'boxing'));
const reader = oddsBot(1);
const real = (p) => p.combo.length - (p.feint ? 1 : 0);
const filtered = (fn) => ({ lead: (G, r) => { BOT.planFilter = fn; try { return reader.lead(G, r); } finally { BOT.planFilter = null; } }, answer: reader.answer, react: reader.react });
const longest = filtered((G, all) => { const m = Math.max(...all.map(real)); return all.filter((p) => real(p) === m); });
const atLine = filtered((G, all) => { const L = (p) => loadOf(p.combo, fiOf(p)); const m = Math.max(...all.map(L)); return all.filter((p) => L(p) === m); });
const blind = { lead: reader.lead, react: reader.react, answer: (G, r) => { const A = answers(G); return A[Math.floor(r() * A.length)]; } };
const key = (p) => (p.combo.length ? p.combo[0] + (p.feint && !p.fi ? '*' : '') : 'none');
function bout(a, b, s, bots, S, side) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)], led = [0, 0]; let guard = 0;
  while (!G.over && guard++ < 3000) {
    if (G.phase === 'lead') { const k = G.lead; led[k]++; LAST.on = S ? 1 : 0; LAST.vals = []; const p = bots[k].lead(G, r[k]); LAST.on = 0;
      if (S) { S.turns++; if (!LAST.nPunch) S.pass++; S.open += LAST.nOpen || 0; const best = new Map(); for (const [q, x] of LAST.vals) { const kk = key(q); if (!best.has(kk) || best.get(kk) < x) best.set(kk, x); }
        const top = Math.max(...best.values()), real2 = [...best.entries()].filter(([kk, x]) => kk !== 'none' && x >= top - margin).length; S.real += real2; if (real2 > 2) S.real3++; if (real2 >= 2) S.real2++; if ([...best.entries()].filter(([kk, x]) => kk !== 'none' && x >= top - 2 * margin).length > 2) S.real3m4++;
        if (p.combo.length) { const id = p.feint && !p.fi ? p.combo[1] : p.combo[0]; S.lead[id] = (S.lead[id] || 0) + 1; S.leads++; S.len[real(p)] = (S.len[real(p)] || 0) + 1; if (TUNE.bust) { S.load += loadOf(p.combo, fiOf(p)); } } }
      setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; LAST.on = S ? 1 : 0; LAST.avals = []; const a2 = bots[o].answer(G, r[o]); LAST.on = 0;
      if (S) { const kk = ansKey(a2); S.ans[kk] = (S.ans[kk] || 0) + 1; S.ansN++; const m = new Map(); for (const [q, x] of LAST.avals) { const k2 = ansKey(q) + (q.id || ''); if (!m.has(k2) || m.get(k2) < x) m.set(k2, x); } if (m.size) { const top = Math.max(...m.values()); S.areal += [...m.values()].filter((x) => x >= top - margin).length; S.adec++; } }
      setAnswer(G, a2); }
    else if (G.phase === 'react') { const w = G.win.who; react(G, bots[w].react(G, r[w])); }
    else throw new Error('stuck in phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end');
  if (S && led[0] !== led[1]) { S.ledMore++; const m = led[0] > led[1] ? 0 : 1; S.ledWon += G.winner === m ? 1 : G.winner < 0 ? 0.5 : 0; }
  if (S) { for (const l of G.log) if (l.lead !== undefined && l.lk !== undefined && l.why !== undefined) { S.ex++; if (l.lead === l.lk) S.kept++; }
    for (const k2 of ['combos', 'bust', 'cleanCtr', 'sp7', 'sp8', 'sp9', 'open8', 'kd', 'exch', 'feint', 'clinch']) S.st[k2] = (S.st[k2] || 0) + (G.stats[k2] || 0); }
  return G; }
const t0 = Date.now();
for (const arm of arms) { if (arm === 'S' && !TUNE.bust) continue; const S = arm === 'R' ? { turns: 0, pass: 0, open: 0, real: 0, real2: 0, real3: 0, real3m4: 0, lead: {}, leads: 0, len: {}, load: 0, ans: {}, ansN: 0, areal: 0, adec: 0, ex: 0, kept: 0, ledMore: 0, ledWon: 0, st: {} } : null; let w = 0, m = 0, early = 0, i = 0;
  const me = arm === 'B' ? blind : arm === 'D' ? longest : arm === 'S' ? atLine : reader, N = arm === 'D' || arm === 'S' ? nDeg : n;
  const per = Math.max(1, Math.round(N / (ids.length * (ids.length - 1))));
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < per; j++) { const s = seed * 100000 + i++, k = j % 2, G = bout(k ? b : a, k ? a : b, s, k ? [reader, me] : [me, reader], S);
    w += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; m++; if (!G.how.startsWith('the judges')) early++; } }
  console.log('RESULT ' + JSON.stringify({ v, tune: arg.tune || '', seed, arm, bouts: m, win: w, early, ...(S || {}), secs: Math.round((Date.now() - t0) / 1000) })); }
console.log('MATCH31_PROBE_DONE');
