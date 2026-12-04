// GODOTFIGHT1A (S596): golden fixtures for the GDScript port of the fight4 rules and the house bot.
//   node proto/twohands/tools/fight4_dump.mjs [set=default|startlong|switches|corner|edge|all] [out=tests/fixtures/fight4]
// edge: the random bot (any legal option, its own rng) under switch combos the house bot never reaches, plus forced rolls
//   (G.flipAt / flipTo / flipSeed); each bout carries its own tune_over and flip (tests/fight4_rules_edge_test.gd).
// kickboxing (KICKFIGHT1, S597): 50 bouts of the kickboxing deck (newGame's deck): 42 kickboxer v kickboxer, 8 boxer v kickboxer;
//   each bout carries its deck ([d0, d1]); tests/fight4_rules_match_test.gd replays them with it.
// boutfile (REPLAY3D1, S597): ONE bout as a replay file (.fcbout.json, scripts/fight4replay/F4Bout.gd's shape) - the shape the
//   web page's "Save this bout" will write (phase 2). node proto/twohands/tools/fight4_dump.mjs set=boutfile a=silk b=iron seed=30
//   [level=1,1] [out=tests/data] -> <out>/<a>_<b>_<seed>.fcbout.json (default rules; the file carries its TUNE).
// Drives each bout EXACTLY like core/fight4_sim.mjs bout() (same newGame, same bot rngs rngOf(s*7+3) / rngOf(s*11+5),
// same call order) and records every decision, every log line (all fields) and the end block. The Godot tests
// (tests/fight4_rules_match_test.gd, tests/fight4_bot_match_test.gd) replay them line for line.
import fs from 'node:fs';
import path from 'node:path';
import { newGame, setLead, setAnswer, react, setCorner, cornerAuto, TUNE, rngOf } from '../core/fight4_rules.mjs';
import { oddsBot, BOT, LINES } from '../core/fight4_bots.mjs';

const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const OUT = arg.out || 'tests/fixtures/fight4', which = arg.set || 'all';
const IDS = ['silk', 'iron', 'ghost'], PAIRS = [];
for (const a of IDS) for (const b of IDS) if (a !== b) PAIRS.push([a, b]);
const TUNE0 = { ...TUNE }, BOT0 = { ...BOT };
const SWITCHES = 'cd:1,cdStyle:1,cdAns:1,slipTire:1,backCounter:1,stCap:1,fresh:5,leadCrit:5,leadMore:1,blockPay:1,landBack:1,breakLead:1,breakStay:1,blockW:3,shortLead:1,hurtWin:1,wide:6,tie:2,outBody:1,feintHalf:1,feintAgain:1,slipDull:2,clinch2:60,guardHit:5,guardW:5,kdLight:1,bdHit:1,bdPressHit:1,headDrain:1,tradeLead:1,blockKeep:1';   /* BODYDRAIN1: the drain switches walk the port too */
const parseTune = (s) => Object.fromEntries(s.split(',').filter(Boolean).map((kv) => { const [k, v] = kv.split(':'); return [k, +v]; }));

function bout(a, b, s, levels, askCorner, flip, setup, deck) {
  const G = newGame(a, b, s, deck), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)], bots = levels.map((l) => (typeof l === 'string' ? LINES[l] : oddsBot(l))), decisions = [];
  if (askCorner) G.askCorner = [...askCorner];
  if (flip) { G.flipAt = flip[0]; G.flipTo = flip[1]; G.flipSeed = flip[2]; }
  if (setup) applySetup(G, setup);
  let guard = 0;
  while (!G.over && guard++ < 3000) {
    if (G.phase === 'lead') { const k = G.lead, p = bots[k].lead(G, r[k]); decisions.push({ phase: 'lead', k, plan: JSON.parse(JSON.stringify(p)) }); setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k, x = bots[o].answer(G, r[o]); decisions.push({ phase: 'answer', k: o, ans: JSON.parse(JSON.stringify(x)) }); setAnswer(G, x); }
    else if (G.phase === 'react') { const w = G.win.who, ch = bots[w].react(G, r[w]); decisions.push({ phase: 'react', k: w, ch: JSON.parse(JSON.stringify(ch)) }); react(G, ch); }
    else if (G.phase === 'corner') { for (const k of [0, 1]) if (G.cornerDone[k] === null) { const pick = cornerAuto(G, k); decisions.push({ phase: 'corner', k, pick }); setCorner(G, k, pick); } }
    else throw new Error('stuck in phase ' + G.phase);
  }
  if (!G.over) throw new Error('bout did not end');
  const F = G.f;
  return { a, b, seed: s, level: [...levels], ...(deck ? { deck: [...deck] } : {}), ...(askCorner ? { askCorner: [...askCorner] } : {}), ...(flip ? { flip: [...flip] } : {}), decisions, log: G.log,
    end: { winner: G.winner, how: G.how, score: [...G.score], kds: [...G.kds], pts: [...G.pts], dealt: F.map((f) => f.dealt), rolls: G.rolls,
      head: F.map((f) => f.head), body: F.map((f) => f.body), st: F.map((f) => f.st) } };
}

