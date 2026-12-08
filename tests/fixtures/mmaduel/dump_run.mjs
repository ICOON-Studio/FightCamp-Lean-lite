// MMAPORT4 (S607): dump the Gauntlet's run rules (proto/mmaduel/engine/run/run.mjs + run_rules.json) as fixtures for the GDScript
// port (scripts/rules/mmaduel/MDRun.gd, tests/mmaduel_run_match_test.gd). The content is the page's LIVE set (rules v14 + the owner's
// rulings), as the Gauntlet plays it. The cases are DECKPICK1's check_run ones (offers on growing decks, loss offers with an answer,
// removal prices, deck bounds, boosters, the ladder, the library / playable lists) + whole runs played by bots (LOOKAHEAD both seats,
// a picker at each stop: GREEDY / THIN / RANDOM), with every bout's full event log.
// node tests/fixtures/mmaduel/dump_run.mjs [--out tests/fixtures/mmaduel] [--runs 2]
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadSet } from '../../../proto/mmaduel/engine/dump/dump_bots.mjs';
import { createMatch } from '../../../proto/mmaduel/engine/v12/state.mjs';
import { hashSeed } from '../../../proto/mmaduel/engine/rng.mjs';
import * as R from '../../../proto/mmaduel/engine/run/run.mjs';
import { makePicker } from '../../../proto/mmaduel/engine/run/pickers.mjs';
import { playRun } from '../../../proto/mmaduel/engine/run/play_run.mjs';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const OUT = opt('out', 'tests/fixtures/mmaduel');
const RUNS = +opt('runs', 2);
const RRtxt = readFileSync(new URL('../../../proto/mmaduel/engine/run/run_rules.json', import.meta.url), 'utf8');
const RR = JSON.parse(RRtxt);
const W = JSON.parse(readFileSync(new URL('../../../proto/mmaduel/engine/run/worth_v14.json', import.meta.url), 'utf8')).worth;
const { C } = loadSet('v14');
const K = RR.rules, F = R.FIGHTERS;
const pub = (o) => ({ no: o.no, cards: o.cards, pity: o.pity, answer: o.answer, beatBy: o.beatBy, lost: o.lost, full: o.full });

