// SYNERGY1B zero-diff bouts (S601): the seeded bouts the zero-diff test replays, and the writer of their fingerprints.
//   node proto/twohands/tools/synergy1b_zero.mjs write=1   (run ONLY on main's rules, before any synergy code: it writes the golden file)
// A bout's fingerprint = sha256 of its whole log (every line the page plays), the result and the stats. 216 random-bot bouts over every
// ordered pair of the three house men (silk out, iron press, ghost counter) + 12 house odds-bot bouts (both levels, both corners).
// quickBot: any legal option, cheap - a lead of a random step, 0-3 random punches that reach, sometimes a feint / the Guard (first legal of 12 tries, else the breath).
import crypto from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { newGame, setLead, setAnswer, react, setCorner, cornerAuto, rngOf, planLegal, punchesAt, stepsOf, answers, dist } from '../core/fight4_rules.mjs';
import { oddsBot, BOT } from '../core/fight4_bots.mjs';
export const GOLDEN = path.join(path.dirname(fileURLToPath(import.meta.url)), 'synergy1b_zero.json');
const IDS = ['silk', 'iron', 'ghost'], PAIRS = IDS.flatMap((a) => IDS.map((b) => [a, b])), DIFF = PAIRS.filter(([a, b]) => a !== b);
export function play(a, b, seed, bots) { const G = newGame(a, b, seed), r = [rngOf(seed * 7 + 3), rngOf(seed * 11 + 5)]; let n = 0;
  while (!G.over && n++ < 6000) { if (G.phase === 'lead') setLead(G, bots[G.lead].lead(G, r[G.lead])); else if (G.phase === 'answer') setAnswer(G, bots[1 - G.cur.k].answer(G, r[1 - G.cur.k]));
    else if (G.phase === 'react') react(G, bots[G.win.who].react(G, r[G.win.who])); else if (G.phase === 'corner') { for (const k of [0, 1]) if (G.cornerDone[k] === null) setCorner(G, k, cornerAuto(G, k)); } else throw new Error('stuck in ' + G.phase); }
  return G; }
const pickOf = (a, r) => a[Math.floor(r() * a.length)];
export const quickBot = { lead: (G, r) => { const k = G.lead; for (let t = 0; t < 12; t++) { const step = pickOf(stepsOf(G, k), r), d = Math.max(1, Math.min(4, dist(G) + (step === 'in' ? -1 : step === 'back' ? 1 : 0)));
      const ids = [...punchesAt(G, k, d)].sort(() => r() - 0.5), n = Math.floor(r() * 4), combo = ids.slice(0, n), p = { step, combo, ...(combo.length > 1 && r() < 0.2 ? { feint: 1, fi: Math.floor(r() * (combo.length - 1)) } : {}), ...(combo.length && r() < 0.15 ? { guard: 1 } : {}) };
      if (planLegal(G, p)) return p; } return { step: 'none', combo: [] }; },
  answer: (G, r) => pickOf(answers(G), r), react: (G, r) => pickOf(G.win.opts, r) };
export const fingerprint = (G) => crypto.createHash('sha256').update(JSON.stringify({ log: G.log, winner: G.winner, how: G.how, score: G.score, pts: G.pts, kds: G.kds, stats: G.stats })).digest('hex');
export const BOUTS = [...Array.from({ length: 216 }, (_, j) => ({ kind: 'random', a: PAIRS[j % 9][0], b: PAIRS[j % 9][1], seed: 1000 + j })),
  ...Array.from({ length: 12 }, (_, j) => ({ kind: 'odds' + (1 + (j % 2)), a: DIFF[j % 6][0], b: DIFF[j % 6][1], seed: 5000 + j }))];
export function runBout(B) { const N0 = BOT.N; BOT.N = 8; try { const bots = B.kind === 'random' ? [quickBot, quickBot] : [oddsBot(+B.kind.slice(4)), oddsBot(+B.kind.slice(4))]; return play(B.a, B.b, B.seed, bots); } finally { BOT.N = N0; } }
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1]) && process.argv.includes('write=1')) {
  const out = BOUTS.map((B) => ({ ...B, fp: fingerprint(runBout(B)) })); fs.writeFileSync(GOLDEN, JSON.stringify({ from: 'main 8c34d32d (before SYNERGY1B)', bouts: out }, null, 0) + '\n'); console.log('wrote ' + out.length + ' fingerprints to ' + GOLDEN); }
