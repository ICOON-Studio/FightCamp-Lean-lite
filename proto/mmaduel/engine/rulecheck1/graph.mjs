// RULECHECK1 check 1 (GRAPH): the positions / ranges / cage states as a directed graph, built by running every card of both
// fighters through the engine's own resolver (force = success, breath and Momentum full), plus the engine's non-card moves
// (knockdown, the downed man's turn ending, the referee, the bell). All 16 matchups.
import { createMatch, cloneState, posOf } from '../v12/state.mjs';
import { legalNow } from '../v12/odds.mjs';
import { resolveSlot } from '../v12/resolve.mjs';
import { take, width } from '../v12/turn.mjs';
import { pmod } from '../v12/state.mjs';
import { F, short, findings } from './load.mjs';

const keyOf = (s) => (s.kd ? 'KD:' + s.kd.down : s.ground ? s.ground.pos + ':top' + s.ground.top : s.clinch ? 'CLINCH' : 'STANDING@' + s.range)
  + (s.cage.on >= 0 && s.cage.n ? '|cage' + s.cage.on + ':' + s.cage.n : '');
const poolOf = (C, fid) => [...new Set([...C.decks[fid], ...C.basics, ...((C.rules.kit || {})[fid] || [])])];
const fresh = (st0, s) => {
  const x = cloneState(st0);
  Object.assign(x, { range: s.range, clinch: s.clinch, ground: s.ground && { ...s.ground }, kd: s.kd && { ...s.kd }, cage: { ...s.cage }, over: null, gseq: [], sub: null });
  for (const f of x.f) { f.sta = st0.rules.maxSta; f.mom = st0.rules.momMax; f.head = 99; f.body = 99; f.legs = 99; }
  return x;
};
// one instance of every content card for each seat, so any card can be tried from any state
function base(C, fa, fb) {
  const st = createMatch(C, fa, fb, 1, {});
  st.log = null;
  st.all = [0, 1].map(() => Object.fromEntries(Object.keys(C.cards).map((id) => { st.inst.push(id); return [id, st.inst.length - 1]; })));
  return st;
}
function playable(st0, s, p, id) {
  const x = fresh(st0, s), c = x.C[id];
  return c.kind !== 'REACTION' && legalNow(x, p, c);
}
function after(st0, s, p, id) {
  const x = fresh(st0, s), c = x.C[id], iid = x.all[p][id];
  x.f[p].hand.push(iid); x.f[p].basics = x.f[p].basics.concat(c.basic ? [iid] : []);
  x.force = 'success'; x.active = p;
  take(x.f[p], c, iid);
  x.plan = { pi: p, cards: [{ iid, zone: c.zones[0] ?? null, start: 0, width: width(c), tell: c.tell, timing: c.timing }] };
  resolveSlot(x, null, 0);
  return x.over ? null : x;
}
const snapS = (x) => ({ range: x.range, clinch: x.clinch, ground: x.ground && { ...x.ground }, kd: x.kd && { ...x.kd }, cage: { ...x.cage } });

