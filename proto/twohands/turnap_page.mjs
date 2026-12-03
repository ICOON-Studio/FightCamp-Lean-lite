// TURNAP1 / TURNAP2 (S596) greybox driver: the turn rule as data for turnap.html (no DOM here, so node can play it too).
import { newGame, setLead, setAnswer, react, answers, planLegal, odds, dist, onRopes, CARDS, POOL, TUNE, RANGE_N, rngOf, feintPrice } from './turnap_rules.mjs';
import { oddsBot } from './turnap_bots.mjs';
// the measured pace (docs/TURNAP1_RESULT.md): 5 AP a turn, the bank holds 2 turns, a block steals only on a heavy punch, a slip / roll only on a medium or heavy one, a trade never
// TURNAP2 (docs/TURNAP2_RESULT.md): the counter meets the defence at -15 (ctrDef), each earlier card of a turn takes 5 off his block / slip (chainPen).
// The face-down card is measured and NOT in the pace (it tipped the styles: the out-fighter 61-67%); turnap.html?fd=1 turns it on to try.
export const PACE = { turnAP: 1, apTurn: 5, apBank: 10, stealPow: 3, stealSlipW: 2, stealTrade: 0, ansOnce: 1, clinchEnds: 0, ctrDef: 15, chainPen: 5, faceDown: 0 };
export function setPace(over = {}) { Object.assign(TUNE, PACE, over); }
export const bot = oddsBot(1);
export const YOU = 0;
export function start(you, them, seed, over = {}) { setPace(over); const G = newGame(you, them, seed); G.botR = rngOf(seed * 7 + 3); return G; }
const pct = (x) => Math.round(x) + '%';
// what the player can do now (empty when it is the bot's decision or the bout is over)
export function options(G) { const out = [];
  if (G.over) return out;
  if (G.phase === 'lead' && G.lead === YOU) { const f = G.f[YOU], d = dist(G);
    for (const id of f.list) { const p = { step: 'none', combo: [id] }; if (!planLegal(G, p)) continue; const o = odds(G, YOU, id, { d, prevJab: G.cardsT && G.tPrev ? G.tPrev[0] : 0, bodyHit: G.cardsT && G.tPrev ? G.tPrev[1] : 0 });
      out.push({ kind: 'punch', label: CARDS[id].n, cost: CARDS[id].cost, info: 'hit ' + pct(o.hit) + ', crit ' + pct(o.crit) + ', ' + o.dmg + ' (' + o.critDmg + ') ' + CARDS[id].zone, plan: p }); }
    if (TUNE.faceDown) for (const id of f.list) { const p = { step: 'none', combo: [id], fd: 1 }; if (planLegal(G, p)) out.push({ kind: 'fd', label: CARDS[id].n + ' FACE DOWN', cost: CARDS[id].cost + TUNE.fdCost, info: 'he sees only that a punch comes', plan: p }); }
    for (const id of f.list) { const p = { step: 'none', combo: [id], feint: 1 }; if (planLegal(G, p)) out.push({ kind: 'feint', label: 'Fake ' + CARDS[id].n, cost: feintPrice(id), info: 'shown, not thrown', plan: p }); }
    for (const st of ['in', 'back', 'circle']) { const p = { step: st, combo: [] }; if (planLegal(G, p)) out.push({ kind: 'step', label: st === 'in' ? 'Step in' : st === 'back' ? 'Step back' : 'Circle off the ropes', cost: 1, info: 'to ' + (st === 'in' ? RANGE_N[d - 1] : st === 'back' ? RANGE_N[d + 1] : RANGE_N[d]), plan: p }); }
    { const p = { step: 'none', combo: [], guard: 1 }; if (planLegal(G, p)) out.push({ kind: 'guard', label: 'GUARD UP', cost: TUNE.guardCost, info: 'ends the turn; his take-it punches meet your guard', plan: p }); }
    out.push({ kind: 'end', label: 'END TURN', cost: 0, info: f.ap + ' AP to the bank (max ' + TUNE.apBank + ')' + (!G.cardsT ? ', a breath +' + TUNE.breathe : ''), plan: { step: 'none', combo: [] } });
    return out; }
  if (G.phase === 'answer' && G.cur.k !== YOU) { const id = G.cur.combo[0], blind = !!G.cur.fd, cx = G.cur.ctr ? { counter: 1 } : {};
    for (const a of answers(G)) { let info = ''; if (a.t === 'trade') { const o = odds(G, YOU, a.id, { def: { t: 'trade' } }); info = 'your ' + CARDS[a.id].n + ': hit ' + pct(o.hit) + ', ' + o.dmg; }
      else if (blind && (a.t === 'block' || a.t === 'slip' || a.t === 'roll')) info = 'blind: right only if it fits the punch';
      else if (a.t === 'block' || a.t === 'slip' || a.t === 'roll') { const o = odds(G, 1 - YOU, id, { def: a, ...cx }); info = o.stop ? 'stops it ' + pct(o.stop) : 'does not stop it'; }
      else if (a.t === 'none') { info = blind ? 'blind' : 'it hits ' + pct(odds(G, 1 - YOU, id, cx).hit); }
      out.push({ kind: 'answer', label: a.t === 'block' ? 'Block ' + (a.zone === 'head' ? 'high' : 'low') : a.t === 'trade' ? 'Trade: ' + CARDS[a.id].n : a.t === 'none' ? 'Take it' : a.t === 'back' ? 'Step back' : a.t[0].toUpperCase() + a.t.slice(1), cost: a.cost, info, ans: a }); }
    return out; }
  if (G.phase === 'react' && G.win.who === YOU) { for (const c of G.win.opts) out.push({ kind: 'react', label: c.t + (c.id ? ' ' + CARDS[c.id].n : ''), cost: c.id ? CARDS[c.id].cost : 0, info: '', ch: c }); return out; }
  return out; }
export function play(G, opt) { if (opt.plan) setLead(G, opt.plan); else if (opt.ans) setAnswer(G, opt.ans); else if (opt.ch) react(G, opt.ch); return G; }
// one bot decision (true when it moved)
export function botStep(G) { if (G.over) return false; const r = G.botR;
  if (G.phase === 'lead' && G.lead !== YOU) { setLead(G, bot.lead(G, r)); return true; }
  if (G.phase === 'answer' && G.cur.k === YOU) { setAnswer(G, bot.answer(G, r)); return true; }
  if (G.phase === 'react' && G.win.who !== YOU) { react(G, bot.react(G, r)); return true; }
  return false; }
export const view = (G) => ({ round: G.round, turn: G.ex + 1, turns: TUNE.exch, range: RANGE_N[dist(G)], ropes: [onRopes(G, 0), onRopes(G, 1)], score: [...G.score], pts: [...G.roundDealt], lead: G.lead,
  men: G.f.map((f) => ({ n: f.n, style: f.style, head: f.head, headMax: f.headMax, body: f.body, bodyMax: f.bodyMax, st: f.st, stMax: f.stMax, gm: f.gm, ap: f.ap || 0, bank: f.bank || 0, apHold: f.apHold || 0, guardUp: !!f.guardUp })),
  ctr: G.ctrNext, cardsT: G.cardsT || 0, over: G.over, winner: G.winner, how: G.how, phase: G.phase });
export { POOL, TUNE, CARDS };
