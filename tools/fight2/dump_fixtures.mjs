#!/usr/bin/env node
// FIGHT2PORT1 fixtures: 12 ordered non-mirror style pairings (box/kick/wres/bjj),
// plain and level-4 build fighters, four seeds each (96 bouts); plus 8 rules-override bouts.
// Seeds 1-2: think/think; 3: think/quick; 4: quick/random.
// FIGHT2PORT2 adds: 8 mixed-mind bouts (minds.json), 12 scripted runs (runs.json) and the run tables (assets/data/fight2_run.json).
// Usage: node tools/fight2/dump_fixtures.mjs [check]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { newFight, options, act, actor, R } from '../../proto/mmaduel/fight2/engine/fight.mjs';
import { CARDS } from '../../proto/mmaduel/fight2/engine/cards.mjs';
import { deckOf, START } from '../../proto/mmaduel/fight2/engine/decks.mjs';
import { fighter, POINTS, EXTRAS, STATS, BUILDS } from '../../proto/mmaduel/fight2/engine/builds.mjs';
import * as bots from '../../proto/mmaduel/fight2/engine/bots.mjs';
import { makeRng } from '../../proto/mmaduel/fight2/engine/rng.mjs';
import { newRun, foe, man, result, take, spend, perk, ready, next, offer, BOUTS, PTS, PERK_AT, MAXPT, MINDECK, RANK, MIND, RANKSAYS, RANKWHY, GOOD } from '../../proto/mmaduel/fight2/engine/run.mjs';
import { TEXT } from '../../proto/mmaduel/fight2/engine/cards_text.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const FX_DIR = path.join(ROOT, 'tests/fixtures/fight2');
const RULES_PATH = path.join(ROOT, 'assets/data/fight2_rules.json');
const CARDS_PATH = path.join(ROOT, 'assets/data/fight2_cards.json');
const RUN_PATH = path.join(ROOT, 'assets/data/fight2_run.json');
// run.mjs does not export ARTS / NAMES; they are copied here (same order as run.mjs) so the GDScript port reads them from fight2_run.json, never typed by hand there.
const RUN_ARTS = ['box', 'kick', 'wres', 'bjj'];
const RUN_NAMES = ['Blake', 'Dario', 'Kessler', 'Okoro', 'Varga', 'Molina', 'Ilves', 'Tanaka'];
// what the GDScript port reads of each card: the plain facts (the hooks are written by hand in scripts/rules/fight2/F2Cards*.gd)
function cardTable() {
  const out = {};
  for (const [id, d] of Object.entries(CARDS)) {
    const row = { art: d.art, cost: d.cost, type: d.type };
    if (d.upCost !== undefined) row.up_cost = d.upCost;
    if (typeof d.kind === 'string') row.kind = d.kind;
    for (const k of ['zone', 'sure', 'always', 'once']) if (d[k] !== undefined) row[k] = d[k];
    out[id] = row;
  }
  return '{\n' + Object.entries(out).map(([id, row]) => JSON.stringify(id) + ':' + JSON.stringify(row)).join(',\n') + '\n}\n';
}
const STYLES = ['box', 'kick', 'wres', 'bjj'];
const OVERRIDES = [
  { rules: { underHit: 1 }, pairings: [['box', 'wres'], ['wres', 'box']] },
  { rules: { deadStep: 1 }, pairings: [['kick', 'bjj'], ['bjj', 'kick']] },
  { rules: { fresh: 0 }, pairings: [['box', 'kick'], ['kick', 'box']] },
  { rules: { slowStart: 0 }, pairings: [['wres', 'bjj'], ['bjj', 'wres']] },
];
const botsFor = seed => seed <= 2 ? [bots.think, bots.think] : seed === 3 ? [bots.think, bots.quick] : [bots.quick, bots.random];
const json = value => JSON.stringify(value, null, 2) + '\n';
// fixtures are compact: one bout a line (indented they were 7.9 MB)
const lines = value => '{"population":' + JSON.stringify(value.population) + ',"bouts":[\n' + value.bouts.map(b => JSON.stringify(b)).join(',\n') + '\n]}\n';
const clone = value => JSON.parse(JSON.stringify(value));

