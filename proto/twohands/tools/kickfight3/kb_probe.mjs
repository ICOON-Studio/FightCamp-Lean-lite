// KICKFIGHT3 (S599) probe - Step in reads the height. Built on KICKFIGHT2's kb_probe.mjs (same population, bots, counts).
//   node proto/twohands/tools/kickfight3/kb_probe.mjs mode=kk|bk|bx|think|premium|trial seed=1 n=240 lv=1|2 [seeds=1,2,3,4] [kick=4,6,8] [tune=k:v,...] [bot=k:v,...] [pol=...]
// kk = kickboxer v kickboxer; bk = a boxing-deck man v a kickboxing-deck man (both orders); bx = boxer v boxer (the Cross baseline);
// think = red answers every hidden kick by one fixed rule pol= (in|body|head|roll|back|trade|read|readB|readR|readK);
// premium = every policy over seeds=, n= a seed each: the reader (LOW Step in, HIGH Block high, fixed before the run) minus the best fixed one;
// trial = one printed kk bout, every Step in against a kick with its height, range and outcome, then a 24-bout kk run.
import * as R from '../../core/fight4_rules.mjs'; import * as B from '../../core/fight4_bots.mjs';
const A = Object.fromEntries(process.argv.slice(2).map((x) => x.split('='))), mode = A.mode || 'kk', lv = +(A.lv || 1);
const KS = (A.kick || '4,6,8').split(',').map(Number), SEEDS = (A.seeds || A.seed || '1').split(',').map(Number), N = +(A.n || (mode === 'trial' ? 24 : 240));
if (A.tune) for (const kv of A.tune.split(',')) { const [k, v] = kv.split(':'); R.TUNE[k] = +v; }
if (A.bot) for (const kv of A.bot.split(',')) { const [k, v] = kv.split(':'); B.BOT[k] = +v; }
if (A.card) for (const kv of A.card.split(',')) { const [k, v] = kv.split(':'), [id, f] = k.split('.'); R.CARDS[id][f] = +v; }
const ids = Object.keys(R.POOL), pairs = []; for (const a of ids) for (const b of ids) if (a !== b) pairs.push([a, b]);
const man = (id, ks) => ({ ...R.POOL[id], id, a: { ...R.POOL[id].a, kick: ks } });
const P1 = { body: { t: 'block', zone: 'body' }, head: { t: 'block', zone: 'head' }, in: { t: 'in' }, roll: { t: 'roll' }, back: { t: 'back' }, trade: { t: 'trade' } };
const READS = { read: ['in', 'head'], readB: ['body', 'head'], readR: ['in', 'roll'], readK: ['in', 'back'] };   /* [LOW, HIGH] */
const hidden = (G) => G.kb && R.TUNE.kickHide && R.CARDS[G.cur.combo[0]].line === 'kick';
function polAnswer(G, r, bot, pol) { if (!hidden(G)) return bot.answer(G, r); const A0 = R.answers(G), hi = R.kickHigh(G.cur.combo[0]), key = READS[pol] ? READS[pol][hi ? 1 : 0] : pol, want = P1[key];
  if (want.t === 'trade') { const b = bot.answer(G, r); if (b.t === 'trade') return b; return A0.find((a) => a.t === 'trade') || b; }
  return A0.find((a) => a.t === want.t && (!want.zone || a.zone === want.zone)) || bot.answer(G, r); }
