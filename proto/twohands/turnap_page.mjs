// TURNAP1 / TURNAP2 / TURNAP3 (S596) greybox driver: the turn rule as data for turnap.html (no DOM here, so node can play it too).
import { newGame, setLead, setAnswer, react, answers, planLegal, odds, dist, onRopes, CARDS, POOL, TUNE, RANGE_N, rngOf, feintPrice, apFresh, t3of, rangeBreathAt, CHIP, hurtHead, hurtBody } from './turnap_rules.mjs';
import { oddsBot } from './turnap_bots.mjs';
// the measured pace (docs/TURNAP1_RESULT.md, TURNAP2_RESULT.md, TURNAP3_RESULT.md): 5 AP a turn, a block steals only on a heavy punch, a slip / roll only on a medium or heavy one, a trade never;
// TURNAP2: the counter meets the defence at -15 (ctrDef), each earlier card of a turn takes 5 off his block / slip (chainPen).
// TURNAP3: the bank holds ONE turn (5: never more than 2 turns' AP in a turn - the owner's rule), and the rules TURNAP3_RESULT.md accepted (PACE3 below).
// The face-down card is measured and NOT in the pace (it tipped the styles: the out-fighter 61-67%); turnap.html?fd=1 turns it on to try.
export const PACE3 = { apBank: 5, turnBreath: 0, tbM: 3, wide: 10, shut: 3, stepAns: 1 };
export const PACE = { turnAP: 1, apTurn: 5, apBank: 10, stealPow: 3, stealSlipW: 2, stealTrade: 0, ansOnce: 1, clinchEnds: 0, ctrDef: 15, chainPen: 5, faceDown: 0, ...PACE3 };
export function setPace(over = {}) { Object.assign(TUNE, PACE, over); }
export const bot = oddsBot(1);
export const YOU = 0;
export function start(you, them, seed, over = {}) { setPace(over); const G = newGame(you, them, seed); G.botR = rngOf(seed * 7 + 3); G.seed = seed; return G; }
const pct = (x) => Math.round(x) + '%';
// the bonuses that come from the live state (the ones worth marking on a card face)
const LIVE = ['behind the jab', 'after the body punch', 'counter', 'he is hurt', 'he has no stamina', 'the ropes', 'at full reach', 'guard broken', 'fresh', 'the lead holds'];
const sgn = (v) => (v > 0 ? '+' : '') + v;
export const stackText = (parts) => parts.map((p, i) => (i ? sgn(p[1]) : p[1]) + ' ' + p[0]).join(', ');
// what the player can do now (empty when it is the bot's decision or the bout is over). group: 'attack' | 'move' | 'end' | 'defend' | 'counter' | 'react'
export function options(G) { const out = [];
  if (G.over) return out;
  if (G.phase === 'lead' && G.lead === YOU) { const f = G.f[YOU], d = dist(G), ctr = G.ctrNext === YOU;
    for (const id of f.list) { const p = { step: 'none', combo: [id] }; if (!planLegal(G, p)) continue; const o = odds(G, YOU, id, { d, prevJab: G.cardsT && G.tPrev ? G.tPrev[0] : 0, bodyHit: G.cardsT && G.tPrev ? G.tPrev[1] : 0, ...(ctr ? { counter: 1 } : {}) });
      const gains = o.parts.crit.filter((x) => LIVE.includes(x[0]) && x[1] > 0).map((x) => sgn(x[1]) + ' ' + x[0]);
      out.push({ kind: 'punch', group: 'attack', label: CARDS[id].n + (ctr ? ' (COUNTER)' : ''), cost: CARDS[id].cost, unit: 'AP', info: 'hit ' + pct(o.hit) + ', crit ' + pct(o.crit) + ' - ' + o.dmg + ' dmg (crit ' + o.critDmg + ') to the ' + CARDS[id].zone, gains,
        stack: ['to hit ' + o.hit + '%: ' + stackText(o.parts.hit), 'crit ' + o.crit + '%: ' + stackText(o.parts.crit), CARDS[id].cost + ' AP + ' + CARDS[id].cost + ' stamina' + (G.cardsT && TUNE.chainPen ? '; card ' + (G.cardsT + 1) + ' of your turn: his block / slip -' + TUNE.chainPen * G.cardsT : '')], plan: p }); }
    if (TUNE.faceDown) for (const id of f.list) { const p = { step: 'none', combo: [id], fd: 1 }; if (planLegal(G, p)) out.push({ kind: 'fd', group: 'attack', label: CARDS[id].n + ' FACE DOWN', cost: CARDS[id].cost + TUNE.fdCost, unit: 'AP', info: 'he sees only that a punch comes', plan: p }); }
    for (const id of f.list) { const p = { step: 'none', combo: [id], feint: 1 }; if (planLegal(G, p)) out.push({ kind: 'feint', group: 'attack', label: 'Fake ' + CARDS[id].n, cost: feintPrice(id), unit: 'AP', info: 'shown, not thrown (' + (TUNE.feintCap || 'any') + ' a round)', stack: ['if he slips or rolls it, he bit: your next punch meets his slip / roll at -' + TUNE.feintPen, 'if he BLOCKS it, he read it: your turn ends and he hits back first'], plan: p }); }
    for (const st of ['in', 'back', 'circle']) { const p = { step: st, combo: [] }; if (!planLegal(G, p)) continue; const to = st === 'in' ? d - 1 : st === 'back' ? d + 1 : d, br = rangeBreathAt(to);
      out.push({ kind: 'step', group: 'move', label: st === 'in' ? 'Step in' : st === 'back' ? 'Step back' : 'Circle off the ropes', cost: 1, unit: 'AP', info: 'to ' + RANGE_N[to] + (TUNE.rangeBreath ? ' (breath there +' + br + ' a turn)' : ''), plan: p }); }
    { const p = { step: 'none', combo: [], guard: 1 }; if (planLegal(G, p)) out.push({ kind: 'guard', group: 'end', label: 'GUARD UP', cost: TUNE.guardCost, unit: 'AP', info: 'ends your turn. You still answer each of his cards; a Take it meets your guard (your block % -' + TUNE.coverPen + ', -' + TUNE.guardFade + ' a card after his first)', plan: p }); }
    { const keep = Math.min(TUNE.apBank, f.ap), b = !G.cardsT && TUNE.turnBreath; out.push({ kind: 'end', group: 'end', label: 'END TURN', cost: 0, unit: 'AP', info: 'keep ' + keep + ' AP for his turn and your next (max ' + TUNE.apBank + ')' + (f.ap > TUNE.apBank ? ', ' + (f.ap - TUNE.apBank) + ' lost' : '') + (b ? ', a breath +' + TUNE.breathe : ''), plan: { step: 'none', combo: [] } }); }
    return out; }
  if (G.phase === 'answer' && G.cur.k !== YOU) { const id = G.cur.combo[0], blind = !!G.cur.fd, cx = G.cur.ctr ? { counter: 1 } : {}, me = G.f[YOU];
    for (const a of answers(G)) { let info = '', stack = null; const his = blind ? null : odds(G, 1 - YOU, id, { def: a, ...cx });
      if (a.t === 'trade') { const o = odds(G, YOU, a.id, { def: { t: 'trade' } }); info = 'your ' + CARDS[a.id].n + ': hit ' + pct(o.hit) + ', ' + o.dmg + ' dmg (crit ' + o.critDmg + '); if it lands first it stops his card'; stack = ['to hit ' + o.hit + '%: ' + stackText(o.parts.hit), 'crit ' + o.crit + '%: ' + stackText(o.parts.crit)]; }
      else if (a.t === 'in') info = 'take his punch, then walk in to ' + RANGE_N[Math.max(1, dist(G) - 1)];
      else if (blind && (a.t === 'block' || a.t === 'slip' || a.t === 'roll')) info = 'blind: right only if it fits the punch';
      else if (a.t === 'block') info = his.stop ? 'stops it ' + pct(his.stop) + ', costs your guard ' + CHIP[CARDS[id].w] + ' (light 1, medium 2, heavy 4)' : 'does not stop it (wrong height)';
      else if (a.t === 'slip' || a.t === 'roll') info = his.stop ? 'stops it ' + pct(his.stop) : his.wrong ? 'wrong way: you move INTO it (+' + TUNE.cWrong + ' crit, +' + TUNE.wrongDmg + ' dmg)' : 'does not stop it';
      else if (a.t === 'none') info = blind ? 'blind' : 'it hits ' + pct(his.hit) + (me.guardUp ? ' (meets your guard)' : '');
      else if (a.t === 'back') info = 'step out of reach (if it works, it falls short)';
      else if (a.t === 'clinch') info = 'tie him up (the referee breaks you at Mid)';
      if (!stack && his && id) stack = ['his ' + CARDS[id].n + ' to hit ' + his.hit + '%: ' + stackText(his.parts.hit), 'crit ' + his.crit + '%: ' + stackText(his.parts.crit)];
      const ctrAns = a.t === 'trade' || a.t === 'in';
      out.push({ kind: 'answer', group: ctrAns ? 'counter' : 'defend', label: a.t === 'block' ? 'Block ' + (a.zone === 'head' ? 'high' : 'low') : a.t === 'trade' ? 'Trade: ' + CARDS[a.id].n : a.t === 'none' ? 'Take it' : a.t === 'back' ? 'Step back' : a.t === 'in' ? 'Step in' : a.t[0].toUpperCase() + a.t.slice(1),
        cost: a.cost, unit: G.cur.ctr ? 'AP kept' : 'st', ap: G.cur.ctr ? 0 : a.ap || 0, info, stack, ans: a }); }
    return out; }
  if (G.phase === 'react' && G.win.who === YOU) { for (const c of G.win.opts) out.push({ kind: 'react', group: 'react', label: c.t + (c.id ? ' ' + CARDS[c.id].n : ''), cost: c.id ? CARDS[c.id].cost : 0, unit: 'st', info: '', ch: c }); return out; }
  return out; }
