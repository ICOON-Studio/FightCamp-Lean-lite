// KICKBAL1 (S600) probe - the kickboxing balance from the owner's review (ops/research/KICKREVIEW_S600.md): the Teep, the leg bar,
// the corner, the press, the Head Kick. Runs on a SCRATCH copy of proto/twohands/core (main + docs/kickbal1/scratch.patch: every new
// switch 0 = today), made by kickbal1_setup.sh. Pattern: tools/lock1a/lock1a_probe.mjs + tools/kickfight3/kb_probe.mjs.
//   node kickbal1_probe.mjs [n=20] [seed=1] [lv=1|2] [deck=kickboxing|boxing] [rows=base,teepAll,...] [only=baseline] [tune=k:v,bot.k:v,card.id.f:v] [fix=1] [out=f.jsonl] [name=label]
// Population: Silk (out), Iron (press), Ghost (counter) in all six ordered pairings, n bouts each, corners alternate; in a kickboxing bout
// the two men's kicking skill differs (4 / 6 / 8 in turn), so no two fighters are identical. fix=1: the three KICKBAL1 house fighters
// (a low-kick specialist, a teep-and-points man, a clinch-and-knees man) each against the three pool men, both corners.
// A row = the habit of one side (the 'P' side, corners alternate) against the house bot of level lv; 'base' = house bot v house bot.
import os from 'node:os'; try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch {}
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const CORE = process.env.KICKBAL1_CORE || 'E:/FightCamp/wt_tmp/kickbal1/core';
const R = await import(pathToFileURL(path.join(CORE, 'fight4_rules.mjs')).href), B = await import(pathToFileURL(path.join(CORE, 'fight4_bots.mjs')).href);
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) B.BOT[k.slice(4)] = +v; else if (k.startsWith('card.')) { const [, id, f] = k.split('.'); R.CARDS[id][f] = +v; } else { if (!(k in R.TUNE)) throw new Error('no switch ' + k); R.TUNE[k] = +v; } }
const n = +(arg.n || 20), seed = +(arg.seed || 1), lv = +(arg.lv || 1), deck = arg.deck || 'kickboxing', KS = [4, 6, 8], t0 = Date.now();
const house = B.oddsBot(lv);
const FIX = {   /* KICKBAL1 step 5: probe fixtures, not shipped */
  chopper: { n: 'Chopper', style: 'press', a: { power: 7, speed: 5, timing: 6, defence: 6, chin: 7, body: 6, cardio: 6, kick: 8, legs: 7 }, hab: 'lowk' },
  pointer: { n: 'Pointer', style: 'out', a: { power: 4, speed: 7, timing: 7, defence: 7, chin: 5, body: 5, cardio: 7, reach: 1, kick: 7, legs: 5 }, hab: 'points' },
  plum: { n: 'Plum', style: 'press', a: { power: 6, speed: 5, timing: 5, defence: 6, chin: 7, body: 8, cardio: 7, kick: 5, legs: 6 }, hab: 'clinch' } };
const HF = { lowk: (p) => p.combo.includes('lowk'), points: (p, G) => ['teep', 'jab', 'stiff'].includes(p.combo[0]) && R.dist(G) >= 2, clinch: (p, G) => R.dist(G) > 1 ? p.combo.length === 0 && (p.mv ? p.mv[0].includes('in') : p.step === 'in') || p.combo.includes('knee') : p.combo.includes('knee') };
const one = (id, G, extra = []) => { for (const pre of [[], ['back'], ['in'], ['in', 'in'], ...extra]) { const p = { step: pre[0] || 'none', combo: [id], mv: [pre, []] }; if (R.planLegal(G, p)) return p; } return null; };
const kickHab = (id) => ({ lead: (G, r) => one(id, G) || house.lead(G, r), answer: house.answer, react: house.react });
const P1 = { body: { t: 'block', zone: 'body' }, head: { t: 'block', zone: 'head' }, in: { t: 'in' }, roll: { t: 'roll' }, back: { t: 'back' }, trade: { t: 'trade' } };
const hidden = (G) => G.kb && R.TUNE.kickHide && R.CARDS[G.cur.combo[0]].line === 'kick';
const ansPol = (pol) => ({ lead: house.lead, react: house.react, answer: (G, r) => { if (!hidden(G)) return house.answer(G, r); const hi = R.kickHigh(G.cur.combo[0]), key = pol === 'read' ? (hi ? 'head' : 'in') : pol, w = P1[key], A = R.answers(G);
  if (w.t === 'trade') { const b = house.answer(G, r); return b.t === 'trade' ? b : A.find((a) => a.t === 'trade') || b; } return A.find((a) => a.t === w.t && (!w.zone || a.zone === w.zone)) || house.answer(G, r); } });
