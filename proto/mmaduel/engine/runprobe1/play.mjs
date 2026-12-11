// RUNPROBE1: one branched run played by a route bot. LOOKAHEAD fights every bout (both seats); the card picker is THIN
// (run/pickers.mjs, worth_v14.json) for every route bot; the route bot picks the road, the event choice, the item, the rest day.
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed, makeRng } from '../rng.mjs';
import * as R from '../run/run.mjs';
import { makePicker } from '../run/pickers.mjs';
import { drawMap, fightNo, ablate } from './map.mjs';
import { boutWith, lost } from './bout.mjs';
import { newRP, doPlace, modsOf, hurt, pay, say } from './world.mjs';
import { pickEvent, options, runEvent } from './events.mjs';

const FIGHTS = ['fight', 'hard', 'belt', 'boss', 'tourney'];
export function playRP(C, RR, RP, W, fid, seed, bot, o = {}) {
  const steps = o.steps || RP.steps, finals = o.finals ?? RP.finals, M = o.map || ablate(RP, drawMap(RP, seed, fid, steps), o.without);
  const run = newRP(C, RR, RP, fid, seed);
  if (o.give) run.items.push(...o.give);   // the gear arms: items carried from the start (measure.mjs --give a,b)
  if (!o.trial) run.log = null;
  const thin = makePicker('THIN', W, seed), reserve = bot.cutReserve ?? RP.cards.cutReserve;
  const picker = { pick: thin.pick, remove: (C2, RR2, r, off) => { const id = thin.remove(C2, RR2, r, off); return id && r.cash - R.removePrice(RR, r) >= reserve ? id : null; } };
  const ctl = (bs) => [makeLookahead(hashSeed(bs, 'a')), makeLookahead(hashSeed(bs, 'b'))];
  const last = M.length - 1;
  const oppOf = (fidO, boutNo, form, extra = {}) => {
    const L = RR.ladder[Math.min(boutNo, RR.ladder.length - 1)].boosters, b = { health: 0, breath: 0, reads: 0, ...L };
    b.health += form || 0; for (const k of Object.keys(extra)) b[k] += extra[k];
    b.reads += run.nextOpp.reads; return { fid: fidO, boosters: b };
  };
  const after = (st, h0) => {   // health carried, the floor watched
    run.h = Math.max(RP.health.floor, h0 - RP.health.wearCarry * lost(st, h0));
    if (run.h <= RP.health.floor + 1e-9 && run.floorAt == null) run.floorAt = run.step + 1;   // the step (1-12) he first stands on the floor
  };
  // one bout of the 8 (or 9): purse, health, the offer
  const bout = (s, stop, opp, { hard = false, belt = false, champ = false, offer = true, tag = '' } = {}) => {
    const bs = hashSeed(seed, 'rp', s, tag || 'x', opp.fid), mods = modsOf(RP, run, champ), h0 = run.h;
    let st = null, won = false;
    const reps = champ ? Math.max(1, finals) : 1;
    let cw = 0;
    for (let r = 0; r < reps; r++) {
      const sd = r ? hashSeed(bs, 'final', r) : bs, s2 = boutWith(C, run, opp, ...ctl(sd), sd, mods, r > 0);
      if (s2.over.winner === 0) cw++;
      if (r === 0) { st = s2; won = s2.over.winner === 0; }
    }
    if (champ) { run.champ = cw / reps; run.champWon = won; }
    run.next = { reads: 0, breath: 0 }; run.nextOpp = { reads: 0 };
    after(st, h0); run.bouts++;
    R.recordBout(run, RR, won, { opp: opp.fid, kind: stop.kind, method: st.over.method, h: +h0.toFixed(3) });
    if (!won) { run.losses++; run.lastBeat = R.beatBy(st, 0); }
    if (hard) run.cash += won ? RP.hard.win[M[s].map] - RR.rules.purseWin : RP.hard.loss - RR.rules.purseLoss;
    if (won && run.loanCut) { const p = pay(run, run.loanCut); run.led.eventCash -= p; run.led.outside -= p; run.loanCut = 0; }
    say(run, (won ? 'WON ' : 'LOST') + ' ' + stop.kind + ' v ' + opp.fid + ' ' + JSON.stringify(opp.boosters) + ' ' + st.over.method + ' | health ' + h0.toFixed(2) + ' -> ' + run.h.toFixed(2) + ' | $' + run.cash + (champ ? ' | champion chance ' + run.champ : ''));
    if (belt && won) { run.art += RP.belt.art; run.artPlaces += RP.belt.art; run.belt = 1; say(run, 'belt won: +1 art'); return won; }
    if (!offer || champ) return won;
    const off = R.makeOffer(C, RR, run, { lost: !won, beatBy: run.lastBeat });
    if (hard && won && !off.cards.some((id) => C.cards[id].rarity === 'RARE')) {
      const rares = R.offerable(C, RR, run).filter((id) => C.cards[id].rarity === 'RARE' && !off.cards.includes(id));
      if (rares.length) off.cards[off.cards.length - 1] = rares[makeRng(hashSeed(bs, 'rare')).int(rares.length)];
    }
    const rm = picker.remove(C, RR, run, off); if (rm) R.removeCard(RR, run, rm, off);
    const id = picker.pick(C, RR, run, off), err = R.takeOffer(C, RR, run, off, id);
    if (err) throw new Error(err);
    say(run, '  offer ' + off.cards.join(', ') + ' -> ' + (id || 'skip') + (rm ? ' | cut ' + rm : '') + ' | deck ' + run.deck.length + ' $' + run.cash);
    return won;
  };
  const spar = (s) => (tier, champ) => {   // a one-round unscored bout (events 10 / 11 / 12): no record, no offer, health carried
    const oppFid = champ ? M[last].stops[0].opp : R.opponentsOf(fid)[makeRng(hashSeed(seed, 'sparopp', s)).int(3)];
    const opp = oppOf(oppFid, tier, 0), bs = hashSeed(seed, 'spar', s), h0 = run.h;
    const st = boutWith(C, run, opp, ...ctl(bs), bs, { ...modsOf(RP, run, champ), mine: { reads: 0, breath: 0 }, over: { rounds: 1 } }, true);
    after(st, h0);
    const won = st.over.winner === 0; say(run, '  one round v ' + oppFid + (won ? ' WON' : ' lost') + ' health ' + h0.toFixed(2) + ' -> ' + run.h.toFixed(2)); return won;
  };
  let open = M[0].stops.map((_, i) => i), prevOpen = null;
  for (let s = 0; s < M.length; s++) {
    const x = M[s];
    run.step = s;
    let i = open.length === 1 ? open[0] : bot.route(run, { M, s, open, RP, RR, C, steps });
    if (run.bound && x.kind === 'fight') { const h = open.find((j) => x.stops[j].kind === 'hard'); if (h != null) i = h; }
    if (!open.includes(i)) throw new Error('route: stop ' + i + ' not open at step ' + s);
    const stop = x.stops[i], rng = makeRng(hashSeed(seed, 'stop', s, i));
    run.path.push(stop.kind);
    if (s > 0 && x.kind === 'place' && prevOpen && prevOpen.length > 1) {   // the place kinds the last fork's roads reached
      const reach = [...new Set(prevOpen.flatMap((j) => M[s - 1].links[j]))];
      if (new Set(reach.map((j) => x.stops[j].kind)).size > 1) run.placeOff.push([...new Set(reach.map((j) => x.stops[j].kind))].map((k) => k + (k === stop.kind ? '*' : '')).join('/'));
    }
    if (open.length > 1) run.offered.push(open.map((j) => x.stops[j].kind + (j === i ? '*' : '')).join('/'));
    say(run, '-- step ' + (s + 1) + ' ' + x.map + ' ' + x.kind + ': open ' + open.map((j) => x.stops[j].kind + (x.stops[j].city ? ' ' + x.stops[j].city : '')).join(' / ') + ' -> ' + stop.kind + ' | health ' + run.h.toFixed(2) + ' $' + run.cash);
    if (FIGHTS.includes(stop.kind)) {
      const n = fightNo(steps, s);
      if (stop.cost) pay(run, stop.cost);
      if (stop.kind === 'tourney') {
        const a = bout(s, stop, oppOf(stop.opp[0], n, stop.form[0]), { offer: false, tag: 'semi' });
        const b = bout(s, stop, oppOf(stop.opp[1], n, stop.form[1], RP.tournament.finalBoosters), { tag: 'final' });
        run.tFinal = a && b;
        if (a && b) { const g = Math.max(0, Math.min(RP.tournament.purse - RR.rules.purseWin, RP.caps.outsideCash - run.led.outside)); run.cash += g; run.led.outside += g; run.trophy = true; say(run, 'tournament won: +$' + g + ' and the trophy'); }
      } else {
        const hard = stop.kind === 'hard' || (run.bound && x.kind === 'fight');
        bout(s, stop, oppOf(stop.opp, n, stop.form, hard ? RP.hard.boosters : {}), { hard, belt: stop.kind === 'belt', champ: s === last });
        if (x.kind === 'fight') run.bound = false;
      }
    } else if (stop.kind === 'event') {
      const xx = { C, RR, RP, W, run, rng, spar: spar(s), beforeChamp: s === last - 1 };
      const id = pickEvent(RP, run, x.map, xx, rng);
      if (!id) say(run, 'a quiet road');
      else { const ops = options(RP, run, id, xx); runEvent(RP, run, id, bot.event(run, id, ops, { ...xx, M, s }), xx); }
    } else doPlace(C, RR, RP, W, run, stop, x.map, rng, bot);
    prevOpen = open; open = x.links[i] || [];
  }
  run.map = M;
  return run;
}
