// KICKFILTER1 (S602): the pure part of the hand's toggle filters (f4_hand.js filterHand) on a boxing, a kickboxing and an MMA hand.
// jsdom is not available - only the pure functions run here.   node proto/twohands/tools/kickfilter1_test.mjs
// RED on main: f4_hand.js exports no filterHand (and its top-level document listeners make the import throw in node).
import assert from 'node:assert/strict';
import { filterHand, filterCounts, filterCats, filterHandShown, FILTERS } from '../f4_hand.js';
import { CARDS as C4, BASICS as B4, STYLES as S4, KICKS } from '../core/fight4_rules.mjs';
import { CARDS as C4M, BASICS as B4M, STYLES as S4M } from '../core/fight4m_data.mjs';

// the three hands: the out-fighter's boxing hand (7 cards, no row on the page), the same hand with the five kicks (12), and an
// MMA hand (the 40 basics + the kicker's style, 46 cards)
const boxing = [...B4, ...S4.out, 'bcross'];
const kick = [...B4, ...S4.out, 'bcross', ...KICKS];
const mma = [...B4M, ...S4M.kick];
const HAND = { boxing: [boxing, C4], kickboxing: [kick, C4], mma: [mma, C4M] };
let n = 0; const t = (name, fn) => { fn(); n++; console.log('ok', name); };

t('filterHand is exported and filters by the toggle set', () => { assert.equal(typeof filterHand, 'function'); assert.equal(typeof filterCounts, 'function'); assert.equal(FILTERS.length, 6);
  assert.deepEqual(FILTERS.map((f) => f.k), ['all', 'head', 'body', 'kicks', 'kne', 'moves']); });

// counts per button on every hand
t('the counts per button: boxing (All 7, Head 5, Body 2, no kicks / knees / moves)', () => {
  assert.deepEqual(filterCounts(boxing, C4), { all: 7, head: 5, body: 2, kicks: 0, kne: 0, moves: 0 }); });
t('the counts per button: kickboxing (All 12, Head 6, Body 5, Kicks 4, Knees 1)', () => {
  assert.deepEqual(filterCounts(kick, C4), { all: 12, head: 6, body: 5, kicks: 4, kne: 1, moves: 0 }); });
t('the counts per button: MMA (All 46, Head 11, Body 5, Kicks 5, Knees 32)', () => {
  assert.deepEqual(filterCounts(mma, C4M), { all: 46, head: 11, body: 5, kicks: 5, kne: 32, moves: 0 }); });

// every button on every hand: the ids it shows are exactly the cards of its count
t('every button on every hand shows exactly the cards of its count', () => {
  for (const [name, [ids, C]] of Object.entries(HAND)) { const cnt = filterCounts(ids, C);
    for (const f of FILTERS) { const got = filterHand(ids, C, { [f.k]: 1 });
      assert.equal(got.length, cnt[f.k], name + ' ' + f.k); assert.ok(got.every((id) => ids.includes(id)), name + ' ' + f.k + ' only hand ids'); } } });

// the categories of the cards the buttons are built on
t('filterCats: the boxing cards are head or body', () => {
  assert.deepEqual(filterCats(C4.jab), ['head']); assert.deepEqual(filterCats(C4.bjab), ['body']); assert.deepEqual(filterCats(C4.bcross), ['body']); });
t('filterCats: the kickboxing kicks and the knee', () => {
  assert.deepEqual(filterCats(C4.lowk), ['kicks']); assert.deepEqual(filterCats(C4.headk), ['head', 'kicks']); assert.deepEqual(filterCats(C4.teep), ['body', 'kicks']);
  assert.deepEqual(filterCats(C4.knee), ['body', 'kne']); });
t('filterCats: the MMA grappling and ground cards are Knees, a strike keeps its target', () => {
  assert.deepEqual(filterCats(C4M.shot), ['kne']); assert.deepEqual(filterCats(C4M.mnt), ['kne']); assert.deepEqual(filterCats(C4M.gpunch), ['head']);
  assert.deepEqual(filterCats(C4M.elbow), ['head', 'kne']); assert.deepEqual(filterCats(C4M.hknee), ['head', 'kne']); assert.deepEqual(filterCats(C4M.upk), ['head', 'kicks']); });

// All: nothing toggled, or All itself, shows every card in the order given
t('All: nothing toggled and All itself show every card, in order', () => {
  for (const [name, [ids, C]] of Object.entries(HAND)) { assert.deepEqual(filterHand(ids, C, {}), ids, name + ' empty'); assert.deepEqual(filterHand(ids, C, { all: 1 }), ids, name + ' all'); } });

// two buttons on at once
t('two buttons on: kickboxing Head + Body shows the head and body cards, the low kick is gone', () => {
  assert.deepEqual(filterHand(kick, C4, { head: 1, body: 1 }), ['jab', 'bjab', 'cross', 'hook', 'stiff', 'check', 'bcross', 'bodyk', 'headk', 'teep', 'knee']); });
t('two buttons on: boxing Head + Kicks shows the head cards (a boxing hand has no kick)', () => {
  assert.deepEqual(filterHand(boxing, C4, { head: 1, kicks: 1 }), ['jab', 'cross', 'hook', 'stiff', 'check']); });
t('two buttons on: MMA Kicks + Knees shows the kicks and the grappling cards, no plain head punch', () => {
  const got = filterHand(mma, C4M, { kicks: 1, kne: 1 });
  assert.equal(got.length, 37); assert.deepEqual(got, ['lowk', 'bodyk', 'knee', 'shot', 'tie', 'pummel', 'trip', 'out', 'pull', 'pass', 'tsub', 'rise', 'frame', 'sweep', 'gsub', 'esc', 'squeeze', 'mnt', 'tback', 'rguard', 'bridge', 'turtle', 'turnin', 'sitg', 'rnc', 'fchoke', 'kim', 'kob', 'atri', 'grips', 'pushk', 'swap', 'headk', 'teep', 'hknee', 'elbow', 'upk']);
  assert.ok(!got.includes('jab') && !got.includes('gpunch')); });

// strip cards kept: a card already put into the strip stays visible whatever the filter
t('strip cards kept: the page rule keeps the strip card in the hand (filterHandShown)', () => {
  assert.deepEqual(filterHandShown(kick, C4, { body: 1 }, ['jab']), ['bjab', 'bcross', 'bodyk', 'teep', 'knee', 'jab']);
  assert.ok(filterHandShown(kick, C4, { head: 1 }, ['bjab']).includes('bjab'));
  assert.ok(filterHandShown(mma, C4M, { head: 1 }, ['shot']).includes('shot')); });
t('strip cards kept: the plain filter drops the strip card from the hand - the strip itself is outside the hand', () => {
  assert.ok(!filterHand(kick, C4, { body: 1 }).includes('jab'));
  assert.ok(!filterHand(kick, C4, { head: 1 }).includes('bjab')); });

console.log(`KICKFILTER1_TEST ${n} passed`);
