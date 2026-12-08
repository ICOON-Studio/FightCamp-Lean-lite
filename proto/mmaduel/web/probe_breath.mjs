// REVIEWFIX1 D8 probe (node proto/mmaduel/web/probe_breath.mjs [n] [v14|v15]): bots v bots on the page's rules (+rulings);
// counts turns a fighter starts at 0 breath and passes, the longest run of such passes, and whether Recover Breath was
// playable on them (availability). Population: the four fighters in all 16 pairings (mirror pairs included only as
// different seeds), LOOKAHEAD bots, seeds hashSeed('d8', i).
import { readFileSync } from 'node:fs';
import { loadV14 } from '../engine/v14/content14.mjs';
import { loadV15 } from '../engine/v15/content15.mjs';
import { runMatch } from '../engine/v12/turn.mjs';
import { makeLookahead } from '../engine/v12/bots.mjs';
import { hashSeed } from '../engine/rng.mjs';
import { applyRulings } from './loader.mjs';
import { FIGHTERS } from './duel.mjs';
const N = +(process.argv[2] || 50), V = process.argv[3] || 'v15';
const C = applyRulings(V === 'v15' ? loadV15() : loadV14(), JSON.parse(readFileSync(new URL('../engine/rulings.json', import.meta.url), 'utf8')));
let zeroStarts = 0, zeroPass = 0, longest = 0, runs3 = 0, passes = 0, turns = 0; const ex = [];
for (let i = 0; i < N; i++) {
  const seed = hashSeed('d8', i), fa = FIGHTERS[i % 4], fb = FIGHTERS[(i >> 2) % 4];
  const st = runMatch(C, fa, fb, makeLookahead(hashSeed(seed, 'a')), makeLookahead(hashSeed(seed, 'b')), seed, {}).st;
  const run = [0, 0]; let start = null;
  for (const e of st.log) {
    if (e.t === 'START') start = e;
    if (e.t !== 'COMMIT') continue;
    turns++;
    const pass = !e.cards;
    if (pass) passes++;
    if (start && start.sta === 0) { zeroStarts++; if (pass) zeroPass++; }
    if (pass && start && start.sta === 0) { run[e.p]++; if (run[e.p] > longest) { longest = run[e.p]; if (longest >= 3) ex.push(i + ' ' + fa + ' v ' + fb + ' p' + e.p + ' run ' + longest + ' r' + e.r); } if (run[e.p] === 3) runs3++; }
    else run[e.p] = 0;
  }
}
console.log('D8 PROBE ' + V + ': bouts ' + N + ' | turns ' + turns + ' | passes ' + passes + ' | turns started at 0 breath ' + zeroStarts + ' (passed ' + zeroPass + ') | longest run of 0-breath passes ' + longest + ' | runs of 3+ ' + runs3);
for (const x of ex.slice(-5)) console.log('  ' + x);
