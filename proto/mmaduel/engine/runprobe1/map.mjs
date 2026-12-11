// RUNPROBE1: draw one run's three maps (CAREERMODES1 section 2): every step not a boss shows 2-3 stops, a stop leads to 1-2 of the
// next step's stops (never all), a boss is where every road meets; a fresh seeded draw with rule 7's guarantees. Pure.
import { hashSeed, makeRng } from '../rng.mjs';
import { opponentsOf } from '../run/run.mjs';

const shuffle = (rng, a) => { for (let i = a.length - 1; i > 0; i--) { const j = rng.int(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const fightNo = (steps, s) => steps.slice(0, s).filter((x) => x.kind === 'fight' || x.kind === 'boss').length; // 0-based bout number of a fight step

export function drawMap(RP, seed, fid, steps = RP.steps) {
  const rng = makeRng(hashSeed(seed, 'rpmap')), opps = opponentsOf(fid), out = [];
  const form = () => rng.int(2 * RP.form.spread + 1) - RP.form.spread;
  const two = () => { const o = shuffle(rng, opps.slice()); return [o[0], o[1], o[2]]; };
  const maps = [...new Set(steps.map((x) => x.map))];
  // the map's extra fight stops: city and world one hard fight; the country a hard fight and the belt exam, the tournament on its step
  const extra = {};
  for (const m of maps) {
    const fs = steps.map((x, i) => [x, i]).filter(([x]) => x.map === m && x.kind === 'fight').map(([, i]) => i);
    if (m === 'country') {
      const t = fs.find((i) => steps[i].tourney), other = fs.filter((i) => i !== t), xy = shuffle(rng, ['hard', 'belt']);
      extra[t] = [xy[0]]; if (other.length) extra[other[rng.int(other.length)]] = [xy[1]]; else extra[t].push(xy[1]);
    } else if (fs.length) extra[fs[rng.int(fs.length)]] = ['hard'];
  }
  let events = 0;
  const used = {};   // map -> kinds placed (shop / teacher once a map)
  for (let s = 0; s < steps.length; s++) {
    const x = steps[s], stops = [], u = (used[x.map] = used[x.map] || {});
    if (x.kind === 'boss') stops.push({ kind: 'boss', opp: opps[rng.int(3)], form: 0 });
    else if (x.kind === 'fight') {
      const [a, b, c] = two(), ex = extra[s] || [];
      const cost = () => (x.map === 'country' ? RP.travel.countryMin + rng.int(RP.travel.countryMax - RP.travel.countryMin + 1) : 0);
      stops.push({ kind: 'fight', opp: a, form: form(), cost: cost() });
      if (x.tourney) stops.push({ kind: 'tourney', opp: [b, c], form: [form(), form()], cost: cost() });
      else if (ex.length < 2) stops.push({ kind: 'fight', opp: b, form: form(), cost: cost() });
      for (const k of ex) stops.push({ kind: k, opp: k === 'hard' ? c : (x.tourney ? b : c), form: form(), cost: cost() });
    } else if (x.kind === 'camp') {
      const caps = shuffle(rng, Object.keys(RP.perks.camps)).slice(0, 3), fares = shuffle(rng, RP.travel.fares.slice());
      caps.forEach((cap, i) => stops.push({ kind: 'camp', city: cap, fare: fares[i] }));
    } else {
      const heal = RP.pools.heal[rng.int(RP.pools.heal.length)];
      stops.push({ kind: heal });
      let pool = RP.pools[x.map].filter((k) => !(k === 'shop' && u.shop >= 1) && !(k === 'teacher' && u.teacher >= RP.caps.teacherPerMap) && k !== 'event');
      const wantEvent = events < RP.caps.events && rng.float() < RP.events.chance && pool.length >= 1;
      if (wantEvent) { stops.push({ kind: 'event' }); events++; }
      pool = shuffle(rng, pool);
      while (stops.length < RP.fork.placeStops && pool.length) stops.push({ kind: pool.shift() });
      for (const st of stops) u[st.kind] = (u[st.kind] || 0) + 1;
    }
    out.push({ s, map: x.map, kind: x.kind, stops: shuffle(rng, stops), links: null });
  }
  // links: stop i of step s -> stops of step s+1
  for (let s = 0; s < out.length - 1; s++) {
    const A = out[s].stops.length, B = out[s + 1].stops.length;
    if (out[s].kind === 'boss' || B === 1) { out[s].links = Array.from({ length: A }, () => [...Array(B).keys()]); continue; }
    const max = Math.min(RP.fork.linkMax, B - 1);
    for (let tries = 0; ; tries++) {
      const L = Array.from({ length: A }, () => new Set());
      for (let j = 0; j < B; j++) L[rng.int(A)].add(j);                       // every next stop has a road in
      for (const l of L) if (!l.size) l.add(rng.int(B));
      for (const l of L) if (l.size < max && rng.float() < 0.5) l.add(rng.int(B));
      if (L.every((l) => l.size >= 1 && l.size <= max) && [...Array(B).keys()].every((j) => L.some((l) => l.has(j)))) { out[s].links = L.map((l) => [...l].sort()); break; }
      if (tries > 200) throw new Error('links: no draw');
    }
  }
  out[out.length - 1].links = out[out.length - 1].stops.map(() => []);
  return out;
}
// the place-value arms: the SAME drawn map with one kind taken out - a place stop of that kind becomes a kind of its map's pool
// not on that step (rest <-> doctor for the heals), a fight extra (hard / belt / tourney) an ordinary fight with the same man
export function ablate(RP, M, without) {
  if (!without) return M;
  return M.map((x) => ({ ...x, stops: x.stops.map((t) => {
    if (t.kind !== without) return t;
    if (['hard', 'belt'].includes(t.kind)) return { ...t, kind: 'fight' };
    if (t.kind === 'tourney') return { kind: 'fight', opp: t.opp[0], form: t.form[0], cost: t.cost };
    const have = new Set(x.stops.map((q) => q.kind));
    const alt = ['rest', 'doctor'].includes(t.kind) ? RP.pools.heal.filter((k) => k !== t.kind) : RP.pools[x.map].concat(RP.pools.heal).filter((k) => k !== without && k !== 'event' && !have.has(k));
    return { kind: alt[0] || 'rest' };
  }) }));
}
// every road from the start to the champion: the list of stop indices a step
export function routes(M) {
  const res = [];
  const walk = (s, i, path) => { const p = path.concat([i]); if (s === M.length - 1) { res.push(p); return; } for (const j of M[s].links[i]) walk(s + 1, j, p); };
  for (let i = 0; i < M[0].stops.length; i++) walk(0, i, []);
  return res;
}
export const boutsOf = (M, route) => route.reduce((n, i, s) => { const k = M[s].stops[i].kind; return n + (k === 'tourney' ? 2 : ['fight', 'hard', 'belt', 'boss'].includes(k) ? 1 : 0); }, 0);
// the fork rule and rule 7's guarantees; returns a list of what is broken (empty = good)
export function checkMap(RP, M, steps = RP.steps) {
  const bad = [], per = {};
  let events = 0;
  M.forEach((x, s) => {
    const k = x.stops.map((t) => t.kind), m = (per[x.map] = per[x.map] || {});
    for (const t of k) m[t] = (m[t] || 0) + 1;
    if (x.kind === 'boss' && k.length !== 1) bad.push(s + ' boss stops');
    if (x.kind !== 'boss' && (k.length < 2 || k.length > 3)) bad.push(s + ' stops ' + k.length);
    if (x.kind === 'place' && new Set(k).size !== k.length) bad.push(s + ' two of a kind');
    if (k.filter((t) => t === 'event').length > 1) bad.push(s + ' two events');
    events += k.filter((t) => t === 'event').length;
    if (x.kind === 'fight') { const o = x.stops.filter((t) => t.kind === 'fight').map((t) => t.opp); if (new Set(o).size !== o.length) bad.push(s + ' same man twice'); }
    if (s < M.length - 1 && x.kind !== 'boss' && M[s + 1].stops.length > 1) {
      const B = M[s + 1].stops.length;
      x.links.forEach((l, i) => { if (l.length < 1 || l.length > Math.min(RP.fork.linkMax, B - 1)) bad.push(s + '.' + i + ' links ' + l.length); });
      for (let j = 0; j < B; j++) if (!x.links.some((l) => l.includes(j))) bad.push((s + 1) + '.' + j + ' no road in');
    }
    if (s < M.length - 1 && (x.kind === 'boss' || M[s + 1].stops.length === 1) && x.links.some((l) => l.length !== M[s + 1].stops.length)) bad.push(s + ' boss not met by all');
  });
  if (events > RP.caps.events) bad.push('events ' + events);
  for (const [m, c] of Object.entries(per)) {
    if (!(c.rest || c.doctor)) bad.push(m + ' no rest or doctor');
    if ((c.shop || 0) > RP.places.shop.buysPerMap) bad.push(m + ' shops ' + c.shop);
    if ((c.teacher || 0) > RP.caps.teacherPerMap) bad.push(m + ' teachers ' + c.teacher);
    if ((c.hard || 0) !== RP.caps.hardPerMap) bad.push(m + ' hard ' + (c.hard || 0));
    if (m === 'country' && (c.belt !== 1 || c.tourney !== 1)) bad.push('country belt ' + c.belt + ' tourney ' + c.tourney);
    if (m !== 'country' && (c.belt || c.tourney)) bad.push(m + ' has belt / tourney');
  }
  const fights = steps.filter((x) => x.kind === 'fight' || x.kind === 'boss').length;
  for (const r of routes(M)) { const n = boutsOf(M, r), t = r.some((i, s) => M[s].stops[i].kind === 'tourney'); if (n !== fights + (t ? 1 : 0)) { bad.push('route bouts ' + n); break; } }
  return bad;
}
