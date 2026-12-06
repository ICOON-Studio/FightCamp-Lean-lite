// SYNERGY1B probe (S601): the three synergy switches measured on seeded house-bot bouts. Output to FILES under docs/synergy1b/.
//   node proto/twohands/tools/synergy1b_probe.mjs probe=trial                 the one-rep trial: 20 bouts of the all-on arm, bout 1's log to trial_bout1.txt
//   node proto/twohands/tools/synergy1b_probe.mjs probe=arm arm=<spec> [n=420] [N=20]    the population  -> docs/synergy1b/arm_<spec>.json
//   node proto/twohands/tools/synergy1b_probe.mjs probe=grid arm=<spec> [N=20]           the fixed-plan grid search -> docs/synergy1b/grid_<spec>.json
//     (plans=<k>: a smoke run of the first k plans, printed only)
//   node proto/twohands/tools/synergy1b_probe.mjs probe=agg                   every file -> docs/synergy1b/probe.json + docs/synergy1b/table.md
// <spec>: off | any of A B C (A = syMarks, B = syPay, C = syClock: 'AB', 'ABC' ...), then optionally @tune=value,... (a smaller size of the
//   arm's OWN numbers, e.g. A@mkCash=10). Nothing else is tuned.
// POPULATION (printed in every file): the three house men silk (out), iron (press), ghost (counter); the 6 ordered pairs of DIFFERENT men
//   (each style both ways, both corners), both house bot levels (odds bot level 1 v level 1, level 2 v level 2), bout j: pair j % 6, level
//   1 + floor(j / 6) % 2, seed 1000 x seed + j. The two men are never identical.
// GRID: the best FIXED plan (one lead combination + one answer, held all bout; the lead falls back to a shorter prefix / a step in when it
//   is illegal, the answer to Block high, a window takes its first option) against the house bot: 6 combinations x 7 answers, each played
//   as each style against the other two, both corners, both bot levels (12 bouts); the top 3 get 36 more bouts (48).
// BARS (per arm): FAIL if a fixed plan wins over 60%, if early endings move more than 5 points from the off arm, or if a style leaves 45-55.
import os from 'node:os'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { newGame, setLead, setAnswer, react, setCorner, cornerAuto, planLegal, answers, dist, rngOf, TUNE, CARDS } from '../core/fight4_rules.mjs';
import { oddsBot, BOT } from '../core/fight4_bots.mjs';
try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch { /* not allowed: run as is */ }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..'), OUT = path.join(ROOT, 'docs/synergy1b');
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
BOT.N = +(arg.N || 20);
const IDS = ['silk', 'iron', 'ghost'], STYLE = { silk: 'out', iron: 'press', ghost: 'counter' }, PAIRS = IDS.flatMap((a) => IDS.map((b) => [a, b])).filter(([a, b]) => a !== b);
const SW = { A: 'syMarks', B: 'syPay', C: 'syClock' };
export function applySpec(spec) { const [arm, over] = spec.split('@'), set = {}; if (arm !== 'off') for (const ch of arm) { if (!SW[ch]) throw new Error('arm ' + spec); set[SW[ch]] = 1; }
  for (const kv of (over || '').split(',').filter(Boolean)) { const [k, v] = kv.split('='); if (!(k in TUNE)) throw new Error('no TUNE.' + k); set[k] = +v; }
  Object.assign(TUNE, set); return set; }
const fileOf = (kind, spec, seed = 1) => path.join(OUT, `${kind}_${spec.replace(/[@,=.]/g, '_')}${seed > 1 ? '_seed' + seed : ''}.json`);   /* seed > 1: a confirmation run, reported beside the table */

