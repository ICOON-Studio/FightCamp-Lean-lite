// SYNERGY2B probe (S603): does ANSWERING an effect pay? Output: docs/synergy2b/.
//   node proto/twohands/tools/synergy2b/synergy2b_probe.mjs probe=answer arm=<spec> lv=1|2 [m=48] [R=6] [seed=1]  -> answer_<spec>_lv<L>[_seedN].json
//   ... probe=arm arm=<spec> [n=420] [seed=1]   the population (fires, early, styles)    -> arm_<spec>[_seedN].json
//   ... probe=grid arm=<spec> [seed=1]          the fixed-plan search (earner AND victim)  -> grid_<spec>.json
// <spec>: tools/synergy2b/sim.mjs (SYNERGY2A's letters + the answer switches after @).
// THE ANSWER PREMIUM (why not SYNERGY2A's whole-bout number: the victim meets a bitten exchange 0.2-0.6 times a bout, so a whole-bout
//   win % dilutes any answer by 2-5 times and cannot read 5 points; here every row is a BRANCH at the moment itself). House odds bots of
//   level L on both sides play SYNERGY2A's population until an effect bites a man (the victim): Cut Off / Picked Apart at his answer to the
//   bitten lead, Dead Arm at the start of the exchange his arm is dead. That state is copied and played to the end R times in each mode, with
//   the same dice seeds in every mode (paired):
//     deny  - the answer is not his (G.fxDeny: no Side Step / Step In card, no one-handed bonus) for that exchange = IGNORING the effect;
//     free  - the answer is his; the house bot takes it or not by its own look-ahead (it sees the card's numbers);
//     force - (Cut Off, Picked Apart) he plays the answer card;
//     none  - the effect itself is cancelled for that exchange (and no answer): effectCost = none - deny, what ignoring it costs him.
//   premium = win % (free) - win % (deny), and force - deny; over every moment of both corners and the six pairings.
import os from 'node:os'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { newGame, answers, planLegal, dist, rngOf, TUNE, CARDS } from '../../core/fight4_rules.mjs';
import { oddsBot, BOT } from '../../core/fight4_bots.mjs';
import { applySpec, PAIRS, STYLE, stanceOf, withFoot, step, play, bout, early } from './sim.mjs';
try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch { /* run as is */ }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..'), OUT = path.join(ROOT, 'docs/synergy2b');
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
BOT.N = +(arg.N || 20);
const tag = (spec) => spec.replace(/[@,=.+]/g, '_');
const exId = (G) => G.round * 1000 + G.ex;
const bites = (G, v, kind) => { const e = G.f[1 - v]; return e.fxOn === kind && e.fxAt === exId(G); };
const ANS = { C: 'side', P: 'jam' };
// the moment for the effect of arm letter X: returns the victim or -1
const MOMENT = {
  C: (G) => (G.phase === 'answer' && bites(G, 1 - G.cur.k, 'cutOff') ? 1 - G.cur.k : -1),
  P: (G) => (G.phase === 'answer' && G.cur.fxPk ? 1 - G.cur.k : -1),
  D: (G) => (G.phase === 'lead' ? (bites(G, 0, 'deadArm') ? 0 : bites(G, 1, 'deadArm') ? 1 : -1) : -1) };
const snap = (G) => { const r = G.r; delete G.r; const S = structuredClone(G); G.r = r; return S; };
const thaw = (S, seed) => { const G = structuredClone(S); G.r = rngOf(seed); return G; };
const KIND = { C: 'cutOff', P: 'picked', D: 'deadArm' };
// the effect on v still on (with fxDur it lasts): the answer modes hold for as long as it does
const active = (G, v, X) => G.f[1 - v].fxOn === KIND[X] || (X === 'P' && !!G.cur && !!G.cur.fxPk && G.cur.k === 1 - v);
function rollout(S, v, mode, X, L, seed) { const G = thaw(S, seed), r = [rngOf(seed * 7 + 3), rngOf(seed * 11 + 5)], at = exId(G), base = [oddsBot(L), oddsBot(L)].map(withFoot); let took = 0;
  const vb = { ...base[v], answer: (H, rr) => { if (mode === 'force' && (exId(H) === at || active(H, v, X)) && ANS[X]) { const a = answers(H).find((x) => x.t === ANS[X]); if (a) { took = 1; return a; } } const a = base[v].answer(H, rr); if ((exId(H) === at || active(H, v, X)) && a.t === ANS[X]) took = 1; return a; } };
  const bots = v ? [base[0], vb] : [vb, base[1]];
  if (mode === 'deny' || mode === 'none') G.fxDeny = v ? [0, 1] : [1, 0];
  if (mode === 'gift') G.f[1 - v].head -= 25;   /* CONTROL (control=1): the other man loses 25 head at the moment - the instrument must read this */
  if (mode === 'none') { if (X === 'P') G.cur.fxPk = 0; G.f[1 - v].fxOn = ''; }   /* the effect itself cancelled for that exchange: what it COSTS him */
  const p0 = [G.pts[0], G.pts[1]], d0 = [G.f[0].dealt, G.f[1].dealt]; let lead = -1, net = 0;
  while (!G.over && exId(G) === at) step(G, bots, r);
  lead = G.over ? -1 : G.lead === v ? 1 : 0; net = (G.f[v].dealt - d0[v]) - (G.f[1 - v].dealt - d0[1 - v]);
  while (!G.over && active(G, v, X)) step(G, bots, r); delete G.fxDeny;
  play(G, bots, r); return { w: G.winner === v ? 1 : G.winner < 0 ? 0.5 : 0, lead, net, took }; }
