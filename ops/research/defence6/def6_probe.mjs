// DEFENCE6 boxing probe (S601): the house men get HABITS a person can learn (tells tied to a state on the screen); readers who know them / learn them in the fight.
// Built from DEFENCE5's def5_probe.mjs, on a scratch copy of main (LOCK1AP + KICKUI1) + DEFENCE5's switches + DEFENCE6's hooks (ops/research/defence6/scratch.patch).
//   node def6_probe.mjs [n=20] [seed=1] [tune=k:v,...] [runs=X@Y,...] [out=file.jsonl] [name=label]   |   node def6_probe.mjs mode=trial [tune=...]
// tune keys: TUNE keys, bot.<BOT key>, hab_<style>_<n>:1 (a habit switch), habW (0-100: how often he takes the told plan when it is not clearly bad), habM (the "clearly bad" margin),
//   trustN / trustP (the learner trusts a line after trustN sightings at trustP% or more).
// Population: the three pool men (silk out-fighter, iron pressure, ghost counter), all six ordered pairings, both corners, never two identical fighters; n bouts a pairing.
// A row "X@Y": X = the player's stand-in (reader / fixed plan / bot), Y = the HOUSE man (his habits are on when the switches are); corners alternate. "X" alone = X in both corners.
import os from 'node:os'; try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch {}
import fs from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url)), CORE = fs.existsSync(path.join(here, 'fight4_rules.mjs')) ? here : process.env.D6CORE || 'E:/FightCamp/wt_tmp/defence6/core';
const { newGame, setLead, setAnswer, react, answers, planLegal, POOL, CARDS, TUNE, rngOf, dist, distAt, punchesAt } = await import(pathToFileURL(path.join(CORE, 'fight4_rules.mjs')).href);
const { oddsBot, eyeBot, BOT, HOOK, withHook, plansOf, planCost, chooseLead, chooseAnswer, chooseReact } = await import(pathToFileURL(path.join(CORE, 'fight4_bots.mjs')).href);
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const HP = { habW: 70, habM: 8, trustN: 3, trustP: 60, sample: 20 }, HON = {};
const setTune = (s) => { for (const kv of (s || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) BOT[k.slice(4)] = +v; else if (k.startsWith('hab_')) HON[k.slice(4)] = +v; else if (k in HP) HP[k] = +v; else TUNE[k] = +v; } };
setTune(arg.tune);
const n = +(arg.n || 20), seed = +(arg.seed || 1), ids = Object.keys(POOL), t0 = Date.now();
const head = (id) => CARDS[id].zone === 'head', body = (id) => CARDS[id].zone === 'body';
// ---- the habits: a STATE the player can see, and the plan that fits it (the "tell") ----
const lastOf = (G, k) => (G.hx[k].length ? G.hx[k][G.hx[k].length - 1] : null);
const real = (p, j) => !(p.feint && (p.fi || 0) === j);   /* slot j is a thrown punch, not the fake */
export const HABITS = [   /* the brief's starting shapes, resized by the trial (S601): each tell is a plan the man does NOT make by himself (base rate on the plain bot 10-32%, measured), in a state that comes 2+ times a bout */
  { id: 'iron_1', style: 'press', state: 'fresh (his stamina high)', tell: 'ends on the Overhand', on: (G, k) => G.f[k].st > (2 / 3) * G.f[k].stMax, fit: (p) => p.combo.length >= 2 && p.combo[p.combo.length - 1] === 'over' && real(p, p.combo.length - 1) },
  { id: 'iron_2', style: 'press', state: 'after you blocked him', tell: 'his second punch goes to the body', on: (G, k) => !!(lastOf(G, k) && lastOf(G, k).blocked), fit: (p) => p.combo.length >= 2 && body(p.combo[1]) && real(p, 1) },
  { id: 'silk_1', style: 'out', state: 'after he led with the jab', tell: 'his second punch goes to the body', on: (G, k) => !!(lastOf(G, k) && lastOf(G, k).combo.length && CARDS[lastOf(G, k).combo[0]].jab), fit: (p) => p.combo.length >= 2 && body(p.combo[1]) && real(p, 1) },
  { id: 'silk_2', style: 'out', state: 'after you hit him', tell: 'ends on the Check Hook', on: (G, k) => !!(G.xl && G.xl.landed[1 - k] > 0), fit: (p) => p.combo.length >= 2 && p.combo[p.combo.length - 1] === 'check' && real(p, p.combo.length - 1) },
  { id: 'ghost_1', style: 'counter', state: 'after he made you miss', tell: 'ends on the Left Body Hook', on: (G, k) => !!(G.xl && G.xl.k !== k && G.xl.miss), fit: (p) => p.combo.length >= 2 && p.combo[p.combo.length - 1] === 'bhook' && real(p, p.combo.length - 1) },
  { id: 'ghost_2', style: 'counter', state: 'at Close', tell: 'ends on the Right Hook', on: (G, k) => dist(G) === 1, fit: (p) => p.combo.length >= 2 && p.combo[p.combo.length - 1] === 'rhook' && real(p, p.combo.length - 1) },
];
const HB = Object.fromEntries(HABITS.map((h) => [h.id, h]));
const statesOf = (G, k) => HABITS.filter((h) => h.on(G, k)).map((h) => h.id);   /* every line of the panel's catalogue whose state is on (any style: the panel shows them all) */
const mine = (G, k) => (G.ls && G.ls.k === k ? G.ls.act : statesOf(G, k)).filter((id) => HB[id].style === G.f[k].style && HON[id]);   /* his own habits, switched on */
function some(list, m, r) { if (list.length <= m) return list; const a = [...list]; for (let i = 0; i < m; i++) { const j = i + Math.floor(r() * (a.length - i)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, m); }
const pkey = (p) => (p.step || '') + '|' + p.combo.join('-') + '|' + (p.feint ? 'f' + (p.fi || 0) : '') + (p.guard ? 'g' : '') + (p.mv ? JSON.stringify(p.mv) : '');
const habitLead = { plans: (G, k, all, plans, r) => { const act = mine(G, k); if (!act.length) return plans; const have = new Set(plans.map(pkey)), add = some(all.filter((p) => act.some((id) => HB[id].fit(p)) && !have.has(pkey(p))), HP.sample, r); return [...plans, ...add]; },
  pick: (G, k, rated, best, bv, r) => { const act = mine(G, k); if (!act.length) return null; const chosen = act.filter((id) => r() * 100 < (HON[id] > 1 ? HON[id] : HP.habW));   /* hab_<id>:N with N > 1 = that habit's own strength */ G.lastPick = { best, act, chosen: [...chosen] };
    while (chosen.length) { const F = rated.filter((x) => chosen.every((id) => HB[id].fit(x[0]))); if (F.length) { const bF = F.reduce((a, b) => (b[1] > a[1] ? b : a)); if (bF[1] >= bv - HP.habM) return bF; } chosen.pop(); }
    return null; } };
// ---- the readers ----
function completions(G, pred) { const cur = G.cur, k = cur.k, f = G.f[k], seen = cur.combo.slice(0, cur.i || 1), n2 = cur.combo.length, out = [], left = f.st - (cur.i ? 0 : CARDS[seen[0]].cost);
  const P = (j) => punchesAt(G, k, distAt(G, j)).filter((id) => !seen.includes(id) && !(G.kb && CARDS[id].line === 'kick'));
  const rec = (c, l) => { if (out.length > 400) return; if (c.length === n2) { out.push(c); return; } for (const id of P(c.length)) if (!c.includes(id) && CARDS[id].cost <= l) rec([...c, id], l - CARDS[id].cost); }; rec(seen, Math.max(left, 3));
  return out.filter((c) => pred({ combo: c, feint: 0 })); }
const tellFor = (known) => (G, r, nn) => { const k = G.cur.k, act = (G.ls && G.ls.k === k ? G.ls.act : []).filter((id) => HB[id].style === G.f[k].style && known(G, 1 - k, id)); if (!act.length) return null;
  const zoneT = act.filter((id) => !HB[id].feint), feint = act.some((id) => HB[id].feint) && G.cur.combo.length > 1 ? 1 : null; let sc = null;
  if (zoneT.length && G.cur.combo.length > 1) { const C = completions(G, (p) => zoneT.every((id) => HB[id].fit(p))); if (C.length) sc = Array.from({ length: nn }, () => C[Math.floor(r() * C.length)]); }
  if (!sc && feint == null) return null; G.st6.tellUsed = (G.st6.tellUsed || 0) + 1; return { sc, feint }; };
const one = oddsBot(1), two = oddsBot(2);
let used = 0, fell = 0;
const fix = (want, base = one) => ({ ...base, answer: (G, r) => { const a = answers(G).find((x) => want(x, G)); if (a) { used++; return a; } fell++; return one.answer(G, r); } });
const cmWant = (a, G) => (G.cur.combo.length > 1 ? a.t === 'cover' : a.t === 'block' && a.zone === CARDS[G.cur.combo[0]].zone);
const H = (b) => ({ ...b, habit: 1, lead: withHook('lead', habitLead, b.lead) });   /* the house man with his habits (on when the switches are) */
const tellBot = (known, dflt) => ({ lead: one.lead, react: one.react, answer: (G, r) => { const tf = tellFor(known)(G, r, BOT.K); if (tf) return withHook('tell', () => tf, eyeBot('tell').answer)(G, r); return dflt(G, r); } });
const knowAll = () => true, learned = (G, me, id) => { const q = G.lt[me][id]; return q && q[1] >= HP.trustN && (100 * q[0]) / q[1] >= HP.trustP; };
const ZONES = { H: (a) => a.t === 'block' && a.zone === 'head', L: (a) => a.t === 'block' && a.zone === 'body', C: (a) => a.t === 'cover', S: (a) => a.t === 'slip', R: (a) => a.t === 'roll', F: (a, G) => a.t === 'block' && a.zone === CARDS[G.cur.combo[0]].zone, O: (a, G) => a.t === 'block' && a.zone !== CARDS[G.cur.combo[0]].zone, N: (a) => a.t === 'none' };
const fixedAns = (s) => fix((a, G) => ZONES[s[G.cur.combo.length > 1 ? 1 : 0]](a, G));   /* "fa:XY" = X to a single punch, Y to a combination */
const fixedLead = (combo) => ({ ...one, lead: (G, r) => { for (let m = combo.length; m > 0; m--) for (const step of ['none', 'in', 'back']) { const p = { step, combo: combo.slice(0, m) }; if (planLegal(G, p)) { used++; return p; } } fell++; return one.lead(G, r); } });
const HAB = {
  one, two, oneH: H(one),
  coverMulti: fix(cmWant), coverMultiH: H(fix(cmWant)),
  oracle: eyeBot('oracle'), panel: eyeBot('panel'), readDef: { ...one, answer: two.answer, react: two.react },
  tell: tellBot(knowAll, one.answer),   /* the reader who KNOWS the tells: in a tell's state he answers the told card, otherwise the level-1 answer */
  learn: tellBot(learned, fix(cmWant).answer),   /* the reader who LEARNS them: in-fight counts "in this state he did X, n of m", the hedge until a line has 3 sightings at 60%+ */
  learnOne: tellBot(learned, one.answer),
};
const botOf = (name) => { if (HAB[name]) return HAB[name]; if (name.startsWith('fa:')) return (HAB[name] = fixedAns(name.slice(3))); if (name.startsWith('fl:')) return (HAB[name] = fixedLead(name.slice(3).split('-'))); throw new Error('bot ' + name); };
const isFix = (x) => x.startsWith('fa:') || x.startsWith('fl:') || x === 'coverMulti';
const fmt = (p) => (p.step && p.step !== 'none' ? p.step + ' ' : '') + (p.combo.length ? p.combo.map((id, j) => (p.feint && (p.fi || 0) === j ? '(fake ' + CARDS[id].n + ')' : CARDS[id].n)).join(', ') : 'breath') + (p.guard ? ' +guard' : '');
const line = (G, me, id) => { const q = G.lt[me][id] || [0, 0]; return HB[id].state + ': ' + HB[id].tell + ' ' + q[0] + ' of ' + q[1]; };
function recPrev(G) { const c = G.cref; if (!c || G.seen6.has(c)) return; G.seen6.add(c); const k = c.k; G.hx[k].push({ combo: [...c.combo], feint: c.feint || 0, fi: c.fi || 0, blocked: c.thrown.some((t) => t.k === k && (t.res === 'blocked' || t.res === 'checked')), jabIn: c.thrown.some((t) => t.k === k && CARDS[t.id].jab && (t.res === 'hit' || t.res === 'crit')), ans: c.ans0 || '' }); G.xl = { k, landed: [...(c.landed || [0, 0])], miss: (c.thrown || []).some((t) => t.k === k && t.res === 'slipped') };
  const pd = G.pend; if (pd && pd.k === k) { if (pd.plan.combo.length) for (const id of pd.act) { const q = (G.lt[1 - k][id] ||= [0, 0]); q[1]++; if (HB[id].fit(pd.plan)) q[0]++; } G.pend = null; } }
function bout(a, b, s, bots, A, LS, AF, HF, log) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let g = 0; G.hx = [[], []]; G.seen6 = new WeakSet(); G.lt = [{}, {}]; G.st6 = {}; G.pend = null;
  while (!G.over && g++ < 4000) {
    if (G.phase === 'lead') { recPrev(G); const k = G.lead; for (const kk of [0, 1]) { const id = G.f[kk].id; LS[id] ||= [0, 0]; LS[id][1]++; } LS[G.f[k].id][0]++;
      const act = statesOf(G, k); G.ls = { k, act }; G.lastPick = null; const plan = bots[k].lead(G, r[k]); const hon = bots[k].habit ? 'H' : '-';
      if (plan.combo.length) for (const id of act) { if (HB[id].style !== G.f[k].style) continue; const q = (HF[hon + ':' + id] ||= { occ: 0, fol: 0, avail: 0, combos: 0, bouts: new Set() }); q.occ++; q.bouts.add(s); const av = plansOf(G).some((p) => planLegal(G, p) && HB[id].fit(p) && (!BOT.reserve || G.f[k].st - planCost(p) >= BOT.reserve)); if (av) q.avail++; if (plan.combo.length) q.combos++; if (HB[id].fit(plan)) q.fol++; }
      if (log) log(G, k, plan, act); G.pend = { k, act, plan }; setLead(G, plan); G.cref = G.cur || { k, combo: [], thrown: [], ans0: '' }; }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bots[o].answer(G, r[o])); } else if (G.phase === 'react') react(G, bots[G.win.who].react(G, r[G.win.who])); else throw new Error('phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end'); recPrev(G); for (const [k, v] of Object.entries(G.stats)) A[k] = (A[k] || 0) + v; A.tellUsed = (A.tellUsed || 0) + (G.st6.tellUsed || 0);
  return G; }
