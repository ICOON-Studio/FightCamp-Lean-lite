// GRID SCORECARD (S580). The owner asked "how do we satisfy all of these ?" - Claude's seven points for a 10/10 game for
// AI agents (and players). One run prints each as a number with PASS / FAIL, so a rule change shows what it helped or broke.
//   node proto/twohands/tools/grid_scorecard.mjs [n=6] [seed=7] [reader=1] [league=<dir with results.json + bout_*.txt>]
// 1 OPTIONS   - on how many turns the look-ahead bot had 2+ DIFFERENT plans (other cards or another way to move) within half a point of its best (pass 50-90%: real choices,
//               not a solved turn and not noise). Fixed lines: run grid_lines.mjs (slow, not here).
// 2 MEMORY    - an AI agent with memory v the same agent without (grid_league agents=<ai>,<ai>#nomem); read from league=.
// 3 HIDDEN    - (reader=1, slow) a player reading his shown turn v the thinking opponent: pass 55-65%.
// 4 SKILL     - the ladder fair (2 turns ahead) > fair1 (1 turn) > greedy > random: each rung wins 60-85% (pays, not always).
// 5 CLEAR     - refused moves a bout for AI agents in league= (pass < 1); bots never refuse.
// 6 WHY       - every bout file in league= starts with what decided it.
// 7 VARIETY   - every fighter 40-60% in fair v fair (both corners, all pairs).
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { newGame, act, POOL, HOOK, TUNE } from '../grid_rules.mjs';
import { fairAction, smartIntent, fairCards, BOTCFG } from '../grid_bots.mjs';

const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); TUNE[k] = +v; }   /* tune=condition:1 */
const NB = +(arg.n || 6);   /* n=2 swung Ghost 35-40 and a rung 13-75% between seeds: 6 is the default */ let seed = +(arg.seed || 7); Math.random = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; };
const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), rows = [];
const mark = (ok) => (ok === null ? 'n/a ' : ok ? 'PASS' : 'FAIL'), line = (n, name, ok, txt) => { rows.push({ n, name, ok, txt }); console.log(`${n} ${name.padEnd(8)} ${mark(ok)}  ${txt}`); };

// 1 + 7: fair v fair, every pair both corners; the look-ahead's plan values give the options count
BOTCFG.info = 'none'; BOTCFG.reply = 'fair'; const ids = Object.keys(POOL), W = Object.fromEntries(ids.map((i) => [i, [0, 0]])); let turns = 0, choice = 0;
BOTCFG.onPick = (vals) => { if (vals.length < 2) return; const best = Math.max(...vals.map((x) => x.v)); turns++; if (new Set(vals.filter((x) => x.v >= best - 0.5).map((x) => x.cards)).size >= 2) choice++; };   /* a real choice: 2+ plans with DIFFERENT cards or a different way to move (in / out / around / stay), within half a point */
for (const a of ids) for (const b of ids) { if (a === b) continue; for (let i = 0; i < NB; i++) { const G = newGame(a, b); let h = 0; while (!G.over && h++ < 600) act(G, fairAction(G)); for (const [k, id] of [[0, a], [1, b]]) { W[id][0] += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; } } }
BOTCFG.onPick = null;
const optPct = Math.round((100 * choice) / Math.max(1, turns)); line(1, 'OPTIONS', optPct >= 50 && optPct <= 90, `${optPct}% of ${turns} turns had 2+ different plans (cards or the way he moves) within half a point of the best`);

