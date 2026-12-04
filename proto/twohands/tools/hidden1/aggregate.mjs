// HIDDEN1: reads the probe logs (E:/FightCamp/wt_tmp/HIDDEN1/probe_s<show>_seed<seed>.log) and prints the table with 95% intervals.
//   node proto/twohands/tools/hidden1/aggregate.mjs [dir]  -> one JSON line a version + a markdown table
import fs from 'node:fs';
const dir = process.argv[2] || 'E:/FightCamp/wt_tmp/HIDDEN1', NAME = ['FULL (today: the punch)', 'A (only the zone)', 'B (only the line)', 'C (only "an attack")'];
const rows = []; for (const f of fs.readdirSync(dir)) if (/^probe_s\d_seed\d+\.log$/.test(f)) for (const l of fs.readFileSync(dir + '/' + f, 'utf8').split(/\r?\n/)) if (l.startsWith('RESULT ')) rows.push(JSON.parse(l.slice(7)));
const ci = (p, n) => 1.96 * Math.sqrt(Math.max(p * (1 - p), 1e-9) / n), f1 = (x) => (100 * x).toFixed(1);
const out = [];
for (const show of [0, 1, 2, 3]) { const R = rows.filter((r) => r.show === show), arm = (a) => R.filter((r) => r.arm === a), sum = (L, k) => L.reduce((t, r) => t + (r[k] || 0), 0);
  const r = arm('R'), b = arm('B'), nh = arm('N'); if (!r.length) continue;
  const bw = sum(b, 'win') / sum(b, 'bouts'), nw = sum(nh, 'win') / Math.max(1, sum(nh, 'bouts')), bN = sum(b, 'bouts'), nN = sum(nh, 'bouts'), rN = sum(r, 'bouts');
  const ans = {}, lead = {}; for (const x of r) { for (const [k, v] of Object.entries(x.ans)) ans[k] = (ans[k] || 0) + v; for (const [k, v] of Object.entries(x.lead)) lead[k] = (lead[k] || 0) + v; }
  const ansT = sum(r, 'ansN'), leadT = sum(r, 'leads'), top = (o, t) => Object.entries(o).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([k, v]) => k + ' ' + f1(v / t) + '%');
  const seedsB = b.map((x) => f1(0.5 - x.win / x.bouts)), early = sum(r, 'early') / rN;
  const v = { show, name: NAME[show], seeds: r.length, premium: 0.5 - bw, premiumCI: ci(bw, bN), premiumBySeed: seedsB, habit: nN ? 0.5 - nw : null, habitCI: nN ? ci(nw, nN) : null, guess: sum(r, 'flip') / sum(r, 'dec'), gap: sum(r, 'gap') / sum(r, 'dec'), oracle: sum(r, 'orHit') / sum(r, 'orN'),
    ansTop: top(ans, ansT), ansMax: Math.max(...Object.values(ans)) / ansT, leadTop: top(lead, leadT), leadMax: Math.max(...Object.values(lead)) / leadT, kept: sum(r, 'kept') / sum(r, 'ex'), early, earlyCI: ci(early, rN), bouts: { R: rN, B: bN, N: nN } };
  out.push(v); console.log('AGG ' + JSON.stringify(v)); }
const full = out.find((x) => x.show === 0);
console.log('\n| version | thinking premium (pts) | habit value (pts) | guess share | read = full-sight pick | top answer | top lead card | leader keeps the lead | ending early | bars |');
console.log('|---|---|---|---|---|---|---|---|---|---|');
for (const v of out) { const bars = [v.premium * 100 >= 8 ? 'premium ok' : 'PREMIUM UNDER 8', v.ansMax <= 0.4 ? 'answers ok' : 'AN ANSWER OVER 40', v.leadMax <= 0.4 ? 'leads ok' : 'A LEAD CARD OVER 40', v.kept >= 0.45 && v.kept <= 0.6 ? 'leader ok' : 'LEADER OUT OF 45-60', !full || Math.abs(v.early - full.early) <= 0.05 ? 'stoppages ok' : 'STOPPAGES MOVED OVER 5'];
  console.log(`| ${v.name} | ${f1(v.premium)} +-${f1(v.premiumCI)} (seeds ${v.premiumBySeed.join(' / ')}) | ${v.habit == null ? '-' : f1(v.habit) + ' +-' + f1(v.habitCI)} | ${f1(v.guess)}% | ${f1(v.oracle)}% | ${v.ansTop[0]} | ${v.leadTop[0]} | ${f1(v.kept)}% | ${f1(v.early)}% +-${f1(v.earlyCI)} | ${bars.join(', ')} |`); }
