// DEFENCE5 aggregator (from def4_agg.mjs): pool the seeds of each (config, row) and print every bar with its 95% range, plus
// the stopped-in-% of losses bar, the lead share by style, and each style's habit spread (the read panel's data).   node def5_agg.mjs rows.jsonl [more.jsonl ...] > agg.txt
import fs from 'node:fs';
const rows = process.argv.slice(2).flatMap((f) => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);
const G = new Map(); for (const o of rows) { const key = o.cfg + '|' + o.name; if (!G.has(key)) G.set(key, []); G.get(key).push(o); }
const ci = (p, n) => 1.96 * Math.sqrt(Math.max(p * (1 - p), 0.0001) / Math.max(1, n)) * 100;
const f1 = (x) => (Number.isFinite(x) ? x.toFixed(1) : '-');
const out = [];
for (const [key, L] of G) { const [cfg, name] = key.split('|'); const sum = (f) => L.reduce((t, o) => t + (f(o) || 0), 0);
  const N = sum((o) => o.bouts), hw = sum((o) => o.hw), hL = sum((o) => o.hL), eL = sum((o) => o.hEarlyL), eW = sum((o) => o.hEarlyW), early = sum((o) => o.early);
  const W = {}, PR = {}, LS = {}, AF = {}; for (const o of L) { for (const [id, [w, m]] of Object.entries(o.W)) { W[id] ||= [0, 0]; W[id][0] += w; W[id][1] += m; } for (const [id, [w, m]] of Object.entries(o.PR)) { PR[id] ||= [0, 0]; PR[id][0] += w; PR[id][1] += m; }
    for (const [id, [a, b]] of Object.entries(o.LS || {})) { LS[id] ||= [0, 0]; LS[id][0] += a; LS[id][1] += b; }
    for (const [id, q] of Object.entries(o.AF || {})) { const t = (AF[id] ||= { after: {}, fs: [0, 0, 0], feints: 0, lastW: [0, 0, 0, 0] }); for (const op in q.after) { t.after[op] ||= { head: 0, body: 0 }; t.after[op].head += q.after[op].head; t.after[op].body += q.after[op].body; } q.fs.forEach((v, j) => (t.fs[j] += v)); t.feints += q.feints; q.lastW.forEach((v, j) => (t.lastW[j] += v)); } }
  const styles = Object.fromEntries(Object.entries(W).map(([id, [w, m]]) => [id, [100 * w / m, ci(w / m, m)]]));
  const worst = Object.entries(PR).map(([id, [w, m]]) => { const p = w / m; return [p >= 0.5 ? id : id.split(' v ').reverse().join(' v '), 100 * Math.max(p, 1 - p), ci(p, m)]; }).sort((a, b) => b[1] - a[1])[0];
  const lead = Object.fromEntries(Object.entries(LS).map(([id, [a, b]]) => [id, 100 * a / b]));
  const spread = Object.fromEntries(Object.entries(AF).map(([id, q]) => { const ops = Object.entries(q.after).map(([op, z]) => [op, z.head + z.body, 100 * z.head / Math.max(1, z.head + z.body)]).filter((x) => x[1] >= 30);
    const hs = ops.map((x) => x[2]), lw = q.lastW[1] + q.lastW[2] + q.lastW[3], ft = q.fs[0] + q.fs[1] + q.fs[2];
    return [id, { headAfterOpener: hs.length ? [Math.min(...hs), Math.max(...hs)] : null, headSpread: hs.length ? Math.max(...hs) - Math.min(...hs) : 0, feintSlots: ft ? q.fs.map((v) => 100 * v / ft) : null, feintSpread: ft ? 100 * Math.abs(q.fs[0] - q.fs[1]) / ft : 0, heavyLast: lw ? 100 * q.lastW[3] / lw : null }]; }));
  const bout = {}; for (const o of L) for (const [k, v] of Object.entries(o.bout)) bout[k] = (bout[k] || 0) + v * o.bouts; for (const k in bout) bout[k] = +(bout[k] / N).toFixed(2);
  const ans = {}; for (const o of L) for (const [k, v] of Object.entries(o.ans || {})) ans[k] = (ans[k] || 0) + v * o.bouts; for (const k in ans) ans[k] = +(ans[k] / N).toFixed(1);
  const used = sum((o) => o.habUsed), fell = sum((o) => o.habFell);
  out.push({ cfg, name, seeds: L.map((o) => o.seed).sort().join(''), N, win: 100 * hw / N, wci: ci(hw / N, N), early: 100 * early / N, eci: ci(early / N, N), hL, eL, eW, stopped: hL ? 100 * eL / hL : NaN, sci: ci(eL / Math.max(1, hL), hL), styles, worst, lead, spread, bout, ans, used, fell }); }
out.sort((a, b) => (a.cfg + a.name).localeCompare(b.cfg + b.name));
fs.writeFileSync(process.argv[2].replace(/\.jsonl$/, '') + '_agg.json', JSON.stringify(out, null, 1));
for (const r of out) console.log([r.cfg, r.name, 'seeds ' + r.seeds, 'N ' + r.N,
  r.name === 'one' ? 'styles ' + Object.entries(r.styles).map(([id, [p, c]]) => id + ' ' + f1(p) + '+/-' + f1(c)).join(' / ') + ' | worst ' + r.worst[0] + ' ' + f1(r.worst[1]) + '+/-' + f1(r.worst[2]) : 'win ' + f1(r.win) + '+/-' + f1(r.wci) + ' (' + f1(r.win - r.wci) + '-' + f1(r.win + r.wci) + ')',
  'early ' + f1(r.early) + '+/-' + f1(r.eci), r.name === 'one' ? '' : 'stopped him ' + r.eW + ' / was stopped ' + r.eL + ' of ' + r.hL + ' losses = ' + f1(r.stopped) + '+/-' + f1(r.sci) + '%',
  'lead% ' + Object.entries(r.lead).map(([id, v]) => id + ' ' + f1(v)).join(' '),
  r.used + r.fell ? 'habit used ' + f1(100 * r.used / (r.used + r.fell)) + '%' : '',
  'spread ' + Object.entries(r.spread).map(([id, s]) => id + ' head ' + f1(s.headSpread) + ' feint ' + f1(s.feintSpread) + ' heavyLast ' + f1(s.heavyLast)).join(' / '),
  'ans ' + JSON.stringify(r.ans), JSON.stringify(r.bout)].filter(Boolean).join(' | '));