function runAnswer(spec, L, m, R, seed) { applySpec(spec); const X = spec.split('@')[0].split('+')[0].split('').find((c) => MOMENT[c]); if (!X) throw new Error('no effect in ' + spec);
  const modes = arg.control ? ['deny', 'gift', 'free'] : ['none', ...(ANS[X] ? ['deny', 'free', 'force'] : ['deny', 'free'])], t0 = Date.now(), acc = Object.fromEntries(modes.map((k) => [k, { w: 0, lead: 0, leadN: 0, net: 0, took: 0, n: 0 }])), per = [];
  let got = 0, j = 0, tried = 0;
  while (got < m && tried < m * 8) { const jj = j++; tried++; const [a, b] = PAIRS[jj % 6], sd = seed * 100000 + 3000 + jj, G = newGame(a, b, sd), r = [rngOf(sd * 7 + 3), rngOf(sd * 11 + 5)]; stanceOf(G, jj);
    const bots = [oddsBot(L), oddsBot(L)].map(withFoot); play(G, bots, r, (H) => MOMENT[X](H) >= 0); if (G.over) continue;
    const v = MOMENT[X](G), S = snap(G), row = { j: jj, v, style: STYLE[G.f[v].id], round: G.round }; got++;
    for (let i = 0; i < R; i++) { const rs = sd * 31 + i * 7919 + 17; for (const mo of modes) { const o = rollout(S, v, mo, X, L, rs), A = acc[mo]; A.w += o.w; A.n++; A.net += o.net; A.took += o.took; if (o.lead >= 0) { A.lead += o.lead; A.leadN++; } row[mo] = (row[mo] || 0) + o.w; } }
    per.push(row); }
  const pct = (a, b) => +(100 * a / Math.max(1, b)).toFixed(1), res = {};
  for (const mo of modes) { const A = acc[mo]; res[mo] = { win: pct(A.w, A.n), leadAfter: pct(A.lead, A.leadN), netDmgThatExchange: +(A.net / Math.max(1, A.n)).toFixed(2), tookAnswer: pct(A.took, A.n), n: A.n }; }
  // paired SE of the premium over moments (each moment's R rollouts averaged)
  const se = (a, b) => { const d = per.map((p) => (p[a] - p[b]) / R), mu = d.reduce((s, x) => s + x, 0) / d.length, v = d.reduce((s, x) => s + (x - mu) ** 2, 0) / Math.max(1, d.length - 1); return +(100 * Math.sqrt(v / d.length)).toFixed(1); };
  return { kind: 'answer', spec, X, level: L, seed, moments: got, R, N: BOT.N, how: 'branch at the moment, paired dice; deny = ignoring (no answer for that exchange), free = the house bot may take it, force = he plays it', ...res,
    ...(res.none ? { effectCost: +(res.none.win - res.deny.win).toFixed(1), seCost: se('none', 'deny') } : {}), ...(res.gift ? { controlGift: +(res.gift.win - res.deny.win).toFixed(1), seGift: se('gift', 'deny') } : {}), premiumFree: +(res.free.win - res.deny.win).toFixed(1), seFree: se('free', 'deny'), ...(res.force ? { premiumForce: +(res.force.win - res.deny.win).toFixed(1), seForce: se('force', 'deny') } : {}), sec: Math.round((Date.now() - t0) / 1000) }; }

