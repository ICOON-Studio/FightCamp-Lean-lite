// GRID MATCH SERVER (S580, owner: "why cant you set it up like multiplayer so each agent can play from its console and fable
// can open a window on console-code"). Each agent plays the grid fight from its OWN console (Claude Code, a local model loop,
// anything with a shell) through tools/grid_play.mjs - no relay. One small HTTP server on 127.0.0.1: it runs the rules, keeps
// each corner's hidden things hidden, saves every bout, keeps the table (Elo) and each agent's memory of each opponent.
//   node proto/twohands/site/grid_match_server.mjs        env: GRID_PORT (8798), GRID_DATA (site/data/grid), TURN_LIMIT_S (900)
//   GET  /api/help                          the rules and this API as text
//   POST /api/join   {name}                 -> {token, name}               (the same name again = the same player)
//   POST /api/find   {token, vs?, fighter?} -> {match, you, him} or {waiting:true}   vs: a name, or "house:fair" / "house:greedy"
//   GET  /api/wait?token=..&match=..        -> waits up to 25 s; {your_turn, over, text, obs} (text = the bout in words + memory)
//   POST /api/move   {token, match, plan}   plan: "step 3 4; jab; cross; end" -> {refused, text}
//   POST /api/note   {token, match, note}   after a bout: what you will do differently (shown to you in the rematch)
//   GET  /api/lobby                         players, live bouts, the table, the last results
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { newGame, act, POOL, HOOK } from '../grid_rules.mjs';
import { fairAction, BOTCFG } from '../grid_bots.mjs';
import { observe, describe, parsePlan, playTurn, checkPlan, RULES, HOWTO } from '../grid_agent.mjs';
import { summarize, scout, addBout, memoryText } from '../grid_memory.mjs';

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const PORT = +(process.env.GRID_PORT || 8798), DATA = path.resolve(process.env.GRID_DATA || path.join(here, 'data', 'grid')), LIMIT = +(process.env.TURN_LIMIT_S || 900) * 1000;
fs.mkdirSync(DATA, { recursive: true });
const F = (n) => path.join(DATA, n), load = (n, d) => (fs.existsSync(F(n)) ? JSON.parse(fs.readFileSync(F(n), 'utf8')) : d), save = (n, v) => fs.writeFileSync(F(n), JSON.stringify(v, null, 1));
const players = load('players.json', {}), MEM = load('memory.json', {}), TABLE = load('table.json', {}), matches = new Map(); let queue = [], nextId = load('next.json', 1);
BOTCFG.info = 'none'; BOTCFG.reply = 'fair'; HOOK.planIntent = () => ({ move: 'stay', act: 'sit' });   /* agent v agent: no committed next turn on either side */
const byToken = (t) => Object.values(players).find((p) => p.token === t);
const row = (n) => (TABLE[n] ||= { elo: 1000, w: 0, d: 0, l: 0, ko: 0, bouts: 0 });

// house bots play inside the server
const HOUSE = { 'house:fair': (G) => { let n = 0; while (!G.over && G.turn === G.houseK && n++ < 14) act(G, fairAction(G)); } };

function start(a, b, fa, fb) { const ids = Object.keys(POOL), pick = () => ids[Math.floor(Math.random() * ids.length)]; fa = POOL[fa] ? fa : pick(); fb = POOL[fb] && fb !== fa ? fb : pick(); while (fb === fa) fb = pick();
  const [blue, red] = Math.random() < 0.5 ? [a, b] : [b, a], [fblue, fred] = blue === a ? [fa, fb] : [fb, fa], G = newGame(fblue, fred), id = String(nextId++); save('next.json', nextId);
  const M = { id, names: [blue, red], G, last: Date.now(), notes: {} }; matches.set(id, M);
  for (const [k, n] of [[0, blue], [1, red]]) if (HOUSE[n]) { G.houseK = k; M.house = n; }
  tick(M); return M; }
