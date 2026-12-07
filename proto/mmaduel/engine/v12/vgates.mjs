// MMACORE3: the eleven machine gates of the v1.2 patch (section 10), asked of any ruleset through an adapter (vmodel.mjs
// for v11 / v12, vmodel_v10.mjs for v1.0). Each gate returns { pass, cases, info }; cases are the failing examples.
const uniq = (a) => [...new Set(a)];
const G6 = ['OPEN_GUARD', 'CLOSED_GUARD', 'HALF_GUARD', 'SIDE_CONTROL', 'MOUNT', 'BACK_CONTROL'];
export const FIGHTERS = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const SHORT = { fighter_pressure_boxer: 'Boxer', fighter_kickboxer: 'Kickboxer', fighter_chain_wrestler: 'Wrestler', fighter_bjj_technician: 'BJJ' };

// Reachable (range, position, status) states for one pairing: BFS over both fighters' deck cards + basic actions, each
// resolved on its success and its fail projection, plus the knockdown / LIMPING edges and the rule edges.
export function explore(M, fa, fb, actors = [0, 1]) {
  const start = M.newState(fa, fb), seen = new Map([[M.key(start), start]]), q = [start];
  const ids = [uniq(M.deck(fa)).concat(M.basicActs), uniq(M.deck(fb)).concat(M.basicActs)];
  while (q.length) {
    const st = q.shift(), next = M.ruleEdges(st);
    for (const pi of actors) for (const id of ids[pi]) {
      if (!M.legal(st, pi, id)) continue;
      for (const z of M.zones(id)) {
        for (const o of ['success', 'fail']) next.push(M.step(st, pi, id, z, o));
        const kd = M.kdEdge(st, pi, id, z), lp = M.limpEdge(st, pi, id, z);
        if (kd) next.push(kd); if (lp) next.push(lp);
      }
    }
    for (const n of next) {
      if (n.over) continue;
      const r = M.refill(n), k = M.key(r);
      if (!seen.has(k)) { seen.set(k, r); q.push(r); }
    }
  }
  return seen;
}
const pairs = () => FIGHTERS.flatMap((a) => FIGHTERS.map((b) => [a, b]));
export function allStates(M) {
  if (M._all) return M._all;
  const out = [];
  for (const [a, b] of pairs()) for (const st of explore(M, a, b).values()) out.push({ fa: a, fb: b, st });
  return (M._all = out);
}
const fid = (x, pi) => (pi === 0 ? x.fa : x.fb);

// 1 Soft-lock: every reachable non-terminal state leaves each fighter a legal basic action (empty hand, full tank).
export function gateSoftLock(M) {
  const cases = [], deckLocks = new Set(), zeroSta = new Set(), keys = new Set();
  for (const x of allStates(M)) {
    keys.add(M.key(x.st));
    for (const pi of [0, 1]) {
      const p = M.pos(x.st, pi), basic = M.basicActs.some((id) => M.legal(x.st, pi, id));
      if (!basic) cases.push(SHORT[fid(x, pi)] + ' at ' + p + (p === 'STANDING' ? ' ' + x.st.range : ''));
      const meaningful = (id) => !['RECOVERY', 'SETUP', 'SPECIAL', 'FEINT', 'MOMENTUM'].includes(M.C[id].kind || '') && !['RECOVERY', 'SETUP'].includes(M.C[id].type || '') && (M.C[id].kind || M.C[id].type) !== 'REACTION';
      if (!basic && !uniq(M.deck(fid(x, pi))).some((id) => meaningful(id) && M.legal(x.st, pi, id))) deckLocks.add(SHORT[fid(x, pi)] + ' at ' + p + (p === 'STANDING' ? ' ' + x.st.range : ''));
      if (M.basicActs.length) {
        const s = M.refill(x.st); s.f[pi].sta = 0;
        if (!M.basicActs.some((id) => M.legal(s, pi, id))) zeroSta.add(p + (p === 'STANDING' ? ' ' + s.range : ''));
      }
    }
  }
  const c = uniq(cases);
  return { pass: c.length === 0, cases: c, info: keys.size + ' reachable states; with no legal attack / move / position card in the whole deck either (Recover Breath and setups do not count): ' + (deckLocks.size ? [...deckLocks].join('; ') : 'none') + (M.basicActs.length ? '; at 0 stamina no basic action at: ' + ([...zeroSta].join(', ') || 'none') : '') };
}

