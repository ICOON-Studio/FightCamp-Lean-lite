// DECKPICK1: a RUN of bouts for one fighter (Puncher's Chance). Pure, browser-safe (no node imports): the page and the
// node tools share it. After each bout a reward stop: pick 1 of 3 cards (1 of 2 after a loss, one answering what beat you)
// or skip for money; every pityEvery-th offer shows a rare; paid removal at a rising price; deck size deckMin..deckMax.
// Every number is in run_rules.json (rules), every library is data; the bout itself is the v14 engine loop unchanged.
import { createMatch } from '../v12/state.mjs';
import { playActivation, advance } from '../v12/turn.mjs';
import { hashSeed, makeRng } from '../rng.mjs';

export const FIGHTERS = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const MIRROR = (p) => (p.endsWith('_TOP') ? p.slice(0, -4) + '_BOTTOM' : p.endsWith('_BOTTOM') ? p.slice(0, -7) + '_TOP' : p === 'KNOCKED_DOWN' ? 'OVER_DOWNED' : p === 'OVER_DOWNED' ? 'KNOCKED_DOWN' : p);
const dests = (c) => {
  const out = [];
  for (const d of [c.destination_position_on_success, c.destination_position_on_failure]) {
    if (!d || d === 'no_change') continue;
    if (typeof d === 'object') for (const [from, to] of Object.entries(d)) out.push([from, to]); else out.push([null, d]);
  }
  return out;
};

export const artOf = (C, fid) => C.fighters[fid].art;
export const opponentsOf = (fid) => FIGHTERS.filter((f) => f !== fid);

// Positions fighter-relative that the fighter can ever stand in, given his own cards + the basics and what his opponents'
// cards (the other three fighters' decks) can do to him. A KO, knockdown or the bell can always put anyone STANDING / down.
export function reach(C, ids, oppIds = []) {
  const R = new Set(['STANDING', 'CLINCH', 'KNOCKED_DOWN', 'OVER_DOWNED']);
  const mine = ids.concat(C.basics).map((id) => C.cards[id]), his = oppIds.concat(C.basics).map((id) => C.cards[id]);
  for (let grew = true; grew;) {
    grew = false;
    const add = (p) => { if (p && !R.has(p)) { R.add(p); grew = true; } };
    for (const c of mine) for (const [from, to] of dests(c)) if (from ? R.has(from) : c.source_positions.some((p) => R.has(p))) add(to);
    for (const c of his) for (const [from, to] of dests(c)) if (from ? R.has(MIRROR(from)) : c.source_positions.some((p) => R.has(MIRROR(p)))) add(MIRROR(to));
  }
  return R;
}
const oppPool = (C, fid) => opponentsOf(fid).flatMap((f) => C.decks[f]);
// a card is playable for this fighter when one of its source positions is reachable with his deck + the card itself
export function playable(C, fid, deck, id) { const R = reach(C, deck.concat([id]), oppPool(C, fid)); return C.cards[id].source_positions.some((p) => R.has(p)); }

// The cards this fighter's style can be offered: the art's library + cards carrying this art, never a basic, never another art's.
export function library(C, RR, fid) {
  const art = artOf(C, fid), set = new Set((RR.library.shared || []).concat(RR.library[art] || []));
  for (const c of Object.values(C.cards)) if (c.art === art) set.add(c.id);
  return [...set].filter((id) => C.cards[id] && !C.cards[id].basic && !(RR.notOffered || {})[id] && (!C.cards[id].art || C.cards[id].art === art));
}
// what can be offered right now: the library, minus cards at the copy cap, minus cards he could never play
export function offerable(C, RR, run) {
  const n = count(run.deck);
  return library(C, RR, run.fid).filter((id) => (n[id] || 0) < RR.rules.copiesMax && playable(C, run.fid, run.deck, id));
}
export const count = (deck) => deck.reduce((o, id) => ((o[id] = (o[id] || 0) + 1), o), {});