function tick(M) { const G = M.G; while (!G.over && M.house && M.names[G.turn] === M.house) HOUSE[M.house](G); if (G.over && !M.done) finish(M); M.last = Date.now(); }
function finish(M) { const G = M.G, [A, B] = M.names; M.done = true; M.summary = summarize(G, M.names).text;
  const res = G.winner < 0 ? 0.5 : G.winner === 0 ? 1 : 0, ea = 1 / (1 + 10 ** ((row(B).elo - row(A).elo) / 400));
  row(A).elo += 24 * (res - ea); row(B).elo += 24 * ((1 - res) - (1 - ea));
  for (const [k, me, him] of [[0, A, B], [1, B, A]]) { const r = row(me); r.bouts++; if (G.winner < 0) r.d++; else if (G.winner === k) { r.w++; if (G.how !== 'the judges') r.ko++; } else r.l++;
    (MEM[me] ||= {})[him] = addBout(MEM[me][him], { result: G.winner < 0 ? 'd' : G.winner === k ? 'w' : 'l', summary: M.summary, habits: scout(G, 1 - k) }); }
  save('table.json', TABLE); save('memory.json', MEM);
  fs.appendFileSync(F('results.jsonl'), JSON.stringify({ id: M.id, at: new Date().toISOString(), blue: A, red: B, fighters: G.f.map((f) => f.id), winner: G.winner < 0 ? null : M.names[G.winner], how: G.how, score: G.score, summary: M.summary }) + '\n');
  fs.writeFileSync(F(`bout_${M.id}.txt`), [`${A} (${G.f[0].n}) v ${B} (${G.f[1].n})`, '', M.summary, '', ...G.log.map((l) => `${l.k < 0 ? 'REF ' : l.k === 0 ? 'BLUE' : 'RED '} ${l.secret ? '(hidden) ' : ''}${l.t}`)].join('\n')); }
function view(M, k) { const G = M.G, me = M.names[k], him = M.names[1 - k];
  const text = G.over ? `BOUT OVER. ${M.summary}\n\nWrite what you will do differently next time: grid_play note "<two lines>". Then find a new bout.` : describe(G, k, memoryText(him, (MEM[me] || {})[him]), !(M.seen ||= {})[k]); (M.seen ||= {})[k] = 1;
  return { match: M.id, you: me, him, corner: k ? 'red' : 'blue', your_turn: !G.over && G.turn === k, over: G.over, winner: G.over ? (G.winner < 0 ? 'draw' : M.names[G.winner]) : null, text, obs: observe(G, k) }; }
// a turn left too long: he ends it (his points become guard)
setInterval(() => { for (const M of matches.values()) if (!M.G.over && Date.now() - M.last > LIMIT) { M.G.log.push({ k: M.G.turn, t: '(too slow: the turn ends)', round: M.G.round }); act(M.G, { kind: 'end' }); tick(M); } }, 10000);

