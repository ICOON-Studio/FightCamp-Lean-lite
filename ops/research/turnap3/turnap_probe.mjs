// TURNAP2 probe (from TURNAP1's) (S596): the turn as built (TUNE.turnAP) v today's exchange, on the same dice. Scratch copy only.
//   node turnap_probe.mjs [n=10] [seed=1] [tune=k:v,...] [habits=plain,bank,spend,counter,defend] [think=0] [out=file.json]
// For each config: styles, pairings, ending early, steals and turns a round, cards a turn (median, spread), how often a real
// combination + one choice fits the AP, decisions a round a man, seconds of playback a round / a card / between two decisions
// (the screen's own pace, scripts/ui/fight4: 75 ms a frame, a punch run ~10 frames, the walk home ~0.38 s).
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import fs from 'node:fs';
import { newGame, setLead, setAnswer, react, answers, planLegal, punchesAt, dist, POOL, CARDS, TUNE, rngOf } from './fight4_rules.mjs';
import { oddsBot, BOT } from './fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = +v; }
const n = +(arg.n || 10), seed = +(arg.seed || 1), ids = Object.keys(POOL), t0 = Date.now();
// the screen's pace (s): a punch run, the walk home after a scene, a step, a feint, a clinch, a knockdown count
const SEC = { punch: 0.75, home: 0.38, step: 0.5, feint: 0.6, clinch: 1.2, guard: 0.4, kd: 9 };
const one = oddsBot(1), two = oddsBot(2);
const isEnd = (p) => !p.combo.length && !(p.mv && p.mv.some((x) => x.length)) && (!p.step || p.step === 'none');
// HABITS (each beside the plain control on the same dice): bank = one card a turn, then END TURN; spend = never END TURN while a card is legal;
// counter = against a counter card he always fires back (trade) when he can; defend = against a counter card he always blocks / slips / rolls the right way
const HAB = {
  plain: one,
  bank: { ...one, lead: (G, r) => { if (TUNE.turnAP && G.cardsT >= 1) return { step: 'none', combo: [] }; return one.lead(G, r); } },
  spend: { ...one, lead: (G, r) => { const p = one.lead(G, r); if (!TUNE.turnAP || !isEnd(p) || p.guard) return p; const k = G.lead, f = G.f[k];
    const P = punchesAt(G, k, dist(G)).sort((a, b) => CARDS[b].cost - CARDS[a].cost); for (const id of P) { const q = { step: 'none', combo: [id] }; if (planLegal(G, q)) return q; }
    for (const st of ['in', 'back']) { const q = { step: st, combo: [] }; if (planLegal(G, q)) return q; } return p; } },
  counter: { ...one, answer: (G, r) => { if (G.cur.ctr) { const t = answers(G).filter((a) => a.t === 'trade').sort((a, b) => CARDS[b.id].cost - CARDS[a.id].cost)[0]; if (t) return t; } return one.answer(G, r); } },
  fdAlways: { ...one, lead: (G, r) => { const p = one.lead(G, r); if (p.combo.length === 1 && !p.feint && !p.fd) { const q = { ...p, fd: 1 }; if (planLegal(G, q)) return q; } return p; } },
  fdNever: { ...one, lead: (G, r) => { BOT.noFD = 1; try { return one.lead(G, r); } finally { BOT.noFD = 0; } } },
  defend: { ...one, answer: (G, r) => { if (G.cur.ctr) { const c = CARDS[G.cur.combo[0]], A = answers(G); const t = A.find((a) => a.t === 'block' && a.zone === c.zone) || A.find((a) => a.t === (c.line === 'straight' ? 'slip' : 'roll')); if (t) return t; } return one.answer(G, r); } },
};
function bout(a, b, s, bots, M) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let guard = 0, lastTurn = -1, tc = null;
  const closeTurn = () => { if (tc) { M.turnCards.push(tc.cards); M.turnPunches.push(tc.punches); if (tc.punches >= 2 && tc.other >= 1) M.comboPlus++; if (tc.punches >= 2) M.combo2++; M.turnsN++; tc = null; } };
  const secL = (l) => (l.p ? SEC.punch : l.step ? SEC.step : l.clinch ? SEC.clinch : l.feint ? SEC.feint : l.guardUp ? SEC.guard : 0);
  while (!G.over && guard++ < 6000) { const owner = G.phase === 'lead' ? G.lead : G.cur ? G.cur.k : G.lead, L0 = G.log.length; try {
    if (G.phase === 'lead') { const k = G.lead, tn = (G.stats.turn || 0) + (G.stats.exch || 0) * (TUNE.turnAP ? 0 : 1) + G.round * 1000;
      if (tn !== lastTurn) { closeTurn(); lastTurn = tn; M.own[k] += SEC.home; tc = { cards: 0, punches: 0, other: 0 }; const f = G.f[k]; if (TUNE.turnAP) { M.apStart.push(f.ap); M.fit2 += f.ap >= 3 + 1 ? 1 : 0; M.fit3 += f.ap >= 5 + 1 ? 1 : 0; } }
      const p = bots[k].lead(G, r[k]); M.dec[k]++; if (!isEnd(p)) { M.scenes++; M.leadCards += p.combo.length + ((p.mv || [[p.step && p.step !== 'none' ? p.step : null].filter(Boolean)]).flat().length); const nm = (p.mv || [[p.step && p.step !== 'none' ? p.step : null].filter(Boolean)]).flat().length; tc.cards += p.combo.length + nm; tc.punches += p.feint ? Math.max(0, p.combo.length - 1) : p.combo.length; tc.other += nm + (p.feint ? 1 : 0) + (p.guard ? 1 : 0); }
      else if (p.guard) { tc.other++; tc.cards++; M.leadCards++; }
      setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; M.dec[o]++; setAnswer(G, bots[o].answer(G, r[o])); }
    else if (G.phase === 'react') { const w = G.win.who; M.dec[w]++; react(G, bots[w].react(G, r[w])); }
    else if (G.phase === 'corner') { throw new Error('corner phase'); }
    else throw new Error('stuck in phase ' + G.phase); } finally { for (let j = L0; j < G.log.length; j++) M.own[owner] += secL(G.log[j]); } }
  closeTurn(); if (!G.over) throw new Error('bout did not end'); M.fast += (M.own[0] + M.own[1]) * (1 + 1 / 1.5) / 2; M.ownAll += M.own[0] + M.own[1]; M.own = [0, 0]; M.fd += G.stats.fd || 0; M.pc += G.stats.punchCard || 0;
  let sec = 0, kd = 0; for (const l of G.log) { if (l.p) sec += SEC.punch; else if (l.step) sec += SEC.step; else if (l.clinch) sec += SEC.clinch; else if (l.feint) sec += SEC.feint; else if (l.guardUp) sec += SEC.guard; if (l.kd) kd += SEC.kd; }
  M.secChain += sec + (TUNE.turnAP ? (G.stats.turn || 0) : M.scenes) * SEC.home; sec += M.scenes * SEC.home; M.scenes = 0; M.sec += sec; M.kdSec += kd; M.rounds += G.round; M.cards += G.f.reduce((t, f) => t + (f.thrownN || 0), 0);
  M.steals += G.stats.steal || 0; M.turns += TUNE.turnAP ? G.stats.turn || 0 : G.stats.exch || 0; M.leadCh += G.stats.leadChange || 0; M.clinch += G.stats.clinch || 0;
  for (const [k, v] of Object.entries(G.stats)) if (k.startsWith('steal_') || k.startsWith('trDmgR1_') || ['guardUp', 'endTurn', 'feint', 'ans_trade', 'tradeAvail', 'ans_in', 'walkIn', 'walkNoAP', 'holdPoint', 'tbFlip', 'slipInside', '10_8kd', '10_8other', 'emptyAns', 'ans_none', 'breath', 'clinch', 'drain', 'dmg_body', 'dmg_head', 'knockdown', 'kd'].includes(k)) M.st[k] = (M.st[k] || 0) + v;
  return G; }
