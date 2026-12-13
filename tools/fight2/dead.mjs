// S625: the hand a man is given at the start of his own turn: how many cards he can use, how often not one attack
import { bout } from '../../proto/mmaduel/fight2/engine/sim.mjs';
import { fighter, BUILDS } from '../../proto/mmaduel/fight2/engine/builds.mjs';
import { options, def, blocked } from '../../proto/mmaduel/fight2/engine/fight.mjs';
import { TEXT } from '../../proto/mmaduel/fight2/engine/cards_text.mjs';
import * as bots from '../../proto/mmaduel/fight2/engine/bots.mjs';
const arts = Object.keys(BUILDS), N = +process.argv[2] || 20, rules = { mixShot: 0, slBack: 0, chainHit: 0, grit: 0, shell: 0 }, S = {};
for (const a of arts) for (const w of ['feet', 'top', 'under']) S[a + w] = { n: 0, hand: 0, play: 0, atk0: 0, none: 0, ans: 0, pile0: 0, one: 0 };
let seen = null;
const spy = (s, rng) => { if (s.phase === 'main') { const key = s.round * 100 + s.n + s.turn; if (seen !== key) { seen = key; const f = s.f[s.turn], at = !s.ground ? 'feet' : s.ground.top === s.turn ? 'top' : 'under', x = S[f.art + at];
  const ok = f.hand.filter(c => blocked(s, s.turn, c) === null && TEXT[c.id].type !== 'Answer'), draws = c => ['armbar', 'patience', 'read-him', 'corner-advice'].includes(c.id) && !s.ground && !f.pile.length, use = ok.filter(c => !draws(c)), atk = use.filter(c => TEXT[c.id].type === 'Attack');
  x.n++; x.hand += f.hand.length; x.play += use.length; x.ans += f.hand.filter(c => TEXT[c.id].type === 'Answer').length; if (!atk.length) x.atk0++; if (!use.length) x.none++; if (!f.pile.length) x.pile0++; if (use.length <= 1) x.one++; } } return bots.think(s, rng); };
for (const a of arts) for (const b of arts) if (a !== b) for (let i = 0; i < N; i++) { seen = null; const x = fighter(a, BUILDS[a]), y = fighter(b, BUILDS[b]); bout(a, b, 9700 + i, spy, spy, { da: x.deck, db: y.deck, aa: x.attrs, ab: y.attrs, ka: x.perks, kb: y.perks, rules }); }
const p = (k, n) => (n ? (100 * k / n).toFixed(0) : '-').padStart(4) + '%';
console.log('start of his turn     turns  cards  usable  answers | NO attack to play  nothing at all  one card or none | draw pile empty');
for (const k in S) { const x = S[k]; console.log(k.padEnd(20), String(x.n).padStart(6), (x.hand / x.n).toFixed(1).padStart(6), (x.play / x.n).toFixed(1).padStart(7), (x.ans / x.n).toFixed(1).padStart(8), '|', p(x.atk0, x.n).padStart(12), p(x.none, x.n).padStart(15), p(x.one, x.n).padStart(15), '|', p(x.pile0, x.n)); }
