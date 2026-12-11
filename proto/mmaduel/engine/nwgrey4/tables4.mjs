// NWGREY4 tables. Run from proto/mmaduel/engine. Rows: MMA_ROWS (default E:/FightCamp/wt_tmp/NWGREY4/rows).
//   node nwgrey4/tables4.mjs swing <prefix...>   node rows: each code v 'none' on the same builds / opponents / seeds (a signature row
//       is keyed CODE/arm). The bar (worth one bar point): a node +1.5 to +3.5 (aim 1.5-2.5), a capstone +3 to +5, a signature +2 to +5.
//   node nwgrey4/tables4.mjs fixed <prefix...>   the fixed-plan grid (as nwgrey3)
//   node nwgrey4/tables4.mjs rr <rows dir> <prefix> <out.json>   the top 20 against each other: the cap (58)
//   node nwgrey4/tables4.mjs search <dir> <level>   rows <dir>/rows/s<level>_*.jsonl (+ r<level>_*) -> markdown + search_<level>.json
//   node nwgrey4/tables4.mjs top <dir> <level> [k]
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { NODES, SIG_CODES, sigId, isCap, treeCost } from './tree4.mjs';
const [mode, ...rest] = process.argv.slice(2), RD = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/NWGREY4/rows';
export const rows = (pre, dir = RD) => readdirSync(dir).filter((f) => f.startsWith(pre) && f.endsWith('.jsonl')).flatMap((f) => readFileSync(join(dir, f), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)));
const mean = (l) => l.reduce((p, q) => p + q, 0) / l.length;
export const barOf = (k) => (k.includes('/') ? [2, 5] : isCap(k) ? [3, 5] : [1.5, 3.5]);
export function swing(R) {
  const base = new Map(), by = {};
  for (const r of R) if (r.code === 'none') base.set(r.b + '#' + r.o + '#' + r.i, r.w);
  for (const r of R) {
    if (r.code === 'none') continue; const z = base.get(r.b + '#' + r.o + '#' + r.i); if (z == null) continue;
    const key = SIG_CODES.includes(r.code) ? r.code + '/' + r.sigs : r.code, x = (by[key] = by[key] || { d: [], f: 0, n: 0 });
    x.d.push(100 * (r.w - z)); x.n++; x.f += (r.nw && r.nw[SIG_CODES.includes(r.code) ? sigId(r.code) : r.code]) || 0;
    if (r.code === 'BO3') x.f += 0; // BO3 marks 'BO3' when it pays
  }
  const out = {};
  for (const [k, x] of Object.entries(by)) { const m = mean(x.d), sd = Math.sqrt(x.d.reduce((s, v) => s + (v - m) ** 2, 0) / Math.max(1, x.d.length - 1)), [lo, hi] = barOf(k); out[k] = { d: m, se: sd / Math.sqrt(x.d.length), fires: x.f / x.n, n: x.n, bar: m >= lo && m <= hi, lo, hi }; }
  return out;
}
if (mode === 'swing') {
  // prefixes given as a,b (comma) form one group: a code's rows come from the LAST prefix that has it ('none' from any) - round 2 over round 1
  const all = {};
  for (const grp of rest) {
    const P = grp.split(','), R = P.map((p) => rows(p)), last = {};
    R.forEach((l, i) => l.forEach((r) => { if (r.code !== 'none') last[SIG_CODES.includes(r.code) ? r.code + '/' + r.sigs : r.code] = i; }));
    Object.assign(all, swing(R.flatMap((l, i) => l.filter((r) => r.code === 'none' || last[SIG_CODES.includes(r.code) ? r.code + '/' + r.sigs : r.code] === i))));
  }
  const L = ['| node | what it does | trigger -> feeds | cost | swing (points) | +-SE | fires a bout | bar |', '|---|---|---|---:|---:|---:|---:|---|'];
  for (const [k, x] of Object.entries(all)) { const c = k.split('/')[0]; L.push('| ' + k + ' ' + NODES[c][0] + ' | ' + NODES[c][1] + ' | ' + NODES[c][2] + ' | ' + (isCap(c) ? 2 : 1) + ' | ' + (x.d >= 0 ? '+' : '') + x.d.toFixed(1) + ' | ' + x.se.toFixed(1) + ' | ' + x.fires.toFixed(2) + ' | ' + (x.bar ? 'in' : x.d > x.hi ? '**above ' + x.hi + '**' : 'under') + ' |'); }
  console.log(L.join('\n'));
  const v = Object.entries(all), nodes = v.filter(([k]) => !k.includes('/'));
  console.log('\nRESULT: swing -> ' + nodes.filter(([, x]) => x.bar).length + '/' + nodes.length + ' nodes inside their bar (1.5-3.5, capstone 3-5), ' + nodes.filter(([, x]) => x.d > x.hi).length + ' above, ' + nodes.filter(([, x]) => x.d < x.lo).length + ' under');
  for (const a of ['A', 'B', 'A2', 'A3']) { const s = v.filter(([k]) => k.endsWith('/' + a)); if (s.length) console.log('RESULT: signatures arm ' + a + ' -> ' + s.filter(([, x]) => x.bar).length + '/' + s.length + ' inside +2..+5, ' + s.filter(([, x]) => x.d > 5).length + ' above 5, mean ' + mean(s.map(([, x]) => x.d)).toFixed(1)); }
  if (process.env.NW_OUT) writeFileSync(process.env.NW_OUT, JSON.stringify({ nodes: all }, null, 1));
}
if (mode === 'fixed') for (const pre of rest) {
  const by = {}; for (const r of rows(pre)) { const x = (by[r.plan] = by[r.plan] || { w: 0, n: 0, sig: 0 }); x.w += r.w; x.n++; x.sig += r.sig || 0; }
  const L = Object.entries(by).map(([p, x]) => [p, 100 * x.w / x.n, x.n, x.sig / x.n]).sort((a, b) => b[1] - a[1]);
  console.log('| plan | win % v LOOKAHEAD | bouts | signatures a bout |\n|---|---:|---:|---:|\n' + L.slice(0, 10).map(([p, w, n, s]) => '| ' + p + ' | ' + w.toFixed(1) + ' | ' + n + ' | ' + s.toFixed(2) + ' |').join('\n'));
  console.log('RESULT: fixed ' + pre + ' -> best ' + L[0][0] + ' ' + L[0][1].toFixed(1) + '% (' + L[0][2] + ' bouts) of ' + L.length + ' plans' + (L[0][1] >= 60 ? ' (FAIL: 60 or above)' : ' (under 60: pass)'));
  if (process.env.NW_TOP) writeFileSync(process.env.NW_TOP, L.filter((x) => !x[0].endsWith('/SIG')).slice(0, +(process.env.NW_K || 10)).map((x) => x[0]).join(','));
}
if (mode === 'rr') {
  const [dir, pre, outF] = rest, o = {};
  for (const r of rows(pre, dir)) if (r.b !== r.o) (o[r.b] = o[r.b] || []).push(r.w);
  const L = Object.entries(o).map(([id, l]) => ({ id, w: 100 * mean(l), n: l.length })).sort((p, q) => q.w - p.w), art = {};
  for (const x of L) (art[x.id.split('_')[1]] = art[x.id.split('_')[1]] || []).push(x.w);
  console.log('| build | tree | win % v the other 19 | bouts |\n|---|---|---:|---:|\n' + L.map((x) => '| ' + x.id.replace('nw2_', '').split('~')[0] + ' | ' + (x.id.split('~')[1] || '-') + ' | ' + x.w.toFixed(1) + ' | ' + x.n + ' |').join('\n'));
  const out = { best: L[0].w, over: L.filter((x) => x.w > 58).length, n: L.length, byArt: Object.fromEntries(Object.entries(art).map(([a, l]) => [a, { n: l.length, mean: mean(l) }])), list: L };
  console.log('RESULT: round robin ' + pre + ' -> best ' + out.best.toFixed(1) + '%, ' + out.over + ' of ' + out.n + ' above 58' + (out.over ? ' (FAIL)' : ' (pass)') + '; by art ' + Object.entries(out.byArt).map(([a, v]) => a + ' ' + v.n + ' builds ' + v.mean.toFixed(1)).join(', '));
  writeFileSync(outF, JSON.stringify(out));
}
if (mode === 'search' || mode === 'top') {
  const { BARS, NAMES, ARTS, bars, setVariant, variant } = await import('../nwgrey2/build2.mjs');
  if (!process.env.NW_MAP) setVariant('G');
  const [dir, lArg, kArg] = rest, level = +lArg, R2 = join(dir, 'rows');
  const S = JSON.parse(readFileSync(join(dir, 'sample_' + level + '.json'), 'utf8')), byId = Object.fromEntries(S.map((b) => [b.id, b]));
  const field = JSON.parse(readFileSync(join(dir, 'field_' + level + '.json'), 'utf8')), today = field.slice(0, 4).map((b) => b.id);
  const read = (pre) => { const o = {}; if (!existsSync(R2)) return o; for (const r of rows(pre, R2)) (o[r.b] = o[r.b] || []).push(r); return o; };
  const a = read('s' + level + '_'), r = read('r' + level + '_'), ranked = [];
  for (const id of new Set([...Object.keys(a), ...Object.keys(r)])) { const l = [...(a[id] || []), ...(r[id] || [])]; if (byId[id]) ranked.push({ b: byId[id], w: mean(l.map((x) => x.w)), n: l.length, nw: l }); }
  ranked.sort((p, q) => q.w - p.w);
  if (mode === 'top') { const k = +(kArg || 40), T = ranked.slice(0, k).map((x) => x.b); writeFileSync(join(dir, 'top_' + level + '.json'), JSON.stringify(T)); console.log('top ' + T.length + ' -> ' + join(dir, 'top_' + level + '.json')); process.exit(0); }
  const pct = (x) => (100 * x).toFixed(1), nodes = (b) => treeCost(b.tree);
  const topBars = (b) => { const x = bars(b), m = Math.max(...BARS.map((k) => x[k])); return BARS.filter((k) => x[k] === m); };
  const pure = (b) => { const x = bars(b), A = ARTS[b.art], rr = Math.max(...BARS.filter((k) => k !== A.p && k !== A.s).map((k) => x[k])); return x[A.p] > rr && x[A.s] >= rr; };
  const deepN = Math.max(...ranked.map((x) => x.n)), deep = ranked.filter((x) => x.n >= Math.min(160, deepN)), top20 = deep.slice(0, 20), p10 = deep.slice(0, 10);
  const band = ranked.filter((x) => x.w >= 0.5 && x.w <= 0.58), shapes = new Set(band.map((x) => x.b.art + ':' + BARS.slice().sort((p, q) => bars(x.b)[q] - bars(x.b)[p]).slice(0, 2).sort().join('+') + ':' + (x.b.tree || []).map((k) => k.slice(0, 2)).filter((v, i, l) => l.indexOf(v) === i).sort().join('')));
  const artAvg = {}; for (const x of ranked) (artAvg[x.b.art] = artAvg[x.b.art] || []).push(x);
  const fires = {}; for (const x of ranked) for (const row of x.nw) for (const [k, v] of Object.entries(row.nw || {})) if (k !== 'CARL') { const f = (fires[k] = fires[k] || { s: 0, n: 0 }); f.s += v; }
  const owners = {}; for (const x of ranked) for (const k of x.b.tree || []) owners[k] = (owners[k] || 0) + x.n;
  const fireRate = Object.fromEntries(Object.entries(fires).filter(([k]) => owners[k.replace('sig_', '')]).map(([k, f]) => [k, f.s / owners[k.replace('sig_', '')]]));
  const best = {}; for (const k of BARS) best[k] = deep.find((y) => topBars(y.b).includes(k)) || ranked.find((y) => topBars(y.b).includes(k));
  const byK = {}; for (const x of ranked) { const k = nodes(x.b); (byK[k] = byK[k] || []).push(x.w); }
  const out = { variant: variant(), level, screened: ranked.length, deep: deep.length, maxDeep: deep[0] && deep[0].w, over58: deep.filter((x) => x.w > 0.58).length, over65: deep.filter((x) => x.w > 0.65).length, over70: deep.filter((x) => x.w > 0.7).length, over80: deep.filter((x) => x.w > 0.8).length,
    bandAll: band.length, shapes: shapes.size, tops: [...new Set(top20.flatMap((x) => topBars(x.b)))], pureTop10: p10.filter((x) => pure(x.b)).length, mixedTop10: p10.filter((x) => !pure(x.b)).length,
    top20nodes3: top20.filter((x) => nodes(x.b) >= 3).length, top20nodesMean: mean(top20.map((x) => nodes(x.b))),
    byK: Object.fromEntries(Object.entries(byK).map(([k, l]) => [k, { n: l.length, mean: mean(l) }])), fireRate,
    byArt: Object.fromEntries(Object.entries(artAvg).map(([a, l]) => [a, { mean: mean(l.map((x) => x.w)), best: Math.max(...l.map((x) => x.w)), n: l.length, band: l.filter((x) => x.w >= 0.5 && x.w <= 0.58).length }])),
    today: today.map((id) => ranked.find((x) => x.b.id === id)).filter(Boolean).map((x) => ({ id: x.b.id, w: x.w, n: x.n })),
    points: ranked.map((x) => ({ id: x.b.id, art: x.b.art, w: x.w, n: x.n, k: nodes(x.b), bars: BARS.map((k) => bars(x.b)[k]) })) };
  writeFileSync(join(dir, 'search_' + level + '.json'), JSON.stringify(out));
  const line = (x) => '| ' + x.b.id.replace('nw2_', '').split('~')[0] + (today.includes(x.b.id) ? ' **(today)**' : '') + ' | ' + ((x.b.tree || []).join(' ') || '-') + ' | ' + BARS.map((k) => bars(x.b)[k]).join(' / ') + ' | ' + nodes(x.b) + ' | ' + topBars(x.b).map((k) => NAMES[k]).join(' + ') + ' | ' + (pure(x.b) ? 'pure' : 'mixed') + ' | ' + pct(x.w) + ' | ' + x.n + ' |';
  console.log('#### level ' + level + ': the top 20 v the field (' + deep.length + ' refined; ' + ranked.length + ' screened)\n');
  console.log('| build | tree (node points) | Power / Speed / Wrestling / Ground / Ring IQ / Cardio | node points | top bar | pure / mixed | win % v the field | bouts |\n|---|---|---|---:|---|---|---:|---:|\n' + top20.map(line).join('\n'));
  console.log('\n| attribute | best build where it is the top bar | win % | bouts |\n|---|---|---:|---:|\n' + BARS.map((k) => { const x = best[k]; return '| ' + NAMES[k] + ' | ' + (x ? x.b.id.replace('nw2_', '') : '-') + ' | ' + (x ? pct(x.w) : '-') + ' | ' + (x ? x.n : '-') + ' |'; }).join('\n'));
  console.log('\n| art | mean win % (every screened build) | best | builds | in 50-58% |\n|---|---:|---:|---:|---:|\n' + Object.entries(out.byArt).map(([a, v]) => '| ' + a + ' | ' + pct(v.mean) + ' | ' + pct(v.best) + ' | ' + v.n + ' | ' + v.band + ' |').join('\n'));
  console.log('\n| node points | builds | mean win % |\n|---:|---:|---:|\n' + Object.entries(out.byK).map(([k, v]) => '| ' + k + ' | ' + v.n + ' | ' + pct(v.mean) + ' |').join('\n'));
  console.log('\nRule fires per owner-bout above 2: ' + (Object.entries(fireRate).filter(([, v]) => v > 2).map(([k, v]) => k + ' ' + v.toFixed(2)).join(', ') || 'none'));
  console.log('Today\'s four: ' + out.today.map((t) => t.id.replace('nw2_', '') + ' ' + pct(t.w) + '% (' + t.n + ')').join(', '));
  console.log('\nRESULT: search level ' + level + ' -> best ' + pct(out.maxDeep) + '% v the field (' + out.over58 + ' above 58, ' + out.over65 + ' above 65, ' + out.over70 + ' above 70, ' + out.over80 + ' above 80); art means ' + Object.entries(out.byArt).map(([a, v]) => a + ' ' + pct(v.mean)).join(' / ') + '; top 20: ' + out.top20nodes3 + ' builds with 3+ node points (mean ' + out.top20nodesMean.toFixed(1) + '); top bars ' + out.tops.length + '/6; top 10 pure ' + out.pureTop10 + ' / mixed ' + out.mixedTop10 + '; DIVERSITY ' + out.bandAll + ' builds in 50-58% (' + out.shapes + ' shapes: art + two leading bars + trees)');
}
