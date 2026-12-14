// HITFX2 (S624): nothing in the fight changes without being seen. Every event the rules can log (read from the engine's own source, and
// counted in real bouts) must have an effect in web/fx2.mjs EVENTS, or a reason there; and the page must call it.   node check_events.mjs
import { readFileSync } from 'node:fs';
import { bout } from './sim.mjs';
import { fighter, BUILDS } from './builds.mjs';
import * as bots from './bots.mjs';

const here = f => readFileSync(new URL(f, import.meta.url), 'utf8');
globalThis.matchMedia = globalThis.matchMedia || (() => ({ matches: false }));
let fx = null; try { fx = await import('../web/fx2.mjs'); } catch (e) { /* none yet: every event is bare */ }
const EVENTS = fx ? fx.EVENTS : {}, seen = {}, bad = [];
for (const f of ['./fight.mjs', './cards.mjs', './cards_box.mjs', './cards_kick.mjs', './cards_wres.mjs', './cards_bjj.mjs', './cards_any.mjs', './deckgame.mjs']) for (const m of here(f).matchAll(/log\(s, \{ t: '(\w+)'/g)) seen[m[1]] = seen[m[1]] || 0;
const S = ['box', 'kick', 'wres', 'bjj'];
for (const a of S) for (const b of S) if (a !== b) for (let i = 0; i < 12; i++) { const x = fighter(a, BUILDS[a]), y = fighter(b, BUILDS[b]), s = bout(a, b, 900 + i, bots.think, bots.think, { da: x.deck, db: y.deck, aa: x.attrs, ab: y.attrs, ka: x.perks, kb: y.perks }); for (const e of s.log) seen[e.t] = (seen[e.t] || 0) + 1; }
for (const t of Object.keys(seen)) { const f = EVENTS[t]; if (typeof f === 'function') continue; if (typeof f === 'string' && f.length > 12) continue; bad.push(`${t} (${seen[t]} times in 144 bouts): nothing draws the eye to it`); }
for (const t of Object.keys(EVENTS)) if (!(t in seen)) bad.push(`${t}: an effect for an event the rules never log`);
if (!/link\(e, s, /.test(here('../web/app.mjs'))) bad.push('app.mjs show() does not call link(): no effect is ever played');
if (!/fx2\.css/.test(here('../web/index.html'))) bad.push('index.html does not load fx2.css');
for (const b of bad) console.log('FAIL ' + b);
console.log(bad.length ? `FAIL: ${bad.length} of ${Object.keys(seen).length} events` : `PASS: ${Object.keys(seen).length} kinds of event, each has its effect or its reason`);
process.exit(bad.length ? 1 : 0);