function offers(fid, seeds, each, lost) {
  const out = [];
  for (let s = 0; s < seeds; s++) {
    const run = R.newRun(C, RR, fid, hashSeed('chk', fid, s)), seq = [];
    for (let i = 0; i < each; i++) {
      const ctx = lost ? { lost: true, beatBy: ['HIGH_PUNCH', 'BODY_KICK', 'TAKEDOWN', 'GROUND_STRIKE'][i % 4] } : {};
      const o = R.makeOffer(C, RR, run, ctx);
      const took = o.cards.length && run.deck.length < K.deckMax ? o.cards[0] : null;
      const err = R.takeOffer(C, RR, run, o, took);
      seq.push({ ctx, offer: pub(o), took, err, deck: run.deck.slice(), cash: run.cash });
    }
    out.push({ seed: run.seed, seq });
  }
  return out;
}
const fx = { about: 'MMAPORT4: run.mjs cases for MDRun.gd (content: rules v14 + rulings, the page LIVE set)', rules_file: 'mmaduel_rules_v14.json', rulings: 'mmaduel_rulings.json', run_rules: 'mmaduel_run_rules.json' };
fx.library = Object.fromEntries(F.map((f) => [f, R.library(C, RR, f)]));
fx.offerable = Object.fromEntries(F.map((f) => [f, R.offerable(C, RR, R.newRun(C, RR, f, 1))]));
fx.playable = F.map((f) => ({ fid: f, deck: RR.starter[f], ids: Object.keys(C.cards).filter((id) => !C.cards[id].basic), ok: Object.keys(C.cards).filter((id) => !C.cards[id].basic).map((id) => R.playable(C, f, RR.starter[f], id)) }));
fx.offers = Object.fromEntries(F.map((f) => [f, offers(f, 30, 8, false)]));
fx.loss = Object.fromEntries(F.map((f) => [f, offers(f, 10, 6, true)]));
fx.ladder = Object.fromEntries(F.map((f) => [f, Array.from({ length: K.bouts }, (_, i) => R.opponent(R.newRun(C, RR, f, 1), RR, i))]));
{ // R5: removal prices
  const run = R.newRun(C, RR, F[1], 77); run.cash = 10000; run.deck = C.decks[F[1]].slice();
  const steps = [];
  for (let i = 0; i < 4; i++) {
    const o = R.makeOffer(C, RR, run, {}), price = R.removePrice(RR, run), id = run.deck[0];
    const err = R.removeCard(RR, run, id, o), cash = run.cash, err2 = R.removeCard(RR, run, run.deck[0], o);
    R.takeOffer(C, RR, run, o, null);
    steps.push({ price, id, err, cash, err2, deck: run.deck.slice(), after: run.cash });
  }
  const poor = R.newRun(C, RR, F[1], 78); poor.cash = K.removeBase - 1;
  const thin = R.newRun(C, RR, F[1], 79); thin.cash = 1e6; thin.deck = thin.deck.slice(0, K.deckMin);
  fx.remove = { steps, poor: R.removeCard(RR, poor, poor.deck[0]), thin: R.removeCard(RR, thin, thin.deck[0]), missing: R.removeCard(RR, R.newRun(C, RR, F[0], 3), 'armbar') };
}
{ // R6: deck bounds
  const run = R.newRun(C, RR, F[2], 5);
  while (run.deck.length < K.deckMax) run.deck.push(R.library(C, RR, F[2]).find((id) => R.count(run.deck)[id] == null) || 'jab');
  const filled = run.deck.slice();
  const o = R.makeOffer(C, RR, run, {}), err = R.takeOffer(C, RR, run, o, o.cards[0]), skip = R.takeOffer(C, RR, run, o, null), closed = R.takeOffer(C, RR, run, o, null);
  const r2 = R.newRun(C, RR, F[2], 6), o2 = R.makeOffer(C, RR, r2, {});
  const notOff = R.takeOffer(C, RR, r2, o2, 'basic_cover'), ok2 = R.takeOffer(C, RR, r2, o2, o2.cards[1]), again = R.takeOffer(C, RR, r2, o2, o2.cards[0]);
  fx.bounds = { filled, offer: pub(o), err, skip, closed, cash: run.cash, offer2: pub(o2), notOff, ok2, again, deck2: r2.deck.slice() };
}
{ // R8: boosters
  const cases = [{ health: 2, breath: 1, reads: 1 }, { health: 3, breath: 4, reads: 3 }, { health: 0, breath: 0, reads: 0 }];
  fx.boosters = cases.map((b, i) => { const st = createMatch(C, F[i], F[(i + 1) % 4], 9 + i, {}); const pre = st.f.map((f) => [f.head, f.body, f.legs, f.legsMax, f.sta, f.reads]); R.applyBoosters(st, 1, b); return { a: F[i], b: F[(i + 1) % 4], seed: 9 + i, boosters: b, pre, post: st.f.map((f) => [f.head, f.body, f.legs, f.legsMax, f.sta, f.reads]) }; });
}
// whole runs played by bots
const PK = ['GREEDY', 'THIN', 'RANDOM'];
fx.runs = [];
let n = 0;
for (const f of F) for (let k = 0; k < RUNS; k++) {
  const picker = PK[(n++) % PK.length], seed = hashSeed('mmaport4', f, k);
  const bouts = [];
  // play_run.mjs's loop, with each bout's log kept (playRun keeps none)
  const run = R.newRun(C, RR, f, seed), P = makePicker(picker, W, seed);
  for (let i = 0; i < K.bouts; i++) {
    const opp = R.opponent(run, RR), bs = R.boutSeed(run);
    const { makeLookahead } = await import('../../../proto/mmaduel/engine/v12/bots.mjs');
    const st = R.runBout(C, run, opp, makeLookahead(hashSeed(bs, 'a')), makeLookahead(hashSeed(bs, 'b')), bs, false);
    const won = st.over.winner === 0, beat = won ? null : R.beatBy(st, 0);
    R.recordBout(run, RR, won, { opp: opp.fid, name: opp.name, method: st.over.method, deck: run.deck.length });
    const b = { i, opp, seed: bs, deck: run.deck.slice(), log: st.log, over: st.over, beatBy: beat };
    if (i < K.bouts - 1) {
      const offer = R.makeOffer(C, RR, run, { lost: !won, beatBy: beat });
      const rm = P.remove(C, RR, run, offer); let removed = null;
      if (rm && !R.removeCard(RR, run, rm, offer)) removed = rm;
      const id = P.pick(C, RR, run, offer), err = R.takeOffer(C, RR, run, offer, id);
      if (err) throw new Error(err);
      Object.assign(b, { offer: pub(offer), removed, took: id, cash: run.cash });
    }
    bouts.push(b);
  }
  const check = playRun(C, RR, f, seed, makePicker(picker, W, seed));
  if (JSON.stringify([check.results, check.picks, check.deck, check.cash]) !== JSON.stringify([run.results, run.picks, run.deck, run.cash])) throw new Error('dump loop differs from playRun');
  fx.runs.push({ fid: f, seed, picker, bouts, end: { results: run.results, picks: run.picks, deck: run.deck, cash: run.cash, wins: run.wins, removes: run.removes, added: run.added, removed: run.removed } });
  console.log(f, picker, 'wins', run.wins, 'deck', run.deck.length, 'cash', run.cash);
}
fx.worth = W;
writeFileSync(join(OUT, 'run_v14.json'), JSON.stringify(fx) + '\n');
console.log('MMAPORT4 RUN DUMP: ' + fx.runs.length + ' runs, ' + fx.runs.reduce((a, r) => a + r.bouts.length, 0) + ' bouts, ' + fx.runs.reduce((a, r) => a + r.bouts.reduce((x, b) => x + b.log.length, 0), 0) + ' log lines');
