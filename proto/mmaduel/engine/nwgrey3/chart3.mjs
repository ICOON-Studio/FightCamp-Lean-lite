// NWGREY3 picture (NWGREY2's chart2.mjs, adapted): every screened build's win % v the field, at the start (9 placed + 4 tree points)
// and the run end (20 placed + 10 tree points, today's four exactly); one panel an art, dots sorted, the 50-58% band shaded, today's
// four ringed, the top-20 round robin (the cap) as a black outline. No glow.
// node nwgrey3/chart3.mjs <search_A.json> <search_B.json> <rr_A.json> <rr_B.json> <out.html>   then: python tools/render_mockup.py <out.html>
import { readFileSync, writeFileSync } from 'node:fs';
const [fa, fb, ra, rb, out] = process.argv.slice(2), SS = [fa, fb].map((f) => JSON.parse(readFileSync(f, 'utf8'))), RR = [ra, rb].map((f) => JSON.parse(readFileSync(f, 'utf8')));
const ARTS = [['BOXING', 'Boxing', '#257de0'], ['KICKBOXING', 'Kickboxing', '#f47230'], ['WRESTLING', 'Wrestling', '#00a383'], ['BJJ', 'BJJ', '#c98a05']];
const W = 1920, H = 1080, PW = 420, GAP = 36, left = 120, rowH = 400, rowTop = [170, 620];
let svg = '';
SS.forEach((S, r) => {
  const top = rowTop[r], bot = top + rowH - 70, y = (w) => bot - (Math.max(0.15, Math.min(0.85, w)) - 0.15) / 0.7 * (bot - top);
  const today = new Set(S.today.map((t) => t.id)), rr = RR[r], inRR = new Map(rr.list.map((x) => [x.id, x.w]));
  svg += '<text x="' + (left - 100) + '" y="' + (top - 22) + '" class="rt">' + S.placed + ' bar points placed + ' + (r === 0 ? '4 tree points (the start)' : '10 tree points (the run end: today\'s four exactly)') + ' - best v the field ' + (100 * S.maxDeep).toFixed(0) + '%, top-20 round robin best ' + rr.best.toFixed(0) + '% (' + rr.over + ' above 58), ' + S.bandAll + ' builds in 50-58%, ' + S.shapes + ' shapes</text>';
  for (const g of [0.2, 0.35, 0.5, 0.65, 0.8]) svg += '<line x1="' + (left - 8) + '" x2="' + (left + 4 * PW + 3 * GAP) + '" y1="' + y(g) + '" y2="' + y(g) + '" stroke="#e8e8e8"/><text x="' + (left - 16) + '" y="' + (y(g) + 6) + '" text-anchor="end" class="ax">' + Math.round(100 * g) + '%</text>';
  ARTS.forEach(([a, nm, col], i) => {
    const x0 = left + i * (PW + GAP), P = S.points.filter((p) => p.art === a).sort((p, q) => q.w - p.w), m = S.byArt[a];
    svg += '<rect x="' + x0 + '" y="' + y(0.58) + '" width="' + PW + '" height="' + (y(0.5) - y(0.58)) + '" fill="#efefef"/>';
    svg += '<line x1="' + x0 + '" x2="' + (x0 + PW) + '" y1="' + y(0.58) + '" y2="' + y(0.58) + '" stroke="#777" stroke-width="2" stroke-dasharray="6 5"/>';
    svg += '<text x="' + x0 + '" y="' + (bot + 34) + '" class="pt" fill="' + col + '">' + nm + '</text><text x="' + (x0 + PW) + '" y="' + (bot + 34) + '" text-anchor="end" class="ax">mean ' + (100 * m.mean).toFixed(0) + '%, in band ' + m.band + ' of ' + m.n + '</text>';
    P.forEach((p, k) => {
      const cx = x0 + 10 + k * (PW - 20) / Math.max(1, P.length - 1), cy = y(p.w), deep = p.n >= 160;
      svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (deep ? 6 : 4) + '" fill="' + col + '" fill-opacity="' + (deep ? 1 : 0.5) + '" stroke="#fff" stroke-width="1.5"><title>' + p.id + ' ' + p.bars.join('/') + ' ' + (100 * p.w).toFixed(1) + '% (' + p.n + ')</title></circle>';
      if (inRR.has(p.id)) svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="8" fill="none" stroke="' + (inRR.get(p.id) > 58 ? '#c0392b' : '#191919') + '" stroke-width="2.5"/>';
      if (today.has(p.id) && r === 1) svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="12" fill="none" stroke="#191919" stroke-width="3"/><text x="' + (cx + 16).toFixed(1) + '" y="' + (cy - 12).toFixed(1) + '" class="lb">today ' + (100 * p.w).toFixed(0) + '%</text>';
    });
  });
});
const html = '<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#fff;font-family:Segoe UI,Arial,sans-serif;color:#191919}.ax{font-size:19px;fill:#666}.pt{font-size:28px;font-weight:700}.lb{font-size:19px;font-weight:600;fill:#191919}.rt{font-size:24px;font-weight:600;fill:#191919}</style></head><body>'
  + '<svg width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg"><text x="20" y="56" style="font-size:38px;font-weight:700">Builds with trees + signatures: win % v the field (six bars; Boxing and Wrestling trees)</text>'
  + '<text x="20" y="96" class="ax">One dot = one build, sorted in its art. Big: the top 40 (192 bouts); small: 32 bouts. Grey band 50-58%, dashed the 58% cap. Ringed: today\'s four. Outlined: the top 20 (red: above 58% v the other 19).</text>'
  + svg + '<text x="20" y="1062" class="ax">NWGREY3, ' + SS[0].variant + ' layer (smaller packages), LIVE 1.9, Boxing / Wrestling trees + 2 signatures (probe round 2), Kickboxing / BJJ the v2 ladder, Arena\'s caps, live Cardio, LOOKAHEAD v LOOKAHEAD; field = today\'s four + 12 drawn.</text></svg></body></html>';
writeFileSync(out, html);
console.log('wrote ' + out);
