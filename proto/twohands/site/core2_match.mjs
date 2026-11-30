// CORE2 MATCH SERVER (S582, owner: "can you play vs me ?"). Holds one stacked-pairs bout between two sides: side 0 = the
// owner's page (core2.html?vs=claude), side 1 = Claude through tools/core2_cli.mjs. A plan stays hidden from the other side
// until both are in; then the exchange resolves here and both read the same result. Local only (127.0.0.1:8801).
//   node proto/twohands/site/core2_match.mjs
import http from 'node:http';
import { newGame, exchange, legal, shapeLine } from '../core/core2_rules.mjs';
import { fairPlan, planForShapes } from '../core/core2_bots.mjs';
// S583 (owner: "nothing works here for me"): the page hung on "Waiting for Claude" whenever no Claude session sat on side 1.
// Now the HOUSE BOT takes side 1's step when Claude is away (no side-1 request for AWAY ms), or after WAIT ms if he is here
// and slow. The view says who is in the corner (claudeHere) and who played the last exchange (last.seat).
const WAIT = 75000, AWAY = 240000, BOT_MS = 1200;
let claudeAt = 0, botTimer = null, dueAt = 0, botBase = null, who = ['', ''];   /* who[0] = who set side 1's shapes, who[1] = its plan */
const claudeHere = () => Date.now() - claudeAt < AWAY;
const owed = () => (!G || G.over ? '' : shapes[0] && !shapes[1] ? 'shapes' : shapes[0] && shapes[1] && plans[0] && !plans[1] ? 'plan' : '');
function arm() { clearTimeout(botTimer); botTimer = null; dueAt = 0; if (!owed()) return; const ms = claudeHere() ? WAIT : BOT_MS; dueAt = Date.now() + ms; botTimer = setTimeout(botPlay, ms); }
function botPlay() { botTimer = null; const o = owed(); if (!o) return;
  if (o === 'shapes') { botBase = fairPlan(G, 1); const e = setShapes(1, shapeLine(botBase), true); console.log(`house bot shapes ${shapes[1]} ${e}`); }
  else { const seen = shapes[0].map((x, j) => (j === shown[1] ? x : null)), fit = (p) => p && JSON.stringify(shapeLine(p)) === JSON.stringify(shapes[1]) && legal(G, 1, p);
    let p = fairPlan(G, 1, Math.random, { mine: shapes[1], his: seen, base: who[0] === 'bot' ? botBase : null });
    for (let t = 0; t < 40 && !fit(p); t++) p = planForShapes(G.f[1].hand, G.f[1].st, shapes[1], Math.random);
    const e = submit(1, p || [], true); console.log(`house bot planned ${e}`); }
  arm(); }
const PORT = +(process.argv[2] || 8801);   /* 8801 since S583 (an old copy without the house bot may still sit on 8799); a second copy on another port is the test server: node core2_match.mjs 8800 */
let G = null, plans = [null, null], shapes = [null, null], shown = [0, 0],   /* shown[side] = the one beat of his that side sees */
    last = null, seq = 0, bout = 0;   /* the shape reveal: shapes first, plans after both are in */
const fview = (f, side, k) => ({ n: f.n, style: f.style, a: f.a, head: f.head, headMax: f.headMax, body: f.body, bodyMax: f.bodyMax, st: f.st, stMax: f.stMax, gm: f.gm, broken: f.broken,
  cool: f.cool || [], hand: k === side ? f.hand : f.hand.length, deckN: f.deck.length });
