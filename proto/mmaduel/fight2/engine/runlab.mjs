// The run measured (population: the four fighters, each against the three other styles, sides swapped, shared seeds).
//   node runlab.mjs ladder 40       your man at each of the four bouts, as a careless player and as one who thinks, against that bout's man
//   node runlab.mjs worth box 40    what one reward is worth to a plain man: each card thrown out, each card made stronger (both men think)
//   node runlab.mjs far box 40      what each card of ANOTHER style adds to a plain man (which ones a run may offer him); won = his own style's
//   ROWS='[{"name":"three cuts","cut":[..],"up":[..],"add":[..]}]' node runlab.mjs mix box 40   whole sets of rewards against each other
//   node runlab.mjs check           the run's own rules
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import os from 'node:os';
import { bout } from './sim.mjs';
import * as bots from './bots.mjs';
import { deckOf } from './decks.mjs';
import { STATS } from './builds.mjs';
import { TEXT, PERKS } from './cards_text.mjs';
import { rung, RANK, MIND, BOUTS, MINDECK, GOOD, newRun, foe, man, result, take, spend, perk, ready, next, offer } from './run.mjs';

const ARTS = ['box', 'kick', 'wres', 'bjj'], RULES = JSON.parse(process.env.RULES || '{}');   // RULES='{"rule":value}' tries a rule on every row
const mk = (art, b, deck) => ({ art, deck: deck || [...deckOf(art), ...b.extra], attrs: Object.fromEntries(STATS.map(k => [k, 4 + (b.attrs[k] || 0)])), perks: b.perk ? [b.perk] : [] });
function play({ A, B, pa, pb, i }) {   // A is "our" man; he sits in either corner. 1 = he won, 0.5 = a draw
  const swap = i % 2, [p, q] = swap ? [B, A] : [A, B];
  const s = bout(p.art, q.art, 1000 + (i >> 1), bots[swap ? pb : pa], bots[swap ? pa : pb], { da: p.deck, db: q.deck, aa: p.attrs, ab: q.attrs, ka: p.perks, kb: q.perks, rules: RULES });
  return s.over.w === null ? 0.5 : (s.over.w === 'A') !== !!swap ? 1 : 0;
}
function run(rows, N, done) {
  const jobs = []; rows.forEach((r, k) => { for (let i = 0; i < N; i++) jobs.push({ row: k, A: r.A, B: r.B, pa: r.pa || 'think', pb: r.pb || 'think', i }); });
  const W = Math.min(+(process.env.LANES || 5), os.cpus().length), got = rows.map(() => 0); let left = W; const t = Date.now();
  for (let w = 0; w < W; w++) new Worker(new URL(import.meta.url), { workerData: jobs.filter((_, i) => i % W === w) }).on('message', m => { got[m.row] += m.s; }).on('error', e => { throw e; })
    .on('exit', () => { if (--left) return; done(got.map(x => Math.round(100 * x / N))); console.log(((Date.now() - t) / 1000).toFixed(0) + ' s'); });
}
function check() {
  let n = 0, bad = 0; const eq = (a, b, m) => { n++; if (JSON.stringify(a) !== JSON.stringify(b)) { bad++; console.log(`WRONG ${m}: is ${JSON.stringify(a)}, should be ${JSON.stringify(b)}`); } };
  for (const me of ARTS) for (const seed of [1, 2, 3, 77]) {
    const r = newRun(me, seed), size = r.deck.length; eq(r.foes.length, BOUTS, 'four men');
    eq(r.foes.slice(0, 3).map(f => f.art).sort(), ARTS.filter(a => a !== me).sort(), `${me}: the three other styles first`); eq(r.foes[3].art !== r.foes[2].art && r.foes[3].art !== me, true, 'the champion is not the man before him');
    eq(new Set(r.foes.map(f => f.name)).size, 4, 'four names'); eq([foe(r).rank, foe(r).mind, foe(r).build.extra.length, foe(r).build.perk], ['Novice', 'novice', 0, null], 'the first man is plain');
    eq(result(r, false).lost, 1, 'a loss is counted'); eq([r.bout, r.level, r.owe], [0, 1, null], 'and is fought again');
    result(r, true); eq([r.bout, r.level, r.points, r.owe.card, r.owe.perk], [1, 2, 2, true, false], 'a win: level 2, 2 points, a card move');
    eq(r.owe.offer.length, 3, 'three cards'); eq(new Set(r.owe.offer).size, 3, 'all different'); eq(r.owe.offer.every(id => !TEXT[id].start && !r.deck.some(c => c.id === id)), true, 'none he holds');
    eq(r.owe.offer.every(id => GOOD[me].includes(id)), true, 'each one measured as a gain for his style'); eq(JSON.stringify(offer(r)), JSON.stringify(r.owe.offer), 'the same offer on a reload');
    eq(ready(r), false, 'not ready before the pick'); eq(take(r, { k: 'card', id: 'no-such' }) !== null, true, 'only an offered card');
    eq(take(r, { k: 'card', id: r.owe.offer[0] }), null, 'takes a card'); eq(r.deck.length, size + 1, 'it is in the deck'); eq(take(r, { k: 'skip' }) !== null, true, 'one move a win'); eq(ready(r), true, 'ready');
    eq(spend(r, 'power'), null, 'a point'); eq(spend(r, 'power'), null, 'two'); eq(spend(r, 'power') !== null, true, 'no third'); eq(spend(r, 'power', -1), null, 'taken back'); eq([r.points, r.attrs.power], [1, 1], 'counted');
    next(r); eq(r.owe, null, 'on to the next'); eq(foe(r).build.extra.length, 1, 'the second man has one won card');
    result(r, true); eq([r.level, r.owe.perk], [3, true], 'level 3 brings a perk'); eq(take(r, { k: 'up', i: 0 }), null, 'a card made stronger'); eq(r.deck[0].up, true, 'it is'); eq(ready(r), false, 'the perk is still owed');
    eq(perk(r, PERKS[0][0]), null, 'a perk'); eq(r.perks, [PERKS[0][0]], 'he has it'); next(r); eq(foe(r).build.perk !== null, true, 'the third man has his perk');
    result(r, true); eq(take(r, { k: 'cut', i: 1 }), null, 'a card thrown out'); eq(r.deck.length, size, 'gone'); { const z = JSON.parse(JSON.stringify(r)); z.owe.card = true; eq(take(z, { k: 'cut', i: 1 }) !== null, true, 'only one thrown out in a run'); } next(r); eq(man(r).deck.length, size, 'his man'); eq(foe(r).build.extra.length, 3, 'the champion is a level 4 man');
    result(r, true); eq(r.done, true, 'four wins end the run');
    const t = newRun(me, seed); t.deck.length = MINDECK; result(t, true); eq(take(t, { k: 'cut', i: 0 }) !== null, true, `a deck keeps ${MINDECK} cards`);
  }
  for (const a of ARTS) { eq(GOOD[a].every(id => TEXT[id] && !TEXT[id].start), true, a + ': the offered cards exist and are not starting cards'); eq(GOOD[a].length >= 6, true, a + ': enough cards for three offers'); eq(rung(a, 0), { extra: [], attrs: {}, perk: null }, 'a plain man'); eq(Object.values(rung(a, 3).attrs).reduce((x, y) => x + y, 0), 6, 'six points at level 4'); for (const m of MIND) eq(typeof bots[m], 'function', m + ' is a bot'); }
  console.log(bad ? `FAIL: ${bad} of ${n}` : `PASS: ${n} checks of the run`); process.exit(bad ? 1 : 0);
}
if (!isMainThread) { for (const j of workerData) parentPort.postMessage({ row: j.row, s: play(j) }); } else {
  const [mode = 'ladder', x = '40', y = '40', only = ''] = process.argv.slice(2), rows = [], pickd = id => !only || only.split(',').includes(id);
  if (mode === 'check') check();
  else if (mode === 'ladder') {
    const N = +x;
    for (const me of ARTS) for (let i = 0; i < BOUTS; i++) for (const pa of ['quick', 'amateur', 'think']) for (const him of ARTS.filter(a => a !== me)) rows.push({ me, i, pa, him, A: mk(me, rung(me, i)), B: mk(him, rung(him, i)), pb: MIND[i] });
    run(rows, N, got => {
      console.log(`${N} bouts a cell and a style (x3 styles). Your man wins, %: a careless player / a half-careful one / one who thinks. In brackets: against each style.`);
      for (const me of ARTS) { console.log(me);
        for (let i = 0; i < BOUTS; i++) console.log('  bout', i + 1, RANK[i].padEnd(10), ['quick', 'amateur', 'think'].map(pa => { const c = rows.map((r, k) => [r, got[k]]).filter(([r]) => r.me === me && r.i === i && r.pa === pa);
          return `${String(Math.round(c.reduce((a, [, g]) => a + g, 0) / c.length)).padStart(3)} (${c.map(([r, g]) => r.him + ' ' + g).join(', ')})`; }).join('   ')); }
    });
  } else {
    const me = x, N = +y, base = deckOf(me), plain = { extra: [], attrs: {}, perk: null }, ids = [...new Set(base)];
    const row = (name, deck) => { for (const him of ARTS.filter(a => a !== me)) rows.push({ name, A: mk(me, plain, deck), B: mk(him, plain) }); };
    row('plain', base);
    if (mode === 'far') { for (const id of Object.keys(TEXT)) if (!TEXT[id].start && ![me, 'any'].includes(TEXT[id].art) && pickd(id)) row('+ ' + TEXT[id].name + ' (' + id + ')', [...base, id]); }
    else if (mode === 'mix') { for (const r of JSON.parse(process.env.ROWS || '[]')) { const d = base.map(id => ({ id, up: false })); for (const id of r.cut || []) d.splice(d.findIndex(c => c.id === id), 1); for (const id of r.up || []) d.find(c => c.id === id && !c.up).up = true; row(r.name, [...d, ...(r.add || [])]); } }
    else if (mode === 'won') { for (const id of Object.keys(TEXT)) if (!TEXT[id].start && [me, 'any'].includes(TEXT[id].art) && pickd(id)) row('+ ' + TEXT[id].name + ' (' + id + ')', [...base, id]); }
    else     for (const id of ids) { const i = base.indexOf(id); row('throw out ' + TEXT[id].name, base.filter((_, k) => k !== i)); row('stronger ' + TEXT[id].name, base.map((c, k) => (k === i ? { id: c, up: true } : c))); }
    run(rows, N, got => { const names = [...new Set(rows.map(r => r.name))], avg = n => Math.round(rows.map((r, k) => [r, got[k]]).filter(([r]) => r.name === n).reduce((a, [, g]) => a + g, 0) / 3), p = avg('plain');
      console.log(`${me}: a plain man against the three plain others, ${N} bouts a style. Plain ${p}%.`);
      for (const n of names.slice(1).sort((a, b) => avg(b) - avg(a))) console.log('  ' + n.padEnd(34), String(avg(n)).padStart(3) + '%', (avg(n) - p >= 0 ? '+' : '') + (avg(n) - p)); });
  }
}
