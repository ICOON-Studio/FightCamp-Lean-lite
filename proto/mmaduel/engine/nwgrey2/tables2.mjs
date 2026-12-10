// NWGREY2 tables. Run from proto/mmaduel/engine.
//   node nwgrey2/tables2.mjs search <dir> <placed>   rows <dir>/rows/s<placed>_all_*.jsonl (+ r<placed>_all_*.jsonl refine) -> markdown + search_<placed>.json
//   node nwgrey2/tables2.mjs top <dir> <placed> [k]  the top k builds of the screen as a list (to refine)
//   node nwgrey2/tables2.mjs swing <dir> <placed>    rows w<placed>_<code>_*.jsonl v w<placed>_none_*.jsonl (paired seeds), owners only
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { BARS, NAMES, ARTS, bars, variant } from './build2.mjs';
import { RULES as R1, RULES2 } from '../nwgrey1/thr.mjs';
const RULES = { ...R1, ...RULES2 };
import { RULE_OF } from './load2.mjs';
const [mode, dir, pArg, kArg] = process.argv.slice(2), placed = +pArg, RD = join(dir, 'rows');
const read = (pre) => { const o = {}; if (!existsSync(RD)) return o; for (const f of readdirSync(RD).filter((f) => f.startsWith(pre) && f.endsWith('.jsonl'))) for (const l of readFileSync(join(RD, f), 'utf8').split('\n')) if (l) { const r = JSON.parse(l); (o[r.b] = o[r.b] || []).push(r); } return o; };
const S = JSON.parse(readFileSync(join(dir, 'sample_' + placed + '.json'), 'utf8')), byId = Object.fromEntries(S.map((b) => [b.id, b]));
const field = JSON.parse(readFileSync(join(dir, 'field_' + placed + '.json'), 'utf8')), today = field.slice(0, 4).map((b) => b.id);
const win = (l) => l.reduce((n, r) => n + r.w, 0) / l.length, pct = (x) => (100 * x).toFixed(1);
const topBars = (b) => { const x = bars(b), m = Math.max(...BARS.map((k) => x[k])); return BARS.filter((k) => x[k] === m); };
// pure: the art's two bars are the build's two highest (ties allowed) and hold at least half of the placed points; else mixed
const pure = (b) => { const x = bars(b), A = ARTS[b.art], rest = Math.max(...BARS.filter((k) => k !== A.p && k !== A.s).map((k) => x[k])); return x[A.p] > rest && x[A.s] >= rest; };
const TAG = process.env.NW_TAG || 'all', SP = process.env.NW_SP || 's';
const scored = () => { const a = read(SP + placed + '_' + TAG + '_'), r = read('r' + placed + '_' + TAG + '_'), o = {}; for (const id of new Set([...Object.keys(a), ...Object.keys(r)])) { const l = [...(a[id] || []), ...(r[id] || [])]; if (byId[id]) o[id] = { b: byId[id], w: win(l), n: l.length }; } return Object.values(o).sort((p, q) => q.w - p.w); };
if (mode === 'top') {
  const k = +(kArg || 40), R = scored().slice(0, k).map((x) => x.b);
  writeFileSync(join(dir, 'top_' + placed + '.json'), JSON.stringify(R));
  console.log('top ' + R.length + ' of the screen -> ' + join(dir, 'top_' + placed + '.json'));
} else if (mode === 'search') {
  const ranked = scored(), deepN = Math.max(...ranked.map((x) => x.n)), deep = ranked.filter((x) => x.n >= Math.min(160, deepN)), top20 = deep.slice(0, 20);
  const line = (x) => '| ' + x.b.id.replace('nw2_', '') + (today.includes(x.b.id) ? ' **(today)**' : '') + ' | ' + x.b.art + ' | ' + BARS.map((k) => bars(x.b)[k]).join(' / ') + ' | ' + topBars(x.b).map((k) => NAMES[k]).join(' + ') + ' | ' + (pure(x.b) ? 'pure' : 'mixed') + ' | ' + pct(x.w) + ' | ' + x.n + ' |';
  const inBand = (l) => l.filter((x) => x.w >= 0.5 && x.w <= 0.58);
  const tops = new Set(top20.flatMap((x) => topBars(x.b))), p10 = deep.slice(0, 10);
  const best = {}; for (const k of BARS) best[k] = deep.find((y) => topBars(y.b).includes(k)) || ranked.find((y) => topBars(y.b).includes(k));
  const artAvg = {}; for (const x of ranked) (artAvg[x.b.art] = artAvg[x.b.art] || []).push(x.w);
  // distinct builds in the band: distinct bar lines; and distinct SHAPES (the build's bars ranked: which two bars lead) - the owner's 'look diverse'
  const band = inBand(ranked), shapes = new Set(band.map((x) => x.b.art + ':' + BARS.slice().sort((p, q) => bars(x.b)[q] - bars(x.b)[p]).slice(0, 2).sort().join('+')));
  const out = { variant: variant(), placed, screened: ranked.length, deep: deep.length, deepMin: Math.min(160, deepN), maxDeep: deep[0] && deep[0].w, over58: deep.filter((x) => x.w > 0.58).map((x) => x.b.id), bandDeep: inBand(deep).length, bandAll: band.length, shapes: shapes.size, tops: [...tops], pureTop10: p10.filter((x) => pure(x.b)).length, mixedTop10: p10.filter((x) => !pure(x.b)).length,
    byArt: Object.fromEntries(Object.entries(artAvg).map(([a, l]) => [a, { mean: l.reduce((p, q) => p + q, 0) / l.length, best: Math.max(...l), n: l.length, band: l.filter((w) => w >= 0.5 && w <= 0.58).length }])),
    today: today.map((id) => ranked.find((x) => x.b.id === id)).filter(Boolean).map((x) => ({ id: x.b.id, w: x.w, n: x.n })), points: ranked.map((x) => ({ id: x.b.id, art: x.b.art, w: x.w, n: x.n, bars: BARS.map((k) => bars(x.b)[k]) })) };
  writeFileSync(join(dir, 'search_' + placed + '.json'), JSON.stringify(out));
  console.log('#### ' + variant() + ' at ' + placed + ' placed: the top 20 (' + deep.length + ' builds with ' + out.deepMin + '+ bouts; ' + ranked.length + ' screened)\n');
  console.log('| build | art | Power / Speed / Wrestling / Ground / Ring IQ / Cardio | top bar | pure / mixed | win % v the field | bouts |\n|---|---|---|---|---|---:|---:|\n' + top20.map(line).join('\n'));
  console.log('\n| attribute | best build where it is the top bar | win % | bouts |\n|---|---|---:|---:|\n' + BARS.map((k) => { const x = best[k]; return '| ' + NAMES[k] + ' | ' + (x ? x.b.id.replace('nw2_', '') : '-') + ' | ' + (x ? pct(x.w) : '-') + ' | ' + (x ? x.n : '-') + ' |'; }).join('\n'));
  console.log('\n| art | mean win % (every screened build) | best | builds | in 50-58% |\n|---|---:|---:|---:|---:|\n' + Object.entries(out.byArt).map(([a, v]) => '| ' + a + ' | ' + pct(v.mean) + ' | ' + pct(v.best) + ' | ' + v.n + ' | ' + v.band + ' |').join('\n'));
  console.log('\nToday\'s four: ' + out.today.map((t) => t.id.replace('nw2_', '') + ' ' + pct(t.w) + '% (' + t.n + ')').join(', '));
  console.log('\nRESULT: search ' + placed + ' placed -> best ' + pct(out.maxDeep) + '% (' + (out.over58.length ? out.over58.length + ' above 58: FAIL' : 'none above 58') + '); top bars in the top 20: ' + out.tops.map((k) => NAMES[k]).join(', ') + ' (' + out.tops.length + '/6); top 10 pure ' + out.pureTop10 + ' / mixed ' + out.mixedTop10 + '; DIVERSITY: ' + out.bandAll + ' distinct builds in 50-58% of ' + ranked.length + ' screened (' + out.shapes + ' distinct shapes: art + its two leading bars), ' + out.bandDeep + ' of ' + deep.length + ' refined');
} else if (mode === 'swing') {
  const none = read('w' + placed + '_none_'), o = ['| threshold | the rule | owners (bouts) | owners win % none -> alone | swing (points) | 2-5? | fires a bout |', '|---|---|---:|---|---:|---|---:|'];
  const sw = {};
  for (const code of Object.keys(RULE_OF)) {
    const al = read('w' + placed + '_' + code + '_'), rule = RULE_OF[code]; let a = 0, b = 0, n = 0, fires = 0, own = 0;
    for (const [id, l] of Object.entries(al)) { const base = none[id]; if (!base) continue; own++; const key = (r) => r.o + '#' + r.i, m = new Map(base.map((r) => [key(r), r])); for (const r of l) { const z = m.get(key(r)); if (!z) continue; a += z.w; b += r.w; n++; fires += r.nw[rule] || 0; } }
    if (!n) { o.push('| ' + code + ' | ' + RULES[rule] + ' | 0 | - | - | - | - |'); continue; }
    const d = 100 * (b - a) / n; sw[code] = d;
    o.push('| ' + code + ' | ' + RULES[rule] + ' | ' + own + ' (' + n + ') | ' + pct(a / n) + ' -> ' + pct(b / n) + ' | ' + (d >= 0 ? '+' : '') + d.toFixed(1) + ' | ' + (Math.abs(d) > 6 ? '**above 6**' : d >= 2 && d <= 5 ? 'yes' : 'no') + ' | ' + (fires / n).toFixed(2) + ' |');
  }
  const v = Object.values(sw);
  console.log(o.join('\n') + '\n\nRESULT: swing ' + placed + ' placed -> ' + v.filter((d) => d >= 2 && d <= 5).length + '/' + v.length + ' thresholds move their owners 2-5 points, ' + v.filter((d) => Math.abs(d) > 6).length + ' above 6, ' + v.filter((d) => d < 2).length + ' under 2');
}
