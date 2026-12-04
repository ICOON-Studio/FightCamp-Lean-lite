// PLAN4 (S594, PLANWATCH1) - the owner's idea on the fight4 rules: a PLAN per range (Long / Mid / Close) the fighter follows
// as well as his skill lets him, the corner's DISTANCE CALLS (N a round, K exchanges each), THE BIG MOMENTS as a coach card
// play (a hand of 3 coach cards, one decision), and READS that stack inside a round. Map: ops/research/PLANWATCH1_MAP.md.
// fight4's rules decide every exchange unchanged: this file only chooses setLead / setAnswer / react options for a side.
// A bout: B = newBout(a, b, seed, [side0, side1]); playBout(B, hooks). A side: { plan, skill } or { bot } (a fight4 bot).
import { newGame, setLead, setAnswer, react, answers, planLegal, reaches, dist, onRopes, hurtHead, hurtBody, dmgOf, CARDS, POOL, STYLES, BASICS, TUNE, rngOf } from './fight4_rules.mjs';
import { cloneG, plansOf, plain, chooseAnswer } from './fight4_bots.mjs';

export const PT = { tiltK: 0, follow: 0, gassed: 1, momAtk: 0, momDef: 0, deckX: 0, ans: 0, tilt: 0.2, feet: 0, info: 0, coach: 0, cardMin: 4, cardLen: 0, defBot: 0, reads: 1, maxReads: 2, readAttr: 'timing', calls: 2, callLen: 3, moments: 1, momCap: 1, hand: 3, adapt: 0.5, free: 2, skill: 0.85, lostSwitch: 2 };
export const ROWS = ['long', 'mid', 'close'];
export const rowOf = (d) => (d >= 3 ? 'long' : d === 2 ? 'mid' : 'close');
export const ROW_D = { long: 3, mid: 2, close: 1 };
export const DEFS = ['block', 'high', 'read', 'back', 'trade', 'clinch'];
export const DEF_N = { block: 'Block where it goes', high: 'Hands high', read: 'Slip straights, roll hooks', back: 'Step back', trade: 'Fire back', clinch: 'Tie him up' };
export const WHENS = [null, ['heHurt', 'finish'], ['heHurt', 'body'], ['meHurt', 'clinch'], ['meHurt', 'back'], ['meHurt', 'cover'], ['hePresses', 'back'], ['hePresses', 'trade'], ['hePresses', 'clinch']];
export const listOf = (id) => [...BASICS, ...STYLES[POOL[id].style]];
// THE COACH'S CARDS (the big moments): each overrides the plan for n exchanges with a lead kind and an answer kind
export const COACH = {
  finish: { n: 'Finish him', side: 'off', lead: 'finish', ans: 'trade', len: 2 }, body: { n: 'Go to the body', side: 'off', lead: 'body', ans: 'block', len: 2 },
  patient: { n: 'Stay patient', side: 'off', lead: 'patient', ans: 'block', len: 2 }, miss: { n: 'Make him miss', side: 'off', lead: 'safe', ans: 'read', len: 2 },
  tie: { n: 'Tie him up', side: 'def', lead: 'safe', ans: 'clinch', len: 2 }, bike: { n: 'Get on your bike', side: 'def', lead: 'safe', ans: 'back', len: 2 },
  fire: { n: 'Fire back', side: 'def', lead: 'finish', ans: 'trade', len: 1 }, cover: { n: 'Cover and breathe', side: 'def', lead: 'breath', ans: 'high', len: 2 },
  steal: { n: 'Steal the round', side: 'last', lead: 'steal', ans: 'trade', len: 1 }, shell: { n: 'Hold on to it', side: 'last', lead: 'safe', ans: 'clinch', len: 1 },
  sharp: { n: 'One clean shot', side: 'last', lead: 'patient', ans: 'read', len: 1 },
};
export const coachOf = (side) => Object.keys(COACH).filter((c) => COACH[c].side === side);
// ---- ROUND 2 (PLANWATCH2). ans 1: the fighter ANSWERS by his own judgement (fight4's look-ahead) with probability skill, else his
// HABIT (the row's defence kind - a tilt, never a rule: tilt = the share of his skilled answers the habit still takes); feet 1: the rows
// carry no feet - where the fight is = his style's INSTINCT + the corner's calls; info 1 (or side.info): the corner tells him the kind of
// the opener coming (his habit becomes the right answer to it); coach 1: THE COACH'S CARDS (COACH2) - a card DOES a fight4 thing for the
// rest of the round (cardMin exchanges at least), momCap moments a round, a hand of 3 dealt from the coach's deck (side.deck).
export const ROUND2 = { ans: 1, feet: 1, reads: 0, coach: 1, momCap: 2 };
export const INSTINCT = { out: 3, press: 1, counter: 2 };
export const CC = { st: 3, stEx: 1, head: 8, body: 8, spd: 2, tim: 3, pow: 2, def: 2 };   /* the card sizes (measured: docs/PLANWATCH2_RESULT.md (e)) */
export const COACH2 = {
  breathe: { n: 'Breathe', fx: (f) => { f.st = Math.min(f.stMax, f.st + CC.st); }, stEx: 1 },
  cut: { n: 'Clear his head', fx: (f) => { f.head = Math.min(f.headMax, f.head + CC.head); } },
  ribs: { n: 'Rub the ribs', fx: (f) => { f.body = Math.min(f.bodyMax, f.body + CC.body); } },
  feet: { n: 'Move your feet', mod: { speed: CC.spd } },
  shots: { n: 'Pick your shots', mod: { timing: CC.tim } },
  plant: { n: 'Sit down on it', mod: { power: CC.pow } },
  tight: { n: 'Tighten up', mod: { defence: CC.def } },
  hands: { n: 'Hands up', fx: (f) => { f.gm = TUNE.gmax; f.broken = 0; }, mod: { defence: 1 } },
  hold: { n: 'Tie him up', fx: (f) => { f.clR = 0; }, ans: 'clinch' },
  body: { n: 'Go downstairs', lead: 'body' },
  finish: { n: 'Go get him', lead: 'finish', ans: 'trade' },
  bike: { n: 'Jab and move', lead: 'safe', ans: 'back' },
};
COACH2.move = { n: 'Jab and move (remade)', mod: { speed: CC.spd }, ans: 'back' };   /* round 3: the order card remade as an effect (+2 Speed, Step back his habit) */
export const DECK = Object.keys(COACH2).filter((c) => c !== 'move'), DECK13 = Object.keys(COACH2);
export let DECK8 = ['breathe', 'feet', 'hands', 'cut', 'body', 'shots', 'tight', 'plant'];   /* the top 8 by value when dealt at skill 0.5 and 0.9 (docs/PLANWATCH3_RESULT.md, item 3) */
export const setDeck8 = (d) => { DECK8 = d; };
// ---- ROUND 3 (PLANWATCH3). follow > 0: his LEADS follow the plan with this fixed share at any skill (a novice is drilled on the script;
// skill is only how many answers he thinks through); gassed 0: the "he gasses" moment is gone; momAtk / momDef: a per-round cap on the
// attack / defence moments of a corner (0 = none); deckX 13 = the 12 + the remade Jab and move, 8 = DECK8.
export const ROUND3 = { follow: 0.85, tiltK: 1, momAtk: 1, momDef: 1, gassed: 0, deckX: 8 };
// tiltK > 0: the habit weighs more the greener he is - tilt = PT.tilt + tiltK x (0.9 - skill), never under PT.tilt (0.6 at skill 0.5, 0.2 at 0.9)
export const tiltOf = (skill) => Math.min(0.9, PT.tilt + (PT.tiltK || 0) * Math.max(0, 0.9 - skill));
const cardOf = (id) => (PT.coach ? COACH2 : COACH)[id];
// play coach card id for side i now: its effect at once, its modifiers / lead / answer for the rest of the round (cardMin at least)
export function playCard(B, i, card) { const { G, P } = B, c = COACH2[card]; if (c.fx) c.fx(G.f[i]); P.ov[i] = { card, left: Math.max(TUNE.exch - G.ex, PT.cardMin) }; setAttrs(B); }
function setAttrs(B) { const { G, P } = B; for (const i of [0, 1]) { const a = P.base[i], m = {}; if (P.reads[i]) m[PT.readAttr] = P.reads[i];
  const c = PT.coach && P.ov[i] && COACH2[P.ov[i].card]; if (c && c.mod) for (const k in c.mod) m[k] = (m[k] || 0) + c.mod[k];
  G.f[i].a = Object.keys(m).length ? Object.fromEntries(Object.entries(a).map(([k, v]) => [k, typeof v === 'number' && m[k] ? v + m[k] : v])) : a; } }