// a hand-made state (edge cases the bots never reach): where they stand, who leads, held clinches this round
function applySetup(G, su) { if (su.x) G.x = [...su.x]; if (su.lead !== undefined) G.lead = su.lead; if (su.clR) G.f.forEach((f, i) => { f.clR = su.clR[i]; }); if (su.st) G.f.forEach((f, i) => { f.st = su.st[i]; }); }
function hand(name, a, b, s, setup, flip, steps) { const G = newGame(a, b, s); G.flipAt = flip[0]; G.flipTo = flip[1]; G.flipSeed = flip[2]; applySetup(G, setup);
  for (const d of steps) { if (d.phase === 'lead') setLead(G, d.plan); else if (d.phase === 'answer') setAnswer(G, d.ans); else if (d.phase === 'react') react(G, d.ch); }
  return { hand: name, a, b, seed: s, setup, flip, decisions: steps, log: G.log, phase: G.phase }; }

function runSet(name, over, jobs) {
  for (const k of Object.keys(TUNE)) delete TUNE[k]; Object.assign(TUNE, TUNE0, over); Object.assign(BOT, BOT0);
  const bouts = [], dropped = [];
  for (const j of jobs) { try { bouts.push(bout(...j)); } catch (e) { dropped.push({ job: j, error: String(e.message || e) }); } }
  const set = { set: name, tune_over: over, TUNE: { ...TUNE }, BOT: { ...BOT }, dropped, bouts };
  const file = path.join(OUT, name + '.json'), txt = JSON.stringify(set);
  fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(file, txt);
  console.log(`${name}: ${bouts.length} bouts, ${bouts.reduce((t, b) => t + b.log.length, 0)} lines, ${bouts.reduce((t, b) => t + b.decisions.length, 0)} decisions, ${(txt.length / 1024).toFixed(0)} KB${dropped.length ? ', DROPPED ' + JSON.stringify(dropped) : ''}`);
}

