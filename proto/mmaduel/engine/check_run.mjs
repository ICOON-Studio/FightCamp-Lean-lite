// DECKPICK1 checks: the run rules (engine/run/run.mjs + run_rules.json) - offers only cards the fighter's style can play,
// pity every 3rd offer, the removal price steps, the deck bounds, the loss offer's answer, the boosters, a bout of a run is the
// engine's own bout (no rule added), a run is reproducible from its seed.  node proto/mmaduel/engine/check_run.mjs -> DECKPICK1 CHECK: x/y
import { readFileSync } from 'node:fs';
import { loadV14 } from './v14/content14.mjs';
import { runMatch } from './v12/turn.mjs';
import { createMatch } from './v12/state.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { hashSeed } from './rng.mjs';
import * as R from './run/run.mjs';
import { makePicker } from './run/pickers.mjs';
import { playRun } from './run/play_run.mjs';

const RR = JSON.parse(readFileSync(new URL('./run/run_rules.json', import.meta.url), 'utf8'));
const W = JSON.parse(readFileSync(new URL('./run/worth_v14.json', import.meta.url), 'utf8')).worth;
const C = loadV14(), K = RR.rules, F = R.FIGHTERS;
const results = [];
const T = (id, name, fn) => { let ok, msg = ''; try { const r = fn(); ok = r === true || (r && r.ok); msg = r && r.msg ? r.msg : ''; } catch (e) { ok = false; msg = 'threw ' + e.message; } results.push([id, name, ok, msg]); };
// many offers on growing decks: every fighter, 30 seeds, 8 offers each, the first offered card taken each time
function offers(fid, seeds = 30, each = 8, lost = false) {
  const out = [];
  for (let s = 0; s < seeds; s++) {
    const run = R.newRun(C, RR, fid, hashSeed('chk', fid, s));
    for (let i = 0; i < each; i++) {
      const deck = run.deck.slice(), o = R.makeOffer(C, RR, run, lost ? { lost: true, beatBy: ['HIGH_PUNCH', 'BODY_KICK', 'TAKEDOWN', 'GROUND_STRIKE'][i % 4] } : {});
      out.push({ o, deck });
      if (o.cards.length && run.deck.length < K.deckMax) R.takeOffer(C, RR, run, o, o.cards[0]); else R.takeOffer(C, RR, run, o, null);
    }
  }
  return out;
}
const ALL = Object.fromEntries(F.map((f) => [f, offers(f)]));

