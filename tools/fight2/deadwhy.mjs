// S625: WHY the cards a man holds at the start of his own standing turn cannot be used, by style.   node tools/fight2/deadwhy.mjs 20
import { bout } from '../../proto/mmaduel/fight2/engine/sim.mjs';
import { fighter, BUILDS } from '../../proto/mmaduel/fight2/engine/builds.mjs';
import { blocked } from '../../proto/mmaduel/fight2/engine/fight.mjs';
import { TEXT } from '../../proto/mmaduel/fight2/engine/cards_text.mjs';
import * as bots from '../../proto/mmaduel/fight2/engine/bots.mjs';
const arts = Object.keys(BUILDS), N = +process.argv[2] || 20, rules = { mixShot: 0, slBack: 0, chainHit: 0, grit: 0, shell: 0 }, S = Object.fromEntries(arts.map(a => [a, { n: 0, cards: 0, why: {}, card: {} }])); let seen = null;
const spy = (s, rng) => { if (s.phase === 'main' && !s.ground) { const key = s.round * 100 + s.n + s.turn; if (seen !== key) { seen = key; const f = s.f[s.turn], x = S[f.art]; x.n++; for (const c of f.hand) { x.cards++; const T = TEXT[c.id], b = blocked(s, s.turn, c);
  const w = T.type === 'Answer' ? 'answer' : b === null ? (['armbar', 'patience'].includes(c.id) ? 'only draws' : 'USABLE ' + T.type) : /breath/i.test(b) ? 'breath' : /close|mid|long|range|step/i.test(b) ? 'range' : /ground|top|under/i.test(b) ? 'ground only' : 'other: ' + b; x.why[w] = (x.why[w] || 0) + 1; if (b !== null && T.type !== 'Answer') x.card[c.id] = (x.card[c.id] || 0) + 1; } } } return bots.think(s, rng); };
for (const a of arts) for (const b of arts) if (a !== b) for (let i = 0; i < N; i++) { seen = null; const x = fighter(a, BUILDS[a]), y = fighter(b, BUILDS[b]); bout(a, b, 9700 + i, spy, spy, { da: x.deck, db: y.deck, aa: x.attrs, ab: y.attrs, ka: x.perks, kb: y.perks, rules }); }
for (const a of arts) { const x = S[a]; console.log(a.padEnd(5), (x.cards / x.n).toFixed(1), 'cards:', Object.entries(x.why).sort((p, q) => q[1] - p[1]).map(([k, v]) => `${k} ${(v / x.n).toFixed(2)}`).join(' | ')); console.log('      blocked most:', Object.entries(x.card).sort((p, q) => q[1] - p[1]).slice(0, 6).map(([k, v]) => `${k} ${(v / x.n).toFixed(2)}`).join(', ')); }
