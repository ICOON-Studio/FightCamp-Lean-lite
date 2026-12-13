// S625: how often a man who is attacked holds an answer card that fits and that he can pay for, level 4 men, think v think
import { bout } from '../../proto/mmaduel/fight2/engine/sim.mjs';
import { fighter, BUILDS } from '../../proto/mmaduel/fight2/engine/builds.mjs';
import { options, def, cost } from '../../proto/mmaduel/fight2/engine/fight.mjs';
import * as bots from '../../proto/mmaduel/fight2/engine/bots.mjs';
const R37 = { mixShot: 0, slBack: 1, chainHit: 0, grit: 0, shell: 0 }, N = +process.argv[2] || 40, arts = Object.keys(BUILDS), S = {};
for (const a of arts) S[a] = { n: 0, fit: 0, two: 0, held: 0, used: 0, cover: 0, hard: 0, take: 0, back: 0 };
const spy = (s, rng) => { const o = bots.think(s, rng); if (s.phase === 'answer') { const w = s.turn === 'A' ? 'B' : 'A', f = s.f[w], x = S[f.art], L = options(s), fit = L.filter(q => q.k === 'answer').length; x.n++; if (fit) x.fit++; if (fit > 1) x.two++; if (f.hand.some(c => def(c).type === 'Answer')) x.held++; if (o.k === 'answer') x.used++; else if (x[o.k] !== undefined) x[o.k]++; } return o; };
for (const a of arts) for (const b of arts) if (a !== b) for (let i = 0; i < N; i++) { const x = fighter(a, BUILDS[a]), y = fighter(b, BUILDS[b]); bout(a, b, 9000 + i, spy, spy, { da: x.deck, db: y.deck, aa: x.attrs, ab: y.attrs, ka: x.perks, kb: y.perks, rules: R37 }); }
const p = (k, n) => (100 * k / n).toFixed(0).padStart(4) + '%';
console.log('attacked by   times  holds any answer  one that fits  two that fit | uses: card cover hard take');
for (const a of arts) { const x = S[a]; console.log(a.padEnd(6), String(x.n).padStart(6), p(x.held, x.n), p(x.fit, x.n), p(x.two, x.n), '|', p(x.used, x.n), p(x.cover, x.n), p(x.hard, x.n), p(x.take, x.n)); }