// 2 Starter range coverage (3): Step In from LONG with an empty hand; 2+ standing attacks at MID / CLOSE in the deck.
export function gateRange(M) {
  const cases = [], info = [];
  for (const f of FIGHTERS) {
    const st = M.newState(f, f); st.range = 'LONG';
    const step = M.basicActs.some((id) => M.legal(st, 0, id) && M.pos(M.step(st, 0, id, M.zones(id)[0], 'success'), 0) === 'STANDING' && M.step(st, 0, id, M.zones(id)[0], 'success').range === 'MID');
    let atk = 0; const longOK = [], entry = [], ranger = [];
    for (const id of M.deck(f)) {
      for (const r of ['MID', 'CLOSE']) { const s = M.newState(f, f); s.range = r; if (M.attackFamily(id, M.zones(id)[0]) && M.legal(s, 0, id) && M.C[id].kind !== 'FEINT') { atk++; break; } }
      const s = M.newState(f, f); s.range = 'LONG'; if (M.legal(s, 0, id)) longOK.push(id);
      const c = M.C[id];
      if (c.kind === 'REACTION' || c.type === 'REACTION') { const s2 = M.newState(f, f); if (['single_leg', 'double_leg', 'clinch_entry'].some((a) => M.C[a] && M.rxFits(s2, id, a, null))) entry.push(id); }
      if (['MOVE', 'CAGE'].includes(c.kind) || c.push || c.type === 'MOVEMENT') ranger.push(id);
    }
    if (!step) cases.push(SHORT[f] + ': no Step In fallback at LONG');
    if (atk < 2) cases.push(SHORT[f] + ': ' + atk + ' standing attacks at MID/CLOSE');
    info.push(SHORT[f] + ' attacks ' + atk + ', LONG actions ' + uniq(longOK).length + ', anti-entry ' + uniq(entry).length + ', range cards ' + uniq(ranger).length);
    if (!uniq(longOK).length || !entry.length || !ranger.length) info.push(SHORT[f] + ' misses a section-3 item');
  }
  return { pass: cases.length === 0, cases, info: info.join('; ') };
}

// 3 / 4 Ground escape and ground offence: each starter, each BOTTOM / TOP node, a legal edge (deck card or basic).
function ground(M, f, pos, top) {
  const st = M.newState(f, 'fighter_chain_wrestler'); st.ground = { pos, top: top ? 0 : 1 }; st.clinch = false;
  return M.refill(st);
}
export function gateGroundEscape(M) {
  const cases = [];
  for (const f of FIGHTERS) for (const g of G6) {
    const st = ground(M, f, g, false), from = M.pos(st, 0);
    const ok = uniq(M.deck(f)).concat(M.basicActs).some((id) => M.legal(st, 0, id) && M.zones(id).some((z) => { const n = M.step(st, 0, id, z, 'success'); return M.pos(n, 0) !== from && !n.over; }));
    if (!ok) cases.push(SHORT[f] + ' at ' + g + '_BOTTOM');
  }
  return { pass: !cases.length, cases, info: '' };
}
export function gateGroundOffence(M) {
  const cases = [], dis = [];
  for (const f of FIGHTERS) for (const g of G6) {
    const st = ground(M, f, g, true), from = M.pos(st, 0);
    let ok = false;
    for (const id of uniq(M.deck(f)).concat(M.basicActs)) {
      if (!M.legal(st, 0, id)) continue;
      const c = M.C[id];
      if ((c.kind === 'STRIKE' || c.type === 'STRIKE') && M.attackFamily(id, M.zones(id)[0])) { ok = true; break; }
      const n = M.step(st, 0, id, M.zones(id)[0], 'success'), to = M.pos(n, 0);
      if (to.endsWith('_TOP') && to !== from) { ok = true; break; }
      if (to === 'STANDING') dis.push(SHORT[f] + ' ' + g);
    }
    if (!ok) cases.push(SHORT[f] + ' at ' + g + '_TOP');
  }
  return { pass: !cases.length, cases, info: dis.length ? 'a disengage also legal at: ' + uniq(dis).join(', ') : '' };
}

