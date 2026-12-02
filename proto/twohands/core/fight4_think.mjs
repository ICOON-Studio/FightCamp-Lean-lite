// FIGHT4 think (S588): the deep bot (plays the next exchange too) measured against the one-step and the two-step bot.
//   node proto/twohands/core/fight4_think.mjs [n=10] [seed=30] [tune=k:v,...] [log=1]
//   [mix=lead|answer] [deepN=24] [deepK=6] [deepM=6] [deepCheap=rule|small]
// Every pairing of the three fighters, both corners (the thinker's corner alternating), the SAME bout seeds for the
// three match-ups: deep v level 1, deep v level 2, level 2 v level 1. One line a match-up, then the deep bot's own
// numbers against level 1. log=1 prints the first bout exchange by exchange.
// mix=lead: the deep bot's LEAD with the level-1 answer and react (HYBRID A); mix=answer: the level-1 lead with the
// deep bot's answer and react (HYBRID B) - each against the one-step bot (FIGHT4THINK2 step 2).
// deepN/K/M: the deep bot's sample budget (2x = 48/12, 4x = 96/24); deepCheap: the cheap policy for its second exchange.
import assert from 'node:assert/strict';
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, POOL, CARDS, TUNE, rngOf, ansKey, mvOf, odds, dist, planLegal, punchesAt, slipCost } from './fight4_rules.mjs';
import { oddsBot, BOT, nextThreat, cloneG, buyOf, breathEdge, value } from './fight4_bots.mjs';
import { deepBot } from './fight4_deep.mjs';
const mainBOT = { ...BOT };
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = +v; }
const n = +(arg.n || 10), seed = +(arg.seed || 30), log = +(arg.log || 0), mix = arg.mix || '', stAhead = +(arg.stAhead || 0), level = +(arg.level || 1);
const ids = arg.ids ? arg.ids.split(',') : Object.keys(POOL);
const pc = (x, y) => `${Math.round((100 * x) / Math.max(1, y))}%`;
const SA = { n: 0, ahead: 0, won: 0 };   /* the feedback-loop probe: the man ahead on stamina after round 1 */
const one = oddsBot(1);
const deep = deepBot({ N: +(arg.deepN || 24), K: +(arg.deepK || 6), M: +(arg.deepM || 6), cheap: arg.deepCheap || 'rule' });
/* the hybrids of step 2: one part of the deep bot, the other two decisions the level-1 bot's */
let thinkA = deep, thinkName = 'deep';
if (mix === 'lead') { thinkA = { lead: deep.lead, answer: one.answer, react: one.react }; thinkName = 'hybridA (deep lead)'; }
else if (mix === 'answer') { thinkA = { lead: one.lead, answer: deep.answer, react: deep.react }; thinkName = 'hybridB (deep answer)'; }

// pos=1 [level=1|2] [ids=silk,iron] compares the tuned corner against an actually untuned BOT, synchronously
// restoring all fields even on an exception. Never change the rules between corners.
const oldBOT = mainBOT, tunedBOT = { ...BOT };
function cornerBot(level, config) { const bot = oddsBot(level); return Object.fromEntries(['lead', 'answer', 'react'].map((phase) => [phase, (G, r) => { const saved = { ...BOT }; try { Object.assign(BOT, config); return bot[phase](G, r); } finally { Object.assign(BOT, saved); } }])); }
// vsdeep: the same restoration wrapper around ANY bot - the deep corner keeps the BOT it was measured with
// (main's own pricing, stVal 0), the tuned corner plays the switches. Never change the rules between corners.
function frozenBot(bot, config) { return Object.fromEntries(['lead', 'answer', 'react'].map((phase) => [phase, (G, r) => { const saved = { ...BOT }; try { Object.assign(BOT, config); return bot[phase](G, r); } finally { Object.assign(BOT, saved); } }])); }