// ---- the plan menu: what a page offers at each range (a lead = feet before, up to 3 punches, feet after, guard, feint) ----
export const L = (combo, o = {}) => ({ pre: o.pre || 0, combo, post: o.post || 0, guard: o.guard || 0, feint: o.feint || 0 });
export function menu(id, row) { const f = { a: POOL[id].a }, list = listOf(id), out = [L([])], d0 = ROW_D[row];
  const pres = PT.feet ? [0] : row === 'long' ? [0, 1, 2] : row === 'mid' ? [0, 1, -1] : [0, -1];   /* feet 1: a row is only what he throws there */
  for (const pre of pres) { const d = d0 - pre; if (d < 1 || d > 4) continue; let P = list.filter((c) => reaches(f, CARDS[c], d)); if (PT.feet && !P.length) P = list.filter((c) => reaches(f, CARDS[c], d - 1));
    if (pre === 1 && row !== 'close') out.push(L([], { pre: 1 }));
    const combos = []; for (const a of P) { combos.push([a]); for (const b of P) if (b !== a) { combos.push([a, b]); for (const c of P) if (c !== a && c !== b) combos.push([a, b, c]); } }
    for (const c of combos) for (const post of PT.feet ? [0] : [0, 1]) for (const guard of [0, 1]) for (const feint of [0, 1]) { const mv = Math.abs(pre) + post;
      if (mv > TUNE.moves || mv + c.length + guard > TUNE.seqMax || (guard && c.length > TUNE.guardP) || (feint && c.length < 2) || (post && pre < 0)) continue; out.push(L(c, { pre, post, guard, feint })); } }
  return out; }
const MENU = {}; export const menuOf = (id, row) => (MENU[id + row + PT.feet] ||= menu(id, row));
export const pick = (a, r) => a[Math.floor(r() * a.length)];
export function randomPlan(id, r) { const rows = {}; for (const row of ROWS) { const m = menuOf(id, row); rows[row] = { a: pick(m, r), b: r() < 0.5 ? pick(m, r) : null, def: pick(PT.bet ? DEFS5 : DEFS, r) }; } return { id, rows, when: pick(WHENS, r) }; }
export const planKey = (p) => JSON.stringify([ROWS.map((w) => [p.rows[w].a, p.rows[w].b, p.rows[w].def]), p.when]);
export function mutate(p, r) { const q = JSON.parse(JSON.stringify(p)), row = pick(ROWS, r), x = r(), R = q.rows[row];
  if (x < 0.4) R.a = pick(menuOf(p.id, row), r); else if (x < 0.55) R.b = r() < 0.3 ? null : pick(menuOf(p.id, row), r); else if (x < 0.8) R.def = pick(PT.bet ? DEFS5 : DEFS, r); else q.when = pick(WHENS, r);
  return q; }