T('R1', 'every rule key is described once in keys; the starter decks sit inside the deck bounds and hold only cards of the content', () => {
  const und = Object.keys(K).filter((k) => !RR.keys[k]).concat(['starter', 'library', 'ladder', 'notOffered'].filter((k) => !RR.keys[k]));
  const bad = F.filter((f) => { const d = RR.starter[f]; return !d || d.length < K.deckMin || d.length > K.deckMax || d.some((id) => !C.cards[id] || C.cards[id].basic); });
  return { ok: !und.length && !bad.length && RR.ladder.length === K.bouts, msg: und.concat(bad).join(',') };
});
T('R2', "offers only cards the fighter's style can play: in his art's library (shared + his own), never a basic, never a card listed not offered, playable from a position he can reach, below the copy cap", () => {
  let n = 0; const bad = [];
  for (const f of F) {
    const lib = new Set(R.library(C, RR, f));
    for (const { o, deck } of ALL[f]) for (const id of o.cards) {
      n++;
      const c = C.cards[id], copies = deck.filter((x) => x === id).length;
      if (!lib.has(id) || c.basic || (RR.notOffered || {})[id] || !R.playable(C, f, deck, id) || copies >= K.copiesMax) bad.push(f + ':' + id);
    }
  }
  return { ok: n > 500 && !bad.length, msg: n + ' cards offered, ' + bad.length + ' bad ' + bad.slice(0, 4).join(',') };
});
T('R3', 'the playable rule reads the board: a ground strike from the top is not playable for the boxer (no way to the top in his deck or theirs), it is for the wrestler; another style\'s own card is never in his library', () => {
  const box = R.playable(C, F[0], RR.starter[F[0]], 'ground_pound'), wr = R.playable(C, F[2], RR.starter[F[2]], 'ground_pound');
  const libB = R.library(C, RR, F[0]), libK = R.library(C, RR, F[1]);
  return { ok: !box && wr && !libB.includes('armbar') && !libB.includes('low_kick') && libK.includes('low_kick') && !libK.includes('triangle_choke'), msg: 'boxer ground pound ' + box + ', wrestler ' + wr };
});
T('R4', 'pity: every offer number divisible by pityEvery shows at least one rare; other offers follow the rarity weights (rares rarer)', () => {
  let pity = 0, miss = 0, other = 0, rareOther = 0;
  for (const f of F) for (const { o } of ALL[f]) {
    const rare = o.cards.some((id) => C.cards[id].rarity === 'RARE');
    if (o.no % K.pityEvery === 0) { pity++; if (!rare || !o.pity) miss++; } else { other++; if (rare) rareOther++; if (o.pity) miss++; }
  }
  return { ok: pity > 100 && miss === 0 && rareOther / other < 0.5, msg: pity + ' pity offers, ' + miss + ' wrong; rare in ' + (100 * rareOther / other).toFixed(0) + '% of the others' };
});
T('R5', 'removal: the price is removeBase, then + removeStep each time, the money comes off, one cut a stop, never below deckMin, never without the money', () => {
  const run = R.newRun(C, RR, F[1], 77); run.cash = 10000; run.deck = C.decks[F[1]].slice(); // 22 cards: room for 4 cuts
  const prices = [], cash = [];
  for (let i = 0; i < 4; i++) { const o = R.makeOffer(C, RR, run, {}); prices.push(R.removePrice(RR, run)); const before = run.cash; const err = R.removeCard(RR, run, run.deck[0], o); cash.push(before - run.cash); if (err) return { ok: false, msg: err }; if (!R.removeCard(RR, run, run.deck[0], o)) return { ok: false, msg: 'two cuts in one stop' }; R.takeOffer(C, RR, run, o, null); }
  const exp = [0, 1, 2, 3].map((i) => K.removeBase + K.removeStep * i);
  const poor = R.newRun(C, RR, F[1], 78); poor.cash = K.removeBase - 1;
  const thin = R.newRun(C, RR, F[1], 79); thin.cash = 1e6; thin.deck = thin.deck.slice(0, K.deckMin);
  return { ok: JSON.stringify(prices) === JSON.stringify(exp) && JSON.stringify(cash) === JSON.stringify(exp) && !!R.removeCard(RR, poor, poor.deck[0]) && poor.deck.length === RR.starter[F[1]].length && !!R.removeCard(RR, thin, thin.deck[0]) && thin.deck.length === K.deckMin,
    msg: 'prices ' + prices.join(',') };
});
T('R6', 'deck bounds: a pick is refused at deckMax (skip still works), the offer says the deck is full; a taken card goes in once; a card not offered is refused', () => {
  const run = R.newRun(C, RR, F[2], 5);
  while (run.deck.length < K.deckMax) run.deck.push(R.library(C, RR, F[2]).find((id) => R.count(run.deck)[id] == null) || 'jab');
  const o = R.makeOffer(C, RR, run, {}), err = R.takeOffer(C, RR, run, o, o.cards[0]), cash = run.cash, skip = R.takeOffer(C, RR, run, o, null);
  const r2 = R.newRun(C, RR, F[2], 6), o2 = R.makeOffer(C, RR, r2, {}), n0 = r2.deck.length;
  const notOff = R.takeOffer(C, RR, r2, o2, 'basic_cover'), ok2 = R.takeOffer(C, RR, r2, o2, o2.cards[1]), again = R.takeOffer(C, RR, r2, o2, o2.cards[0]);
  return { ok: !!err && o.full && run.deck.length === K.deckMax && skip === null && run.cash === cash + K.skipCash && !!notOff && ok2 === null && r2.deck.length === n0 + 1 && !!again, msg: err };
});
T('R7', 'after a loss: lossOfferSize cards, one of them a reaction that answers the family that beat him (when his library has one)', () => {
  let n = 0, ans = 0, bad = 0;
  for (const f of F) for (const { o } of offers(f, 10, 6, true)) {
    n++; if (o.cards.length !== K.lossOfferSize) bad++;
    if (o.answer) { ans++; const c = C.cards[o.answer]; if (c.kind !== 'REACTION' || !c.response_tags.includes(o.beatBy) || !o.cards.includes(o.answer)) bad++; }
  }
  return { ok: bad === 0 && ans > n * 0.5, msg: n + ' loss offers, ' + ans + ' with an answer, ' + bad + ' wrong' };
});
T('R8', "the boosters: + health on his three zones, + starting breath to the cap, + Reads to the cap, on his side only", () => {
  const st = createMatch(C, F[0], F[1], 9, {}), a = JSON.parse(JSON.stringify(st.f.map((f) => [f.head, f.body, f.legs, f.sta, f.reads])));
  R.applyBoosters(st, 1, { health: 2, breath: 1, reads: 1 });
  const b = st.f.map((f) => [f.head, f.body, f.legs, f.sta, f.reads]);
  const R0 = st.rules;
  return { ok: JSON.stringify(a[0]) === JSON.stringify(b[0]) && b[1][0] === a[1][0] + 2 && b[1][1] === a[1][1] + 2 && b[1][2] === a[1][2] + 2 && b[1][3] === Math.min(R0.maxSta, a[1][3] + 1) && b[1][4] === Math.min(R0.readsMax, a[1][4] + 1), msg: JSON.stringify(b) };
});
T('R9', 'a bout of a run is the engine bout: with his stock deck and no boosters, runBout gives the same event log as v12 runMatch (the run adds no rule)', () => {
  let same = 0;
  for (let i = 0; i < 4; i++) {
    const run = R.newRun(C, RR, F[i], 100 + i); run.deck = C.decks[F[i]].slice();
    const opp = { fid: F[(i + 1) % 4], boosters: {} }, bs = hashSeed('r9', i);
    const a = R.runBout(C, run, opp, makeLookahead(hashSeed(bs, 'a')), makeLookahead(hashSeed(bs, 'b')), bs).log;
    const b = runMatch(C, F[i], opp.fid, makeLookahead(hashSeed(bs, 'a')), makeLookahead(hashSeed(bs, 'b')), bs, {}).st.log;
    if (JSON.stringify(a) === JSON.stringify(b)) same++;
  }
  return { ok: same === 4, msg: same + '/4 logs equal' };
});
T('R10', 'a run is reproducible from its seed: the same seed and picker give the same bouts, offers, picks and deck; another seed does not', () => {
  const f = (seed) => { const r = playRun(C, RR, F[3], seed, makePicker('GREEDY', W, seed)); return JSON.stringify([r.results, r.picks, r.deck, r.cash]); };
  const a = f(4242), b = f(4242), c = f(4243);
  return { ok: a === b && a !== c, msg: a.length + ' chars' };
});
T('R11', 'the ladder: 8 opponents, never his own style, boosters never fall from one bout to the next', () => {
  let ok = true;
  for (const f of F) { const run = R.newRun(C, RR, f, 1); let prev = null; for (let i = 0; i < K.bouts; i++) { const o = R.opponent(run, RR, i); if (o.fid === f) ok = false; const s = o.boosters.health + o.boosters.breath + o.boosters.reads; if (prev != null && s < prev) ok = false; prev = s; } }
  return ok;
});

let pass = 0;
for (const [id, name, ok, msg] of results) { if (ok) pass++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (msg ? '  [' + msg + ']' : '')); }
console.log('DECKPICK1 CHECK: ' + pass + '/' + results.length);
process.exitCode = pass === results.length ? 0 : 1;
