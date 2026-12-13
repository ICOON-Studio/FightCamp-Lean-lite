#!/usr/bin/env node
// FIGHT2PORT1 fixtures: 12 ordered non-mirror style pairings (box/kick/wres/bjj),
// plain and level-4 build fighters, four seeds each (96 bouts); plus 8 rules-override bouts.
// Seeds 1-2: think/think; 3: think/quick; 4: quick/random.
// FIGHT2PORT2 adds: 8 mixed-mind bouts (minds.json), 12 scripted runs (runs.json) and the run tables (assets/data/fight2_run.json).
// FIGHT2PORT3A adds: the card words (assets/data/fight2_text.json) and 16 view bouts (view_1.json) - what every card of a hand
// would do, why it costs what it costs, the trap warning, the line for every log event, and the best turn of each man.
// Usage: node tools/fight2/dump_fixtures.mjs [check]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { newFight, options, act, actor, R, where } from '../../proto/mmaduel/fight2/engine/fight.mjs';
import { CARDS } from '../../proto/mmaduel/fight2/engine/cards.mjs';
import { deckOf, START } from '../../proto/mmaduel/fight2/engine/decks.mjs';
import { fighter, POINTS, EXTRAS, STATS, BUILDS } from '../../proto/mmaduel/fight2/engine/builds.mjs';
import * as bots from '../../proto/mmaduel/fight2/engine/bots.mjs';
import { makeRng } from '../../proto/mmaduel/fight2/engine/rng.mjs';
import { newRun, foe, man, result, take, spend, perk, ready, next, offer, BOUTS, PTS, PERK_AT, MAXPT, MINDECK, RANK, MIND, RANKSAYS, RANKWHY, GOOD } from '../../proto/mmaduel/fight2/engine/run.mjs';
import { TEXT, PERKS, ATTRS } from '../../proto/mmaduel/fight2/engine/cards_text.mjs';
import { peek, trap, helps } from '../../proto/mmaduel/fight2/engine/peek.mjs';
import { costWhy, dmgWhy, endSays } from '../../proto/mmaduel/fight2/engine/why.mjs';
import { words, N, LABEL, LABEL_HIS, HINT } from '../../proto/mmaduel/fight2/engine/words.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const FX_DIR = path.join(ROOT, 'tests/fixtures/fight2');
const RULES_PATH = path.join(ROOT, 'assets/data/fight2_rules.json');
const CARDS_PATH = path.join(ROOT, 'assets/data/fight2_cards.json');
const RUN_PATH = path.join(ROOT, 'assets/data/fight2_run.json');
const TEXT_PATH = path.join(ROOT, 'assets/data/fight2_text.json');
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