// why something is NOT on the row (the player should never wonder where a card went)
export function notes(G) { const f = G.f[YOU], n = [];
  if (G.over) return n;
  if (G.phase === 'lead' && G.lead === YOU && TUNE.feint && TUNE.feintCap && (f.feintR || 0) >= TUNE.feintCap) n.push('Fakes: ' + TUNE.feintCap + ' a round - used, back next round');
  if (G.phase === 'answer' && G.cur.k !== YOU && !G.cur.ctr && TUNE.tradeAP && !answers(G).some((a) => a.t === 'trade')) n.push((f.bank || 0) ? 'No trade: your punches cost more than the ' + f.bank + ' AP you kept, or none reach' : 'No trade: you kept no AP (END TURN with AP left to fire back on his turn)');
  if (G.phase === 'answer' && G.cur.k !== YOU && G.cur.ctr) n.push('His COUNTER: you answer it from the AP you had left (' + (f.apHold || 0) + ')');
  if (G.phase === 'answer' && G.cur.k !== YOU && f.st < 1) n.push('You are empty: no stamina to defend - you can only take it');
  return n; }
export function play(G, opt) { if (opt.plan) { mark(G, YOU, opt.label, opt.plan); setLead(G, opt.plan); } else if (opt.ans) setAnswer(G, opt.ans); else if (opt.ch) react(G, opt.ch); return G; }
const planLabel = (p) => (p.guard ? 'GUARD UP' : !p.combo.length && !(p.step && p.step !== 'none') && !(p.mv && p.mv.flat().length) ? 'END TURN' : p.combo.length ? (p.feint ? 'Fake ' : '') + CARDS[p.combo[0]].n + (p.fd ? ' FACE DOWN' : '') : ({ in: 'Step in', back: 'Step back', circle: 'Circle off the ropes' })[p.step || (p.mv && p.mv[0][0])] || 'a step');
function mark(G, k, label, plan) { G.log.push({ r: G.round, x: G.ex + 1, t: G.f[k].n + ' plays ' + label.replace(' (COUNTER)', '') + (G.ctrNext === k && plan.combo.length && !plan.feint ? ' - a COUNTER' : ''), card: 1, k }); }
// one bot decision (true when it moved)
export function botStep(G) { if (G.over) return false; const r = G.botR;
  if (G.phase === 'lead' && G.lead !== YOU) { const p = bot.lead(G, r); mark(G, G.lead, planLabel(p), p); setLead(G, p); return true; }
  if (G.phase === 'answer' && G.cur.k === YOU) { setAnswer(G, bot.answer(G, r)); return true; }
  if (G.phase === 'react' && G.win.who !== YOU) { react(G, bot.react(G, r)); return true; }
  return false; }