// ---- making a lead legal where he stands: keep the punches, fix the feet, then drop extras, then shorten ----
const bpl = (pre, combo, post, guard, feint) => ({ step: pre[0] || 'none', combo, mv: [pre, ...combo.slice(1).map(() => []), ...(combo.length ? [post] : [])], guard, feint });
export function realize(G, k, t) { const d = dist(G), f = G.f[k];
  const pre0 = t.pre > 0 ? Array(t.pre).fill('in') : t.pre < 0 ? ['back'] : [], post0 = t.post ? ['back'] : [];
  if (!t.combo.length) { for (const pre of [pre0, pre0.slice(0, 1)]) { const p = { step: pre[0] || 'none', combo: [], mv: [pre] }; if (planLegal(G, p)) return p; } return { step: 'none', combo: [], mv: [[]] }; }
  const pres = [pre0]; for (const n of [1, 2]) { const p = Array(n).fill('in'); if (!pres.some((x) => x.join() === p.join())) pres.push(p); } pres.push([]);
  for (let n = t.combo.length; n > 0; n--) { const sets = [t.combo.slice(0, n)]; const fit = t.combo.filter((c) => f.list.includes(c)).slice(0, n); if (fit.join() !== sets[0].join()) sets.push(fit);
    for (const combo of sets) for (const pre of pres) for (const post of [post0, []]) for (const guard of [t.guard, 0]) for (const feint of [t.feint, 0]) { if (!combo.length) continue; const p = bpl(pre, combo, post, guard, feint); if (planLegal(G, p)) return p; } }
  return { step: 'none', combo: [], mv: [[]] }; }
// the lead kinds a when line, a call or a coach card asks for
const best = (G, k, d, by) => G.f[k].list.filter((c) => reaches(G.f[k], CARDS[c], d)).sort((x, y) => by(y) - by(x));
export function leadKind(G, k, kind) { const d = dist(G), f = G.f[k], ev = (c) => (dmgOf(f, CARDS[c]) * CARDS[c].hit) / 100;
  if (kind === 'finish') { const pre = Math.min(2, d - 1); return L(best(G, k, d - pre, ev).slice(0, 3), { pre }); }
  if (kind === 'body') { const pre = best(G, k, d, ev).length ? 0 : 1, at = d - pre, all = best(G, k, at, ev), b = all.filter((c) => CARDS[c].zone === 'body'), h = all.filter((c) => CARDS[c].zone === 'head'); return L([...b.slice(0, 2), ...h.slice(0, 1)], { pre }); }
  if (kind === 'safe') { const j = f.list.includes('stiff') ? 'stiff' : 'jab'; return L([j], { pre: reaches(f, CARDS[j], d) ? 0 : 1, post: 1 }); }
  if (kind === 'patient') { const pre = reaches(f, CARDS.jab, d) ? 0 : 1; return L(['jab', 'cross'], { pre, guard: 1 }); }
  if (kind === 'steal') { const pre = best(G, k, d, ev).length ? 0 : 1; return L(best(G, k, d - pre, (c) => CARDS[c].w * 10 + ev(c)).slice(0, 3), { pre }); }
  return L([]); }
export function ansKind(G, kind) { const A = answers(G), c0 = CARDS[G.cur.combo[0]], o = 1 - G.cur.k, f = G.f[o], find = (t, z) => A.find((a) => a.t === t && (!z || a.zone === z));
  const trade = () => A.filter((a) => a.t === 'trade').sort((x, y) => dmgOf(f, CARDS[y.id]) * CARDS[y.id].hit - dmgOf(f, CARDS[x.id]) * CARDS[x.id].hit)[0];
  const a = kind === 'block' ? find('block', c0.zone) : kind === 'high' ? find('block', 'head') : kind === 'low' ? find('block', 'body') : kind === 'slip' ? find('slip') : kind === 'roll' ? find('roll') : kind === 'read' ? (c0.line === 'straight' ? find('slip') : c0.line === 'hook' ? find('roll') : find('block', 'head'))
    : kind === 'back' ? find('back') || find('block', c0.zone) : kind === 'trade' ? trade() || find('block', c0.zone) : kind === 'clinch' ? find('clinch') || find('back') || find('block', c0.zone) : null;
  return a || find('block', c0.zone) || { t: 'none' }; }
const rightKind = (c) => (c.line === 'straight' ? 'read' : c.line === 'hook' ? 'read' : 'high');

// ---- a bout ----
export function newBout(a, b, seed, sides, opt = {}) { const G = newGame(a, b, seed);
  const P = { side: sides.map((s) => ({ ...s, skill: s.skill ?? PT.skill })), base: G.f.map((f) => f.a), reads: [0, 0], calls: [PT.calls, PT.calls], act: [null, null], ov: [null, null], mom: [0, 0], momN: [0, 0], cardsPlayed: [[], []],
    seen: [{}, {}], momR: [{}, {}], netR: [{}, {}], useB: [{}, {}], lrun: [0, 0], pile: [[], []], momK: [{}, {}], lostRow: [{}, {}], pressed: [0, 0], net: [{}, {}], run: [0, 0], runMax: [0, 0], won: [0, 0], exN: 0, snap: null, dec: [null, null], callsMade: [0, 0], readsMax: 0, ...opt };
  return { G, P, r: [rngOf(seed * 7 + 3), rngOf(seed * 11 + 5)], rd: rngOf(seed * 13 + 9) }; }
