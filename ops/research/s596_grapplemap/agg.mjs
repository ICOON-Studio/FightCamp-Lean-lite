// GRAPPLEMAP2: the 4-seed means and every bar, from the sim's text tables.  node agg.mjs <file> [<file> ...]
import fs from 'node:fs';
const files = process.argv.slice(2), T = files.map((f) => fs.readFileSync(f, 'utf8'));
const num = (s) => parseFloat(s), mean = (a) => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length), f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
const line = (t, head) => (t.split('\n').find((l) => l.startsWith(head)) || '');
const pairsOf = (l) => Object.fromEntries([...l.matchAll(/([a-z]+(?: v |>)[a-z]+) ([\d.]+)%/g)].map((m) => [m[1], num(m[2])]));
const acc = {}, push = (k, v) => { if (!Number.isNaN(v)) (acc[k] ||= []).push(v); };
for (const t of T) {
  const st = line(t, 'STYLES '); for (const m of st.matchAll(/(hands|blade|anvil|vine) ([\d.]+)%/g)) push('style ' + m[1], num(m[2])); push('early', num((st.match(/ending early ([\d.]+)%/) || [])[1]));
  for (const [k, v] of Object.entries(pairsOf(line(t, 'PAIRS ')))) push('pair ' + k, v);
  push('taps share', num((line(t, 'REV2').match(/taps [\d.]+ \(([\d.]+)% of stoppages/) || [])[1])); push('holds a bout', num((line(t, 'REV2').match(/, holds ([\d.]+), taps/) || [])[1]));
  for (const [k, v] of Object.entries(pairsOf(line(t, 'OWN PLACE').split(') ').slice(1).join(') ')))) push('own ' + k, v);
  const mp = line(t, 'MAP places'); push('chain inside', num((mp.match(/ways won inside ([\d.]+)/) || [])[1])); push('chain whole', num((mp.match(/holds put on\) ([\d.]+)/) || [])[1]));
  for (const m of mp.split(' | ')[0].matchAll(/([a-z_]+) ([\d.]+)%/g)) push('place ' + m[1], num(m[2]));
  for (const l of t.split('\n').filter((x) => /^MAP [a-z]+ [TB] /.test(x))) { const key = l.slice(4, l.indexOf(' (')), tries = num(l.match(/ways tried (\d+)/)[1]);
    push('tries ' + key, tries); for (const m of l.split('): ')[1].split('; ').map((x) => x.match(/^([a-z]+) picked ([\d.]+)% of offered, ([\d.]+)% of tries, works ([\d.]+)%/)).filter(Boolean)) { if (m[1] === 'squeeze' || m[1] === 'hhit') continue; push('way ' + key + ' ' + m[1] + ' share', num(m[3])); push('way ' + key + ' ' + m[1] + ' works', num(m[4])); push('way ' + key + ' ' + m[1] + ' picked', num(m[2])); } }
  for (const l of t.split('\n').filter((x) => /^(HABIT|LINE) /.test(x))) { const m = l.match(/^(HABIT|LINE) ([a-z]+): wins ([\d.]+)%.*maxPair ([a-z>]+) ([\d.]+)%/); if (m) { push(m[1].toLowerCase() + ' ' + m[2], num(m[3])); push(m[1].toLowerCase() + ' ' + m[2] + ' max', num(m[5])); (acc['maxpair ' + m[2]] ||= []).push(m[4]); } }
  for (const m of (line(t, '  leads under 3%').split(': ')[1] || '').matchAll(/([a-z]+) ([\d.]+)%/g)) (acc['lead<3 ' + m[1]] ||= []).push(num(m[2]));
  for (const m of (line(t, '  answers under 3%').split(': ')[1] || '').matchAll(/([a-z]+) ([\d.]+)%/g)) (acc['ans<3 ' + m[1]] ||= []).push(num(m[2]));
}
const out = [];
for (const [k, v] of Object.entries(acc)) out.push(k + ': ' + (typeof v[0] === 'string' ? v.join(' / ') : f1(mean(v)) + '  [' + v.map(f1).join(' / ') + ']'));
console.log('FILES ' + files.length + '\n' + out.join('\n'));
// THE BARS
const m = (k) => mean(acc[k] || []), bars = [];
const styles = ['hands', 'blade', 'anvil', 'vine'].map((s) => m('style ' + s)); bars.push(['styles 42-58', styles.every((x) => x >= 42 && x <= 58), styles.map(f1).join(' / ')]);
const pk = Object.keys(acc).filter((k) => k.startsWith('pair ')), pv = pk.map((k) => [k.slice(5), m(k)]); bars.push(['pairings 40-60', pv.every(([, x]) => x >= 40 && x <= 60), pv.filter(([, x]) => x < 40 || x > 60).map(([k, x]) => k + ' ' + f1(x)).join(', ') || 'all in']);
const ok = Object.keys(acc).filter((k) => k.startsWith('own ')).map((k) => [k.slice(4), m(k)]); bars.push(['own place 40+', ok.every(([, x]) => x >= 40), ok.filter(([, x]) => x < 40).map(([k, x]) => k + ' ' + f1(x)).join(', ') || 'all in']);
bars.push(['early endings 25-40', m('early') >= 25 && m('early') <= 40, f1(m('early'))]);
bars.push(['taps 15-25% of stoppages', m('taps share') >= 15 && m('taps share') <= 25, f1(m('taps share'))]);
bars.push(['holds 1.0+ a bout', m('holds a bout') >= 1, f1(m('holds a bout'))]);
const hl = Object.keys(acc).filter((k) => / max$/.test(k)).map((k) => [k.slice(0, -4), m(k)]); bars.push(['no habit or line over 60 in a pairing (4-seed mean of the worst cell)', hl.every(([, x]) => x <= 60), hl.map(([k, x]) => k + ' ' + f1(x)).join(', ')]);
// the map's own bars: no way takes over 60% of the ways tried in its place (a dead node), 2+ live ways (picked 3%+ of offered, works 15%+) for each place and role reached 20+ times a seed
const places = [...new Set(Object.keys(acc).filter((k) => k.startsWith('tries ')).map((k) => k.slice(6)))];
const dead = [], few = [];
for (const p of places) { const ways = Object.keys(acc).filter((k) => k.startsWith('way ' + p + ' ') && k.endsWith(' share')).map((k) => [k.split(' ')[3], m(k), m(k.replace(' share', ' works')), m(k.replace(' share', ' picked'))]);
  if (m('tries ' + p) < 20) continue; const top = ways.sort((a, b) => b[1] - a[1])[0]; if (top && top[1] > 60) dead.push(p + ': ' + top[0] + ' ' + f1(top[1]) + '% of tries (works ' + f1(top[2]) + '%)');
  const live = ways.filter((w) => w[3] >= 3 && w[2] >= 15); if (live.length < 2) few.push(p + ': ' + (live.map((w) => w[0]).join('/') || 'none')); }