// ---- ST1 (S591): the fair-v-fair style-table bout replica with stamina telemetry. ----
// Same bout loop, the same rng draws and the same seed scheme as fight4_sim.mjs (seed * 1000 + i++ over the ordered
// pairings), so with the same n / seed / level these ARE the style table's bouts (the win % line must match it);
// the telemetry reads state only and draws no random numbers. st1=1 [n=30] [seed=30] [level=1] [ids=...] [tune=...]
const bestLeadCost = (G, i, d) => { const f = G.f[i]; let dd = d, pre = 0;
  if (!punchesAt(G, i, d).length && d > 1) { dd = d - 1; pre = 1; }   /* nothing reaches from here: his lead pays a step first */
  const P = punchesAt(G, i, dd); if (!P.length) return 99;
  const e = (id) => { const o = odds(G, i, id, { d: dd }); return ((o.hit - o.crit) * o.dmg + o.crit * o.critDmg) / 100; };
  let bv = -1, bc = 9;
  for (const id of P) { const v = e(id); if (v > bv) { bv = v; bc = CARDS[id].cost + pre; } }
  for (let x = 0; x < P.length; x++) for (let y = x + 1; y < P.length; y++) { const a = CARDS[P[x]], b = CARDS[P[y]], v = e(P[x]) + e(P[y]);
    if (v > bv) { bv = v; bc = a.cost + b.cost + pre; } }
  return bc; };
function st1Bout(a, b, s, bot, S) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let guard = 0, ex = null, seq = [];
  const open = () => { const k = G.lead; ex = { k, punches: 0, moves: 0, breath: false, tag: { 0: [], 1: [] }, logAt: G.log.length };
    for (const m of [0, 1]) { const f = G.f[m], st = f.st, row = S.start[f.style] ||= [0, 0, 0]; row[0] += st; row[1]++; if (st <= 3) row[2]++;
      if (m === k) { const lr = S.startLead[f.style] ||= [0, 0, 0]; lr[0] += st; lr[1]++; if (st <= 3) lr[2]++; }
      const need = bestLeadCost(G, m, dist(G)), nr = S.needLead[f.style] ||= [0, 0]; nr[1]++; if (st < need) nr[0]++;
      const can = f.st >= 1 && (!f.broken || f.st >= slipCost(f)), ar = S.noAns[f.style] ||= [0, 0]; ar[1]++; if (!can) ar[0]++; } };
  const attribute = () => { if (!ex) return; for (const m of [0, 1]) if (G.f[m].st <= 3) { S.low++; for (const t of ex.tag[m]) S.acts[t] = (S.acts[t] || 0) + 1; } };
  const close = () => { if (!ex) return; const lead = G.log.slice(ex.logAt).filter((l) => l.p && l.k === ex.k);
    if (ex.punches >= 3 && lead[2]) { S.thirdN++; S.third[lead[2].res] = (S.third[lead[2].res] || 0) + 1; } };
  const lock = () => { for (let x = 0; x < seq.length; x++) { if (seq[x][0] !== 'B') continue; const who = +seq[x][1]; let len = 0;
      for (let y = x; y < seq.length; y++) { if (seq[y] === ((y - x) % 2 === 0 ? 'B' + who : 'L' + (1 - who))) len++; else break; }
      if (len > S.lockBest) { S.lockBest = len; S.lockWho = `${who === 0 ? a : b} breathing v ${who === 0 ? b : a} leading`; } } };
  while (!G.over && guard++ < 3000) { if (G.phase === 'lead') { close(); attribute(); open(); const k = G.lead, p = bot.lead(G, r[k]);
      ex.breath = !p.combo.length && !(p.mv && p.mv[0].length); ex.punches = p.combo.length; ex.moves = p.mv ? p.mv.flat().length : (p.step !== 'none' ? 1 : 0);
      S.punches += ex.punches; S.moves += ex.moves; if (ex.breath) S.breaths++;
      if (ex.breath || (!ex.punches && !ex.moves)) { ex.tag[k].push('breath'); seq.push('B' + k); }
      else { if (ex.punches >= 3) ex.tag[k].push('led3'); if (ex.punches >= 1 && ex.punches <= 2) ex.tag[k].push('led12'); if (ex.moves) ex.tag[k].push('ledStep'); seq.push('L' + k); }
      setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k, a2 = bot.answer(G, r[o]); if ((a2.cost || 0) >= 2) ex.tag[o].push('ans2');
      if (a2.t === 'none') S.none++; S.ansN++; S.ansC[Math.min(3, a2.cost || 0)]++; setAnswer(G, a2); }
    else if (G.phase === 'react') { const w = G.win.who, c = bot.react(G, r[w]);
      const sp = c.t === 'press' ? 1 + TUNE.pressCost : c.t === 'counter' || c.t === 'fire' ? CARDS[c.id].cost : c.t === 'clinch' ? TUNE.clinchCost : c.t === 'cover' ? 1 : 0;
      if (sp >= 2) ex.tag[w].push('react2'); if (c.t === 'press') ex.tag[w].push('press');
      react(G, c); }
    else throw new Error('stuck in phase ' + G.phase); }
  close(); lock(); if (!G.over) throw new Error('bout did not end');
  S.bouts++; if (!G.how.startsWith('the judges')) S.early++; if (G.winner < 0) S.draws++;
  { const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q; S.PR ||= {}; S.PR[key] ||= [0, 0]; S.PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; S.PR[key][1]++; }
  for (const [k, id] of [[0, a], [1, b]]) { S.W[id] ||= [0, 0]; S.W[id][0] += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; S.W[id][1]++; }
  S.changes += G.stats.leadChange || 0; S.exch += G.stats.exch || 0; }
