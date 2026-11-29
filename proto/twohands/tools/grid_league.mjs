// GRID LEAGUE (S580, owner relaying Fable: "make the game so that various AI agents can enjoy and compete vs each other"):
// any set of agents box each other on the grid fight (grid_agent.mjs protocol), every pairing both corners, random fighters
// from the pool; a table with Elo, W-D-L, KOs and refused actions (an agent that answers badly loses its turn, not the bout).
//   node proto/twohands/tools/grid_league.mjs agents=fair,random,greedy,ollama:gemma4:12b [bouts=4] [seed=7] [out=<dir>]
// Agents:  fair    - the 2-turn look-ahead bot (grid_bots fairAction), the house champion
//          greedy  - walks to its best range and throws its biggest punch (a simple line)
//          random  - random legal actions (the floor)
//          ollama:<model>  - a local model on this PC (Ollama; it reads describe() and answers one line)
// MEMORY (S580): each agent keeps what it saw of each opponent AGENT (habits, the last two summaries, its own notes) and reads
//   it at the top of every turn in the rematch; mem=<file.json> carries it across leagues (default: <out>/memory.json).
//          cmd:<command>   - ANY outside agent: each turn the command gets {"text": describe(), "obs": observe()} as JSON
//                            on stdin and prints its one-line plan on stdout (e.g. a wrapper around another AI's CLI)
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { newGame, act, POOL, dist, deck, why, CARDS, HOOK } from '../grid_rules.mjs';
import { fairAction, BOTCFG } from '../grid_bots.mjs';
import { observe, describe, parsePlan, playTurn } from '../grid_agent.mjs';
import { summarize, scout, addBout, memoryText } from '../grid_memory.mjs';

const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const AGENTS = (arg.agents || 'fair,greedy,random').split(','), NB = +(arg.bouts || 4); let seed = +(arg.seed || 7);
const rnd = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; }; Math.random = rnd;
BOTCFG.info = 'none'; BOTCFG.reply = 'fair'; HOOK.planIntent = () => ({ move: 'stay', act: 'sit' });   /* agent v agent: no committed next turn on either side */
const OUT = arg.out || path.join('ops', 'research', 'agent_league', new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')); fs.mkdirSync(OUT, { recursive: true });

// ---- the agents: each is async (G, k) => a turn plan (array of actions) or a text line
const legalCards = (G) => deck(G.f[G.turn]).filter((c) => !why(G, { kind: 'card', card: c }));
const BOTS = {
  fair: async (G) => { const k = G.turn, plan = []; let n = 0; const C = structuredClone(G);
    while (!C.over && C.turn === k && n++ < 14) { const a = fairAction(C); plan.push(a); act(C, a); if (a.kind === 'end') break; } return plan; },
  fair1: async (G) => { const d = BOTCFG.depth; BOTCFG.depth = 1; try { return await BOTS.fair(G); } finally { BOTCFG.depth = d; } },   /* the same bot, one turn of look-ahead: the skill ladder */
  random: async (G) => { const k = G.turn, C = structuredClone(G), plan = [];
    for (let n = 0; n < 6 && !C.over && C.turn === k && rnd() < 0.8; n++) { const f = C.f[k], opts = legalCards(C).map((card) => ({ kind: 'card', card }));
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const s = { kind: 'step', x: f.x + dx, y: f.y + dy }; if ((dx || dy) && !why(C, s)) opts.push(s); }
      if (!opts.length) break; const a = opts[Math.floor(rnd() * opts.length)]; plan.push(a); act(C, a); } plan.push({ kind: 'end' }); return plan; },
  greedy: async (G) => { const k = G.turn, C = structuredClone(G), plan = [], want = { out: 3, press: 1, counter: 2 }[C.f[k].style];
    for (let n = 0; n < 8 && !C.over && C.turn === k; n++) { const f = C.f[k], o = C.f[1 - k], d = dist(f, o);
      const hit = legalCards(C).filter((c) => CARDS[c].type === 'A').sort((a, b) => CARDS[b].dmg - CARDS[a].dmg)[0];
      if (hit) { plan.push({ kind: 'card', card: hit }); act(C, plan[plan.length - 1]); continue; }
      let best = null; for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const s = { kind: 'step', x: f.x + dx, y: f.y + dy }; if ((!dx && !dy) || why(C, s)) continue; const gap = Math.abs(dist(s, o) - want); if (gap < Math.abs(d - want) && (!best || gap < best.gap)) best = { ...s, gap }; }
      if (!best) break; plan.push({ kind: 'step', x: best.x, y: best.y }); act(C, plan[plan.length - 1]); } plan.push({ kind: 'end' }); return plan; },
};
async function ollama(model, text, name, sys) { const body = { model, stream: false, think: false, keep_alive: '20m', options: { num_ctx: 8192, temperature: 0.7 },
    messages: [{ role: 'system', content: sys || `You are ${name}, an AI agent boxing in a turn-based grid game against another AI. Play to WIN. Think about range, stamina and his counters, and use what you know about this opponent. Reply with ONLY the one-line plan.` }, { role: 'user', content: text }] };
  const r = await fetch('http://127.0.0.1:11434/api/chat', { method: 'POST', body: JSON.stringify(body) }); const j = await r.json(); return (j.message && j.message.content) || 'end'; }
