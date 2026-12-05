// fight4_readstrip_check.mjs - tests for fight4_readstrip.mjs (READSTRIP1D, S602).
// Run: node proto/twohands/core/fight4_readstrip_check.mjs -> "F4_STRIP_TEST PASS n=<count>" or "F4_STRIP_TEST FAIL <case>" (exit 1).
import { newBook, observe, reveal, countNamed, countHidden } from './fight4_readstrip.mjs';

let n = 0;
function eq (actual, expected, name) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    console.log(`F4_STRIP_TEST FAIL ${name}\n  expected ${e}\n  actual   ${a}`);
    process.exit(1);
  }
  n++;
  console.log(`ok ${name}`);
}
const lv = s => s.map(x => x.level);
const PLAIN = { movesFirst: false, slowBonus: 0 };
const A = ['jab', 'step_in', 'body_hook', 'step_back'];
const B = ['step_in', 'cross', 'body_hook', 'guard_high'];
function seen (seqs, range = 'mid') {
  const b = newBook();
  for (const s of seqs) { observe(b, s, range); }
  return b;
}

// exact key: the owner's words
eq(lv(reveal(newBook(), A, 'mid', PLAIN)), [0, 0, 0, 0], 'exact seen 0 -> all ?');
eq(lv(reveal(seen([A]), A, 'mid', PLAIN)), [1, 1, 1, 1], 'exact seen 1 -> kind');
eq(lv(reveal(seen([A, A]), A, 'mid', PLAIN)), [3, 3, 3, 3], 'exact seen 2 -> names');
eq(lv(reveal(seen([A, A, A]), A, 'mid', PLAIN)), [3, 3, 3, 3], 'exact seen 3 -> names');
eq(lv(reveal(seen([A, A]), B, 'mid', PLAIN)), [0, 0, 0, 0], 'owner example: no known start with step_in -> all ?');
const C = ['step_in', 'jab', 'jab', 'step_back'];
eq(lv(reveal(seen([C, C]), B, 'mid', PLAIN)), [3, 0, 0, 0], 'owner example: step_in - ? - ? - ?');
eq(reveal(seen([C, C]), B, 'mid', PLAIN)[0].name, 'step_in', 'prefix slot named step_in');

// opener key: counts 0-3
const O = { ...PLAIN, key: 'opener' };
eq(lv(reveal(newBook(), A, 'mid', O)), [0, 0, 0, 0], 'opener 0');
eq(lv(reveal(seen([A]), A, 'mid', O)), [1, 1, 1, 1], 'opener 1');
eq(lv(reveal(seen([A, A]), A, 'mid', O)), [2, 2, 2, 2], 'opener 2');
eq(lv(reveal(seen([A, A, A]), A, 'mid', O)), [3, 3, 3, 3], 'opener 3');
const A2 = ['jab', 'step_in', 'cross', 'step_back'];
eq(lv(reveal(seen([A, A, A]), A2, 'mid', O)), [3, 3, 0, 3], 'opener: same openers, other third card -> ?');

// habit key: keyed on the card before (slot 1 on the range)
const H = { ...PLAIN, key: 'habit' };
eq(lv(reveal(newBook(), A, 'mid', H)), [0, 0, 0, 0], 'habit 0');
eq(lv(reveal(seen([A]), A, 'mid', H)), [1, 1, 1, 1], 'habit 1');
eq(lv(reveal(seen([A, A]), A, 'mid', H)), [2, 2, 2, 2], 'habit 2');
eq(lv(reveal(seen([A, A, A]), A, 'mid', H)), [3, 3, 3, 3], 'habit 3');
eq(lv(reveal(seen([A, A, A]), A, 'long', H)), [0, 3, 3, 3], 'habit: slot 1 keyed on range');

// maxFree 2 hides names
const s2 = reveal(seen([A, A, A]), A, 'mid', { ...O, maxFree: 2 });
eq(lv(s2), [2, 2, 2, 2], 'maxFree 2 caps level');
eq(countNamed(s2), 0, 'maxFree 2 shows no name');

// slowBonus on a slow and a fast card
const S = ['overhand', 'jab', null, null];
eq(lv(reveal(seen([S]), S, 'mid', { key: 'opener', movesFirst: false })), [2, 1, 0, 0], 'slowBonus: slow +1, fast +0');
eq(lv(reveal(seen([S, S, S]), S, 'mid', { key: 'opener', movesFirst: false })), [3, 3, 0, 0], 'slowBonus never above 3');

