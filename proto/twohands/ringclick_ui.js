// RINGCLICK1 (S603) - the click-the-men fight page's MODEL: the ring rules that passed (RING2D2 slotsAfj: John's numbers,
// slots + angle, the spot tax 0, the back price 0.4) driven by clicks. No DOM here: ringclick.html draws it, and
// tools/ringclick_check.mjs plays a whole bout through these same functions in Node. Rules files are read only.
import { CARDS, TUNE, odds, rngOf, hurtHead, hurtBody } from './core/fight4_rules.mjs';
import { setRT, RT, newGame, planWhy, setLead, setAnswer, react, answers, fallOffFor, anglePen, timeOf, stepTimeOf, RPOOL } from './core/ring2d_rules.mjs';
import { makeWalker, distCM, tileD, angleOf, updateShim, roped, PX, PY } from './core/ring2d_geom.mjs';
import { HOUSE } from './core/ring2d_bots.mjs';
import { stepLenFor } from './core/ring2d_rules.mjs';

export const ARM = { nums: 'john', turnMode: 'slots', spotOn: 1, spotTax: 0, backSurcharge: 0.4 };   /* RING2D2's slotsAfj arm */
setRT(ARM);
export const ME = 0, HIM = 1;
export const YOU = { n: 'Danny Okafor', id: 'you', style: 'counter', a: { power: 6, speed: 6, timing: 7, defence: 6, chin: 6, body: 6, cardio: 7 } };
export const FOES = { outboxer: 'Outboxer (stays long)', chaser: 'Chaser (walks you down)', reader: 'Reader (counters)' };
export const STEP_N = { in: 'Step in', back: 'Step back', sideL: 'Step left', sideR: 'Step right', circle: 'Circle off' };
export const LIGHT = RT.light;   /* ms of one light action (the jab) */
export const S = { G: null, strip: [], guard: 0, pick: null, ans: null, log: [], seen: 0, foe: 'outboxer', r: null, msg: '', last: null };

export function newBout(foe = 'outboxer', seed = Date.now() % 1e9) {
  setRT(ARM); S.foe = foe; S.G = newGame(YOU, foe, seed, { angle: 1 }); S.r = rngOf(seed * 7 + 3);
  S.strip = []; S.guard = 0; S.pick = null; S.ans = null; S.seen = 0; S.msg = ''; S.last = null; return S; }
export const bot = () => HOUSE[S.G.f[HIM].id];
export const myLead = () => S.G.phase === 'lead' && S.G.lead === ME;
export const hisLead = () => S.G.phase === 'answer' && S.G.cur && S.G.cur.k === HIM;
export const myReact = () => S.G.phase === 'react' && S.G.win && S.G.win.who === ME;

// THE STRIP -> THE ENGINE'S PLAN. The strip is literal order: punches, and steps anywhere among them.
export function planOf(strip = S.strip, guard = S.guard) { const combo = [], mv = [[]];
  for (const it of strip) { if (it.t === 'punch') { combo.push(it.id); mv.push([]); } else mv[mv.length - 1].push(it.st); }
  const p = { step: mv[0][0] || 'none', combo, mv }; if (guard && combo.length) p.guard = 1; return p; }
export const whyNot = (strip = S.strip, guard = S.guard) => planWhy(S.G, planOf(strip, guard));

// WHERE HE STANDS AT EACH BEAT, and the engine's own odds of each punch from there (fall-off, angle, guard, jab set-up).
export function walk(strip = S.strip, guard = S.guard) { const G = S.G, w = makeWalker(G, ME, RT.turnFrac, stepLenFor(G, ME)), out = []; let bad = '';
  let prevJab = 0, bodyHit = 0, first = 1;
  for (const it of strip) {
    if (it.t === 'step') { const e = bad ? 'x' : w.step(it.st, false); if (e && !bad) bad = e; out.push({ ...it, err: e || '', d: distCM(w.mini) }); continue; }
    const m = w.mini, c = { ...G, x: [0, 0, m.x[2], m.x[3], m.x[4], m.x[5], m.x[6], m.x[7]], f: G.f, cur: guard ? { k: ME, guard: 1 } : null }; updateShim(c);
    out.push({ ...it, ...oddsAt(c, it.id, { first, prevJab, bodyHit }) }); first = 0; prevJab = CARDS[it.id].jab ? 1 : 0; if (CARDS[it.id].zone === 'body') bodyHit = 1; }
  return { beats: out, bad, end: { x: w.mini.x.slice(2, 8), d: distCM(w.mini) } }; }
