// QFORMAT1 probe (S605, FORMAT_SCOPE_S605 2a): the fixed plan under the ? VIEW. A measurement on the LIVE core - no rule is changed.
// PROGRESS7's plan (lead cards, step, answer rule, react) v the house odds bot, bout() and seeds as progress7 / lock3 (FULL10 decks,
// BOT.N 20, reserve 6, the nine pairings Silk / Iron / Ghost, corners alternating). The only new thing is what the plan may SEE:
//   view=shown : today's numbers - the zone answer reads his first punch (the control arm; must reproduce ~72 / ~76).
//   view=q     : the ? strip (core/fight4_readstrip.mjs, key exact, as fight4_q.html and the cup's version Q): the zone answer may
//                use the first punch's area only when its slot is open to "kind + area" (level 2+); else the fallback fb:
//                fb=H block high | fb=M block the area he has led with most so far this bout (head on a tie) | fb=N no answer
//   read=<n>   : the reveal's `read` option (THE EYE, FORMAT_SCOPE 2b); 0 = today's strip.
//   node proto/twohands/tools/qformat1/qformat1_probe.mjs plan=bjab.bhook.rhook_in_zone_f view=q fb=H lv=1 seed=11 n=120 [read=1] [log=1]
// The house bot is NOT masked (as on the page: only what the player sees changes).
import os from 'node:os'; try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch {}
import path from 'node:path'; import { pathToFileURL, fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), CORE = path.resolve(here, '../../core');
const imp = (f) => import(pathToFileURL(path.join(CORE, f)).href);
const M = { ...(await imp('fight4_rules.mjs')), ...(await imp('fight4_bots.mjs')) }, RS = await imp('fight4_readstrip.mjs');
const { newGame, setLead, setAnswer, react, setCorner, cornerAuto, POOL, CARDS, BASICS, rngOf, oddsBot, BOT, planLegal, answers, dist } = M;
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const N = +(arg.n || 120), LV = +(arg.lv || 1), SEED = +(arg.seed || 1), VIEW = arg.view || 'q', FB = arg.fb || 'H', READ = +(arg.read || 0), LOG = arg.log === '1', t0 = Date.now();
const IDS = ['silk', 'iron', 'ghost'], FULL10 = [...BASICS, 'stiff', 'check', 'over', 'upper', 'bhook', 'rhook'];
const QS_ID = { jab: 'jab', stiff: 'jab', bjab: 'body_jab', cross: 'cross', bcross: 'body_cross', hook: 'left_hook', check: 'left_hook', rhook: 'right_hook', bhook: 'body_hook', over: 'overhand', upper: 'uppercut' };
const RANGE = ['close', 'close', 'mid', 'long', 'long'];
// ---- the ? view of one man: a book of the other man's turns, the level of the first-punch slot of the lead in front of him ----
function qView() { let book = RS.newBook(), pend = null, last = null, lv = null, items = null; const led = { head: 0, body: 0 };
  return { reset() { book = RS.newBook(); pend = null; last = null; led.head = 0; led.body = 0; },
    level(G) { const cur = G.cur; if (last !== cur) { last = cur; if (pend) { RS.observe(book, pend.seq, pend.range); led[pend.z0]++; } const it = [];
        cur.combo.forEach((id, i) => { for (const x of (cur.mv && cur.mv[i]) || []) it.push({ s: x === 'in' ? 'step_in' : 'step_back' }); it.push({ s: QS_ID[id] || 'cross', i }); });
        for (const x of (cur.mv && cur.mv[cur.combo.length]) || []) it.push({ s: x === 'in' ? 'step_in' : 'step_back' }); if (cur.guard) it.push({ s: 'guard_high' });
        items = it.slice(0, 4); pend = { seq: [0, 1, 2, 3].map((j) => (items[j] ? items[j].s : null)), range: RANGE[Math.max(0, Math.min(4, dist(G)))], z0: CARDS[cur.combo[0]].zone === 'body' ? 'body' : 'head' };
        lv = RS.reveal(book, pend.seq, pend.range, { key: 'exact', read: READ }); }
      const j = items.findIndex((x) => x.i === 0); return j >= 0 ? lv[j].level : 3; },
    most: () => (led.body > led.head ? 'body' : 'head') }; }