// 2, 5, 6 from a league folder
const LG = arg.league && fs.existsSync(path.join(arg.league, 'results.json')) ? JSON.parse(fs.readFileSync(path.join(arg.league, 'results.json'), 'utf8')) : null;
const memPairs = LG ? Object.entries(LG.pairs).filter(([k]) => { const [x, y] = k.split(' v '); return /#nomem/.test(x) !== /#nomem/.test(y) && x.replace('#nomem', '') === y.replace('#nomem', ''); }) : [];
line(2, 'MEMORY', memPairs.length ? memPairs.every(([k, P]) => { const [x, y] = k.split(' v '), m = /#nomem/.test(x) ? y : x; return P[m] / P.n >= 0.55; }) : null, memPairs.length ? memPairs.map(([k, P]) => `${k}: ${Object.entries(P).filter(([n]) => n !== 'n').map(([n, v]) => `${n} ${Math.round((100 * v) / P.n)}%`).join(', ')}`).join('; ') : 'needs AI seats: grid_league agents=<ai>,<ai>#nomem (not measured)');

// 3: the reader v the thinking opponent (slow)
if (arg.reader) { HOOK.planIntent = smartIntent; HOOK.freeTurn = fairCards; BOTCFG.info = 'act'; BOTCFG.reply = 'bot'; let pw = 0, pn = 0;
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (const pk of [0, 1]) { const G = newGame(a, b); G.f[pk].isFree = 1; let h = 0; while (!G.over && h++ < 600) { const { botAction } = await import('../grid_rules.mjs'); act(G, G.turn === pk ? fairAction(G) : botAction(G)); } pw += G.winner === pk ? 1 : G.winner < 0 ? 0.5 : 0; pn++; } }
  HOOK.planIntent = null; HOOK.freeTurn = null; const rp = Math.round((100 * pw) / pn); line(3, 'HIDDEN', rp >= 55 && rp <= 65, `a player reading his shown turn wins ${rp}% of ${pn} bouts v the thinking opponent`);
} else line(3, 'HIDDEN', null, 'add reader=1 (slow, ~10 min); last measured S580: 58-64% with his step hidden');

// 4: the skill ladder through the league (bots only, fast)
const lo = path.join(process.env.TEMP || '.', `grid_ladder_${process.pid}`), r = spawnSync(process.execPath, [path.join(HERE, 'grid_league.mjs'), 'agents=fair,fair1,greedy,random', `bouts=${NB * 2}`, `seed=${arg.seed || 7}`, `out=${lo}`], { encoding: 'utf8', timeout: 900000 });
if (r.status === 0) { const L = JSON.parse(fs.readFileSync(path.join(lo, 'results.json'), 'utf8')), rung = (a, b) => { const P = L.pairs[[a, b].sort().join(' v ')]; return Math.round((100 * P[a]) / P.n); };
  const steps = [['fair', 'fair1'], ['fair1', 'greedy'], ['greedy', 'random']].map(([a, b]) => [a, b, rung(a, b)]);
  line(4, 'SKILL', steps.every(([, b, p]) => p >= 60 && (b === 'random' || p <= 85)), steps.map(([a, b, p]) => `${a} beats ${b} ${p}%`).join(', ')); fs.rmSync(lo, { recursive: true, force: true }); }
else line(4, 'SKILL', false, `the ladder league failed: ${(r.stderr || '').slice(0, 200)}`);

const ai = LG ? Object.entries(LG.agents).filter(([n]) => !['fair', 'fair1', 'greedy', 'random'].includes(n)) : [];
line(5, 'CLEAR', ai.length ? ai.every(([, s]) => s.refused / Math.max(1, s.bouts) < 1) : null, ai.length ? ai.map(([n, s]) => `${n} ${(s.refused / Math.max(1, s.bouts)).toFixed(1)} refused a bout`).join(', ') : 'needs a league with AI seats (league=<dir>)');
const bf = arg.league ? fs.readdirSync(arg.league).filter((f) => /^bout_\d+\.txt$/.test(f)) : [];
line(6, 'WHY', bf.length ? bf.every((f) => /What decided it:/.test(fs.readFileSync(path.join(arg.league, f), 'utf8'))) : null, bf.length ? `${bf.filter((f) => /What decided it:/.test(fs.readFileSync(path.join(arg.league, f), 'utf8'))).length} of ${bf.length} bout files say what decided it` : 'needs league=<dir>');

const spread = Object.entries(W).map(([id, [w, n]]) => [id, Math.round((100 * w) / n)]).sort((a, b) => b[1] - a[1]);
line(7, 'VARIETY', spread.every(([, p]) => p >= 40 && p <= 60), spread.map(([id, p]) => `${id} ${p}`).join(', '));
const ok = rows.filter((x) => x.ok === true).length, bad = rows.filter((x) => x.ok === false).length;
console.log(`GRID_SCORECARD ${ok} pass, ${bad} fail, ${rows.length - ok - bad} not measured (n=${NB}, seed ${arg.seed || 7})`);