const snapOf = (G) => ({ st: G.f.map((f) => f.st), ex: G.ex, round: G.round, over: G.over, pts: [...G.pts], hurt: G.f.map((f) => hurtHead(f) || hurtBody(f)), kds: [...G.kds], broken: G.f.map((f) => f.broken), d: dist(G), lead: G.lead });
// what the follower decides for side k: the coach card, else the call, else the when line, else the plan's row
function sideNow(B, k) { const { G, P } = B, s = P.side[k], plan = s.plan, d = dist(G), me = G.f[k], him = G.f[1 - k];
  { const c = P.ov[k] && cardOf(P.ov[k].card); if (c && (c.lead || c.ans)) return { src: 'card', c }; }
  const w = plan.when, trig = w && ((w[0] === 'heHurt' && (hurtHead(him) || hurtBody(him))) || (w[0] === 'meHurt' && (hurtHead(me) || hurtBody(me))) || (w[0] === 'hePresses' && P.pressed[1 - k]));
  return { src: trig ? 'when' : 'plan', w: trig ? w : null, row: rowOf(d) }; }
const WHEN_DO = { finish: ['finish', 'trade'], body: ['body', null], clinch: ['safe', 'clinch'], back: ['safe', 'back'], cover: ['breath', 'high'], trade: [null, 'trade'] };
function chooseLeadP(B, k) { const { G, P } = B, s = P.side[k], r = B.r[k], now = sideNow(B, k), d = dist(G);
  if (r() >= (PT.follow || s.skill)) { const all = plansOf(G).filter((p) => plain(p) && p.combo.length >= 1 && p.combo.length <= 2 && !p.feint && !p.guard); P.dec[k] = 'imp'; return all.length ? pick(all, r) : { step: 'none', combo: [], mv: [[]] }; }
  if (now.src === 'card' && now.c.lead) { P.dec[k] = 'card'; return realize(G, k, leadKind(G, k, now.c.lead)); }
  if (now.w && WHEN_DO[now.w[1]][0]) { P.dec[k] = 'when'; return realize(G, k, leadKind(G, k, WHEN_DO[now.w[1]][0])); }
  P.dec[k] = 'plan'; const act = P.act[k];
  if (PT.feet) { const want = act ? act.to : INSTINCT[G.f[k].style] || 2, pre = d > want ? Math.min(2, d - want) : 0, rw = rowOf(d - pre), R = s.plan.rows[rw];   /* his instinct (or the call) moves the feet, the row throws */
    return realize(G, k, { ...(P.useB[k][rw] && R.b ? R.b : R.a), pre, post: d < want ? 1 : 0 }); }
  if (act && d > act.to) { const pre = Math.min(2, d - act.to), R = s.plan.rows[rowOf(d - pre)], t = { ...(P.useB[k][rowOf(d - pre)] && R.b ? R.b : R.a) }; t.pre = pre; t.post = 0; return realize(G, k, t); }
  const row = rowOf(d), R = s.plan.rows[row], t = { ...(P.useB[k][row] && R.b ? R.b : R.a) };
  if (act && d < act.to) { t.post = 1; if (t.pre > 0) t.pre = 0; }
  return realize(G, k, t); }
function chooseAnswerP(B, o) { const { G, P } = B, s = P.side[o], r = B.r[o], now = sideNow(B, o), d = dist(G), c0 = CARDS[G.cur.combo[0]];
  if (PT.ans) { const act = P.act[o]; let habit = (now.src === 'card' && now.c.ans) || (now.w && WHEN_DO[now.w[1]][1]) || betDef(s.plan.rows[rowOf(d)].def, rowOf(d));   /* round 2: he answers, the habit tilts */
    if (act && d < act.to) habit = 'back'; if ((PT.info || s.info) && P.side[1 - o].plan) habit = c0.zone === 'body' ? 'block' : rightKind(c0);
    if (habit === 'none') habit = null; if (r() < s.skill * (habit ? 1 - tiltOf(s.skill) : 1)) { P.dec[o] = 'look'; return chooseAnswer(G, r, 1); }
    P.dec[o] = 'habit'; if (habit) return ansKind(G, habit); const A = answers(G).filter((a) => a.t !== 'none'); return A.length ? pick(A, r) : { t: 'none' }; }
  if (r() >= s.skill) { P.dec[o] = 'imp'; const A = answers(G).filter((a) => a.t !== 'none'); return A.length ? pick(A, r) : { t: 'none' }; }
  if (now.src === 'card' && now.c.ans) { P.dec[o] = 'card'; return ansKind(G, now.c.ans); }
  if (now.w && WHEN_DO[now.w[1]][1]) { P.dec[o] = 'when'; return ansKind(G, WHEN_DO[now.w[1]][1]); }
  P.dec[o] = 'plan'; const key = c0.zone + ':' + c0.line, act = P.act[o];
  if (PT.defBot && !(act && d < act.to)) return chooseAnswer(G, r, 1);   /* defBot (variant): his answers are his own (fight4's look-ahead on the shown punch and the leader's habits); the plan keeps the leads, the when line and the calls */
  if ((P.seen[o][key] || 0) >= PT.free && r() < PT.adapt) return ansKind(G, c0.zone === 'body' ? 'block' : rightKind(c0));   /* he has seen this opener twice this round: he adjusts */
  let def = s.plan.rows[rowOf(d)].def; if (act && d < act.to) def = 'back'; else if (act && d > act.to && def === 'back') def = 'block';
  return ansKind(G, def); }
