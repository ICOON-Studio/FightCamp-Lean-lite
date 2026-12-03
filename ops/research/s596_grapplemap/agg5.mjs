// GRAPPLEMAP5: the round-5 bars from the sim's text tables (4 seeds).  node agg5.mjs <file> [<file> ...]
import fs from 'node:fs';
const T = process.argv.slice(2).map((f) => fs.readFileSync(f, 'utf8'));
const num = parseFloat, mean = (a) => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length), f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
const line = (t, head) => t.split('\n').find((l) => l.startsWith(head)) || '';
const acc = {}, push = (k, v) => { if (!Number.isNaN(v)) (acc[k] ||= []).push(v); }, sum = {}, add = (k, v) => { sum[k] = (sum[k] || 0) + v; };
const pairsOf = (l) => [...l.matchAll(/([a-z]+(?: v |>)[a-z]+) ([\d.]+)%/g)].map((m) => [m[1], num(m[2])]);
for (const t of T) {
  const st = line(t, 'STYLES '); for (const m of st.matchAll(/(hands|blade|anvil|vine) ([\d.]+)%/g)) push('style ' + m[1], num(m[2])); push('early', num((st.match(/ending early ([\d.]+)%/) || [])[1]));
  for (const [k, v] of pairsOf(line(t, 'PAIRS '))) push('pair ' + k, v);
  for (const [k, v] of pairsOf(line(t, 'OWN PLACE').split(') ').slice(1).join(') '))) push('own ' + k, v);
  const rev2 = line(t, 'REV2'); push('holds a bout', num((rev2.match(/, holds ([\d.]+), taps/) || [])[1])); push('taps share', num((rev2.match(/taps [\d.]+ \(([\d.]+)% of stoppages/) || [])[1]));
  const ho = line(t, 'HOLDS '); const [hp, tp] = ho.split(' | '); for (const m of (hp || '').matchAll(/([a-z]+) (\d+)/g)) add('hold ' + m[1], +m[2]); for (const m of (tp || '').matchAll(/([a-z]+) (\d+)/g)) add('tap ' + m[1], +m[2]);
  const mp = line(t, 'MAP places'); const pl = Object.fromEntries([...mp.split(' | ')[0].matchAll(/([a-z_]+) ([\d.]+)%/g)].map((m) => [m[1], num(m[2])]));
  for (const [k, v] of Object.entries(pl)) push('place ' + k, v); push('guard+hold', (pl.guard || 0) + (pl.guard_hold || 0)); push('back+hold', (pl.back || 0) + (pl.back_hold || 0));
  push('chain whole', num((mp.match(/holds put on\) ([\d.]+)/) || [])[1])); push('chain inside', num((mp.match(/ways won inside ([\d.]+)/) || [])[1]));
  const runs = num((mp.match(/runs (\d+)/) || [])[1]), c0 = num((mp.match(/by length 0:(\d+)/) || [])[1]), c3 = [3, 4, 5, 6].reduce((s, n) => s + num((mp.match(new RegExp(' ' + n + ':(\\d+)')) || [0, 0])[1]), 0);
  push('runs no way %', (100 * c0) / runs); push('runs 3+ ways %', (100 * c3) / runs);
  for (const l of t.split('\n').filter((x) => /^MAP [a-z]+ [TB] /.test(x))) { const key = l.slice(4, l.indexOf(' (')), tries = num(l.match(/ways tried (\d+)/)[1]); push('tries ' + key, tries);
    for (const m of l.split('): ')[1].split('; ').map((x) => x.match(/^([a-z]+) picked ([\d.]+)% of offered, ([\d.]+)% of tries, works ([\d.]+)%/)).filter(Boolean)) { if (['squeeze', 'hhit', 'swap'].includes(m[1])) continue; push('way ' + key + ' ' + m[1] + ' share', num(m[3])); push('way ' + key + ' ' + m[1] + ' works', num(m[4])); } }
  for (const m of (line(t, 'COUNTERS').split(' | ')[0]).matchAll(/([a-z]+) [\d.]+% \((\d+)\/(\d+)\), stops ([\d.]+)%/g)) { add('cwp ' + m[1], +m[2]); add('cwo ' + m[1], +m[3]); }
  push('defend hidden', num((line(t, 'COUNTERS').match(/hidden way picked ([\d.]+)%/) || [])[1]));
  for (const m of line(t, 'R5 a bout').matchAll(/([A-Za-z -]+?) ([\d.]+)(?=[,) (]|$)/g)) push('r5 ' + m[1].trim(), num(m[2]));
  for (const l of t.split('\n').filter((x) => /^HABIT /.test(x))) { const m = l.match(/^HABIT ([a-z]+): wins ([\d.]+)%.*maxPair ([a-z>]+) ([\d.]+)%/); if (m) { push('habit ' + m[1], num(m[2])); push('habit ' + m[1] + ' max', num(m[4])); } }
  for (const l of t.split('\n').filter((x) => /^LINE /.test(x))) { const m = l.match(/^LINE ([a-z]+): wins ([\d.]+)%.*maxPair ([a-z>]+) ([\d.]+)%/); if (m) { push('line ' + m[1], num(m[2])); push('line ' + m[1] + ' max', num(m[4])); } }
}
const m = (k) => mean(acc[k] || []), out = [];
for (const [k, v] of Object.entries(acc)) out.push(k + ': ' + f1(mean(v)) + '  [' + v.map(f1).join(' / ') + ']');
console.log('FILES ' + T.length + '\n' + out.join('\n'));
const bars = [], B = (n, ok, v) => bars.push([n, ok, v]);
B('early endings 25-40%', m('early') >= 25 && m('early') <= 40, f1(m('early')));
const sty = ['hands', 'blade', 'anvil', 'vine'].map((s) => [s, m('style ' + s)]); B('styles 45-55', sty.every(([, x]) => x >= 45 && x <= 55), sty.map(([s, x]) => s + ' ' + f1(x)).join(', '));
const pv = Object.keys(acc).filter((k) => k.startsWith('pair ')).map((k) => [k.slice(5), m(k)]); B('pairs 40-60', pv.every(([, x]) => x >= 40 && x <= 60), pv.map(([k, x]) => k + ' ' + f1(x)).join(', '));
B('Hands v Vine and Blade v Vine 40-60', ['hands v vine', 'blade v vine'].every((k) => m('pair ' + k) >= 40 && m('pair ' + k) <= 60), f1(m('pair hands v vine')) + ' / ' + f1(m('pair blade v vine')));
const places = [...new Set(Object.keys(acc).filter((k) => k.startsWith('tries ')).map((k) => k.slice(6)))], over = [];
for (const p of places) { if (m('tries ' + p) < 20) continue; for (const k of Object.keys(acc).filter((k2) => k2.startsWith('way ' + p + ' ') && k2.endsWith(' share'))) if (m(k) > 70) over.push(p + ' ' + k.split(' ')[3] + ' ' + f1(m(k)) + '% (' + f1(m('tries ' + p)) + ' tries a seed)'); }
B('no way over 70% of tries in its place (20+ tries a seed)', !over.length, over.join('; ') || 'none');
B('Guard + Guard-in-a-hold under 35% of ground time', m('guard+hold') < 35, f1(m('guard+hold')) + ' (guard ' + f1(m('place guard')) + ' + hold ' + f1(m('place guard_hold')) + ')');
B('ground runs that win no way under 20%', m('runs no way %') < 20, f1(m('runs no way %')) + ' (3+ ways ' + f1(m('runs 3+ ways %')) + '%)');
const cws = Object.keys(sum).filter((k) => k.startsWith('cwo ') && sum[k] >= 40).map((k) => [k.slice(4), (100 * sum['cwp ' + k.slice(4)]) / sum[k], sum[k]]).sort((a, b) => b[1] - a[1]);
B('no counter picked over 75% of offers (40+ offers in all)', cws.every(([, x]) => x <= 75), cws.map(([k, x, o]) => k + ' ' + f1(x) + ' (' + o + ')').join(', '));
const hs = Object.keys(sum).filter((k) => k.startsWith('hold ') && sum[k] >= 10).map((k) => [k.slice(5), (100 * (sum['tap ' + k.slice(5)] || 0)) / sum[k], sum[k]]);
B('each hold finishes 15-45% (10+ holds in all)', hs.every(([, x]) => x >= 15 && x <= 45), hs.map(([k, x, n]) => k + ' ' + f1(x) + '% of ' + n).join(', '));
B('Back 3%+ of ground time', m('back+hold') >= 3, f1(m('back+hold')));
B('holds 1.0+ a bout', m('holds a bout') >= 1, f1(m('holds a bout')));
B('chain 2-5', m('chain whole') >= 2 && m('chain whole') <= 5, f1(m('chain whole')));
const own = Object.keys(acc).filter((k) => k.startsWith('own ')).map((k) => [k.slice(4), m(k)]).filter(([, x]) => x < 35); B('own-place cells under 35%: fewer than 4', own.length < 4, own.map(([k, x]) => k + ' ' + f1(x)).join(', ') || 'none');
if (acc['habit teep']) B('standing habits under 60 (teep, grind)', m('habit teep') < 60 && m('habit grind') < 60, 'teep ' + f1(m('habit teep')) + ', grind ' + f1(m('habit grind')));
B('(report) taps share of stoppages', true, f1(m('taps share')));
console.log('\nBARS'); for (const [n, ok, v] of bars) console.log((ok ? 'PASS ' : 'MISS ') + n + ': ' + v);
