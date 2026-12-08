// RULECHECK1 checks 4 and 6: the second answer (only after a Read, at most once a turn of his, never chained), a Read against a
// feint (always the same way, logged), and determinism (same seed = same log; the recorded commands replay it; the page's
// Duel gives the same log as the engine). Bots: LOOKAHEAD, RANDOM and a HAMMER that Reads and answers everything it may.
import { runMatch, defaultDiscard } from '../v12/turn.mjs';
import { makeLookahead, makeRandom } from '../v12/bots.mjs';
import { Duel } from '../../web/duel.mjs';
import { pairing, seedOf, hashSeed, makeRng, findings } from './load.mjs';

// the greediest defender there is: Reads the card coming up (and, when it can, the next one) and answers every attack
export function makeHammer(seed) {
  const rnd = makeRandom(seed), r = makeRng(hashSeed(seed, 'h'));
  return {
    name: 'HAMMER', commit: rnd.commit,
    read(st, d, k) {
      const j = st.plan.cards.findIndex((x, i) => i >= k && !x.revealed);
      return j < 0 || r.int(4) === 0 ? null : st.plan.cards[j].start;
    },
    react: (st, d, k, opts) => opts[r.int(opts.length)],
  };
}
const botFor = (i, s, seed) => {
  const kind = (i + s) % 5;
  return kind < 2 ? makeHammer(seed) : kind === 2 ? makeRandom(seed) : makeLookahead(seed);
};
export function play(C, i, tag = 'ans', mk = botFor, opts = {}) {
  const [fa, fb] = pairing(i), seed = seedOf(tag, i);
  return runMatch(C, fa, fb, mk(i, 0, hashSeed(seed, 'a')), mk(i, 1, hashSeed(seed, 'b')), seed, { record: true, ...opts });
}
// one attacker turn at a time: START .. next START
export function turns(log) {
  const out = [];
  for (const e of log) { if (e.t === 'START') out.push([]); if (out.length) out[out.length - 1].push(e); }
  return out;
}

export function checkAnswers(C, { bouts = 600 } = {}) {
  const out = findings();
  const n = { turns: 0, first: 0, second: 0, reads: 0, feintRead: 0, feintBit: 0, feintLeft: 0 };
  for (let i = 0; i < bouts; i++) {
    const { st } = play(C, i);
    for (const T of turns(st.log)) {
      n.turns++;
      const d = 1 - T[0].p;
      let reads = 0, answers = 0;
      const readK = new Set();
      T.forEach((e, x) => {
        if (e.t === 'READ' && e.p === d) {
          reads++; n.reads++; readK.add(e.k);
          if (!e.card) out.add('a Read is logged without the card', 'slot ' + e.k, 'log', i);
        }
        if (e.t === 'REACT') {
          if (e.p !== d) out.add('the attacker answered on his own turn', e.card, 'log', i);
          answers++;
          if (answers === 1) n.first++;
          if (answers === 2) { n.second++; if (!reads) out.add('a second answer without a Read this turn', e.card + ' vs ' + e.vs, 'log', i); }
          if (answers === 3) out.add('a third answer in one turn of his (chained)', e.card + ' vs ' + e.vs, 'log', i);
        }
        if (e.t === 'SLOT' && C.cards[e.card].kind === 'FEINT' && readK.has(e.k)) {
          n.feintRead++;
          const rest = T.slice(x + 1), end = rest.findIndex((z) => z.t === 'SLOT' || z.t === 'FIZZLE' || z.t === 'END' || z.t === 'OVER');
          const here = rest.slice(0, end < 0 ? rest.length : end);
          const rx = here.some((z) => z.t === 'REACT'), bait = here.some((z) => z.t === 'BAITED');
          const hit = here.some((z) => z.t === 'DMG' || z.t === 'CONTEST');
          if (rx !== bait) out.add('a Read feint does not resolve the one way (answered = bitten, left = nothing)', e.card + (rx ? ' answered, not BAITED' : ' BAITED with no answer'), 'log', i);
          if (hit) out.add('a Read feint rolled a contest or did damage', e.card, 'log', i);
          if (rx) n.feintBit++; else n.feintLeft++;
        }
      });
    }
  }
  return { found: out.list(), n, summary: 'second answer: ' + bouts + ' bouts, ' + n.turns + ' turns, ' + n.first + ' first answers, ' + n.second + ' second, ' + n.reads + ' Reads; Read feints ' + n.feintRead + ' (answered ' + n.feintBit + ', left ' + n.feintLeft + ')' };
}

export function checkDeterminism(C, { bouts = 60, mk = botFor } = {}) {
  const out = findings();
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  let duels = 0;
  for (let i = 0; i < bouts; i++) {
    const a = play(C, i, 'det', mk), b = play(C, i, 'det', mk);
    if (!eq(a.st.log, b.st.log)) out.add('the same seed gives another bout', 'bout ' + i, 'two runs', i);
    const [fa, fb] = pairing(i), seed = seedOf('det', i);
    try {
      const rep = runMatch(C, fa, fb, null, null, seed, { replay: a.cmds }).st;
      if (!eq(a.st.log, rep.log)) out.add('the recorded commands replay another bout', 'bout ' + i, 'replay', i);
    } catch (e) { out.add('the recorded commands do not replay', 'bout ' + i, e.message.slice(0, 80), i); }
    if (i % 4 === 0) { // the page's own loop, both seats answered by the same bots
      duels++;
      const duel = new Duel(C, { fa, fb, seed, human: 0, makeBot: () => mk(i, 1, hashSeed(seed, 'b')) });
      const hb = mk(i, 0, hashSeed(seed, 'a'));
      let q = duel.run();
      while (q) q = duel.answer(q.t === 'commit' ? hb.commit(q.st, q.pi) : q.t === 'read' ? hb.read(q.st, q.pi, q.k) : q.t === 'react' ? hb.react(q.st, q.pi, q.k, q.opts) : defaultDiscard(q.st, q.pi));
      if (!eq(a.st.log, duel.log)) out.add('the page plays another bout than the engine', 'bout ' + i, 'Duel v runMatch', i);
    }
  }
  return { found: out.list(), summary: 'determinism: ' + bouts + ' bouts run twice + replayed, ' + duels + ' through the page loop' };
}