function chooseReactP(B, w) { const { G, P } = B, W = G.win, o = W.opts, f = G.f[w], now = sideNow(B, w), find = (t) => o.find((x) => x.t === t), want = now.src === 'card' ? now.c.ans : now.w ? WHEN_DO[now.w[1]][1] : null;
  if (W.kind === 'counter') return o[0].t === 'counter' && f.st - CARDS[o[0].id].cost >= 1 ? o[0] : o[o.length - 1];
  if (W.kind === 'hurt') return (want === 'clinch' && find('clinch')) || (want === 'trade' && find('fire')) || find('cover') || find('clinch') || o[o.length - 1];
  return (want === 'trade' || (now.w && now.w[1] === 'finish')) && o[0].t === 'press' ? o[0] : o[0].t === 'press' && f.st - CARDS[o[0].id].cost - TUNE.pressCost >= 2 ? o[0] : o[o.length - 1]; }

// after each exchange: reads, runs, the leader's row lines, calls, the big moments
function boundary(B, hooks) { const { G, P } = B, S = P.snap; if (!S) { P.snap = snapOf(G); return; } if (S.ex === G.ex && S.round === G.round && S.over === G.over) return;   /* nothing played since (a fork's first step): no second bookkeeping */
  const dp = [G.pts[0] - S.pts[0], G.pts[1] - S.pts[1]], win = dp[0] === dp[1] ? -1 : dp[0] > dp[1] ? 0 : 1, row = rowOf(S.d); P.exN++;
  for (const i of [0, 1]) { const net = dp[i] - dp[1 - i]; P.net[i][row] = (P.net[i][row] || 0) + net; P.netR[i][row] = (P.netR[i][row] || 0) + net;
    if (win === i) { P.won[i]++; P.run[i]++; P.runMax[i] = Math.max(P.runMax[i], P.run[i]); P.lrun[i] = 0; } else if (win >= 0) { P.run[i] = 0; P.lrun[i]++; }
    if (PT.coach && P.ov[i] && COACH2[P.ov[i].card].stEx) G.f[i].st = Math.min(G.f[i].stMax, G.f[i].st + CC.stEx);
    if (PT.reads && P.dec[i] === 'plan' && P.side[i].plan) { if (win === i) P.reads[i] = Math.min(PT.maxReads, P.reads[i] + 1); else if (win === 1 - i) P.reads[i] = Math.max(-PT.maxReads, P.reads[i] - 1); }
    if (S.lead === i && P.side[i].plan && P.dec[i] === 'plan') { const lr = P.lostRow[i]; lr[row] = win === 1 - i ? (lr[row] || 0) + 1 : 0; if (lr[row] >= PT.lostSwitch && P.side[i].plan.rows[row].b) { P.useB[i][row] = !P.useB[i][row]; lr[row] = 0; } }
    if (P.ov[i] && --P.ov[i].left <= 0) P.ov[i] = null; if (P.act[i] && --P.act[i].left <= 0) P.act[i] = null; }
  P.readsMax = Math.max(P.readsMax, Math.abs(P.reads[0]), Math.abs(P.reads[1]));
  if (G.round !== S.round) { P.reads = [0, 0]; P.calls = [PT.calls, PT.calls]; P.act = [null, null]; P.mom = [0, 0]; P.momR = [{}, {}]; P.netR = [{}, {}]; P.seen = [{}, {}]; if (!PT.coach) P.ov = [null, null]; }   /* a coach card runs on into the next round when fewer than cardMin exchanges were left */
  setAttrs(B);
  P.dec = [null, null];
  if (!G.over) { const N = snapOf(G); P.snap = N;   /* set before the hooks: a look-ahead forked inside a hook starts on a counted exchange */
    for (const i of [0, 1]) if (P.side[i].plan && PT.calls && P.calls[i] > 0 && !P.act[i]) { const cb = hooks.call || autoCall, to = cb(B, i); if (to) { P.act[i] = { to, left: PT.callLen }; P.calls[i]--; P.callsMade[i]++; } }
    if (PT.moments) for (const i of [0, 1]) { if (!P.side[i].plan || P.mom[i] >= PT.momCap) continue; let kind = null;
      if (G.kds[1 - i] > S.kds[1 - i] || (N.hurt[1 - i] && !S.hurt[1 - i]) || (N.broken[1 - i] && !S.broken[1 - i])) kind = 'off';
      if (G.kds[i] > S.kds[i] || (N.hurt[i] && !S.hurt[i]) || (N.broken[i] && !S.broken[i])) kind = 'def';
      if (!kind && G.ex === TUNE.exch - 1 && Math.abs(G.roundDealt[0] - G.roundDealt[1]) <= 2) kind = 'last';
      if (PT.coach && !kind) { const me = G.f[i]; if (P.run[i] === 3) kind = 'off'; else if (P.lrun[i] === 3 || (PT.gassed && me.st <= TUNE.tired && S.st && S.st[i] > TUNE.tired)) kind = 'def'; }
      if (kind && ((kind === 'off' && PT.momAtk && (P.momR[i].off || 0) >= PT.momAtk) || (kind === 'def' && PT.momDef && (P.momR[i].def || 0) >= PT.momDef))) kind = null;
      if (kind) P.momR[i][kind] = (P.momR[i][kind] || 0) + 1;   /* round 2: a run of three won / lost, or he gasses */
      if (kind && PT.coach) { const deck = P.side[i].deck || (PT.deckX === 13 ? DECK13 : PT.deckX === 8 ? DECK8 : DECK), pile = P.pile[i], hand = []; while (hand.length < Math.min(PT.hand, deck.length)) { if (!pile.length) pile.push(...deck.filter((c) => !hand.includes(c)).sort(() => B.rd() - 0.5)); const c = pile.pop(); if (!hand.includes(c)) hand.push(c); }
        const cb = (hooks.moment && hooks.moment[i]) || randomCard, card = cb(B, i, kind, hand); P.mom[i]++; P.momN[i]++; P.momK[i][kind] = (P.momK[i][kind] || 0) + 1; if (card) { playCard(B, i, card); P.cardsPlayed[i].push(kind + ':' + card); } continue; }
      if (kind) { const deck = coachOf(kind), hand = []; const rr = B.rd; while (hand.length < Math.min(PT.hand, deck.length)) { const c = pick(deck, rr); if (!hand.includes(c)) hand.push(c); }
        const cb = (hooks.moment && hooks.moment[i]) || randomCard, card = cb(B, i, kind, hand); P.mom[i]++; P.momN[i]++; if (card) { P.ov[i] = { card, left: PT.cardLen || COACH[card].len }; P.cardsPlayed[i].push(kind + ':' + card); } } }
    P.snap = N; } }
