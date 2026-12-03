// IRON1 (S596) diagnostic: what the pressure fighter (Iron) does as leader and defender, and what ends his exchanges.
//   node iron_diag.mjs [n=30] [seed=30] [level=1] [opp=silk,ghost] [arm=plain] [tune=k:v] [ironLevel=] [oppLevel=]
// Iron v each opponent, both corners, paired dice. arm = a habit laid on Iron's corner only (plain = none).
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, POOL, CARDS, TUNE, rngOf, dist, planLegal, mvOf } from './fight4_rules.mjs';
import { oddsBot, BOT } from './fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = +v; }
const n = +(arg.n || 30), seed = +(arg.seed || 30), level = +(arg.level || 1), opps = (arg.opp || 'silk,ghost').split(','), me = arg.me || 'iron';
const ib = oddsBot(+(arg.ironLevel || level)), ob = oddsBot(+(arg.oppLevel || level));
const ARMS = {
  plain: ib,
  jabber: { ...ib, lead: (G, r) => { const p = ib.lead(G, r); if (!p.combo.length || CARDS[p.combo[0]].w === 1) return p;
    for (const lt of ['jab', 'bjab', 'stiff']) { const q = { step: p.step, combo: [lt, ...p.combo.filter((x) => x !== lt)].slice(0, TUNE.comboMax) }; if (planLegal(G, q)) return q; } return p; } },
};
ARMS.nofake4 = { ...ib, lead: (G, r) => { const p = ib.lead(G, r); if (!p.feint || p.combo.length <= TUNE.comboMax) return p; const fi = p.fi || 0, q = { ...p, combo: p.combo.filter((_, j) => j !== fi), ...(p.mv ? { mv: [...p.mv.slice(0, fi + 1).map((x, j) => (j === fi ? [...x, ...p.mv[fi + 1]] : x)), ...p.mv.slice(fi + 2)] } : {}) }; delete q.feint; delete q.fi; return planLegal(G, q) ? q : p; } };
ARMS.nofeint = { ...ib, lead: (G, r) => { const p = ib.lead(G, r); if (!p.feint) return p; const fi = p.fi || 0, q = { ...p, combo: p.combo.filter((_, j) => j !== fi), ...(p.mv ? { mv: [...p.mv.slice(0, fi + 1).map((x, j) => (j === fi ? [...x, ...p.mv[fi + 1]] : x)), ...p.mv.slice(fi + 2)] } : {}) }; delete q.feint; delete q.fi; return planLegal(G, q) ? q : p; } };
const arm = ARMS[arg.arm || 'plain'];
const A = {}; const inc = (k, v = 1) => { A[k] = (A[k] || 0) + v; };
let W = 0, M = 0, early = 0; const PW = {};
const hp = (f) => f.head + f.body;
let i = 0; const t0 = Date.now();
for (const o of opps) for (const side of [0, 1]) for (let j = 0; j < n; j++) { const s = seed * 1000 + i++, ids = side ? [o, me] : [me, o], ik = side, G = newGame(ids[0], ids[1], s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)], bots = side ? [ob, arm] : [arm, ob];
  let ex = null, guard = 0;
  const close = () => { if (!ex) return; const I = G.f[ik], O = G.f[1 - ik], dI = ex.oh - hp(O), dO = ex.ih - hp(I), tag = ex.k === ik ? 'L' : 'D';
    inc(tag + '_n'); inc(tag + '_dealt', dI); inc(tag + '_taken', dO); inc(tag + '_stUsedI', ex.ist - I.st); inc(tag + '_stUsedO', ex.ost - O.st);
    const lines = G.log.slice(ex.log);
    for (const l of lines) { if (l.p) { const who = l.k === ik ? 'I' : 'O', role = l.k === ex.k ? 'lead' : 'def'; inc(tag + '_' + who + role + '_' + l.res); inc(tag + '_' + who + role + '_thrown'); if (l.res === 'hit' || l.res === 'crit') inc(tag + '_' + who + role + '_dmg', l.dmg); }
      if (l.lead !== undefined && l.why) inc(tag + '_nextLead_' + (l.lead === ik ? 'I' : 'O') + '_' + l.why.replace(/[^a-z ]/gi, '').split(' ').slice(0, 3).join('_'));
      if (l.clinch) inc(tag + '_clinch_' + (l.k === ik ? 'I' : 'O'));
      if (/too tired/.test(l.t)) inc(tag + '_tooTired_' + (ex.k === ik ? 'I' : 'O')); }
    ex = null; };
  while (!G.over && guard++ < 3000) {
    if (G.phase === 'lead') { close(); const k = G.lead, I = G.f[ik], O = G.f[1 - ik]; ex = { k, log: G.log.length, ih: hp(I), oh: hp(O), ist: I.st, ost: O.st }; const p = bots[k].lead(G, r[k]);
      if (k === ik) { const d0 = dist(G), mv = mvOf(p), d1 = d0 + mv[0].reduce((t, x) => t + (x === 'in' ? -1 : x === 'back' ? 1 : 0), 0);
        inc('lead_d' + d0); inc('lead_st_' + (I.st <= 3 ? 'tired' : I.st <= 7 ? 'low' : 'ok'));
        if (!p.combo.length) inc(mv[0].length ? 'lead_steponly_' + mv[0].join('') : 'lead_breath');
        else { inc('lead_len' + p.combo.length); inc('lead_first_' + p.combo[0]); inc('lead_firstW' + CARDS[p.combo[0]].w); inc('lead_throwD' + d1); if (p.guard) inc('lead_guard'); if (p.feint) inc('lead_feint'); for (const id of p.combo) inc('lead_card_' + id); inc('lead_cost', p.combo.reduce((t, id) => t + CARDS[id].cost, 0)); if (mv.slice(1).some((x) => x.length)) inc('lead_latemv'); if (mv[0].length) inc('lead_pre_' + mv[0].join('')); }
      } else { inc('opp_lead_d' + dist(G)); if (!p.combo.length) inc('opp_lead_' + (mvOf(p)[0].length ? 'steponly' : 'breath')); else { inc('opp_lead_len' + p.combo.length); inc('opp_first_' + p.combo[0]); } }
      setLead(G, p); }
    else if (G.phase === 'answer') { const o2 = 1 - G.cur.k, a = bots[o2].answer(G, r[o2]); const key = (o2 === ik ? 'I_ans_' : 'O_ans_') + (a.t === 'block' ? 'block' + a.zone : a.t === 'trade' ? 'trade_' + a.id : a.t); inc(key); setAnswer(G, a); }
    else if (G.phase === 'react') { const w = G.win.who, c = bots[w].react(G, r[w]); inc((w === ik ? 'I_re_' : 'O_re_') + G.win.kind + '_' + (c.t)); react(G, c); }
    else throw new Error('stuck ' + G.phase); }
  close();
  const win = G.winner === ik ? 1 : G.winner < 0 ? 0.5 : 0; W += win; M++; PW[o] ||= [0, 0]; PW[o][0] += win; PW[o][1]++; if (!G.how.startsWith('the judges')) early++;
  inc('how_' + (G.winner === ik ? 'W_' : G.winner < 0 ? 'D_' : 'L_') + (G.how || 'draw').split(' ').slice(0, 2).join('_'));
  inc('end_stI', G.f[ik].st); inc('end_stO', G.f[1 - ik].st); inc('end_hpI', hp(G.f[ik]) / (G.f[ik].headMax + G.f[ik].bodyMax)); inc('end_hpO', hp(G.f[1 - ik]) / (G.f[1 - ik].headMax + G.f[1 - ik].bodyMax));
  inc('pts_I', G.pts[ik]); inc('pts_O', G.pts[1 - ik]); }
console.log('IRON_DIAG ' + JSON.stringify({ me, n, seed, level, arm: arg.arm || 'plain', tune: arg.tune || '-', bouts: M, win: W / M, early: early / M, pairs: Object.fromEntries(Object.entries(PW).map(([k, [w, m]]) => [k, w / m])), secs: (Date.now() - t0) / 1000, A }));
