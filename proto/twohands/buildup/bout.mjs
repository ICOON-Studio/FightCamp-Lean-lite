// BUILDUP1 - one grid bout between two BUILDS (a career fighter and his opponent), played by grid_bots fairAction on both
// sides (as tools/grid_sweep.mjs: both men free, info 'none'). Nothing in grid_*.mjs is edited: each build becomes a POOL
// entry + its own DISCIPLINES entry (his chosen ten), and his card TABLE (upgrades + injuries, upgrades.mjs) is swapped
// into CARDS only while he plans and acts. See upgrades.mjs for why the table keeps the engine's card ids.
// build = { name, style, a, skill, brought: [ids], reserve: [ids], ups: [ids], injuries: [ids], coach, scout, corner: bool }
import { newGame, act, POOL, DISCIPLINES, CARDS, stepCost, dist } from '../grid_rules.mjs';
import { fairAction, BOTCFG } from '../grid_bots.mjs';
import { baseCard, tableFor, postsOf, injuryFight } from './upgrades.mjs';
import { cornerBreak } from './corner.mjs';

const IDS = Object.keys(CARDS), BASE = Object.fromEntries(IDS.map((id) => [id, CARDS[id]]));
const install = (A, C) => { for (const id of IDS) CARDS[id] = (BASE[id].type === 'C' ? C : A)[id] || BASE[id]; };
const restore = () => { for (const id of IDS) CARDS[id] = BASE[id]; };

function register(slot, b) { const id = `bu${slot}`, dk = [...b.brought.filter((c) => baseCard(c)), 'guard'];
  DISCIPLINES[id] = { n: 'Career', styles: { [b.style]: dk } };
  POOL[id] = { n: b.name, style: b.style, disc: id, a: { ...b.a }, skill: { ...(b.skill || { boxing: 6 }) } };
  b.tableAll = tableFor([...new Set([...b.brought, ...(b.reserve || [])])], b.ups || [], b.injuries || []);
  b.table = Object.fromEntries(dk.filter((c) => b.tableAll[c]).map((c) => [c, b.tableAll[c]]));
  b.posts = postsOf(b.ups || []); b.inj = injuryFight(b.injuries || []); return id; }

// r: the career's dice (Math.random is also set by the caller, the bots use it). blueIsA: which corner the first build takes.
export function runBout(A, B, r, opts = {}) { BOTCFG.info = 'none'; BOTCFG.reply = 'fair';
  const blueIsA = opts.blueIsA ?? r() < 0.5, builds = blueIsA ? [A, B] : [B, A];
  const G = newGame(register(0, builds[0]), register(1, builds[1])), stat = [0, 1].map(() => ({ corner: [], scoutSaves: 0, posts: 0 }));
  for (const s of [0, 1]) { const f = G.f[s], b = builds[s]; if (b.inj.stMax) { f.stMax = Math.max(6, f.stMax + b.inj.stMax); f.st = Math.min(f.st, f.stMax); } if (b.weightCut) { f.stMax = Math.max(6, f.stMax - 2); f.st = Math.min(f.st, f.stMax); } }
  let h = 0, scoutRound = [0, 0];
  try {
    while (!G.over && h++ < 700) { const k = G.turn, f = G.f[k], o = G.f[1 - k], me = builds[k], op = builds[1 - k];
      install(me.table, me.table); let a = fairAction(G);
      // injuries before the action: a bad leg makes a step away cost 1 more
      if (a.kind === 'step' && me.inj.backCost && dist(a, o) > dist(f, o)) { const c = stepCost(G, k, a.x, a.y); if (f.ap < c + me.inj.backCost) a = { kind: 'end' }; else f.ap -= me.inj.backCost; }
      // SCOUT (camp): once a round, the counter he set does not catch you - you saw it on his tape
      if (me.scout && a.kind === 'card' && CARDS[a.card] && CARDS[a.card].type === 'A' && o.stance && scoutRound[k] !== G.round) { const S = op.table[o.stance.card] || BASE[o.stance.card];
        if (S.answers === CARDS[a.card].kind && S.reach.includes(dist(f, o))) { scoutRound[k] = G.round; o.stance = null; stat[k].scoutSaves++; G.log.push({ k, t: `knows his ${S.n} from the tape: steps round it`, round: G.round }); } }
      const isC = a.kind === 'card' && BASE[a.card] && BASE[a.card].type === 'C'; install(me.table, isC ? me.table : op.table);
      const n0 = G.log.length, r0 = G.round, turn0 = G.turn; act(G, a); const lines = G.log.slice(n0);
      // POST effects of upgrades (upgrades.mjs post:)
      for (const l of lines) { const owner = l.k; if (owner !== 0 && owner !== 1) continue; const ob = builds[owner], vic = G.f[1 - owner];
        if (ob.posts.has('roll') && l.t.startsWith('Pull Counter reads') && !G.over) { vic.ap = Math.max(0, vic.ap - 1); stat[owner].posts++; }
        if (ob.posts.has('pivot') && l.t.startsWith('Check Hook meets him') && !G.over) { vic.heavyLegs = 1; stat[owner].posts++; } }
      if (me.posts.has('turn') && a.card === 'lhook' && lines.some((l) => l.k === k && l.t.startsWith('Lead Hook lands')) && !G.over && G.turn === k && dist(f, o) === 1) { f.angle = 1; stat[k].posts++; }
      if (me.posts.has('breath') && a.card === 'breathe' && G.turn === k) { f.free = 1; stat[k].posts++; }
      // a cut: the guard he ended his turn with blocks 1 less
      if (turn0 !== G.turn || G.over) { if (me.inj.guardLess && f.guard) f.guard = Math.max(0, f.guard - me.inj.guardLess); }
      // THE CORNER between rounds
      if (!G.over && G.round !== r0) for (const s of [0, 1]) if (builds[s].corner) { const res = cornerBreak(G, s, builds[s], r); stat[s].corner.push(res.pick); G.log.push({ k: s, t: `corner: ${res.what}`, round: G.round }); }
    }
  } finally { restore(); }
  const side = (b) => (builds[0] === b ? 0 : 1), sa = side(A), out = (s) => ({ head: G.f[s].head / G.f[s].headMax, body: G.f[s].body / G.f[s].bodyMax, dealt: G.f[s].dealt, ...stat[s] });
  return { win: G.winner === sa ? 1 : G.winner < 0 ? 0.5 : 0, how: G.how, rounds: G.round, A: out(sa), B: out(1 - sa), log: G.log };
}
