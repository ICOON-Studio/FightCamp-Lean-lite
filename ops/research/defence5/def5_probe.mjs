// DEFENCE5 boxing probe (S599): DEFENCE4's def4_probe.mjs + the ceiling (oracle), the read panel bot, the hidden-read CATCH, COVER wear; on a scratch copy of main 1066ea5ad + defence4/scratch.patch (F2) + the DEFENCE5 switches (all 0 = F2).
//   node def5_probe.mjs [n=20] [seed=1] [tune=k:v,...] [runs=base,oracle,oracle@coverMulti,...] [out=file.jsonl] [name=label]   |   node def5_probe.mjs mode=trial [tune=...]
// Population: the three pool men (three styles, both corners, never two identical fighters); n = bouts per ordered pairing (6 ordered pairings: n=20 -> 120 bouts a seed).
// A row "X@Y": habit / bot X against the bot Y (default Y = the level-1 odds bot); corners alternate. Raw counts on every row (hw wins + 0.5 draws, hL losses, hEarlyL his losses inside the distance).
import os from 'node:os'; try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch {}
import fs from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
// the scratch core: next to this script when it is copied there, else D5CORE, else the DEFENCE5 scratch folder
const here = path.dirname(fileURLToPath(import.meta.url)), CORE = fs.existsSync(path.join(here, 'fight4_rules.mjs')) ? here : process.env.D5CORE || 'E:/FightCamp/wt_tmp/defence5/core';
const { newGame, setLead, setAnswer, react, answers, planLegal, POOL, CARDS, TUNE, rngOf } = await import(pathToFileURL(path.join(CORE, 'fight4_rules.mjs')).href);
const { oddsBot, eyeBot, BOT } = await import(pathToFileURL(path.join(CORE, 'fight4_bots.mjs')).href);
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } TUNE[k] = +v; }
const n = +(arg.n || 20), seed = +(arg.seed || 1), ids = Object.keys(POOL), t0 = Date.now();
const one = oddsBot(1), two = oddsBot(2);
let used = 0, fell = 0;
const fix = (want) => ({ ...one, answer: (G, r) => { const a = answers(G).find((x) => want(x, G)); if (a) { used++; return a; } fell++; return one.answer(G, r); } });
const HAB = {
  one,
  ansHigh: fix((a) => a.t === 'block' && a.zone === 'head'), ansLow: fix((a) => a.t === 'block' && a.zone === 'body'), ansCover: fix((a) => a.t === 'cover'),
  blockFirst: fix((a, G) => a.t === 'block' && a.zone === CARDS[G.cur.combo[0]].zone),
  guess: { ...one, answer: (G, r) => { const A = answers(G).filter((x) => ['block', 'cover', 'slip', 'roll'].includes(x.t)); if (!A.length) { fell++; return one.answer(G, r); } used++; return A[Math.floor(r() * A.length)]; } },
  coverMulti: fix((a, G) => G.cur.combo.length > 1 ? a.t === 'cover' : a.t === 'block' && a.zone === CARDS[G.cur.combo[0]].zone),   /* critic B's hedge */
  readDef: { ...one, answer: two.answer, react: two.react },   /* level-2 defender, level-1 leader */
  oracle: eyeBot('oracle'),   /* DEFENCE5 the ceiling: sees the hidden cards and the feint, otherwise the level-1 answer */
  panel: eyeBot('panel'),   /* DEFENCE5 the reader: the hidden cards guessed from the read panel (zones after his opener, his last card's weight; feint by slot as the level-1 bot) */
};
const isFix = (x) => !['one', 'readDef', 'oracle', 'panel', 'guess'].includes(x);
function bout(a, b, s, bots, A, LS, AF, log) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let g = 0;
  while (!G.over && g++ < 4000) { if (G.phase === 'lead') { for (const kk of [0, 1]) { const id = G.f[kk].id; LS[id] ||= [0, 0]; LS[id][1]++; } LS[G.f[G.lead].id][0]++; setLead(G, bots[G.lead].lead(G, r[G.lead])); } else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bots[o].answer(G, r[o])); } else if (G.phase === 'react') react(G, bots[G.win.who].react(G, r[G.win.who])); else throw new Error('phase ' + G.phase); }
  if (!G.over) throw new Error('bout did not end'); for (const [k, v] of Object.entries(G.stats)) A[k] = (A[k] || 0) + v;
  for (const kk of [0, 1]) { const H = G.hab[kk], id = G.f[kk].id, q = (AF[id] ||= { after: {}, fs: [0, 0, 0], feints: 0, lastW: [0, 0, 0, 0] }); for (const op in H.after || {}) { const z = (q.after[CARDS[op].zone + ':' + op] ||= { head: 0, body: 0 }); z.head += H.after[op].head || 0; z.body += H.after[op].body || 0; } for (let j = 0; j < 3; j++) q.fs[j] += H['fs' + j] || 0; q.feints += H.feints || 0; for (const w in H.lastW || {}) q.lastW[w] += H.lastW[w]; }
  if (log) log(G); return G; }
