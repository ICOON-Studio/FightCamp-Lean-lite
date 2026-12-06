// READSTRIP2 probe (S603): the "?" strip - how much of the house man's turn the player may uncover and still have to THINK.
// Runs on the scratch core (readstrip2_setup.mjs: main + two null hooks); the strip module is main's proto/twohands/core/fight4_readstrip.mjs, unchanged.
//   node readstrip2_probe.mjs only=risk3 | only=identity [n=20] [seed=1] | [n=20] [seed=1] [arm=strip:1,key:habit,depth:2,ans:1,look:0] [runs=rd1@h1,...] [out=f.jsonl] [name=label]
// arm: strip 0 = main (no strip); key opener|habit|exact; depth 1 kind | 2 lane | 3 name (where the FREE reveal stops); ans 1 = the house man answers once read
//   (at most once a round: his plan would show 2+ hidden slots at lane or name -> he takes his best plan that shows fewer); look 0 | st (1 stamina: one slot named) | watch
//   (a Watch answer: one slot named, no Trade and no counter this exchange). Caps: 2 hidden slots uncovered a turn by play, a paid look 1 more.
// Rows "X@Y": X = the player's stand-in, Y = the house man; corners alternate. X: one / two (the hedger: the odds bot, blind to the strip),
//   rd1 / rd2 (the READER: the same bot whose guesses of the hidden cards must fit what the strip shows), fx:<rule> (a fixed answer, the lead by the level-1 bot).
//   Y: h1 / h2 (the house odds bot, level 1 / 2, with the arm's answer switch).
// Population: Silk (out-boxer), Iron (pressure), Ghost (counter) - different numbers, cards and plans - all six ordered pairings, n bouts each; never two identical fighters.
import os from 'node:os'; try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch {}
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.resolve(here, '../../../..');
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const CORE = arg.core || process.env.READSTRIP2_CORE || 'E:/FightCamp/wt_tmp/readstrip2/core';
const imp = (dir, f) => import(pathToFileURL(path.join(dir, f)).href);
const R = await imp(CORE, 'fight4_rules.mjs'), B = await imp(CORE, 'fight4_bots.mjs'), S = await imp(path.join(repo, 'proto/twohands/core'), 'fight4_readstrip.mjs');
const { newGame, setLead, setAnswer, react, answers, POOL, CARDS, TUNE, RANGE_N, rngOf, dist, distAt, punchesAt, reaches, mvOf, planLegal } = R;
const { oddsBot, BOT, plansOf, guessCombo } = B, RS = B.RS || {};   /* main's core has no hooks: only plain rows run on it */
const n = +(arg.n || 20), seed = +(arg.seed || 1), ids = Object.keys(POOL), t0 = Date.now();
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) BOT[k.slice(4)] = +v; else TUNE[k] = +v; }
const ARM = { strip: 0, key: 'habit', depth: 3, ans: 0, ansAt: 2, look: '0', cap: 2, see: 0 };   /* ansAt N: the house man answers when his plan would show N+ hidden punches at lane or name (queue A ran 2: it fired 0.1 a bout; queue B on runs 1) */   /* see 1 = the ceiling: every hidden slot named (a feint at lane) */
for (const kv of (arg.arm || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (!(k in ARM)) throw new Error('no arm key ' + k); ARM[k] = isNaN(+v) ? v : +v; }
// ---- the strip: the house man's turn as the module's cards ----
const NAME = { jab: 'jab', stiff: 'jab', bjab: 'body_jab', cross: 'cross', bcross: 'body_cross', hook: 'left_hook', check: 'left_hook', rhook: 'right_hook', bhook: 'body_hook', over: 'overhand', upper: 'uppercut', in: 'step_in', back: 'step_back', circle: 'step_back' };
// items of the turn in order: [{t: 'move'|'punch', id, j (combo index), vis (main already shows it)}]; the strip = the first 4
function itemsOf(plan) { const mv = mvOf(plan), c = plan.combo, out = []; for (let j = 0; j <= c.length; j++) { for (const st of mv[j] || []) out.push({ t: 'move', id: st, j, vis: j === 0 }); if (j < c.length) out.push({ t: 'punch', id: c[j], j, vis: j === 0, fake: !!plan.feint && (plan.fi || 0) === j }); } return out; }
const seqOf = (items) => items.slice(0, 4).map((x) => (x.fake ? 'feint' : NAME[x.id]));
// the levels the reader sees on each item (vis = 3); look = the paid slot (index into the strip) or null
function stripOf(book, plan, d0, look = null) { const it = itemsOf(plan), lv = it.map((x) => (x.vis ? 3 : 0)); if (!ARM.strip || !book) return { it, lv };
  const sh = it.find((x) => x.fake), sl = S.reveal(book, seqOf(it), RANGE_N[d0], { key: ARM.key, maxFree: ARM.depth, shownAs: sh ? NAME[sh.id] : null });
  if (ARM.see) return { it, lv: it.map((x) => (x.vis ? 3 : x.fake ? 2 : 3)) };
  let up = 0; for (let i = 0; i < Math.min(4, it.length); i++) { if (it[i].vis) continue; if (sl[i].level > 0 && up < ARM.cap) { lv[i] = sl[i].level; up++; } }
  if (look !== null && it[look] && !it[look].vis) lv[look] = it[look].fake ? 2 : 3;
  return { it, lv }; }
const readN = (s) => s.it.reduce((t, x, i) => t + (!x.vis && x.t === 'punch' && s.lv[i] >= 2 ? 1 : 0), 0);   /* hidden punches shown at lane or name */
const lookSlot = (s) => { for (let i = 0; i < Math.min(4, s.it.length); i++) if (!s.it[i].vis && s.it[i].t === 'punch' && s.lv[i] < 3) return i; return null; };
// what the strip says about combo slot j: null = nothing; {zone} or {id}
function wantOf(s) { const w = {}; s.it.forEach((x, i) => { if (x.t !== 'punch' || x.vis) return; const L = s.lv[i]; if (L >= 3 && !x.fake) w[x.j] = { id: x.id }; else if (L >= 2) w[x.j] = { zone: CARDS[x.id].zone }; }); return w; }
const fits = (c, w) => Object.entries(w).every(([j, q]) => c[j] && (q.id ? c[j] === q.id : CARDS[c[j]].zone === q.zone));
function consistent(G, w) { const cur = G.cur, k = cur.k, f = G.f[k], n2 = cur.combo.length, out = [];
  const P = (j) => punchesAt(G, k, distAt(G, j)).filter((id) => !(G.kb && CARDS[id].line === 'kick'));
  const rec = (c, l) => { if (out.length > 300) return; if (c.length === n2) { if (fits(c, w)) out.push(c); return; } for (const id of P(c.length)) if (!c.includes(id) && CARDS[id].cost <= l) rec([...c, id], l - CARDS[id].cost); };
  rec([cur.combo[0]], Math.max(f.st - CARDS[cur.combo[0]].cost, 3)); return out; }
let scenStat = { kept: 0, redrawn: 0, enum: 0, none: 0 };
const scenHook = (w) => (G, r, level, nn, sc) => { if (!Object.keys(w).length) return sc; let C = null; return sc.map((c) => { if (fits(c, w)) { scenStat.kept++; return c; }
  for (let t = 0; t < 12; t++) { const g = guessCombo(G, r); if (fits(g, w)) { scenStat.redrawn++; return g; } }
  C ||= consistent(G, w); if (C.length) { scenStat.enum++; return C[Math.floor(r() * C.length)]; } scenStat.none++; return c; }); };
// ---- the bots ----
const LV = { one: 1, two: 2, rd1: 1, rd2: 2, h1: 1, h2: 2 }, base = { 1: oddsBot(1), 2: oddsBot(2) };
const reader = (lv) => ({ lead: base[lv].lead, reads: 1,
  answer: (G, r) => { const o = 1 - G.cur.k, s0 = G.rs.now; let s = s0;
    if (ARM.look === 'st' && s0) { const ls = lookSlot(s0); if (ls !== null && G.f[o].st >= 4) { G.f[o].st -= 1; s = stripOf(G.rs.book[o], G.rs.plan, G.rs.d0, ls); G.rs.st.look++; } }
    let watch = false; if (ARM.look === 'watch' && s0) { const ls = lookSlot(s0); if (ls !== null && G.cur.combo.length > 1) { s = stripOf(G.rs.book[o], G.rs.plan, G.rs.d0, ls); watch = true; G.rs.st.look++; G.rs.watchEx = G.round * 100 + G.ex; } }
    RS.scen = s ? scenHook(wantOf(s)) : null; try { if (!watch) return base[lv].answer(G, r); const A = answers(G).filter((a) => a.t !== 'trade'); const a = base[lv].answer(G, r); return a.t === 'trade' ? withAns(G, r, lv, A) : a; } finally { RS.scen = null; } },
  react: (G, r) => { if (G.rs.watchEx === G.round * 100 + G.ex && G.win.kind === 'counter') return G.win.opts.find((x) => x.t === 'stay') || G.win.opts[G.win.opts.length - 1];
    const s = G.win.who !== G.cur.k ? G.rs.now : null; RS.scen = s ? scenHook(wantOf(s)) : null; try { return base[lv].react(G, r); } finally { RS.scen = null; } } });
const withAns = (G, r, lv, A) => { const blk = A.find((a) => a.t === 'block' && a.zone === CARDS[G.cur.combo[0]].zone); return blk || A[0]; };
const house = (lv) => ({ lead: (G, r) => { const k = G.lead, o = 1 - k, p = base[lv].lead(G, r); if (!ARM.strip || !ARM.ans || !G.rs.book[o] || !p.combo.length) return p;
    const d0 = dist(G), s = stripOf(G.rs.book[o], p, d0); if (readN(s) < ARM.ansAt || G.rs.ansR[k] === G.round) return p;
    RS.leadFilter = (q) => !q.combo.length || readN(stripOf(G.rs.book[o], q, d0)) < ARM.ansAt; try { const q = base[lv].lead(G, r); G.rs.ansR[k] = G.round; G.rs.st.houseAns++; return q; } finally { RS.leadFilter = null; } },
  answer: base[lv].answer, react: base[lv].react });
const zoneMaj = (G, s) => { const z = { head: 0, body: 0 }; z[CARDS[G.cur.combo[0]].zone]++; for (const q of Object.values(s ? wantOf(s) : {})) z[q.id ? CARDS[q.id].zone : q.zone]++; return z.body > z.head ? 'body' : 'head'; };
const FX = { high: (a) => a.t === 'block' && a.zone === 'head', low: (a) => a.t === 'block' && a.zone === 'body', first: (a, G) => a.t === 'block' && a.zone === CARDS[G.cur.combo[0]].zone,
  clinch: (a, G) => a.t === 'clinch' && G.cur.combo.length >= 2 && (G.f[1 - G.cur.k].clR || 0) < TUNE.holdWarn - 1,   /* LOCK1A's budgeted clinch (clSmart) */
  read: (a, G) => a.t === (CARDS[G.cur.combo[0]].line === 'straight' ? 'slip' : CARDS[G.cur.combo[0]].line === 'hook' ? 'roll' : 'x'), back: (a) => a.t === 'back', none: (a) => a.t === 'none',
  maj: (a, G, s) => a.t === 'block' && a.zone === zoneMaj(G, s),   /* strip arithmetic: block the lane most of the punches he can see go to */
  heavy: (a, G, s) => { const w = s ? Object.values(wantOf(s)) : []; return w.some((q) => q.id && CARDS[q.id].w === 3) ? a.t === 'back' : a.t === 'block' && a.zone === zoneMaj(G, s); },   /* a named heavy punch: step back; else the lane count */
  last: (a, G, s) => { const w = s ? wantOf(s) : {}, js = Object.keys(w).map(Number).sort((x, y) => y - x), q = js.length ? w[js[0]] : null; return a.t === 'block' && a.zone === (q ? (q.id ? CARDS[q.id].zone : q.zone) : CARDS[G.cur.combo[0]].zone); } };
let fxUsed = 0, fxFell = 0;
const fixed = (rule) => ({ lead: base[1].lead, react: base[1].react, answer: (G, r) => { const a = answers(G).find((x) => FX[rule](x, G, G.rs.now)); if (a) { fxUsed++; return a; } fxFell++; return base[1].answer(G, r); } });
const botOf = (x) => (x === 'one' || x === 'two' ? base[LV[x]] : x === 'rd1' || x === 'rd2' ? reader(LV[x]) : x === 'h1' || x === 'h2' ? house(LV[x]) : x.startsWith('fx:') ? fixed(x.slice(3)) : (() => { throw new Error('bot ' + x); })());
// ---- one bout ----
function bout(a, b, s, bots, A) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let g = 0;
  G.rs = { book: [ARM.strip ? S.newBook() : null, ARM.strip ? S.newBook() : null], now: null, plan: null, d0: 0, ansR: [0, 0], st: { look: 0, houseAns: 0, upSlots: 0, hidSlots: 0, named: 0, leads: 0 }, watchEx: -1 };
  while (!G.over && g++ < 4000) {
    if (G.phase === 'lead') { const k = G.lead, o = 1 - k, d0 = dist(G), plan = bots[k].lead(G, r[k]);
      if (plan.combo.length) { const s = stripOf(G.rs.book[o], plan, d0); G.rs.now = s; G.rs.plan = plan; G.rs.d0 = d0; if (ARM.strip) { G.rs.st.leads++; s.it.slice(0, 4).forEach((x, i) => { if (!x.vis) { G.rs.st.hidSlots++; if (s.lv[i] > 0) G.rs.st.upSlots++; if (s.lv[i] >= 3) G.rs.st.named++; } }); S.observe(G.rs.book[o], seqOf(s.it), RANGE_N[d0]); } }
      else G.rs.now = null;
      setLead(G, plan); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bots[o].answer(G, r[o])); }
    else if (G.phase === 'react') react(G, bots[G.win.who].react(G, r[G.win.who]));
    else throw new Error('phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end'); for (const [k, v] of Object.entries(G.stats)) A[k] = (A[k] || 0) + v; for (const [k, v] of Object.entries(G.rs.st)) A['rs_' + k] = (A['rs_' + k] || 0) + v; return G; }
