// HITFX2 (S624): a FILM of the fight page at normal speed, with the effects (web/fx2.mjs), in a hidden browser: a bout the page plays by
// itself, chosen because the Lock on YOU climbs to at least --lock. Prints where in the film each event of the kinds asked for happens.
//   node tools/fight2/fx_film.mjs <out dir> [--me=wres] [--him=bjj] [--lock=5] [--secs=90] [--kinds=lock,down,shell] [--size=1920x1080]
import { mkdirSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { serve, browser } from './layout_check.mjs';
import { newFight, act, actor } from '../../proto/mmaduel/fight2/engine/fight.mjs';
import { fighter, BUILDS } from '../../proto/mmaduel/fight2/engine/builds.mjs';
import { makeRng } from '../../proto/mmaduel/fight2/engine/rng.mjs';
import * as bots from '../../proto/mmaduel/fight2/engine/bots.mjs';
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const OUT = process.argv[2], me = arg('me', 'wres'), him = arg('him', 'bjj'), want = +arg('lock', 5), secs = +arg('secs', 90), kinds = arg('kinds', 'lock,down,shell,stop,cut,mark').split(','), [W, H] = arg('size', '1920x1080').split('x').map(Number);
// the page with ?auto=1 plays exactly this (app.mjs pump)
let seed = +arg('seed', 0), first = 0;
for (let q = 1; !seed && q < 400; q++) {
  const s = newFight({ A: fighter(me, BUILDS[me], 'You'), B: fighter(him, BUILDS[him], 'Blake'), seed: q }), rng = makeRng(q ^ 0x55aa); let n = 0, top = 0;
  while (!s.over && n++ < 120) { act(s, actor(s) === 'B' ? bots.contender(s, rng) : bots.think(s, rng, { n: 16 })); top = Math.max(top, s.f.A.lock); if (top >= want) { seed = q; first = n; break; } }
}
mkdirSync(OUT, { recursive: true });
const { srv, url } = await serve(), b = await browser(), c = await b.newContext({ viewport: { width: W, height: H }, recordVideo: { dir: OUT, size: { width: W, height: H } } }), p = await c.newPage(), errs = [], t0 = Date.now();
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push(String(e)));
await p.goto(`${url}?go=1&auto=1&mind=contender&me=${me}&him=${him}&seed=${seed}`);
await p.waitForFunction(() => window.f2); const marks = []; let lines = 0;
while (Date.now() - t0 < secs * 1000) {
  const r = await p.evaluate(n => { const f = window.f2; return { done: !!window.f2done, lock: [f.v.A.lock, f.v.B.lock], lines: f.U.lines.slice(n).map(l => l.t), n: f.U.lines.length }; }, lines);
  if (r.lines.length) { marks.push(`${((Date.now() - t0) / 1000).toFixed(2)} s  lock ${r.lock.join('/')}  ${r.lines.join(' | ')}`); lines = r.n; } if (r.done) { await p.waitForTimeout(2500); break; } await p.waitForTimeout(40);
}
const v = p.video(); await c.close(); renameSync(await v.path(), join(OUT, 'fx.webm')); await b.close(); srv.close();
console.log(`FX FILM ${me} v ${him}, seed ${seed} (Lock ${want} after ${first} choices), ${errs.length} errors`); for (const e of errs.slice(0, 5)) console.log('ERROR ' + e); for (const m of marks) console.log(m);