const SETS = {
  default: () => runSet('default', {}, [...[30, 31].flatMap((s) => PAIRS.map(([a, b]) => [a, b, s, [1, 1]])), ...PAIRS.map(([a, b]) => [a, b, 32, [2, 1]])]),
  startlong: () => runSet('startlong', { startD: 3 }, PAIRS.map(([a, b]) => [a, b, 33, [1, 1]])),
  switches: () => runSet('switches', parseTune(arg.switches || SWITCHES), PAIRS.map(([a, b]) => [a, b, 34, [1, 1]])),
  corner: () => runSet('corner', {}, PAIRS.slice(0, 3).map(([a, b]) => [a, b, 35, [1, 1], [1, 1]])),
  kickboxing: () => { const KK = ['kickboxing', 'kickboxing'];
    runSet('kickboxing', {}, [...[80, 81, 82, 83, 84, 85].flatMap((s) => PAIRS.map(([a, b]) => [a, b, s, s === 85 ? [2, 1] : [1, 1], null, null, null, KK])),
      ...PAIRS.slice(0, 6).map(([a, b], i) => [a, b, 86 + i, [1, 1], null, null, null, KK]),
      ...PAIRS.slice(0, 4).map(([a, b], i) => [a, b, 90 + i, [1, 1], null, null, null, ['boxing', 'kickboxing']]),
      ...PAIRS.slice(2, 6).map(([a, b], i) => [a, b, 94 + i, [1, 1], null, null, null, ['kickboxing', 'boxing']])]); },
};
// edge cases: [tune_over, pairs, seeds, flip]
const EDGE = [
  [{ clinchLead: 1, holdWarn: 2, holdAfterWarn: 0, kdWin: 2, leadMore: 2, clinchNoBack: 0 }, [0, 3], [40, 41, 42]],
  [{ judge: 1, tie: 2, rounds: 2, feintOpen: 1, feintCap: 0, slipFirst: 5, slipSpd: 2, walkThrough: 2, kdChin: 0, kdWin: 1 }, [1, 4], [43, 44]],
  [{ judge: 0, tie: 0, rounds: 1, exch: 4, moves: 0, cornerSmart: 0, clinchNoBack: 1 }, [0, 2, 5], [45, 46, 47]],
  [{ judge: 2, tie: 2, rounds: 2, exch: 3, moves: 0, feint: 0, leadGuard: 0 }, [1, 3], [48, 49, 50, 60, 61, 62]],
  [{ judge: 2, tie: 2, rounds: 1, exch: 3, moves: 0, feint: 0, leadGuard: 0 }, [1, 3], [48, 49, 50]],
  [{ holdWarn: 2, holdAfterWarn: 90 }, [0, 4], [56], null, ['clinch', 'combo']],
  [{ holdWarn: 2, holdAfterWarn: 90 }, [1], [57], null, ['combo', 'clinch']],
  [{ moves: 0 }, [0], [58], null, [1, 1]],
  [{ moves: 0, feint: 0 }, [5], [59], null, [2, 1]],
  [{}, [0, 5], [63], null, [1, 1], { coast: 2, shell: 1 }],
  [{ stCap: 6, cornerBreath: 0, cornerBreathN: 0, cd: 1, cdStyle: 2, cdAns: 2, backCounter: 2, backCrit: 0, hurtWin: 1, kdLight: 1 }, [2, 4], [51, 52]],
  [{ stCap: 4, guardP: 0, guardCost: 2, redDmg: 0, redHit: 20, feintHalf: 1, feintSee: 0, feintRefund: 0, feintPunish: 0 }, [1, 5], [53]],
  [{ guardLead: 1, guardFade: 25, guardP: 0 }, [0, 2], [64, 65]],   /* GUARD2: lead hand only with the Guard, a steep fade */
  [{}, [0, 1], [54], [5, 1, 77]],
  [{}, [2, 3], [55], [9, 100, 0]],
];
SETS.edge = () => { const bouts = [], dropped = [];
  for (const [over, pairs, seeds, flip, lv, bot] of EDGE) { for (const k of Object.keys(TUNE)) delete TUNE[k]; Object.assign(TUNE, TUNE0, over); Object.assign(BOT, BOT0, bot || {});
    for (const pi of pairs) for (const s of seeds) { const [a, b] = PAIRS[pi]; try { bouts.push({ tune_over: over, ...(bot ? { bot_over: bot } : {}), ...bout(a, b, s, lv || ['random', 'random'], null, flip || null) }); } catch (e) { dropped.push({ over, a, b, s, error: String(e.message || e) }); } } }
  Object.assign(BOT, BOT0); const hands = [];
  /* the holding point: Iron already held once this round (clR 1), holdWarn 2, they stand at Close, the clinch roll is forced to 1 */
  for (const k of Object.keys(TUNE)) delete TUNE[k]; Object.assign(TUNE, TUNE0, { holdWarn: 2 });
  hands.push({ tune_over: { holdWarn: 2 }, ...hand('holding point', 'silk', 'iron', 70, { x: [3, 4], lead: 0, clR: [0, 1] }, [1, 1, 0],
    [{ phase: 'lead', plan: { step: 'none', combo: ['jab', 'hook'] } }, { phase: 'answer', ans: { t: 'clinch' } }]) });
  /* a forced crit (roll 1) with more punches to come opens the hurt window: the bout stops in phase 'react' */
  for (const k of Object.keys(TUNE)) delete TUNE[k]; Object.assign(TUNE, TUNE0, { kdWin: 1, kdChin: 0, hp: 0 });
  hands.push({ tune_over: { kdWin: 1, kdChin: 0, hp: 0 }, ...hand('a crit opens the hurt window', 'iron', 'ghost', 71, { x: [3, 4], lead: 0 }, [1, 1, 0],
    [{ phase: 'lead', plan: { step: 'none', combo: ['hook', 'upper'] } }, { phase: 'answer', ans: { t: 'none' } }]) });
  for (const k of Object.keys(TUNE)) delete TUNE[k]; Object.assign(TUNE, TUNE0);
  const set = { set: 'edge', hands, tune_over: {}, TUNE: { ...TUNE }, BOT: { ...BOT }, dropped, bouts }, txt = JSON.stringify(set);
  fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, 'edge.json'), txt);
  console.log(`edge: ${bouts.length} bouts, ${bouts.reduce((t, b) => t + b.log.length, 0)} lines, ${(txt.length / 1024).toFixed(0)} KB${dropped.length ? ', DROPPED ' + JSON.stringify(dropped) : ''}`); };
// the shared replay shape: who, the seed, the rules (TUNE), every pick in play order, every log line, the result
function boutFile() {
  const a = arg.a || 'silk', b = arg.b || 'iron', s = +(arg.seed || 30), lv = (arg.level || '1,1').split(',').map(Number);
  for (const k of Object.keys(TUNE)) delete TUNE[k]; Object.assign(TUNE, TUNE0); Object.assign(BOT, BOT0);
  const x = bout(a, b, s, lv), G0 = newGame(a, b, s);
  const picks = x.decisions.map((d) => { const { phase, ...rest } = d; return { p: phase, ...rest }; });
  const file = { fcbout: 1, rules: 'fight4', made: 'dump', names: G0.f.map((f) => f.n), fighters: [a, b], seed: s, tune: { ...TUNE },
    picks, log: x.log, result: { winner: x.end.winner, how: x.end.how, score: x.end.score, kds: x.end.kds } };
  const out = path.join(OUT === 'tests/fixtures/fight4' ? 'tests/data' : OUT, `${a}_${b}_${s}.fcbout.json`);
  fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify(file));
  console.log(`boutfile: ${out} - ${picks.length} picks, ${x.log.length} lines, winner ${x.end.winner} by ${x.end.how}`);
}
SETS.boutfile = boutFile;
const t0 = Date.now();
for (const n of which === 'all' ? Object.keys(SETS).filter((k) => k !== 'boutfile') : which.split(',')) SETS[n]();
console.log(`FIGHT4_DUMP done (${((Date.now() - t0) / 1000).toFixed(1)} s)`);