export function newRun(C, RR, fid, seed) {
  return { fid, seed: seed >>> 0, deck: ((RR.starter || {})[fid] || C.decks[fid]).slice(), cash: RR.rules.startCash, removes: 0, bout: 0, offers: 0, wins: 0, results: [], picks: [], removed: [], added: [] };
}
// bout i (0-based) of the ladder: who, which fighter, the shown boosters
export function opponent(run, RR, i = run.bout) {
  const L = RR.ladder[i % RR.ladder.length];
  return { name: L.name, fid: opponentsOf(run.fid)[L.slot % 3], boosters: { health: 0, breath: 0, reads: 0, ...L.boosters }, index: i,
    nickname: L.nickname || '', country: L.country || '', intro: L.intro || '' };   // S610: shown on the tale of the tape only
}
export function applyBoosters(st, side, b) {
  const f = st.f[side], R = st.rules;
  if (b.health) { f.head += b.health; f.body += b.health; f.legs += b.health; f.legsMax += b.health; }
  if (b.breath) f.sta = Math.min(R.maxSta, f.sta + b.breath);
  if (b.reads) f.reads = Math.min(R.readsMax, f.reads + b.reads);
}
// the content a bout of this run plays: the engine content with the run fighter's deck in place of his stock deck
export function boutContent(C, run) { return { ...C, decks: { ...C.decks, [run.fid]: run.deck.slice() } }; }
export const boutSeed = (run, i = run.bout) => hashSeed(run.seed, 'bout', i);
// one bout on the engine's own loop (v12/turn runMatch's), with the opponent's boosters put on before the first turn
export function runBout(C, run, opp, ctlYou, ctlHim, seed = boutSeed(run), noLog = false) {
  const st = createMatch(boutContent(C, run), run.fid, opp.fid, seed, {});
  applyBoosters(st, 1, opp.boosters);
  if (noLog) st.log = null;
  const ctl = [ctlYou, ctlHim];
  while (!st.over) { playActivation(st, ctl); if (!st.over) advance(st); }
  return st;
}
// What beat you: the attack family that did the most damage to fighter me (read from the log: SLOT says which card, DMG how much).
export function beatBy(st, me) {
  if (!st.log) return null;
  const by = {}; let cur = null;
  for (const e of st.log) {
    if (e.t === 'SLOT') cur = e.p === 1 - me ? e.card : null;
    if (e.t === 'DMG' && e.p === 1 - me && e.d > 0 && cur) {
      const c = st.C[cur], af = c.attack_family, fam = af && typeof af === 'object' ? af[e.z] : af;
      if (fam) by[fam] = (by[fam] || 0) + e.d;
    }
  }
  const top = Object.entries(by).sort((a, b) => b[1] - a[1])[0];
  return top ? top[0] : null;
}
// after the bout: purse, the result kept
export function recordBout(run, RR, won, extra = {}) {
  run.results.push({ i: run.bout, won: !!won, ...extra });
  if (won) run.wins++;
  run.cash += won ? RR.rules.purseWin : RR.rules.purseLoss;
  run.bout++;
}
// The offer at this stop. Reproducible from the run seed and the offer number. ctx: { lost, beatBy }.
export function makeOffer(C, RR, run, ctx = {}) {
  const K = RR.rules, rng = makeRng(hashSeed(run.seed, 'offer', run.offers)), no = run.offers + 1;
  const size = ctx.lost ? K.lossOfferSize : K.offerSize;
  const pool = offerable(C, RR, run), pity = K.pityEvery > 0 && no % K.pityEvery === 0;
  const out = [];
  const draw = (list) => {
    const own = new Set((RR.library[artOf(C, run.fid)] || []).concat(Object.values(C.cards).filter((c) => c.art).map((c) => c.id)));
    const w = list.map((id) => (K.rarityWeights[C.cards[id].rarity] ?? 1) * (own.has(id) ? K.styleWeight || 1 : 1)), tot = w.reduce((a, b) => a + b, 0);
    let x = rng.float() * tot;
    for (let i = 0; i < list.length; i++) { x -= w[i]; if (x < 0) return list[i]; }
    return list[list.length - 1];
  };
  const left = () => pool.filter((id) => !out.includes(id));
  let answer = null;
  if (ctx.lost && K.lossAnswer && ctx.beatBy) {
    const fits = left().filter((id) => C.cards[id].kind === 'REACTION' && (C.cards[id].response_tags || []).includes(ctx.beatBy));
    if (fits.length) { answer = fits[rng.int(fits.length)]; out.push(answer); }
  }
  if (pity && out.length < size) {
    const rares = left().filter((id) => C.cards[id].rarity === 'RARE');
    if (rares.length && !out.some((id) => C.cards[id].rarity === 'RARE')) out.push(rares[rng.int(rares.length)]);
  }
  while (out.length < size && left().length) out.push(draw(left()));
  run.offers = no;
  return { no, cards: out, pity, answer, beatBy: ctx.beatBy || null, lost: !!ctx.lost, skip: K.skipCash, full: run.deck.length >= K.deckMax, removed: 0 };
}
// take a card (id) or skip (null). Returns an error string or null.
export function takeOffer(C, RR, run, offer, id) {
  if (offer.done) return 'this offer is closed';
  if (id == null) { run.cash += RR.rules.skipCash; offer.done = true; run.picks.push({ no: offer.no, cards: offer.cards, took: null }); return null; }
  if (!offer.cards.includes(id)) return id + ' was not offered';
  if (run.deck.length >= RR.rules.deckMax) return 'the deck is full (' + RR.rules.deckMax + '): remove a card or skip';
  run.deck.push(id); run.added.push(id); offer.done = true; run.picks.push({ no: offer.no, cards: offer.cards, took: id });
  return null;
}
export const removePrice = (RR, run) => RR.rules.removeBase + RR.rules.removeStep * run.removes;
export function canRemove(RR, run, offer) {
  if (run.deck.length <= RR.rules.deckMin) return 'the deck is at its minimum (' + RR.rules.deckMin + ')';
  if (run.cash < removePrice(RR, run)) return 'not enough money ($' + removePrice(RR, run) + ')';
  if (offer && offer.removed >= RR.rules.removesPerStop) return 'one removal a stop';
  return null;
}
export function removeCard(RR, run, id, offer = null) {
  const why = canRemove(RR, run, offer);
  if (why) return why;
  const i = run.deck.lastIndexOf(id);
  if (i < 0) return id + ' is not in the deck';
  run.cash -= removePrice(RR, run); run.removes++; run.deck.splice(i, 1); run.removed.push(id);
  if (offer) offer.removed++;
  return null;
}
