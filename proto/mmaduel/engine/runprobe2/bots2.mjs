// RUNPROBE2 bots: RUNPROBE1's six route bots, unchanged in every lever-off arm, plus the reader's two round-2 corrections:
//   r1WinShort / r1WinLong: what the state-reader thinks ONE non-final (tournament) win is worth, points. Round 1's reader
//     scored a non-final win at m.win (4) and the day-long edge at perRead x (1 + edgeCarry x fights left); only the last
//     non-final win's edge reaches the champion bout, so the reader overvalued the earlier one (measured in this round: see
//     docs/RUNPROBE2_RESULT.md). Long = the LAST non-final win of the tournament night (its edge can still reach the
//     champion), short = the one before it.
//   carryFactor / placeCarry: what the READER BELIEVES a lasting edge (art points, perks) is worth for the fights still to
//     come, as a multiple of the calibration's edgeCarry. RUNPROBE1's model has 1 (placeCarry 0); the lever's value 3 is the
//     reading that an art point is a stat point every round for the rest of the run, not a one-bout card. The ENGINE already
//     carries art and perks into every later bout (check Q5) - this key moves only the reader's plan.
// Every other bot: runprobe1's own (HARD, SAFE, RANDOM, BLIND, CASHMAX) with its route/climb rules; only the reader's model
// and the shop's guard rule (mouthguardHead) are different, and both are byte-identical when their key is off.
import { makeRng, hashSeed } from '../rng.mjs';
import { fightNo } from '../runprobe1/map.mjs';
import { winP, predict, shopPick } from '../runprobe1/bots.mjs';

