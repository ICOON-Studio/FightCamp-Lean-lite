// DEFENCE6 aggregator (from def5_agg.mjs): pool the seeds of each (config, row); every bar with its 95% range, stopped-in-% of losses, lead share, exchanges a round,
// the win % against each house man (VS), and each habit's follow rate and how often its state comes a bout.   node def6_agg.mjs rows.jsonl [more.jsonl ...] > agg.txt
import fs from 'node:fs';
const rows = process.argv.slice(2).flatMap((f) => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);
const G = new Map(); for (const o of rows) { const key = o.cfg + '|' + o.name; if (!G.has(key)) G.set(key, []); G.get(key).push(o); }
const ci = (p, n) => 1.96 * Math.sqrt(Math.max(p * (1 - p), 0.0001) / Math.max(1, n)) * 100;
const f1 = (x) => (Number.isFinite(x) ? x.toFixed(1) : '-');
const STY = { iron: 'press', silk: 'out', ghost: 'counter' };
const out = [];
for (const [key, L] of G) { const [cfg, name] = key.split('|'); const sum = (f) => L.reduce((t, o) => t + (f(o) || 0), 0), sym = !name.includes('@');
  const N = sum((o) => o.bouts), hw = sum((o) => o.hw), hL = sum((o) => o.hL), eL = sum((o) => o.hEarlyL), eW = sum((o) => o.hEarlyW), early = sum((o) => o.early);
  const W = {}, PR = {}, LS = {}, VS = {}, HF = {}; for (const o of L) { for (const [id, [w, m]] of Object.entries(o.W)) { W[id] ||= [0, 0]; W[id][0] += w; W[id][1] += m; } for (const [id, [w, m]] of Object.entries(o.PR)) { PR[id] ||= [0, 0]; PR[id][0] += w; PR[id][1] += m; }
    for (const [id, [a, b]] of Object.entries(o.LS || {})) { LS[id] ||= [0, 0]; LS[id][0] += a; LS[id][1] += b; } for (const [id, [a, b]] of Object.entries(o.VS || {})) { VS[id] ||= [0, 0]; VS[id][0] += a; VS[id][1] += b; }
    for (const [h, q] of Object.entries(o.HF || {})) { const t = (HF[h] ||= { occ: 0, fol: 0, avail: 0, combos: 0 }); for (const x in t) t[x] += q[x] || 0; } }
  const styles = Object.fromEntries(Object.entries(W).map(([id, [w, m]]) => [id, [100 * w / m, ci(w / m, m)]]));
  const worst = Object.entries(PR).map(([id, [w, m]]) => { const p = w / m; return [p >= 0.5 ? id : id.split(' v ').reverse().join(' v '), 100 * Math.max(p, 1 - p), ci(p, m)]; }).sort((a, b) => b[1] - a[1])[0];
  const lead = Object.fromEntries(Object.entries(LS).map(([id, [a, b]]) => [id, 100 * a / b]));
  const vs = Object.fromEntries(Object.entries(VS).map(([id, [a, b]]) => [id, [100 * a / b, ci(a / b, b), b]]));
  const fb = sym ? (2 * N) / 3 : N / 3;   /* fighter-bouts of one style: in a one-sided row each style is the house man in 2 of the 6 pairings */
  const hab = Object.fromEntries(Object.entries(HF).map(([h, q]) => [h, { perBout: q.occ / fb, follow: 100 * q.fol / Math.max(1, q.occ), fci: ci(q.fol / Math.max(1, q.occ), q.occ), avail: 100 * q.avail / Math.max(1, q.occ), n: q.occ }]));
  const bout = {}; for (const o of L) for (const [k, v] of Object.entries(o.bout)) bout[k] = (bout[k] || 0) + v * o.bouts; for (const k in bout) bout[k] = +(bout[k] / N).toFixed(2);
  const ans = {}; for (const o of L) for (const [k, v] of Object.entries(o.ans || {})) ans[k] = (ans[k] || 0) + v * o.bouts; for (const k in ans) ans[k] = +(ans[k] / N).toFixed(1);
  const used = sum((o) => o.habUsed), fell = sum((o) => o.habFell);
  out.push({ cfg, name, seeds: L.map((o) => o.seed).sort((a, b) => a - b).join(','), N, win: 100 * hw / N, wci: ci(hw / N, N), early: 100 * early / N, eci: ci(early / N, N), hL, eL, eW, stopped: hL ? 100 * eL / hL : NaN, sci: ci(eL / Math.max(1, hL), hL), styles, worst, lead, vs, hab, exchR: (bout.exch || 0) / 3, bout, ans, used, fell }); }
out.sort((a, b) => (a.cfg + a.name).localeCompare(b.cfg + b.name));
fs.writeFileSync(process.argv[2].replace(/\.jsonl$/, '') + '_agg.json', JSON.stringify(out, null, 1));
for (const r of out) console.log([r.cfg, r.name, 'seeds ' + r.seeds, 'N ' + r.N,
  !r.name.includes('@') ? 'styles ' + Object.entries(r.styles).map(([id, [p, c]]) => id + ' ' + f1(p) + '+/-' + f1(c)).join(' / ') + ' | worst ' + r.worst[0] + ' ' + f1(r.worst[1]) + '+/-' + f1(r.worst[2]) : 'win ' + f1(r.win) + '+/-' + f1(r.wci) + ' (' + f1(r.win - r.wci) + '-' + f1(r.win + r.wci) + ')',
  r.name.includes('@') ? 'v house ' + Object.entries(r.vs).map(([id, [p, c]]) => id + ' ' + f1(p) + '+/-' + f1(c)).join(' ') : '',
  'early ' + f1(r.early) + '+/-' + f1(r.eci), r.name.includes('@') ? 'stopped him ' + r.eW + ' / was stopped ' + r.eL + ' of ' + r.hL + ' losses = ' + f1(r.stopped) + '+/-' + f1(r.sci) + '%' : '',
  'lead% ' + Object.entries(r.lead).map(([id, v]) => id + ' ' + f1(v)).join(' '), 'exch/round ' + f1(r.exchR),
  r.used + r.fell ? 'fixed plan used ' + f1(100 * r.used / (r.used + r.fell)) + '%' : '',
  Object.keys(r.hab).length ? 'habits ' + Object.entries(r.hab).sort().map(([h, q]) => h + ' ' + f1(q.perBout) + '/bout follow ' + f1(q.follow) + '+/-' + f1(q.fci)).join(' | ') : '',
  'ans ' + JSON.stringify(r.ans), JSON.stringify(r.bout)].filter(Boolean).join(' | '));