function run(seed, pol, verbose) {
  const out = { side: [0, 0, 0], boxer: [0, 0, 0], leadsK: 0, inLeadK: {}, leadsAll: 0, inLeadAll: {}, kicks: {}, legsHurt: 0, legsEnd: 0, how: {}, ansK: { low: {}, high: {} }, checks: [0, 0], high: 0, kickN: 0, inK: {} };
  function play(i, vb) { const [a, b] = pairs[i % pairs.length], s = seed * 100003 + i, bx = mode === 'bk' ? Math.floor(i / pairs.length) % 2 : -1;
    const deck = mode === 'bk' ? [bx === 0 ? 'boxing' : 'kickboxing', bx === 1 ? 'boxing' : 'kickboxing'] : mode === 'bx' ? 'boxing' : 'kickboxing';
    const ks = [0, 1].map((j) => (deck === 'kickboxing' || (Array.isArray(deck) && deck[j] === 'kickboxing') ? KS[(i + j) % KS.length] : R.TUNE.bxKick));
    const G = R.newGame(man(a, ks[0]), man(b, ks[1]), s, deck), r = [R.rngOf(s * 7 + 3), R.rngOf(s * 11 + 5)], bots = [B.oddsBot(lv), B.oddsBot(lv)]; let g = 0, hurtAt = 0;
    while (!G.over && g++ < 3000) {
      if (G.phase === 'lead') { const p = bots[G.lead].lead(G, r[G.lead]), kbMan = G.f[G.lead].deck === 'kickboxing';
        if (p.combo.length) { out.leadsAll++; for (const id of new Set(p.combo)) out.inLeadAll[id] = (out.inLeadAll[id] || 0) + 1; if (kbMan) { out.leadsK++; for (const id of new Set(p.combo)) out.inLeadK[id] = (out.inLeadK[id] || 0) + 1; } }
        R.setLead(G, p); }
      else if (G.phase === 'answer') { const o = 1 - G.cur.k, hk = hidden(G), a = pol && o === 0 ? polAnswer(G, r[o], bots[o], pol) : bots[o].answer(G, r[o]);
        const c0 = G.cur.combo[0], h = hk ? (R.kickHigh(c0) ? 'high' : 'low') : '', d0 = R.dist(G), L0 = G.log.length, lead = G.cur.k;
        if (hk) { out.kickN++; if (h === 'high') out.high++; const key = R.ansKey(a); out.ansK[h][key] = (out.ansK[h][key] || 0) + 1; }
        R.setAnswer(G, a);
        if (hk && a.t === 'in') { const e = G.log.slice(L0).find((x) => x.p && x.k === lead && x.id === c0), st = G.log.slice(L0).find((x) => x.note && /steps in|caught stepping/.test(x.t || x.s || x.msg || ''));
          const res = e ? e.res : 'not thrown', q = ((out.inK[h + ':' + c0] ||= {})); q[res] = (q[res] || 0) + 1;
          if (vb) console.log(`  STEPIN R${G.round} x${G.ex + 1} ${G.f[o].n} v ${R.CARDS[c0].n} (${h.toUpperCase()}) from ${R.RANGE_N[d0]}: ${st ? (st.t || st.s || st.msg) : '?'} -> kick ${res}${e && e.dmg ? ' ' + e.dmg + ' dmg' : ''}, now ${R.RANGE_N[R.dist(G)]}, lead to ${G.f[G.lead]?.n ?? '-'}`); } }
      else if (G.phase === 'react') R.react(G, bots[G.win.who].react(G, r[G.win.who]));
      else for (const k of [0, 1]) if (G.cornerDone[k] === null) R.setCorner(G, k, R.cornerAuto(G, k));
      if (!hurtAt && G.f.some((f) => R.hurtLegs(f))) hurtAt = 1; }
    const w = G.winner; out.side[w < 0 ? 2 : w]++; if (bx >= 0) out.boxer[w < 0 ? 2 : w === bx ? 0 : 1]++;
    const hw = G.how.split(' (')[0]; out.how[hw] = (out.how[hw] || 0) + 1;
    for (const e of G.log) if (e.p && R.CARDS[e.id].kb) { const q = (out.kicks[e.id] ||= {}); q[e.res] = (q[e.res] || 0) + 1; if (e.id === 'lowk') { out.checks[1]++; if (e.res === 'checked') out.checks[0]++; } }
    if (hurtAt) out.legsHurt++; if (/legs/.test(G.how)) out.legsEnd++;
    if (vb) console.log(`  ${G.f[0].n} v ${G.f[1].n}: ${w < 0 ? 'draw' : G.f[w].n + ' wins by ' + G.how}, cards ${G.score.join('-')}`); }
  if (verbose) { for (let i = 0; i < +(A.tb || 4); i++) play(i, true); return out; }
  for (let i = 0; i < N; i++) play(i, false);
  return out; }
const pc = (x, t) => Math.round((1000 * x) / Math.max(1, t)) / 10, se = (p, n) => Math.round(1960 * Math.sqrt(Math.max(1e-9, (p / 100) * (1 - p / 100)) / n)) / 10;
function merge(outs) { const m = JSON.parse(JSON.stringify(outs[0])); const addObj = (x, y) => { for (const [k, v] of Object.entries(y)) { if (typeof v === 'number') x[k] = (x[k] || 0) + v; else addObj((x[k] ||= Array.isArray(v) ? [] : {}), v); } };
  for (const o of outs.slice(1)) addObj(m, o); return m; }
function summary(out, n, pol) { return { mode, seeds: SEEDS, n, lv, pol, red: pc(out.side[0], n), redPM: se(pc(out.side[0], n), n), boxer: out.boxer[0] + out.boxer[1] ? pc(out.boxer[0], n) : undefined,
  kickerPlays: Object.fromEntries(Object.entries(out.inLeadK).sort((x, y) => y[1] - x[1]).map(([k, v]) => [k, pc(v, out.leadsK)])),
  allPlays: Object.fromEntries(Object.entries(out.inLeadAll).sort((x, y) => y[1] - x[1]).slice(0, 5).map(([k, v]) => [k, pc(v, out.leadsAll)])),
  trueKicks: pc(['lowk', 'bodyk', 'headk', 'teep'].reduce((t, id) => t + (out.inLeadK[id] || 0), 0), out.leadsK), highShare: pc(out.high, out.kickN),
  legsHurt: pc(out.legsHurt, n), legsEnd: pc(out.legsEnd, n), checkRate: pc(out.checks[0], out.checks[1]), how: out.how, kicks: out.kicks, ansK: out.ansK, inK: out.inK }; }
function run1(s) { const n0 = N; return run(s, A.pol || 'in', true); }   /* trial: bout 0 with red stepping in under every kick, printed */
if (mode === 'premium') { const pols = (A.pols || 'read,in,body,head,roll,back,trade,readB,readR,readK').split(','), rows = {};
  for (const p of pols) { const o = merge(SEEDS.map((s) => run(s, p, false))), n = N * SEEDS.length; rows[p] = { win: pc(o.side[0], n), pm: se(pc(o.side[0], n), n), n }; console.log('KBPOL ' + p + ' ' + JSON.stringify(rows[p])); }
  const fixed = ['in', 'body', 'head', 'roll', 'back', 'trade'].filter((p) => rows[p]), best = fixed.reduce((b, p) => (rows[p].win > rows[b].win ? p : b), fixed[0]);
  console.log('KBPREMIUM ' + JSON.stringify({ read: rows.read?.win, best, bestWin: rows[best].win, premium: Math.round(10 * ((rows.read?.win ?? 0) - rows[best].win)) / 10, rows }));
} else { const trial = mode === 'trial'; if (trial) console.log('KBTRIAL one bout, every Step in against a kick:');
  const outs = SEEDS.map((s, j) => (trial && j === 0 ? merge([run1(s), run(s, null, false)]) : run(s, mode === 'think' ? A.pol || 'read' : null, false))), n = N * SEEDS.length;
  console.log('KBPROBE3 ' + JSON.stringify(summary(merge(outs), n, mode === 'think' ? A.pol || 'read' : undefined))); }
console.log('KBDONE');
