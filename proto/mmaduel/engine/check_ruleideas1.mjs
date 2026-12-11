// RULEIDEAS1 check (the RED_TEST): node check_ruleideas1.mjs   (run from proto/mmaduel/engine)
// Red on main: no ruleideas1/ri.mjs (no keys).
// R1 off = byte-identical: LIVE 1.9 and TEST 2.1 bouts (LOOKAHEAD v LOOKAHEAD, 16 pairings) give the same log with this tree as with
//    the v12 files of the merge base (git merge-base HEAD origin/main, shown into a temp copy of the engine); no LIVE / TEST file
//    carries a ruleideas1 key; riTally (counting only) changes no log either
// R2 A kept counters on built states: armed by the card, kept across his turns, pays once when full and starts again (each of the four)
// R3 B pair returns: the pair card returns one copy of each of his pair from the discard; decks keep their size; once a turn
// R4 C the corner: at each of the two bells each man picks one; WATER +2 breath and 1 more fatigue off, ADVICE +1 Read inside the cap,
//    GAME PLAN one card from his deck to his hand; none after the last bell
// R5 D seen it: a card that landed unanswered shows face up when played again that round (not a Read: no sure stop); answered or
//    missed cards do not; the bell resets it; the hidden-card check: his hidden cards scrambled, the public strip and a bot's answers
//    stay the same, and the only card that became public is the seen one
// R6 a short run with every key on: every bout ends within its activations
import { readFileSync, existsSync, mkdtempSync, cpSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
const HERE = dirname(fileURLToPath(import.meta.url));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const done = () => { console.log('RESULT: check_ruleideas1 -> ' + pass + '/' + (pass + fail) + (fail ? ' FAIL' : ' passed')); process.exit(fail ? 1 : 0); };
if (!existsSync(join(HERE, 'ruleideas1', 'ri.mjs')) || !existsSync(join(HERE, 'ruleideas1', 'content_ri.json'))) { ok(false, 'no ruleideas1 keys (ruleideas1/ri.mjs, content_ri.json)'); done(); }
const { loadRI, X } = await import('./ruleideas1/load_ri.mjs');
const { loadK20 } = await import('./kd20/load_k20.mjs');
const { loadCL } = await import('./clinch1/load_cl.mjs');
const { runMatch } = await import('./v12/turn.mjs');
const { makeLookahead } = await import('./v12/bots.mjs');
const { hashSeed } = await import('./rng.mjs');
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
// R1
const LIVE = loadK20('CTL'), T21 = loadCL('OFF');
const seeds = [];
for (const fa of F) for (const fb of F) seeds.push([fa, fb, hashSeed('checkRI1off', fa, fb)]);
const logsOf = (C, turn, bots, rng) => seeds.map(([fa, fb, s]) => JSON.stringify(turn.runMatch(C, fa, fb, bots.makeLookahead(rng.hashSeed(s, 'a')), bots.makeLookahead(rng.hashSeed(s, 'b')), s, {}).st.log));
const mine = [logsOf(LIVE, { runMatch }, { makeLookahead }, { hashSeed }), logsOf(T21, { runMatch }, { makeLookahead }, { hashSeed })];
let tmp = null, theirs = null;
try {
  tmp = mkdtempSync(join(tmpdir(), 'ruleideas1_off_'));
  cpSync(HERE, join(tmp, 'engine'), { recursive: true, filter: (p) => !p.includes('node_modules') && !p.endsWith('.jsonl') });
  const root = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
  const base = execFileSync('git', ['merge-base', 'HEAD', 'origin/main'], { cwd: root, encoding: 'utf8' }).trim();
  for (const f of ['state', 'odds', 'resolve', 'turn', 'bots', 'view', 'sim']) {
    const rel = 'proto/mmaduel/engine/v12/' + f + '.mjs';
    writeFileSync(join(tmp, 'engine', 'v12', f + '.mjs'), execFileSync('git', ['show', base + ':' + rel], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 24 }));
  }
  const U = (p) => pathToFileURL(join(tmp, 'engine', p)).href;
  const T = await import(U('v12/turn.mjs')), B = await import(U('v12/bots.mjs')), RNG = await import(U('rng.mjs'));
  theirs = [logsOf(LIVE, T, B, RNG), logsOf(T21, T, B, RNG)];
} catch (e) { console.log('R1 could not build the merge-base copy: ' + e.message.slice(0, 200)); }
for (const [j, nm] of [[0, 'LIVE 1.9'], [1, 'TEST 2.1']]) {
  const same = theirs ? mine[j].filter((x, i) => x === theirs[j][i]).length : 0;
  ok(theirs && same === seeds.length, 'R1 off: ' + nm + ' ' + same + '/' + seeds.length + ' bout logs byte-identical to the merge base');
}
if (tmp) try { rmSync(tmp, { recursive: true, force: true }); } catch (e) { /* temp */ }
const tally = loadRI('OFF');
ok(seeds.every(([fa, fb, s], i) => JSON.stringify(runMatch(tally, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st.log) === mine[1][i]), 'R1 riTally (counting only) leaves every TEST 2.1 log byte-identical');
const rulesFiles = readdirSync(HERE).filter((f) => /^(rules_v1\d.*|rulings|kd_test|test21|content_v19)\.json$/.test(f));
ok(rulesFiles.length >= 5 && rulesFiles.every((f) => !/keptCounters|pairReturns|"corner"|seenIt|PAIR_RETURN/.test(readFileSync(join(HERE, f), 'utf8'))), 'R1 no LIVE / TEST file carries a ruleideas1 key (' + rulesFiles.length + ' files)');
const rest = await import('./ruleideas1/check_rules_ri.mjs');
const r = await rest.run({ ok, loadRI, X, F });
done();
