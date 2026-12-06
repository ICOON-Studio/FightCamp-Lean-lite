// PROGRESS7 aggregator: the staged fixed-plan grid, per row and level, and each row's verdict.
//   node proto/twohands/tools/progress7/progress7_agg.mjs [docs/progress7/probe.jsonl]
// A row FAILS if its best fixed plan (n=480, fresh seeds) wins over 60%, or beats the control's best fixed plan (same level) by more
// than the upgrade's own edge (PROGRESS6, n=480 / 960 v Usable: Engine +3 56.1 -> +6.1, Sharp hands 54.6 -> +4.6).
import { readRows, sum, ROWS, ANS } from './progress7_run.mjs';
const R = readRows(process.argv[2] || 'docs/progress7/probe.jsonl'), EDGE = { engine3: 6.1, jabpayR: 4.6 }, NAME = { usable: 'no upgrade (the control)', engine3: 'Engine +3', jabpayR: 'Sharp hands' };
const pc = (o) => (100 * o.w) / o.n, ci = (o) => { const p = o.w / o.n; return 196 * Math.sqrt((p * (1 - p)) / o.n); }, f1 = (v) => v.toFixed(1);
const line = (o) => `${o.plan}: ${f1(pc(o))}% +/- ${f1(ci(o))} (n=${o.n}); early ${f1((100 * o.early) / o.n)}%; rounds a bout ${(o.rds / o.n).toFixed(2)}; cards a bout ${(o.cards / o.n).toFixed(1)}`;
const out = [];
// trial
for (const r of R.filter((r) => r.st === 'trial')) out.push(`TRIAL ${r.x} v ${r.y} ${r.plan || '(both corners the odds bot)'} seed ${r.seed} n=${r.n}: w ${r.w} early ${r.early} rounds ${r.rds} cards ${r.cards} - ${r.x === 'pickOver' ? (r.w === 59 && r.early === 59 && r.rds === 352 && r.cards === 4009 ? 'SAME as PROGRESS6 (59 / 59 / 352 / 4009)' : 'DIFFERENT from PROGRESS6') : r.w === 22 && r.early === 23 && r.rds === 355 && r.cards === 4033 ? 'SAME as PROGRESS6 LINES.combo (22 / 23 / 355 / 4033)' : 'DIFFERENT from PROGRESS6 LINES.combo'}`);
// s1 pooled
const s1 = sum(R, (r) => r.st === 's1'); if (s1.length) { out.push(`S1 lead screen (pooled over the 3 rows, 9 bouts a lead, answer zone, react f): ${s1.length} leads; mean ${f1(s1.reduce((t, o) => t + pc(o), 0) / s1.length)}%; leads at 0%: ${s1.filter((o) => !o.w).length}`);
  out.push('S1 top 20: ' + s1.slice(0, 20).map((o) => `${o.plan.replace('_zone_f', '')} ${o.w}/${o.n}`).join(', ')); }
const best = {};
for (const x of ROWS) { const mine = (f) => (r) => r.x === x && f(r);
  const b = sum(R, mine((r) => r.st === 's1b')); if (b.length) out.push(`S1B ${x} (18 bouts a lead): ` + b.slice(0, 10).map((o) => `${o.plan.replace('_zone_f', '')} ${f1(pc(o))}`).join(', '));
  const g = sum(R, mine((r) => (r.st === 's2' || r.st === 'react') && r.lv === 1)); if (g.length) { out.push(`COARSE ${x} (${g.length} plans x 48 bouts, level 1): best ${line(g[0])}`);
    const leadsG = [...new Set(R.filter(mine((r) => r.st === 's2')).map((r) => r.plan.split('_').slice(0, 2).join('_')))];
    for (const l of leadsG) out.push(`GRID ${x} ${l}: ` + ANS.map((a) => { const o = g.find((q) => q.plan === l + '_' + a + '_f'); return o ? `${a} ${f1(pc(o))}` : `${a} -`; }).join(' | '));
    const re = g.filter((o) => o.plan.endsWith('_l')); if (re.length) out.push(`REACT l ${x}: ` + re.map((o) => `${o.plan} ${f1(pc(o))} (f ${f1(pc(g.find((q) => q.plan === o.plan.replace(/_l$/, '_f'))))})`).join(', ')); }
  for (const lv of [1, 2]) { const c = sum(R, mine((r) => r.lv === lv && (lv === 1 ? r.st === 'conf1' || r.st === 'conf2' : r.st === 'l2a' || r.st === 'l2b'))); if (!c.length) continue;
    out.push(`TOP ${x} level ${lv} (fresh seeds; n=480 for the top ${lv === 1 ? 5 : 1}):`); c.slice(0, 5).forEach((o, i) => out.push(`  ${i + 1}. ${line(o)}`));
    const full = c.filter((o) => o.n >= 480); if (full.length) (best[x] ||= {})[lv] = full[0]; } }
for (const lv of [1, 2]) for (const x of ROWS) { const b = best[x] && best[x][lv]; if (!b) continue; const ctl = best.usable && best.usable[lv];
  const over = pc(b) > 60, diff = ctl ? pc(b) - pc(ctl) : null, farm = x !== 'usable' && diff !== null && diff > EDGE[x];
  out.push(`VERDICT ${NAME[x]} level ${lv}: best fixed plan ${b.plan} ${f1(pc(b))}% +/- ${f1(ci(b))} (n=${b.n})${x === 'usable' ? '' : `; v the control's best ${ctl ? ctl.plan + ' ' + f1(pc(ctl)) : '-'}: ${diff === null ? '-' : (diff >= 0 ? '+' : '') + f1(diff)} against its own edge +${EDGE[x]}`}; ${over ? 'FAIL (over 60%)' : farm ? 'FAIL (the upgrade farms a habit)' : 'PASS'}`); }
console.log(out.join('\n'));
