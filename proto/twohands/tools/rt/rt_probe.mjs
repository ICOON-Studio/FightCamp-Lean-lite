// RTMIX1 probe. node rt_probe.mjs probe=trial | probe=bars [n=300] [out=file.jsonl]
// Population: Silk (boxer), Iron (slugger), Ghost (counter) - every ordered pair of two DIFFERENT fighters, corners swapped.
import fs from 'node:fs';
import { D, FIGHTERS } from '../../rt/rt_data.mjs';
import { newGame, step } from '../../rt/rt_rules.mjs';
import { makeBot } from '../../rt/rt_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map(a => a.split('=')));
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
  if (arg.only !== 'fighters') {
  row('reader v reader (corner check, bar 45-55)', reader(), reader(), n);
  row('hands off (bar 10-30)', s => makeBot('handsoff'), reader(), n);
  row('turtle (bar < 45)', s => makeBot('turtle', { seed: s }), reader(), n);
  row('evade only (bar < 55)', s => makeBot('evade', { seed: s }), reader(), n);
  row('evade only v feinter (info: a feint only catches an EARLY evade)', s => makeBot('evade', { seed: s }), s => makeBot('feinter', { seed: s }), n);
  row('spam heaviest (bar < 40)', s => makeBot('spam', { seed: s }), reader(), n);
  row('stance only (bar < 40)', s => makeBot('stance', { seed: s }), reader(), n);
  row('react 0.35 v react 0.60 (bar < 60)', reader({ react: 0.35 }), reader({ react: 0.6 }), n);
  row('combos v no combos (bar 55-70: combos must be worth using, not the whole fight)', reader(), reader({ combo: false }), n);
  }
  // every fighter v each of the other two, from both corners, the same number of bouts a cell (both men reading)
  for (const k of KINDS) { let w = 0, g = 0, st = 0; const cell = {};
    for (const other of KINDS.filter(x => x !== k)) for (const me of [0, 1]) { let cw = 0; const m = Math.ceil(n / 4);
      for (let i = 0; i < m; i++) { const sd = 50000 + i * 104729 + me * 17;
        const s = play(sd, me ? other : k, makeBot('reader', { seed: sd }), me ? k : other, makeBot('reader', { seed: sd + 1 })); g++; if (s.over.winner === me) { w++; cw++; } if (s.over.how === 'stopped') st++; }
      cell[FIGHTERS[other].name + (me ? ' (red corner)' : ' (blue corner)')] = +(100 * cw / m).toFixed(0); }
    const out = { row: `fighter ${FIGHTERS[k].name} v the other two, both reading (bar 40-60)`, n: g, win: +(100 * w / g).toFixed(1), stopped: +(100 * st / g).toFixed(1), cell };
    console.log(JSON.stringify(out)); if (arg.out) fs.appendFileSync(arg.out, JSON.stringify(out) + String.fromCharCode(10)); }
  console.log('RTMIX1 BARS DONE');
} else console.log('usage: probe=trial | probe=bars [n=300] [out=file]');