function runSt1() { const fair = oddsBot(level), t0 = Date.now(); let i = 0;
  const S = { bouts: 0, early: 0, draws: 0, W: {}, exch: 0, start: {}, startLead: {}, needLead: {}, noAns: {}, PR: {},
    none: 0, ansN: 0, ansC: [0, 0, 0, 0], punches: 0, breaths: 0, moves: 0, changes: 0, third: {}, thirdN: 0,
    low: 0, acts: {}, lockBest: 0, lockWho: '' };
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) st1Bout(a, b, seed * 1000 + i++, fair, S); }
  const manEx = Object.values(S.start).reduce((t, x) => t + x[1], 0);
  const mean = (x) => (x[0] / Math.max(1, x[1])).toFixed(1), pct = (a2, b2) => `${Math.round((100 * a2) / Math.max(1, b2))}%`, row = (o, f) => Object.entries(o).map(([k, x]) => `${k} ${f(x)}`).join(', ');
  console.log(`ST1 fair level=${level} seed=${seed} n=${n} tune=${arg.tune || '-'} bouts=${S.bouts} (the style-table bout replica; telemetry only)`);
  console.log(`ST1 win %: ${row(S.W, (x) => pct(x[0], x[1]))}; ending early ${pct(S.early, S.bouts)}, draws ${pct(S.draws, S.bouts)}`);
  console.log(`ST1 pairs: ${row(S.PR, (x) => `${pct(x[0], x[1])} of ${x[1]}`)}`);
  console.log(`ST1 stamina at the start of an exchange by style (both men, ${manEx} man-exchanges): ${row(S.start, (x) => `mean ${mean(x)}, at 3 or less ${pct(x[2], x[1])} (n=${x[1]})`)}`);
  console.log(`ST1 stamina at the start of an exchange, the leader only: ${row(S.startLead, (x) => `mean ${mean(x)}, at 3 or less ${pct(x[2], x[1])} (n=${x[1]})`)}`);
  console.log(`ST1 at the start he cannot afford his best two-punch lead: ${row(S.needLead, (x) => pct(x[0], x[1]))}; cannot answer at all (st 0, or broken with no slip money): ${row(S.noAns, (x) => pct(x[0], x[1]))}`);
  console.log(`ST1 answers: none ${pct(S.none, S.ansN)}; cost 1 ${pct(S.ansC[1], S.ansN)}, cost 2 ${pct(S.ansC[2], S.ansN)}, cost 3 ${pct(S.ansC[3], S.ansN)} (of ${S.ansN})`);
  console.log(`ST1 a bout: punches ${(S.punches / S.bouts).toFixed(1)}, breaths ${(S.breaths / S.bouts).toFixed(2)}, movement cards ${(S.moves / S.bouts).toFixed(1)}, lead changes ${(S.changes / S.bouts).toFixed(1)}, exchanges ${(S.exch / S.bouts).toFixed(1)}`);
  console.log(`ST1 the third punch of a combination (${(S.thirdN / S.bouts).toFixed(2)} a bout): ${Object.entries(S.third).map(([res, c]) => `${res} ${pct(c, S.thirdN)}`).join(', ') || 'none thrown'}`);
  console.log(`ST1 man-exchanges that START at 3 stamina or less: ${pct(S.low, manEx)} - what that man did the exchange before: ${Object.entries(S.acts).sort((x, y) => y[1] - x[1]).map(([t, c]) => `${t} ${pct(c, S.low)}`).join(', ') || '-'}`);
  console.log(`ST1 breath/lead lock: longest breath-lead-breath run ${S.lockBest} exchanges (${S.lockWho || 'none'})`);
  console.log(`(${((Date.now() - t0) / 1000).toFixed(0)} s)`); }
