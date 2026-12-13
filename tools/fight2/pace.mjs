// S623: how long does he wait? One bout, the same seeds and the same choices, played at speed 1 in a headless browser: the seconds from a
// choice of his to the next time the page asks him, and how many of them he spends on the other man's turn.
//   node tools/fight2/pace.mjs [--bouts=3] [--me=box] [--him=wres]
import { serve, browser } from './layout_check.mjs';
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
// --url=http://127.0.0.1:8797/mmaduel/fight2/web/index.html measures the copy the owner plays
const own = arg('url', ''), { srv, url } = own ? { srv: { close() {} }, url: own } : await serve(), b = await browser(), all = [];
for (let seed = 11; seed < 11 + +arg('bouts', 3); seed++) {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); await p.goto(`${url}?go=1&mind=contender&me=${arg('me', 'box')}&him=${arg('him', 'wres')}&seed=${seed}`);
  await p.evaluate(() => { try { localStorage.setItem('f2_speed', 1); } catch (e) { /* none */ } });
  for (let n = 0; n < 40; n++) {
    const t0 = Date.now(); await p.waitForFunction(() => window.f2 && (window.f2.U.live || window.f2done), null, { timeout: 90000, polling: 30 });
    const r = await p.evaluate(() => { if (window.f2done) return null; const f = window.f2, s = f.s, w = s.phase === 'answer' ? 'answer' : 'main', H = s.f.A.hand; return { w, kind: s.pend && s.pend.kind, turn: s.n, round: s.round }; });
    if (n) all.push({ ...(r || { w: 'over' }), ms: Date.now() - t0 }); if (!r) break;
    await p.evaluate(async () => { const f = window.f2, s = f.s, e = await import(location.pathname.replace(/web\/index\.html$/, 'engine/fight.mjs')), o = e.options(s); const c = s.phase === 'answer' ? o.find(x => x.k === 'cover') || o[o.length - 1] : s.phase === 'pick' ? o[0] : o.find(x => x.k === 'card') || o.find(x => x.k === 'end'); f.choose(c); });
  }
  await p.close();
}
await b.close(); srv.close();
const mean = L => (L.length ? (L.reduce((a, x) => a + x.ms, 0) / L.length / 1000).toFixed(2) : '-'), of = f => all.filter(f);
console.log(`PACE: ${all.length} waits, mean ${mean(all)} s, longest ${(Math.max(...all.map(x => x.ms)) / 1000).toFixed(1)} s; before a takedown question ${mean(of(x => x.kind === 'shot'))} s (${of(x => x.kind === 'shot').length}); before a strike question ${mean(of(x => x.w === 'answer' && ['punch', 'kick', 'knee', 'elbow'].includes(x.kind)))} s; before my own card ${mean(of(x => x.w === 'main'))} s; total ${(all.reduce((a, x) => a + x.ms, 0) / 1000).toFixed(0)} s`);
