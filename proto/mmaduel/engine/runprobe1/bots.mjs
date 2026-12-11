// RUNPROBE1 route bots: HARD (always the hard road), SAFE (always the safe road), RANDOM, READER (a state-reader: health, purse,
// deck, the next man; two steps ahead WITH sight of where each road leads), BLIND (the same reader, but the step after is the
// average of all its stops: no sight of the roads), CASHMAX (the most cash in: the caps check). The bout bot is LOOKAHEAD for all.
// The reader's numbers (RP.reader) are the calibration's measured worth of each thing in one bout (calib.mjs): points of win %.
import { makeRng, hashSeed } from '../rng.mjs';
import { fightNo } from './map.mjs';

const FIGHT = ['fight', 'hard', 'belt', 'boss', 'tourney'];
const clone = (run) => { const r = JSON.parse(JSON.stringify({ ...run, log: null, map: null })); r.log = null; return r; };
// ---- the reader's model ---------------------------------------------------------------------------------------------------
// win chance (0-100) of a bout for this state v a man with boosters b (form unknown = 0 unless revealed)
export function winP(RP, run, b, champ = false) {
  const m = RP.reader;
  let p = m.pBase - m.perHealth * (1 - run.h) + m.perArt * run.art - m.perOppHealth * (b.health || 0) - m.perOppBreath * (b.breath || 0) - m.perRead * (b.reads || 0);
  for (const k of Object.keys(run.perks)) p += m.thr[k] || 0;
  for (const k of run.items) p += m.item[k] || 0;
  if (run.trophy) p += m.perRead;
  p += m.perRead * run.next.reads + m.perBreath * run.next.breath;
  if (champ) p += m.perRead * run.vsChamp.reads + m.perBreath * run.vsChamp.breath;
  return Math.max(3, Math.min(97, p));
}
const oppB = (RP, RR, run, stop, n, seen, extra = {}) => {
  const L = RR.ladder[Math.min(n, 7)].boosters, b = { health: L.health + (seen ? stop.form || 0 : 0), breath: L.breath, reads: L.reads };
  for (const k of Object.keys(extra)) b[k] += extra[k];
  return b;
};
// the state's worth (points): lasting edges at the champion bout, cash, health, scaled by the fights still to come
export function worth(RP, run, fightsLeft) {
  const m = RP.reader, edge = m.perArt * run.art + Object.keys(run.perks).reduce((a, k) => a + (m.thr[k] || 0), 0) + run.items.reduce((a, k) => a + (m.item[k] || 0), 0)
    + (run.trophy ? m.perRead : 0) + m.perRead * run.vsChamp.reads + m.perBreath * run.vsChamp.breath;
  return edge * (1 + m.edgeCarry * fightsLeft) + m.cash * run.cash + m.health * run.h * Math.min(1, fightsLeft / 2) + m.perRead * run.next.reads * 0.5 + m.perBreath * run.next.breath * 0.5;
}
// predicted state after a stop (expected values; gambles and fights averaged), and its immediate points
export function predict(RP, RR, ctx, run, stop, s) {
  const r = clone(run), m = RP.reader, st = ctx.steps, n = fightNo(st, s), last = ctx.M.length - 1, map = ctx.M[s].map;
  let pts = 0;
  const fight = (b, { hard = false, champ = false } = {}) => {
    const p = winP(RP, r, b, champ) / 100;
    if (champ) pts += 100 * p;
    else pts += m.win * p;
    r.cash += Math.round(p * (hard ? RP.hard.win[map] : RR.rules.purseWin) + (1 - p) * (hard ? RP.hard.loss : RR.rules.purseLoss));
    const lostE = m.lostBase + m.lostPerOpp * (b.health + b.breath) - m.lostPerWin * p;
    r.h = Math.max(RP.health.floor, r.h - RP.health.wearCarry * lostE);
    r.next = { reads: 0, breath: 0 };
    return p;
  };
  if (FIGHT.includes(stop.kind)) {
    if (stop.cost) r.cash = Math.max(0, r.cash - stop.cost);
    if (stop.kind === 'tourney') {
      const p1 = fight(oppB(RP, RR, r, { form: stop.form[0] }, n, r.reveal)), p2 = fight(oppB(RP, RR, r, { form: stop.form[1] }, n, r.reveal, RP.tournament.finalBoosters));
      r.cash += Math.round(p1 * p2 * (RP.tournament.purse - RR.rules.purseWin)); pts += p1 * p2 * m.perRead * (1 + m.edgeCarry * (8 - n));
    } else {
      const hard = stop.kind === 'hard' || (r.bound && ctx.M[s].kind === 'fight');
      const p = fight(oppB(RP, RR, r, stop, n, r.reveal || stop.kind === 'boss', hard ? RP.hard.boosters : {}), { hard, champ: s === last });
      if (hard) pts += p * m.rare;
      if (stop.kind === 'belt') pts += p * (m.perArt * (1 + m.edgeCarry * (7 - n)) - m.win * 0.5);
    }
  } else if (stop.kind === 'rest') r.h = 1;
  else if (stop.kind === 'doctor') { if (r.cash >= RP.places.doctor.price) { r.cash -= RP.places.doctor.price; r.h = Math.min(1, r.h + Math.min(RP.places.doctor.heal, RP.caps.healOutsideRest - r.led.heal)); } }
  else if (stop.kind === 'gym') { if (r.cash >= RP.places.gym.price) { r.cash -= RP.places.gym.price; r.art += 1; pts += m.card; } }
  else if (stop.kind === 'teacher') {
    const price = RP.places.teacher.price[map] || 0, perk = RP.perks.teacher[r.fid];
    if (r.cash >= price && !r.perks[perk]) { r.cash -= price; const P = RP.places.teacher, q = Math.min(0.95, P.pBase + P.pHealth * (r.h - RP.health.floor) / (1 - RP.health.floor) + P.pArt * r.art); pts += q * (m.thr[perk] || 0) * (1 + m.edgeCarry * (8 - n)); }
  } else if (stop.kind === 'shop') {
    const k = shopPick(RP, r); if (k) { r.cash -= RP.items[k].price - r.discount; if (r.items.length >= 2) r.items.shift(); r.items.push(k); }
  } else if (stop.kind === 'camp') {
    if (r.cash >= stop.fare) { r.cash -= stop.fare; const perk = RP.perks.camps[stop.city]; if (!r.perks[perk]) r.perks[perk] = 1; if (RP.perks.campHome[r.fid] === stop.city) r.art += 1; if (stop.fare > RP.travel.fares[0]) r.h = Math.max(RP.health.floor, r.h - RP.travel.flightHit); }
  } else if (stop.kind === 'event') pts += m.event;
  const left = st.filter((x, i) => i > s && (x.kind === 'fight' || x.kind === 'boss')).length;
  return { r, pts: pts + worth(RP, r, left) - worth(RP, run, left + (FIGHT.includes(stop.kind) ? 1 : 0)) };
}
export function shopPick(RP, run) {
  const m = RP.reader;
  const c = Object.keys(RP.items).filter((k) => !run.items.includes(k) && run.cash >= RP.items[k].price - run.discount)
    .map((k) => [k, (m.item[k] || 0) * m.itemTrust - m.cash * (RP.items[k].price - run.discount) - (run.items.length >= 2 ? Math.min(...run.items.map((q) => m.item[q] || 0)) : 0)]).sort((a, b) => b[1] - a[1]);
  return c.length && c[0][1] > 0 ? c[0][0] : null;
}
// The reader plans its road to the end of the map it is on (rule 4: he sees the whole map; the next map shows only its boss).
// sight: the roads (a stop's links) are known - the best road; blind: each later step is the AVERAGE of all its stops.
function readerRoute(RP, sight) {
  const plan = (RR, ctx, run, s, i) => {
    const { M } = ctx, a = predict(RP, RR, ctx, run, M[s].stops[i], s);
    if (s + 1 >= M.length || M[s + 1].map !== M[s].map) return a.pts;
    const nx = sight ? M[s].links[i] : M[s + 1].stops.map((_, j) => j);
    const vals = nx.map((j) => plan(RR, ctx, a.r, s + 1, j));
    return a.pts + RP.reader.ahead * (sight ? Math.max(...vals) : vals.reduce((x, y) => x + y, 0) / vals.length);
  };
  return (run, ctx) => {
    let best = null, bv = -Infinity;
    for (const i of ctx.open) { const v = plan(ctx.RR, ctx, run, ctx.s, i); if (v > bv) { bv = v; best = i; } }
    return best;
  };
}
// event choice by sampling: each choice applied 12 times to a copy (a one-round bout = the model's chance), the mean worth kept
function sampleEvent(RP, score) {
  return (run, id, ops, x) => {
    let best = ops[ops.length - 1].k, bv = -Infinity;
    for (const o of ops) {
      let v = 0;
      for (let k = 0; k < 12; k++) {
        const r = clone(run), rng = makeRng(hashSeed(run.seed, 'evs', id, o.k, k));
        const xx = { ...x, run: r, rng, spar: (tier, champ) => rng.float() * 100 < winP(RP, r, x.RR.ladder[tier].boosters, champ) };
        o.go(RP.events.n[id], xx);
        v += score(r);
      }
      if (v > bv) { bv = v; best = o.k; }
    }
    return best;
  };
}
const rank = (order) => (run, id, ops) => { for (const kind of order) { const o = ops.find((q) => q.kind === kind); if (o) return o.k; } return ops[0].k; };
export function makeRouteBot(kind, RP, seed = 1) {
  const rng = makeRng(hashSeed(seed, 'routebot', kind));
  const left = (run) => 8 - run.bouts;
  const readerEvent = sampleEvent(RP, (r) => worth(RP, r, left(r)));
  switch (kind) {
    case 'READER': return { name: kind, route: readerRoute(RP, true), event: readerEvent, shop: (run) => shopPick(RP, run), restDay: (run) => RP.reader.health * RP.travel.flightHit > RP.reader.cash * RP.travel.restDay };
    case 'BLIND': return { name: kind, route: readerRoute(RP, false), event: readerEvent, shop: (run) => shopPick(RP, run), restDay: (run) => RP.reader.health * RP.travel.flightHit > RP.reader.cash * RP.travel.restDay };
    case 'RANDOM': return { name: kind, route: (run, ctx) => ctx.open[rng.int(ctx.open.length)], event: (run, id, ops) => ops[rng.int(ops.length)].k,
      shop: (run) => { const c = Object.keys(RP.items).filter((k) => !run.items.includes(k) && run.cash >= RP.items[k].price); return c.length && rng.float() < 0.5 ? c[rng.int(c.length)] : null; }, restDay: () => rng.float() < 0.5 };
    case 'HARD': {
      const order = ['hard', 'tourney', 'belt', 'event', 'teacher', 'gym', 'shop', 'camp', 'fight', 'doctor', 'rest'];
      return { name: kind, event: rank(['risky', 'paid', 'free']), restDay: () => false,
        shop: (run) => { const c = Object.keys(RP.items).filter((k) => !run.items.includes(k) && run.cash >= RP.items[k].price).sort((a, b) => RP.items[b].price - RP.items[a].price); return c[0] || null; },
        route: (run, { M, s, open }) => {
          const x = M[s], nxt = M[s + 1];
          const sc = (i) => { const t = x.stops[i]; let v = -order.indexOf(t.kind) * 10; if (t.kind === 'fight') v += (t.form || 0); if (t.kind === 'camp') v += t.fare / 100; if (nxt && x.links[i].some((j) => nxt.stops[j].kind === 'hard')) v += 50; return v; };
          return open.slice().sort((a, b) => sc(b) - sc(a))[0];
        } };
    }
    case 'SAFE': {
      const order = ['rest', 'doctor', 'fight', 'shop', 'gym', 'camp', 'teacher', 'event', 'belt', 'tourney', 'hard'];
      return { name: kind, event: rank(['free', 'paid', 'risky']), restDay: () => true,
        shop: (run) => { const c = Object.keys(RP.items).filter((k) => !run.items.includes(k) && run.cash >= RP.items[k].price).sort((a, b) => RP.items[a].price - RP.items[b].price); return c[0] || null; },
        route: (run, { M, s, open }) => {
          const x = M[s], sc = (i) => { const t = x.stops[i]; let v = -order.indexOf(t.kind) * 10; if (t.kind === 'fight') v -= (t.form || 0) * 0; if (t.kind === 'camp') v -= t.fare / 100; return v; };
          return open.slice().sort((a, b) => sc(b) - sc(a))[0];
        } };
    }
    case 'CASHMAX': {
      // the most money in: the route and the event choice that add the most cash (the model's odds), never buys, cuts as plain THIN
      const cashEvent = sampleEvent(RP, (r) => r.cash);
      return { name: kind, cutReserve: 0, event: cashEvent, shop: () => null, restDay: () => false,
        route: (run, ctx) => {
          let best = null, bv = -Infinity;
          for (const i of ctx.open) { const t = ctx.M[ctx.s].stops[i]; const a = predict(RP, ctx.RR, ctx, run, t, ctx.s); const v = a.r.cash - run.cash + (t.kind === 'event' ? RP.reader.eventCash : 0); if (v > bv) { bv = v; best = i; } }
          return best;
        } };
    }
  }
  throw new Error('unknown route bot ' + kind);
}
export const ROUTE_BOTS = ['HARD', 'SAFE', 'RANDOM', 'READER', 'BLIND'];