function run(name, botsFor) { const W = {}, PR = {}, A = {}, LS = {}, AF = {}, HF = {}, VS = {}; let bouts = 0, early = 0, hw = 0, hL = 0, hEarlyW = 0, hEarlyL = 0, i = 0; used = 0; fell = 0;
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, k = j % 2, G = bout(a, b, s, botsFor(k), A, LS, AF, HF); bouts++; const ea = !G.how.startsWith('the judges'); if (ea) { early++; if (G.winner === k) hEarlyW++; else if (G.winner >= 0) hEarlyL++; }
    for (const [kk, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === kk ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
    { const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q; PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++; }
    { const vs = G.f[1 - k].id; VS[vs] ||= [0, 0]; VS[vs][0] += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; VS[vs][1]++; }
    hw += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; if (G.winner >= 0 && G.winner !== k) hL++; } }
  const per = (x) => +((x || 0) / bouts).toFixed(3), ansT = Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).reduce((t, x) => t + x[1], 0);
  const hf = Object.fromEntries(Object.entries(HF).map(([k2, q]) => [k2, { occ: q.occ, fol: q.fol, avail: q.avail, combos: q.combos, bouts: q.bouts.size }]));
  return { name, cfg: arg.name || '-', tune: arg.tune || '-', seed, bouts, W, PR, LS, VS, HF: hf, early, hw, hL, hEarlyW, hEarlyL, habUsed: used, habFell: fell,
    ans: Object.fromEntries(Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).map(([k2, v]) => [k2.slice(4), +(100 * v / Math.max(1, ansT)).toFixed(2)])),
    bout: Object.fromEntries(['catch_open', 'read_catch', 'win_counter', 're_counter', 'coverGen', 'feint', 'kd', 'clinch', 'exch', 'leadChange', 'shell_break', 'cover_read', 'tellUsed'].map((x) => [x, per(A[x])])) }; }