function bout(a, b, seed, bots) { const G = newGame(a, b, seed), r = [rngOf(seed * 7 + 3), rngOf(seed * 11 + 5)]; let n = 0;
  while (!G.over && n++ < 8000) { if (G.phase === 'lead') setLead(G, bots[G.lead].lead(G, r[G.lead])); else if (G.phase === 'answer') setAnswer(G, bots[1 - G.cur.k].answer(G, r[1 - G.cur.k]));
    else if (G.phase === 'react') react(G, bots[G.win.who].react(G, r[G.win.who])); else if (G.phase === 'corner') { for (const k of [0, 1]) if (G.cornerDone[k] === null) setCorner(G, k, cornerAuto(G, k)); } else throw new Error('stuck in ' + G.phase); }
  if (!G.over) throw new Error('bout did not end'); return G; }
const early = (G) => !String(G.how).startsWith('the judges');
const bySure = (G) => { if (!early(G)) return 0; let i = -1; G.log.forEach((e, j) => { if (e.p) i = j; }); return G.log.slice(i + 1).some((e) => e.sy === 'spend' && e.sure) ? 1 : 0; };
const sureKd = (G) => { let n = 0; G.log.forEach((e, j) => { if (e.sy === 'spend' && e.sure && G.log.slice(j + 1, j + 3).some((x) => x.kd)) n++; }); return n; };
const S = (G, k) => G.stats[k] || 0;

function runArm(spec, n, seed) { const set = applySpec(spec), t0 = Date.now(), byStyle = {}, byLevel = { 1: { n: 0, early: 0 }, 2: { n: 0, early: 0 } }, byPair = {}; let E = 0, R = 0, sure = 0, dec = 0, skd = 0; const tot = {};
  const KEYS = ['sy_gain', 'sy_gainA', 'sy_gainD', 'sy_spend', 'sy_cash', 'sy_cashStop', 'sy_sure', 'sy_lose', 'sy_cut', 'sy_back', 'sy_force', 'kd', 'exch'];
  for (let j = 0; j < n; j++) { const [a, b] = PAIRS[j % 6], lv = 1 + (Math.floor(j / 6) % 2), G = bout(a, b, seed * 1000 + j, [oddsBot(lv), oddsBot(lv)]);
    for (const [k, id] of [[0, a], [1, b]]) { const s = (byStyle[STYLE[id]] ||= { w: 0, n: 0 }); s.n++; s.w += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; }
    const p = (byPair[a + '|' + b] ||= { w: 0, n: 0, early: 0 }); p.n++; p.w += G.winner === 0 ? 1 : G.winner < 0 ? 0.5 : 0; p.early += early(G) ? 1 : 0;
    byLevel[lv].n++; if (early(G)) { E++; byLevel[lv].early++; } R += G.round; dec += bySure(G); skd += sureKd(G);
    for (const k of KEYS) tot[k] = (tot[k] || 0) + S(G, k); sure += S(G, 'sy_sure'); }
  const per = (k) => +(tot[k] / n).toFixed(3);
  return { kind: 'arm', spec, set, n, seed, N: BOT.N, population: 'silk (out), iron (press), ghost (counter): the 6 ordered pairs of different men, both corners; house odds bot level 1 v 1 and 2 v 2, half each',
    styles: Object.fromEntries(Object.entries(byStyle).map(([s, v]) => [s, +(100 * v.w / v.n).toFixed(1)])), styleN: Object.fromEntries(Object.entries(byStyle).map(([s, v]) => [s, v.n])),
    early: +(100 * E / n).toFixed(1), earlyByLevel: { 1: +(100 * byLevel[1].early / byLevel[1].n).toFixed(1), 2: +(100 * byLevel[2].early / byLevel[2].n).toFixed(1) }, rounds: +(R / n).toFixed(2),
    marksEarned: per('sy_gain'), marksFromAttack: per('sy_gainA'), marksFromDefence: per('sy_gainD'), marksSpent: per('sy_spend'), cashIns: per('sy_cash'), cashInsStopped: per('sy_cashStop'), marksLost: per('sy_lose'),
    sureCrits: +(sure / n).toFixed(3), sureKds: +(skd / n).toFixed(3), decidedBySure: +(100 * dec / n).toFixed(1), cuts: per('sy_cut'), cardsBack: per('sy_back'), forced: per('sy_force'), kds: per('kd'), exch: per('exch'),
    pairs: Object.fromEntries(Object.entries(byPair).map(([k, v]) => [k, { w: +(100 * v.w / v.n).toFixed(1), early: +(100 * v.early / v.n).toFixed(1), n: v.n }])), sec: Math.round((Date.now() - t0) / 1000) }; }