export function oddsAt(c, id, ctx = {}) { const d = distCM(c), od = odds(c, ME, id, { def: { t: 'none' }, ...ctx });
  if (!od.reach) return { id, reach: 0, hit: 0, dmg: 0, crit: 0, d, spot: 0, why: d > 150 ? 'too far' : 'too close' };
  const spot = fallOffFor(S.G, ME, d, id), ang = S.G.angOn ? anglePen(c, ME, CARDS[id]) : 0;
  const hit = Math.max(5, Math.round(Math.max(5, od.hit - ang) * spot)), crit = Math.min(od.crit, hit);
  return { id, reach: 1, hit, dmg: od.dmg, crit, critDmg: od.critDmg, ev: ((hit - crit) * od.dmg + crit * od.critDmg) / 100, d, spot, ang }; }
const reasonOf = (o, best) => { if (!o.reach) return o.why; if (o.ang) return 'rear hand out of line';
  if (o.spot < 1) return o.d > spotOfCm(o.id) ? 'too far for it: step in' : 'too close for it: step back'; if (CARDS[o.id].w >= 3) return 'slow: he sees it coming';
  return o === best ? 'best at this distance' : 'in its sweet spot'; };
const spotOfCm = (id) => { const t = RT.toe[id]; return t ? t[0] + RT.toeConv : 120; };

// A CLICK ON HIM (head / body): every punch of your hand to that zone that reaches from where you will stand.
export function options(zone, at = S.strip.length, base = S.strip) { const f = S.G.f[ME], used = new Set(base.filter((x) => x.t === 'punch').map((x) => x.id)), out = [];
  for (const id of f.list) { const C = CARDS[id]; if (C.zone !== zone || C.kb || (used.has(id) && base[at]?.id !== id)) continue;
    const strip = [...base]; strip.splice(at, base[at]?.t === 'punch' && base[at].zone === zone ? 1 : 0, { t: 'punch', id, zone });
    const w = walk(strip), b = w.beats[at] || {}; const why = whyNot(strip);
    out.push({ id, n: C.n, hit: b.hit || 0, dmg: b.dmg || 0, ev: b.ev || 0, reach: b.reach || 0, d: b.d, spot: b.spot, ang: b.ang, legal: !why, err: why, ms: Math.round(timeOf(id) * LIGHT) }); }
  const firstPunch = !base.slice(0, at).some((x) => x.t === 'punch');
  out.sort((a, b) => (b.legal - a.legal) || (firstPunch ? (b.hit - a.hit) || (b.ev - a.ev) : (b.ev - a.ev) || (b.hit - a.hit)));
  for (const o of out) o.why = o.legal ? reasonOf(o, out[0]) : o.err; return out; }
export function clickHim(zone) { if (hisLead()) return answerTrade(zone); if (!myLead()) return no('not your turn');
  const o = options(zone).filter((x) => x.legal); if (!o.length) return no(whyNot([...S.strip, { t: 'punch', id: S.G.f[ME].list.find((id) => CARDS[id].zone === zone), zone }]) || 'no punch reaches his ' + zone);
  S.strip.push({ t: 'punch', id: o[0].id, zone, sug: S.strip.some((x) => x.t === 'punch') ? 'follows best' : 'most likely to land' }); S.msg = ''; return o[0]; }
export function swapSlot(i, id) { const it = S.strip[i]; if (!it || it.t !== 'punch') return no('not a punch slot');
  const nxt = [...S.strip]; nxt[i] = { t: 'punch', id, zone: CARDS[id].zone }; const why = whyNot(nxt); if (why) return no(why); S.strip = nxt; S.pick = null; return id; }