const rowOf = (R) => { const [h, v] = R.split('@'), X = botOf(h), Y = botOf(v || h); return (k) => (k ? [Y, X] : [X, Y]); };
if (arg.mode === 'trial') {   // one printed bout per habit switch: every lead in a tell state, his pick without and with the weight, the panel line; then the readers' use of it
  const G5 = 'ansCover:1,rhythmBlock:1,catchBlk:1,coverStep:10,coverGen:1,feintLine:1,coverPen:15,slotFix:1,coverCost:2,bot.genV:1,hidRead:2';
  const T0 = { ...TUNE }, B0 = { ...BOT }, P0 = { ...HP }; const set = (s) => { Object.assign(TUNE, T0); Object.assign(BOT, B0); Object.assign(HP, P0); for (const x in HON) delete HON[x]; setTune(s); };
  const opp = { press: 'silk', out: 'ghost', counter: 'iron' }, pid = { press: 'iron', out: 'silk', counter: 'ghost' };
  for (const h of HABITS) { set(G5 + ',hab_' + h.id + ':1,' + (arg.tune || '')); const A = {}, HF = {};
    const G = bout(pid[h.style], opp[h.style], 4242, [HAB.oneH, HAB.tell], A, {}, {}, HF, (G, k, plan, act) => { if (k !== 0 || !act.includes(h.id)) return; const lp = G.lastPick;
      console.log('  r' + G.round + ' x' + G.ex + ' st ' + G.f[0].st + '/' + G.f[0].stMax + ' d' + dist(G) + ' | state on: ' + act.filter((id) => HB[id].style === G.f[0].style).join(' ') + ' | look-ahead best: ' + (lp ? fmt(lp.best) : '-') + ' | weighted pick: ' + fmt(plan) + (lp && lp.chosen.length ? ' (coin: ' + lp.chosen.join(' ') + ')' : ' (coin: none)') + ' | fits: ' + (h.fit(plan) ? 'YES' : 'no') + ' | panel: "' + line(G, 1, h.id) + '"'); });
    console.log('=== TRIAL hab_' + h.id + ' | ' + G.f[0].n + ' (house, habit ON) v ' + G.f[1].n + ' (the reader who knows the tells) | ' + (G.winner < 0 ? 'draw' : G.f[G.winner].n + ' by ' + G.how));
    const q = HF['H:' + h.id] || { occ: 0, fol: 0, avail: 0 }; console.log('  state on ' + q.occ + ' leads, fitting plan legal ' + q.avail + ', followed ' + q.fol + ' (' + (q.occ ? (100 * q.fol / q.occ).toFixed(0) : '-') + '%); reader used a tell ' + (A.tellUsed || 0) + ' times; read catches ' + (A.read_catch || 0) + '; panel lines at the end: ' + HABITS.map((x) => '"' + line(G, 1, x.id) + '"').join(' ')); }
  { set(G5 + ',coverRead:1'); const A = {}; const G = bout('iron', 'silk', 4242, [HAB.one, HAB.coverMulti], A, {}, {}, {}); console.log('=== TRIAL coverRead 1 | Iron (level-1) v Silk (hedge coverMulti) | ' + (G.winner < 0 ? 'draw' : G.f[G.winner].n + ' by ' + G.how) + ' | Silk cover share ' + (G.f[1].covF || 0) + '/' + (G.f[1].ansN || 0) + ' | his heavy last cards through COVER (cover_read) ' + (A.cover_read || 0) + ', Iron heavy cards thrown ' + G.log.filter((e) => /Iron's (Overhand|Uppercut)/.test(e.t)).length);
    for (const e of G.log) if (/SHELL|covers|KNOCKDOWN|wins by/i.test(e.t)) console.log('  r' + e.r + ' x' + e.x + ' | ' + e.t); }
  { set(G5 + ',' + HABITS.map((h) => 'hab_' + h.id + ':1').join(',')); const A = {}; const G = bout('silk', 'iron', 777, [HAB.oneH, HAB.learn], A, {}, {}, {}); console.log('=== TRIAL learner | Silk (house, all habits) v Iron (the reader who LEARNS) | ' + (G.winner < 0 ? 'draw' : G.f[G.winner].n + ' by ' + G.how) + ' | tells used ' + (A.tellUsed || 0) + ' | his panel: ' + HABITS.filter((x) => x.style === 'out').map((x) => '"' + line(G, 1, x.id) + '"').join(' ')); }
  console.log('TRIAL DONE (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
} else {
  const out = [];
  for (const R of (arg.runs || 'one').split(',')) out.push(run(R, rowOf(R)));
  for (const o of out) console.log('DEF6 ' + JSON.stringify({ name: o.name, cfg: o.cfg, seed: o.seed, bouts: o.bouts, hw: o.hw, hL: o.hL, hEarlyL: o.hEarlyL, early: o.early, bout: o.bout }));
  if (arg.out) fs.appendFileSync(arg.out, out.map((o) => JSON.stringify(o)).join('\n') + '\n');
  console.log('DONE (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
}