// ---- the population and the fixed-plan search: SYNERGY2A's, with the victim's farming answers ----
const KINDS = ['picked', 'deadArm', 'cutOff', 'outside'];
const fireRounds = (G) => { const o = {}; for (const k of KINDS) o[k] = new Set(G.log.filter((e) => e.fx === k && (e.event === 'fire' || e.event === 'take')).map((e) => e.r)).size; return o; };
function runArm(spec, n, seed) { const set = applySpec(spec), t0 = Date.now(), byStyle = {}, lv = { 1: { n: 0, early: 0, R: 0, fr: {} }, 2: { n: 0, early: 0, R: 0, fr: {} } }; let E = 0, R = 0; const tot = {}, fr = {};
  for (let j = 0; j < n; j++) { const [a, b] = PAIRS[j % 6], L = 1 + (Math.floor(j / 6) % 2), G = bout(a, b, seed * 1000 + j, [oddsBot(L), oddsBot(L)], j);
    for (const [k, id] of [[0, a], [1, b]]) { const s = (byStyle[STYLE[id]] ||= { w: 0, n: 0 }); s.n++; s.w += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; }
    lv[L].n++; lv[L].R += G.round; if (early(G)) { E++; lv[L].early++; } R += G.round;
    const f = fireRounds(G); for (const k of KINDS) { fr[k] = (fr[k] || 0) + f[k]; lv[L].fr[k] = (lv[L].fr[k] || 0) + f[k]; }
    for (const k in G.stats) if (k.startsWith('fx_') || k.startsWith('st_') || k.startsWith('sy_') || k === 'kd' || k.startsWith('ans_')) tot[k] = (tot[k] || 0) + G.stats[k]; }
  const pct = (a, b) => +(100 * a / b).toFixed(1);
  return { kind: 'arm', spec, set, n, seed, N: BOT.N, population: 'SYNERGY2A population (silk / iron / ghost, 6 ordered pairs, lv1 and lv2 half each, one fighter in four a southpaw)',
    styles: Object.fromEntries(Object.entries(byStyle).map(([s, v]) => [s, pct(v.w, v.n)])), early: pct(E, n), earlyByLevel: { 1: pct(lv[1].early, lv[1].n), 2: pct(lv[2].early, lv[2].n) }, rounds: +(R / n).toFixed(2),
    fireRoundPct: Object.fromEntries(KINDS.map((k) => [k, pct(fr[k], R)])), fireRoundPctByLevel: { 1: Object.fromEntries(KINDS.map((k) => [k, pct(lv[1].fr[k], lv[1].R)])), 2: Object.fromEntries(KINDS.map((k) => [k, pct(lv[2].fr[k], lv[2].R)])) },
    perBout: Object.fromEntries(Object.entries(tot).map(([k, v]) => [k, +(v / n).toFixed(3)])), sec: Math.round((Date.now() - t0) / 1000) }; }
const STYLE_CARD = { silk: 'check', iron: 'over', ghost: 'rhook' };
const COMBOS = { 'jab,cross': ['jab', 'cross'], 'jab,cross,hook': ['jab', 'cross', 'hook'], 'bjab,cross,jab': ['bjab', 'cross', 'jab'], 'jab,bjab,cross': ['jab', 'bjab', 'cross'], 'jab,hook': ['jab', 'hook'], 'jab,STYLE': null,
  'FARM picked: jab,stiff standing': ['jab', 'stiff'], 'FARM deadArm: bjab,bhook': ['bjab', 'bhook'], 'FARM deadArm: bjab,hook,bhook': ['bjab', 'hook', 'bhook'], 'FARM cutOff: step in + jab,hook': ['IN', 'jab', 'hook'], 'FARM cutOff: step in + bjab,bhook': ['IN', 'bjab', 'bhook'],
  'FARM one-handed: jab,hook,bjab': ['jab', 'hook', 'bjab'] };
const ANSWERS = { 'block high': { t: 'block', zone: 'head' }, 'block low': { t: 'block', zone: 'body' }, slip: { t: 'slip' }, roll: { t: 'roll' }, back: { t: 'back' }, clinch: { t: 'clinch' }, 'trade jab': { t: 'trade', id: 'jab' },
  'FARM side step (else block high)': { t: 'side' }, 'FARM step in (else block high)': { t: 'jam' }, 'FARM clinch (else block high)': { t: 'clinch' } };