// ---- FIGHT2PORT3A: views of a hand, every log line, and the best turn of each man -------------------------------------
// the best turn of a man: most damage, and with how many cards. Copied line for line from proto/mmaduel/fight2/web/
// screens.mjs (tally, the end screen) - that file cannot be imported here, it loads the page's pictures.
function tally(s, x) {
  const T = []; let c = 0, d = 0, l = 0, dmg = 0;
  for (const e of s.log) {
    if (e.t === 'turn' && e.w === x) { c = 0; d = 0; l = 0; }
    if (e.t === 'play' && e.w === x) c++;
    if (e.t === 'lock' && e.n > 0 && e.w !== x) l += e.n;
    const n = e.t === 'hit' && e.w === x ? e.dmg : e.t === 'hurt' && (e.why === 'slam' || e.why === 'counter') && e.w !== x ? e.n : 0; d += n; dmg += n;
    if ((e.t === 'end' && e.w === x) || e.t === 'over') T.push([c, d, l]);
  }
  const lock = s.log.filter(e => e.t === 'lock' && e.n > 0 && e.w !== x).reduce((n, e) => Math.max(n, e.at), 0);
  return { dmg, lock, best: T.reduce((a, b) => (b[1] > a[1] || (b[1] === a[1] && (b[2] > a[2] || (b[2] === a[2] && b[0] > a[0]))) ? b : a), [0, 0, 0]) };
}
const VIEW_NAMES = { A: 'You', B: 'Blake' };
// the four styles each against two others: eight pairings, both seats recorded
const VIEW_PAIRINGS = [['box', 'wres'], ['box', 'kick'], ['kick', 'bjj'], ['kick', 'wres'], ['wres', 'bjj'], ['wres', 'box'], ['bjj', 'box'], ['bjj', 'kick']];
const VIEW_POPULATION = '16 view bouts: box v wres, box v kick, kick v bjj, kick v wres, wres v bjj, wres v box, bjj v box, bjj v kick, plain decks; contender v champion on seeds 301-308, amateur v novice on seeds 309-316; every 4th main decision of each man, every log event from both seats, and the best turn of each man';
// what one card of a hand says it would do, from that man's seat
function viewCard(s, w, c) {
  return { u: c.u, id: c.id, peek: peek(s, w, c), trap: trap(s, w, c), helps: helps(s, w, c),
    costWhy: costWhy(s, w, c), dmgWhy: dmgWhy(s, w, c), name: N(c.id, where(s, w)) };
}
// the same bout record as recordMindBout, plus names, the line for every log event from both seats, the views of every 4th
// main decision of each man, and the tally of each - all taken BEFORE the pick of that decision is applied.
function recordViewBout(a, b, seed, minds) {
  const A = fighterInput(a, false);
  const B = fighterInput(b, false);
  const s = newFight({ A, B, seed, rules: {} });
  const first = s.first, names = { ...VIEW_NAMES };
  const rng = makeRng(seed * 31 + 7), steps = [], views = [], viewsB = [];
  let decisions = { A: 0, B: 0 };
  const viewOf = w => ({ step: steps.length, end: endSays(s, w), cards: s.f[w].hand.map(c => viewCard(s, w, c)) });
  let guard = 0;
  while (!s.over) {
    if (++guard > 4000) throw new Error(`bout did not end: ${a} v ${b}, seed ${seed}`);
    const who = actor(s), opts = options(s).map(o => o.u === undefined ? { k: o.k } : { k: o.k, u: o.u });
    const picked = (who === 'A' ? bots[minds[0]] : bots[minds[1]])(s, rng);
    const o = clone(picked);
    if (s.phase === 'main' && s.turn === who) {
      const n = decisions[who]++;
      if (n % 4 === 0) (who === 'A' ? views : viewsB).push(viewOf(who));
    }
    act(s, picked);
    steps.push({ who, opts, o, n: s.log.length });
  }
  return { A, B, seed, rules: {}, first, steps, log: s.log, over: s.over, score: s.score, minds: [...minds], names,
    lines: s.log.map(e => [words(e, 'A', names), words(e, 'B', names)]), views, viewsB,
    tally: { A: tally(s, 'A'), B: tally(s, 'B') } };
}
// the card words: one card a line inside TEXT so a diff reads card by card
function textJson() {
  const rows = Object.entries(TEXT).map(([id, row]) => '  ' + JSON.stringify(id) + ':' + JSON.stringify(row));
  return '{\n"TEXT":{\n' + rows.join(',\n') + '\n},\n"PERKS":' + JSON.stringify(PERKS) + ',\n"ATTRS":' + JSON.stringify(ATTRS)
    + ',\n"LABEL":' + JSON.stringify(LABEL) + ',\n"LABEL_HIS":' + JSON.stringify(LABEL_HIS) + ',\n"HINT":' + JSON.stringify(HINT) + '\n}\n';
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
  // FIGHT2PORT3A: the card words, then the 16 view bouts
  fs.writeFileSync(TEXT_PATH, textJson());
  const viewBouts = [];
  VIEW_PAIRINGS.forEach(([a, b], i) => {
    viewBouts.push(recordViewBout(a, b, 301 + i, ['contender', 'champion']));
    viewBouts.push(recordViewBout(a, b, 309 + i, ['amateur', 'novice']));
  });
  const viewFile = path.join(FX_DIR, 'view_1.json');
  fs.writeFileSync(viewFile, lines({ population: VIEW_POPULATION, bouts: viewBouts }));
  const viewSize = fs.statSync(viewFile).size;
  if (viewSize >= 1.5 * 1024 * 1024) throw new Error(`view_1.json is ${viewSize} bytes (limit 1.5 MB)`);
}