const HAB = { base: house, teepAll: { lead: (G, r) => one('teep', G) || house.lead(G, r), answer: (G, r) => R.answers(G).find((a) => a.t === 'trade' && a.id === 'teep') || house.answer(G, r), react: house.react },
  lowkAll: kickHab('lowk'), bodykAll: kickHab('bodyk'), headkAll: kickHab('headk'),
  lowHead: { lead: (G, r) => (R.hurtLegs(G.f[1 - G.lead]) ? one('headk', G) : one('lowk', G)) || house.lead(G, r), answer: house.answer, react: house.react },
  pressAll: { lead: house.lead, answer: house.answer, react: (G, r) => (G.win.kind === 'press' ? G.win.opts[0] : house.react(G, r)) },
  bankAll: { lead: house.lead, answer: house.answer, react: (G, r) => (G.win.kind === 'press' ? G.win.opts[G.win.opts.length - 1] : house.react(G, r)) },
  ...Object.fromEntries(['read', 'in', 'body', 'head', 'roll', 'back', 'trade'].map((p) => ['ans_' + p, ansPol(p)])) };
const fixBot = (fx) => ({ lead: (G, r) => { if (r() < 0.6) B.HOOK.leadFilter = HF[fx.hab]; try { return house.lead(G, r); } finally { B.HOOK.leadFilter = null; } },
  answer: (G, r) => (fx.hab === 'clinch' && r() < 0.5 && R.answers(G).find((a) => a.t === 'clinch')) || house.answer(G, r), react: house.react });
const man = (id, ks) => ({ ...R.POOL[id], id, a: { ...R.POOL[id].a, kick: ks } });
const fnv = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16); };
function bout(a, b, s, bots, A) { const G = R.newGame(a, b, s, deck), r = [R.rngOf(s * 7 + 3), R.rngOf(s * 11 + 5)]; let g = 0, legsHurt = 0;
  while (!G.over && g++ < 4000) {
    if (G.phase === 'lead') { const k = G.lead, p = bots[k].lead(G, r[k]); let d = R.dist(G); for (const st of R.mvOf(p)[0]) d += st === 'in' ? -1 : st === 'back' ? 1 : 0;
      if (p.combo.length && G.f[k].deck === 'kickboxing' || p.combo.length && deck === 'boxing') { const RN = d === 1 ? 'C' : d === 2 ? 'M' : 'L'; A['lead' + RN] = (A['lead' + RN] || 0) + 1; A['op_' + RN + '_' + p.combo[0]] = (A['op_' + RN + '_' + p.combo[0]] || 0) + 1; for (const id of new Set(p.combo)) A['in_' + RN + '_' + id] = (A['in_' + RN + '_' + id] || 0) + 1; if (G.f[k].deck === 'kickboxing') { A.leadsK = (A.leadsK || 0) + 1; if (p.combo.includes('headk')) A.headkLeads = (A.headkLeads || 0) + 1; } }
      R.setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k, a = bots[o].answer(G, r[o]); if (a.t === 'trade') A['tr_' + a.id] = (A['tr_' + a.id] || 0) + 1; A.ansN = (A.ansN || 0) + 1; R.setAnswer(G, a); }
    else if (G.phase === 'react') R.react(G, bots[G.win.who].react(G, r[G.win.who]));
    else if (G.phase === 'corner') { for (const k of [0, 1]) if (G.cornerDone[k] === null) R.setCorner(G, k, R.cornerAuto(G, k)); }
    if (!legsHurt && G.f.some((f) => R.hurtLegs(f))) legsHurt = 1; }
  if (!G.over) throw new Error('bout did not end');
  for (const [k, v] of Object.entries(G.stats)) A['s_' + k] = (A['s_' + k] || 0) + v;
  for (const e of G.log) if (e.p && R.CARDS[e.id].kb) { A['kt_' + e.id] = (A['kt_' + e.id] || 0) + 1; A['kd_' + e.id] = (A['kd_' + e.id] || 0) + (e.dmg || 0); }
  if (legsHurt) A.legsHurt = (A.legsHurt || 0) + 1; if (/legs/.test(G.how)) A.legsEnd = (A.legsEnd || 0) + 1;
  return G; }