export function graphOf(C, fa, fb) {
  const st0 = base(C, fa, fb), start = snapS(st0), nodes = new Map([[keyOf(start), start]]), edges = new Map(), pools = [poolOf(C, fa), poolOf(C, fb)];
  const queue = [start];
  const link = (from, s, by) => {
    const k = keyOf(s), kf = keyOf(from);
    if (!nodes.has(k)) { nodes.set(k, s); queue.push(s); }
    if (!edges.has(kf)) edges.set(kf, new Map());
    if (k !== kf && !edges.get(kf).has(k)) edges.get(kf).set(k, by);
  };
  while (queue.length) {
    const s = queue.shift();
    for (const p of [0, 1]) for (const id of pools[p]) {
      const c = C.cards[id];
      if (!playable(st0, s, p, id)) continue;
      const x = after(st0, s, p, id);
      if (x) link(s, snapS(x), id);
      // a head strike big enough on its best roll knocks a standing man down
      const best = c.kind === 'STRIKE' && c.zones.includes('HEAD') ? c.dmg + pmod(st0.f[p].s.power) + 2 + (c.combo_bonus || 0) + (C.rules.comboMax || 0) : 0;
      if (best >= C.rules.kdDamage && !s.ground && !s.kd) link(s, { ...snapS(fresh(st0, s)), kd: { down: 1 - p, by: p }, clinch: false, cage: { on: -1, n: 0 } }, id + ' (knockdown)');
    }
    if (s.kd) link(s, { ...s, kd: null, range: 'MID' }, '(turn ends / bell)');
    if (s.ground) link(s, { ...s, ground: null, clinch: false, range: 'CLOSE' }, '(referee)');
    link(s, { ...s, cage: { on: -1, n: 0 } }, '(bell)');
  }
  return { st0, nodes, edges, pools, playable: (s, p, id) => playable(st0, s, p, id) };
}
const canReach = (edges, from, goal, skip) => {
  const seen = new Set([from]), q = [from];
  while (q.length) {
    const k = q.shift();
    if (goal(k)) return true;
    for (const [n, by] of edges.get(k) || []) if (!seen.has(n) && !(skip && skip(by))) { seen.add(n); q.push(n); }
  }
  return false;
};

export function checkGraph(C) {
  const out = findings(), notes = findings();
  const owned = new Set(), legalOwned = new Set(), legalAny = new Set(), states = new Set();
  let nodes = 0, edges = 0;
  for (const fa of F) for (const fb of F) {
    const G = graphOf(C, fa, fb), ids = [fa, fb], tag = short(fa) + ' v ' + short(fb);
    nodes += G.nodes.size; for (const e of G.edges.values()) edges += e.size;
    for (const p of [0, 1]) for (const id of G.pools[p]) if (C.cards[id].kind !== 'REACTION') owned.add(short(ids[p]) + ':' + id);
    for (const [k, s] of G.nodes) {
      states.add(k.split('|')[0]);
      for (const p of [0, 1]) {
        for (const id of G.pools[p]) if (G.playable(s, p, id)) legalOwned.add(short(ids[p]) + ':' + id);
        for (const id of Object.keys(C.cards)) if (!legalAny.has(id) && G.playable(s, p, id)) legalAny.add(id);
        const pos = posOf(fresh(G.st0, s), p);
        const mine = G.pools[p].filter((id) => G.playable(s, p, id));
        if (!mine.length) out.add('forced idle: no legal action with the whole deck', short(ids[p]) + ' at ' + pos, 'graph, breath full', tag);
        else if (!mine.some((id) => C.cards[id].basic)) notes.add('no basic action here (idle if the hand has none)', short(ids[p]) + ' at ' + pos, 'graph', tag);
      }
      if (!canReach(G.edges, k, (n) => n.startsWith('STANDING'))) out.add('no way out: standing can never be reached again', k.split('|')[0], 'graph, all edges', tag);
      else if (!canReach(G.edges, k, (n) => n.startsWith('STANDING'), (by) => by.startsWith('('))) notes.add('no way back to the feet by cards alone (only the referee / the turn end / the bell)', k.split('|')[0], 'graph, card edges only', tag);
    }
  }
  for (const k of owned) if (!legalOwned.has(k)) {
    const [f, id] = k.split(':');
    out.add(C.cards[id].kind === 'SUB' ? 'finish card cannot be reached' : 'dead card: its source state is never reached', f + ': ' + id + ' (' + C.cards[id].source_positions.join(',') + ')', 'graph, all 4 opponents');
  }
  for (const [id, c] of Object.entries(C.cards)) if (c.kind !== 'REACTION' && !legalAny.has(id)) out.add('dead card: no matchup ever reaches a state it can be played from', id, 'graph, every content card');
  return { found: out.list(), notes: notes.list(), summary: 'graph: 16 matchups, ' + states.size + ' positions, ' + nodes + ' nodes, ' + edges + ' edges, ' + owned.size + ' owned cards' };
}