// his condition in words (the owner's review: "his gas is a number, not a signal")
export function tells(f) { const t = [];
  if (f.st <= 0) t.push(['BLOWING - empty', 'every punch at him +' + TUNE.cGassed + ' crit; he cannot pay to block, slip or trade']);
  else if (f.st <= TUNE.tired) t.push(['HANDS DROPPING - tired', 'his punches -' + TUNE.tiredHit + ' to hit']);
  if (TUNE.turnAP && apFresh(f) < TUNE.apTurn) t.push(['SLOWING', 'only ' + apFresh(f) + ' AP a turn (his stamina caps it)']);
  if (hurtHead(f)) t.push(['HURT (head)', 'every head punch at him +' + TUNE.cHurt + ' crit; a crit can drop him']);
  if (hurtBody(f)) t.push(['HURT (body)', '-1 stamina back a turn']);
  return t; }
// the judges, in words, read from the rules
export function scoringRule() { const s = ['A clean punch scores its weight: light 1, medium 2, heavy 3, a crit +1. A round goes to the man with more (10-9).'];
  const e = ['a knockdown']; if (TUNE.wide) e.push('winning it by ' + TUNE.wide + '+ points'); if (TUNE.shut) e.push('the other man empty (no stamina to answer) on ' + TUNE.shut + ' of your turns'); s.push('10-8 for ' + e.join(', or ') + '.');
  if (TUNE.tbM) s.push('A round within ' + TUNE.tbM + ' points goes to effective aggression (points landed in a turn you stepped in), then ring generalship (turns he ended on the ropes). Walking forward without landing scores nothing.');
  const ord = (n) => ['', 'first', 'second', 'third', 'fourth'][n] || n + 'th';
  if (TUNE.holdWarn) s.push('Holding: ' + (TUNE.holdWarn >= 2 ? 'a warning at the ' + ord(TUNE.holdWarn - 1) + ' hold of a round, ' : '') + 'a point off at hold ' + TUNE.holdWarn + ' and each one after.');
  s.push('A turn with no punch thrown scores nothing.'); return s; }