const FIGHT = ['fight', 'hard', 'belt', 'boss', 'tourney'];
const clone = (run) => { const r = JSON.parse(JSON.stringify({ ...run, log: null, map: null })); r.log = null; return r; };
const oppB = (RP, RR, run, stop, n, seen, extra = {}) => {
  const L = RR.ladder[Math.min(n, 7)].boosters, b = { health: L.health + (seen ? stop.form || 0 : 0), breath: L.breath, reads: L.reads };
  for (const k of Object.keys(extra)) b[k] += extra[k];
  return b;
};
// the state's worth (points). Identical to runprobe1's while carryFactor is 1 and the trophy reads at perRead.
export function worth2(RP, run, fightsLeft) {
  // the reader's multiplier: RUNPROBE1's edgeCarry x the lever (placeCarry 3 = an art point worth three times the one-bout card)
  const m = RP.reader, cf = (m.carryFactor ?? 1) * (RP.levers?.placeCarry ? 3 : 1);
  const edge = m.perArt * run.art + Object.keys(run.perks).reduce((a, k) => a + (m.thr[k] || 0), 0) + run.items.reduce((a, k) => a + (m.item[k] || 0), 0)
    + (run.trophy ? m.perRead : 0) + m.perRead * run.vsChamp.reads + m.perBreath * run.vsChamp.breath;
  return edge * (1 + cf * m.edgeCarry * fightsLeft) + m.cash * run.cash + m.health * run.h * Math.min(1, fightsLeft / 2) + m.perRead * run.next.reads * 0.5 + m.perBreath * run.next.breath * 0.5;
}
// predicted state after a stop. Identical to runprobe1's predict while the three reader keys are at their round-1 values.
export function predict2(RP, RR, ctx, run, stop, s) {
  const r = clone(run), m = RP.reader, st = ctx.steps, n = fightNo(st, s), last = ctx.M.length - 1, map = ctx.M[s].map, cf = (m.carryFactor ?? 1) * (RP.levers?.placeCarry ? 3 : 1);
  let pts = 0;
  // one bout of the plan. 'later' = a LATER bout of the night (the tournament's final): its win chance is read on the health
  // this bout leaves and on the health it found, and the difference is what this bout's win costs it (r1SemiLook 0 = none
  // of it, the round-1 model; the winner pays the health cost as dollars do - p x the drop).
  const fight = (b, { hard = false, champ = false, winPts = m.win, later = null } = {}) => {
    const p = winP(RP, r, b, champ) / 100;
    if (champ) pts += 100 * p; else pts += winPts * p;
    const h0 = r.h;
    r.cash += Math.round(p * (hard ? RP.hard.win[map] : RR.rules.purseWin) + (1 - p) * (hard ? RP.hard.loss : RR.rules.purseLoss));
    const lostE = m.lostBase + m.lostPerOpp * (b.health + b.breath) - m.lostPerWin * p;
    r.h = Math.max(RP.health.floor, r.h - RP.health.wearCarry * lostE);
    if (later && m.r1SemiLook) pts += p * (winP(RP, { ...r }, later) - winP(RP, { ...r, h: h0 }, later)) * m.r1SemiLook;
    r.next = { reads: 0, breath: 0 };
    return p;
  };
  if (FIGHT.includes(stop.kind)) {
    if (stop.cost) r.cash = Math.max(0, r.cash - stop.cost);
    if (stop.kind === 'tourney') {
      const fee = Math.round((RP.levers?.tourneyEntry || 0) * RP.tournament.purse);
      const semiOpp = oppB(RP, RR, r, { form: stop.form[0] }, n, r.reveal), fin = oppB(RP, RR, r, { form: stop.form[1] }, n, r.reveal, RP.tournament.finalBoosters);
      const p1 = fight(semiOpp, { winPts: m.win + (m.r1WinShort || 0) });
      const p2b = fight(fin, { winPts: m.win + (m.r1WinLong || 0) });
      r.cash += Math.round(p1 * p2b * (RP.tournament.purse - fee - RR.rules.purseWin));
      pts += p1 * p2b * m.perRead * (1 + cf * m.edgeCarry * (8 - n));
    } else {
      const hard = stop.kind === 'hard' || (r.bound && ctx.M[s].kind === 'fight');
      const p = fight(oppB(RP, RR, r, stop, n, r.reveal || stop.kind === 'boss', hard ? RP.hard.boosters : {}), { hard, champ: s === last });
      if (hard) pts += p * m.rare;
      if (stop.kind === 'belt') pts += p * (m.perArt * (1 + cf * m.edgeCarry * (7 - n)) - m.win * 0.5);
    }
  } else if (stop.kind === 'rest') r.h = Math.max(RP.health.floor, RP.health.floor + RP.levers.restHeal * (1 - RP.health.floor));
  else if (stop.kind === 'doctor') { if (r.cash >= RP.places.doctor.price) { r.cash -= RP.places.doctor.price; r.h = Math.min(1, r.h + Math.min(RP.places.doctor.heal, RP.caps.healOutsideRest - r.led.heal)); } }
  else if (stop.kind === 'gym') { if (r.cash >= RP.places.gym.price) { r.cash -= RP.places.gym.price; r.art += 1; pts += m.card; } }
  else if (stop.kind === 'teacher') {
    const price = RP.places.teacher.price[map] || 0, perk = RP.perks.teacher[r.fid];
    if (r.cash >= price && !r.perks[perk]) { r.cash -= price; const P = RP.places.teacher, q = Math.min(0.95, P.pBase + P.pHealth * (r.h - RP.health.floor) / (1 - RP.health.floor) + P.pArt * r.art); pts += q * (m.thr[perk] || 0) * (1 + cf * m.edgeCarry * (8 - n)); }
  } else if (stop.kind === 'shop') {
    const k = shopPick2(RP, r); if (k) { r.cash -= RP.items[k].price - r.discount; if (r.items.length >= 2) r.items.shift(); r.items.push(k); }
  } else if (stop.kind === 'camp') {
    if (r.cash >= stop.fare) { r.cash -= stop.fare; const perk = RP.perks.camps[stop.city]; if (!r.perks[perk]) r.perks[perk] = 1; if (RP.perks.campHome[r.fid] === stop.city) r.art += 1; if (stop.fare > RP.travel.fares[0]) r.h = Math.max(RP.health.floor, r.h - RP.travel.flightHit); }
  } else if (stop.kind === 'event') pts += m.event;
  const left = st.filter((x, i) => i > s && (x.kind === 'fight' || x.kind === 'boss')).length;
  return { r, pts: pts + worth2(RP, r, left) - worth2(RP, run, left + (FIGHT.includes(stop.kind) ? 1 : 0)) };
}
// the shop's pick; the mouthguard's worth is the key's head points x the reader's per-head-zone worth (4.5 is head +2)
export function shopPick2(RP, run) {
  const m = RP.reader, keep = { ...RP, items: { ...RP.items, guard: { ...RP.items.guard } } };
  if ((RP.levers?.mouthguardHead ?? 2) !== 2) keep.items.guard.zones = { head: RP.levers.mouthguardHead / 2 * 2 };
  if (keep.items.guard.zones.head === 2) return shopPick(RP, run);
  return shopPick(keep, run);
}
function readerRoute2(RP, sight) {
  const plan = (RR, ctx, run, s, i) => {
    const { M } = ctx, a = predict2(RP, RR, ctx, run, M[s].stops[i], s);
    // tourneyRoadBare makes the tournament stop's road run past the place step: the plan jumps with it (it is what makes
    // the reader see that the tournament costs him a place - without the jump the road would look free; check Q1 keeps it dead
    // when the key is off, since no stop carries skipPlace then)
    const ns = M[s].stops[i].skipPlace ? s + 2 : s + 1;
    if (ns >= M.length || M[ns].map !== M[s].map) return a.pts;
    const nx = sight ? (ns === s + 1 ? M[s].links[i] : M[ns].stops.map((_, j) => j)) : M[ns].stops.map((_, j) => j);
    const vals = nx.map((j) => plan(RR, ctx, a.r, ns, j));
    return a.pts + RP.reader.ahead * (sight ? Math.max(...vals) : vals.reduce((x, y) => x + y, 0) / vals.length);
  };
  return (run, ctx) => {
    let best = null, bv = -Infinity;
    for (const i of ctx.open) { const v = plan(ctx.RR, ctx, run, ctx.s, i); if (v > bv) { bv = v; best = i; } }
    return best;
  };
}
function sampleEvent2(RP, score) {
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
// the same six bots as runprobe1/bots.mjs (its route and climb rules, verbatim), the reader on its round-2 model
// o.tourney (measurement only, never a rule key): 'take' = enter the tournament whenever its stop is open, 'avoid' = never
// (the best other road); undefined = the bot's own pick. It is how the tournament's measured worth is read (bar 5).
export function makeRouteBot2(kind, RP, seed = 1, o = {}) {
  // an optional copy of a bot's model (the reader-key experiments): { reader } overrides RP.reader for THIS bot only
  const bot = makeBot(kind, o.reader ? { ...RP, reader: { ...RP.reader, ...o.reader } } : RP, seed);
  if (!o.tourney) return bot;
  const inner = bot.route;
  return { ...bot, route: (run, ctx) => {
    const t = ctx.open.filter((i) => ctx.M[ctx.s].stops[i].kind === 'tourney');
    if (o.tourney === 'take' && t.length) return t[0];
    if (t.length) { const rest2 = ctx.open.filter((i) => !t.includes(i)); if (rest2.length) return inner(run, { ...ctx, open: rest2 }); }
    return inner(run, ctx);
  } };
}
function makeBot(kind, RP, seed = 1) {
  const rng = makeRng(hashSeed(seed, 'routebot', kind));
  const left = (run) => 8 - run.bouts;
  const readerEvent = sampleEvent2(RP, (r) => worth2(RP, r, left(r)));
  switch (kind) {
    case 'READER': return { name: kind, route: readerRoute2(RP, true), event: readerEvent, shop: (run) => shopPick2(RP, run), restDay: (run) => RP.reader.health * RP.travel.flightHit > RP.reader.cash * RP.travel.restDay };
    case 'BLIND': return { name: kind, route: readerRoute2(RP, false), event: readerEvent, shop: (run) => shopPick2(RP, run), restDay: (run) => RP.reader.health * RP.travel.flightHit > RP.reader.cash * RP.travel.restDay };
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
          const x = M[s], sc = (i) => { const t = x.stops[i]; let v = -order.indexOf(t.kind) * 10; if (t.kind === 'camp') v -= t.fare / 100; return v; };
          return open.slice().sort((a, b) => sc(b) - sc(a))[0];
        } };
    }
    case 'CASHMAX': {
      const cashEvent = sampleEvent2(RP, (r) => r.cash);
      return { name: kind, cutReserve: 0, event: cashEvent, shop: () => null, restDay: () => false,
        route: (run, ctx) => {
          let best = null, bv = -Infinity;
          for (const i of ctx.open) { const t = ctx.M[ctx.s].stops[i]; const a = predict2(RP, ctx.RR, ctx, run, t, ctx.s); const v = a.r.cash - run.cash + (t.kind === 'event' ? RP.reader.eventCash : 0); if (v > bv) { bv = v; best = i; } }
          return best;
        } };
    }
  }
  throw new Error('unknown route bot ' + kind);
}
export const ROUTE_BOTS = ['HARD', 'SAFE', 'RANDOM', 'READER', 'BLIND'];
