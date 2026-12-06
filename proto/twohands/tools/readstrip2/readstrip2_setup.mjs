// READSTRIP2 setup: the scratch core the probe runs on - main's proto/twohands/core copied to E:/FightCamp/wt_tmp/readstrip2/core,
// with two hooks added to fight4_bots.mjs (both null = main, proved by the identity trial):
//   RS.leadFilter (p) => bool - the house man's plan sample is cut to the plans it passes (his ANSWER once read; LOCK1A's hook, re-added)
//   RS.scen (G, r, level, n, sc) => sc - the defender's look-ahead scenarios (his guesses of the hidden cards) pass through it (the strip's eyes)
// and guessCombo / settle / seedOf exported. The diff is written to docs/readstrip2/scratch.patch.   node readstrip2_setup.mjs [dest]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.resolve(here, '../../../..'), src = path.join(repo, 'proto/twohands/core');
const dest = process.argv[2] || 'E:/FightCamp/wt_tmp/readstrip2/core';
fs.mkdirSync(dest, { recursive: true });
for (const f of fs.readdirSync(src)) if (f.endsWith('.mjs')) fs.writeFileSync(path.join(dest, f), fs.readFileSync(path.join(src, f), 'utf8').replace(/\r/g, ''));
const bf = path.join(dest, 'fight4_bots.mjs'); let b = fs.readFileSync(bf, 'utf8');
const rep = (a, c) => { if (b.split(a).length !== 2) throw new Error('anchor not found once: ' + a); b = b.replace(a, () => c); };
rep('function lockPlans(G, k, all) { const out = all;', 'export const RS = { leadFilter: null, scen: null };   /* READSTRIP2 hooks: null = main */\nfunction lockPlans(G, k, all) { const out = RS.leadFilter && !G.sim ? (all.filter(RS.leadFilter).length ? all.filter(RS.leadFilter) : all) : all;');
rep('  else for (let i = 0; i < n; i++) sc.push(guessCombo(G, r)); return sc.filter(Boolean); }', '  else for (let i = 0; i < n; i++) sc.push(guessCombo(G, r)); return RS.scen && !G.sim ? RS.scen(G, r, level, n, sc.filter(Boolean)) : sc.filter(Boolean); }');
rep('function guessCombo(G, r) {', 'export function guessCombo(G, r) {');
rep('const settle = (C) =>', 'export const settle = (C) =>');
rep('const seedOf = (r) =>', 'export const seedOf = (r) =>');
fs.writeFileSync(bf, b);
const orig = path.join(dest, '..', 'fight4_bots.main.mjs'); fs.writeFileSync(orig, fs.readFileSync(path.join(src, 'fight4_bots.mjs'), 'utf8').replace(/\r/g, ''));
let diff = ''; try { diff = execFileSync('git', ['diff', '--no-index', '--', orig, bf], { encoding: 'utf8' }); } catch (e) { diff = e.stdout; }
fs.mkdirSync(path.join(repo, 'docs/readstrip2'), { recursive: true }); fs.writeFileSync(path.join(repo, 'docs/readstrip2/scratch.patch'), diff);
execFileSync(process.execPath, ['--check', bf]);
console.log('READSTRIP2_CORE=' + dest + ' (main ' + execFileSync('git', ['-C', repo, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim() + ', patch ' + diff.split('\n').length + ' lines)');
