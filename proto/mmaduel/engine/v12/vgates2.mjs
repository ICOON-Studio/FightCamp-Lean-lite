// MMACORE3 gates 9-11 (patch 10): inert systems, the stall exploit, bot information parity.
import { FIGHTERS } from './vgates.mjs';
const uniq = (a) => [...new Set(a)];
const deckCards = (M) => uniq(FIGHTERS.flatMap((f) => M.deck(f))).map((id) => M.C[id]);

// 9 Inert systems: each declared resource / status / effect has a producer and a consumer in legal content or a rule.
export function gateInert(M) {
  const deck = deckCards(M), legal = deck.concat(M.basics.map((id) => M.C[id])), rows = [];
  const row = (sys, prod, cons) => rows.push({ sys, prod, cons, ok: !!prod && !!cons });
  const ids = (list) => uniq(list.map((c) => c.id)).join(',');
  if (M.name === 'v10') {
    const gens = deck.filter((c) => (c.tags || []).includes('FEINT') || (c.effects || []).some((e) => e.type === 'GAIN_MOMENTUM'));
    row('Momentum', 'gain on 3+ damage / passives' + (gens.length ? ', ' + ids(gens) : ''), ids(deck.filter((c) => c.momentum_cost > 0)));
    const pushers = Object.values(M.C).filter((c) => (c.effects || []).some((e) => e.type === 'SET_ARENA_ZONE' && e.zone !== 'CENTER'));
    row('Cage edge (PUSH_TO_CAGE)', ids(pushers), ids(deck.filter((c) => c.requirements && c.requirements.requires_arena_edge_self)));
    row('LIMPING', ids(deck.filter((c) => (c.effects || []).some((e) => e.zone === 'LEGS'))), 'EVADE -1 (rule)');
  } else {
    row('Momentum', (deck.some((c) => c.kind === 'FEINT') ? 'baited feint' : '') + ' + referee stand-up', ids(legal.filter((c) => (c.mom || 0) > 0)));
    row('CAGE_PRESSURE', M.v12 ? ids(legal.filter((c) => c.cage_push || c.kind === 'CAGE')) : '', M.v12 ? ids(legal.filter((c) => c.retreat || c.effect_id === 'PIVOT_OUT')) : '');
    row('LIMPING', ids(deck.filter((c) => c.kind === 'STRIKE' && c.zones.includes('LEGS'))), 'EVADE -1' + (M.v12 ? ', retreat +1 stamina' : '') + (deck.some((c) => c.reaction && ['EVADE'].includes(c.reaction.kind)) ? '' : ' (no evade card)'));
    row('RATTLED', ids(deck.filter((c) => c.kind === 'STRIKE' && c.zones.includes('HEAD'))), 'hit score -1');
    row('WINDED', ids(deck.filter((c) => c.kind === 'STRIKE' && c.zones.includes('BODY'))), 'recovery -1');
    row('EXPOSED', ids(deck.filter((c) => c.kind === 'FEINT')), 'hit score +1');
    row('OFF_BALANCE', ids(deck.filter((c) => c.reaction && c.reaction.kind === 'PARRY')), 'reaction -1');
    row('GASSED (fatigue)', 'activation ending at 0 stamina, Sprawl partial', 'recovery -1 / -2');
    // effect handlers: each referenced by a pool card; which ones a starter deck carries
    const cat = uniq(Object.values(M.C).map((c) => c.effect_id).filter(Boolean));
    const inDeck = uniq(legal.map((c) => c.effect_id).filter(Boolean));
    rows.push({ sys: 'effect handlers', prod: cat.length + ' referenced by pool cards', cons: 'in starter decks / basics: ' + inDeck.join(','), ok: true });
    if (M.v12) { // every card that displays a status applies it in the resolver
      for (const c of legal.filter((x) => (x.applies_status || []).length)) {
        const owner = c.basic ? 'fighter_kickboxer' : FIGHTERS.find((f) => M.deck(f).includes(c.id));
        const st = M.newState(owner, 'fighter_pressure_boxer'); st.range = c.legal_ranges && c.legal_ranges.length ? c.legal_ranges[0] : 'MID';
        st.f[1].legs = Math.floor(st.f[1].legsMax / 2) + 2;
        if (!M.legal(st, 0, c.id)) { rows.push({ sys: c.id + ' applies ' + c.applies_status, prod: 'not legal in probe', cons: '', ok: false }); continue; }
        const n = M.step(st, 0, c.id, M.zones(c.id)[0], 'success');
        const okS = c.applies_status.every((s) => (s === 'LIMPING' ? M.S.limping(n.f[1]) : s === 'CAGE_PRESSURE' ? n.cage.on === 1 && n.cage.n >= 1 : true));
        rows.push({ sys: c.id + ' -> ' + c.applies_status.join(','), prod: 'resolver probe', cons: okS ? 'applied' : 'NOT applied', ok: okS });
      }
    }
  }
  const bad = rows.filter((r) => !r.ok);
  return { pass: !bad.length, cases: bad.map((r) => r.sys + ' (producer: ' + (r.prod || 'none') + '; consumer: ' + (r.cons || 'none') + ')'), info: rows.map((r) => r.sys + ' ' + (r.ok ? 'live' : 'INERT')).join('; ') };
}