function run(row) { const A = {}, W = {}, how = {}; let bouts = 0, hw = 0, early = 0, red = 0, sig = ''; const ids = Object.keys(R.POOL); let i = 0;
  const pairs = []; if (+arg.fix) { for (const fx of Object.keys(FIX)) for (const p of ids) pairs.push([fx, p]); } else for (const a of ids) for (const b of ids) if (a !== b) pairs.push([a, b]);
  for (const [a, b] of pairs.slice(0, +(arg.pairs || pairs.length))) for (let j = 0; j < n; j++) { const s = seed * 100003 + i++, k = j % 2;
    let fa, fb, bots; if (+arg.fix) { const F = FIX[a], fxm = { ...F, id: a, a: { ...F.a } }, pm = man(b, 6); [fa, fb] = k ? [pm, fxm] : [fxm, pm]; bots = k ? [house, fixBot(F)] : [fixBot(F), house]; }
    else { fa = man(a, KS[(i + 0) % 3]); fb = man(b, KS[(i + 1) % 3]); const H = HAB[row]; if (!H) throw new Error('row ' + row); bots = row === 'base' ? [house, house] : k ? [house, H] : [H, house]; }
    const G = bout(fa, fb, s, bots, A); bouts++; const w = G.winner, hh = G.how.split(' (')[0]; how[hh] = (how[hh] || 0) + 1; if (!G.how.startsWith('the judges')) early++;
    hw += w === k ? 1 : w < 0 ? 0.5 : 0; red += w === 0 ? 1 : w < 0 ? 0.5 : 0; sig += w + hh + G.score.join('-') + ';';
    for (const [kk, f] of [[0, fa], [1, fb]]) { const key = +arg.fix ? f.id : f.style; W[key] ||= [0, 0]; W[key][0] += w === kk ? 1 : w < 0 ? 0.5 : 0; W[key][1]++; } }
  return { row, name: arg.name || '-', tune: arg.tune || '-', deck, lv, seed, n, fix: +arg.fix || 0, bouts, hw, red, early, how, W, A, hash: fnv(sig), sec: Math.round((Date.now() - t0) / 1000) }; }
const pc = (x, y) => Math.round((1000 * (x || 0)) / Math.max(1, y || 0)) / 10;
function sum(o) { const A = o.A, ML = (A.leadM || 0) + (A.leadL || 0), kev = {}; for (const id of R.KICKS) if (A['kt_' + id]) kev[id] = { thrown: A['kt_' + id], dmgPerSt: Math.round((100 * A['kd_' + id]) / (A['kt_' + id] * R.CARDS[id].cost)) / 100 };
  const ansT = Object.entries(A).filter(([k]) => k.startsWith('s_ans_')).reduce((t, x) => t + x[1], 0);
  return { row: o.row, name: o.name, lv: o.lv, deck: o.deck, seed: o.seed, bouts: o.bouts, hw: pc(o.hw, o.bouts), red: pc(o.red, o.bouts), early: pc(o.early, o.bouts), W: Object.fromEntries(Object.entries(o.W).map(([k, v]) => [k, pc(v[0], v[1])])), how: o.how,
    teepOpenML: pc((A.op_M_teep || 0) + (A.op_L_teep || 0), ML), teepOpenM: pc(A.op_M_teep, A.leadM), teepOpenL: pc(A.op_L_teep, A.leadL), jabM: pc((A.in_M_jab || 0), A.leadM), jabL: pc(A.in_L_jab, A.leadL), stiffM: pc(A.in_M_stiff, A.leadM),
    teepTrade: pc(A.tr_teep, A.ansN), legsHurt: pc(A.legsHurt, o.bouts), legsEnd: pc(A.legsEnd, o.bouts), headkLeads: pc(A.headkLeads, A.leadsK), kev,
    pressWin: +((A.s_win_press || 0) / o.bouts).toFixed(2), pressed: +((A.s_re_press || 0) / o.bouts).toFixed(2), banked: +((A.s_re_bank || 0) / o.bouts).toFixed(2),
    clinchAns: pc(A.s_ans_clinch, ansT), corner: { legs: +((A.s_corner_legs || 0) / o.bouts).toFixed(2), body: +((A.s_corner_body || 0) / o.bouts).toFixed(2), cut: +((A.s_corner_cut || 0) / o.bouts).toFixed(2), shin: +((A.s_corner_shin || 0) / o.bouts).toFixed(2) },
    hash: o.hash, sec: o.sec }; }
const rows = (arg.rows || (arg.only === 'baseline' ? 'base' : arg.only) || 'base').split(',');
for (const row of rows) { const o = run(row), s = sum(o); if (arg.out) fs.appendFileSync(arg.out, JSON.stringify({ ...s, A: o.A }) + '\n'); console.log('KICKBAL1 ' + JSON.stringify(s)); }
console.log('KICKBAL1 DONE (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
