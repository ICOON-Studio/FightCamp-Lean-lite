// MATCH32 (S597) probe: GO ON / STAND (variant B2) v today (0) and the CONTROL arms (F = today + flat +15% leader damage, T = today + A's
// trade filter), on the MATCH31 rules copy. One JSON line per arm (RESULT ...), then MATCH32_PROBE_DONE.
//   node proto/twohands/tools/match32/probe.mjs v=B2 seed=40 n=120 nDeg=60 nMeter=8 [arms=R,B,D,G,S8,S12,S16,S20,M] [tune=k:v,...] > <log>
// Arms (every ordered pairing of Silk / Iron / Ghost, corners alternating, the same bout seeds in each arm), the tested man v the level-1 look-ahead bot:
//   R   reader v reader: balance (per pairing), endings, knockdowns, busts, stands by slot, the band, lead kept, the GO ON v STAND value gap
//   B   BLIND answerer (answers at random among the legal answers; leads and reacts as the bot) -> PREMIUM = 50 - his win %
//   D   always plans the LONGEST legal chain (the bot still decides each stop)          - degenerate, must not win 60%+ (bar 35-45)
//   G   ALWAYS GO ON: never stands while a card can go (the bot picks which card)       - degenerate
//   Sn  always STANDS once the load is n or more, goes on below it                    - degenerate, none over 50%
//   M   the DEPTH METER (critic B #4): every 3rd lead, every candidate plan valued with 32 look-aheads, no noise, keyed by opener + length
//       (+ a fake mark); every GO ON / STAND window of a reader valued the same way. Prints the real choices and the value standard error.
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, answers, ansKey, POOL, CARDS, TUNE, rngOf, setVariant, loadOf, fiOf, bustOdds } from '../match31/fight4_rules.mjs';
import { oddsBot, BOT, LAST, meterLead, meterReact } from '../match31/fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const v = setVariant(arg.v || '0');
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, x] = kv.split(':'); if (k.startsWith('bot.')) BOT[k.slice(4)] = +x; else TUNE[k] = +x; }
const seed = +(arg.seed || 40), n = +(arg.n || 120), nDeg = +(arg.nDeg || 60), nMeter = +(arg.nMeter || 8), margin = +(arg.margin || 2), every = +(arg.every || 3), KM = +(arg.KM || 64), K3 = +(arg.K3 || 1200);   /* the meter: every plan screened with KM look-aheads, the best 8 openings (and every go-on window) re-valued with K3 */
const arms = (arg.arms || (TUNE.goon ? 'R,B,D,G,S8,S12,S16,S20,M' : 'R,B')).split(',');
const ids = Object.keys(POOL).filter((id) => !POOL[id].kb && !(POOL[id].deck && POOL[id].deck !== 'boxing'));
const reader = oddsBot(1);
const real = (p) => p.combo.length - (p.feint ? 1 : 0);
const withF = (planF, reactF) => ({ lead: (G, r) => { BOT.planFilter = planF; try { return reader.lead(G, r); } finally { BOT.planFilter = null; } }, answer: reader.answer,
  react: (G, r) => { BOT.reactFilter = reactF; try { return reader.react(G, r); } finally { BOT.reactFilter = null; } } });
