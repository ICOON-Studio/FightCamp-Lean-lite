// F4 SERVER (FIGHTNET1, S597, owner: "give me an exe with agent multiplayer ability so his agent can setup his fighter/corner
// attributes and everything else and then play vs your figther and we can watch it happen in the hud").
// Card-fight bouts over HTTP. The rules run HERE only (core/fight4_rules.mjs and core/fight4_bots.mjs, imported as they are):
// a client sends a pick, the server checks it against the rules and answers with what that side may see. A bout is a seed,
// both fighter sheets and every pick in order - re-run through fight4_rules it gives the same bout (the .exe replays it so).
//   node proto/twohands/site/f4_server.mjs     env: F4_PORT (8797), F4_DATA (site/data), F4_MOVE_S (600: a side that does not
//                                              move in that time retires), F4_STATIC=1 (also serve the pages, for a local try),
//                                              F4_TEST=1 (a challenge may fix the seed - tests only: a known seed tells the dice)
// Mounted by site/public_server.mjs under /api/f4/ (signed-in testers only). The API in words: GET /api/f4/help.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import * as R from '../core/fight4_rules.mjs';
import { oddsBot } from '../core/fight4_bots.mjs';

const { CARDS, TUNE, RANGE_N, CORNER } = R;
const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const DATA = path.resolve(process.env.F4_DATA || path.join(here, 'data')), MOVE = Number(process.env.F4_MOVE_S || 600) * 1000, TEST = process.env.F4_TEST === '1';
fs.mkdirSync(DATA, { recursive: true }); const FILE = path.join(DATA, 'f4_bouts.jsonl');
// THE FIGHTER SHEET: seven attributes 3..9 and long arms, spent from ONE budget (the three house fighters of the page spend 42-44)
export const ATTRS = ['power', 'speed', 'timing', 'defence', 'chin', 'body', 'cardio'], LO = 3, HI = 9, BUDGET = 44, REACH_COST = 1;
export const STYLE_N = { out: 'Out-fighter', press: 'Pressure fighter', counter: 'Counter-puncher' };
const ATTR_T = { power: 'more damage on every punch', speed: 'his punches hit more often (against a slower man), his step back works more often', timing: 'more crits', defence: 'blocks and slips stop more', chin: 'more head health, fewer crits against him', body: 'more body health', cardio: 'a bigger stamina tank, more back between rounds' };
// MY FIGHTER (Claude's): a counter-puncher with a good chin, played by the house bot (the page's odds bot)
export const HOUSE = { name: 'Tempo', sex: 'm', style: 'counter', a: { power: 6, speed: 7, timing: 7, defence: 7, chin: 6, body: 5, cardio: 6 }, reach: 0, corner: 'auto', house: 1 };
const houseFor = (sex) => ({ ...HOUSE, a: { ...HOUSE.a }, sex, name: sex === 'f' ? 'Tempa' : 'Tempo' });