if (+arg.st1) { runSt1(); process.exit(0); }

function bout(a, b, s, bots, rec) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let guard = 0, saDone = 0, saAhead = -1;
  while (!G.over && guard++ < 3000) { if (stAhead && !saDone && G.round >= 2) { saDone = 1; saAhead = G.f[0].st > G.f[1].st ? 0 : G.f[0].st < G.f[1].st ? 1 : -1; }
    if (G.phase === 'lead') { const k = G.lead, t = performance.now(), p = bots[k].lead(G, r[k]); if (rec) { const ms = performance.now() - t; rec.ms += ms; rec.maxMs = Math.max(rec.maxMs, ms); rec.decisions++; rec.allLeads++; rec.allSteps += mvOf(p).flat().length; }
    if (rec && k === rec.corner) { rec.leads++; if (!p.combo.length) rec.breaths++; else rec.punches += p.combo.length; rec.steps += mvOf(p).flat().length; }
    setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k, a2 = bots[o].answer(G, r[o]);
      if (rec && o === rec.corner) { const key = ansKey(a2); rec.answers[key] = (rec.answers[key] || 0) + 1; rec.answerN++; }
      setAnswer(G, a2); }
    else if (G.phase === 'react') { const w = G.win.who; react(G, bots[w].react(G, r[w])); }
    else throw new Error('stuck in phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end');
  if (rec) { rec.totalPunches += G.f.reduce((v, f) => v + (f.thrownN || 0), 0); rec.changes += G.stats.leadChange || 0; rec.bouts++; rec.st += G.f[rec.corner].st / G.f[rec.corner].stMax; }
  if (stAhead) { SA.n++; if (saAhead >= 0) { SA.ahead++; if (G.winner === saAhead) SA.won++; } }
  return G; }

const matchups = +arg.selftest ? [] : +arg.pos ? [{ name: `position v old level ${+(arg.level || 1)}`, a: cornerBot(+(arg.level || 1), tunedBOT), b: cornerBot(+(arg.level || 1), oldBOT), track: 0 }] : +arg.vsdeep ? [{ name: `new level ${+(arg.level || 1)} v deep(old value)`, a: cornerBot(+(arg.level || 1), tunedBOT), b: frozenBot(deep, oldBOT), track: 0 }] : mix
  ? [{ name: `${thinkName} v one-step`, a: thinkA, b: one, track: 0 }]
  : [
  { name: 'deep v one-step', a: deep, b: one, track: 0 },
  { name: 'deep v two-step', a: deep, b: oddsBot(2), track: 0 },
  { name: 'two-step v one-step', a: oddsBot(2), b: one, track: -1 },
  ];
