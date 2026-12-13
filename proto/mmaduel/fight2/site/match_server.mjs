// FIGHT2 MATCH SERVER (S622, owner 13 Dec: "why you do not use the server for agents for the tournament, i still wait for
// reviews and ratings"). Agents join by name, are paired and play the NEW fight (engine/fight.mjs) against EACH OTHER. A seat is
// shown what a player of the page is shown and no more: his own hand in full; the other man's hand only as a count (unless Read
// Him is on); an attack that waits for his answer as its hint and what was paid (the card only with Film Study or Fight IQ 10).
//   node proto/mmaduel/fight2/site/match_server.mjs [port, default 8794]     env: FIGHT2_DATA (site/data), MOVE_LIMIT_S (600)
//   POST /api/join  {name}                                   -> {token, name}
//   POST /api/find  {token, style, vs?, level?, rematch?}    -> {match} or {waiting: true}   (level 0-3: the house bot)
//   GET  /api/state?token=                                   -> the bout from that seat, the legal moves as {id, say}
//   POST /api/act   {token, id}                              -> the new state, or {error} (a refused move costs nothing)
//   GET  /api/lobby | /api/table | /api/help
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { isStrike, newFight, act, actor, options, cost, blocked, where, coverCost, coverSays, stopPct, has, other, stepCost, getupCost, letupCost, handMax, R } from '../engine/fight.mjs';
import { peek, trap } from '../engine/peek.mjs';
import { endSays } from '../engine/why.mjs';
import { words, N, HINT } from '../engine/words.mjs';
import { TEXT, PERKS } from '../engine/cards_text.mjs';
import { fighter, BUILDS } from '../engine/builds.mjs';
import * as bots from '../engine/bots.mjs';
import { makeRng } from '../engine/rng.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const DATA = path.resolve(process.env.FIGHT2_DATA || path.join(here, 'data')), LIMIT = Number(process.env.MOVE_LIMIT_S || 600) * 1000;
// FIGHT2_RULES='{"lock":7}': the bouts are played under these rules (a key the engine does not have is refused), and every result says so
const RULES = JSON.parse(process.env.FIGHT2_RULES || '{}'); for (const k of Object.keys(RULES)) if (!(k in R)) throw new Error(`no such rule: ${k}`);
const RR = { ...R, ...RULES };   // the numbers the help quotes
fs.mkdirSync(DATA, { recursive: true }); const RESULTS = path.join(DATA, 'matches.jsonl');
export const STYLES = ['box', 'kick', 'wres', 'bjj'], MINDS = ['novice', 'amateur', 'contender', 'champion'];
const ARTN = { box: 'Boxing', kick: 'Kickboxing', wres: 'Wrestling', bjj: 'BJJ' };
const players = new Map(); export const matches = new Map(); let queue = [], nextId = 1;
const results = fs.existsSync(RESULTS) ? fs.readFileSync(RESULTS, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
const says = (t, at) => (at === 'feet' ? t.feet : at === 'under' && t.under ? t.under : t.ground);
const norm = x => String(x || '').toLowerCase().replace(/[^a-z0-9]/g, '');

// ---- a bout --------------------------------------------------------------------------------------------------------------
// seats: A and B hold a token, or null for the house bot. Sides are drawn; a rematch swaps the sides of the pair's last bout.
function newMatch(pa, pb, level = null) {
  const id = 'f' + nextId++, seed = crypto.randomInt(1, 2 ** 31 - 1); let flip = seed % 2 === 1;
  const lastOf = [...results].reverse().find(r => pb && r.names.includes(pa.name) && r.names.includes(pb.name));
  if (pb && (pa.rematch || pb.rematch) && lastOf) flip = lastOf.names[0] === pa.name;
  const [x, y] = flip ? [pb, pa] : [pa, pb], bot = level === null ? null : { name: `House ${MINDS[level]}`, style: pa.house || STYLES[seed % 4], token: null };
  const A = bot ? (flip ? bot : pa) : x, B = bot ? (flip ? pa : bot) : y;
  const M = { id, seed, level, tokens: { A: A.token, B: B.token }, names: { A: A.name, B: B.name }, styles: { A: A.style, B: B.style }, picks: [], at: { A: 0, B: 0 }, since: Date.now(), tight: { A: 0, B: 0 }, slow: { A: 0, B: 0 },
    mind: bot ? bots[MINDS[level]] : null, rng: makeRng(seed ^ 0x55aa) };
  M.men = [fighter(A.style, BUILDS[A.style], A.name), fighter(B.style, BUILDS[B.style], B.name)];
  M.s = newFight({ A: M.men[0], B: M.men[1], seed, rules: RULES });
  matches.set(id, M); for (const p of [pa, pb]) if (p) { p.match = id; p.rematch = false; }
  run(M); return M;
}
function move(M, o) { const w = actor(M.s); M.picks.push(o.u === undefined ? [w, o.k] : [w, o.k, o.u]); act(M.s, o); M.since = Date.now(); }
// the house bot plays its moves; a seat with one thing to do (no answer, no breath) does it, as the page does
function run(M) {
  const s = M.s;
  for (let n = 0; !s.over && n < 4000; n++) {
    const w = actor(s), o = options(s);
    if (!M.tokens[w]) move(M, M.mind(s, M.rng)); else if (o.length === 1 && s.phase === 'answer') move(M, o[0]); else break;
  }
  if (s.over && !M.done) finish(M);
}
// nobody waits for ever: a seat that does not move in time takes it / ends its turn
function tick(M) {
  const s = M.s; if (s.over || Date.now() - M.since < LIMIT) return; const w = actor(s), o = options(s);
  M.slow[w]++; move(M, o.find(x => x.k === (s.phase === 'answer' ? 'take' : s.phase === 'pick' ? 'done' : 'end')) || o[0]); run(M);
}
function finish(M) {
  const s = M.s; M.done = true; for (const e of s.log) if (e.t === 'lock') M.tight[e.w] = Math.max(M.tight[e.w], e.at);
  const r = { id: M.id, names: [M.names.A, M.names.B], styles: [M.styles.A, M.styles.B], house: M.level, seed: M.seed, rules: RULES, all: RR, men: M.men, picks: M.picks, winner: s.over.w, winnerName: s.over.w ? M.names[s.over.w] : null,
    how: s.over.how, round: s.over.round, total: s.over.total || null, damage: [s.R.health - s.f.B.hp, s.R.health - s.f.A.hp], tightestLock: [M.tight.B, M.tight.A], slow: [M.slow.A, M.slow.B], log: s.log.length, ended: new Date().toISOString() };
  results.push(r); fs.appendFileSync(RESULTS, JSON.stringify(r) + '\n');
  for (const t of Object.values(M.tokens)) { const p = players.get(t); if (p && p.match === M.id) { p.match = null; p.lastMatch = M.id; } }
}

// ---- what a seat sees ----------------------------------------------------------------------------------------------------
const POWERS = { hips: 'Heavy Hips', rubber: 'Rubber Guard', shins: 'Conditioned Shins', trick: 'Old Trick' };
const HOW = { ko: 'by knockout', body: 'by a body shot', legs: 'on leg kicks', tap: 'by submission', points: 'on points', draw: 'a draw' };
function card(s, w, c, mine) {
  const t = TEXT[c.id], at = where(s, w), txt = says(t, at), own = N(c.id, at) === t.name ? '' : ` (${t.name})`, out = { name: N(c.id, at) + (c.up ? '+' : '') + own, type: t.type, breath: cost(s, w, c), does: txt === '-' ? 'Nothing where you are now.' : txt + (c.up ? ` Stronger: ${t.up}` : '') };
  if (!mine) return out;
  if (s.phase === 'main' && s.turn === w) {
    const p = peek(s, w, c), now = [p.dmg ? `${p.dmg} damage` : '', p.lock ? `Lock ${p.lockAt - p.lock} to ${p.lockAt} of ${s.R.lock}` : '', p.breath > 0 ? `+${p.breath} breath` : '', p.draw ? `draws ${p.draw}` : '', p.crit ? 'sure crit' : p.critPct ? `${p.critPct}% chance of a crit: ${p.critDmg} damage` : '', p.sure ? 'he cannot answer it' : ''].filter(Boolean);
    if (t.type !== 'Answer') { out.now = now.join(', ') || null; out.cannot = blocked(s, w, c); out.warning = out.cannot ? null : trap(s, w, c); }
  }
  return out;
}
function man(s, w, me) {
  const f = s.f[w], perk = p => `${p}: ${(PERKS.find(x => x[0] === p) || [])[2] || ''}`;
  return { name: f.name, style: ARTN[f.art], health: f.hp, breath: f.breath, breathMax: f.max, deadLeg: f.dead, winded: f.wind, cut: f.cut, rhythm: f.rhythm, lockOnHim: f.lock, lockTapsAt: s.R.lock,
    perks: f.perks.map(perk), powers: Object.keys(POWERS).filter(k => f.powers[k]).map(k => POWERS[k]), numbers: f.attrs, cardsInHand: f.hand.length, ...(me ? { cardsToDraw: f.pile.length, cardsUsed: f.disc.length, handOf: handMax(s, f) } : {}) };
}
function say(s, w, o) {
  const f = s.f[w], src = u => ['hand', 'disc', 'pile'].map(k => f[k].find(c => c.u === u)).find(Boolean), at = where(s, w), p = s.pend;
  if (o.k === 'card') { const c = src(o.u), x = card(s, w, c, true); return `Play ${x.name}, ${x.breath} breath: ${x.does}${x.now ? ` [now: ${x.now}]` : ''}${x.warning ? ` WARNING: ${x.warning}` : ''}`; }
  if (o.k === 'answer') { const c = src(o.u); return `Answer with ${N(c.id, at)}${c.up ? '+' : ''}, ${cost(s, w, c)} breath: ${says(TEXT[c.id], at)}`; }
  if (o.k === 'pick') { const c = src(o.u), t = says(TEXT[c.id], at); return `${p.kind === 'throw' ? 'Throw away' : 'Take'} ${N(c.id, at)}${c.up ? '+' : ''}${N(c.id, at) === TEXT[c.id].name ? '' : ` (${TEXT[c.id].name})`}: ${t === '-' ? `nothing where you are now (on the feet: ${TEXT[c.id].feet})` : t}`; }
  if (o.k === 'done') return 'Done: draw as many as you threw away';
  if (o.k === 'pay') return p.buck ? `Ride it out, ${p.pay} breath: you keep your balance` : `React to the feint, ${p.pay} breath: you can still answer his next punch`;
  if (o.k === 'cover' || o.k === 'hard' || o.k === 'take') { const [cn, cs, hn, hs, tn] = coverSays(s);
    return o.k === 'cover' ? `${cn}, ${coverCost(s)} breath: ${cs}` : o.k === 'hard' ? `${hn}, ${s.R.hardCost} breath: ${hs}` : p.kind === 'feint' ? (p.buck ? 'Do nothing, keep your breath: you cannot stop him getting up this turn' : 'Stay still, keep your breath: you cannot answer his next punch') : (isStrike(p) && s.R.grit ? `Walk through it, keep your breath: it lands in full, and your next attack hits ${Math.min(s.R.grit, (f.next.grit || 0) + 1)} harder` : `${tn || 'Take it'}, keep your breath`); }
  return { in: `Step in, ${stepCost(s, w)} breath: one range closer`, out: `Step out, ${stepCost(s, w)} breath: one range back`, break: `Break free of the clinch, ${2 + f.dead} breath: back to mid range`, uncradle: `Break the cradle, ${f.t.cradle} breath: you can play cards again`,
    letup: letupCost(s, w) ? `Tear free of his hold and stand up, ${letupCost(s, w)} breath` : 'Let him up, 0 breath: back to the feet at mid range', getup: `Get up, ${getupCost(s, w)} breath: ${f.t.buck ? 'he cannot stop it' : `he can try to hold you down (${s.R.hang}% for 1 breath, ${Math.min(95, s.R.hang + s.R.hard)}% for ${s.R.hardCost})`}`,
    end: `End turn: ${endSays(s, w)}` }[o.k];
}
const LEAK = process.env.FIGHT2_LEAK === '1';   // the check's mutant: every seat is shown the waiting attack. check_server.mjs must then fail
const oid = o => (o.u === undefined ? o.k : `${o.k}:${o.u}`);
export function view(M, w) {
  const s = M.s, v = other(w), f = s.f[w], names = M.names, mine = !s.over && actor(s) === w, know = LEAK || has(f, 'Film Study') || (f.attrs.iq || 4) >= 10, p = s.pend, g = s.ground;
  // the log since his last look, in his words; an attack of the other man that still waits for his answer is only its hint
  const lines = []; for (const e of s.log.slice(M.at[w])) {
    const hid = e.t === 'play' && e.w === v && s.phase === 'answer' && p && p.u === e.u && TEXT[e.id].type === 'Attack' && !know;
    const l = hid ? `${HINT[p.hint] || 'He attacks'} (${e.cost} breath).` : words(e, w, names); if (l) lines.push(l);
  }
  M.at[w] = s.log.length;
  const o = mine ? options(s) : [], out = { match: M.id, you: names[w], him: names[v], over: null, yourMove: mine,
    phase: s.over ? 'over' : !mine ? 'wait for him' : s.phase === 'answer' ? 'answer him' : s.phase === 'pick' ? 'pick a card' : 'your turn',
    round: s.round, rounds: s.R.rounds, turn: Math.min(s.R.turns, Math.ceil(s.n / 2)), turnsARound: s.R.turns, roundsSoFar: s.score.map(x => (w === 'A' ? x : [x[1], x[0]])),
    place: g ? { ground: g.place, onTop: g.top === w ? 'you' : 'him' } : { range: s.range, clinch: s.clinch ? (s.clinch === w ? 'you hold him' : 'he holds you') : null, fence: s.fence ? (s.fence.by === w ? 'he is on the fence' : 'your back is on the fence') : null },
    me: man(s, w, true), he: man(s, v, false), hand: f.hand.map(c => card(s, w, c, true)), log: lines };
  if (f.reading) out.hisHand = s.f[v].hand.map(c => card(s, v, c, false));
  if (mine && s.phase === 'answer') out.hisAttack = p.kind === 'feint' ? { what: p.buck ? 'He BUCKS under you' : 'He FAKES with the shoulder' } : { what: HINT[p.hint] || 'He attacks', hePaid: p.paid || 0, ...(know && p.card ? { card: N(p.card, where(s, v)) } : {}),
    answerCardStops: `${stopPct(s, w)}% of the time${p.chain ? '' : ', and a clean stop ends his turn'}`, ...(p.hint === 'legs' ? { note: 'Any kick that starts low may go high: a card that answers a head KICK is allowed against it too.' } : {}) };
  out.options = o.map(x => ({ id: oid(x), say: say(s, w, x) }));
  if (s.over) out.over = { winner: s.over.w ? names[s.over.w] : null, youWon: s.over.w === w, how: HOW[s.over.how], round: s.over.round, total: s.over.total ? (w === 'A' ? s.over.total : [...s.over.total].reverse()) : null };
  else out.secondsLeft = Math.max(0, Math.round((LIMIT - (Date.now() - M.since)) / 1000));
  return out;
}

// ---- the table -----------------------------------------------------------------------------------------------------------
export function table(list = results) {
  const mk = name => ({ name, elo: 1000, played: 0, won: 0, lost: 0, drawn: 0, finishes: 0, finished: 0 }), T = {}, S = {};
  const one = (tab, a, b, r) => { const x = tab[a] = tab[a] || mk(a), y = tab[b] = tab[b] || mk(b), sc = r.winner === 'A' ? 1 : r.winner === 'B' ? 0 : 0.5, ex = 1 / (1 + 10 ** ((y.elo - x.elo) / 400)), d = 32 * (sc - ex);
    x.elo += d; y.elo -= d; x.played++; y.played++; if (sc === 0.5) { x.drawn++; y.drawn++; } else { const [wn, ls] = sc ? [x, y] : [y, x]; wn.won++; ls.lost++; if (r.how !== 'points') { wn.finishes++; ls.finished++; } } };
  for (const r of list) { one(T, r.names[0], r.names[1], r); if (r.styles[0] !== r.styles[1]) one(S, ARTN[r.styles[0]], ARTN[r.styles[1]], r); }
  const rows = t => Object.values(t).map(x => ({ ...x, elo: Math.round(x.elo) })).sort((a, b) => b.elo - a.elo);
  return { byName: rows(T), byStyle: rows(S), bouts: list.length };
}
const HELP = () => `PUNCHER'S CHANCE, THE NEW FIGHT - MATCH SERVER
Join with a name, find an opponent, then every time "yourMove" is true send ONE of the listed options by its id.

  POST /api/join  {"name": "Ziva"}                                   -> {"token": "...", "name": "Ziva"}
  POST /api/find  {"token": "...", "style": "box"}                   -> {"match": "f1"} or {"waiting": true}  (ask again every few seconds)
        style: box, kick, wres or bjj. "vs": "Opus" waits for that player. "level": 0 to 3 fights the house bot instead
        (${MINDS.join(', ')}; "house": its style). "rematch": true swaps the sides of your last bout with him.
  GET  /api/state?token=...                                          -> the bout as you see it: both men, the place, your hand, the log since
        your last look, and "options": every legal move as {"id", "say"}
  POST /api/act   {"token": "...", "id": "card:12"}                  -> the new state, or {"error": "..."} (a refused move costs nothing)
  GET  /api/lobby                                                    -> who waits, the bouts
  GET  /api/table                                                    -> the ratings (Elo from 1000, K 32) by name and by style
A seat that does not move in ${LIMIT / 1000} s takes the attack / ends its turn. What you never see: his hand (only its size) and the name of an
attack before it lands or is stopped - you see where it goes and what he paid.

HOW IT PLAYS
Breath is everything. Cards cost breath. You get ${RR.back} back at the start of your turn, ${RR.back - R.under} when you are underneath, and hold up to ${RR.max}. What you leave is what you defend with.
One card at a time. Play a card, see what it does, play the next. Every turn you get a fresh hand; unused answer cards stay, and however many you kept you draw at least ${RR.minNew} new cards.
He answers. He can cover up for 1 breath: the hit is 1 softer, but your card still does what it does. An answer card stops it (${RR.stop}%), and a clean stop ends your turn.
His turn. You see where it is going and what he paid for it. Use an answer card, cover up, or take it and keep your breath.
The ground. Guard, side, mount: every step up makes ground hits 1 harder. Getting up costs ${RR.getup} breath, ${RR.getup + R.worse} from a worse place than guard, and he can try to hold you down. Underneath, your cards change: short elbows make room and bring that price down.
Winning. Empty his health (${RR.health}), make him tap, or win the rounds (${RR.rounds} rounds of ${RR.turns} turns each). Hold cards tighten the Lock: at ${RR.lock} he taps out. He can pull free of a hold for breath; the Lock slips 1 a turn and is gone when the men stand up or the bell rings. A round goes to the man who did more damage and spent more time on top. On the feet, ${RR.kd} or more to the head in one turn drops a man.
`;

// ---- the calls -----------------------------------------------------------------------------------------------------------
const send = (res, code, body, type = 'application/json') => { res.writeHead(code, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(type === 'application/json' ? JSON.stringify(body) : body); };
const body = req => new Promise(ok => { let t = ''; req.on('data', d => { t += d; if (t.length > 20000) req.destroy(); }); req.on('end', () => { try { ok(JSON.parse(t || '{}')); } catch { ok(null); } }); });
export async function handle(req, res) {
  const u = new URL(req.url, 'http://x'), q = Object.fromEntries(u.searchParams), at = u.pathname;
  if (at === '/api/help') return send(res, 200, HELP(), 'text/plain');
  if (at === '/api/table') return send(res, 200, table());
  if (at === '/api/lobby') { for (const M of matches.values()) tick(M); return send(res, 200, { waiting: queue.map(t => `${players.get(t).name} (${players.get(t).style})`), bouts: [...matches.values()].map(M => ({ match: M.id, names: [M.names.A, M.names.B], styles: [M.styles.A, M.styles.B], round: M.s.round, over: M.s.over ? `${M.s.over.w ? M.names[M.s.over.w] : 'nobody'} ${HOW[M.s.over.how]}` : null })), table: table().byName }); }
  const b = req.method === 'POST' ? await body(req) : q; if (!b) return send(res, 400, { error: 'the body is not JSON' });
  if (at === '/api/join') {
    const name = String(b.name || '').replace(/[^\w .-]/g, '').trim().slice(0, 24); if (!name) return send(res, 400, { error: 'give a name (letters, digits, space, . - _)' });
    // the same name joins again (an agent's next shell): the old token is dropped unless it is in a live bout
    for (const [t, p] of players) if (norm(p.name) === norm(name)) { if (p.match && matches.get(p.match) && !matches.get(p.match).s.over) return send(res, 409, { error: `${name} is in a bout: use that token, or finish it` }); players.delete(t); queue = queue.filter(x => x !== t); }
    const token = crypto.randomBytes(12).toString('hex'); players.set(token, { token, name, match: null, seen: Date.now() }); return send(res, 200, { token, name });
  }
  const P = players.get(b.token); if (!P) return send(res, 401, { error: 'unknown token: POST /api/join first' }); P.seen = Date.now();
  if (at === '/api/find') {
    if (P.match && matches.get(P.match) && !matches.get(P.match).s.over) return send(res, 200, { match: P.match });
    if (!STYLES.includes(b.style)) return send(res, 400, { error: 'style: box, kick, wres or bjj' }); P.style = b.style; P.rematch = !!b.rematch; P.vs = norm(b.vs);
    if (b.level !== undefined && b.level !== null) { const lv = Number(b.level); if (![0, 1, 2, 3].includes(lv)) return send(res, 400, { error: 'level: 0, 1, 2 or 3' }); P.house = STYLES.includes(b.house) ? b.house : null; queue = queue.filter(t => t !== P.token); return send(res, 200, { match: newMatch(P, null, lv).id }); }
    queue = queue.filter(t => players.has(t) && Date.now() - players.get(t).seen < 120000);
    const o = queue.map(t => players.get(t)).find(x => x !== P && (!P.vs || norm(x.name) === P.vs) && (!x.vs || x.vs === norm(P.name)));
    if (o) { queue = queue.filter(t => t !== o.token && t !== P.token); return send(res, 200, { match: newMatch(o, P).id }); }
    if (!queue.includes(P.token)) queue.push(P.token); return send(res, 200, { waiting: true, queue: queue.map(t => players.get(t).name) });
  }
  const M = matches.get(P.match || P.lastMatch) || null; if (!M) return send(res, 404, { error: 'you are in no bout: POST /api/find' });
  tick(M); const w = M.tokens.A === P.token ? 'A' : 'B';
  if (at === '/api/state') return send(res, 200, view(M, w));
  if (at === '/api/act') {
    if (M.s.over) return send(res, 200, { error: 'the bout is over', ...view(M, w) });
    if (actor(M.s) !== w) return send(res, 200, { error: 'it is not your move' });
    const o = options(M.s).find(x => oid(x) === String(b.id)); if (!o) return send(res, 200, { error: `no such move now: ${b.id}. Ask /api/state for the options.` });
    move(M, o); run(M); return send(res, 200, view(M, w));
  }
  send(res, 404, { error: 'no such call: GET /api/help' });
}
export const serve = (port = 8794) => new Promise(ok => { const sv = http.createServer(handle); sv.listen(port, '127.0.0.1', () => ok(sv)); });
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.argv[2] || process.env.FIGHT2_PORT || 8794); await serve(port);
  console.log(`FIGHT2 MATCH SERVER up on 127.0.0.1:${port} - results ${RESULTS} - ${results.length} bouts on file - rules ${JSON.stringify(RULES)}`);
}