// read 0-3 and its cap on an unseen slot
eq(lv(reveal(seen([A]), A, 'mid', { ...O, read: 1 })), [2, 2, 2, 2], 'read 1 adds to count');
eq(lv(reveal(seen([A]), A, 'mid', { ...O, read: 2 })), [3, 3, 3, 3], 'read 2');
eq(lv(reveal(newBook(), A, 'mid', { ...O, read: 3 })), [1, 1, 1, 1], 'read 3 lifts an unseen slot to 1 only');
eq(lv(reveal(seen([A]), A, 'mid', { ...PLAIN, read: 1 })), [3, 3, 3, 3], 'exact: seen 1 + read 1 -> names');

// paidLook
eq(lv(reveal(newBook(), A, 'mid', { ...PLAIN, paidLook: 2 })), [0, 0, 3, 0], 'paidLook shows a slot');
eq(reveal(newBook(), A, 'mid', { ...PLAIN, paidLook: 2 })[2].name, 'body_hook', 'paidLook names it');

// movesFirst
eq(lv(reveal(newBook(), A, 'mid', { slowBonus: 0 })), [0, 1, 0, 1], 'movesFirst: moves at least kind');
eq(reveal(newBook(), A, 'mid', { slowBonus: 0 })[1].kind, 'move', 'move shown as move');

// feint at every level: never above 2, looks like the attack it copies
const F = ['feint', 'jab', null, null];
for (const [book, want] of [[newBook(), 0], [seen([F]), 1], [seen([F, F]), 2], [seen([F, F, F]), 2]]) {
  const s = reveal(book, F, 'mid', { ...O, shownAs: 'body_jab' })[0];
  eq(s.level, want, `feint level ${want}`);
  eq(s.name, null, `feint never named at ${want}`);
}
eq(reveal(seen([F, F]), F, 'mid', { ...O, shownAs: 'body_jab' })[0], { level: 2, kind: 'attack', lane: 'low', name: null }, 'feint copies the attack lane');
eq(reveal(newBook(), F, 'mid', { ...PLAIN, paidLook: 0, shownAs: 'jab' })[0].level, 2, 'feint paidLook stays 2');

// empty slots
const E = ['jab', null, null, null];
eq(reveal(seen([E, E, E]), E, 'mid', O).slice(1), [0, 0, 0].map(() => ({ level: 0, kind: null, lane: null, name: null })), 'empty slots stay empty');
eq(countHidden(reveal(seen([E, E, E]), E, 'mid', O)), 3, 'countHidden');

// reveal never changes book; two books never mix
const bk = seen([A, A, B]);
const before = JSON.stringify(bk);
reveal(bk, A, 'mid', O); reveal(bk, B, 'long', H); reveal(bk, A, 'mid', PLAIN);
eq(JSON.stringify(bk), before, 'reveal leaves book unchanged');
const b1 = seen([A, A, A]);
const b2 = newBook();
eq(lv(reveal(b2, A, 'mid', O)), [0, 0, 0, 0], 'second opponent book is empty');
eq(lv(reveal(b1, A, 'mid', O)), [3, 3, 3, 3], 'first opponent book kept');

// the strip never lies: 500 seeded sequences, every key
let seed = 12345;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const CARDS = ['jab', 'body_jab', 'cross', 'body_cross', 'left_hook', 'right_hook', 'body_hook', 'overhand', 'uppercut',
  'step_in', 'step_back', 'guard_high', 'guard_low', 'feint'];
const RANGES = ['close', 'mid', 'long'];
const book = newBook();
let lies = 0;
for (let i = 0; i < 500; i++) {
  const seq = [0, 1, 2, 3].map(() => (rnd() > 0.2 ? CARDS[Math.floor(rnd() * CARDS.length)] : null));
  const range = RANGES[Math.floor(rnd() * 3)];
  for (const key of ['exact', 'opener', 'habit']) {
    const strip = reveal(book, seq, range, { key, read: i % 4, shownAs: 'jab' });
    strip.forEach((s, j) => {
      if (seq[j] === null && s.level !== 0) { lies++; }
      if (s.name !== null && s.name !== seq[j]) { lies++; }
      if (seq[j] === 'feint' && s.name !== null) { lies++; }
    });
  }
  observe(book, seq, range);
}
eq(lies, 0, 'the strip never lies over 500 seeded sequences');

console.log(`F4_STRIP_TEST PASS n=${n}`);
