// Read a bout as the player would.  node show.mjs box wres 3 [plain|full] '{"rules"}'
import { bout } from './sim.mjs'; import { think } from './bots.mjs'; import { words } from './words.mjs'; import { fighter, BUILDS } from './builds.mjs';
const [a = 'box', b = 'wres', seed = '1', lv = 'full', rules = '{}'] = process.argv.slice(2), P = { extra: [], attrs: {}, perk: null }, A = fighter(a, lv === 'plain' ? P : BUILDS[a]), B = fighter(b, lv === 'plain' ? P : BUILDS[b]);
const s = bout(a, b, +seed, think, think, { da: A.deck, db: B.deck, aa: A.attrs, ab: B.attrs, ka: A.perks, kb: B.perks, rules: JSON.parse(rules) });
for (const e of s.log) { const w = words(e, 'A', { A: 'Red', B: 'Blue' }); if (w) console.log((e.t === 'turn' || e.t === 'round' ? '\n' : '  ') + w); }