// 10 Stall exploit: (a) a top man who does nothing is stood up within two of his activations and scores nothing for it;
// (b) the same edge re-taken after the bottom man recovers scores once; (c) the takedown-repeat loop, reported.
const passive = { commit: () => [], read: () => null, react: () => null, act: () => null };
export function gateStall(M) {
  const cases = [], info = [];
  const W = 'fighter_chain_wrestler', B = 'fighter_bjj_technician';
  if (M.name === 'v10') {
    const st = M.newState(W, B); st.ground = { pos: 'SIDE_CONTROL', top: 0 };
    for (let i = 0; i < 4; i++) { st.active = i % 2; M.rules10.startActivation(st); M.rules10.endActivation(st, [passive, passive]); }
    const pts = st.score[0][0].dominant_control;
    if (st.ground) cases.push('passive top at SIDE_CONTROL: never stood up (no referee rule)');
    if (pts > 0) cases.push('passive top scores ' + pts + ' dominant-control points in 2 activations');
    return { pass: !cases.length, cases, info: 'v1.0 has no referee stand-up' };
  }
  { // (a)
    const st = M.newState(W, B); st.log = []; st.ground = { pos: 'HALF_GUARD', top: 0 };
    let stood = -1;
    for (let i = 0; i < 4 && stood < 0; i++) { st.active = i % 2; M.T.playActivation(st, [passive, passive]); if (!st.ground) stood = i; }
    const g = st.score[0][0];
    if (stood < 0 || stood > 2) cases.push('passive top at HALF_GUARD not stood up after 2 of his activations');
    if (g.adv || g.td || g.sub) cases.push('passive top scored ground points');
    info.push('passive top stood up after his activation ' + (stood >= 0 ? (stood / 2 + 1) : 'never'));
  }
  { // (b) edge farm: pass, recover, pass again
    let st = M.newState(W, B); st.ground = { pos: 'OPEN_GUARD', top: 0 };
    const esc = M.v12 ? 'hip_escape_basic' : 'hip_escape';
    const holder = M.v12 ? 0 : 1;
    st = M.step(st, 0, 'guard_pass', null, 'success');
    const s1 = st.score[0][0].adv;
    st.f[1].hand = []; st = M.v12 || M.deck(B).includes(esc) ? M.step(st, 1, esc, null, 'success') : st;
    const back = M.pos(st, 0);
    st.f[0].usedBasics = []; st.f[0].onceAct = [];
    st = M.step(st, 0, 'guard_pass', null, 'success');
    const s2 = st.score[0][0].adv;
    info.push('edge farm: pass ' + s1 + ', bottom recovers to ' + back + ', re-pass total ' + s2 + (holder ? '' : ''));
    if (back === 'OPEN_GUARD_TOP' && s2 > s1) cases.push('the same edge OPEN_GUARD_TOP -> HALF_GUARD_TOP scored twice in one ground sequence (' + s2 + ' advance points)');
  }
  if (M.v12) { // (c) takedown, stand away, takedown: report only
    let st = M.newState(W, B); st.range = 'MID';
    st = M.step(st, 0, 'double_leg', null, 'success'); st = M.step(st, 0, 'stand_away', null, 'success'); st.range = 'MID'; st.f[0].onceAct = [];
    st = M.step(st, 0, 'double_leg', null, 'success');
    info.push('takedown -> stand away -> takedown scores ' + st.score[0][0].td + ' takedowns (2 judge points each; each is contested)');
  }
  return { pass: !cases.length, cases, info: info.join('; ') };
}