function basic(G, combo) { const inF = combo[0] === 'IN', cards = combo.filter((x) => x !== 'IN'), steps = inF ? ['in', 'none'] : ['none', 'in'];
  for (let n = cards.length; n > 0; n--) for (const st of steps) { const p = { step: st, combo: cards.slice(0, n) }; if (planLegal(G, p)) return p; }
  return planLegal(G, { step: 'in', combo: [] }) && dist(G) > 2 ? { step: 'in', combo: [] } : { step: 'none', combo: [] }; }
const fixedBot = (combo, want) => ({ lead: (G) => basic(G, combo || ['jab', STYLE_CARD[G.f[G.lead].id]]), answer: (G) => { const A = answers(G); return A.find((a) => a.t === want.t && (!want.zone || a.zone === want.zone) && (!want.id || a.id === want.id)) || A.find((a) => a.t === 'block' && a.zone === 'head') || { t: 'none' }; }, react: (G) => G.win.opts[0] });
const CELL = [[0, 1], [1, 2], [1, 1], [0, 2]];
function playPlan(combo, want, j0, m, seed) { let w = 0; for (let j = j0; j < j0 + m; j++) { const [a, b] = PAIRS[j % 6], [fx, L] = CELL[Math.floor(j / 6) % 4], ids = fx ? [b, a] : [a, b], house = oddsBot(L), fixed = fixedBot(combo, want);
    const G = bout(ids[0], ids[1], seed * 1000 + 500 + j, fx ? [house, fixed] : [fixed, house], j); w += G.winner === fx ? 1 : G.winner < 0 ? 0.5 : 0; } return w; }
function runGrid(spec, seed) { applySpec(spec); const t0 = Date.now(), rows = [];
  for (const cn of Object.keys(COMBOS)) for (const an of Object.keys(ANSWERS)) rows.push({ combo: cn, answer: an, w: playPlan(COMBOS[cn], ANSWERS[an], 0, 12, seed), n: 12 });
  rows.sort((x, y) => y.w - x.w); for (const r of rows.slice(0, 3)) { r.w += playPlan(COMBOS[r.combo], ANSWERS[r.answer], 12, 36, seed); r.n += 36; }
  const farmV = rows.filter((r) => r.answer.startsWith('FARM')).sort((x, y) => y.w / y.n - x.w / x.n)[0]; if (farmV && farmV.n === 12) { farmV.w += playPlan(COMBOS[farmV.combo], ANSWERS[farmV.answer], 12, 36, seed); farmV.n += 36; }
  rows.forEach((r) => { r.pct = +(100 * r.w / r.n).toFixed(1); }); const top3 = rows.filter((r) => r.n > 12).sort((x, y) => y.pct - x.pct).slice(0, 4);
  const farm = rows.filter((r) => r.combo.startsWith('FARM')).sort((x, y) => y.pct - x.pct)[0];
  return { kind: 'grid', spec, seed, N: BOT.N, plans: rows.length, best: top3[0], top3, bestFarm: farm, bestVictimFarm: farmV, sec: Math.round((Date.now() - t0) / 1000), how: 'each plan 12 bouts (the fixed man = each style v the other two, both corners, house bot lv1 and lv2); the top 3 and the best victim-farming plan get 36 more (48)' }; }

const P = arg.probe || 'answer', seed = +(arg.seed || 1); fs.mkdirSync(OUT, { recursive: true });
const sfx = seed > 1 ? '_seed' + seed : '';
if (P === 'answer') { const L = +(arg.lv || 1), r = runAnswer(arg.arm, L, +(arg.m || 48), +(arg.R || 6), seed); fs.writeFileSync(path.join(OUT, `${arg.control ? 'control' : 'answer'}_${tag(arg.arm)}_lv${L}${sfx}.json`), JSON.stringify(r) + '\n'); console.log('ANSWER ' + JSON.stringify(r)); }
if (P === 'arm') { const r = runArm(arg.arm, +(arg.n || 420), seed); fs.writeFileSync(path.join(OUT, `arm_${tag(arg.arm)}${sfx}.json`), JSON.stringify(r) + '\n'); console.log('ARM ' + JSON.stringify(r)); }
if (P === 'grid') { const r = runGrid(arg.arm, seed); fs.writeFileSync(path.join(OUT, `grid_${tag(arg.arm)}${sfx}.json`), JSON.stringify(r) + '\n'); console.log('GRID ' + JSON.stringify(r)); }
