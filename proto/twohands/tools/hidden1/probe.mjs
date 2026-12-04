// HIDDEN1 (S597) probe: how much of his lead should the defender see? On the COPY of the rules (TUNE.show 0..3).
//   node proto/twohands/tools/hidden1/probe.mjs show=1 seed=30 n=240 [arms=R,B,N] [oracle=1] > E:/FightCamp/wt_tmp/HIDDEN1/x.log
// Arms (every pairing of the fighters, corners alternating, the same bout seeds in each arm):
//   R  reader v reader (the level-1 look-ahead odds bot both sides): balance numbers, guess share, oracle agreement
//   B  BLIND answerer v reader: the blind man leads and reacts as the bot does, but ANSWERS at random among the legal answers
//   N  reader WITHOUT habits v reader: his guesses of the hidden part are flat (no habit read of the first punch or the follow-ups)
// THINKING PREMIUM = 50% - blind win %; HABIT VALUE = 50% - no-habit win %. One JSON line per arm (RESULT ...).
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, answers, ansKey, POOL, CARDS, TUNE, rngOf } from './fight4_rules.mjs';
import { oddsBot, BOT, LAST, chooseAnswer } from './fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
TUNE.show = +(arg.show || 0); const seed = +(arg.seed || 30), n = +(arg.n || 240), arms = (arg.arms || 'R,B,N').split(','), oracle = +(arg.oracle ?? 1), margin = +(arg.margin || 1);
const ids = arg.ids ? arg.ids.split(',') : Object.keys(POOL).filter((id) => !POOL[id].kb && !(POOL[id].deck && POOL[id].deck !== 'boxing'));
const reader = oddsBot(1);
const flat = { lead: (G, r) => wrapHab(() => reader.lead(G, r)), answer: (G, r) => wrapHab(() => reader.answer(G, r)), react: (G, r) => wrapHab(() => reader.react(G, r)) };
function wrapHab(fn) { const s = BOT.habFirst; BOT.habFirst = 0; try { return fn(); } finally { BOT.habFirst = s; } }
const blind = { lead: reader.lead, react: reader.react, answer: (G, r) => { const A = answers(G); return A[Math.floor(r() * A.length)]; } };
function bout(a, b, s, bots, S) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)], ro = rngOf(s * 13 + 9); let guard = 0;
  while (!G.over && guard++ < 3000) {
    if (G.phase === 'lead') { const k = G.lead, p = bots[k].lead(G, r[k]); if (S && p.combo.length) { const id = p.combo[0]; S.lead[id] = (S.lead[id] || 0) + 1; S.leads++; } setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; LAST.on = S ? 1 : 0; const a2 = bots[o].answer(G, r[o]); LAST.on = 0;
      if (S) { const key = ansKey(a2); S.ans[key] = (S.ans[key] || 0) + 1; S.ansN++;
        const v = [...new Map(LAST.vals.map(([k2, x]) => [k2, x])).entries()].sort((x, y) => y[1] - x[1]); if (v.length > 1) { S.dec++; if (v[0][1] - v[1][1] < margin) S.flip++; S.gap += v[0][1] - v[1][1]; }
        if (oracle) { const sh = TUNE.show; TUNE.show = 0; let best; try { best = chooseAnswer(G, ro, 1); } finally { TUNE.show = sh; } S.orN++; if (ansKey(best) === key) S.orHit++; } }
      setAnswer(G, a2); }
    else if (G.phase === 'react') { const w = G.win.who; react(G, bots[w].react(G, r[w])); }
    else if (G.phase === 'corner') throw new Error('corner phase');
    else throw new Error('stuck in phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end');
  if (S) for (const l of G.log) if (l.lead !== undefined && l.lk !== undefined && l.why !== undefined) { S.ex++; if (l.lead === l.lk) S.kept++; }
  return G; }
const t0 = Date.now();
for (const arm of arms) { const S = arm === 'R' ? { lead: {}, leads: 0, ans: {}, ansN: 0, dec: 0, flip: 0, gap: 0, orN: 0, orHit: 0, ex: 0, kept: 0 } : null; let w = 0, m = 0, early = 0, i = 0;
  const me = arm === 'B' ? blind : arm === 'N' ? flat : reader;
  const per = Math.max(1, Math.round(n / (ids.length * (ids.length - 1))));
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < per; j++) { const s = seed * 100000 + i++, k = j % 2, G = bout(k ? b : a, k ? a : b, s, k ? [reader, me] : [me, reader], S);
    w += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; m++; if (!G.how.startsWith('the judges')) early++; } }
  console.log('RESULT ' + JSON.stringify({ show: TUNE.show, seed, arm, bouts: m, win: w, early, ...(S || {}), secs: Math.round((Date.now() - t0) / 1000) })); }