function run(name, botsFor, log) { const W = {}, PR = {}, A = {}, LS = {}, AF = {}; let bouts = 0, early = 0, hw = 0, hL = 0, hEarlyW = 0, hEarlyL = 0, i = 0; used = 0; fell = 0;
  for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, k = j % 2, G = bout(a, b, s, botsFor(k), A, LS, AF, log); bouts++; const ea = !G.how.startsWith('the judges'); if (ea) { early++; if (G.winner === k) hEarlyW++; else if (G.winner >= 0) hEarlyL++; }
    for (const [kk, id] of [[0, a], [1, b]]) { W[id] ||= [0, 0]; W[id][0] += G.winner === kk ? 1 : G.winner < 0 ? 0.5 : 0; W[id][1]++; }
    { const [p, q] = [a, b].sort((x, y) => ids.indexOf(x) - ids.indexOf(y)), key = p + ' v ' + q; PR[key] ||= [0, 0]; PR[key][0] += G.winner < 0 ? 0.5 : G.f[G.winner].id === p ? 1 : 0; PR[key][1]++; }
    hw += G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; if (G.winner >= 0 && G.winner !== k) hL++; } }
  const per = (x) => +((x || 0) / bouts).toFixed(3), ansT = Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).reduce((t, x) => t + x[1], 0);
  return { name, cfg: arg.name || '-', tune: arg.tune || '-', seed, bouts, W, PR, LS, AF, early, hw, hL, hEarlyW, hEarlyL, habUsed: used, habFell: fell,
    ans: Object.fromEntries(Object.entries(A).filter(([k2]) => k2.startsWith('ans_')).map(([k2, v]) => [k2.slice(4), +(100 * v / Math.max(1, ansT)).toFixed(2)])),
    bout: Object.fromEntries(['catch_open', 'read_catch', 'cover_wear', 'win_counter', 're_counter', 'coverGen', 'feint', 'feint_bit', 'feint_bitB', 'feint_held', 'kd', 'breaks', 'clinch', 'exch', 'leadChange'].map((x) => [x, per(A[x])])) }; }
const rowOf = (R) => { const [h, v] = R.split('@'), H = HAB[h], V = HAB[v || 'one']; if (!H || !V) throw new Error('row ' + R); return h === 'one' && !v ? () => [one, one] : (k) => (k ? [V, H] : [H, V]); };
if (arg.mode === 'trial') {   // one printed bout per new switch: every COVER, wear tick, CATCH and READ printed
  const T0 = { ...TUNE }, B0 = { ...BOT }, F2 = 'ansCover:1,rhythmBlock:1,catchBlk:1,coverStep:10,coverGen:1,feintLine:1,coverPen:15,slotFix:1,coverCost:2,bot.genV:1';
  const set = (s) => { Object.assign(TUNE, T0); Object.assign(BOT, B0); for (const kv of s.split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) BOT[k.slice(4)] = +v; else TUNE[k] = +v; } };
  const cases = [['oracle (F2)', F2, 'oracle'], ['hidRead 1, oracle', F2 + ',hidRead:1', 'oracle'], ['hidRead 1, level-1', F2 + ',hidRead:1', 'one'], ['panel (F2)', F2, 'panel'], ['coverWear 1, coverMulti', F2 + ',coverWear:1', 'coverMulti'], ['coverWear 1, level-1 both', F2 + ',coverWear:1', 'one']];
  for (const [label, tune, h] of cases) { set(tune); const A = {}, G = bout(ids[0], ids[1], 4242, h === 'one' ? [one, one] : [HAB[h], one], A, {}, {});
    console.log('\n=== TRIAL ' + label + ' | ' + G.f[0].id + ' (' + h + ') v ' + G.f[1].id + ' (level-1) | ' + (G.winner < 0 ? 'draw' : G.f[G.winner].id + ' by ' + G.how));
    for (const e of G.log) if (/cover|CATCH|READ|wear|counters|FEINT|KNOCKDOWN|wins by/i.test(e.t)) console.log('  r' + e.r + ' x' + e.x + ' st ' + e.s.map((s) => s[2]).join('/') + ' | ' + e.t);
    console.log('  counts: ' + JSON.stringify(Object.fromEntries(['ans_cover', 're_cover', 'cover_wear', 'catch_open', 'read_catch', 're_counter', 'feint', 'feint_bit', 'kd'].map((x) => [x, A[x] || 0])))); }
  console.log('TRIAL DONE (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
} else {
  const out = [];
  for (const R of (arg.runs || 'one').split(',')) out.push(run(R, rowOf(R)));
  for (const o of out) console.log('DEF5 ' + JSON.stringify({ name: o.name, cfg: o.cfg, seed: o.seed, bouts: o.bouts, hw: o.hw, hL: o.hL, hEarlyL: o.hEarlyL, early: o.early, bout: o.bout }));
  if (arg.out) fs.appendFileSync(arg.out, out.map((o) => JSON.stringify(o)).join('\n') + '\n');
  console.log('DONE (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
}