bars.push(['no dead place, read 1: no way takes over 60% of the ways tried in its place', !dead.length, dead.join('; ') || 'none']);
{ const hi = []; for (const p of places) { if (m('tries ' + p) < 20) continue; for (const k of Object.keys(acc).filter((k2) => k2.startsWith('way ' + p + ' ') && k2.endsWith(' works'))) { const w = k.split(' ')[3]; if (w === 'frame') continue; if (m(k) > 60 && m(k.replace(' works', ' share')) >= 5) hi.push(p + ': ' + w + ' works ' + f1(m(k)) + '% (' + f1(m(k.replace(' works', ' share'))) + '% of tries)'); } }
  bars.push(['no dead place, read 2 (the bar): no way out WORKS over 60% of the time (Frame not counted: it stays in the place; ways under 5% of the tries not counted)', !hi.length, hi.join('; ') || 'none']); }
bars.push(['2+ live ways in every place reached (picked 3%+, works 15%+)', !few.length, few.join('; ') || 'all']);
bars.push(['ground chain 2-5 (the way down + ways won + holds put on)', m('chain whole') >= 2 && m('chain whole') <= 5, f1(m('chain whole')) + ' (ways won inside a run ' + f1(m('chain inside')) + ')']);
console.log('\nBARS'); for (const [n, pass, v] of bars) console.log((pass ? 'PASS ' : 'MISS ') + n + ': ' + v);