// 5 Position reachability: every submission card's source state, reached by its own starter's actions alone.
const isSub = (M, id) => { const c = M.C[id]; return c.kind === 'SUB' || c.type === 'SUBMISSION'; };
export function gateSubReach(M) {
  const cases = [], info = [];
  for (const f of FIGHTERS) {
    const subs = uniq(M.deck(f)).filter((id) => isSub(M, id));
    if (!subs.length) continue;
    const states = [...explore(M, f, 'fighter_chain_wrestler', [0]).values()];
    for (const id of subs) {
      const srcs = M.C[id].source_positions || [null];
      for (const src of srcs) {
        const ok = states.some((s) => (src == null || M.pos(s, 0) === src) && M.legal(s, 0, id));
        if (!ok) cases.push(SHORT[f] + ' ' + id + (src ? ' from ' + src : ''));
        else info.push(SHORT[f] + ' ' + id + (src ? '@' + src : ''));
      }
    }
  }
  return { pass: !cases.length, cases, info: 'reached: ' + info.join(', ') };
}

// 6 Finish reachability (patch 6 routes): Boxer head + body pressure with a setup; Kickboxer legs + body kicks; Wrestler a
// ground strike from SIDE_CONTROL / MOUNT top; BJJ a submission from a reachable source. Own actions only.
export function gateFinish(M) {
  const cases = [], info = [];
  for (const f of FIGHTERS) {
    const states = [...explore(M, f, 'fighter_pressure_boxer', [0]).values()];
    const legalAt = (pred, posOK) => uniq(M.deck(f)).concat(M.basicActs).filter((id) => states.some((s) => posOK(M.pos(s, 0)) && M.legal(s, 0, id) && M.zones(id).some((z) => pred(id, z))));
    const fam = (id, z) => String(M.attackFamily(id, z) || '');
    const strike = (id) => M.C[id].kind === 'STRIKE' || M.C[id].type === 'STRIKE';
    let ok, what;
    if (f === 'fighter_pressure_boxer') {
      const head = legalAt((id, z) => strike(id) && z === 'HEAD' && fam(id, z), (p) => p === 'STANDING'), body = legalAt((id, z) => strike(id) && z === 'BODY' && fam(id, z), (p) => p === 'STANDING');
      const setup = uniq(M.deck(f)).filter((id) => ['SETUP', 'SPECIAL', 'MOMENTUM', 'FEINT'].includes(M.C[id].kind) || M.C[id].type === 'SETUP');
      ok = head.length && body.length && setup.length; what = 'head ' + head.length + ' / body ' + body.length + ' / setup ' + setup.length;
    } else if (f === 'fighter_kickboxer') {
      const legs = legalAt((id, z) => strike(id) && z === 'LEGS', (p) => p === 'STANDING'), bk = legalAt((id, z) => strike(id) && z === 'BODY' && /KICK/.test(fam(id, z) + (M.C[id].family || '') + (M.C[id].tags || []).join()), (p) => p === 'STANDING');
      ok = legs.length && bk.length; what = 'legs ' + legs.length + ' / body kicks ' + bk.length;
    } else if (f === 'fighter_chain_wrestler') {
      const gnp = legalAt((id, z) => strike(id) && !!fam(id, z), (p) => p === 'SIDE_CONTROL_TOP' || p === 'MOUNT_TOP');
      ok = gnp.length; what = 'strikes from side control / mount top: ' + (gnp.join(',') || 'none');
    } else {
      const sub = legalAt((id) => isSub(M, id), () => true);
      ok = sub.length; what = 'submissions legal somewhere reachable: ' + (sub.join(',') || 'none');
    }
    if (!ok) cases.push(SHORT[f] + ': ' + what); info.push(SHORT[f] + ' ' + what);
  }
  return { pass: !cases.length, cases, info: info.join('; ') };
}