const agentOf = (spec0) => { const nomem = spec0.endsWith('#nomem'), spec = spec0.replace(/#nomem$/, ''), ag = agentOf1(spec); if (nomem) { ag.name += '#nomem'; ag.nomem = 1; } return ag; };   /* <agent>#nomem: the same agent without memory (scorecard test 2) */
const agentOf1 = (spec) => {
  if (BOTS[spec]) return { name: spec, turn: BOTS[spec] };
  if (spec.startsWith('ollama:')) { const model = spec.slice(7); return { name: model,
    note: (txt) => ollama(model, txt, model, 'You are a boxing AI agent writing notes for your rematch. Two short lines, plain words, no lists.'),
    turn: async (G, k, mem) => {
    const first = await ollama(model, describe(G, k, mem), model); const plan = parsePlan(first); const C = structuredClone(G), test = playTurn(C, k, plan);
    if (!test.refused.length) return first;   /* one retry with the reason, so a slip of the tongue is not a lost turn */
    return ollama(model, `${describe(G, k, mem)}\n\nYour last answer "${first.trim()}" was refused: ${test.refused[0]}. Answer again, one line.`, model); } }; }
  if (spec.startsWith('cmd:')) { const cmd = spec.slice(4); return { name: arg[`name_${AGENTS.indexOf(spec)}`] || cmd.split(/\s+/)[0], turn: async (G, k, mem, entry) => {
    const r = spawnSync(cmd, { shell: true, input: JSON.stringify({ phase: 'turn', text: describe(G, k, mem), obs: observe(G, k), memory: entry || null }), encoding: 'utf8', timeout: 120000 });
    return (r.stdout || 'end').trim().split('\n').pop(); },
    note: async (txt) => { const r = spawnSync(cmd, { shell: true, input: JSON.stringify({ phase: 'after_bout', text: txt }), encoding: 'utf8', timeout: 120000 }); return (r.stdout || '').trim().split('\n').slice(-2).join(' '); } }; }
  throw new Error(`unknown agent ${spec}`); };

// ---- one bout: agent A in blue (k 0), B in red; returns the result and the bout's log
async function bout(A, B, fa, fb) { const mk = (me, him) => MEM[me.name] && MEM[me.name][him.name], ent = [mk(A, B), mk(B, A)], txt = [A.nomem ? '' : memoryText(B.name, ent[0]), B.nomem ? '' : memoryText(A.name, ent[1])]; if (A.nomem) ent[0] = null; if (B.nomem) ent[1] = null; const G = newGame(fa, fb), seats = [A, B], refused = [0, 0], t0 = Date.now(); let turns = 0;
  while (!G.over && turns++ < 80) { const k = G.turn, got = await seats[k].turn(G, k, txt[k], ent[k]), plan = Array.isArray(got) ? got : parsePlan(got), res = playTurn(G, k, plan); refused[k] += res.refused.length; }
  return { G, refused, secs: Math.round((Date.now() - t0) / 1000) }; }

const MEMF = arg.mem || path.join(OUT, 'memory.json'), MEM = fs.existsSync(MEMF) ? JSON.parse(fs.readFileSync(MEMF, 'utf8')) : {};
const PAIRS = {};
const ags = AGENTS.map(agentOf), S = Object.fromEntries(ags.map((a) => [a.name, { w: 0, d: 0, l: 0, ko: 0, refused: 0, bouts: 0, elo: 1000 }])), rows = [], ids = Object.keys(POOL);
const elo = (a, b, sa) => { const ea = 1 / (1 + 10 ** ((S[b].elo - S[a].elo) / 400)); S[a].elo += 24 * (sa - ea); S[b].elo += 24 * ((1 - sa) - (1 - ea)); };
for (let i = 0; i < ags.length; i++) for (let j = i + 1; j < ags.length; j++) for (let b = 0; b < NB; b++) {
  const fa = ids[Math.floor(rnd() * ids.length)]; let fb = ids[Math.floor(rnd() * ids.length)]; while (fb === fa) fb = ids[Math.floor(rnd() * ids.length)];
  const [A, B] = b % 2 ? [ags[j], ags[i]] : [ags[i], ags[j]], r = await bout(A, B, fa, fb), G = r.G, res = G.winner < 0 ? 0.5 : G.winner === 0 ? 1 : 0;
  for (const [k, ag] of [[0, A], [1, B]]) { const s = S[ag.name]; s.bouts++; s.refused += r.refused[k]; if (G.winner < 0) s.d++; else if (G.winner === k) { s.w++; if (G.how !== 'the judges') s.ko++; } else s.l++; }
  elo(A.name, B.name, res);
  { const key = [A.name, B.name].sort().join(' v '), P = (PAIRS[key] ||= {}); P[A.name] = (P[A.name] || 0) + res; P[B.name] = (P[B.name] || 0) + 1 - res; P.n = (P.n || 0) + 1; }
  const sum = summarize(G, [A.name, B.name]);
  for (const [k, me, him] of [[0, A, B], [1, B, A]]) { const result = G.winner < 0 ? 'd' : G.winner === k ? 'w' : 'l', habits = scout(G, 1 - k); let note = '';
    if (me.note && !me.nomem) try { const seen = addBout(structuredClone((MEM[me.name] || {})[him.name] || null), { result, summary: sum.text, habits });
      note = String(await me.note(`You (${me.name}) just boxed ${him.name}. ${sum.text}\n${memoryText(him.name, seen)}\nWrite what YOU will do differently against ${him.name} next time, in two short lines.`)).replace(/\s+/g, ' ').slice(0, 240); } catch (e) { note = ''; }
    (MEM[me.name] ||= {})[him.name] = addBout(MEM[me.name][him.name], { result, summary: sum.text, habits, note }); }
  fs.writeFileSync(MEMF, JSON.stringify(MEM, null, 1));
  const line = `${A.name} (${POOL[fa].n}) v ${B.name} (${POOL[fb].n}): ${G.winner < 0 ? 'draw' : `${[A, B][G.winner].name} wins, ${G.how}`} ${G.score.join('-')} [${r.secs}s]`; rows.push(`${line}\n  ${sum.text.split('\n')[1]}`); console.log(line); console.log('  ' + sum.text.split('\n')[1]);
  fs.writeFileSync(path.join(OUT, `bout_${rows.length}.txt`), [line, '', sum.text, '', ...G.log.map((l) => `${l.k < 0 ? 'REF ' : l.k === 0 ? 'BLUE' : 'RED '} ${l.secret ? '(hidden) ' : ''}${l.t}`)].join('\n')); }
const table = Object.entries(S).sort((x, y) => y[1].elo - x[1].elo).map(([n, s], i) => `| ${i + 1} | ${n} | ${Math.round(s.elo)} | ${s.w}-${s.d}-${s.l} | ${s.ko} | ${(s.refused / Math.max(1, s.bouts)).toFixed(1)} |`);
const md = [`# Grid league ${new Date().toISOString().slice(0, 16)} - ${NB} bouts a pairing, seed ${arg.seed || 7}`, '', '| # | agent | Elo | W-D-L | KOs | refused a bout |', '|---|---|---|---|---|---|', ...table, '', '## Bouts', ...rows.map((r) => `- ${r}`)].join('\n');
fs.writeFileSync(path.join(OUT, 'LEAGUE.md'), md); fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify({ agents: S, pairs: PAIRS }, null, 1)); console.log(`\n${md}\nGRID_LEAGUE written ${OUT}`);