// the running scorecard (display only)
export function scorecard(G) { const r = G.roundDealt, q = G.kdR, t3 = t3of(G); let w = q[0] !== q[1] ? (q[0] > q[1] ? 0 : 1) : r[0] === r[1] ? -1 : r[0] > r[1] ? 0 : 1, why = q[0] !== q[1] ? 'knockdowns' : 'points';
  if (TUNE.tbM && q[0] === q[1] && Math.abs(r[0] - r[1]) <= TUNE.tbM) { const tb = t3.ea[0] !== t3.ea[1] ? (t3.ea[0] > t3.ea[1] ? 0 : 1) : t3.rope[0] !== t3.rope[1] ? (t3.rope[0] > t3.rope[1] ? 0 : 1) : -1; if (tb >= 0) { w = tb; why = t3.ea[0] !== t3.ea[1] ? 'effective aggression' : 'ring generalship'; } }
  const gap = w >= 0 ? Math.abs(q[0] - q[1]) + (TUNE.wide && Math.abs(r[0] - r[1]) >= TUNE.wide ? 1 : 0) + (TUNE.shut && t3.help[1 - w] >= TUNE.shut ? 1 : 0) : 0, ded = G.dedR || [0, 0];
  const now = w < 0 ? [10, 10] : w === 0 ? [10, 9 - Math.min(2, gap)] : [9 - Math.min(2, gap), 10];
  return { cards: [...G.score], pts: [...r], kd: [...q], now: [now[0] - ded[0], now[1] - ded[1]], why: w < 0 ? 'level' : why, ea: [...t3.ea], rope: [...t3.rope], empty: [...t3.help], holds: G.f.map((f) => f.clR || 0), ded: [...ded] }; }
// the log grouped by turn, oldest first: each card a line, what it drew indented under it, crits / reads / knockdowns flagged
export function logGroups(G) { const g = [];
  for (const l of G.log) { const key = l.r + '.' + l.x; let cur = g[g.length - 1]; if (!cur || cur.key !== key) g.push((cur = { key, r: l.r, x: l.x, lines: [] }));
    let flag = ''; if (l.res === 'crit') flag = 'CRIT'; if (l.kd) flag = 'DOWN'; if (l.lead !== undefined && /blocked it|made him miss|read the feint|beat him to it/.test(l.why || '')) flag = 'READ'; if (l.warn) flag = l.warn > 1 ? 'POINT' : 'WARNING'; if (l.round || l.end) flag = 'BELL';
    cur.lines.push({ t: l.t, ind: l.card || l.round || l.end ? 0 : l.lead !== undefined ? 0 : 1, ans: !!(l.note && /answers:|takes it|steps back|caught stepping|walks in through/.test(l.t)), flag, k: l.k }); }
  return g; }
export const view = (G) => ({ round: G.round, turn: G.ex + 1, turns: TUNE.exch, range: RANGE_N[dist(G)], ropes: [onRopes(G, 0), onRopes(G, 1)], score: [...G.score], pts: [...G.roundDealt], lead: G.lead,
  men: G.f.map((f) => ({ n: f.n, style: f.style, head: Math.max(0, f.head), headMax: f.headMax, body: Math.max(0, f.body), bodyMax: f.bodyMax, st: Math.max(0, f.st), stMax: f.stMax, gm: f.gm, ap: f.ap || 0, bank: f.bank || 0, apHold: f.apHold || 0, guardUp: !!f.guardUp, tells: tells(f), apNext: apFresh(f) })),
  ctr: G.ctrNext, cardsT: G.cardsT || 0, over: G.over, winner: G.winner, how: G.how, phase: G.phase, breath: TUNE.rangeBreath ? rangeBreathAt(dist(G)) : 0 });
export { POOL, TUNE, CARDS };
