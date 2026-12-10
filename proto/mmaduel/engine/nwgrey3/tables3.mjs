// NWGREY3 tables. Run from proto/mmaduel/engine.
//   node nwgrey3/tables3.mjs grow <rows prefix...>   the +11 swing by art (run end - start, v the same field) and the bar (factor 1.5)
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const [mode, ...rest] = process.argv.slice(2), RD = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/NWGREY3/rows';
export const rows = (pre) => readdirSync(RD).filter((f) => f.startsWith(pre) && f.endsWith('.jsonl')).flatMap((f) => readFileSync(join(RD, f), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)));
const mean = (l) => l.reduce((p, q) => p + q, 0) / l.length;
export function grow(R) {
  const by = {}; for (const r of R) ((by[r.art] = by[r.art] || { 9: [], 20: [] })[r.lvl]).push(r.w);
  const o = {}; for (const [a, v] of Object.entries(by)) o[a] = { s: 100 * mean(v[9]), e: 100 * mean(v[20]), d: 100 * (mean(v[20]) - mean(v[9])), n: v[9].length + v[20].length };
  const str = ['BOXING', 'KICKBOXING'].filter((a) => o[a]), gr = ['WRESTLING', 'BJJ'].filter((a) => o[a]);
  const sMax = Math.max(...str.map((a) => o[a].d)), gMin = Math.min(...gr.map((a) => o[a].d));
  return { o, ratio: sMax / gMin, pass: gMin > 0 && sMax / gMin <= 1.5 };
}
// paired (grow2 rows): the swing is the mean of each pair's (run end - start), its standard error from the pairs
export function grow2(R) {
  const P = {}; for (const r of R) { const k = r.art + ':' + r.k, p = (P[k] = P[k] || { art: r.art, 9: [], 20: [] }); p[r.lvl].push(r.w); }
  const by = {}; for (const p of Object.values(P)) (by[p.art] = by[p.art] || []).push({ s: mean(p[9]), e: mean(p[20]) });
  const o = {}; for (const [a, l] of Object.entries(by)) { const d = l.map((x) => 100 * (x.e - x.s)), m = mean(d), sd = Math.sqrt(d.reduce((s, x) => s + (x - m) ** 2, 0) / Math.max(1, d.length - 1)); o[a] = { s: 100 * mean(l.map((x) => x.s)), e: 100 * mean(l.map((x) => x.e)), d: m, se: sd / Math.sqrt(d.length), n: l.length }; }
  const sMax = Math.max(o.BOXING.d, o.KICKBOXING.d), gMin = Math.min(o.WRESTLING.d, o.BJJ.d);
  return { o, ratio: sMax / gMin, pass: gMin > 0 && sMax / gMin <= 1.5 };
}
if (mode === 'grow2') {
  const out = {};
  for (const pre of rest) {
    const g = grow2(rows(pre)), v = pre.replace(/^g2_/, '').replace(/_$/, ''); out[v] = { ratio: g.ratio, pass: g.pass, arts: g.o };
    console.log('| ' + v + ' | ' + ['BOXING', 'KICKBOXING', 'WRESTLING', 'BJJ'].map((a) => g.o[a].s.toFixed(1) + ' -> ' + g.o[a].e.toFixed(1) + ' (**+' + g.o[a].d.toFixed(1) + '** +-' + g.o[a].se.toFixed(1) + ')').join(' | ') + ' | ' + g.ratio.toFixed(2) + (g.pass ? ' pass' : ' FAIL') + ' |');
    console.log('RESULT: grow ' + v + ' -> strikers best +' + Math.max(g.o.BOXING.d, g.o.KICKBOXING.d).toFixed(1) + ', grapplers least +' + Math.min(g.o.WRESTLING.d, g.o.BJJ.d).toFixed(1) + ', factor ' + g.ratio.toFixed(2) + (g.pass ? ' (within 1.5: pass)' : ' (FAIL: above 1.5)'));
  }
  if (process.env.NW_OUT) (await import('node:fs')).writeFileSync(process.env.NW_OUT, JSON.stringify(out, null, 1));
}
//   node nwgrey3/tables3.mjs swing <prefix...>   node rows: each code v 'none' on the same builds / opponents / seeds
if (mode === 'swing') {
  const { NODES, SIGS, sigId } = await import('./tree3.mjs'), out = { nodes: {} }, L = ['| node | what it does | trigger -> feeds | swing (points) | +-SE | fires a bout | bar |', '|---|---|---|---:|---:|---:|---|'];
  for (const pre of rest) {
    const R = rows(pre), base = new Map(), by = {};
    for (const r of R) if (r.code === 'none') base.set(r.b + '#' + r.o + '#' + r.i, r.w);
    for (const r of R) { if (r.code === 'none') continue; const z = base.get(r.b + '#' + r.o + '#' + r.i); if (z == null) continue; const x = (by[r.code] = by[r.code] || { d: [], f: 0, n: 0 }); x.d.push(100 * (r.w - z)); x.n++; const key = SIGS[r.code] ? sigId(r.code) : r.code; x.f += (r.nw && r.nw[key]) || 0; }
    for (const [k, x] of Object.entries(by)) {
      const m = mean(x.d), sd = Math.sqrt(x.d.reduce((s, v) => s + (v - m) ** 2, 0) / Math.max(1, x.d.length - 1)), cap = k.endsWith('X');
      const bar = cap ? m >= 4 && m <= 6 : m >= 2 && m <= 6;
      out.nodes[k] = { d: m, se: sd / Math.sqrt(x.d.length), fires: x.f / x.n, n: x.n, bar };
      L.push('| ' + k + ' ' + NODES[k][0] + ' | ' + NODES[k][1] + ' | ' + NODES[k][2] + ' | ' + (m >= 0 ? '+' : '') + m.toFixed(1) + ' | ' + (sd / Math.sqrt(x.d.length)).toFixed(1) + ' | ' + (x.f / x.n).toFixed(2) + ' | ' + (bar ? 'in' : m > 6 ? '**above 6**' : 'under') + ' |');
    }
  }
  console.log(L.join('\n'));
  const v = Object.entries(out.nodes);
  console.log('\nRESULT: swing -> ' + v.filter(([, x]) => x.bar).length + '/' + v.length + ' nodes inside their bar (2-6, capstone 4-6), ' + v.filter(([, x]) => x.d > 6).length + ' above 6, ' + v.filter(([k, x]) => x.d < (k.endsWith('X') ? 4 : 2)).length + ' under');
  if (process.env.NW_OUT) (await import('node:fs')).writeFileSync(process.env.NW_OUT, JSON.stringify(out, null, 1));
}
//   node nwgrey3/tables3.mjs fixed <prefix...>   the fixed-plan grid: each plan's win % v LOOKAHEAD (the plan's side), the best 8
if (mode === 'fixed') for (const pre of rest) {
  const by = {}; for (const r of rows(pre)) { const x = (by[r.plan] = by[r.plan] || { w: 0, n: 0, sig: 0 }); x.w += r.w; x.n++; x.sig += r.sig || 0; }
  const L = Object.entries(by).map(([p, x]) => [p, 100 * x.w / x.n, x.n, x.sig / x.n]).sort((a, b) => b[1] - a[1]);
  console.log('| ' + pre + ' plan | win % v LOOKAHEAD | bouts | signatures a bout |\n|---|---:|---:|---:|\n' + L.slice(0, 8).map(([p, w, n, s]) => '| ' + p + ' | ' + w.toFixed(1) + ' | ' + n + ' | ' + s.toFixed(2) + ' |').join('\n'));
  console.log('RESULT: fixed ' + pre + ' -> best ' + L[0][0] + ' ' + L[0][1].toFixed(1) + '% (' + L[0][2] + ' bouts) of ' + L.length + ' plans' + (L[0][1] > 60 ? ' (FAIL: above 60)' : ' (<= 60: pass)'));
  if (process.env.NW_TOP) (await import('node:fs')).writeFileSync(process.env.NW_TOP, L.slice(0, +(process.env.NW_K || 10)).map((x) => x[0]).join(','));
}
//   node nwgrey3/tables3.mjs rr <rows dir> <prefix> <out.json>   the top 20 against each other (self-pairs out): the cap
if (mode === 'rr') {
  const [dir, pre, outF] = rest, o = {}, { readdirSync: rd, readFileSync: rf, writeFileSync: wf } = await import('node:fs');
  for (const f of rd(dir).filter((f) => f.startsWith(pre))) for (const l of rf(join(dir, f), 'utf8').split('\n')) if (l) { const r = JSON.parse(l); if (r.b !== r.o) (o[r.b] = o[r.b] || []).push(r.w); }
  const L = Object.entries(o).map(([id, l]) => ({ id, w: 100 * mean(l), n: l.length })).sort((p, q) => q.w - p.w), art = {};
  for (const x of L) (art[x.id.split('_')[1]] = art[x.id.split('_')[1]] || []).push(x.w);
  console.log('| build | trees | win % v the other 19 | bouts |\n|---|---|---:|---:|\n' + L.map((x) => '| ' + x.id.replace('nw2_', '').split('~')[0] + ' | ' + (x.id.split('~')[1] || '-') + ' | ' + x.w.toFixed(1) + ' | ' + x.n + ' |').join('\n'));
  const out = { best: L[0].w, over: L.filter((x) => x.w > 58).length, n: L.length, byArt: Object.fromEntries(Object.entries(art).map(([a, l]) => [a, { n: l.length, mean: mean(l) }])), list: L };
  console.log('RESULT: round robin ' + pre + ' -> best ' + out.best.toFixed(1) + '%, ' + out.over + ' of ' + out.n + ' above 58' + (out.over ? ' (FAIL)' : ' (pass)') + '; by art ' + Object.entries(out.byArt).map(([a, v]) => a + ' ' + v.n + ' builds ' + v.mean.toFixed(1)).join(', '));
  wf(outF, JSON.stringify(out));
}
if (mode === 'grow') for (const pre of rest) {
  const g = grow(rows(pre));
  console.log('| ' + pre + ' | ' + Object.entries(g.o).map(([a, v]) => a + ' ' + v.s.toFixed(1) + ' -> ' + v.e.toFixed(1) + ' (+' + v.d.toFixed(1) + ')').join(' | ') + ' |');
  console.log('RESULT: grow ' + pre + ' -> strikers best +' + Math.max(g.o.BOXING.d, g.o.KICKBOXING.d).toFixed(1) + ', grapplers least +' + Math.min(g.o.WRESTLING.d, g.o.BJJ.d).toFixed(1) + ', factor ' + g.ratio.toFixed(2) + (g.pass ? ' (within 1.5: pass)' : ' (FAIL: above 1.5)'));
}
