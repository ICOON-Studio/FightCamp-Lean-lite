// DECKPICK1: a whole run played by bots - LOOKAHEAD fights every bout (v14, both seats), a picker plays each reward stop.
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import * as R from './run.mjs';

// one whole run: 8 bouts, a reward stop after each (removal first, then the pick)
export function playRun(C, RR, fid, seed, picker, { log = null, noLog = true } = {}) {
  const run = R.newRun(C, RR, fid, seed);
  for (let i = 0; i < RR.rules.bouts; i++) {
    const opp = R.opponent(run, RR), bs = R.boutSeed(run);
    const st = R.runBout(C, run, opp, makeLookahead(hashSeed(bs, 'a')), makeLookahead(hashSeed(bs, 'b')), bs, false);
    const won = st.over.winner === 0, beat = won ? null : R.beatBy(st, 0);
    R.recordBout(run, RR, won, { opp: opp.fid, name: opp.name, method: st.over.method, deck: run.deck.length });
    if (i === RR.rules.bouts - 1) break;
    const offer = R.makeOffer(C, RR, run, { lost: !won, beatBy: beat });
    const rm = picker.remove(C, RR, run, offer); let removed = null;
    if (rm && !R.removeCard(RR, run, rm, offer)) removed = rm;
    const id = picker.pick(C, RR, run, offer), err = R.takeOffer(C, RR, run, offer, id);
    if (err) throw new Error(err);
    if (log) log(i + 1 + ' ' + (won ? 'WON ' : 'LOST') + ' v ' + opp.name + ' (' + opp.fid + ' +' + JSON.stringify(opp.boosters) + ') ' + st.over.method
      + ' | offer ' + offer.no + (offer.pity ? ' PITY' : '') + (offer.answer ? ' ANSWER(' + beat + ')' : '') + ': ' + offer.cards.join(', ')
      + ' -> ' + (id || 'skip') + (removed ? ' | removed ' + removed : '') + ' | deck ' + run.deck.length + ' cash $' + run.cash);
  }
  return run;
}
