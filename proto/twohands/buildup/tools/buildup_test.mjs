// BUILDUP1 unit test: node proto/twohands/buildup/tools/buildup_test.mjs  -> "BUILDUP_TEST PASS n" or FAIL lines, exit 1
import { CARDS } from '../../grid_rules.mjs';
import { UPGRADES, INJURIES, tableFor, canUpgrade, MAX_PER_CARD } from '../upgrades.mjs';
import { newCareer, offer, camp, weighIn, buildFor, after, SLOTS } from '../career.mjs';
import { runBout } from '../bout.mjs';
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log(`FAIL ${m}`); } };
const rng = (s) => () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
const snap = JSON.stringify(Object.fromEntries(Object.entries(CARDS).map(([k, c]) => [k, { ...c }])));
// the rule: an upgrade never changes damage, and a card takes at most two
for (const [id, u] of Object.entries(UPGRADES)) { ok(CARDS[u.card], `${id}: card ${u.card} exists`); ok(!u.eng || !('dmg' in u.eng), `${id}: no damage change`); }
const all = Object.keys(UPGRADES); for (const card of new Set(all.map((u) => UPGRADES[u].card))) { const mine = all.filter((u) => UPGRADES[u].card === card); let ups = []; for (const u of mine) if (canUpgrade(ups, u)) ups.push(u); ok(ups.length <= MAX_PER_CARD, `${card}: at most ${MAX_PER_CARD}`); }
ok(all.length >= 8 && all.length <= 12, '8-12 upgrades');
// a table is a copy: CARDS untouched, damage the same, injuries applied
const T = tableFor(['jab', 'cross', 'lhook'], ['jab_short', 'cross_long'], ['hand']);
ok(T.jab.dmg === CARDS.jab.dmg && T.jab.reach.includes(1), 'Short Jab reaches Close, same damage');
ok(T.cross.ap === CARDS.cross.ap + 1 && T.cross.reach.includes(3), 'hurt hand +1 point, Long Cross reaches Long');
ok(JSON.stringify(Object.fromEntries(Object.entries(CARDS).map(([k, c]) => [k, { ...c }]))) === snap, 'tableFor leaves CARDS untouched');
for (const j of Object.values(INJURIES)) ok(j.n && j.t, 'injury has a name and words');
// one fight through the loop: offer -> camp -> weigh-in -> bout -> after, and CARDS restored after the bout
const r = rng(11); Math.random = r; const C = newCareer('counter', r), offers = offer(C, r);
ok(offers.length === 3 && offers[0].label === 'tuneup' && offers[2].label === 'stepup', 'three offers, tune-up to step-up');
const o = offers[1], prep = camp(C, ['sharpen', 'scout'], o, r); ok(prep.a.acc === C.a.acc + 1 || C.a.acc === 10, 'Sharpen +1 for this fight'); ok(prep.scout === 1, 'Scout set');
weighIn(C, prep, true, r); ok(prep.weightCut === 1, 'weight cut played');
const me = buildFor(C, prep, o), res = runBout(me, { ...o, brought: o.cards, reserve: [], injuries: [], corner: true }, r);
ok([0, 0.5, 1].includes(res.win), 'bout has a result');
ok(JSON.stringify(Object.fromEntries(Object.entries(CARDS).map(([k, c]) => [k, { ...c }]))) === snap, 'CARDS restored after the bout');
const row = after(C, o, res, r); ok(C.fights === 1 && row.rank >= 0, 'after: one fight recorded, rank never below 0');
ok(C.cards.length + C.injuries.length <= SLOTS, 'within 12 slots');
console.log(bad ? `BUILDUP_TEST FAIL ${bad} of ${n}` : `BUILDUP_TEST PASS ${n}`); process.exit(bad ? 1 : 0);
