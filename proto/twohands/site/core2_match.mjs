// CORE2 MATCH SERVER (S582, owner: "can you play vs me ?"). Holds one stacked-pairs bout between two sides: side 0 = the
// owner's page (core2.html?vs=claude), side 1 = Claude through tools/core2_cli.mjs. A plan stays hidden from the other side
// until both are in; then the exchange resolves here and both read the same result. Local only (127.0.0.1:8799).
//   node proto/twohands/site/core2_match.mjs
import http from 'node:http';
import { newGame, exchange, legal, shapeLine } from '../core/core2_rules.mjs';
const PORT = 8799;
let G = null, plans = [null, null], shapes = [null, null], shown = [0, 0],   /* shown[side] = the one beat of his that side sees */
    last = null, seq = 0, bout = 0;   /* the shape reveal: shapes first, plans after both are in */
const fview = (f, side, k) => ({ n: f.n, style: f.style, a: f.a, head: f.head, headMax: f.headMax, body: f.body, bodyMax: f.bodyMax, st: f.st, stMax: f.stMax, gm: f.gm, broken: f.broken,
  cool: f.cool || [], hand: k === side ? f.hand : f.hand.length, deckN: f.deck.length });
const view = (side) => (G ? { bout, seq, round: G.round, ex: G.ex, d: G.d, x: G.x, score: G.score, over: G.over, winner: G.winner, how: G.how, f: G.f.map((f, k) => fview(f, side, k)),
  planned: [!!plans[0], !!plans[1]], shaped: [!!shapes[0], !!shapes[1]], myShapes: shapes[side], hisShapes: shapes[0] && shapes[1] ? [0, 1, 2, 3].map((j) => (j === shown[side] ? shapes[1 - side][j] : null)) : null,   /* ONE beat of his, the rest hidden (S582 measure: all shapes = a reader wins 80%) */ last: last && { ...last, pre: last.pre.map((f, k) => ({ ...f, hand: k === side ? f.hand : f.hand.length })) } } : { seq, none: true });
function newBout(a, b) { bout++; G = newGame(a, b, (Date.now() & 0xffffff) + 1); plans = [null, null]; shapes = [null, null]; last = null; seq++; }
function setShapes(side, sh) { if (!G || G.over) return 'no bout running'; if (shapes[side]) return 'shapes already set'; if (!Array.isArray(sh) || !sh.length || sh.length > 4) return 'bad shapes'; shapes[side] = sh; if (shapes[0] && shapes[1]) shown = [Math.floor(Math.random() * shapes[1].length), Math.floor(Math.random() * shapes[0].length)]; seq++; return ''; }
function submit(side, plan) { if (!G || G.over) return 'no bout running'; if (plans[side]) return 'already planned'; if (!shapes[0] || !shapes[1]) return 'shapes first';
  if (JSON.stringify(shapeLine(plan)) !== JSON.stringify(shapes[side])) return 'the plan does not fit your shapes'; if (!legal(G, side, plan)) return 'illegal plan';
  plans[side] = plan;
  if (plans[0] && plans[1]) { const pre = G.f.map((f) => ({ ...fview(f, -1, -1), hand: [...f.hand] })), n0 = G.log.length, p = plans;
    exchange(G, p); last = { seq: seq + 1, plans: p, shapes, log: G.log.slice(n0), pre }; plans = [null, null]; shapes = [null, null]; seq++; }
  return ''; }
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type' }); res.end(JSON.stringify(obj)); };
http.createServer((req, res) => { const u = new URL(req.url, 'http://x');
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (req.method === 'GET' && u.pathname === '/state') return send(res, 200, view(+(u.searchParams.get('side') || 0)));
  let body = ''; req.on('data', (c) => (body += c)); req.on('end', () => { let j = {}; try { j = JSON.parse(body || '{}'); } catch { return send(res, 400, { error: 'bad json' }); }
    if (u.pathname === '/new') { newBout(j.a || 'silk', j.b || 'iron'); console.log(`new bout ${j.a} v ${j.b}`); return send(res, 200, view(0)); }
    if (u.pathname === '/shapes') { const e = setShapes(+j.side, j.shapes); if (e) return send(res, 400, { error: e }); console.log(`side ${j.side} shapes ${j.shapes}`); return send(res, 200, view(+j.side)); }
    if (u.pathname === '/plan') { const e = submit(+j.side, j.plan || []); if (e) return send(res, 400, { error: e }); console.log(`side ${j.side} planned (seq ${seq})`); return send(res, 200, view(+j.side)); }
    send(res, 404, { error: 'not found' }); }); }).listen(PORT, '127.0.0.1', () => console.log(`core2 match server on http://127.0.0.1:${PORT}`));
