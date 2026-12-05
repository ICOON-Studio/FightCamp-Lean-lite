// RTMIX3 probe rows (S600): what a block does and what beats it. Imported by rt_probe.mjs (bars=3, probe=read, probe=trial3).
// Population: Silk / Iron / Ghost, every ordered pair of two DIFFERENT fighters, corners swapped every other bout (as rt_probe.mjs row()).
import { FIGHTERS } from '../../rt/rt_data.mjs';
import { newGame, step } from '../../rt/rt_rules.mjs';
import { makeBot } from '../../rt/rt_bots.mjs';
const KINDS = Object.keys(FIGHTERS), PAIRS = []; for (const a of KINDS) for (const b of KINDS) if (a !== b) PAIRS.push([a, b]);
// v0.600.1 (live, every RTMIX3 option off): reader v reader mean bout length, n=360 (docs/rtmix3/r0_read_control.txt)
export const BASE_LEN = 241.4;
const Z = () => ({ win: 0, windup: 0, onTime: 0, late: 0, clean: 0, evaded: 0, feint: 0, fooled: 0, rOn: [0, 0, 0], rBlk: [0, 0, 0], dmgOn: 0, dmgLate: 0, dmgClean: 0 });
// x v y (bot opts, kind in opts.kind): win %, the blocks each man made in time / late (and by round), clean punches, feints, bout length, early endings
export function read(n, ox = {}, oy = {}) {
  const T = [Z(), Z()]; let g = 0, len = 0, stop = 0;
  for (let k = 0; k < n; k++) { const [ka, kb] = PAIRS[k % PAIRS.length], seed = 1000 + k * 7919, me = Math.floor(k / PAIRS.length) % 2;
    const X = makeBot(ox.kind || 'reader', { seed, ...ox }), Y = makeBot(oy.kind || 'reader', { seed, ...oy }), bots = me === 0 ? [X, Y] : [Y, X];
    const s = newGame(seed, ka, kb), who = side => T[side === me ? 0 : 1]; let guard = 0; g++;
    while (!s.over && guard++ < 20000) { step(s, [bots[0](s, 0), bots[1](s, 1)]);
      for (const e of s.ev) { if (e.who < 0) continue; const m = who(e.who), r = Math.min(2, s.round - 1);
        if (e.type === 'windup') m.windup++; else if (e.type === 'clean') { who(e.who).clean++; who(e.who).dmgClean += e.dmg; }
        else if (e.type === 'blocked') { m.rBlk[r]++; if (e.late) { m.late++; m.dmgLate += e.dmg; } else { m.onTime++; m.rOn[r]++; m.dmgOn += e.dmg; } }   // who = the blocker
        else if (e.type === 'evaded') m.evaded++; else if (e.type === 'feint') { m.feint++; if (e.fooled) m.fooled++; } } }
    if (s.over.winner < 0) { T[0].win += 0.5; T[1].win += 0.5; } else who(s.over.winner).win++;   // RTMIX4: a draw is half a win
    len += s.t; if (s.over.how === 'stopped') stop++; }
  const f1 = v => +v.toFixed(1), per = (m, key) => f1(m[key] / g);
  const side = m => ({ win: f1(100 * m.win / g), windups: per(m, 'windup'), clean: per(m, 'clean'), cleanDmg: per(m, 'dmgClean'), blockedInTime: per(m, 'onTime'), blockedLate: per(m, 'late'),
    inTimeShare: f1(100 * m.onTime / Math.max(1, m.onTime + m.late)), inTimeByRound: m.rOn.map((v, i) => f1(100 * v / Math.max(1, m.rBlk[i]))), evaded: per(m, 'evaded'),
    feints: per(m, 'feint'), fooled: per(m, 'fooled'), feintPerWindup: f1(100 * m.feint / Math.max(1, m.windup + m.feint)) });
  const both = T[0].onTime + T[1].onTime, all = both + T[0].late + T[1].late;
  return { n: g, x: side(T[0]), y: side(T[1]), inTimeShare: f1(100 * both / Math.max(1, all)), len: f1(len / g), stopped: f1(100 * stop / g),
    inTimeByRound: [0, 1, 2].map(i => f1(100 * (T[0].rOn[i] + T[1].rOn[i]) / Math.max(1, T[0].rBlk[i] + T[1].rBlk[i]))) };
}
// RTMIX3 bars (ops/research/TASK_RTMIX3.md, Decided 3), checked with rt_probe.mjs's chk
export function bars3(n, chk) {
  const out = (row, o) => { console.log(JSON.stringify({ row, ...o })); return o; };
  const rr = out('RTMIX3 reader v reader', read(n));
  chk({ row: 'blocked in time, reader v reader (', v: rr.inTimeShare }, 15, 45, 'v');
  chk({ row: 'bout length v v0.600.1 ' + BASE_LEN + ' s (', v: +(100 * rr.len / BASE_LEN).toFixed(1) }, 85, 115, 'v');
  const sf = out('RTMIX3 smart feinter v reader', read(n, { feintSmart: true }, {}));
  chk({ row: 'smart feinter v plain reader (', win: sf.x.win }, 52, 62);
  if (sf.x.feintPerWindup > 33.3) console.log('LOOP STOP: the smart feinter feints ' + sf.x.feintPerWindup + '% of his wind-ups (cap 1 in 3)');
  const or = out('RTMIX3 oracle 0.7 v no guess', read(n, { oracle: 0.7 }, { noGuess: true }));
  chk({ row: 'reader right 70% v reader who never guesses (', win: or.x.win }, 55, 65);
}
