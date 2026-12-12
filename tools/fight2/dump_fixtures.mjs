#!/usr/bin/env node
// FIGHT2PORT1 fixtures: 12 ordered non-mirror style pairings (box/kick/wres/bjj),
// plain and level-4 build fighters, four seeds each (96 bouts); plus 8 rules-override bouts.
// Seeds 1-2: think/think; 3: think/quick; 4: quick/random.
// Usage: node tools/fight2/dump_fixtures.mjs [check]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { newFight, options, act, actor, R } from '../../proto/mmaduel/fight2/engine/fight.mjs';
import { CARDS } from '../../proto/mmaduel/fight2/engine/cards.mjs';
import { deckOf } from '../../proto/mmaduel/fight2/engine/decks.mjs';
import { fighter } from '../../proto/mmaduel/fight2/engine/builds.mjs';
import * as bots from '../../proto/mmaduel/fight2/engine/bots.mjs';
import { makeRng } from '../../proto/mmaduel/fight2/engine/rng.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const FX_DIR = path.join(ROOT, 'tests/fixtures/fight2');
const RULES_PATH = path.join(ROOT, 'assets/data/fight2_rules.json');
const CARDS_PATH = path.join(ROOT, 'assets/data/fight2_cards.json');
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
}

function check() {
  let bouts = 0, steps = 0, lines = 0, differences = 0;
  const files = [...STYLES.flatMap(a => STYLES.filter(b => b !== a).map(b => `${a}_${b}.json`)), 'rules.json'];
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
  if (differences) process.exitCode = 1;
}

if (process.argv[2] === 'check') check();
else generate();