export const randomCard = (B, i, kind, hand) => pick(hand, B.rd);
// the corner's distance call (the measuring policy): to the range where his plan has scored best, once the range he is at is losing
export function autoCall(B, i) { const { G, P } = B, d = dist(G), here = rowOf(d), net = P.net[i]; if ((net[here] ?? 0) >= 0) return null;
  let bestR = null; for (const row of ROWS) if (row !== here && net[row] !== undefined && net[row] > (net[here] ?? 0) + 2 && (!bestR || net[row] > net[bestR])) bestR = row;
  return bestR ? ROW_D[bestR] : null; }
// ---- ROUND 3: three rules of thumb a player can follow from what the page shows (his instinct's range, where he scored this round, the other man's range) ----
const instRow = (G, k) => rowOf(INSTINCT[G.f[k].style] || 2);
export const THUMB = {
  mine: (B, i) => { const { G, P } = B, here = rowOf(dist(G)), want = instRow(G, i); return here !== want && (P.netR[i][here] ?? 0) < 0 ? ROW_D[want] : null; },
  scored: (B, i) => { const { G, P } = B, here = rowOf(dist(G)), net = P.netR[i]; if ((net[here] ?? 0) >= 0) return null; let b = null; for (const row of ROWS) if (row !== here && (net[row] ?? 0) > 0 && (!b || net[row] > net[b])) b = row; return b ? ROW_D[b] : null; },
  deny: (B, i) => { const { G, P } = B, here = rowOf(dist(G)), his = instRow(G, 1 - i), mine = instRow(G, i); if (here !== his || (P.netR[i][here] ?? 0) > 0) return null;
    const to = his === 'close' ? 'long' : his === 'long' ? 'close' : mine !== 'mid' ? mine : 'long'; return ROW_D[to]; },
};
// odds: the page shows what one exchange is worth at each range (6 forks a range, the fight moved there); losing here this round -> call the best
THUMB.odds = (B, i) => { const { G, P } = B, here = rowOf(dist(G)); if ((P.netR[i][here] ?? 0) >= 0) return null; const val = {};
  for (const row of ROWS) { let v = 0; for (let q = 0; q < 6; q++) { const F = forkBout(B, G.rolls * 17 + q * 101 + ROW_D[row]), ex0 = F.G.ex, r0 = F.G.round, p0 = [...F.G.pts]; F.G.x = [F.G.x[0], F.G.x[0] + ROW_D[row]]; F.P.mom = [99, 99]; F.P.calls = [0, 0];
      let g = 0; while (!F.G.over && F.G.ex === ex0 && F.G.round === r0 && g++ < 60) stepBout(F, {}); v += (F.G.pts[i] - p0[i]) - (F.G.pts[1 - i] - p0[1 - i]); } val[row] = v / 6; }
  let b = here; for (const row of ROWS) if (val[row] > val[b] + 0.5) b = row; return b === here ? null : ROW_D[b]; };
export function stepBout(B, hooks = {}) { const { G, P } = B;
  if (G.phase === 'lead') { boundary(B, hooks); if (G.over || G.phase !== 'lead') return; const k = G.lead, s = P.side[k]; let p;
    if (s.bot) { p = s.bot.lead(G, B.r[k]); P.dec[k] = 'bot'; } else { p = chooseLeadP(B, k); }
    P.pressed[k] = p.mv && p.mv[0].includes('in') ? 1 : 0; setLead(G, p); if (P.dec[1 - k] === null) P.dec[1 - k] = 'none'; return; }
  if (G.phase === 'answer') { const o = 1 - G.cur.k, s = P.side[o]; const key = CARDS[G.cur.combo[0]].zone + ':' + CARDS[G.cur.combo[0]].line;
    const a = s.bot ? s.bot.answer(G, B.r[o]) : chooseAnswerP(B, o); if (s.bot) P.dec[o] = 'bot'; P.seen[o][key] = (P.seen[o][key] || 0) + 1; setAnswer(G, a); return; }
  if (G.phase === 'react') { const w = G.win.who, s = P.side[w]; react(G, s.bot ? s.bot.react(G, B.r[w]) : chooseReactP(B, w)); return; }
  throw new Error('plan4: stuck in phase ' + G.phase); }