// ---- the grid: fixed plans ----
const COMBOS = { 'jab,cross': ['jab', 'cross'], 'jab,cross,hook': ['jab', 'cross', 'hook'], 'bjab,cross,jab': ['bjab', 'cross', 'jab'], 'jab,bjab,cross': ['jab', 'bjab', 'cross'], 'jab,hook': ['jab', 'hook'], 'jab,STYLE': null };
const STYLE_CARD = { silk: 'check', iron: 'over', ghost: 'rhook' };   /* jab + the man's own style punch */
const ANSWERS = { 'block high': { t: 'block', zone: 'head' }, 'block low': { t: 'block', zone: 'body' }, slip: { t: 'slip' }, roll: { t: 'roll' }, back: { t: 'back' }, clinch: { t: 'clinch' }, 'trade jab': { t: 'trade', id: 'jab' } };
function basic(G, combo) { for (let n = combo.length; n > 0; n--) for (const step of ['none', 'in']) { const p = { step, combo: combo.slice(0, n) }; if (planLegal(G, p)) return p; } return planLegal(G, { step: 'in', combo: [] }) && dist(G) > 2 ? { step: 'in', combo: [] } : { step: 'none', combo: [] }; }
const fixedBot = (combo, want) => ({ lead: (G) => basic(G, combo || [ 'jab', STYLE_CARD[G.f[G.lead].id] ]), answer: (G) => { const A = answers(G); return A.find((a) => a.t === want.t && (!want.zone || a.zone === want.zone) && (!want.id || a.id === want.id)) || A.find((a) => a.t === 'block' && a.zone === 'head') || { t: 'none' }; }, react: (G) => G.win.opts[0] });
const CELL = [[0, 1], [1, 2], [1, 1], [0, 2]];   /* [the corner of the fixed man, the house bot level] for each block of 6 bouts: 12 = the screen, 48 = every cell twice */
function playPlan(cn, an, j0, m, seed) { let w = 0; for (let j = j0; j < j0 + m; j++) { const [a, b] = PAIRS[j % 6], [fx, lv] = CELL[Math.floor(j / 6) % 4];   /* a = the fixed man, b = the house man */
    const ids = fx ? [b, a] : [a, b], house = oddsBot(lv), fixed = fixedBot(COMBOS[cn], ANSWERS[an]);
    const G = bout(ids[0], ids[1], seed * 1000 + 500 + j, fx ? [house, fixed] : [fixed, house]); w += G.winner === fx ? 1 : G.winner < 0 ? 0.5 : 0; }
  return w; }
function runGrid(spec, seed) { const set = applySpec(spec), t0 = Date.now(), rows = [];
  for (const cn of Object.keys(COMBOS)) for (const an of Object.keys(ANSWERS)) { if (arg.plans && rows.length >= +arg.plans) break; const w = playPlan(cn, an, 0, 12, seed); rows.push({ combo: cn, answer: an, w, n: 12 }); }
  rows.sort((x, y) => y.w - x.w); for (const r of rows.slice(0, 3)) { r.w += playPlan(r.combo, r.answer, 12, 36, seed); r.n += 36; }
  rows.forEach((r) => { r.pct = +(100 * r.w / r.n).toFixed(1); }); const conf = rows.slice(0, 3).sort((x, y) => y.pct - x.pct);
  return { kind: 'grid', spec, set, seed, N: BOT.N, plans: rows.length, best: conf[0], top3: conf, screen: rows.slice(3).map((r) => [r.combo, r.answer, r.pct]), sec: Math.round((Date.now() - t0) / 1000),
    how: 'each plan 12 bouts (fixed man = each style v the other two, both corners, house bot level 1 and 2); the top 3 of the screen 36 more (48)' }; }

