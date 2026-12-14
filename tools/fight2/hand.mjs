// play by hand: node hand.mjs me him seed shot.png "jab,cross,end,slip,..."   replays the list, prints what the screen says now
import { serve, browser } from './layout_check.mjs';
const [me, him, seed, shot, list = '', mind = 'contender'] = process.argv.slice(2), { srv, url } = await serve(), B = await browser(), p = await B.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.log('PAGE ERROR', e.message));
await p.goto(`${url}?go=1&fast=1&mind=${mind}&me=${me}&him=${him}&seed=${seed}`);
const ready = () => p.waitForFunction(() => window.f2 && (window.f2.U.live || window.f2done), null, { timeout: 60000 }); let from = 0;
for (const w of list.split(',').filter(Boolean)) { await ready(); from = await p.evaluate(() => window.f2.U.lines.length);
  const ok = await p.evaluate(async w => { const { s } = window.f2, { options } = await import('../fight2/engine/fight.mjs'), f = s.f.A, l = w.startsWith('load:') ? w.slice(5) : null, o = l ? options(s).find(o => o.k === 'load' && f.hand.find(c => c.u === o.u)?.id === l) : options(s).filter(o => o.k !== 'load').find(o => (o.u !== undefined ? [...f.hand, ...f.pile, ...f.disc].find(c => c.u === o.u)?.id === w : o.k === w)); if (!o || window.f2done) return options(s).map(o => o.k + ':' + (f.hand.find(c => c.u === o.u)?.id || '')).join(' '); window.f2.choose(o); return true; }, w); if (ok !== true) { console.log('NOT POSSIBLE:', w, '| possible:', ok); break; } }
await ready(); await p.waitForTimeout(400);
console.log((await p.evaluate(([n, b]) => window.f2.U.lines.slice(Math.max(0, n - b)).map(l => '  ' + l.t).join("\n"), [from, +(process.env.BACK || 0)])));
console.log(await p.evaluate(() => { const T = q => [...document.querySelectorAll(q)].map(e => e.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean); return ['ROUND ' + T('.mid').join(' '), ...T('.man'), ...T('#locks'), ...T('#loadw'), ...T('#held'), ...T('#ask'), ...T('.opt').map(x => ' [' + x + ']'), ...T('#hand .card').map(x => ' * ' + x), ...T('#acts'), ...T('.fin')].join('\n'); }));
await p.screenshot({ path: shot }); await B.close(); srv.close();