function run(name) { const t1 = Date.now(), [x, y] = name.split('@'), X = botOf(x), Y = botOf(y || x), W = {}, VS = {}, A = {}, H = crypto.createHash('sha1'); let bouts = 0, early = 0, hw = 0, hLand = 0, hThrown = 0, i = 0; fxUsed = fxFell = 0;
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, k = j % 2, G = bout(a, b, s, k ? [Y, X] : [X, Y], A); bouts++;
    H.update(JSON.stringify([G.winner, G.how, G.round, G.pts, G.kds, G.stats]));
    if (!G.how.startsWith('the judges')) early++; const v = G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; hw += v;
    const me = G.f[k].id; W[me] ||= [0, 0]; W[me][0] += v; W[me][1]++; const vs = G.f[1 - k].id; VS[vs] ||= [0, 0]; VS[vs][0] += v; VS[vs][1]++;
    hLand += G.f[k].landedN || 0; hThrown += G.f[k].thrownN || 0; } }
  const ansT = Object.entries(A).filter(([q]) => q.startsWith('ans_')).reduce((t, z) => t + z[1], 0);
  return { name, cfg: arg.name || '-', arm: { ...ARM }, seed, n, bouts, sec: Math.round((Date.now() - t1) / 1000), win: +(100 * hw / bouts).toFixed(1), early: +(100 * early / bouts).toFixed(1), hash: H.digest('hex').slice(0, 16), W, VS,
    landed: +(100 * hLand / Math.max(1, hThrown)).toFixed(1), clinch: +(100 * (A.ans_clinch || 0) / Math.max(1, ansT)).toFixed(2), ans: Object.fromEntries(Object.entries(A).filter(([q]) => q.startsWith('ans_')).map(([q, v]) => [q.slice(4), +(100 * v / Math.max(1, ansT)).toFixed(1)])),
    rs: Object.fromEntries(Object.entries(A).filter(([q]) => q.startsWith('rs_')).map(([q, v]) => [q.slice(3), +(v / bouts).toFixed(2)])), fx: fxUsed + fxFell ? +(100 * fxUsed / (fxUsed + fxFell)).toFixed(1) : null, scen: { ...scenStat } }; }