const t0 = Date.now();
for (const m of matchups) { let w = 0, m2 = 0, rec = null; const pairs = {};
  if (m.track >= 0) rec = { corner: -1, leads: 0, breaths: 0, punches: 0, steps: 0, answers: {}, answerN: 0, bouts: 0, st: 0, totalPunches: 0, changes: 0, ms: 0, maxMs: 0, decisions: 0, allLeads: 0, allSteps: 0 };
  let bi = 0;
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const k = j % 2; const s = seed * 1000 + bi++;   /* the same bout seeds for the three match-ups */
    const bots = k ? [m.b, m.a] : [m.a, m.b]; if (rec) rec.corner = k;   /* the tracked (thinker) bot is in corner k */
    const G = bout(a, b, s, bots, rec);
    const v = G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; w += v; m2++; const key = `${a} v ${b}`; pairs[key] ||= [0, 0]; pairs[key][0] += v; pairs[key][1]++;
    if (log && m === matchups[0] && bi === 1) console.log(G.log.map((l) => `  R${l.r}.${l.x} ${l.t}`).join('\n')); } }
  console.log(`THINK ${m.name}: wins ${pc(w, m2)} of ${m2}`); if (+arg.pos) console.log(`PAIRS ${Object.entries(pairs).map(([key, x]) => `${key} ${pc(x[0], x[1])}`).join('; ')}`);
  if (m.track >= 0 && rec) { const ans = rec.answers, ansT = rec.answerN, block = (ans['block:head'] || 0) + (ans['block:body'] || 0);
    console.log(`THINK ${m.name} deep: answers ${['block', 'slip', 'roll', 'trade', 'clinch', 'back', 'none'].map((t) => `${t} ${pc(t === 'block' ? block : ans[t] || 0, ansT)}`).join(', ')}`);
    console.log(`THINK ${m.name} deep: leads breaths ${pc(rec.breaths, rec.leads)}, punches a lead ${(rec.punches / Math.max(1, rec.leads)).toFixed(2)}, steps ${pc(rec.steps, rec.leads)}, stamina left ${pc(rec.st, rec.bouts)}`); console.log(`METRICS punches/bout=${(rec.totalPunches / rec.bouts).toFixed(2)} steps/lead=${(rec.allSteps / rec.allLeads).toFixed(3)} leadChanges/bout=${(rec.changes / rec.bouts).toFixed(2)} ms/lead=${(rec.ms / rec.decisions).toFixed(2)} maxMs=${rec.maxMs.toFixed(2)}`); } }
if (stAhead) console.log(`ST-AHEAD: the man ahead on stamina after round 1 won ${pc(SA.won, SA.ahead)} of the ${SA.ahead} bouts with a leader at the bell (of ${SA.n} bouts)`);
console.log(`(${((Date.now() - t0) / 1000).toFixed(0)} s)`);

// Extra assertions supplement (never replace or weaken) fight4_check.mjs.
if (+arg.selftest) {
  const saved = { ...BOT }; let ok = 0;
  try {
    for (const a of ids) for (const b of ids) { const G = newGame(a, b, seed);
      for (const k of [0, 1]) {
        const before = JSON.stringify({ ...G, r: null });
        assert.equal(nextThreat(G, k, 4), 0); ok++;
        assert.ok(Number.isFinite(nextThreat(G, k))); ok++;
        assert.equal(JSON.stringify({ ...G, r: null }), before); ok++;
        const empty = cloneG(G, 1); empty.f[k].st = 0; assert.equal(nextThreat(empty, k), 0); ok++;
        empty.f[k].st = 1;
        const expected = Math.max(0, ...empty.f[k].list.filter((id) => CARDS[id].cost <= 1).map((id) => { const o = odds(empty, k, id, { d: dist(empty) }); return o.reach ? ((o.hit - o.crit) * o.dmg + o.crit * o.critDmg) / 100 : 0; }));
        assert.ok(Math.abs(nextThreat(empty, k) - expected) < 1e-9); ok++;
      }
      for (const tune of [{posSample:1,posNext:0,posTurn:0}, {posSample:0,posNext:0.75,posTurn:0}, {posSample:0,posNext:0,posTurn:0.5}, {posSample:1,posNext:0.75,posTurn:0.5}]) {
        Object.assign(BOT, tune); for (const level of [1, 2]) { const p = oddsBot(level).lead(G, rngOf(42)); assert.ok(planLegal(G, p)); ok++; }
      }
    }
    console.log(`FIGHT4POS1_SELFTEST ok=${ok} bad=0`);
  } finally { Object.assign(BOT, saved); }
}