function agg() { const files = fs.readdirSync(OUT).filter((f) => /^(arm|grid)_.*\.json$/.test(f)), arms = {}, grids = {};
  const confirm = {}; for (const f of files) { const j = JSON.parse(fs.readFileSync(path.join(OUT, f), 'utf8')); if (j.seed > 1) { confirm[j.spec + ' seed ' + j.seed] = j; continue; } (j.kind === 'arm' ? arms : grids)[j.spec] = j; }
  const off = arms.off, order = Object.keys(arms).sort((a, b) => (a === 'off' ? -1 : b === 'off' ? 1 : a.split('@')[0].length - b.split('@')[0].length || a.localeCompare(b))), out = {};
  for (const s of order) { const A = arms[s], g = grids[s], why = [];
    const st = Object.entries(A.styles).filter(([, v]) => v < 45 || v > 55); if (st.length) why.push('style ' + st.map(([k, v]) => `${k} ${v}`).join(', '));
    const de = off ? +(A.early - off.early).toFixed(1) : 0; if (off && Math.abs(de) > 5) why.push(`early ${de > 0 ? '+' : ''}${de}`);
    if (!g) { if (!why.length || !s.includes('@')) why.push('no grid yet'); else why.push('grid not run (a population bar already fails)'); } else if (g.best.pct > 60) why.push(`fixed plan ${g.best.combo} / ${g.best.answer} ${g.best.pct}%`);
    out[s] = { ...A, earlyMove: de, grid: g ? { best: g.best, top3: g.top3, plans: g.plans } : null, pass: why.length === 0, fails: why }; }
  const conf = Object.fromEntries(Object.entries(confirm).map(([k, j]) => { const o2 = confirm['off seed ' + j.seed], de = o2 ? +(j.early - o2.early).toFixed(1) : null; return [k, { styles: j.styles, early: j.early, earlyMove: de, n: j.n, pass: de !== null && Math.abs(de) <= 5 && Object.values(j.styles).every((v) => v >= 45 && v <= 55) }]; }));
  const res = { task: 'SYNERGY1B (S601)', confirm: conf, bars: 'FAIL if a fixed plan wins over 60%, early endings move more than 5 points from the off arm, or a style leaves 45-55', arms: out };
  fs.writeFileSync(path.join(OUT, 'probe.json'), JSON.stringify(res, null, 1) + '\n');
  const L = ['| arm | out / press / counter % | early % (move) | rounds | marks earned / spent | sure crits | decided by sure % | cuts | best fixed plan | verdict |', '|---|---|---|---|---|---|---|---|---|---|'];
  for (const s of order) { const a = out[s]; L.push(`| ${s} (n=${a.n}) | ${a.styles.out} / ${a.styles.press} / ${a.styles.counter} | ${a.early} (${a.earlyMove > 0 ? '+' : ''}${a.earlyMove}) | ${a.rounds} | ${a.marksEarned} / ${a.marksSpent} | ${a.sureCrits} | ${a.decidedBySure} | ${a.cuts} | ${a.grid ? `${a.grid.best.combo} / ${a.grid.best.answer} ${a.grid.best.pct}% (n=${a.grid.best.n})` : '-'} | ${a.pass ? 'PASS' : 'FAIL: ' + a.fails.join('; ')} |`); }
  for (const [k, c] of Object.entries(conf)) L.push(`| confirm: ${k} (n=${c.n}) | ${c.styles.out} / ${c.styles.press} / ${c.styles.counter} | ${c.early} (${c.earlyMove === null ? '?' : (c.earlyMove > 0 ? '+' : '') + c.earlyMove} v off of the same seed) | | | | | | | ${k.startsWith('off') ? 'baseline' : c.pass ? 'PASS (population bars)' : 'FAIL'} |`);
  const pool = (A, B) => ({ styles: Object.fromEntries(Object.keys(A.styles).map((x) => [x, +((A.styles[x] * A.styleN[x] + B.styles[x] * B.styleN[x]) / (A.styleN[x] + B.styleN[x])).toFixed(1)])), early: +((A.early * A.n + B.early * B.n) / (A.n + B.n)).toFixed(1), n: A.n + B.n }), offP = arms.off && confirm['off seed 2'] ? pool(arms.off, confirm['off seed 2']) : null; res.pooled = {};
  for (const [k, j] of Object.entries(confirm)) { if (!k.endsWith(' seed 2') || !arms[j.spec] || !offP) continue; const P = pool(arms[j.spec], j), de = +(P.early - offP.early).toFixed(1), pass = Math.abs(de) <= 5 && Object.values(P.styles).every((v) => v >= 45 && v <= 55); res.pooled[j.spec] = { ...P, earlyMove: de, pass };
    L.push(`| pooled seeds 1+2: ${j.spec} (n=${P.n}) | ${P.styles.out} / ${P.styles.press} / ${P.styles.counter} | ${P.early} (${de > 0 ? '+' : ''}${de} v pooled off) | | | | | | | ${j.spec === 'off' ? 'baseline' : pass ? 'PASS (population bars)' : 'FAIL'} |`); }
  fs.writeFileSync(path.join(OUT, 'probe.json'), JSON.stringify(res, null, 1) + '\n');
  fs.writeFileSync(path.join(OUT, 'table.md'), L.join('\n') + '\n'); console.log(L.join('\n')); }

