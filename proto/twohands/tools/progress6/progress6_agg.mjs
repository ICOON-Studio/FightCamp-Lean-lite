// PROGRESS6: adds up docs/progress6/probe.jsonl -> the control table first (BOT.reserve 0 / 3 / 6 / the within-bout 0v6, all Usable v Usable,
// early endings, rounds a bout, the stamina left at the end of each round), PROGRESS5's control pick, the -1 stamina lever (which sets the new
// early-ending bar: no more than what that lever adds + 2), then every family row with its verdict under the new bar, then the fixed-plan
// search for the best upgrade (a fixed plan over 60% fails the row).
//   node proto/twohands/tools/progress6/progress6_agg.mjs [docs/progress6/probe.jsonl] [fpfor=jabpayR]
import fs from 'node:fs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const rows = fs.readFileSync(arg[0] || 'docs/progress6/probe.jsonl', 'utf8').split('\n').filter((l) => l.startsWith('ONE ')).map((l) => JSON.parse(l.slice(4)));
const IDS = ['silk', 'iron', 'ghost'], ci = (p, n) => 1.96 * Math.sqrt((p * (1 - p)) / n), f1 = (v) => v.toFixed(1), sg = (v) => (v >= 0 ? '+' : '') + f1(v);
const sum = (rs, k) => rs.reduce((t, r) => t + r[k], 0);
const B = rows.filter((r) => r.nomirror && r.x === 'usable' && r.y === 'usable' && r.res === '6');
if (!B.length) { console.log('no baseline row (usable v usable, res=6) yet'); process.exit(0); }
const bn = sum(B, 'n'), base = (100 * sum(B, 'early')) / bn, bm = {};
for (const r of B) for (const [m, o] of Object.entries(r.byMan)) { (bm[m] ||= { w: 0, n: 0 }); bm[m].w += o.w; bm[m].n += o.n; }
console.log(`BASELINE usable v usable, reserve 6, different men only (n=${bn}, ${B.length} seeds, N=${B[0].N}): each man v the field ${IDS.map((m) => `${m} ${f1(100 * bm[m].w / bm[m].n)} +/- ${f1(100 * ci(bm[m].w / bm[m].n, bm[m].n))} (n=${bm[m].n})`).join(' / ')}; early endings ${f1(base)}%; rounds a bout ${(sum(B, 'rds') / bn).toFixed(2)}; cards a bout ${(sum(B, 'cards') / bn).toFixed(1)}`);
// 1 the control table: the reserve sweep
for (const res of ['0', '3', '0v6']) { const rs = rows.filter((r) => r.x === 'usable' && r.y === 'usable' && r.res === res); if (!rs.length) continue;
  const n = sum(rs, 'n'), ear = (100 * sum(rs, 'early')) / n, rds = sum(rs, 'rds') / n;
  const st = {}; for (const r of rs) for (const rr in r.rdSt) { (st[rr] ||= { a: 0, b: 0, n: 0 }); st[rr].a += r.rdSt[rr].a * r.rdSt[rr].n; st[rr].b += r.rdSt[rr].b * r.rdSt[rr].n; st[rr].n += r.rdSt[rr].n; }
  const stTxt = Object.keys(st).sort((a, b) => a - b).map((rr) => `round ${rr}: ${f1(st[rr].a / st[rr].n)} / ${f1(st[rr].b / st[rr].n)}`).join(', ');
  console.log(`CONTROL reserve ${res} (n=${n}, seeds ${rs.map((r) => r.seed).join('/')}): early ${f1(ear)}% (${sg(ear - base)} v reserve 6); rounds a bout ${rds.toFixed(2)}; stamina left at each round's end (corner A / B) ${stTxt}`); }
const rs6 = rows.filter((r) => r.x === 'usable' && r.y === 'usable' && r.res === '6');
{ const n = sum(rs6, 'n'), ear = (100 * sum(rs6, 'early')) / n, st = {}; for (const r of rs6) for (const rr in r.rdSt) { (st[rr] ||= { a: 0, b: 0, n: 0 }); st[rr].a += r.rdSt[rr].a * r.rdSt[rr].n; st[rr].b += r.rdSt[rr].b * r.rdSt[rr].n; st[rr].n += r.rdSt[rr].n; }
  console.log(`CONTROL reserve 6 (n=${n}, seeds ${rs6.map((r) => r.seed).join('/')}): early ${f1(ear)}% (the baseline); rounds a bout ${(sum(rs6, 'rds') / n).toFixed(2)}; stamina left at each round's end (corner A / B) ${Object.keys(st).sort((a, b) => a - b).map((rr) => `round ${rr}: ${f1(st[rr].a / st[rr].n)} / ${f1(st[rr].b / st[rr].n)}`).join(', ')}`); }
// PROGRESS5's control pick (the RED_TEST reproduction: 50.8 +/- 4.5)
{ const rs = rows.filter((r) => r.x === 'pickOver' && r.y === 'pickRhook' && r.res === '6'); if (rs.length) { const n = sum(rs, 'n'), p = sum(rs, 'w') / n, v = 100 * p, ear = (100 * sum(rs, 'early')) / n;
  console.log(`CONTROL pick Overhand / Right Hook (n=${n}, seeds ${rs.map((r) => r.seed).join('/')}): ${f1(v)}% +/- ${f1(100 * ci(p, n))}; early ${f1(ear)}% (${sg(ear - base)}); ${Math.abs(v - 50.8) <= 100 * ci(p, n) ? 'reproduces PROGRESS5 50.8' : 'DOES NOT reproduce 50.8'}`); } }
