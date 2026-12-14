// The two-hands game (twohands.mjs, run.mjs): decks, prices with the step, the run's rewards, whole bouts.  node engine/check_two.mjs
import { newFight, act, options, blocked, price, cost, stepFirst, def } from './fight.mjs'; import { RULES, START, startOf, split, deckWhy, won, fighter, BUILDS, SIZE } from './twohands.mjs';
import { newRun, result, take, takeDef, perk, ready, next, foe, man, cutWhy } from './run.mjs'; import { bout } from './sim.mjs'; import * as bots from './bots.mjs'; import { TEXT } from './cards_text.mjs'; import { peek } from './peek.mjs';
let n = 0, bad = 0; const ok = (t, m) => { n++; if (!t) { bad++; console.log('WRONG', m); } };
for (const a of Object.keys(START)) { const [x, y] = split(startOf(a)); ok(x.length === 12 && y.length === 6, `${a}: 12 + 6, is ${x.length} + ${y.length}`); ok(deckWhy(startOf(a)) === null, a + ' is a legal deck'); ok(won(a).length >= 8 && won(a, true).length >= 1, `${a}: cards to win ${won(a).length} / ${won(a, true).length}`); ok(BUILDS[a].extra.every(id => TEXT[id]), a + ' extras exist'); }
ok(/attack/.test(deckWhy(startOf('box').slice(1))) && /defence/.test(deckWhy(startOf('box').slice(0, -1))), 'a short part is named');
let steps = 0, dealt = 0;
for (let i = 0; i < 160; i++) { const A = ['box', 'kick', 'wres', 'bjj'][i % 4], B = ['kick', 'wres', 'bjj', 'box'][(i + (i >> 2)) % 4], spy = (s, rng) => { const w = s.turn;
  if (s.phase === 'main') { const f = s.f[w]; ok(!f.hand.some(c => def(c).type === 'Answer'), 'no defence card in his hand on his own turn');
    for (const c of f.hand) { const r = stepFirst(s, w, c), p = peek(s, w, c); ok(p.cost === price(s, w, c), 'the card prints the price'); if (blocked(s, w, c) === null) { const b = f.breath, x = JSON.parse(JSON.stringify({ ...s, log: [] })); act(x, { k: 'card', u: c.u }); const e = x.log.find(q => q.t === 'play'); ok(b - e.breath === price(s, w, c), `${c.id}: pays ${b - e.breath}, prints ${price(s, w, c)}`); if (r) { steps++; ok(x.log[0].t === 'step' && x.log[0].auto === r.step, 'it steps first'); } } } }
  else if (s.phase === 'answer') dealt++;
  return bots.quick(s, rng); };
  const s = bout(A, B, 500 + i, spy, spy, { da: startOf(A), db: startOf(B), rules: RULES }); ok(!!s.over, 'the bout ends'); }
for (const me of Object.keys(START)) { const r = newRun(me, 11, true); let defs = 0; while (!r.done) { const b = foe(r); ok(b.build.deck.length === 18 + r.bout, `${b.art}: bout ${r.bout + 1} holds ${b.build.deck.length}`); newFight({ A: man(r), B: fighter(b.art, b.build, b.name), seed: 5, rules: RULES }); result(r, true); if (r.done) break;
    ok(r.owe.offer.length === 3 && r.owe.offer.every(id => TEXT[id].type !== 'Answer'), 'three attack cards'); ok(take(r, { k: 'card', id: r.owe.offer[0] }) === null, 'taken'); if (r.owe.def) { ok(!ready(r), 'the defence card is owed'); ok(r.owe.defs.every(id => TEXT[id].type === 'Answer'), 'defence cards'); ok(takeDef(r, r.owe.defs[0]) === null, 'taken'); defs++; } if (r.owe.perk) perk(r, 'Spider'); ok(ready(r), 'nothing owed'); next(r); }
  ok(defs === 2, `${me}: two defence cards a run, got ${defs}`); ok(r.deck.length === 23, `${me}: ends with ${r.deck.length}`); }
{ const r = newRun('box', 3, true); const i = r.deck.findIndex(c => TEXT[c.id].type === 'Answer'); ok(/6 defence/.test(cutWhy(r, i)) && cutWhy(r, 0) === null, 'the sixth defence card stays'); }
ok(steps > 100, 'cards that step were tried: ' + steps);
console.log(`${bad ? 'FAIL: ' + bad + ' of ' : 'PASS: '}${n} checks, ${steps} steps, ${dealt} answers`); process.exit(bad ? 1 : 0);