// FIGHT2PORT3A: replay every view bout with the JS too, and check the card words file
function verifyText() {
  if (!fs.existsSync(TEXT_PATH)) { console.error('fight2_text.json: missing'); return 1; }
  // S621: a Windows checkout writes this file with CRLF; the words are the same
  if (fs.readFileSync(TEXT_PATH, 'utf8').replace(/\r/g, '') !== textJson()) { console.error('fight2_text.json: differs from cards_text.mjs and words.mjs'); return 1; }
  return 0;
}
function verifyViews() {
  let bouts = 0, states = 0, cardViews = 0, lines = 0, differences = verifyText();
  const names = fs.existsSync(FX_DIR) ? fs.readdirSync(FX_DIR).filter(f => /^view_\d+\.json$/.test(f)).sort() : [];
  if (!names.length) { console.error('view_1.json: missing fixture'); differences++; }
  const fields = ['u', 'id', 'peek', 'trap', 'helps', 'costWhy', 'dmgWhy', 'name'];
  for (const file of names) {
    const fixture = JSON.parse(fs.readFileSync(path.join(FX_DIR, file), 'utf8'));
    for (const b of fixture.bouts) {
      bouts++;
      const label = `${file} ${b.A.art} v ${b.B.art} seed ${b.seed} ${b.minds.join(' v ')}`;
      const got = recordViewBout(b.A.art, b.B.art, b.seed, b.minds);
      lines += got.lines.length;
      if (got.steps.length !== b.steps.length) { console.error(`${label}: ${got.steps.length} steps != ${b.steps.length}`); differences++; continue; }
      if (!eq(got.over, b.over) || !eq(got.score, b.score)) { console.error(`${label}: over/score differs`); differences++; }
      if (!eq(got.log, b.log)) { console.error(`${label}: log differs`); differences++; }
      if (!eq(got.lines, b.lines)) {
        const n = Math.min(got.lines.length, b.lines.length); let i = 0;
        while (i < n && eq(got.lines[i], b.lines[i])) i++;
        console.error(`${label}: line ${i} differs: got ${JSON.stringify(got.lines[i])}, expected ${JSON.stringify(b.lines[i])}`); differences++;
      }
      for (const [key, mine] of [['views', got.views], ['viewsB', got.viewsB]]) {
        const theirs = b[key] || [];
        states += mine.length;
        cardViews += mine.reduce((n, v) => n + v.cards.length, 0);
        if (mine.length !== theirs.length) { console.error(`${label}: ${key} has ${mine.length} states != ${theirs.length}`); differences++; continue; }
        for (let i = 0; i < mine.length; i++) {
          if (mine[i].step !== theirs[i].step) { console.error(`${label} ${key} state ${i}: step ${mine[i].step} != ${theirs[i].step}`); differences++; }
          if (mine[i].end !== theirs[i].end) { console.error(`${label} ${key} state ${i}: end ${mine[i].end} != ${theirs[i].end}`); differences++; }
          const mc = mine[i].cards, tc = theirs[i].cards || [];
          if (mc.length !== tc.length) { console.error(`${label} ${key} state ${i}: ${mc.length} cards != ${tc.length}`); differences++; continue; }
          for (let k = 0; k < mc.length; k++) for (const field of fields) {
            if (!eq(mc[k][field], tc[k][field])) {
              console.error(`${label} ${key} state ${i} card ${tc[k].id} ${field}: got ${JSON.stringify(mc[k][field])}, expected ${JSON.stringify(tc[k][field])}`); differences++;
            }
          }
        }
      }
      if (!eq(got.tally, b.tally)) { console.error(`${label}: tally differs: got ${JSON.stringify(got.tally)}, expected ${JSON.stringify(b.tally)}`); differences++; }
    }
  }
  return { bouts, states, cardViews, lines, differences };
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
  const viewCheck = verifyViews();
  differences += viewCheck.differences;
  console.log(`FIGHT2 VIEW FIXTURES: ${viewCheck.bouts} bouts, ${viewCheck.states} states, ${viewCheck.cardViews} card views, ${viewCheck.lines} log lines, ${viewCheck.differences} differences`);
  if (differences) process.exitCode = 1;
}

if (process.argv[2] === 'check') check();
else generate();