const view = (side) => (G ? { bout, seq, round: G.round, ex: G.ex, d: G.d, x: G.x, score: G.score, over: G.over, winner: G.winner, how: G.how, f: G.f.map((f, k) => fview(f, side, k)),
  claudeHere: claudeHere(), owed: owed(), botIn: dueAt ? Math.max(0, Math.ceil((dueAt - Date.now()) / 1000)) : 0, planned: [!!plans[0], !!plans[1]], shaped: [!!shapes[0], !!shapes[1]], myShapes: shapes[side], hisShapes: shapes[0] && shapes[1] ? [0, 1, 2, 3].map((j) => (j === shown[side] ? shapes[1 - side][j] : null)) : null,   /* ONE beat of his, the rest hidden (S582 measure: all shapes = a reader wins 80%) */ last: last && { ...last, pre: last.pre.map((f, k) => ({ ...f, hand: k === side ? f.hand : f.hand.length })) } } : { seq, none: true });
function newBout(a, b) { bout++; G = newGame(a, b, (Date.now() & 0xffffff) + 1); plans = [null, null]; shapes = [null, null]; last = null; botBase = null; who = ['', '']; seq++; arm(); }
function setShapes(side, sh, bot) { if (!G || G.over) return 'no bout running'; if (shapes[side]) return 'shapes already set'; if (!Array.isArray(sh) || (!sh.length && !bot) || sh.length > 4) return 'bad shapes';
  if (!bot) { let ok = false; for (let t = 0; t < 30 && !ok; t++) ok = !!planForShapes(G.f[side].hand, G.f[side].st, sh, Math.random); if (!ok) return 'your hand and stamina cannot fill those shapes'; }
  if (side === 1) who[0] = bot ? 'bot' : 'claude';
  shapes[side] = sh; if (shapes[0] && shapes[1]) shown = [Math.floor(Math.random() * shapes[1].length), Math.floor(Math.random() * shapes[0].length)]; seq++; arm(); return ''; }
function submit(side, plan, bot) { if (!G || G.over) return 'no bout running'; if (plans[side]) return 'already planned'; if (!shapes[0] || !shapes[1]) return 'shapes first';
  if (JSON.stringify(shapeLine(plan)) !== JSON.stringify(shapes[side])) return 'the plan does not fit your shapes'; if (!legal(G, side, plan)) return 'illegal plan';
  plans[side] = plan; if (side === 1) who[1] = bot ? 'bot' : 'claude';
  if (plans[0] && plans[1]) { const pre = G.f.map((f) => ({ ...fview(f, -1, -1), hand: [...f.hand] })), n0 = G.log.length, p = plans;
    exchange(G, p); last = { seq: seq + 1, plans: p, shapes, log: G.log.slice(n0), beatD: G.beatD || [], pre, seat: who.includes('bot') ? 'bot' : 'claude' }; plans = [null, null]; shapes = [null, null]; botBase = null; who = ['', '']; seq++; }
  arm(); return ''; }
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type' }); res.end(JSON.stringify(obj)); };
http.createServer((req, res) => { const u = new URL(req.url, 'http://x');
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (req.method === 'GET' && u.pathname === '/state') { const sd = +(u.searchParams.get('side') || 0); if (sd === 1) claudeAt = Date.now(); return send(res, 200, view(sd)); }
  let body = ''; req.on('data', (c) => (body += c)); req.on('end', () => { let j = {}; try { j = JSON.parse(body || '{}'); } catch { return send(res, 400, { error: 'bad json' }); }
    if (+j.side === 1) claudeAt = Date.now();
    if (u.pathname === '/new') { newBout(j.a || 'silk', j.b || 'iron'); console.log(`new bout ${j.a} v ${j.b}`); return send(res, 200, view(0)); }
    if (u.pathname === '/shapes') { const e = setShapes(+j.side, j.shapes); if (e) return send(res, 400, { error: e }); console.log(`side ${j.side} shapes ${j.shapes}`); return send(res, 200, view(+j.side)); }
    if (u.pathname === '/plan') { const e = submit(+j.side, j.plan || []); if (e) return send(res, 400, { error: e }); console.log(`side ${j.side} planned (seq ${seq})`); return send(res, 200, view(+j.side)); }
    send(res, 404, { error: 'not found' }); }); }).listen(PORT, '127.0.0.1', () => console.log(`core2 match server on http://127.0.0.1:${PORT}`));
