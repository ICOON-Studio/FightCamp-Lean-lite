// RTMIX1 probe. node rt_probe.mjs probe=trial | probe=bars [n=300] [out=file.jsonl]
// Population: Silk (boxer), Iron (slugger), Ghost (counter) - every ordered pair of two DIFFERENT fighters, corners swapped.
import fs from 'node:fs';
import { D, FIGHTERS } from '../../rt/rt_data.mjs';
import { newGame, step } from '../../rt/rt_rules.mjs';
import { makeBot } from '../../rt/rt_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map(a => a.split('=')));
// RTMIX2: tune=hurt.dmg:30,F.slugger.power:1.08 overrides numbers for this run only (D.<path> or F.<fighter>.<key>); the data file is untouched.
if (arg.tune) for (const kv of arg.tune.split(',')) { const [path, v] = kv.split(':'), ks = path.split('.'); let o = ks[0] === 'F' ? (ks.shift(), FIGHTERS) : D;
  while (ks.length > 1) o = o[ks.shift()]; if (!(ks[0] in o)) throw new Error('tune: no such number ' + path); o[ks[0]] = +v; }
const KINDS = Object.keys(FIGHTERS), PAIRS = []; for (const a of KINDS) for (const b of KINDS) if (a !== b) PAIRS.push([a, b]);

