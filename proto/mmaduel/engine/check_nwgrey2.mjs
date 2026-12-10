// NWGREY2 check (the RED_TEST): node check_nwgrey2.mjs   (run from proto/mmaduel/engine)
// S1 six bars: today's four rebuild every engine stat within 1 AND engine-equivalent (raw stats equal, power / composure in the same
//    pmod band, cardio on the same side of 5) - red on NWGREY1's five-bar mapping (its Boxer speed 5, Wrestler wrestling 4, ...)
// S2 off = byte-identical bout logs: no NW key / builds added / today's four as builds, LIVE 1.9 and TEST 2.1
// S3 the build rules: floors (start + the art package), caps, placed points, the grid, the fold arm's Cardio cap
// S4 step 3: v2 thresholds (POW4 / IQ4 once a round), live Cardio (1/6 a point past 4, paid in whole breaths), CAR4..CAR10 untouched
import { readFileSync } from 'node:fs';
import * as B1 from './nwgrey1/build.mjs';
import * as B from './nwgrey2/build2.mjs';
import { todayBuilds } from './nwgrey2/fit2.mjs';
import { loadNW2, addBuild, carRate } from './nwgrey2/load2.mjs';
import { loadK20 } from './kd20/load_k20.mjs';
import * as T from './nwgrey1/thr.mjs';
import { runMatch } from './v12/turn.mjs';
import { createMatch, recovery } from './v12/state.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { hashSeed } from './rng.mjs';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const C19 = JSON.parse(readFileSync(new URL('./content_v19.json', import.meta.url), 'utf8'));
const PICK = B.PICK, F = Object.keys(B1.TODAY), TEST21 = 'BRM+SND+FLS+BRE';
B.setVariant(PICK);
// S1
let five = 0;
for (const id of F) if (B.engineKey(B1.statsOf(B1.bars(B1.TODAY[id]))) === B.engineKey(C19.fighters[id].stats)) five++;
ok(five < 4, 'S1 the five-bar mapping is NOT engine-equivalent for all four (' + five + '/4: the red NWGREY1 found)');
const TB = todayBuilds();
ok(TB && Object.keys(TB.builds).length === 4, 'S1 ' + PICK + ': today\'s four fit as six-bar builds at one placed count (' + (TB && TB.placed) + ')');
for (const id of F) {
  const b = TB.builds[id], s = B.statsOf(b.bars), t = C19.fighters[id].stats, worst = Math.max(...B.STATS.map((k) => Math.abs(s[k] - t[k])));
  ok(B.engineKey(s) === B.engineKey(t) && worst <= 1, 'S1 ' + id + ' [' + B.barsLine(b.bars) + '] engine-equivalent, every stat within 1 (worst ' + worst + ')');
  ok(B.check(b, TB.placed).length === 0, 'S1 ' + id + ' legal at ' + TB.placed + ' placed (' + B.check(b, TB.placed) + ')');
}
// S2
const logOf = (C, fa, fb, i) => { const s = hashSeed('nw2check', fa, fb, i); return JSON.stringify(runMatch(C, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st.log); };
for (const arm of ['CTL', TEST21]) {
  const base = loadK20(arm), plain = loadNW2(arm, {}), withB = loadNW2(arm, { builds: [{ art: 'BJJ', bars: { POW: 2, SPD: 2, WRS: 5, GND: 10, IQ: 9, CAR: 4 } }] }), today = loadNW2(arm, { today: true });
  let same = 0, tot = 0;
  for (const [fa, fb] of [[F[0], F[2]], [F[1], F[3]], [F[3], F[0]], [F[2], F[1]]]) for (let i = 0; i < 2; i++) { const L = logOf(base, fa, fb, i); tot++; if (L === logOf(plain, fa, fb, i) && L === logOf(withB, fa, fb, i) && L === logOf(today, fa, fb, i)) same++; }
  ok(same === tot, 'S2 ' + arm + ': ' + same + '/' + tot + ' bout logs byte-identical (no key / a build added / today\'s four as builds)');
}
// S3
const pk = B.VARIANTS[PICK].fix;
ok(B.floorOf('WRESTLING', 'WRS') === 2 + (Array.isArray(pk.WRESTLING) ? pk.WRESTLING[0] : pk.WRESTLING.WRS), 'S3 a floor = 2 + the art package');
const gb = B.gridOf('BOXING', 4);
ok(gb.length > 0 && gb.every((b) => B.check(b, 4).length === 0), 'S3 every grid build is legal at its placed count (' + gb.length + ' Boxing builds at 4)');
ok(B.check({ art: 'BOXING', bars: { ...gb[0].bars, POW: 11 } }).some((e) => e.includes('cap')), 'S3 a bar of 11 refused');
B.setVariant('ECBF');
ok(B.gridOf('BJJ', 3).every((b) => b.bars.CAR === B.floorOf('BJJ', 'CAR')), 'S3 fold arm: the Cardio bar takes no points');
ok(B.statsOf({ POW: 2, SPD: 2, WRS: 2, GND: 2, IQ: 10, CAR: 2 }).cardio === 5, 'S3 fold arm: Ring IQ 10 is cardio 5');
B.setVariant(PICK);
ok(B.statsOf({ POW: 10, SPD: 10, WRS: 10, GND: 10, IQ: 10, CAR: 10 }).power === 4 && B.statsOf({ POW: 10, SPD: 10, WRS: 10, GND: 10, IQ: 10, CAR: 10 }).wrestling === 5, 'S3 the caps: power 4 at Power 10, wrestling 5');
// S4 thresholds v2
const Cs = loadK20('CTL'); Cs.rules.nwThr = { [F[0]]: { POW4: 1, IQ4: 1 }, [F[2]]: {} }; Cs.rules.nwThrV = 2;
const mk = () => { const st = createMatch(Cs, F[0], F[2], 7); st.log = []; return st; };
let st = mk(); st.round = 1;
const d1 = T.dmgPlus(st, 0, Cs.cards.jab, 'BODY'); st.round = 2; const d2 = T.dmgPlus(st, 0, Cs.cards.jab, 'BODY'), d3 = T.dmgPlus(st, 0, Cs.cards.jab, 'BODY'); st.round = 3; const d4 = T.dmgPlus(st, 0, Cs.cards.jab, 'BODY');
ok(d1 === 0 && d2 === 1 && d3 === 0 && d4 === 1, 'S4 v2 POW4 in rounds 2 and 3, once each (' + d1 + d2 + d3 + d4 + ')');
Cs.rules.nwThr[F[0]] = { SPD4: 1 }; st = mk(); st.round = 1; const q1 = T.dmgPlus(st, 0, Cs.cards.jab, 'BODY'), q2 = T.dmgPlus(st, 0, Cs.cards.jab, 'BODY'); st.round = 2; const q3 = T.dmgPlus(st, 0, Cs.cards.jab, 'BODY');
ok(q1 === 1 && q2 === 0 && q3 === 0 && T.hitPlus(st, 0, Cs.cards.jab) === 0, 'S4 v2 SPD4 the first FAST strike that lands in round 1 only, no hit bonus (' + q1 + q2 + q3 + ')');
Cs.rules.nwThr[F[0]] = { POW4: 1, IQ4: 1 };
st = mk(); st.round = 1; st.f[0].mom = 0; T.answered(st, 0, Cs.cards.slip, 'FULL'); st.actNo++; T.answered(st, 0, Cs.cards.slip, 'FULL'); st.round = 2; T.answered(st, 0, Cs.cards.slip, 'FULL');
ok(st.f[0].mom === 2, 'S4 v2 IQ4 once a round (' + st.f[0].mom + ')');
// live Cardio
ok(carRate(2) === 0 && carRate(4) === 0 && Math.abs(carRate(7) - 0.5) < 1e-9 && carRate(10) === 1, 'S4 live Cardio: 0 up to 4, 1/2 at 7, 1 at 10');
const Cc = loadK20('CTL'); Cc.rules.nwCar = { [F[0]]: 0.5, [F[2]]: 0 };
st = createMatch(Cc, F[0], F[2], 7); const base0 = recovery({ ...st, rules: { ...Cc.rules, nwCar: null } }, st.f[0]); const seq = [];
for (let n = 0; n < 6; n++) { st.f[0].nwCarN = n; seq.push(recovery(st, st.f[0]) - base0); }
ok(seq.join('') === '010101', 'S4 live Cardio 7: +1 breath every other turn of his (' + seq.join('') + ')');
st.f[1].nwCarN = 3; ok(recovery(st, st.f[1]) === recovery({ ...st, rules: { ...Cc.rules, nwCar: null } }, st.f[1]), 'S4 live Cardio 0 rate: no change');
const Cl = loadNW2('CTL', { builds: [{ art: 'KICKBOXING', bars: { POW: 6, SPD: 6, WRS: 2, GND: 2, IQ: 5, CAR: 10 } }], car: 'live' }), kid = Object.keys(Cl.rules.nwCar)[0];
ok(Cl.fighters[kid].stats.cardio === 4 && Cl.rules.nwCar[kid] === 1, 'S4 live Cardio: the engine cardio held at 4, Cardio 10 = 1 a turn');
console.log('RESULT: check_nwgrey2 -> ' + pass + '/' + (pass + fail) + (fail ? ' FAIL' : ' passed') + ' (' + PICK + ')');
process.exit(fail ? 1 : 0);