const newM = () => ({ own: [0, 0], fast: 0, ownAll: 0, fd: 0, pc: 0, leadCards: 0, secChain: 0, dec: [0, 0], decAll: 0, scenes: 0, sec: 0, kdSec: 0, rounds: 0, cards: 0, steals: 0, turns: 0, leadCh: 0, clinch: 0, turnCards: [], turnPunches: [], comboPlus: 0, combo2: 0, turnsN: 0, apStart: [], fit2: 0, fit3: 0, st: {} });
const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(p * s.length))] : 0; };
function run(name, botsFor) { const W = {}, PR = {}, M = newM(); let bouts = 0, early = 0, hw = 0, hm = 0, i = 0; const HOW = {}, R1 = {}, BL = [0, 0];
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, k = j % 2, bots = botsFor(k); const dec0 = [...M.dec];
    const G = bout(a, b, s, bots, M); M.decAll += M.dec[0] - dec0[0] + M.dec[1] - dec0[1]; bouts++; if (!G.how.startsWith('the judges')) early++; { const hk = G.how.split(' (')[0]; HOW[hk] = (HOW[hk] || 0) + 1; for (const f of G.f) { BL[0] += 1 - Math.max(0, f.body) / f.bodyMax; BL[1]++; }
      if (G.r1w !== undefined) { const [p, qq] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + qq; R1[key] ||= [0, 0]; R1[key][0] += G.r1w < 0 ? 0.5 : G.f[G.r1w].id === p ? 1 : 0; R1[key][1]++; } }
    for (const [kk, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === kk ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
    { const [p, qq] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + qq; PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++; }
    hw += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; hm++; } }
  const R = M.rounds, pc = (x, y) => +(100 * x / Math.max(1, y)).toFixed(1), decMan = M.decAll / R / 2;
  return { name, tune: arg.tune || '-', seed, bouts, styles: Object.fromEntries(Object.entries(W).map(([id, [w, m]]) => [id, pc(w, m)])), pairs: Object.fromEntries(Object.entries(PR).map(([k2, [w, m]]) => [k2, pc(w, m)])),
    how: Object.fromEntries(Object.entries(HOW).map(([k2, v]) => [k2, pc(v, bouts)])), r1pairs: Object.fromEntries(Object.entries(R1).map(([k2, [w, m]]) => [k2, pc(w, m)])), bodyLoss: pc(BL[0], BL[1]), roundsBout: +(R / bouts).toFixed(2), early: pc(early, bouts), corner0: pc(hw, hm), turnsRound: +(M.turns / R).toFixed(1), stealsRound: +(M.steals / R).toFixed(2), leadChRound: +(M.leadCh / R).toFixed(2), clinchRound: +(M.clinch / R).toFixed(2),
    cardsTurn: { med: q(M.turnCards, 0.5), p10: q(M.turnCards, 0.1), p90: q(M.turnCards, 0.9), mean: +(M.turnCards.reduce((x, y) => x + y, 0) / Math.max(1, M.turnCards.length)).toFixed(2) },
    punchesTurn: { med: q(M.turnPunches, 0.5), p90: q(M.turnPunches, 0.9), mean: +(M.turnPunches.reduce((x, y) => x + y, 0) / Math.max(1, M.turnPunches.length)).toFixed(2) },
    combo2: pc(M.combo2, M.turnsN), comboPlus: pc(M.comboPlus, M.turnsN), apStartMed: q(M.apStart, 0.5), fit2: pc(M.fit2, M.apStart.length), fit3: pc(M.fit3, M.apStart.length),
    punchesRoundMan: +(M.cards / R / 2).toFixed(1), decRoundMan: +decMan.toFixed(1), secRound: +(M.sec / R).toFixed(1), kdSecRound: +(M.kdSec / R).toFixed(1), cardsRoundMan: +(M.leadCards / R / 2).toFixed(1), secCard: +(M.sec / Math.max(1, M.leadCards)).toFixed(2), secRoundChained: +(M.secChain / R).toFixed(1), secBetweenDec: +((M.sec / R) / Math.max(1e-9, decMan)).toFixed(2), secRoundOwn: +(M.ownAll / R).toFixed(1), secRoundFast: +(M.fast / R).toFixed(1), fdShare: pc(M.fd, M.pc),
    st: Object.fromEntries(Object.entries(M.st).map(([k2, v]) => [k2, +(v / R).toFixed(2)])) }; }
const out = [];
if (!arg.habits && !+arg.think) out.push(run('both bots', () => [one, one]));
if (arg.habits) for (const h of arg.habits.split(',')) out.push(run('habit ' + h, (k) => (k ? [one, HAB[h]] : [HAB[h], one])));   /* k: the habit corner (j%2) - corner0 = the habit's win % */
if (+arg.think) out.push(run('think: two-step v one-step', (k) => (k ? [one, two] : [two, one])));
for (const o of out) console.log('TURNAP_PROBE ' + JSON.stringify(o));
if (arg.out) fs.appendFileSync(arg.out, out.map((o) => JSON.stringify(o)).join('\n') + '\n');
console.log('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