export function play(seed, ka, ba, kb, bb, log) {
  const s = newGame(seed, ka, kb), bots = [ba, bb]; let guard = 0;
  while (!s.over && guard++ < 20000) { step(s, [bots[0](s, 0), bots[1](s, 1)]); if (log) for (const e of s.ev) log(e, s); }
  return s;
}
function row(name, mk, mkOther, n) {     // win % of bot "mk" against "mkOther"
  let w = 0, g = 0, stop = 0, casts = 0, secs = 0, gap = 0; const st = { press: 0, hold: 0, box: 0 };
  for (let k = 0; k < n; k++) {
    const [ka, kb] = PAIRS[k % PAIRS.length], seed = 1000 + k * 7919, me = Math.floor(k / PAIRS.length) % 2;   // corner swapped every other bout
    const A = me === 0 ? mk(seed) : mkOther(seed), B = me === 0 ? mkOther(seed) : mk(seed);
    const s = play(seed, ka, A, kb, B); g++; if (s.over.winner === me) w++; if (s.over.how === 'stopped') stop++;
    const rd = s.f[1 - me]; casts += rd.n.cast + rd.n.evaded + rd.n.blocked + rd.n.feint; secs += s.t; gap += Math.abs(s.f[0].card - s.f[1].card);
    for (const x in st) st[x] += rd.n.stanceT[x];
  }
  const tot = st.press + st.hold + st.box;
  const out = { row: name, n: g, win: +(100 * w / g).toFixed(1), stopped: +(100 * stop / g).toFixed(1), otherActsPerSec: +(casts / secs).toFixed(2),
    tallyGap: +(gap / g).toFixed(1), otherStance: Object.fromEntries(Object.entries(st).map(([k, v]) => [k, +(100 * v / tot).toFixed(0)])) };
  console.log(JSON.stringify(out)); if (arg.out) fs.appendFileSync(arg.out, JSON.stringify(out) + '\n'); return out;
}
const reader = (o = {}) => seed => makeBot('reader', { seed, ...o });
if (arg.probe === 'trial') {
  console.log('RTMIX1 trial - population: Silk v Iron (different numbers, stance, favourites); one printed bout a bot kind');
  for (const kind of ['reader', 'handsoff', 'turtle', 'evade', 'spam', 'stance', 'feinter']) {
    let lines = 0; const s = play(42, 'boxer', makeBot(kind, { seed: 1 }), 'slugger', makeBot('reader', { seed: 2 }),
      kind === 'reader' ? (e) => { if (e.type !== 'jab' && e.type !== 'stance' && lines++ < 30) console.log('  ', JSON.stringify(e)); } : null);
    const [a, b] = s.f;
    console.log(`${kind} (Silk) v reader (Iron): ${s.over.how}, winner ${s.f[s.over.winner].name}, card ${a.card}-${b.card}, t=${s.t.toFixed(0)}s, ` +
      `casts ${a.n.cast}/${b.n.cast} clean ${a.n.clean}/${b.n.clean} blocked ${a.n.blocked}/${b.n.blocked} evaded ${a.n.evaded}/${b.n.evaded} kd ${b.n.kdGiven}/${a.n.kdGiven} head ${a.head.toFixed(0)}/${b.head.toFixed(0)} top ${a.top.toFixed(0)}/${b.top.toFixed(0)}`);
  }
  console.log('RTMIX1 TRIAL DONE');
} else if (arg.probe === 'bars') {
  const n = +(arg.n || 300);
  // RTMIX2 (S600, Kalli's critic: "the bars are too loose" - evade only passed at 34%, stance only at 29%, hands off at 17%):
  // bars=2 prints a BAR2 PASS / FAIL line a row against bars a failed plan cannot pass (ops/research/RTMIX2_SCOPE_S600.md).
  const B2 = arg.bars === '2'; let fails = 0;
  const chk = (o, lo, hi, what = 'win') => { if (!B2) return o; const v = o[what], ok = v >= lo && v <= hi; if (!ok) fails++;
    console.log('BAR2 ' + (ok ? 'PASS' : 'FAIL') + ' ' + o.row.split(' (')[0] + ': ' + what + ' ' + v + ' (bar ' + lo + '-' + hi + ')'); return o; };
  if (arg.only !== 'fighters') {
  { const o = chk(row('reader v reader (corner check, bar 45-55)', reader(), reader(), n), 45, 55); chk(o, 8, 25, 'stopped'); }   // a floor too: a fight nobody can stop is not Puncher's Chance
  chk(row('hands off (bar 10-30)', s => makeBot('handsoff'), reader(), n), 0, 10);
  chk(row('turtle (bar < 45)', s => makeBot('turtle', { seed: s }), reader(), n), 0, 15);
  chk(row('evade only (bar < 55)', s => makeBot('evade', { seed: s }), reader(), n), 0, 15);
  chk(row('evade only v feinter (info: a feint only catches an EARLY evade)', s => makeBot('evade', { seed: s }), s => makeBot('feinter', { seed: s }), n), 0, 40);
  chk(row('spam heaviest (bar < 40)', s => makeBot('spam', { seed: s }), reader(), n), 0, 15);
  chk(row('stance only (bar < 40)', s => makeBot('stance', { seed: s }), reader(), n), 0, 15);
  chk(row('react 0.35 v react 0.60 (bar < 60)', reader({ react: 0.35 }), reader({ react: 0.6 }), n), 45, 55);
  chk(row('combos v no combos (bar 55-70: combos must be worth using, not the whole fight)', reader(), reader({ combo: false }), n), 55, 70);
  }
  // every fighter v each of the other two, from both corners, the same number of bouts a cell (both men reading)
  for (const k of KINDS) { let w = 0, g = 0, st = 0; const cell = {};
    for (const other of KINDS.filter(x => x !== k)) for (const me of [0, 1]) { let cw = 0; const m = Math.ceil(n / 4);
      for (let i = 0; i < m; i++) { const sd = 50000 + i * 104729 + me * 17;
        const s = play(sd, me ? other : k, makeBot('reader', { seed: sd }), me ? k : other, makeBot('reader', { seed: sd + 1 })); g++; if (s.over.winner === me) { w++; cw++; } if (s.over.how === 'stopped') st++; }
      cell[FIGHTERS[other].name + (me ? ' (red corner)' : ' (blue corner)')] = +(100 * cw / m).toFixed(0); }
    const out = { row: `fighter ${FIGHTERS[k].name} v the other two, both reading (bar 40-60)`, n: g, win: +(100 * w / g).toFixed(1), stopped: +(100 * st / g).toFixed(1), cell };
    console.log(JSON.stringify(out)); if (arg.out) fs.appendFileSync(arg.out, JSON.stringify(out) + String.fromCharCode(10));
    if (B2) { chk(out, 42, 58); chk(out, 0, 25, 'stopped');
      for (const other of KINDS.filter(x => x !== k)) { const nm = FIGHTERS[other].name, v = (cell[nm + ' (red corner)'] + cell[nm + ' (blue corner)']) / 2;
        chk({ row: FIGHTERS[k].name + ' v ' + nm + ' (', win: v }, 38, 62); } } }
  if (B2) console.log('RTMIX2 BARS fails=' + fails);
  console.log('RTMIX1 BARS DONE');
} else if (arg.probe === 'react') {
  // RTMIX2: is the fast man's loss the evade? reader 0.35 v reader 0.60 under three evade habits (a = any seen punch, the shipped bot;
  // heavy = heavy punches only; none = never), with what each man evaded, was hit clean and blocked a bout.
  const n = +(arg.n || 360);
  for (const [lab, o] of [['evade as shipped', {}], ['evade heavy only', { evHeavy: true }], ['never evade', { noEvade: true }]]) {
    let w = 0, g = 0; const t = [{ ev: 0, clean: 0, blk: 0, cast: 0, card: 0 }, { ev: 0, clean: 0, blk: 0, cast: 0, card: 0 }];
    for (let k = 0; k < n; k++) { const [ka, kb] = PAIRS[k % PAIRS.length], seed = 1000 + k * 7919, me = Math.floor(k / PAIRS.length) % 2;
      const fast = makeBot('reader', { seed, react: 0.35, ...o }), slow = makeBot('reader', { seed, react: 0.6, ...o });
      const s = play(seed, ka, me === 0 ? fast : slow, kb, me === 0 ? slow : fast); g++; if (s.over.winner === me) w++;
      for (const who of [0, 1]) { const f = s.f[who === 0 ? me : 1 - me], op = s.f[who === 0 ? 1 - me : me]; t[who].ev += op.n.evaded; t[who].clean += op.n.clean; t[who].blk += op.n.blocked; t[who].cast += f.n.cast + f.n.blocked + f.n.evaded; t[who].card += f.card; } }
    const m = (x) => (x / g).toFixed(1);
    console.log(`REACT ${lab}: fast 0.35 wins ${(100 * w / g).toFixed(1)}% | a bout - fast evades ${m(t[0].ev)} takes clean ${m(t[0].clean)} blocks ${m(t[0].blk)} | slow evades ${m(t[1].ev)} takes clean ${m(t[1].clean)} blocks ${m(t[1].blk)} | power punches thrown fast ${m(t[0].cast)} slow ${m(t[1].cast)} | cards fast ${m(t[0].card)} slow ${m(t[1].card)}`); }
  console.log('RTMIX2 REACT DONE');
} else console.log('usage: probe=trial | probe=bars [n=300] [bars=2] [tune=path:v,...] | probe=react [n=360]');
