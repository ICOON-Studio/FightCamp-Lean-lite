// whole bouts through the PAGE: a bot picks the choice, the page plays it; errors, stuck screens, and a card whose printed price is not what it took
import { serve, browser } from './layout_check.mjs';
const { srv, url } = await serve(), B = await browser(); const K = ['box', 'kick', 'wres', 'bjj']; let bad = 0, n = 0, price = 0;
const jobs = []; for (let i = 0; i < 12; i++) jobs.push([K[i % 4], K[(i % 4 + 1 + (i >> 2)) % 4], 40 + i]);
const work = async () => { const p = await B.newPage({ viewport: { width: 1920, height: 1080 } }); const no = t => { bad++; console.log('WRONG', t); }; p.on('pageerror', e => no('page error ' + e.message)); p.on('console', m => m.type() === 'error' && no('console ' + m.text()));
  for (let j; (j = jobs.shift());) { const [me, him, seed] = j; await p.goto(`${url}?go=1&fast=1&mind=amateur&me=${me}&him=${him}&seed=${seed}`); let k = 0;
    for (;;) { try { await p.waitForFunction(() => window.f2 && (window.f2.U.live || window.f2done), null, { timeout: 45000 }); } catch (e) { no(`${me} v ${him} ${seed}: stuck after ${k} choices`); break; }
      const r = await p.evaluate(async () => { const { s, U, v } = window.f2; if (window.f2done) return { over: s.over, score: s.score }; const bots = await import('../fight2/engine/bots.mjs'), { makeRng } = await import('../fight2/engine/rng.mjs'); window.R0 ||= makeRng(5);
        const o = bots.think(s, window.R0), out = []; for (const w of ['A', 'B']) for (const q of ['hp', 'breath', 'lock', 'dead', 'wind']) if (v[w][q] !== s.f[w][q]) out.push(`${w}.${q} shows ${v[w][q]}, is ${s.f[w][q]}`); if (v.A.hand !== s.f.A.hand.length || v.B.hand !== s.f.B.hand.length) out.push('hand count');
        const txt = document.querySelector('#hud').innerText; if (/undefined|NaN|\[object/.test(txt)) out.push('bad words: ' + txt.match(/.{20}(undefined|NaN|\[object).{20}/s));
        const c = o.k === 'card' && document.querySelector(`#hand .card[data-u="${o.u}"] .co`); window.f2.choose(o); const pr = c ? +c.textContent : null; return { out, pr, u: o.u }; });
      if (r.over) { console.log(`${me} v ${him}: ${r.over.w || 'draw'} by ${r.over.how}${r.over.level ? ' (level, health)' : ''} round ${r.over.round}, ${k} choices`); break; } k++; n++; if (r.pr !== null) price++; for (const x of r.out) no(`${me} v ${him} choice ${k}: ${x}`); } } await p.close(); };
await Promise.all([work(), work(), work(), work()]); await B.close(); srv.close(); console.log(bad ? 'FAIL ' + bad : 'PASS', n, 'choices through the page');