const P = arg.probe || 'trial'; fs.mkdirSync(OUT, { recursive: true });
if (P === 'arm') { const r = runArm(arg.arm, +(arg.n || 420), +(arg.seed || 1)); fs.writeFileSync(fileOf('arm', arg.arm, +(arg.seed || 1)), JSON.stringify(r) + '\n'); console.log('ARM ' + JSON.stringify(r)); }
if (P === 'grid') { const r = runGrid(arg.arm, +(arg.seed || 1)); if (!arg.plans) fs.writeFileSync(fileOf('grid', arg.arm), JSON.stringify(r) + '\n'); console.log('GRID ' + JSON.stringify(r)); }
if (P === 'agg') agg();
if (P === 'trial') { applySpec('ABC'); const t0 = Date.now(), tot = {}; let E = 0, lines = [];
  for (let j = 0; j < 20; j++) { const [a, b] = PAIRS[j % 6], lv = 1 + (Math.floor(j / 6) % 2), G = bout(a, b, 9000 + j, [oddsBot(lv), oddsBot(lv)]); if (early(G)) E++;
    for (const k in G.stats) if (k.startsWith('sy_') || k === 'kd') tot[k] = (tot[k] || 0) + G.stats[k];
    if (j === 0) lines = G.log.map((e) => `${e.r}.${e.x} ${e.t}${e.sy ? `   [sy ${JSON.stringify({ sy: e.sy, k: e.k, n: e.n, mk: e.mk, why: e.why, id: e.id, left: e.left, sure: e.sure })}]` : ''}`); }
  fs.writeFileSync(path.join(OUT, 'trial_bout1.txt'), lines.join('\n') + '\n');
  console.log(`SYNERGY1B trial (all three on, 20 bouts, N=${BOT.N}): early ${E}/20, per bout ${JSON.stringify(Object.fromEntries(Object.entries(tot).map(([k, v]) => [k, +(v / 20).toFixed(2)])))} (${((Date.now() - t0) / 1000).toFixed(0)} s); bout 1 log: docs/synergy1b/trial_bout1.txt`); }
