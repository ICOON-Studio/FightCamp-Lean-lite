// LLMPLAY runner: an LLM seat (gemma / strata) v the LEARNER bot (the page's first-bout computer = GREEDY) on LIVE 1.9, one row a bout
// with the beginner measures. node llmplay/run_llm.mjs --seat gemma|strata [--n 4] [--rules v19|v19kd] [--vs GREEDY|LOOKAHEAD]
// Rows: E:/FightCamp/wt_tmp/LLMPLAY/<seat>.jsonl (MMA_ROWS). The PC: idle priority; one bout at a time (the model holds the GPU).
import { appendFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { setPriority } from 'node:os';
try { setPriority(19); } catch (e) { /* idle */ }
import { runMatch } from '../v12/turn.mjs';
import { makeGreedy, makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import { loadK20 } from '../kd20/load_k20.mjs';
import { makeLlmBot, newMeasures } from './llm_bot.mjs';

const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const seat = opt('seat', 'gemma'), n = +opt('n', 4), rules = opt('rules', 'v19'), vs = opt('vs', 'GREEDY');
const C = loadK20(rules === 'v19kd' ? 'BRM' : 'CTL');
const OUT = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/LLMPLAY';
mkdirSync(OUT, { recursive: true });
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
for (let i = 0; i < n; i++) {
  const fa = F[i % 4], fb = F[(i + 1 + Math.floor(i / 4)) % 4], seed = hashSeed('LLMPLAY_' + seat, i);
  const S = newMeasures(), t0 = Date.now();
  const opp = vs === 'LOOKAHEAD' ? makeLookahead(hashSeed(seed, 'b')) : makeGreedy();
  const { st } = runMatch(C, fa, fb, makeLlmBot(seat, S), opp, seed, {});
  const row = { seat, rules, vs, i, fa, fb, seed, won: st.over.winner === 0, winner: st.over.winner, method: st.over.method, round: st.over.round,
    minutes: +((Date.now() - t0) / 60000).toFixed(1), headLeft: [st.f[0].head, st.f[1].head], ...S };
  appendFileSync(join(OUT, seat + '.jsonl'), JSON.stringify(row) + '\n');
  console.log(JSON.stringify({ i, fa: fa.slice(8), fb: fb.slice(8), won: row.won, method: row.method, turns: S.turns, refused: S.refused, unreadable: S.unreadable, gaveUp: S.gaveUp, passes: S.passes, reads: S.reads, answers: S.answers, min: row.minutes }));
}
console.log('LLMPLAY', seat, 'DONE');