// 7 Reaction coverage: every attack (fighter, family, target, range, position) has a legal UNIVERSAL response while a
// token is available; the specialist coverage (reaction cards of the defender's deck) is reported apart.
export function gateCoverage(M) {
  const un = new Map(), spec = new Map();
  let n = 0;
  for (const x of allStates(M)) for (const a of [0, 1]) {
    const d = 1 - a, att = fid(x, a), def = fid(x, d);
    for (const id of uniq(M.deck(att)).concat(M.basicActs)) {
      if (!M.legal(x.st, a, id)) continue;
      for (const z of M.zones(id)) {
        const fam = M.attackFamily(id, z);
        if (!fam) continue;
        n++;
        const key = SHORT[def] + ' v ' + fam + (z ? '@' + z : '') + ' ' + M.pos(x.st, d) + (M.pos(x.st, d) === 'STANDING' ? ' ' + x.st.range : '');
        if (!M.basicRx.some((r) => M.rxLegal(x.st, d, r) && M.rxFits(x.st, r, id, z))) un.set(key, (un.get(key) || 0) + 1);
        if (!uniq(M.deck(def)).filter((r) => (M.C[r].kind || M.C[r].type) === 'REACTION').some((r) => M.rxLegal(x.st, d, r) && M.rxFits(x.st, r, id, z))) spec.set(key, (spec.get(key) || 0) + 1);
      }
    }
  }
  const byFam = {}; for (const k of spec.keys()) { const f = k.split(' v ')[1].split(' ')[0]; byFam[f] = (byFam[f] || 0) + 1; }
  return { pass: un.size === 0, cases: [...un.keys()], info: n + ' attack cases; unanswered by a universal response ' + un.size + ' kinds; unanswered by the defender\'s own reaction cards ' + spec.size + ' kinds (' + Object.entries(byFam).map(([k, v]) => k + ' ' + v).join(', ') + ')', spec: [...spec.keys()] };
}

// 8 Block contest: no reaction (card or basic) leaves an attack it answers with no effect for certain.
export function gateBlock(M) {
  const cases = [], worst = {};
  const rx = uniq(FIGHTERS.flatMap((f) => M.deck(f)).filter((r) => (M.C[r].kind || M.C[r].type) === 'REACTION').concat(M.basicRx));
  const atks = uniq(FIGHTERS.flatMap((f) => M.deck(f)).concat(M.basicActs));
  for (const fa of FIGHTERS) for (const fd of FIGHTERS) {
    const st = M.newState(fa, fd);
    const places = [['MID', null], ['CLOSE', null], ...G6.flatMap((g) => [[null, { pos: g, top: 0 }], [null, { pos: g, top: 1 }]])];
    for (const [range, g] of places) {
      const s = M.refill(st); if (range) s.range = range; if (g) { s.ground = g; s.clinch = false; }
      for (const id of atks) {
        if (!M.legal(s, 0, id)) continue;
        for (const z of M.zones(id)) for (const r of rx) {
          if (!M.rxLegal(s, 1, r)) continue;
          const p = M.negateProb(s, 1, r, id, z);
          worst[r] = Math.max(worst[r] || 0, p);
          if (p >= 1) cases.push(r + ' v ' + id + (z ? '@' + z : '') + ' (' + SHORT[fa] + ' v ' + SHORT[fd] + ')');
        }
      }
    }
  }
  return { pass: !cases.length, cases: uniq(cases), info: 'highest chance a reaction alone cancels an attack: ' + Object.entries(worst).map(([k, v]) => k + ' ' + Math.round(100 * v)).join(', ') };
}