const longest = withF((G, all) => { const m = Math.max(...all.map(real)); return all.filter((p) => real(p) === m); }, null);
const goOnly = (G, o) => (G.win.kind !== 'goon' ? o : o.some((x) => x.t === 'go') ? o.filter((x) => x.t === 'go') : o);
const always = withF(null, goOnly);
const stopAt = (N) => withF(null, (G, o) => { if (G.win.kind !== 'goon') return o; const t = G.cur.load + G.cur.strain; return t >= N ? o.filter((x) => x.t === 'stand') : goOnly(G, o); });
const blind = { lead: reader.lead, react: reader.react, answer: (G, r) => { const A = answers(G); return A[Math.floor(r() * A.length)]; } };
/* the standard error of a value DIFFERENCE (the same look-ahead seeds for every option): sd(x - y) / sqrt(K) */
const seD = (x, y) => { const d = x.map((t, i) => t - y[i]), m = d.reduce((a, b) => a + b, 0) / d.length; return Math.sqrt(d.reduce((a, b) => a + (b - m) ** 2, 0) / (d.length - 1) / d.length); };
const key = (p) => (p.combo.length ? p.combo[p.feint && !p.fi ? 1 : 0] + ':' + real(p) + (p.feint ? '*' : '') : 'none');
function bout(a, b, s, bots, S, side, meter) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)], mr = rngOf(s * 13 + 1), led = [0, 0]; let guard = 0, leads = 0;
  while (!G.over && guard++ < 3000) {
    if (G.phase === 'lead') { const k = G.lead; led[k]++; leads++;
      if (meter && leads % every === 0) { const v1 = meterLead(G, mr, KM), b1 = new Map(); for (const x of v1) { const kk = key(x.p); if (!b1.has(kk) || b1.get(kk).v < x.v) b1.set(kk, x); }
        const vals = meterLead(G, mr, K3, [...b1.values()].sort((x, y) => y.v - x.v).slice(0, 8).map((x) => x.p)), best = new Map(); for (const x of vals) { const kk = key(x.p); if (!best.has(kk) || best.get(kk).v < x.v) best.set(kk, x); }
        const tp = [...best.values()].sort((x, y) => y.v - x.v)[0], near = [...best.entries()].filter(([kk, x]) => kk !== 'none' && x !== tp && x.v >= tp.v - 2 * margin), rc = [...best.entries()].filter(([kk, x]) => kk !== 'none' && x.v >= tp.v - margin).length;
        const se = near.length ? near.reduce((t, [, x]) => t + seD(x.xs, tp.xs), 0) / near.length : 0; S.mTurns++; S.mReal += rc; if (rc > 2) S.mReal3++; if (rc >= 2) S.mReal2++; S.mSe += se; S.mSeMax = Math.max(S.mSeMax, se); }
      const p = bots[k].lead(G, r[k]);
      if (S && p.combo.length) { const id = p.feint && !p.fi ? p.combo[1] : p.combo[0]; S.lead[id] = (S.lead[id] || 0) + 1; S.leads++; }
      setLead(G, p); }
    else if (G.phase === 'answer') setAnswer(G, bots[1 - G.cur.k].answer(G, r[1 - G.cur.k]));
    else if (G.phase === 'react') { const w = G.win.who, gw = G.win.kind === 'goon' && S && bots[w] === reader;
      if (gw && meter) { const vals = meterReact(G, mr, K3), st = vals.find((x) => x.c.t === 'stand'), go = vals.filter((x) => x.c.t === 'go'); if (st && go.length) { const bg = go.sort((x, y) => y.v - x.v)[0], risky = go.some((x) => { const b = bustOdds(G, x.c.id); return b > 0 && b < 100; }); S.mWin++; if (Math.abs(bg.v - st.v) < 2) S.mGap++; S.mWinSe += seD(bg.xs, st.xs); if (risky) { S.mWinR++; if (Math.abs(bg.v - st.v) < 2) S.mGapR++; } } }
      LAST.gon = gw ? 1 : 0; LAST.gvals = []; const ch = bots[w].react(G, r[w]); LAST.gon = 0;
      if (gw && LAST.gvals.length) { const st = LAST.gvals.find((x) => x[0].t === 'stand'), go = LAST.gvals.filter((x) => x[0].t === 'go'); if (st && go.length) { S.gwin++; if (Math.abs(Math.max(...go.map((x) => x[1])) - st[1]) < 2) S.gap++; } }
      react(G, ch); }
    else throw new Error('stuck in phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end');
  if (S) { for (const l of G.log) if (l.lead !== undefined && l.lk !== undefined && l.why !== undefined) { S.ex++; if (l.lead === l.lk) S.kept++; }
    for (const [k2, x] of Object.entries(G.stats)) if (/^(combos|bust|bust_s\d|stand|stand_s\d|standBand|goOn|goSwap|goAdd|kd|exch|feint|clinch)$/.test(k2)) S.st[k2] = (S.st[k2] || 0) + x; }
  return G; }
const t0 = Date.now();
for (const arm of arms) { if (arm !== 'R' && arm !== 'B' && arm !== 'M' && !TUNE.goon && arm !== 'D') continue;
  const S = arm === 'R' || arm === 'M' ? { lead: {}, leads: 0, ex: 0, kept: 0, st: {}, pair: {}, gwin: 0, gap: 0, mTurns: 0, mReal: 0, mReal2: 0, mReal3: 0, mSe: 0, mSeMax: 0, mWin: 0, mGap: 0, mWinSe: 0, mWinR: 0, mGapR: 0 } : null;
  let w = 0, m = 0, early = 0, i = 0;
  const me = arm === 'B' ? blind : arm === 'D' ? longest : arm === 'G' ? always : arm[0] === 'S' ? stopAt(+arm.slice(1)) : reader, N = arm === 'R' || arm === 'B' ? n : arm === 'M' ? nMeter : nDeg;
  const per = Math.max(1, Math.round(N / (ids.length * (ids.length - 1))));
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < per; j++) { const s = seed * 100000 + i++, k = j % 2, G = bout(k ? b : a, k ? a : b, s, k ? [reader, me] : [me, reader], S, k, arm === 'M');
    const x = G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; w += x; m++; if (!G.how.startsWith('the judges')) early++; if (S) { const pk = a + '-' + b; S.pair[pk] ||= [0, 0]; S.pair[pk][0] += x; S.pair[pk][1]++; } } }
  console.log('RESULT ' + JSON.stringify({ v, tune: arg.tune || '', seed, arm, bouts: m, win: w, early, ...(S || {}), secs: Math.round((Date.now() - t0) / 1000) })); }
console.log('MATCH32_PROBE_DONE');