function basicP(G, combo) { for (let n = combo.length; n > 0; n--) for (const step of ['none', 'in']) { const p = { step, combo: combo.slice(0, n) }; if (planLegal(G, p)) return p; } return planLegal(G, { step: 'in', combo: [] }) && dist(G) > 2 ? { step: 'in', combo: [] } : { step: 'none', combo: [] }; }
function planBot(s, O) { const [cs, step, rule, re] = s.split('_'), combo = cs.split('.'), V = qView(); if (rule !== 'zone') throw new Error('this probe runs the zone answer only');
  return { reset: () => V.reset(), lead: (G) => { if (step === 'back' && dist(G) === 1) for (let n = combo.length; n > 0; n--) { const p = { step: 'back', combo: combo.slice(0, n) }; if (planLegal(G, p)) return p; } return basicP(G, combo); },
    answer: (G) => { const A = answers(G), z0 = CARDS[G.cur.combo[0]].zone === 'body' ? 'body' : 'head', L = V.level(G), ex = Math.min(29, O.ex);
      (O.open[ex] ||= [0, 0, 0, 0])[L]++; O.leads++; let z = z0; if (arg.force === 'H') { z = 'head'; O.blind++; } else
      if (VIEW === 'q' && L < 2) { O.blind++; if (FB === 'N') return { t: 'none' }; z = FB === 'M' ? V.most() : 'head'; }
      if (z === z0) O.right++; const a = A.find((x) => x.t === 'block' && x.zone === z); return a ? { t: 'block', zone: a.zone } : { t: 'none' }; },
    react: (G) => (re === 'f' ? G.win.opts[0] : G.win.opts[G.win.opts.length - 1]) }; }
function bout(ida, idb, seed, bots, O) { const G = newGame({ ...POOL[ida], id: 'A' }, { ...POOL[idb], id: 'B' }, seed); G.f[0].list = [...FULL10]; G.f[1].list = [...FULL10];
  const r = [rngOf(seed * 7 + 3), rngOf(seed * 11 + 5)]; let guard = 0; O.ex = 0; for (const b of bots) if (b.reset) b.reset();
  while (!G.over && guard++ < 8000) {
    if (G.phase === 'lead') { O.ex++; const k = G.lead; BOT.reserve = 6; setLead(G, bots[k].lead(G, r[k])); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bots[o].answer(G, r[o])); }
    else if (G.phase === 'react') { const w = G.win.who; react(G, bots[w].react(G, r[w])); }
    else if (G.phase === 'corner') { for (const k of [0, 1]) if (G.cornerDone[k] === null) setCorner(G, k, cornerAuto(G, k)); }
    else throw new Error('stuck in ' + G.phase); }
  if (!G.over) throw new Error('bout did not end'); return G; }
BOT.N = +(arg.N || 20); const plan = arg.plan || 'bjab.bhook.rhook_in_zone_f', O = { open: [], leads: 0, blind: 0, right: 0, ex: 0 }, bot = oddsBot(LV), fixed = planBot(plan, O);
const PAIRS = IDS.flatMap((a) => IDS.map((b) => [a, b])), byStyle = {}, byFoe = {}; let w = 0, early = 0, rds = 0;
for (let j = 0; j < N; j++) { const [a, b] = PAIRS[j % PAIRS.length], flip = j % 2, seed = SEED * 100000 + j * 7 + 1, kx = flip ? 1 : 0;
  const G = flip ? bout(b, a, seed, [bot, fixed], O) : bout(a, b, seed, [fixed, bot], O), pts = G.winner === kx ? 1 : G.winner < 0 ? 0.5 : 0; w += pts;
  for (const [T, id] of [[byStyle, a], [byFoe, b]]) { const st = (T[id] ||= { w: 0, n: 0 }); st.w += pts; st.n++; }
  if (!String(G.how).startsWith('the judges')) early++; rds += G.round;
  if (LOG && j === 0) { for (const e of G.log) console.log('LOG ' + e.r + '.' + e.x + ' ' + e.t); console.log('LOG open by exchange [?, kind, kind+area, named]: ' + JSON.stringify(O.open)); } }
console.log('ONE ' + JSON.stringify({ plan, view: VIEW, fb: VIEW === 'q' ? FB : '-', read: READ, lv: LV, seed: SEED, n: N, w, early, rds, byStyle, byFoe, leads: O.leads, blind: O.blind, right: O.right, open: O.open, sec: Math.round((Date.now() - t0) / 1000) }));