export function playBout(B, hooks = {}) { let n = 0; while (!B.G.over && n++ < 4000) stepBout(B, hooks); if (!B.G.over) throw new Error('plan4: bout did not end'); boundary(B, hooks); return B; }
// a fork of a bout for a look-ahead: fight4 state through cloneG (sim: habits and log untouched), the plan state copied
export function forkBout(B, seed) { const G = cloneG(B.G, seed), P = JSON.parse(JSON.stringify({ ...B.P, side: null, base: null })); P.side = B.P.side; P.base = B.P.base;
  return { G, P, r: [rngOf(seed * 3 + 1), rngOf(seed * 5 + 2)], rd: rngOf(seed * 7 + 5) }; }
// ---- THE FIELD: plans a coach would write for each style (the sensible opponents every measurement plays against) ----
const R = (a, def, b = null) => ({ a, b, def });
export const FIELD = {
  silk: [
    { id: 'silk', n: 'Jab and move', rows: { long: R(L(['stiff', 'cross']), 'block'), mid: R(L(['jab', 'cross'], { post: 1 }), 'read'), close: R(L(['jab'], { post: 1 }), 'clinch') }, when: ['hePresses', 'back'] },
    { id: 'silk', n: 'Sharp shooter', rows: { long: R(L(['stiff', 'cross'], { guard: 1 }), 'read'), mid: R(L(['jab', 'check']), 'read'), close: R(L(['check', 'hook'], { post: 1 }), 'block') }, when: ['heHurt', 'finish'] },
    { id: 'silk', n: 'Body and out', rows: { long: R(L(['bjab', 'jab']), 'block'), mid: R(L(['bjab', 'cross'], { post: 1 }), 'block'), close: R(L(['hook', 'bjab'], { post: 1 }), 'block') }, when: ['meHurt', 'clinch'] },
  ],
  iron: [
    { id: 'iron', n: 'Walk him down', rows: { long: R(L(['jab', 'cross'], { pre: 1 }), 'block'), mid: R(L(['hook', 'bhook'], { pre: 1 }), 'block'), close: R(L(['bhook', 'hook', 'upper']), 'trade') }, when: ['heHurt', 'finish'] },
    { id: 'iron', n: 'Overhand bomber', rows: { long: R(L(['jab', 'over'], { pre: 1 }), 'high'), mid: R(L(['jab', 'over']), 'trade'), close: R(L(['upper', 'hook']), 'trade') }, when: ['hePresses', 'trade'] },
    { id: 'iron', n: 'Body digger', rows: { long: R(L(['bjab', 'cross'], { pre: 1 }), 'block'), mid: R(L(['bhook', 'hook'], { pre: 1 }), 'block'), close: R(L(['bhook', 'upper'], { guard: 1 }), 'block') }, when: ['meHurt', 'clinch'] },
  ],
  ghost: [
    { id: 'ghost', n: 'Make him lead', rows: { long: R(L([]), 'read'), mid: R(L(['jab'], { post: 1 }), 'read'), close: R(L(['rhook', 'hook']), 'read') }, when: ['heHurt', 'finish'] },
    { id: 'ghost', n: 'Counter and step', rows: { long: R(L(['jab'], { pre: 1 }), 'read'), mid: R(L(['jab', 'cross'], { guard: 1 }), 'block'), close: R(L(['hook', 'rhook'], { post: 1 }), 'read') }, when: ['hePresses', 'back'] },
    { id: 'ghost', n: 'Body counter', rows: { long: R(L(['bjab'], { pre: 1 }), 'block'), mid: R(L(['bjab', 'cross']), 'read'), close: R(L(['bhook', 'rhook']), 'clinch') }, when: ['meHurt', 'clinch'] },
  ],
};
export const winOf = (G, k) => (G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0);
// ---- ROUND 4 (PLANWATCH4): THE SCOUTING FIELD over a career. scout 1: every AI corner reads the player's last scoutN bouts (each read
// right with chance scoutS, else it sees one of his plans at random) and writes the plan of its style that beats that report best (a table of
// real bouts, T[my plan][his plan] = my win chance); with no report (or scout 0, or before bout scoutFrom) it writes its best plan in general
// (the climbed meta's answer to all of mine). Cap: the scout reads at most scoutN bouts; the answer is one plan a bout.
// scoutBlind: what a corner writes when it has no report - 'best' = its best plan in general (the climbed meta knows the player's plans), 'random' =
// any plan of its camp (the round-3 field: a corner that does not know him; round 3's "a repeated plan loses 17 once scouted" was against this one)
export const ROUND4 = { scout: 1, scoutN: 3, scoutS: 0.8, scoutFrom: 0, scoutBlind: 'best' };
Object.assign(PT, { scout: 0, scoutN: 3, scoutS: 0.8, scoutFrom: 0, scoutBlind: 'best' });
// his best plan in general: the column with the lowest sum over 'rows' (my plans he expects; default all)
export function generalPick(T, rows) { const A = rows || T.map((_, a) => a); let b0 = 0, v0 = Infinity; for (let b = 0; b < T[0].length; b++) { const v = A.reduce((t, a) => t + T[a][b], 0); if (v < v0 - 1e-12) { v0 = v; b0 = b; } } return b0; }
// what a scouting corner writes against the report (my plan indices, last first or last; only the last scoutN are read)
export function scoutPick(T, report, r, opt = {}) { const N = opt.n ?? PT.scoutN, S = opt.s ?? PT.scoutS, nMine = opt.nMine ?? T.length, rep = N > 0 ? report.slice(-N) : [];
  if (!rep.length) return generalPick(T, opt.rows); const seen = rep.map((a) => (r() < S ? a : Math.floor(r() * nMine)));
  let b0 = 0, v0 = Infinity; for (let b = 0; b < T[0].length; b++) { const v = seen.reduce((t, a) => t + T[a][b], 0); if (v < v0 - 1e-12) { v0 = v; b0 = b; } } return b0; }