export function addCard(id) { const zone = CARDS[id].zone, nxt = [...S.strip, { t: 'punch', id, zone }], why = whyNot(nxt); if (!myLead()) return no('not your turn'); if (why) return no(why); S.strip = nxt; return id; }
export const removeSlot = (i) => { S.strip.splice(i, 1); S.pick = null; return S.strip; };
// A CLICK ON THE FLOOR: a step. dir in / back / sideL / sideR (the page reads it from where the click fell).
// A step goes before the slot you have selected (so the punches after it move with you), else at the end.
export const withStep = (dir, at = S.pick ?? S.strip.length) => { const nxt = [...S.strip]; nxt.splice(at, 0, { t: 'step', st: dir }); return nxt; };
export function previewStep(dir) { if (!myLead()) return null; const nxt = withStep(dir), w = walk(nxt), at = S.pick ?? S.strip.length;
  const map = w.beats.filter((_, i) => i !== at), best = w.bad ? null : options('head', nxt.length, nxt).find((o) => o.legal); return { beats: map, bad: w.bad, d: w.end.d, best }; }
export function clickFloor(dir) { if (hisLead()) return dir === 'back' ? pickAnswer({ t: 'back' }) : no('only a step back answers his lead');
  if (!myLead()) return no('not your turn'); const nxt = withStep(dir), why = whyNot(nxt);
  const w = walk(nxt); if (w.bad) return no(w.bad); if (why && !/punches at most|nothing|not a legal/.test(why) && !(nxt.every((x) => x.t === 'step'))) return no(why);
  if (nxt.filter((x) => x.t === 'step').length > TUNE.moves) return no(TUNE.moves + ' steps at most'); S.strip = nxt; S.pick = null; S.msg = ''; return dir; }
// A CLICK ON YOUR OWN MAN: on his lead head = block high, body = block low; on yours = the guard up while you punch.
export function clickSelf(zone) { if (hisLead()) return pickAnswer({ t: 'block', zone });
  if (!myLead()) return no('not your turn'); if (S.guard) { S.guard = 0; return 'guard off'; }
  if (!S.strip.some((x) => x.t === 'punch')) return no('the guard rides a punch: click him first'); const why = whyNot(S.strip, 1); if (why) return no(why); S.guard = 1; return 'guard up'; }
export function button(t) { if (hisLead()) return pickAnswer({ t }); return no(t[0].toUpperCase() + t.slice(1) + ' answers his punches: use it on his turn'); }
const no = (m) => { S.msg = m; return null; };

// PLAY TURN: your strip goes to the engine, the house bot answers and reacts; the exchange runs to its end or to your window.
export function playTurn() { if (!myLead()) return no('not your turn'); const p = planOf(), why = planWhy(S.G, p);
  if (why && !(why === 'not a legal combination')) return no(why);
  const mark = S.G.log.length; setLead(S.G, p); S.strip = []; S.guard = 0; S.pick = null; runBot(); S.last = S.G.log.slice(mark); return S.last; }
// HIS TURN: the house bot lays out his combination; the page shows it (fight4's way: the whole strip, steps and all).
export function hisTurn() { if (S.G.phase !== 'lead' || S.G.lead !== HIM) return null; const mark = S.G.log.length; setLead(S.G, bot().lead(S.G, S.r)); runBot(); S.last = S.G.log.slice(mark); return S.G.cur; }
export function answerOptions() { const G = S.G, cur = G.cur; if (!hisLead()) return [];
  const left = cur.combo.slice(cur.i), k = cur.k, out = [];
  for (const a of answers(G)) { let take = 0, stopped = 0;
    for (let j = 0; j < left.length; j++) { const od = odds(G, k, left[j], { def: a, first: cur.i + j === 0 }); if (!od.reach) continue;
      const sp = fallOffFor(G, k, distCM(G), left[j]), ev = ((od.hit - od.crit) * od.dmg + od.crit * od.critDmg) / 100 * sp; take += ev * (1 - od.stop / 100); if (!j) stopped = od.stop; }
    out.push({ ...a, take: Math.round(take * 10) / 10, stop: stopped, label: ansName(a) }); }
  return out; }
export const ansName = (a) => (a.t === 'block' ? (a.zone === 'head' ? 'Guard high' : 'Guard low') : a.t === 'trade' ? 'Trade: ' + CARDS[a.id].n : a.t === 'none' ? 'Take it' : a.t === 'back' ? 'Step back' : a.t[0].toUpperCase() + a.t.slice(1));
export function pickAnswer(a) { const o = answerOptions().find((x) => x.t === a.t && (x.zone || '') === (a.zone || '') && (x.id || '') === (a.id || ''));
  if (!o) return no(a.t === 'back' ? 'no room behind you' : ansName(a) + ' is not open now'); S.ans = o; S.msg = ''; return o; }
