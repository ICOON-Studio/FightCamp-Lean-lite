// RUNPROBE1: the run's state beyond run.mjs (health carried, art points, perks, items, one-shot boosters, chains, the caps
// ledger), the places as plain effects (section 3) and the twelve events of docs/RUNEVENTS2_V1SET.md. Pure; every number from RP.
import { newRun, offerable, count, artOf } from '../run/run.mjs';

export function newRP(C, RR, RP, fid, seed) {
  const run = newRun(C, RR, fid, seed);
  Object.assign(run, {
    h: RP.health.start, art: 0, artPlaces: 0, artEvents: 0, perks: {}, items: [], trophy: false, next: { reads: 0, breath: 0 }, nextOpp: { reads: 0 },
    vsChamp: { reads: 0, breath: 0 }, reveal: false, chain: {}, bound: false, discount: 0, loanCut: 0, shopMap: {}, lastBeat: null, losses: 0,
    led: { events: 0, gambles: 0, eventCash: 0, eventArt: 0, freeCuts: 0, heal: 0, outside: 0, cashIn: 0, breach: [] },
    floorAt: null, path: [], offered: [], placeOff: [], bouts: 0, champ: 0, champWon: false, campCity: null, tFinal: null, teacherTried: 0, teacherPassed: 0, belt: 0, log: [],
  });
  return run;
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const say = (run, s) => { if (run.log) run.log.push(s); };
// health: down to the floor at most; healing outside rest counts against the cap
export function hurt(RP, run, x) { run.h = Math.max(RP.health.floor, run.h - x); }
export function heal(RP, run, x, outsideRest = true) {
  let g = Math.min(x, 1 - run.h);
  if (outsideRest) { g = Math.min(g, Math.max(0, RP.caps.healOutsideRest - run.led.heal)); run.led.heal += g; }
  run.h += g; return g;
}
export function pay(run, x) { const p = Math.min(run.cash, x); run.cash -= p; return p; }
// cash from an event: inside the event cap and the outside-the-8-fights cap (losses always land)
export function eventCash(RP, run, x) {
  if (x <= 0) { const p = pay(run, -x); run.led.eventCash -= p; run.led.outside -= p; return -p; }
  const g = Math.max(0, Math.min(x, RP.caps.eventCash - run.led.eventCash, RP.caps.outsideCash - run.led.outside));
  run.cash += g; run.led.eventCash += g; run.led.outside += g; return g;
}
export function eventArt(RP, run, n = 1) { const g = Math.max(0, Math.min(n, RP.caps.eventArt - run.led.eventArt)); run.art += g; run.led.eventArt += g; return g; }
// the cards he could be given here: the picker's best of n offerable (own art first when art), never past deckMax
export function giveCard(C, RR, run, W, rng, { n = 3, rare = false, own = false, answer = null } = {}) {
  if (run.deck.length >= RR.rules.deckMax) return null;
  let pool = offerable(C, RR, run);
  if (own) { const a = artOf(C, run.fid); pool = pool.filter((id) => C.cards[id].art === a || (RR.library[a] || []).includes(id)); }
  if (rare) pool = pool.filter((id) => C.cards[id].rarity === 'RARE');
  if (answer) pool = pool.filter((id) => C.cards[id].kind === 'REACTION' && (C.cards[id].response_tags || []).includes(answer));
  if (!pool.length) return null;
  const pick = []; while (pick.length < Math.min(n, pool.length)) { const id = pool[rng.int(pool.length)]; if (!pick.includes(id)) pick.push(id); }
  const w = (id) => ((W[run.fid] || {})[id] ?? 0) * Math.pow(0.5, count(run.deck)[id] || 0);
  const id = pick.sort((a, b) => w(b) - w(a))[0];
  run.deck.push(id); run.added.push(id); return id;
}
export function freeCut(RP, RR, run, W) {
  if (run.led.freeCuts >= RP.caps.freeCuts || run.deck.length <= RR.rules.deckMin) return null;
  let best = null, bv = Infinity; for (const id of new Set(run.deck)) { const v = (W[run.fid] || {})[id] ?? 0; if (v < bv) { bv = v; best = id; } }
  run.deck.splice(run.deck.lastIndexOf(best), 1); run.removed.push(best); run.led.freeCuts++; return best;
}

// ---- places (section 3) ------------------------------------------------------------------------------------------------
export const teacherP = (RP, run) => clamp(RP.places.teacher.pBase + RP.places.teacher.pHealth * (run.h - RP.health.floor) / (1 - RP.health.floor) + RP.places.teacher.pArt * run.art, 0, 0.95);
export function doPlace(C, RR, RP, W, run, stop, map, rng, bot) {
  const P = RP.places;
  switch (stop.kind) {
    case 'rest': { const g = heal(RP, run, 1, false); say(run, 'rest +' + g.toFixed(2)); return; }
    case 'doctor': { if (run.cash < P.doctor.price) { say(run, 'doctor: no money'); return; } pay(run, P.doctor.price); const g = heal(RP, run, P.doctor.heal); say(run, 'doctor +' + g.toFixed(2)); return; }
    case 'gym': {
      if (run.cash < P.gym.price) { say(run, 'gym: no money'); return; }
      pay(run, P.gym.price); run.art += P.gym.art; run.artPlaces += P.gym.art;
      const id = giveCard(C, RR, run, W, rng, { n: P.gym.cards, own: true }); say(run, 'gym +1 art, card ' + id); return;
    }
    case 'teacher': {
      const price = P.teacher.price[map] || 0; if (run.cash < price) { say(run, 'teacher: no money'); return; }
      pay(run, price); run.teacherTried++;
      const p = teacherP(RP, run), ok = rng.float() < p, perk = RP.perks.teacher[run.fid];
      if (ok) { run.teacherPassed++; if (run.perks[perk]) run.next.reads += 1; else run.perks[perk] = 1; }
      say(run, 'teacher test p ' + p.toFixed(2) + (ok ? ' PASSED ' + perk : ' failed')); return;
    }
    case 'shop': {
      if ((run.shopMap[map] || 0) >= P.shop.buysPerMap) return;
      const k = bot.shop(run, RP, map);
      if (!k) { say(run, 'shop: nothing'); return; }
      const price = Math.max(0, RP.items[k].price - run.discount);
      if (run.cash < price || run.items.includes(k)) { say(run, 'shop: cannot ' + k); return; }
      pay(run, price); run.discount = 0; run.shopMap[map] = (run.shopMap[map] || 0) + 1;
      if (run.items.length >= P.shop.slots) run.items.shift();
      run.items.push(k); say(run, 'shop: ' + k + ' $' + price); return;
    }
    case 'camp': {
      if (run.cash < stop.fare) { say(run, 'camp ' + stop.city + ': no fare, trains at home'); return; }
      pay(run, stop.fare); run.campCity = stop.city;
      if (stop.fare > RP.travel.fares[0]) {   // a long flight (not the nearest fare)
        if (bot.restDay(run, RP) && run.cash >= RP.travel.restDay) pay(run, RP.travel.restDay); else hurt(RP, run, RP.travel.flightHit);
      }
      const perk = RP.perks.camps[stop.city];
      if (run.perks[perk]) run.next.reads += 1; else run.perks[perk] = 1;
      if (RP.perks.campHome[run.fid] === stop.city) { run.art += 1; run.artPlaces += 1; }
      say(run, 'camp ' + stop.city + ' $' + stop.fare + ' perk ' + perk); return;
    }
  }
}
// what he carries into a bout (bout.mjs mods)
export function modsOf(RP, run, champ = false) {
  const thr = { ...run.perks }, zones = { head: 0, body: 0, legs: 0 }, mine = { reads: run.next.reads, breath: run.next.breath };
  for (const k of run.items) { const it = RP.items[k]; Object.assign(thr, it.thr || {}); for (const z of Object.keys(it.zones || {})) zones[z] += it.zones[z]; }
  if (run.trophy) for (const [k, v] of Object.entries(RP.trophy.mine)) mine[k] = (mine[k] || 0) + v;
  if (champ) { mine.reads += run.vsChamp.reads; mine.breath += run.vsChamp.breath; }
  mine.breath = Math.max(-2, mine.breath);
  return { health: run.h, art: run.art, artStat: RP.art.stat[run.fid], thr, zones, mine };
}
