// CUP598 LIVE (S603, owner: "continue the tournament with the latest changes, where can i watch fights as they happen ?").
// The cup plays every bout inside its own process (cup.mjs: each version's card-fight server, in memory), so the page server on
// 8797 never sees them. With serve=<port> the cup answers the watch page itself:
//   http://127.0.0.1:<port>/            the bouts running now and the last finished ones, each a link (refreshes every 3 s)
//   http://127.0.0.1:<port>/watch4.html?bout=<id>   the bout in the HUD, LIVE (the page polls /api/f4/bout every 3 s)
// Only GET; only /api/f4/live and /api/f4/bout go to the engines; everything else is a static file of proto/twohands.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function serve(port, engines, versions, root) {
  const live = async () => { const out = { running: [], finished: [] };
    for (const [v, E] of Object.entries(engines())) { const r = await E.call('/live');
      for (const b of r.running || []) out.running.push({ ...b, version: v, vname: versions[v]?.name || v });
      for (const b of r.finished || []) out.finished.push({ ...b, version: v, vname: versions[v]?.name || v }); }
    out.finished.sort((a, b) => String(b.ended || '').localeCompare(String(a.ended || ''))); out.finished = out.finished.slice(0, 30); return out; };
  const page = (L) => '<!doctype html><meta charset=utf-8><meta http-equiv=refresh content=3><title>Puncher\'s Chance - the cup, live</title>' +
    '<style>body{font:16px system-ui,sans-serif;background:#16120f;color:#eee;margin:24px}a{color:#e3ab45}h1{font-size:22px}li{margin:6px 0}' +
    '.live{color:#ff5a4a;font-weight:700}.v{color:#9a9184;font-size:13px}</style><h1>THE CUP - bouts as they happen</h1>' +
    '<p class=v>AI players play whole bouts on the latest rules. Click a bout to watch it in the HUD (it follows the bout live). This page refreshes itself.</p>' +
    '<h2 class=live>LIVE NOW (' + L.running.length + ')</h2><ul>' + (L.running.map((b) => '<li><a href="watch4.html?bout=' + esc(b.id) + '">' +
      esc(b.names.join(' v ')) + '</a> - round ' + esc(b.round) + ', exchange ' + esc(b.exchange) + ', cards ' + esc((b.cards || []).join('-')) +
      ' <span class=v>' + esc(b.vname) + '</span></li>').join('') || '<li class=v>none right now - the next starts in a moment</li>') + '</ul>' +
    '<h2>FINISHED</h2><ul>' + (L.finished.map((b) => '<li><a href="watch4.html?bout=' + esc(b.id) + '">' + esc((b.names || []).join(' v ')) + '</a> - ' +
      esc(b.result ? (b.result.winner < 0 ? 'a draw' : b.result.name + ' wins, ' + b.result.how) : 'over') + ' <span class=v>' + esc(b.vname) + '</span></li>').join('') ||
      '<li class=v>none yet</li>') + '</ul>';
  const srv = http.createServer(async (req, res) => {
    try {
      const u = new URL(req.url, 'http://x'), p = decodeURIComponent(u.pathname);
      if (req.method !== 'GET') { res.writeHead(405); return res.end(); }
      if (p === '/' || p === '/cup') { const L = await live(); res.writeHead(200, { 'content-type': TYPES['.html'] }); return res.end(page(L)); }
      if (p === '/api/f4/live') { const L = await live(); res.writeHead(200, { 'content-type': TYPES['.json'] }); return res.end(JSON.stringify(L)); }
      if (p === '/api/f4/bout') { const id = u.searchParams.get('id') || '';
        for (const E of Object.values(engines())) { const b = await E.call('/bout?id=' + encodeURIComponent(id)); if (b && !b.error) { res.writeHead(200, { 'content-type': TYPES['.json'] }); return res.end(JSON.stringify(b)); } }
        res.writeHead(200, { 'content-type': TYPES['.json'] }); return res.end(JSON.stringify({ error: 'no bout ' + id + ' in this cup' })); }
      const f = path.resolve(root, '.' + p); if (!f.startsWith(path.resolve(root)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('not found'); }
      res.writeHead(200, { 'content-type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
    } catch (e) { res.writeHead(500); res.end(String(e.message)); }
  });
  srv.listen(port, '0.0.0.0', () => console.log('CUP_LIVE watch the cup at http://127.0.0.1:' + port + '/'));
  return srv;
}
