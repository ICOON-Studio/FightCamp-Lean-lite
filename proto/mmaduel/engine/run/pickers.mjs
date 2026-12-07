// DECKPICK1 pickers: how a bot plays the reward stop. GREEDY takes the card the bots use most (worth = plays a copy makes in a
// bout, measured by measure.mjs worth -> worth_v14.json; a second copy is worth less); RANDOM takes any offered card; NEVER
// skips every pick; THIN removes its least-used card whenever it can pay and takes a card only if it beats that card.
import { count, canRemove } from './run.mjs';
import { makeRng, hashSeed } from '../rng.mjs';

const COPY = 0.5; // a second copy is worth half the first (diminishing returns)
export function value(W, run, id) { const w = (W[run.fid] || {})[id] ?? 0; return w * Math.pow(COPY, count(run.deck)[id] || 0); }
const worst = (W, run) => {
  let best = null, bv = Infinity;
  for (const id of new Set(run.deck)) { const v = (W[run.fid] || {})[id] ?? 0; if (v < bv) { bv = v; best = id; } }
  return { id: best, v: bv };
};
export function makePicker(kind, W, seed = 1) {
  const rng = makeRng(hashSeed(seed, 'picker', kind));
  const full = (RR, run) => run.deck.length >= RR.rules.deckMax;
  const bestOf = (run, offer) => offer.cards.map((id) => [id, value(W, run, id)]).sort((a, b) => b[1] - a[1])[0] || [null, -1];
  switch (kind) {
    case 'NEVER': return { name: kind, pick: () => null, remove: () => null };
    case 'RANDOM': return { name: kind, pick: (C, RR, run, offer) => (full(RR, run) || !offer.cards.length ? null : offer.cards[rng.int(offer.cards.length)]), remove: () => null };
    case 'GREEDY': return { name: kind, pick: (C, RR, run, offer) => { const [id, v] = bestOf(run, offer); return full(RR, run) || v <= 0 ? null : id; }, remove: () => null };
    case 'THIN': return {
      name: kind,
      remove: (C, RR, run, offer) => (canRemove(RR, run, offer) ? null : worst(W, run).id),
      pick: (C, RR, run, offer) => { const [id, v] = bestOf(run, offer); return !full(RR, run) && v > worst(W, run).v ? id : null; },
    };
  }
  throw new Error('unknown picker ' + kind);
}
export const PICKERS = ['GREEDY', 'RANDOM', 'NEVER', 'THIN'];