if (arg.only === 'risk3') {   // JOHN'S RISK 3: per range, the punches each man can throw from it, by lane
  console.log('RISK3 the boxing cards today (main ' + (arg.main || '?') + '): punches in hand that reach, per range and lane');
  for (const id of ids) { const G = newGame(id, ids.find((x) => x !== id), 1), f = G.f[0];
    for (const d of [1, 2, 3]) { const P = f.list.filter((c) => reaches(f, CARDS[c], d) && !CARDS[c].kb), hi = P.filter((c) => CARDS[c].zone === 'head'), lo = P.filter((c) => CARDS[c].zone === 'body');
      console.log('RISK3 ' + POOL[id].n + ' (' + POOL[id].style + ') ' + RANGE_N[d] + ': ' + P.length + ' punches - HIGH ' + hi.length + ' [' + hi.map((c) => CARDS[c].n).join(', ') + '] LOW ' + lo.length + ' [' + lo.map((c) => CARDS[c].n).join(', ') + ']' + (P.length < 3 ? '  <-- FEWER THAN 3: the movement names the punch' : '') + (lo.length === 1 ? '  <-- one LOW punch: the lane names it' : lo.length === 0 ? '  <-- no LOW punch' : '') + (hi.length === 1 ? '  <-- one HIGH punch: the lane names it' : '')); } }
} else if (arg.only === 'identity') {   // the switch at 0 on the scratch core v main's own core: the same bouts, the same hash
  const rows = (arg.runs || 'one@one').split(','); const out = rows.map(run);
  for (const o of out) console.log('IDENTITY scratch ' + o.name + ' n=' + n + ' seed=' + seed + ' bouts=' + o.bouts + ' win=' + o.win + ' early=' + o.early + ' hash=' + o.hash + ' (' + o.sec + ' s)');
  if (!arg.core) { const { execFileSync } = await import('node:child_process'); const plainRows = rows.map((x) => x.replace(/rd/g, '').replace(/h(\d)/g, (m, d) => (d === '1' ? 'one' : 'two')).replace(/^(\d)@/, (m, d) => (d === '1' ? 'one@' : 'two@')));   /* rd1@h1 with strip 0 must equal main's one@one */
    const ref = execFileSync(process.execPath, [fileURLToPath(import.meta.url), 'only=identity', 'n=' + n, 'seed=' + seed, 'runs=' + plainRows.join(','), 'core=' + path.join(repo, 'proto/twohands/core')], { encoding: 'utf8' });
    const refH = [...ref.matchAll(/hash=(\w+)/g)].map((m) => m[1]); console.log(ref.trim().replace(/IDENTITY scratch/g, 'IDENTITY main   '));
    const ok = out.every((o, i) => o.hash === refH[i]); console.log('IDENTITY ' + (ok ? 'PASS' : 'FAIL') + ': switch 0 on the scratch core ' + (ok ? '=' : '!=') + ' main (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)'); if (!ok) process.exitCode = 1; }
} else {
  for (const R0 of (arg.runs || 'rd1@h1').split(',')) { scenStat = { kept: 0, redrawn: 0, enum: 0, none: 0 }; const o = run(R0); if (arg.out) fs.appendFileSync(arg.out, JSON.stringify(o) + '\n'); console.log('READSTRIP2 ' + JSON.stringify({ name: o.name, cfg: o.cfg, seed, bouts: o.bouts, win: o.win, early: o.early, landed: o.landed, clinch: o.clinch, rs: o.rs, fx: o.fx, hash: o.hash })); }
  console.log('DONE (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
}
