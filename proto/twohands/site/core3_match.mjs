// CORE3 MATCH SERVER (S586, DOLALIVE1; owner S585: "can you play it live on chrome with dola ?"). One core3 bout between two
// sides: side 0 = the owner's page (core3.html?vs=dola or ?vs=claude), side 1 = a SEAT - Claude or a chat agent (Dola) through
// tools/core3_cli.mjs or a relay. ONE step, as the page plays it: each side sends its plan for the exchange in secret, the
// exchange resolves here when both are in, and both read the same result. Local only (127.0.0.1:8803).
//   node proto/twohands/site/core3_match.mjs [port]
// The HOUSE BOT takes side 1's plan when no seat is at the table (no side-1 call for AWAY ms) or the seat is slower than
// the bout's wait (75 s by default; a chat agent needs longer: POST /new { wait: 240 }). The view names who is in the corner.
import http from 'node:http';
import { newGame, exchange, legal, TUNE, BEATS } from '../core/core3_rules.mjs';
import { fairPlan } from '../core/core3_bots.mjs';
const PORT = +(process.argv[2] || 8803), AWAY = 240000, BOT_MS = 1200;
let G = null, plans = [null, null], who = '', last = null, seq = 0, bout = 0, beats = 1, WAIT = 75000;
let seatAt = 0, seatName = 'claude', botTimer = null, dueAt = 0;
const seatHere = () => Date.now() - seatAt < AWAY;
const owed = () => (!G || G.over ? false : !!plans[0] && !plans[1]);   /* the owner is in, the seat is not */
function arm() { clearTimeout(botTimer); botTimer = null; dueAt = 0; if (!owed()) return; const ms = seatHere() ? WAIT : BOT_MS; dueAt = Date.now() + ms; botTimer = setTimeout(botPlay, ms); }
function botPlay() { botTimer = null; if (!owed()) return; const e = submit(1, fairPlan(G, 1), 'bot'); console.log(`house bot planned ${e}`); arm(); }
// nothing of a fighter is hidden in core3 (every card is in view every exchange): only the plan of this exchange is
const state = () => { const { log, r, ...rest } = G; return JSON.parse(JSON.stringify(rest)); };
const view = (side) => (G ? { ...state(), bout, seq, beats, claudeHere: seatHere(), seatName, owed: owed(), botIn: dueAt ? Math.max(0, Math.ceil((dueAt - Date.now()) / 1000)) : 0,
  planned: [!!plans[0], !!plans[1]], myPlan: plans[side], last } : { seq, none: true });
function newBout(a, b, n, wait) { beats = BEATS[n] ? n : 1; Object.assign(TUNE, BEATS[beats]); WAIT = Math.max(5, Math.min(900, +wait || 75)) * 1000;
  bout++; G = newGame(a, b, (Date.now() & 0xffffff) + 1); plans = [null, null]; last = null; who = ''; seq++; arm(); }
function submit(side, plan, by) { if (!G || G.over) return 'no bout running'; if (plans[side]) return 'already planned';
  if (!Array.isArray(plan) || !plan.every((s) => Array.isArray(s))) return 'a plan is a list of beats, each a list of one or two card ids';
  if (!legal(G, side, plan)) return `illegal plan: at most ${TUNE.slots} beat(s), one or two cards a beat, each punch and read once, within your stamina (${G.f[side].st}) and momentum (${G.f[side].mo})`;
  plans[side] = plan; if (side === 1) who = by || seatName;
  if (plans[0] && plans[1]) { const pre = G.f.map((f) => JSON.parse(JSON.stringify(f))), n0 = G.log.length, p = plans;
    exchange(G, p); last = { seq: seq + 1, plans: p, log: G.log.slice(n0), beatD: G.beatD || [], pre, seat: who }; plans = [null, null]; who = ''; }
  seq++; arm(); return ''; }
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type' }); res.end(JSON.stringify(obj)); };
const sat = (side, name) => { if (side !== 1) return; seatAt = Date.now(); if (name) seatName = String(name).toLowerCase().replace(/[^a-z0-9 ]/g, '').slice(0, 16) || seatName; };
http.createServer((req, res) => { const u = new URL(req.url, 'http://x');
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (req.method === 'GET' && u.pathname === '/state') { const sd = +(u.searchParams.get('side') || 0); sat(sd, u.searchParams.get('who')); return send(res, 200, view(sd)); }
  let body = ''; req.on('data', (c) => (body += c)); req.on('end', () => { let j = {}; try { j = JSON.parse(body || '{}'); } catch { return send(res, 400, { error: 'bad json' }); }
    sat(+j.side, j.who);
    if (u.pathname === '/new') { try { newBout(j.a || 'silk', j.b || 'iron', +j.beats || 1, j.wait); } catch (e) { return send(res, 400, { error: String(e.message || e) }); } console.log(`new bout ${j.a} v ${j.b}, ${beats} beat(s) at a time`); return send(res, 200, view(0)); }
    if (u.pathname === '/plan') { const e = submit(+j.side, j.plan || []); if (e) { console.log(`side ${j.side} REFUSED ${JSON.stringify(j.plan)}: ${e}`); return send(res, 400, { error: e }); } console.log(`side ${j.side} planned (seq ${seq})`); return send(res, 200, view(+j.side)); }
    send(res, 404, { error: 'not found' }); }); }).listen(PORT, '127.0.0.1', () => console.log(`core3 match server on http://127.0.0.1:${PORT}`));
