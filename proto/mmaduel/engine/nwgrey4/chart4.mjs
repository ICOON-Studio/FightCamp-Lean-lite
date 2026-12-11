// NWGREY4 picture: every screened build's win % v the field at the start (9 points) and the run end (20 points), ONE BUDGET (bars +
// tree nodes from the same points); one panel an art, dots sorted, the 50-58% band shaded, the 58 / 65 / 70 lines, a dot's shade = its
// node points (light: none, dark: 6+), today's four ringed, the top-20 round robin outlined (red: above 58). No glow.
// node nwgrey4/chart4.mjs <search_9.json> <search_20.json> <rr_9.json> <rr_20.json> <out.html>   then: python tools/render_mockup.py <out.html>
import { readFileSync, writeFileSync } from 'node:fs';
const [fa, fb, ra, rb, out] = process.argv.slice(2), SS = [fa, fb].map((f) => JSON.parse(readFileSync(f, 'utf8'))), RR = [ra, rb].map((f) => JSON.parse(readFileSync(f, 'utf8')));
const ARTS = [['BOXING', 'Boxing', [37, 125, 224]], ['KICKBOXING', 'Kickboxing', [244, 114, 48]], ['WRESTLING', 'Wrestling', [0, 163, 131]], ['BJJ', 'BJJ', [201, 138, 5]]];
const W = 1920, H = 1080, PW = 420, GAP = 36, left = 120, rowH = 400, rowTop = [180, 630];
const rgb = (c, k) => { const t = Math.min(1, k / 6), m = (v) => Math.round(255 - (255 - v) * (0.35 + 0.65 * t)); return 'rgb(' + c.map(m).join(',') + ')'; };
let svg = '';
SS.forEach((S, r) => {
  const top = rowTop[r], bot = top + rowH - 80, y = (w) => bot - (Math.max(0.15, Math.min(0.85, w)) - 0.15) / 0.7 * (bot - top);
  const today = new Set(S.today.map((t) => t.id)), rr = RR[r], inRR = new Map(rr.list.map((x) => [x.id, x.w])), cap = r === 0 ? 0.65 : 0.7;
  svg += '<text x="' + (left - 100) + '" y="' + (top - 26) + '" class="rt">' + (r === 0 ? 'The start: 9 points' : 'The run end: 20 points') + ' (bars + nodes, one budget) - best v the field ' + (100 * S.maxDeep).toFixed(0) + '% (cap ' + Math.round(100 * cap) + '), round robin best ' + rr.best.toFixed(0) + '% (' + rr.over + ' of 20 above 58), ' + S.bandAll + ' builds in 50-58%</text>';
  for (const g of [0.2, 0.35, 0.5, 0.65, 0.8]) svg += '<line x1="' + (left - 8) + '" x2="' + (left + 4 * PW + 3 * GAP) + '" y1="' + y(g) + '" y2="' + y(g) + '" stroke="#e8e8e8"/><text x="' + (left - 16) + '" y="' + (y(g) + 6) + '" text-anchor="end" class="ax">' + Math.round(100 * g) + '%</text>';
  ARTS.forEach(([a, nm, col], i) => {
    const x0 = left + i * (PW + GAP), P = S.points.filter((p) => p.art === a).sort((p, q) => q.w - p.w), m = S.byArt[a];
    svg += '<rect x="' + x0 + '" y="' + y(0.58) + '" width="' + PW + '" height="' + (y(0.5) - y(0.58)) + '" fill="#efefef"/>';
    svg += '<line x1="' + x0 + '" x2="' + (x0 + PW) + '" y1="' + y(0.58) + '" y2="' + y(0.58) + '" stroke="#777" stroke-width="2" stroke-dasharray="6 5"/>';
    svg += '<line x1="' + x0 + '" x2="' + (x0 + PW) + '" y1="' + y(cap) + '" y2="' + y(cap) + '" stroke="#c0392b" stroke-width="2" stroke-dasharray="3 5"/>';
    svg += '<text x="' + x0 + '" y="' + (bot + 34) + '" class="pt" fill="rgb(' + col.join(',') + ')">' + nm + '</text><text x="' + x0 + '" y="' + (bot + 62) + '" class="ax">mean ' + (100 * m.mean).toFixed(0) + '%, best ' + (100 * m.best).toFixed(0) + '%, in band ' + m.band + ' of ' + m.n + '</text>';
    P.forEach((p, k) => {
      const cx = x0 + 10 + k * (PW - 20) / Math.max(1, P.length - 1), cy = y(p.w), deep = p.n >= 160;
      svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (deep ? 6 : 4) + '" fill="' + rgb(col, p.k) + '" stroke="#fff" stroke-width="1.2"><title>' + p.id + ' ' + (100 * p.w).toFixed(1) + '% (' + p.n + ') nodes ' + p.k + '</title></circle>';
      if (inRR.has(p.id)) svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="8.5" fill="none" stroke="' + (inRR.get(p.id) > 58 ? '#c0392b' : '#191919') + '" stroke-width="2.5"/>';
      if (today.has(p.id) && r === 1) svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="12" fill="none" stroke="#191919" stroke-width="3"/><text x="' + (cx + 16).toFixed(1) + '" y="' + (cy - 12).toFixed(1) + '" class="lb">today ' + (100 * p.w).toFixed(0) + '%</text>';
    });
  });
});
const html = '<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#fff;font-family:Segoe UI,Arial,sans-serif;color:#191919}.ax{font-size:19px;fill:#666}.pt{font-size:28px;font-weight:700}.lb{font-size:19px;font-weight:600;fill:#191919}.rt{font-size:24px;font-weight:600;fill:#191919}</style></head><body>'
  + '<svg width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg"><text x="20" y="56" style="font-size:38px;font-weight:700">Builds on one budget: win % v the field (bars and tree nodes bought from the same points)</text>'
  + '<text x="20" y="98" class="ax">One dot = one build, sorted; darker = more tree points. Big: top 40 (192 bouts), small: 32. Grey band 50-58%; red dots: the cap. Ringed: today\'s four. Outlined: the top 20 (red: above 58% in the round robin).</text>'
  + svg + '<text x="20" y="1066" class="ax">NWGREY4, variant G bars, LIVE 1.9, a tree for every art (2 x 9 nodes + capstone), signatures arm ' + (SS[0].sigs || 'A3') + ', Arena\'s caps, live Cardio, LOOKAHEAD v LOOKAHEAD; field = today\'s four + 12 drawn.</text></svg></body></html>';
writeFileSync(out, html);
console.log('wrote ' + out);