function fighterInput(style, built) {
  if (built) return clone(fighter(style));
  return { name: style, art: style, deck: [...deckOf(style)] };
}
function recordBout(a, b, seed, rules = {}) {
  const A = fighterInput(a, rules.build === 'level4');
  const B = fighterInput(b, rules.build === 'level4');
  const actualRules = { ...rules };
  delete actualRules.build;
  const s = newFight({ A, B, seed, rules: actualRules });
  const first = s.first;
  const rng = makeRng(seed * 31 + 7), steps = [];
  let guard = 0;
  while (!s.over) {
    if (++guard > 4000) throw new Error(`bout did not end: ${a} v ${b}, seed ${seed}`);
    const who = actor(s), opts = options(s).map(o => o.u === undefined ? { k: o.k } : { k: o.k, u: o.u });
    const [botA, botB] = botsFor(seed);
    const picked = (who === 'A' ? botA : botB)(s, rng);
    const o = clone(picked);
    act(s, picked);
    steps.push({ who, opts, o, n: s.log.length });
  }
  return { A, B, seed, rules: actualRules, first, steps, log: s.log, over: s.over, score: s.score };
}
function boutLabel(b) {
  return `${b.A.art} v ${b.B.art} ${b.A.perks?.length ? 'level4' : 'plain'} seed ${b.seed}`;
}
function eq(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

// FIGHT2PORT2: same record as recordBout, but the two sides are the named mixed minds (amateur / contender).
function recordMindBout(a, b, seed, minds) {
  const A = fighterInput(a, false);
  const B = fighterInput(b, false);
  const s = newFight({ A, B, seed, rules: {} });
  const first = s.first;
  const rng = makeRng(seed * 31 + 7), steps = [];
  let guard = 0;
  while (!s.over) {
    if (++guard > 4000) throw new Error(`bout did not end: ${a} v ${b}, seed ${seed}`);
    const who = actor(s), opts = options(s).map(o => o.u === undefined ? { k: o.k } : { k: o.k, u: o.u });
    const picked = (who === 'A' ? bots[minds[0]] : bots[minds[1]])(s, rng);
    const o = clone(picked);
    act(s, picked);
    steps.push({ who, opts, o, n: s.log.length });
  }
  return { A, B, seed, rules: {}, first, steps, log: s.log, over: s.over, score: s.score, minds: [...minds] };
}

function runTables() {
  return { BOUTS, PTS, PERK_AT, MAXPT, MINDECK, RANK, MIND, RANKSAYS };
}
function runJson() {
  return { BOUTS, PTS, PERK_AT, MAXPT, MINDECK, RANK, MIND, RANKSAYS, RANKWHY, GOOD, ARTS: RUN_ARTS, NAMES: RUN_NAMES, POINTS, EXTRAS, STATS, BUILDS, START, TEXT: Object.keys(TEXT) };
}

// FIGHT2PORT2: one scripted run. After EVERY call record { op, args, ret, run } with run a deep copy of the whole run object.
// Script: newRun; until done: foe + man; once before the first win a loss (result false), then wins (result true);
// when owed: offer, one refused take (a card not offered, or a second cut once run.cut), the take by (seed + level) % 4,
// points one at a time on STATS[(seed + n) % 5], the perk when owed, ready, next.
function recordRun(me, seed) {
  const calls = [];
  const rec = (op, args, ret, run) => { calls.push({ op, args: clone(args), ret: clone(ret), run: clone(run) }); };
  let run = newRun(me, seed);
  rec('newRun', [me, seed], run, run);
  let spendN = 0, lostDone = false, guard = 0;
  while (!run.done) {
    if (++guard > 20) throw new Error(`run did not end: ${me} seed ${seed}`);
    rec('foe', [], foe(run), run);
    rec('man', [], man(run), run);
    if (!lostDone) {
      lostDone = true;
      rec('result', [false], result(run, false), run);
      continue;
    }
    rec('result', [true], result(run, true), run);
    if (run.done) break;
    rec('offer', [], offer(run), run);
    const refused = run.cut ? { k: 'cut', i: 0 } : { k: 'card', id: 'no-such-card' };
    rec('take', [refused], take(run, refused), run);
    const kindIdx = (seed + run.level) % 4;
    const move = kindIdx === 0 ? { k: 'card', id: run.owe.offer[0] } : kindIdx === 1 ? { k: 'up', i: 0 } : kindIdx === 2 ? { k: 'cut', i: 0 } : { k: 'skip' };
    rec('take', [move], take(run, move), run);
    while (run.points > 0) {
      const stat = STATS[(seed + spendN) % 5];
      spendN++;
      rec('spend', [stat, 1], spend(run, stat, 1), run);
    }
    if (run.owe && run.owe.perk) {
      const perkName = BUILDS[me].perk;
      rec('perk', [perkName], perk(run, perkName), run);
    }
    rec('ready', [], ready(run), run);
    rec('next', [], next(run), run);
  }
  return { me, seed, calls };
}

function verifyRuns() {
  let differences = 0, ops = 0;
  const full = path.join(FX_DIR, 'runs.json');
  if (!fs.existsSync(full)) { console.error('runs.json: missing fixture'); return { differences: 1, ops: 0 }; }
  const fixture = JSON.parse(fs.readFileSync(full, 'utf8'));
  if (!eq(fixture.tables, runTables())) { console.error('runs.json: tables differ'); differences++; }
  if (!fs.existsSync(RUN_PATH)) { console.error('fight2_run.json: missing'); differences++; }
  else if (!eq(JSON.parse(fs.readFileSync(RUN_PATH, 'utf8')), runJson())) { console.error('fight2_run.json: differs from the engine tables'); differences++; }
  for (const rec of fixture.runs) {
    const replayed = recordRun(rec.me, rec.seed);
    if (replayed.calls.length !== rec.calls.length) { console.error(`${rec.me} seed ${rec.seed}: ${replayed.calls.length} calls != ${rec.calls.length}`); differences++; continue; }
    for (let i = 0; i < rec.calls.length; i++) {
      ops++;
      const a = rec.calls[i], b = replayed.calls[i];
      if (a.op !== b.op || !eq(a.args, b.args) || !eq(a.ret, b.ret) || !eq(a.run, b.run)) {
        console.error(`${rec.me} seed ${rec.seed} call ${i} ${a.op}: differs`);
        differences++;
        break;
      }
    }
  }
  return { differences, ops };
}

function verifyBout(b, label) {
  const s = newFight({ A: b.A, B: b.B, seed: b.seed, rules: b.rules });
  let differences = 0;
  if (s.first !== b.first) {
    console.error(`${label}: first ${s.first} != ${b.first}`); differences++;
  }
  for (let i = 0; i < b.steps.length; i++) {
    const step = b.steps[i], gotOpts = options(s).map(o => o.u === undefined ? { k: o.k } : { k: o.k, u: o.u });
    if (actor(s) !== step.who) { console.error(`${label} step ${i}: who ${actor(s)} != ${step.who}`); differences++; break; }
    if (!eq(gotOpts, step.opts)) { console.error(`${label} step ${i}: options differ`); differences++; break; }
    act(s, step.o);
    if (s.log.length !== step.n) { console.error(`${label} step ${i}: log length ${s.log.length} != ${step.n}`); differences++; break; }
  }
  if (!eq(s.log, b.log)) {
    const n = Math.min(s.log.length, b.log.length);
    let i = 0; while (i < n && eq(s.log[i], b.log[i])) i++;
    console.error(`${label}: log differs at ${i}: got ${JSON.stringify(s.log[i])}, expected ${JSON.stringify(b.log[i])}`); differences++;
  }
  if (!eq(s.over, b.over) || !eq(s.score, b.score)) { console.error(`${label}: over/score differs`); differences++; }
  return differences;
}

function generate() {
  fs.mkdirSync(FX_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(RULES_PATH), { recursive: true });
  fs.writeFileSync(RULES_PATH, json(R));
  fs.writeFileSync(CARDS_PATH, cardTable());
  const byPair = new Map();
  for (const a of STYLES) for (const b of STYLES) if (a !== b) {
    const bouts = [];
    for (const build of [false, true]) for (let seed = 1; seed <= 4; seed++) {
      const opts = { build: build ? 'level4' : 'plain' };
      bouts.push(recordBout(a, b, seed, opts));
    }
    byPair.set(`${a}_${b}`, { population: 'plain and level4 x seeds 1-4; seed bot schedule documented in header', bouts });
  }
  for (const [key, value] of byPair) {
    const file = path.join(FX_DIR, `${key}.json`);
    fs.writeFileSync(file, lines(value));
    const size = fs.statSync(file).size;
    if (size >= 1.5 * 1024 * 1024) throw new Error(`${path.basename(file)} is ${size} bytes (limit 1.5 MB)`);
  }
  const overrideBouts = [];
  let seed = 101;
  for (const item of OVERRIDES) for (const [a, b] of item.pairings) {
    overrideBouts.push(recordBout(a, b, seed++, item.rules));
  }
  const overrideFile = path.join(FX_DIR, 'rules.json');
  fs.writeFileSync(overrideFile, lines({ population: '8 rules override bouts; two pairings per override', bouts: overrideBouts }));
  const size = fs.statSync(overrideFile).size;
  if (size >= 1.5 * 1024 * 1024) throw new Error(`rules.json is ${size} bytes (limit 1.5 MB)`);
  const mindBouts = [];
  let mindSeed = 201;
  for (const [a, b] of [['box', 'wres'], ['kick', 'bjj'], ['wres', 'kick'], ['bjj', 'box']]) {
    for (const minds of [['amateur', 'contender'], ['contender', 'amateur']]) {
      mindBouts.push(recordMindBout(a, b, mindSeed++, minds));
    }
  }
  const mindsFile = path.join(FX_DIR, 'minds.json');
  fs.writeFileSync(mindsFile, lines({ population: '8 mixed-mind bouts: amateur v contender and contender v amateur, pairings box v wres, kick v bjj, wres v kick, bjj v box, plain decks, seeds 201-208', bouts: mindBouts }));
  const mindsSize = fs.statSync(mindsFile).size;
  if (mindsSize >= 1.5 * 1024 * 1024) throw new Error(`minds.json is ${mindsSize} bytes (limit 1.5 MB)`);
  const runs = [];
  for (const me of STYLES) for (const seed of [1, 2, 3]) runs.push(recordRun(me, seed));
  const runsFile = path.join(FX_DIR, 'runs.json');
  fs.writeFileSync(runsFile, '{"tables":' + JSON.stringify(runTables()) + ',"runs":[\n' + runs.map(r => JSON.stringify(r)).join(',\n') + '\n]}\n');
  const runsSize = fs.statSync(runsFile).size;
  if (runsSize >= 1.5 * 1024 * 1024) throw new Error(`runs.json is ${runsSize} bytes (limit 1.5 MB)`);
  fs.writeFileSync(RUN_PATH, json(runJson()));
}

function check() {
  let bouts = 0, steps = 0, lines = 0, differences = 0;
  const files = [...STYLES.flatMap(a => STYLES.filter(b => b !== a).map(b => `${a}_${b}.json`)), 'rules.json', 'minds.json'];
  for (const file of files) {
    const full = path.join(FX_DIR, file);
    if (!fs.existsSync(full)) { console.error(`${file}: missing fixture`); differences++; continue; }
    const fixture = JSON.parse(fs.readFileSync(full, 'utf8'));
    for (const b of fixture.bouts) {
      bouts++; steps += b.steps.length; lines += b.log.length;
      differences += verifyBout(b, `${file} ${boutLabel(b)}`);
    }
  }
  console.log(`FIGHT2 FIXTURES: ${bouts} bouts, ${steps} steps, ${lines} lines, ${differences} differences`);
  const runCheck = verifyRuns();
  differences += runCheck.differences;
  console.log(`FIGHT2 RUN FIXTURES: 12 runs, ${runCheck.ops} calls, ${runCheck.differences} differences`);
  if (differences) process.exitCode = 1;
}

if (process.argv[2] === 'check') check();
else generate();
