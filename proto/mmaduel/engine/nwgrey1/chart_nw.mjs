// NWGREY1 picture: the build field at one budget, one panel an art (small multiples: four hues cannot share one scatter), every
// screened build a dot sorted by its win % v the field, the 50-58% band shaded, today's four ringed and named. No glow.
// node nwgrey1/chart_nw.mjs <search_<budget>.json> <out.html>   then: python tools/render_mockup.py <out.html> docs/nwgrey1/field.png
import { readFileSync, writeFileSync } from 'node:fs';
const [inp, out] = process.argv.slice(2), S = JSON.parse(readFileSync(inp, 'utf8'));
const ARTS = [['BOXING', 'Boxing', '#257de0'], ['KICKBOXING', 'Kickboxing', '#f47230'], ['WRESTLING', 'Wrestling', '#00b894'], ['BJJ', 'BJJ', '#d28e05']];
const W = 1920, H = 1080, top = 190, bot = 960, PW = 420, GAP = 40, left = 110;
const y = (w) => bot - (w - 0.2) / 0.6 * (bot - top); // 20% .. 80%
const today = new Set(S.today.filter(Boolean).map((t) => t.id));
let svg = '';
for (const g of [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]) svg += '<line x1="' + (left - 10) + '" x2="' + (left + 4 * PW + 3 * GAP) + '" y1="' + y(g) + '" y2="' + y(g) + '" stroke="#e6e6e6" stroke-width="1"/><text x="' + (left - 18) + '" y="' + (y(g) + 6) + '" text-anchor="end" class="ax">' + Math.round(100 * g) + '%</text>';
ARTS.forEach(([a, nm, col], i) => {
  const x0 = left + i * (PW + GAP), P = S.points.filter((p) => p.art === a).sort((p, q) => q.w - p.w);
  svg += '<rect x="' + x0 + '" y="' + y(0.58) + '" width="' + PW + '" height="' + (y(0.5) - y(0.58)) + '" fill="#f2f2f2"/>';
  svg += '<line x1="' + x0 + '" x2="' + (x0 + PW) + '" y1="' + y(0.58) + '" y2="' + y(0.58) + '" stroke="#666" stroke-width="2" stroke-dasharray="6 5"/>';
  svg += '<text x="' + x0 + '" y="' + (top - 30) + '" class="pt">' + nm + '</text><text x="' + x0 + '" y="' + (top - 6) + '" class="ax">' + P.length + ' builds, best ' + (100 * P[0].w).toFixed(1) + '%, in 50-58%: ' + P.filter((p) => p.w >= 0.5 && p.w <= 0.58).length + '</text>';
  P.forEach((p, k) => {
    const cx = x0 + 10 + k * (PW - 20) / Math.max(1, P.length - 1), cy = y(Math.max(0.2, Math.min(0.8, p.w))), deep = p.n >= 200;
    svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (deep ? 6 : 4) + '" fill="' + col + '" fill-opacity="' + (deep ? 1 : 0.55) + '" stroke="#fff" stroke-width="2"><title>' + p.id + ' ' + p.bars.join('/') + ' ' + (100 * p.w).toFixed(1) + '% (' + p.n + ' bouts)</title></circle>';
    if (today.has(p.id)) svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="13" fill="none" stroke="#191919" stroke-width="3"/><text x="' + (cx + 18).toFixed(1) + '" y="' + (cy - 14).toFixed(1) + '" class="lb">today\'s ' + nm + ' ' + (100 * p.w).toFixed(0) + '%</text>';
  });
});
const html = '<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#fff;font-family:Segoe UI,Arial,sans-serif;color:#191919}.ax{font-size:20px;fill:#666}.pt{font-size:30px;font-weight:600;fill:#191919}.lb{font-size:20px;font-weight:600;fill:#191919}</style></head><body>'
  + '<svg width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg"><text x="' + left + '" y="62" style="font-size:40px;font-weight:700">Every build at ' + S.bud + ' points: win % v the field of 16</text>'
  + '<text x="' + left + '" y="104" class="ax">One dot = one build (Power / Speed / Grappling / Ring IQ / Cardio), sorted inside its art. Big dots: 200+ bouts; small dots: the ' + S.screened + '-build screen (64 bouts, noisy). Grey band = 50-58%, dashed line = the 58% cap. Ringed = today\'s four as builds.</text>'
  + svg + '<text x="' + left + '" y="1040" class="ax">NWGREY1, LOOKAHEAD v LOOKAHEAD on LIVE 1.9 + all 15 thresholds; the field = today\'s four at 33 + 12 builds drawn uniformly from the grid.</text></svg></body></html>';
writeFileSync(out, html);
console.log('wrote ' + out + ' (' + S.points.length + ' dots)');