// one career: L bouts, opponents' styles in 'styles' (one a bout), Ts[style] = the table v that style, pick(i, style, hist) = my plan index;
// hist = [{a, vs, b}] so far. Returns my mean win chance (all bouts, and from bout 'from' on) and the bouts.
export function careerRun({ styles, Ts, Te, pick, r, gen = {}, scout = PT.scout, n, s, from = PT.scoutFrom, nMine, blind = PT.scoutBlind }) {   /* Te: the table that scores the bouts (fresh seeds; default Ts) */ const hist = []; let w = 0, w2 = 0, m2 = 0;
  for (let i = 0; i < styles.length; i++) { const vs = styles[i], T = Ts[vs], a = pick(i, vs, hist);
    const blindPick = () => (blind === 'random' ? Math.floor(r() * T[0].length) : generalPick(T, gen[vs])), rep = (n ?? PT.scoutN) > 0 ? hist.slice(-(n ?? PT.scoutN)) : [];
    const b = scout && i >= from && rep.length ? scoutPick(T, hist.map((h) => h.a), r, { n, s, nMine, rows: gen[vs] }) : blindPick();
    const x = (Te || Ts)[vs][a][b]; w += x; if (i >= 3) { w2 += x; m2++; } hist.push({ a, vs, b, x }); }
  return { w: w / styles.length, w4: m2 ? w2 / m2 : NaN, hist }; }

// ---- ROUND 5 (PLANWATCH5): THE HABIT IS A BET. bet 1: a row's defence is a drilled reflex he commits to before the punch comes - Block low,
// Block high, Slip (right v straights, he moves into a hook), Roll (right v hooks, he moves into a straight), Step back, Fire back, Tie him up.
// "Block where it goes" and "Slip straights, roll hooks" read the shown punch, so they were right against every plan: under bet they are gone
// from the menu, and an old plan's reading row is played as the commonest guess (block -> Block high; read -> Slip, Roll at Close).
// So a row written against one plan's openers (Block low at Close v a body digger) is wrong against another's (a head hunter): an answer plan
// is a bet. His own look-ahead (skill x (1 - tilt) of his answers) still reads the punch: the bet weighs most for a green fighter.
// PLANWATCH6: the tilt line is pinned here (round 3's: 0.6 at skill 0.5, 0.35 at 0.75, 0.2 at 0.9). Measured under round 5 (docs/PLANWATCH6_RESULT.md):
// a veteran's tilt under 0.2 lifts his plan premium (0.05: 20 v 6); a novice's tilt 0.4..0.85 moves it less than the instrument's noise.
export const ROUND5 = { bet: 1, tilt: 0.2, tiltK: 1 };
PT.bet = 0;
export const DEFS5 = ['low', 'high', 'slip', 'roll', 'back', 'trade', 'clinch'];
Object.assign(DEF_N, { low: 'Block low', slip: 'Slip', roll: 'Roll' });
export const betDef = (def, row) => (!PT.bet ? def : def === 'block' ? 'high' : def === 'read' ? (row === 'close' ? 'roll' : 'slip') : def);
// THE ANSWER PLAN (round 5): a scout who has read a plan writes his camp's plan against it - each row's habit bets on what the read row opens
// with (a body punch -> Block low; a straight to the head -> Slip; a hook to the head -> Roll), and each row's lead opens where the read row's
// habit leaves a hole (v Block low a head punch first, v Block high a body punch, v Slip a hook, v Roll a straight) when his lead holds such a
// punch (the same punches, only their order changes, and only into a lead the menu offers). Right v the plan read, wrong v a plan that opens
// elsewhere: the scout's answer is a bet.
export const betAgainst = (id) => { const c = CARDS[id]; return c.zone === 'body' ? 'low' : c.line === 'hook' ? 'roll' : 'slip'; };
export const HOLE = { low: (c) => c.zone === 'head', high: (c) => c.zone === 'body', slip: (c) => c.line === 'hook', roll: (c) => c.line === 'straight' };
const leadKey = (t) => JSON.stringify([t.pre || 0, t.combo, t.post || 0, t.guard || 0, t.feint || 0]);
export function answerPlan(base, read) { const q = JSON.parse(JSON.stringify(base)); q.tag = (base.tag || base.n || base.id) + ' answers ' + (read.tag || read.n || read.id);
  for (const row of ROWS) { const R = q.rows[row], M = read.rows[row], op = M.a && M.a.combo[0]; if (op) R.def = betAgainst(op);
    const hole = HOLE[betDef(M.def, row)], menu = hole && new Set(menuOf(base.id, row).map(leadKey));
    if (hole) for (const k of ['a', 'b']) { const t = R[k]; if (!t || t.combo.length < 2) continue; const i = t.combo.findIndex((c) => hole(CARDS[c])); if (i <= 0) continue;
      const u = { ...t, combo: [t.combo[i], ...t.combo.filter((_, j) => j !== i)] }; if (menu.has(leadKey(u))) R[k] = u; } }
  return q; }