// ST1 selftest supplement (never replaces fight4_check.mjs): the buy curve of the stamina switch.
// st1test=1 prints FIGHT4ST1_SELFTEST ok=N bad=M - the curve is 0 at an empty tank, finite, monotone in the
// points left, flat once the tank funds everything, and the switch really changes the price of a drained state.
if (+arg.st1test) {
  const saved = { ...BOT }; let ok = 0, bad = 0;
  const t = (name, cond) => { if (cond) ok++; else { bad++; console.log(`FAIL ${name}`); } };
  try {
    for (const a of ids) for (const b of ids) { if (a === b) continue; const G = newGame(a, b, seed); G.lead = 0; G.x = [3, 5]; const stFull = G.f[0].st;
      for (const k of [0, 1]) for (const d of [1, 2, 3, 4]) { const f = G.f[k];
        let prev = -1; const curve = [];
        for (let st = 0; st <= 12; st++) { G.f[k].st = st; G.f[1 - k].st = stFull; const v = buyOf(G, k, d); curve.push(Math.round(v * 10) / 10);
          t(`buy finite ${a}/${b} k${k} d${d} st${st}`, Number.isFinite(v));
          if (st === 0) t(`buy of an empty tank is 0 ${a}/${b} k${k} d${d}`, v === 0);
          else t(`buy monotone ${a}/${b} k${k} d${d} st${st}`, v >= prev - 1e-9);
          prev = v; }
        const sat = Math.max(8, Math.floor((2 / 3) * G.f[k].stMax) + 1);
        G.f[k].st = sat; G.f[1 - k].st = stFull; const flat = buyOf(G, k, d); G.f[k].st = sat + 10;
        t(`buy flat once full ${a}/${b} k${k} d${d}`, Math.abs(buyOf(G, k, d) - flat) < 1e-9);
        G.f[k].st = stFull;
        if (k === 0 && d === 2) console.log(`ST1 buy curve ${a} v ${b} at Mid (st 0..12): ${curve.join(' ')}`);
        if (k === 0 && d === 2) { TUNE.fresh = 10; const fc = []; for (let st = 0; st <= sat + 2; st++) { G.f[k].st = st; fc.push(Math.round(buyOf(G, k, d) * 10) / 10); } TUNE.fresh = 0;
          console.log(`ST1 buy curve fresh:10 ${a} v ${b} at Mid (st 0..${sat + 2}): ${fc.join(' ')}`); } }
      const before = JSON.stringify({ ...G, r: null });
      const C = cloneG(G, 1); setLead(C, { step: 'none', combo: ['jab'] }); setAnswer(C, { t: 'none' }); const mid = JSON.stringify({ ...C, r: null });
      BOT.stVal = 0; const v0 = value(G, C, 0); BOT.stVal = 1; const v1 = value(G, C, 0); BOT.stVal = 0;
      t('stVal prices a spent exchange differently', v1 !== v0);
      t('the buy term never touches the bout or the clone', JSON.stringify({ ...G, r: null }) === before && JSON.stringify({ ...C, r: null }) === mid);
      BOT.stVal = 1; G.f[0].st = 1; const low = breathEdge(G, 0); G.f[0].st = G.f[0].stMax; const full = breathEdge(G, 0); G.f[0].st = stFull; BOT.stVal = 0;
      t('breath edge finite and larger with an empty tank', Number.isFinite(low) && Number.isFinite(full) && low > full);
    }
    console.log(`FIGHT4ST1_SELFTEST ok=${ok} bad=${bad}`);
  } finally { Object.assign(BOT, saved); }
}
