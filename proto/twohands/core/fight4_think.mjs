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
import { newGame, setLead, setAnswer, react, POOL, CARDS, TUNE, rngOf, ansKey, mvOf, odds, dist, planLegal } from './fight4_rules.mjs';
import { oddsBot, BOT, nextThreat, cloneG } from './fight4_bots.mjs';
import { deepBot } from './fight4_deep.mjs';
const mainBOT = { ...BOT };
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = +v; }
const n = +(arg.n || 10), seed = +(arg.seed || 30), log = +(arg.log || 0), mix = arg.mix || '', stAhead = +(arg.stAhead || 0);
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

const matchups = +arg.selftest ? [] : +arg.pos ? [{ name: `position v old level ${+(arg.level || 1)}`, a: cornerBot(+(arg.level || 1), tunedBOT), b: cornerBot(+(arg.level || 1), oldBOT), track: 0 }] : mix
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
