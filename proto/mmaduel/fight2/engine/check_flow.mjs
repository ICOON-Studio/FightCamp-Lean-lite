// Whole bouts with random and thinking play in all match-ups with upgraded cards and perks: the state always stays legal and a bout always ends.
import { newFight, options, act, actor, CARDS, cost, has } from './api.mjs'; import { deckOf, START } from './decks.mjs'; import { random, quick } from './bots.mjs'; import { makeRng } from './rng.mjs'; import { words } from './words.mjs'; import { costWhy, dmgWhy } from './why.mjs'; import { PERKS } from './cards_text.mjs';
let bad = 0, steps = 0, bouts = 0, whys = 0; const say = new Set(), fail = m => { if (bad++ < 12) console.log('WRONG', m); };
const arts = ['box', 'kick', 'wres', 'bjj'], all = Object.keys(CARDS).filter(id => CARDS[id].type !== 'Junk'), N = +(process.argv[2] || 1200);
for (let i = 0; i < N; i++) {
  const r = makeRng(i * 13 + 1), mk = a => ({ name: 'X', art: a, deck: [...deckOf(a), ...[0, 1, 2, 3, 4].map(() => ({ id: all[r.int(all.length)], up: r.int(2) === 1 }))], attrs: { power: 4 + r.int(7), speed: 4 + r.int(7), tech: 4 + r.int(7), iq: 4 + r.int(7), cond: 4 + r.int(7) }, perks: [PERKS[r.int(14)][0], PERKS[r.int(14)][0]] });
  const s = newFight({ A: mk(arts[r.int(4)]), B: mk(arts[r.int(4)]), seed: i + 1, rules: JSON.parse(process.env.RULES || '{}') }); let k = 0; const size = w => { const f = s.f[w]; return f.hand.length + f.pile.length + f.disc.length + f.gone.length + (f.def ? f.def.length + f.defUsed.length : 0); }, full = { A: size('A'), B: size('B') };
  while (!s.over) {
    const o = options(s); if (!o.length) { fail(`seed ${i}: no move in ${s.phase}`); break; }
    const at = s.log.length; act(s, (i % 3 ? random : quick)(s, r)); steps++;
    for (const w of ['A', 'B']) { const f = s.f[w]; if (f.breath < 0 || f.breath > f.max || f.hp < 0 || f.lock < 0 || f.lock > 6 || f.dead > 3 || f.wind > 3) fail(`seed ${i}: ${w} breath ${f.breath} hp ${f.hp} lock ${f.lock}`); if (size(w) !== full[w]) { fail(`seed ${i}: ${w} has ${size(w)} cards, not ${full[w]}, after ${JSON.stringify(s.log.slice(-4))}`); full[w] = size(w); } }
    if (s.ground && s.clinch) fail(`seed ${i}: clinch on the ground`);
    if (!s.over) for (const w of ['A', 'B']) for (const c of s.f[w].hand) { const y = costWhy(s, w, c); if (y.sum !== y.now) fail(`seed ${i}: ${c.id} costs ${y.now}, the reasons add up to ${y.sum}: ${JSON.stringify(y.why)}`); dmgWhy(s, w, c); whys += y.why.length; }
    for (const e of s.log.slice(at)) for (const me of ['A', 'B']) { const t = words(e, me, { A: 'Red', B: 'Blue' }); if (t && /undefined|null|NaN/.test(t)) fail(`words: ${JSON.stringify(e)} -> ${t}`); if (t) say.add(e.t); }
    if (++k > 3000) { fail(`seed ${i}: never ends`); break; }
  }
  bouts++;
}
console.log(bad ? `FAIL: ${bad} faults` : `PASS: ${bouts} bouts, ${steps} moves, ${say.size} kinds of line, ${whys} price reasons add up`); process.exit(bad ? 1 : 0);