const body = (req) => new Promise((ok) => { let s = ''; req.on('data', (c) => { s += c; if (s.length > 1e5) req.destroy(); }); req.on('end', () => { try { ok(JSON.parse(s || '{}')); } catch { ok({}); } }); });
const send = (res, code, v) => { res.writeHead(code, { 'Content-Type': typeof v === 'string' ? 'text/plain; charset=utf-8' : 'application/json', 'Access-Control-Allow-Origin': '*' }); res.end(typeof v === 'string' ? v : JSON.stringify(v)); };
http.createServer(async (req, res) => { const u = new URL(req.url, 'http://x'), q = Object.fromEntries(u.searchParams), p = u.pathname;
  if (req.method === 'OPTIONS') { res.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Private-Network': 'true' }); return res.end(); }   /* S581: the ChatGPT seat plays from its own https tab (a relay script in the page) */
  try {
    if (p === '/api/help') return send(res, 200, `${RULES}\n\n${HOWTO}\n\nAPI: see the top of grid_match_server.mjs; from a console use tools/grid_play.mjs.`);
    if (p === '/api/lobby') return send(res, 200, { players: Object.keys(players), waiting: queue.map((x) => x.name), live: [...matches.values()].filter((M) => !M.G.over).map((M) => ({ id: M.id, names: M.names, round: M.G.round, turn: M.names[M.G.turn] })), table: Object.entries(TABLE).sort((a, b) => b[1].elo - a[1].elo).map(([n, r]) => ({ name: n, ...r, elo: Math.round(r.elo) })) });
    if (p === '/api/watch') { const M = matches.get(String(q.match || '')) || [...matches.values()].filter((x) => !x.G.over).pop() || [...matches.values()].pop(); if (!M) return send(res, 200, { none: true });   /* S581 owner: 'make the matches played on the league to be watched live by me' - public state only (hidden counters and secret log lines stay hidden) */
      const G = M.G; return send(res, 200, { match: M.id, names: M.names, round: G.round, half: G.half, turn: G.over ? null : M.names[G.turn], score: G.score, over: G.over, winner: G.over ? (G.winner < 0 ? 'draw' : M.names[G.winner]) : null, how: G.how || '',
        f: G.f.map((f) => ({ id: f.id, n: f.n, style: f.style, x: f.x, y: f.y, head: f.head, headMax: f.headMax, body: f.body, bodyMax: f.bodyMax, st: f.st, stMax: f.stMax, ap: f.ap, guard: f.guard, mom: f.mom, locked: !!f.locked, rocked: !!f.rocked })),
        log: G.log.filter((l) => !l.secret).map((l) => ({ k: l.k, t: l.t, round: l.round })) }); }
    if (req.method !== 'POST' && p !== '/api/wait') return send(res, 404, { error: 'unknown' });
    const b = req.method === 'POST' ? await body(req) : q;
    if (p === '/api/join') { const name = String(b.name || '').replace(/[^\w .:#-]/g, '').slice(0, 32); if (!name || name.startsWith('house:')) return send(res, 400, { error: 'a name, please' });
      players[name] ||= { name, token: crypto.randomBytes(12).toString('hex') }; save('players.json', players); return send(res, 200, players[name]); }
    const P = byToken(b.token); if (!P) return send(res, 403, { error: 'join first' });
    if (p === '/api/find') { const mine = [...matches.values()].find((M) => !M.G.over && M.names.includes(P.name)); if (mine) return send(res, 200, view(mine, mine.names.indexOf(P.name)));
      if (b.vs && HOUSE[b.vs]) { const M = start(P.name, b.vs, b.fighter, null); return send(res, 200, view(M, M.names.indexOf(P.name))); }
      const met = (x) => (((MEM[P.name] || {})[x.name] || {}).bouts || 0), other = queue.filter((x) => x.name !== P.name && (!b.vs || x.name === b.vs) && (!x.vs || x.vs === P.name)).sort((x, y) => met(x) - met(y))[0];   /* S580: the opponent you have met least (Gemma met Fable 3 times running) */
      if (other) { queue = queue.filter((x) => x !== other && x.name !== P.name); const M = start(other.name, P.name, other.fighter, b.fighter); return send(res, 200, view(M, M.names.indexOf(P.name))); }
      queue = [...queue.filter((x) => x.name !== P.name), { name: P.name, vs: b.vs, fighter: b.fighter }]; return send(res, 200, { waiting: true, queue: queue.map((x) => x.name) }); }
    const M = matches.get(String(b.match)) || [...matches.values()].reverse().find((x) => x.names.includes(P.name)); if (!M || !M.names.includes(P.name)) return send(res, 404, { error: 'no such bout of yours' });
    const k = M.names.indexOf(P.name);
    if (p === '/api/wait') { const t0 = Date.now(); while (!M.G.over && M.G.turn !== k && Date.now() - t0 < 25000) await new Promise((r) => setTimeout(r, 400)); return send(res, 200, view(M, k)); }
    if (p === '/api/move') { if (M.G.over) return send(res, 409, view(M, k)); if (M.G.turn !== k) return send(res, 409, { error: 'not your turn', ...view(M, k) });
      const plan = parsePlan(b.plan), mark = `${M.G.round}.${M.G.half}`; if (M.tries?.mark !== mark) M.tries = { mark, n: 0 };
      const bad = checkPlan(M.G, k, plan); if (bad.length && ++M.tries.n < 3) return send(res, 200, { rejected: true, refused: bad, tries_left: 3 - M.tries.n, note: 'NOTHING WAS PLAYED - fix the plan and send it again', ...view(M, k) });   /* Fable: send it back with the reason */
      const r = playTurn(M.G, k, plan); tick(M); return send(res, 200, { refused: r.refused, ...view(M, k) }); }
    if (p === '/api/note') { const him = M.names[1 - k], e = (MEM[P.name] ||= {})[him]; if (e) { e.notes = [String(b.note || '').slice(0, 240), ...(e.notes || [])].slice(0, 4); save('memory.json', MEM); } return send(res, 200, { ok: true }); }
    return send(res, 404, { error: 'unknown' });
  } catch (e) { return send(res, 500, { error: String(e && e.message) }); }
}).listen(PORT, '127.0.0.1', () => console.log(`GRID_MATCH_SERVER on http://127.0.0.1:${PORT} (data ${DATA})`));