// 11 Bot information parity (patch 9): the same bot (same seed) must take the same decision when only hidden information
// changes - the opponent's hand / deck contents, its own draw order, the future RNG, unrevealed plan cards.
function perturb(M, st, me) {
  const s = M.S.cloneState(st); s.inst = st.inst.slice(); s.rng = (st.rng ^ 0x5bd1e995) >>> 0; s.log = null;
  const o = s.f[1 - me], C = M.C;
  const pool = o.hand.concat(o.draw);
  for (const h of o.hand) { const j = o.draw.findIndex((d) => s.inst[d] !== s.inst[h]); if (j >= 0) { const d = o.draw[j]; [s.inst[h], s.inst[d]] = [s.inst[d], s.inst[h]]; } }
  s.f[me].draw = s.f[me].draw.slice().reverse();
  if (s.plan && s.plan.pi !== me) for (const c of s.plan.cards) {
    if (c.revealed || (o.basics && o.basics.includes(c.iid))) continue;
    const x = C[s.inst[c.iid]];
    const j = pool.find((p) => { const y = C[s.inst[p]]; return y.id !== x.id && y.tell === x.tell && y.timing === x.timing && Math.max(1, y.ap) === Math.max(1, x.ap); });
    if (j == null) continue;
    [s.inst[c.iid], s.inst[j]] = [s.inst[j], s.inst[c.iid]];
    const y = C[s.inst[c.iid]]; if (y.zones.length && !y.zones.includes(c.zone)) c.zone = y.zones[0]; if (!y.zones.length) c.zone = null;
  }
  return s;
}
export function gateFairness(M, maxPer = 25) {
  const cases = [], info = [];
  const pols = M.policies();
  const caps = [];
  const spy = (bot) => ({
    commit: (st, pi) => { caps.push({ t: 'commit', st: snap(M, st), pi }); return bot.commit(st, pi); },
    act: (st, pi) => { caps.push({ t: 'act', st: snap(M, st), pi }); return bot.act(st, pi); },
    read: (st, d, k) => { caps.push({ t: 'read', st: snap(M, st), pi: d, k }); return bot.read ? bot.read(st, d, k) : null; },
    react: (st, d, k, opts) => { caps.push({ t: 'react', st: snap(M, st), pi: d, k, opts }); return bot.react(st, d, k, opts); },
  });
  for (let i = 0; i < 4; i++) M.run(FIGHTERS[i], FIGHTERS[(i + 2) % 4], spy(M.captureBot()), spy(M.captureBot()), 1000 + i);
  for (const [name, mk] of Object.entries(pols)) {
    let n = 0, diff = 0;
    const per = {};
    for (const c of caps) {
      per[c.t] = per[c.t] || 0;
      if (per[c.t] >= maxPer) continue;
      if (c.t === 'react' && name.startsWith('FIXED') && c.st.plan && c.k !== 0) continue;
      per[c.t]++; n++;
      const call = (bot, st) => { const s = M.S.cloneState(st); s.log = null; s.inst = st.inst; const v = c.t === 'commit' ? bot.commit(s, c.pi) : c.t === 'act' ? bot.act(s, c.pi) : c.t === 'read' ? (bot.read ? bot.read(s, c.pi, c.k) : null) : bot.react(s, c.pi, c.k, c.opts.slice()); return JSON.stringify(v && v.map ? v.map((x) => [x.iid, x.zone]) : v); };
      if (!mk().commit && (c.t === 'commit')) continue;
      if (!mk().act && c.t === 'act') continue;
      const a = call(mk(), c.st), b = call(mk(), perturb(M, c.st, c.pi));
      if (a !== b) { diff++; if (diff <= 3) cases.push(name + ' ' + c.t + ' changed when only hidden information changed'); }
    }
    info.push(name + ' ' + (n - diff) + '/' + n + ' decisions unchanged');
  }
  return { pass: !cases.length, cases, info: info.join('; ') };
}
function snap(M, st) { const s = M.S.cloneState(st); s.log = null; s.inst = st.inst.slice(); return s; }