function answerTrade(zone) { const o = answerOptions().filter((x) => x.t === 'trade' && CARDS[x.id].zone === zone).sort((a, b) => a.take - b.take);
  if (!o.length) return no('nothing of yours reaches his ' + zone + ' now'); S.ans = o[0]; return o[0]; }
export function playAnswer() { if (!hisLead()) return no('not his turn'); const a = S.ans || answerOptions()[0]; const mark = S.G.log.length;
  setAnswer(S.G, a); S.ans = null; runBot(); S.last = (S.last || []).concat(S.G.log.slice(mark)); return S.last; }
// THE WINDOWS (counter / hurt / press): his are the bot's, yours open a panel. The rest runs to the end of the exchange.
export function reactOptions() { if (!myReact()) return []; const G = S.G;
  return G.win.opts.map((c) => { let hit = null, dmg = null;
    if (c.id) { const od = odds(G, ME, c.id, { def: { t: 'none' }, counter: c.t === 'counter', press: c.t === 'press' }); hit = od.reach ? Math.round(od.hit * fallOffFor(G, ME, distCM(G), c.id)) : 0; dmg = od.dmg; }
    return { ...c, hit, dmg, label: reactName(c) }; }); }
export const reactName = (c) => ({ counter: 'Counter: ', fire: 'Fire back: ', press: 'Press: ' }[c.t] || '') + (c.id ? CARDS[c.id].n : { stay: 'Stay home', keep: 'Keep going', cover: 'Cover up', clinch: 'Clinch', bank: 'Catch a breath' }[c.t] || c.t);
export function pickReact(c) { const mark = S.G.log.length; react(S.G, c); runBot(); S.last = (S.last || []).concat(S.G.log.slice(mark)); return S.last; }
export function runBot() { const G = S.G; let n = 0;
  while (!G.over && n++ < 200) {
    if (G.phase === 'answer' && G.cur.k === ME) setAnswer(G, bot().answer(G, S.r));
    else if (G.phase === 'react' && G.win.who === HIM) react(G, bot().react(G, S.r));
    else break; }
  return G.phase; }
export const timeOfStrip = (strip = S.strip) => strip.map((x) => ({ n: x.t === 'punch' ? CARDS[x.id].n : STEP_N[x.st], ms: Math.round((x.t === 'punch' ? timeOf(x.id) : stepTimeOf(x.st)) * LIGHT) }));
// HIS STRIP, as the answerer sees it: every step and punch he laid out, each punch's odds on you if you take it.
export function hisStrip() { const G = S.G, cur = G.cur; if (!cur || cur.k !== HIM) return []; const out = [];
  cur.mv.forEach((m, g) => { for (const st of m) out.push({ t: 'step', st, done: g < cur.mvDone });
    if (g < cur.combo.length) { const id = cur.combo[g], od = odds(G, HIM, id, { def: { t: 'none' }, first: g === 0 }), sp = fallOffFor(G, HIM, distCM(G), id);
      out.push({ t: 'punch', id, zone: CARDS[id].zone, hit: od.reach ? Math.round(od.hit * sp) : 0, dmg: od.dmg, done: g < cur.i }); } });
  if (cur.guard) out.push({ t: 'guard' }); return out; }
export const fmtD = (cm) => (cm / 100).toFixed(1) + ' m';
export const state = () => ({ G: S.G, me: S.G.f[ME], him: S.G.f[HIM], d: distCM(S.G), pos: [PX(S.G, 0), PY(S.G, 0), PX(S.G, 1), PY(S.G, 1)], ropes: [roped(S.G, 0), roped(S.G, 1)], hurt: [hurtHead(S.G.f[0]) || hurtBody(S.G.f[0]), hurtHead(S.G.f[1]) || hurtBody(S.G.f[1])], ang: angleOf(S.G, ME), tile: tileD(S.G) });
export { CARDS, TUNE, RT, RPOOL };