// 2 the -1 stamina lever: it sets the new early-ending bar
let leverDelta = null;
{ const rs = rows.filter((r) => r.x === 'cheap1_over' && r.y === 'usable' && r.res === '6'); if (rs.length) { const n = sum(rs, 'n'), p = sum(rs, 'w') / n, v = 100 * p, ear = (100 * sum(rs, 'early')) / n; leverDelta = ear - base;
  console.log(`LEVER Overhand -1 stamina v usable (n=${n}, seeds ${rs.map((r) => r.seed).join('/')}): ${f1(v)}% +/- ${f1(100 * ci(p, n))} (PROGRESS4 read 57.0); early ${f1(ear)}% (${sg(ear - base)} v baseline); NEW EARLY BAR: no more than ${sg(leverDelta)} + 2 = ${sg(leverDelta + 2)} early endings over the reserve-6 control (= ${f1(ear + 2)}% absolute)`); } }
// 3 the family rows under the new bar
const FAM = /^(engine|jabpayR|heavy2c)/;
const G = {}; for (const r of rows) if (!r.nomirror && !r.fp && FAM.test(r.x) && r.y === 'usable' && r.res === '6') (G[r.x + ' v usable' + (r.N !== 20 ? ' @N=' + r.N : '')] ||= []).push(r);
for (const [k, rs] of Object.entries(G)) { const n = sum(rs, 'n'), p = sum(rs, 'w') / n, v = 100 * p, [lo, hi] = [53, 60];
  const per = rs.sort((a, b) => a.seed - b.seed).map((r) => f1(100 * r.w / r.n)), ear = (100 * sum(rs, 'early')) / n, rds = sum(rs, 'rds') / n;
  const thr = {}; for (const r of rs) for (const [id, c] of Object.entries(r.thrown)) thr[id] = (thr[id] || 0) + c;
  const top = Object.entries(thr).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([id, c]) => id + ' ' + (c / n).toFixed(1)).join(', ');
  const man = IDS.map((m) => { let w = 0, nn = 0; for (const r of rs) for (const [pk, o] of Object.entries(r.byPair)) { const [a, b] = pk.split('|'); if (a === m && b !== m) { w += o.w; nn += o.n; } }
    const pr = w / nn, pb = bm[m].w / bm[m].n, d = 100 * (pr - pb), r95 = 196 * Math.sqrt((pr * (1 - pr)) / nn + (pb * (1 - pb)) / bm[m].n);
    return `${m} ${f1(100 * pr)} (${sg(d)} +/- ${f1(r95)}, n=${nn})`; });
  const pass = v >= lo && v <= hi, edge = Math.min(Math.abs(v - lo), Math.abs(v - hi)) <= 1.5;
  const earlyOk = leverDelta === null ? '?' : (ear - base <= leverDelta + 2 ? 'PASS' : 'FAIL');
  const earlyTxt = leverDelta === null ? '' : `; early bar ${sg(ear - base)} <= ${sg(leverDelta + 2)}: ${earlyOk}`;
  console.log(`RESULT ${k}: ${f1(v)}% +/- ${f1(100 * ci(p, n))} (n=${n}, N=${rs[0].N}; seeds ${per.join(' / ')}); early ${f1(ear)}% (${sg(ear - base)} v baseline)${earlyTxt}; rounds a bout ${rds.toFixed(2)}; x's cards a bout ${(sum(rs, 'cards') / n).toFixed(1)}, a round ${(sum(rs, 'cards') / sum(rs, 'rds')).toFixed(1)}${sum(rs, 'engX') ? '; engine gave ' + (sum(rs, 'engX') / n).toFixed(2) + ' a bout' : ''}${sum(rs, 'payX') ? '; the jab paid ' + (sum(rs, 'payX') / n).toFixed(2) + ' a bout' : ''}; per man v baseline (different men only) ${man.join(' / ')}; bar ${lo}-${hi}: ${pass ? 'PASS' : 'FAIL'}${edge ? ' EDGE' : ''}; x throws ${top}`); }
// 4 the fixed-plan search for the best upgrade
const fpfor = arg.fpfor || 'jabpayR';
const FP = {}; for (const r of rows) if (r.x === fpfor && r.fp && r.res === '6') (FP[r.fp] ||= []).push(r);
if (Object.keys(FP).length) { console.log(`FIXED-PLAN SEARCH, ${fpfor} v usable (the upgraded side plays the fixed line, the other side the house odds bot, reserve 6):`);
  let over = 0; for (const [line, rs] of Object.entries(FP)) { const n = sum(rs, 'n'), p = sum(rs, 'w') / n, v = 100 * p, ear = (100 * sum(rs, 'early')) / n;
    if (v > 60) over++; console.log(`  FIXED ${line}: ${f1(v)}% +/- ${f1(100 * ci(p, n))} (n=${n}, seeds ${rs.map((r) => r.seed).join('/')}); early ${f1(ear)}%${v > 60 ? ' - OVER 60%, THE ROW FAILS' : ''}`); }
  console.log(`FIXED-PLAN VERDICT ${fpfor}: ${over ? over + ' fixed plan(s) over 60% - the row FAILS' : 'no fixed plan over 60% - the row holds'}`); }