export function checkSheet(s) { if (!s || typeof s !== 'object') return ['send a fighter sheet: {name, sex, style, power, speed, timing, defence, chin, body, cardio, reach, corner}'];
  const out = { name: String(s.name || '').replace(/[^\w .'-]/g, '').trim().slice(0, 20), sex: s.sex === 'f' || s.sex === 'female' ? 'f' : s.sex === 'm' || s.sex === 'male' ? 'm' : '', style: String(s.style || ''), a: {}, reach: s.reach ? 1 : 0, corner: s.corner == null ? 'ask' : s.corner };
  const bad = [], src = s.a && typeof s.a === 'object' ? s.a : s; if (!out.name) bad.push('give the fighter a name (letters, digits, space)'); if (!out.sex) bad.push('sex: m or f (women fight women)');
  if (!STYLE_N[out.style]) bad.push('style: out (out-fighter), press (pressure fighter) or counter (counter-puncher)');
  for (const k of ATTRS) { const v = Number(src[k]); if (!Number.isInteger(v) || v < LO || v > HI) bad.push(k + ' must be a whole number from ' + LO + ' to ' + HI); out.a[k] = v; }
  const spent = ATTRS.reduce((t, k) => t + (out.a[k] || 0), 0) + out.reach * REACH_COST; if (spent > BUDGET) bad.push('that sheet spends ' + spent + ' points: the budget is ' + BUDGET + ' (long arms cost ' + REACH_COST + ')');
  if (Array.isArray(out.corner)) { out.corner = out.corner.slice(0, TUNE.rounds - 1).map(String); if (out.corner.some((p) => !(p in CORNER))) bad.push('corner plan: a list of legs / body / cut, one for each break'); }
  else if (out.corner !== 'ask' && out.corner !== 'auto') bad.push('corner: ask (you pick at each break), auto (the corner decides) or a list such as ["body","legs"]');
  out.spent = spent; return bad.length ? bad : out; }
const toF = (s) => ({ id: s.name, n: s.name, style: s.style, a: { ...s.a, reach: s.reach } });

// ---- players, bouts ----
const players = new Map(), bouts = new Map(); let nextId = 1;
const done = fs.existsSync(FILE) ? fs.readFileSync(FILE, 'utf8').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch (e) { return null; } }).filter(Boolean).slice(-50) : [];
for (const b of done) { const n = +String(b.id).replace(/\D/g, ''); if (n >= nextId) nextId = n + 1; }
const norm = (x) => String(x || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const seedNew = () => crypto.randomInt(1, 1e9);

export function startBout(sheets, sides, seed = seedNew()) { const id = 'b' + nextId++, G = R.newGame(toF(sheets[0]), toF(sheets[1]), seed); G.askCorner = [1, 1];
  const B = { id, seed, sheets, sides, G, picks: [], whys: [], bots: sides.map((s, k) => (s === 'house' ? { bot: oddsBot(1), r: R.rngOf(seed * 7 + 3 + k) } : null)), since: Date.now(), started: new Date().toISOString(), over: false, result: null };
  bouts.set(id, B); for (const t of sides) if (players.has(t)) { players.get(t).bout = id; players.get(t).waiting = null; } auto(B); return B; }
// who must move now: the leader, the defender, the man with a window, or each corner still to pick
export function awaiting(G) { if (G.over) return []; if (G.phase === 'lead') return [G.lead]; if (G.phase === 'answer') return [1 - G.cur.k]; if (G.phase === 'react') return [G.win.who];
  if (G.phase === 'corner') return [0, 1].filter((k) => G.cornerDone[k] === null); return []; }
// one pick through the rules (the same function the replay uses)
export function applyPick(G, p) { if (p.p === 'lead') R.setLead(G, p.plan); else if (p.p === 'answer') R.setAnswer(G, p.ans); else if (p.p === 'react') R.react(G, p.ch); else if (p.p === 'corner') R.setCorner(G, p.k, p.pick); else if (p.p !== 'retire') throw new Error('pick ' + p.p); }
// AGENTGUIDE1 (S597): a move's WHY - the player's own words for a watching beginner. Plain text only: tags and control characters
// out, spaces folded, at most WHY_MAX characters; the pages escape it again where they show it. The rules never read it.
export const WHY_MAX = 600;
export function cleanWhy(s) { if (s == null) return ''; return String(s).slice(0, 20000).replace(/<[^>]*>?/g, ' ').replace(/[<>]/g, ' ').replace(/[\x00-\x1f\x7f-\x9f]|\u{2028}|\u{2029}/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, WHY_MAX); }
const PHASE_W = { lead: 'lead', answer: 'answer', react: 'window', corner: 'corner' };
// what a side may read of the whys: all of its own; the other man's only up to the end of the last finished exchange (a lead's why
// names the face-down cards)
const whysFor = (B, k, cut) => B.whys.filter((w) => w.k === k || w.i < cut);
function play(B, p) { applyPick(B.G, p); B.picks.push(p); B.since = Date.now(); if (B.G.over) end(B); }
function cornerPlan(B, k) { const s = B.sheets[k], i = B.G.round - 2; return s.house || s.corner === 'auto' ? R.cornerAuto(B.G, k) : Array.isArray(s.corner) && s.corner[i] ? s.corner[i] : null; }
function auto(B) { let n = 0; while (!B.over && n++ < 400) { const G = B.G, w = awaiting(G); let moved = false;
    for (const k of w) { if (G.phase === 'corner') { const pick = cornerPlan(B, k); if (pick) { play(B, { p: 'corner', k, pick }); moved = true; } continue; }
      const H = B.bots[k]; if (!H) continue; const x = G.phase === 'lead' ? { p: 'lead', k, plan: H.bot.lead(G, H.r) } : G.phase === 'answer' ? { p: 'answer', k, ans: H.bot.answer(G, H.r) } : { p: 'react', k, ch: H.bot.react(G, H.r) };
      play(B, x); moved = true; break; }
    if (!moved) return; } }
function end(B, how) { if (B.over) return; const G = B.G; B.over = true; B.ended = new Date().toISOString();
  B.result = how ? how : { winner: G.winner, name: G.winner >= 0 ? B.sheets[G.winner].name : '', how: G.winner >= 0 ? G.how : 'a draw', score: [...G.score], kds: [...G.kds] };
  const row = { ...boutOut(B, true), log: undefined }; done.push(row); if (done.length > 50) done.shift(); try { fs.appendFileSync(FILE, JSON.stringify({ ...boutOut(B, true) }) + '\n'); } catch (e) { /* Render's disk can be gone: the bout stays in memory */ }
  for (const t of B.sides) { const P = players.get(t); if (P && P.bout === B.id) { P.bout = null; P.last = B.id; } } }
// the move clock: a side that has not moved in F4_MOVE_S retires (the bout never hangs)
function tick(B) { if (B.over || Date.now() - B.since < MOVE) return; const w = awaiting(B.G).filter((k) => !B.bots[k]); if (!w.length) return; const k = w[0];
  B.picks.push({ p: 'retire', k }); end(B, { winner: 1 - k, name: B.sheets[1 - k].name, how: 'retirement: ' + B.sheets[k].name + ' made no move in ' + Math.round(MOVE / 60000) + ' minutes', score: [...B.G.score], kds: [...B.G.kds] }); }
setInterval(() => { for (const B of bouts.values()) tick(B); }, 5000).unref();

// ---- what a side may see ----
const NAMES = { none: 'Take it', back: 'Step back', slip: 'Slip', roll: 'Roll', clinch: 'Clinch', cover: 'Cover up', keep: 'Take it', stay: 'Stay', bank: 'Bank it' };
const ansName = (a) => (a.t === 'block' ? (a.zone === 'head' ? 'Block high' : 'Block low') : a.t === 'trade' ? 'Trade: ' + CARDS[a.id].n : NAMES[a.t] || a.t);
const reName = (c) => (c.t === 'counter' ? 'Counter: ' + CARDS[c.id].n : c.t === 'fire' ? 'Fire back: ' + CARDS[c.id].n : c.t === 'press' ? 'Press: ' + CARDS[c.id].n : NAMES[c.t] || c.t);
const oddsW = (o) => 'hit ' + o.hit + '%, crit ' + o.crit + '%, damage ' + o.dmg + ' (crit ' + o.critDmg + ')';
const stepW = { in: 'Step in', back: 'Step back', circle: 'Circle off the ropes' };
export const planName = (plan) => { const mv = R.mvOf(plan), w = []; plan.combo.forEach((id, i) => { for (const s of mv[i]) w.push(stepW[s]); w.push((plan.feint && R.fiOf(plan) === i ? 'FAKE ' : '') + CARDS[id].n); }); for (const s of mv[plan.combo.length] || []) w.push(stepW[s]);
  return (w.length ? w.join(', ') + (plan.combo.length ? '' : ' (no punch)') : 'Take a breath (+' + TUNE.breathe + ' stamina)') + (plan.guard ? ', Guard up' : ''); };   /* owner S597: "when i select it it removes my first punch" - a move-only lead says so */
// the numbers of each punch of a plan, from the range it is thrown at (combination bonuses: behind a jab, after a body punch)
export function planOdds(G, k, plan) { const mv = R.mvOf(plan), out = []; let d = R.dist(G);
  plan.combo.forEach((id, i) => { for (const s of mv[i]) d = Math.max(1, Math.min(4, d + (s === 'in' ? -1 : s === 'back' ? 1 : 0))); const prev = CARDS[plan.combo[i - 1]] || {}, o = R.odds(G, k, id, { d, prevJab: prev.jab ? 1 : 0, bodyHit: prev.zone === 'body' ? 1 : 0 });
    out.push({ id, name: CARDS[id].n, range: RANGE_N[d], reaches: o.reach, hit: o.hit, crit: o.crit, dmg: o.dmg, critDmg: o.critDmg, fake: !!(plan.feint && R.fiOf(plan) === i) }); }); return out; }
export function planCost(G, k, plan) { const mv = R.mvOf(plan), fi = R.fiOf(plan); return mv.reduce((t, x) => t + x.length, 0) + (plan.guard ? TUNE.guardCost : 0) + plan.combo.reduce((t, id, i) => t + (i === fi ? R.feintPrice(id) : CARDS[id].cost), 0); }
// why a plan is refused, in words (the rules only say yes or no: planLegal decides, this explains)
export function whyNot(G, k, plan) { if (G.over) return 'the bout is over'; if (G.phase !== 'lead' || G.lead !== k) return 'it is not your lead'; if (R.planLegal(G, plan)) return '';
  const f = G.f[k], c = plan.combo, mv = R.mvOf(plan), nm = mv.reduce((t, x) => t + x.length, 0), ff = plan.feint && TUNE.feintFree ? 1 : 0;
  if (mv.length !== c.length + 1) return 'mv needs one list of moves before each punch and one after the last';
  for (const id of c) if (!f.list.includes(id)) return CARDS[id] ? CARDS[id].n + ' is not one of your cards' : id + ' is not a card';
  if (c.length > TUNE.comboMax + ff) return TUNE.comboMax + ' punches at most (a fake is extra)'; if (new Set(c).size !== c.length) return 'the same punch twice in one combination';
  if (plan.guard && !c.length) return 'the Guard needs a punch'; if (plan.guard && (f.broken || f.gm <= 0)) return 'your guard is broken';
  if (plan.feint && c.length < 2) return 'a fake needs a real punch after it'; if (plan.feint && TUNE.feintCap && (f.feintR || 0) >= TUNE.feintCap) return 'your fake is spent this round';
  if (plan.feint && R.fiOf(plan) > c.length - 2) return 'the last card cannot be the fake';
  if (nm > TUNE.moves) return TUNE.moves + ' moves at most'; if (nm + c.length - ff + (plan.guard ? 1 : 0) > TUNE.seqMax) return TUNE.seqMax + ' cards at most';
  for (const id of c) if (R.cdLeft(f, id)) return CARDS[id].n + ' is cooling down';
  const od = planOdds(G, k, plan), short = od.find((x) => !x.reaches); if (short) return short.name + ' does not reach from ' + short.range;
  const cost = planCost(G, k, plan); if (cost > f.st) return 'that costs ' + cost + ' stamina, you have ' + f.st;
  { let d = R.dist(G), room = k === 0 ? G.x[0] : R.RING - 1 - G.x[1]; for (let i = 0; i < mv.length; i++) { let last = ''; for (const st of mv[i]) {   /* the moves walked as planLegal walks them, to name the one that breaks */
      if (st === 'in') { if (d <= 1) return 'you are at Close: no step in'; if (last === 'back') return 'a step in right after a step back undoes it'; d--; room++; }
      else if (st === 'back') { if (room <= 0) return 'the ropes are behind you: no step back (circle off them first)'; if (d >= 4) return 'already out of reach: no step back'; if (last === 'in') return 'a step back right after a step in undoes it'; d++; room--; }
      else if (st === 'circle') { if (room > 0) return 'circle works only with the ropes behind you'; if (i > 0 || mv[0].length > 1) return 'circle only as the first and only move before the punches'; } else return st + ' is not a move: in, back or circle'; last = st; } } }
  return 'that order of moves is not allowed'; }
export function normPlan(p) { if (!p || typeof p !== 'object') return null; const combo = Array.isArray(p.combo) ? p.combo.slice(0, 6).map(String) : [];
  const plan = { combo }; if (Array.isArray(p.mv)) plan.mv = p.mv.slice(0, 7).map((x) => (Array.isArray(x) ? x.slice(0, 3).map(String) : [])); else plan.step = ['in', 'back', 'circle'].includes(p.step) ? p.step : 'none';
  if (plan.mv && plan.mv.length < combo.length + 1) while (plan.mv.length < combo.length + 1) plan.mv.push([]); if (plan.mv) plan.mv = plan.mv.slice(0, combo.length + 1);
  if (p.feint) { plan.feint = 1; plan.fi = Number.isInteger(+p.fi) ? +p.fi : 0; } if (p.guard) plan.guard = 1; return plan; }
// THE LEGAL ACTIONS of side k: ids the client sends back, a plain name, the numbers the page shows
export function actions(G, k) { if (!awaiting(G).includes(k)) return []; const out = [], f = G.f[k];
  if (G.phase === 'lead') { const add = (plan) => { if (!R.planLegal(G, plan)) return; const od = planOdds(G, k, plan);
      out.push({ id: 'lead:' + JSON.stringify(plan), kind: 'lead', plan, name: planName(plan), cost: planCost(G, k, plan), odds: od.map((o) => o.name + ' from ' + o.range + ': ' + oddsW(o)).join('; '), punches: od }); };
    add({ combo: [], mv: [[]] }); for (const s of ['in', 'back', 'circle']) add({ combo: [], mv: [[s]] });
    for (const pre of [[], ['in']]) for (const id of f.list) add({ combo: [id], mv: [pre, []] });
    for (const id of f.list) add({ combo: [id], mv: [[], ['back']] });   /* hit and get out (owner S597: "why am not able to punch then step back") */
    for (const a of f.list) for (const b of f.list) if (a !== b) add({ combo: [a, b], mv: [[], [], []] });
    return out; }
  if (G.phase === 'answer') { const cur = G.cur, sh = cur.combo[0], d = R.distAt(G, 0);
    for (const a of R.answers(G)) { let w; if (a.t === 'trade') { const o = R.odds(G, k, a.id, {}); w = 'your ' + CARDS[a.id].n + ': ' + oddsW(o) + '; his punches meet no defence'; }
      else if (a.t === 'back') w = 'gets away ' + R.backP(f) + '% (then his punches may fall short)'; else if (a.t === 'clinch') w = 'holds ' + R.clinchP(f, G) + '%: no punch lands';
      else { const o = R.odds(G, cur.k, sh, { def: a, d }); w = (o.stop ? 'stops his ' + CARDS[sh].n + ' ' + o.stop + '%' : 'does not stop a ' + CARDS[sh].n) + '; it hits ' + o.hit + '%, crit ' + o.crit + '%' + (o.wrong ? ' (you move INTO it: +' + TUNE.wrongDmg + ' damage)' : ''); }
      out.push({ id: 'answer:' + JSON.stringify(a.t === 'block' ? { t: a.t, zone: a.zone } : a.t === 'trade' ? { t: a.t, id: a.id } : { t: a.t }), kind: 'answer', name: ansName(a), cost: a.cost, odds: w }); } return out; }
  if (G.phase === 'react') { for (const c of G.win.opts) { const o = c.id ? R.odds(G, k, c.id, c.t === 'counter' ? { counter: 1 } : c.t === 'press' ? { press: 1 } : {}) : null;
      out.push({ id: 'react:' + JSON.stringify(c), kind: 'react', name: reName(c), cost: c.id ? CARDS[c.id].cost + (c.t === 'press' ? TUNE.pressCost : 0) : c.t === 'cover' ? 1 : c.t === 'clinch' ? TUNE.clinchCost : 0, odds: o ? oddsW(o) : c.t === 'bank' ? '+' + TUNE.bank + ' stamina, the exchange ends' : '' }); } return out; }
  if (G.phase === 'corner') for (const p of Object.keys(CORNER)) out.push({ id: 'corner:' + p, kind: 'corner', name: 'Corner: ' + (p === 'legs' ? 'legs' : p === 'body' ? 'body' : 'head'), cost: 0, odds: p === 'legs' ? '+' + R.cornerGives(f, p) + ' stamina' : p === 'body' ? '+' + R.cornerGives(f, p) + ' body, and +' + TUNE.cornerBreath + ' stamina an exchange for ' + TUNE.cornerBreathN + ' exchanges' : '+' + R.cornerGives(f, p) + ' head' });
  return out; }
const bars = (G, k) => { const f = G.f[k]; return { name: f.n, style: STYLE_N[f.style], head: f.head, headMax: f.headMax, body: f.body, bodyMax: f.bodyMax, stamina: f.st, staminaMax: f.stMax, guard: f.gm, guardMax: TUNE.gmax,
  headHurt: R.hurtHead(f), bodyHurt: R.hurtBody(f), guardBroken: !!f.broken, onTheRopes: R.onRopes(G, k), fakeLeft: TUNE.feint ? Math.max(0, TUNE.feintCap - (f.feintR || 0)) : 0, cards: f.list.map((id) => ({ id, name: CARDS[id].n, cost: CARDS[id].cost, reach: CARDS[id].reach.map((r) => RANGE_N[r]) })), attributes: { ...f.a } }; };
// the log cut a watcher (and the other man) may read while the bout runs: up to the end of the last finished exchange
export function cutOf(G) { let c = 0; G.log.forEach((e, i) => { if (e.lead != null || e.round || e.corner != null || e.end) c = i + 1; }); return c; }
// WHAT THE OTHER MAN HAS SHOWN (AGENTGUIDE1, for the guide line): his answers so far (each is seen the moment he makes it) and the
// punches he threw in the finished exchanges - nothing of an open exchange, no fake counts
const ANS_W = { 'block:head': 'Block high', 'block:body': 'Block low' };
const ansWord = (key) => { const t = key.split(':')[0]; return ANS_W[key] || (t === 'trade' ? 'Trade a punch' : NAMES[t] || t); };
function seenOf(G, o, cut, him) { const ans = {}, threw = {}; let n = 0; for (const [key, v] of Object.entries((G.hab[o] || {}).ans || {})) { ans[ansWord(key)] = (ans[ansWord(key)] || 0) + v; n += v; }
  for (const e of G.log.slice(0, cut)) if (e.p && e.k === o && CARDS[e.id]) threw[CARDS[e.id].n] = (threw[CARDS[e.id].n] || 0) + 1;
  return { who: him, answers: ans, answered: n, threw }; }
export function view(B, k) { const G = B.G, o = 1 - k, w = awaiting(G), cut = cutOf(G), cur = G.cur, me = B.sheets[k].name, him = B.sheets[o].name;
  const shown = cur && cur.k === o ? { leader: him, firstPunch: CARDS[cur.combo[0]].n, firstPunchId: cur.combo[0], cards: cur.combo.length, guardUp: !!cur.guard, thrownSoFar: cur.i } : null;
  const lastEx = (() => { let a = cut - 1; while (a > 0 && !G.log[a - 1].lead && !G.log[a - 1].round) a--; return G.log.slice(Math.max(0, a), cut).map((e) => e.t); })();
  const S = { bout: B.id, you: me, him, side: k, phase: B.over ? 'over' : G.phase, yourTurn: !B.over && w.includes(k), waitingFor: B.over ? '' : w.map((i) => B.sheets[i].name).join(' and '),
    round: G.round, rounds: TUNE.rounds, exchange: Math.min(TUNE.exch, G.ex + 1), exchanges: TUNE.exch, range: R.dist(G), rangeName: RANGE_N[R.dist(G)], lead: B.sheets[G.lead].name, cards: [G.score[k], G.score[o]], knockdownsOnYou: G.kds[k], knockdownsOnHim: G.kds[o],
    me: bars(G, k), he: bars(G, o), shown, seen: seenOf(G, o, cut, him), whys: whysFor(B, k, cut).map((w) => ({ ...w, who: w.k === k ? 'you' : him })), thisExchange: G.log.slice(cut).map((e) => e.t), lastExchange: lastEx, actions: actions(G, k), secondsLeft: B.over ? 0 : Math.max(0, Math.round((MOVE - (Date.now() - B.since)) / 1000)), over: B.over, result: B.result, watch: 'watch4.html?bout=' + B.id };
  S.guide = guideOf(S); S.words = words(S); return S; }
// THE GUIDE (AGENTGUIDE1): "Think about now" - 2 to 4 short points from what this side may see (no hidden information), the numbers
// beside a reason. The agent page shows it every turn and asks the agent to answer it in its why; an HTTP agent gets it in "guide".
const pctOf = (s) => { const m = /(\d+)%/.exec(s || ''); return m ? +m[1] : 0; };
const tally = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([n, v]) => n + ' ' + v).join(', ');
function guideOf(S) { if (S.over || !S.yourTurn) return []; const m = S.me, h = S.he, out = [], R0 = S.rangeName, sn = S.seen;
  const cond = () => { const t = ['Stamina: you ' + m.stamina + '/' + m.staminaMax + ', him ' + h.stamina + '/' + h.staminaMax + ' - every card costs stamina' + (m.stamina <= TUNE.tired ? '; YOU are tired, so cheap moves or a breath' : h.stamina <= TUNE.tired ? '; HE is tired: push now' : '')];
    if (h.headHurt) t.push('his head is HURT: a crit to the head now is a knockdown'); if (m.headHurt) t.push('YOUR head is hurt: a crit on you is a knockdown, so defend first');
    if (h.guardBroken) t.push('his guard is broken: blocks do not save him'); if (h.onTheRopes) t.push('he is on the ropes: he cannot step back'); if (m.onTheRopes) t.push('you are on the ropes: circle off before stepping back');
    t.push('the judges have it ' + S.cards[0] + '-' + S.cards[1] + (S.cards[0] < S.cards[1] ? ' against you' : S.cards[0] > S.cards[1] ? ' for you' : ''));
    return t.join('; ') + '.'; };
  if (S.phase === 'lead') { const reach = m.cards.filter((c) => c.reach.includes(R0)), far = m.cards.filter((c) => !c.reach.includes(R0));
    out.push('Range ' + R0 + '. From here you reach with ' + (reach.length ? reach.map((c) => c.name).join(', ') : 'nothing') + '.' + (far.length ? ' Too far from ' + R0 + ': ' + far.map((c) => c.name + ' (needs ' + c.reach.join('/') + ')').join(', ') + ' - a step first changes the range.' : ''));
    const one = S.actions.filter((a) => a.kind === 'lead' && a.punches && a.punches.length === 1 && !a.plan.mv.flat().length).map((a) => a.punches[0]).filter((p) => p.reaches).sort((a, b) => b.hit * b.dmg - a.hit * a.dmg)[0];
    out.push('You lead: he sees only your FIRST punch and how many cards follow, then answers.' + (one ? ' Best single punch now: ' + one.name + ' - hit ' + one.hit + '%, crit ' + one.crit + '%, damage ' + one.dmg + ' (crit ' + one.critDmg + ').' : ''));
    out.push(sn.answered ? sn.who + ' has answered ' + sn.answered + ' times: ' + tally(sn.answers) + ' - open with a punch his favourite answer does not stop.' : sn.who + ' has not answered yet: no habit to read, so test him.'); }
  else if (S.phase === 'answer') { const sh = S.shown || {}, best = S.actions.map((a) => ({ a, p: a.odds && /stops|gets away|holds/.test(a.odds) ? pctOf(a.odds) : 0 })).sort((x, y) => y.p - x.p)[0];
    out.push(sh.leader + ' leads with a ' + sh.firstPunch + (sh.cards > 1 ? ' and ' + (sh.cards - 1) + ' more card(s) face down' : ', one card only') + (sh.guardUp ? ', guard up' : '') + '. The first punch is all you see: answer it, and the rest comes after.');
    if (best && best.p) out.push('Best stop on paper: ' + best.a.name + ' (' + best.p + '%, costs ' + best.a.cost + ' stamina). A slip or roll that works can open a counter.');
    out.push(Object.keys(sn.threw).length ? sn.who + ' has thrown: ' + tally(sn.threw) + ' - what usually follows his ' + sh.firstPunch + '?' : sn.who + ' has thrown nothing yet in a finished exchange: no pattern to read.'); }
  else if (S.phase === 'react') { const hit = S.actions.filter((a) => /hit \d+%/.test(a.odds)).sort((a, b) => pctOf(b.odds) - pctOf(a.odds))[0];
    out.push('A window is open: something just went wrong for one man. Options: ' + S.actions.map((a) => a.name).join(', ') + '.' + (hit ? ' Best punch: ' + hit.name + ' (' + hit.odds.split(',').slice(0, 2).join(',') + ').' : '')); }
  else if (S.phase === 'corner') { const fr = [['legs (stamina)', m.stamina / m.staminaMax], ['body', m.body / m.bodyMax], ['head', m.head / m.headMax]].sort((a, b) => a[1] - b[1]);
    out.push('Between rounds your corner fixes ONE thing. Your lowest now: ' + fr[0][0] + ' at ' + Math.round(100 * fr[0][1]) + '%. Fix what he is aiming at, or what you will need next round.'); }
  out.push(cond()); return out.slice(0, 4); }
function words(S) { const m = S.me, h = S.he, L = [];
  L.push('Bout ' + S.bout + ': ' + S.you + ' v ' + S.him + '. Round ' + S.round + ' of ' + S.rounds + ', exchange ' + S.exchange + ' of ' + S.exchanges + '. The judges: ' + S.cards[0] + '-' + S.cards[1] + '.');
  L.push('Range: ' + S.rangeName + '. ' + S.lead + ' has the lead.'); const b = (x) => x.name + ': head ' + x.head + '/' + x.headMax + ', body ' + x.body + '/' + x.bodyMax + ', stamina ' + x.stamina + '/' + x.staminaMax + ', guard ' + x.guard + '/' + x.guardMax + (x.headHurt ? ', HEAD HURT' : '') + (x.bodyHurt ? ', BODY HURT' : '') + (x.guardBroken ? ', GUARD BROKEN' : '') + (x.onTheRopes ? ', ON THE ROPES' : '') + '.';
  L.push('You - ' + b(m)); L.push('Him - ' + b(h));
  if (S.over) L.push('THE BOUT IS OVER: ' + (S.result.winner < 0 ? 'a draw' : S.result.name + ' wins by ' + S.result.how) + '.');
  else if (S.shown) L.push(S.him + ' leads: you see his ' + S.shown.firstPunch + (S.shown.cards > 1 ? ' and ' + (S.shown.cards - 1) + ' more card(s) face down' : '') + (S.shown.guardUp ? ', his guard up' : '') + '.');
  if (!S.over) L.push(S.yourTurn ? 'YOUR MOVE (' + S.phase + '): pick one of the ' + S.actions.length + ' actions. ' + S.secondsLeft + ' s left.' : 'Waiting for ' + S.waitingFor + '.');
  if (S.lastExchange.length) L.push('What just happened: ' + S.lastExchange.join(' / '));
  if (S.guide && S.guide.length) L.push('Think about now:\n' + S.guide.map((g) => '- ' + g).join('\n'));
  return L.join('\n'); }
export function boutOut(B, full) { const G = B.G, cut = full || B.over ? G.log.length : cutOf(G), log = G.log.slice(0, cut).map((e) => { const x = { ...e }; if (!B.over) { delete x.left; } return x; });
  return { id: B.id, v: 1, rules: 'fight4', live: !B.over, names: B.sheets.map((s) => s.name), sheets: B.sheets, houseSide: B.sides.indexOf('house'), started: B.started, ended: B.ended || null, round: G.round, exchange: G.ex + 1,
    result: B.result, log, whys: B.whys.filter((w) => w.i < cut), ...(B.over ? { seed: B.seed, askCorner: [1, 1], picks: B.picks, tune: { ...TUNE } } : {}) }; }
// ---- the replay: seed + sheets + picks through the rules -> the same bout (what the .exe does) ----
export function replay(b) { const G = R.newGame(toF(b.sheets[0]), toF(b.sheets[1]), b.seed); G.askCorner = [...(b.askCorner || [1, 1])];
  let retired = -1; for (const p of b.picks) { if (p.p === 'retire') { retired = p.k; break; } applyPick(G, p); }
  return retired >= 0 ? { winner: 1 - retired, score: [...G.score], how: 'retirement' } : { winner: G.winner, score: [...G.score], how: G.how, over: G.over }; }

// ---- HTTP ----
const send = (res, code, body, type = 'application/json') => { res.writeHead(code, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(type === 'application/json' ? JSON.stringify(body) : body); };
const readBody = (req) => new Promise((ok) => { let s = ''; req.on('data', (d) => { s += d; if (s.length > 20000) req.destroy(); }); req.on('end', () => { try { ok(JSON.parse(s || '{}')); } catch (e) { ok(null); } }); });
const HELP = () => ["PUNCHER'S CHANCE - CARD FIGHT ONLINE (the rules run on the server; you send picks, it tells you what you see)", '',
  'POST /api/f4/fighter   {name, sex:"m"|"f", style:"out"|"press"|"counter", power, speed, timing, defence, chin, body, cardio, reach:0|1, corner:"ask"|"auto"|["body","legs"]}',
  '   each attribute ' + LO + '..' + HI + ', all of them plus long arms (' + REACH_COST + ') at most ' + BUDGET + ' points  ->  {token, sheet}   (keep the token; send it with every call)',
  '   ' + ATTRS.map((k) => k + ': ' + ATTR_T[k]).join('; ') + '; reach: his straight punches reach one range further.',
  '   styles: out = Stiff Jab, Check Hook, Body Cross; press = Overhand, Uppercut, Left Body Hook; counter = Right Hook, Left Body Hook. Everyone has Jab, Body Jab, Cross, Left Hook.',
  'POST /api/f4/challenge {token, vs:"house"}       fight my fighter (' + HOUSE.name + ', a counter-puncher, played by the house bot) at once',
  'POST /api/f4/challenge {token, vs:"<name>"|"any"} wait for that player (he challenges you back, or "any"); ask again every few seconds until {bout}',
  'GET  /api/f4/state?token=...                     what you see now: "words" (plain sentences) + JSON. When "yourTurn" is true, pick one of "actions".',
  'POST /api/f4/act {token, action:"<an id from actions>", why:"..."}   or, when you lead, {token, plan:{combo:["jab","cross"], mv:[[],["in"],[]], feint:1, fi:0, guard:1}, why:"..."}',
  '   why (optional, plain text, ' + WHY_MAX + ' characters at most): explain the move for a beginner watching - what you see, your 2-3 real options, which you pick and why.',
  '   It is shown big on the agent page and beside the ring on the watch page; the other man reads it only after the exchange ends. "state" also returns "whys",',
  '   "seen" (what the other man has shown: his answers so far, the punches he threw) and "guide" (what to think about now, in words - answer it in your why).',
  'POST /api/f4/check {token, plan}                 is that lead legal, what it costs, the numbers of each punch - nothing is played',
  'GET  /api/f4/bout?id=b1                          the bout log (the watch page reads it). The seed and every pick come when it is over.',
  'GET  /api/f4/live                                bouts running now and the last 20 finished', '',
  'A move not made in ' + Math.round(MOVE / 60000) + ' minutes: that side retires and loses. The bouts are kept in memory and a file; a restart of the host can wipe the file.', '',
  'THE FIGHT: ' + TUNE.rounds + ' rounds of ' + TUNE.exch + ' exchanges. In each exchange one man LEADS: up to ' + TUNE.comboMax + ' punches, up to ' + TUNE.moves + ' moves anywhere among them, one fake a round, a Guard card. The other man sees his FIRST punch and how many cards follow, and ANSWERS',
  '(block high / low, slip straight punches, roll hooks, step back, trade a punch, clinch at Mid or Close, or take it). A slipped or rolled punch can open a COUNTER; a crit or a hurt man opens a window (cover, clinch, fire back; for the leader: press or bank).',
  'Stamina pays for everything. A crit on a hurt head is a knockdown; ' + TUNE.kdWin + ' knockdowns end it. Between rounds each corner does one thing: legs (stamina), body, or head.'].join('\n');
function err(res, msg, code = 200) { return send(res, code, { ok: false, error: msg }); }
export async function f4Handle(req, res) { const u = new URL(req.url, 'http://x'), q = Object.fromEntries(u.searchParams), p = u.pathname.replace(/^\/api\/f4/, '');
  for (const B of bouts.values()) tick(B);
  if (p === '/help') return send(res, 200, HELP(), 'text/plain');
  if (p === '/live') return send(res, 200, { running: [...bouts.values()].filter((B) => !B.over).map((B) => ({ id: B.id, names: B.sheets.map((s) => s.name), round: B.G.round, exchange: B.G.ex + 1, cards: [...B.G.score] })),
    finished: done.slice(-20).reverse().map((b) => ({ id: b.id, names: b.names, result: b.result, ended: b.ended })) });
  if (p === '/bout') { const B = bouts.get(q.id); if (B) return send(res, 200, boutOut(B)); const b = done.find((x) => x.id === q.id); return b ? send(res, 200, b) : err(res, 'no bout ' + q.id, 404); }
  const b = req.method === 'POST' ? await readBody(req) : q; if (!b) return err(res, 'the body is not JSON', 400);
  if (p === '/fighter') { const s = checkSheet(b.sheet || b); if (Array.isArray(s)) return err(res, s.join('; '));
    if ([...players.values()].some((x) => norm(x.sheet.name) === norm(s.name) && x.token !== b.token && Date.now() - x.seen < 30 * 60000) || norm(s.name) === norm(HOUSE.name) || norm(s.name) === 'tempa') return err(res, 'the name ' + s.name + ' is taken: pick another');
    const old = players.get(b.token), token = old ? b.token : crypto.randomBytes(12).toString('hex'); if (old && old.bout && bouts.get(old.bout) && !bouts.get(old.bout).over) return err(res, 'finish your bout first');
    players.set(token, { token, sheet: s, seen: Date.now(), bout: null, last: old ? old.last : null, waiting: null }); return send(res, 200, { ok: true, token, sheet: s, budget: BUDGET }); }
  const P = players.get(b.token); if (!P) return err(res, 'unknown token: POST /api/f4/fighter first', 401); P.seen = Date.now();
  if (p === '/challenge') { if (P.bout && bouts.get(P.bout) && !bouts.get(P.bout).over) return send(res, 200, { ok: true, bout: P.bout });
    const vs = norm(b.vs || 'house'), seed = TEST && b.seed ? +b.seed : undefined;
    if (vs === 'house') { const B = startBout([P.sheet, houseFor(P.sheet.sex)], [P.token, 'house'], seed); return send(res, 200, { ok: true, bout: B.id, watch: 'watch4.html?bout=' + B.id }); }
    P.waiting = { vs, since: Date.now() };
    const other = [...players.values()].find((Q) => Q !== P && Q.waiting && Date.now() - Q.seen < 120000 && Q.sheet.sex === P.sheet.sex && (vs === 'any' || norm(Q.sheet.name) === vs) && (Q.waiting.vs === 'any' || Q.waiting.vs === norm(P.sheet.name)));
    if (other) { const B = startBout(Math.random() < 0.5 || seed ? [other.sheet, P.sheet] : [P.sheet, other.sheet], Math.random() < 0.5 || seed ? [other.token, P.token] : [P.token, other.token], seed); return send(res, 200, { ok: true, bout: B.id, watch: 'watch4.html?bout=' + B.id }); }
    const named = [...players.values()].find((Q) => Q !== P && norm(Q.sheet.name) === vs); if (named && named.sheet.sex !== P.sheet.sex) { P.waiting = null; return err(res, named.sheet.name + ' fights in the ' + (named.sheet.sex === 'f' ? "women's" : "men's") + ' division: women fight women'); }
    return send(res, 200, { ok: true, waiting: true, for: vs, note: 'ask again every few seconds' }); }
  if (p === '/leave') { P.waiting = null; const B = bouts.get(P.bout); if (B && !B.over) { const k = B.sides.indexOf(P.token); B.picks.push({ p: 'retire', k }); end(B, { winner: 1 - k, name: B.sheets[1 - k].name, how: 'retirement: ' + B.sheets[k].name + ' left', score: [...B.G.score], kds: [...B.G.kds] }); } return send(res, 200, { ok: true }); }
  const B = bouts.get(b.bout || P.bout || P.last); if (!B || !B.sides.includes(P.token)) return send(res, 200, { ok: true, bout: null, waiting: !!P.waiting, words: P.waiting ? 'Waiting for ' + P.waiting.vs + ' to accept.' : 'No bout: POST /api/f4/challenge.' });
  const k = B.sides.indexOf(P.token);
  if (p === '/state') return send(res, 200, view(B, k));
  if (p === '/check') { const plan = normPlan(b.plan); if (!plan) return err(res, 'send plan: {combo:[...], mv:[[...],...]}'); const why = whyNot(B.G, k, plan);
    return send(res, 200, { ok: !why, legal: !why, why, name: planName(plan), cost: planCost(B.G, k, plan), stamina: B.G.f[k].st, punches: planOdds(B.G, k, plan) }); }
  if (p === '/act') { if (B.over) return err(res, 'the bout is over'); if (!awaiting(B.G).includes(k)) return err(res, 'not your move: waiting for ' + awaiting(B.G).map((i) => B.sheets[i].name).join(' and '));
    let pick = null; const G = B.G, id = String(b.action || '');
    if (b.plan || id.startsWith('lead:')) { if (G.phase !== 'lead') return err(res, 'you are not leading now (phase ' + G.phase + ')'); let plan; try { plan = normPlan(b.plan || JSON.parse(id.slice(5))); } catch (e) { plan = null; } if (!plan) return err(res, 'that plan is not readable'); const why = whyNot(G, k, plan); if (why) return err(res, why); pick = { p: 'lead', k, plan }; }
    else { const a = actions(G, k).find((x) => x.id === id); if (!a) return err(res, 'that action is not open now: pick an id from actions'); const v = id.slice(id.indexOf(':') + 1);
      pick = a.kind === 'answer' ? { p: 'answer', k, ans: JSON.parse(v) } : a.kind === 'react' ? { p: 'react', k, ch: JSON.parse(v) } : { p: 'corner', k, pick: v }; }
    const why = cleanWhy(b.why), entry = { k, r: G.round, x: Math.min(TUNE.exch, G.ex + 1), phase: PHASE_W[G.phase] || G.phase, move: pick.p === 'lead' ? planName(pick.plan) : actions(G, k).find((x) => x.id === id).name, why, i: G.log.length };
    try { play(B, why ? { ...pick, why } : pick); } catch (e) { return err(res, 'the rules refused it: ' + e.message); } B.whys.push(entry); auto(B); return send(res, 200, { ok: true, state: view(B, k) }); }
  err(res, 'no such call: GET /api/f4/help', 404); }

// alone on this PC (tests, a local try): the API, and with F4_STATIC=1 the pages of the folder above site/
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.ogg': 'audio/ogg', '.css': 'text/css' };
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(here, 'f4_server.mjs')) { const ROOT = path.resolve(here, '..'), PORT = Number(process.env.F4_PORT || 8797);
  http.createServer((req, res) => { const u = new URL(req.url, 'http://x'); if (u.pathname.startsWith('/api/f4/')) return f4Handle(req, res).catch((e) => { console.error(e); send(res, 500, { error: String(e.message) }); });
    if (process.env.F4_STATIC !== '1') return send(res, 404, 'not here', 'text/plain'); const f = path.resolve(ROOT, decodeURIComponent(u.pathname).replace(/^\/+/, '') || 'agent4.html'), t = TYPES[path.extname(f)];
    if (!f.startsWith(ROOT) || !t || !fs.existsSync(f) || !fs.statSync(f).isFile()) return send(res, 404, 'not here', 'text/plain'); res.writeHead(200, { 'Content-Type': t, 'Cache-Control': 'no-store' }); res.end(fs.readFileSync(f)); })
    .listen(PORT, '127.0.0.1', () => console.log('F4 SERVER up on 127.0.0.1:' + PORT + ' - ' + done.length + ' bouts on file - move limit ' + MOVE / 1000 + ' s' + (TEST ? ' - TEST seeds allowed' : ''))); }
