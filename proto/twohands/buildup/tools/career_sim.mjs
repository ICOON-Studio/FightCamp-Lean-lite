// CAREER_SIM (BUILDUP1, seat BUILDER): careers of 15 grid fights on the bots (grid_bots fairAction both sides), seeded.
//   node proto/twohands/buildup/tools/career_sim.mjs one=1 seed=1 style=out       one career, printed fight by fight
//   node proto/twohands/buildup/tools/career_sim.mjs n=18 seed=1 arm=both         n careers per arm (styles rotate)
// arm=build: the whole build-up (camp picks, corner, upgrades, new cards, coach). arm=bare: the CONTROL - the same career
// ladder, growth, injuries and dice, but no camp picks, no corner, no upgrades, no new cards. Same seeds in both arms.
// Prints each feedback loop's numbers (see the report ops/research/gridideas1/BUILDUP1_BUILDER.md).
import { newCareer, offer, camp, weighIn, buildFor, after, between, tierOf, tierName, chooseTen, slotsUsed } from '../career.mjs';
import { runBout } from '../bout.mjs';
import { INJURIES } from '../upgrades.mjs';

const arg = Object.fromEntries(process.argv.slice(2).map((x) => x.split('='))), N = +(arg.n || 18), SEED = +(arg.seed || 1), FIGHTS = +(arg.fights || 15);
const STY = arg.style ? [arg.style] : ['out', 'press', 'counter'];
const rng = (s) => { s = s >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

// the player's policy (a sensible player; the page will let a person choose)
function pickOffer(C, offers, r) { if (offers.length === 1) return offers[0]; const hurt = C.injuries.filter((j) => !INJURIES[j].lasting).length;
  if (hurt >= 2 || C.streak <= -2) return offers[0]; if (hurt || C.streak < 0) return r() < 0.5 ? offers[0] : offers[1]; if (C.streak >= 2 && r() < 0.5) return offers[2]; return offers[1]; }
function campPicks(C, opp) { const heal = C.injuries.some((j) => !INJURIES[j].lasting); if (heal) return ['heal', opp.style === 'counter' || opp.style === 'press' ? 'scout' : 'sharpen']; return ['sharpen', 'scout']; }

function career(i, bare, print) { const style = STY[i % STY.length], r = rng(SEED * 2654435761 + i * 7919); Math.random = r;
  const C = newCareer(style, r, { bare }); if (print) console.log(`CAREER ${i} ${bare ? 'BARE (control)' : 'BUILD'} - ${C.name} (${style}, archetype ${C.arch}) attributes ${JSON.stringify(C.a)}`);
  for (let f = 0; f < FIGHTS; f++) { const did = between(C, r), injIn = C.injuries.length, offers = offer(C, r), o = pickOffer(C, offers, r), prep = camp(C, campPicks(C, o), o, r);
    const wi = weighIn(C, prep, (heavy) => heavy && !C.injuries.includes('ribs'), r), me = buildFor(C, prep, o), ot = chooseTen({ ...o, injuries: [], cards: o.cards, style: o.style }, null);
    const opp = { ...o, brought: ot.brought, reserve: ot.reserve, injuries: [], corner: true, scout: o.tier >= 1 && r() < 0.4 };
    const res = runBout(me, opp, r), row = after(C, o, res, r); row.injIn = injIn; row.did = did; row.tierIdx = o.kind ? 3 : o.tier; row.picks = prep.picks; row.oppUps = o.ups.length;
    if (print) console.log(`  #${String(row.n).padStart(2)} ${row.tier.padEnd(9)} ${String(row.label).padEnd(7)} v ${o.style.padEnd(7)} (${o.arch}, ${o.ups.length} ups, coach ${o.coach}) ${row.win === 1 ? 'WIN ' : row.win === 0 ? 'LOSS' : 'DRAW'} ${String(res.how).padEnd(10)} | $${row.pay} -> $${row.money}  rank ${row.r0}->${row.rank}  camp ${prep.picks.join('+') || '-'}${wi.cut ? ' (weight cut)' : wi.missed ? ' MISSED weight' : ''}  corner ${row.corner.join(',') || '-'}  scout ${row.scoutSaves}  posts ${row.posts}  inj in ${injIn} [${C.injuries.join(',')}]${row.newInj.length ? ` NEW ${row.newInj}` : ''}  deck ${row.deck}/${slotsUsed(C)} slots, ups ${row.ups}${row.reward ? ` +${row.reward.up || row.reward.card}` : ''}${did.length ? `  between: ${did.join(', ')}` : ''}`); }
  if (print) console.log(`  END ${C.w}-${C.l}-${C.d}, ${tierName(tierOf(C))}${C.champ ? ' CHAMPION' : ''}, $${C.money}, coach ${C.coach}, cards ${C.cards.join(' ')}, ups ${C.ups.join(' ')}, injuries [${C.injuries.join(',')}], cuts ${C.cuts}, weeks ${C.weeks}, attributes ${JSON.stringify(C.a)}`);
  return C; }

if (arg.one) { career(+(arg.i || 0), arg.arm === 'bare', true); process.exit(0); }

const pct = (a) => (a.length ? Math.round((100 * a.reduce((x, y) => x + y, 0)) / a.length) : '-'), avg = (a, d = 1) => (a.length ? (a.reduce((x, y) => x + y, 0) / a.length).toFixed(d) : '-');
function arm(bare) { const t0 = Date.now(), Cs = []; for (let i = 0; i < N; i++) Cs.push(career(i, bare, false)); const rows = Cs.flatMap((C) => C.hist.map((h) => ({ ...h, style: C.style })));
  const L = (s) => console.log(s); L(`\n=== ARM ${bare ? 'BARE (control: no camp picks, corner, upgrades, new cards)' : 'BUILD (the whole build-up)'} - ${N} careers x ${FIGHTS} fights, seed ${SEED}, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  L('fight #     ' + [...Array(FIGHTS).keys()].map((i) => String(i + 1).padStart(5)).join(''));
  const by = (fn) => [...Array(FIGHTS).keys()].map((i) => fn(rows.filter((h) => h.n === i + 1)));
  L('win %       ' + by((g) => String(pct(g.map((h) => h.win))).padStart(5)).join(''));
  L('money $k    ' + by((g) => String(avg(g.map((h) => h.money / 1000))).padStart(5)).join(''));
  L('injuries    ' + by((g) => String(avg(g.map((h) => h.inj))).padStart(5)).join(''));
  L('cards owned ' + by((g) => String(avg(g.map((h) => h.deck))).padStart(5)).join(''));
  L('upgrades    ' + by((g) => String(avg(g.map((h) => h.ups))).padStart(5)).join(''));
  L('tier (0-3)  ' + by((g) => String(avg(g.map((h) => h.tierIdx))).padStart(5)).join(''));
  L('opp ups     ' + by((g) => String(avg(g.map((h) => h.oppUps))).padStart(5)).join(''));
  const W = (f) => pct(rows.filter(f).map((h) => h.win)), n = (f) => rows.filter(f).length;
  L(`win % by tier: ${['Regional', 'National', 'Contender', 'Title'].map((t, i) => `${t} ${W((h) => h.tierIdx === i)} (n ${n((h) => h.tierIdx === i)})`).join(', ')}`);
  L(`win % by offer: ${['tuneup', 'even', 'stepup', 'title', 'defence'].map((l) => `${l} ${W((h) => h.label === l)} (n ${n((h) => h.label === l)})`).join(', ')}`);
  L(`win % by style: ${['out', 'press', 'counter'].map((s) => `${s} ${W((h) => h.style === s)}`).join(', ')}`);
  L(`fights 1-5 ${W((h) => h.n <= 5)} / 6-10 ${W((h) => h.n > 5 && h.n <= 10)} / 11-15 ${W((h) => h.n > 10)}`);
  L(`ends: record ${avg(Cs.map((C) => C.w))}-${avg(Cs.map((C) => C.l))}, champions ${pct(Cs.map((C) => C.champ))}% (ever won a title ${pct(Cs.map((C) => (C.hist.some((h) => h.label === 'title' && h.win === 1) ? 1 : 0)))}%), tier reached ${avg(Cs.map((C) => tierOf(C)))}, money $${avg(Cs.map((C) => C.money), 0)}, coach ${avg(Cs.map((C) => C.coach))}, weeks ${avg(Cs.map((C) => C.weeks))}`);
  // the injury loop
  const streak = (C) => { let b = 0, s = 0; for (const h of C.hist) { s = h.win === 0 ? s + 1 : 0; b = Math.max(b, s); } return b; };
  L(`INJURY LOOP: win % entering hurt ${W((h) => h.injIn > 0)} (n ${n((h) => h.injIn > 0)}) v healthy ${W((h) => h.injIn === 0)}; P(new injury | loss) ${pct(rows.filter((h) => h.win === 0).map((h) => (h.newInj.length ? 1 : 0)))}% v | win ${pct(rows.filter((h) => h.win === 1).map((h) => (h.newInj.length ? 1 : 0)))}%; longest losing run mean ${avg(Cs.map(streak))}, max ${Math.max(...Cs.map(streak))}, careers with a 4+ losing run ${pct(Cs.map((C) => (streak(C) >= 4 ? 1 : 0)))}%; rests ${avg(Cs.map((C) => C.weeks - C.fights))} a career; scars ${pct(Cs.map((C) => (C.injuries.includes('scar') ? 1 : 0)))}%`);
  L(`CAREER LOOP: upgrades at fight 15 ${avg(Cs.map((C) => C.ups.length))}, cards ${avg(Cs.map((C) => C.cards.length))}; win % after 3+ upgrades ${W((h) => h.ups >= 3)} (n ${n((h) => h.ups >= 3)}) v under 3 ${W((h) => h.ups < 3)}; win streak of 5+ ${pct(Cs.map((C) => { let b = 0, s = 0; for (const h of C.hist) { s = h.win === 1 ? s + 1 : 0; b = Math.max(b, s); } return b >= 5 ? 1 : 0; }))}% of careers`);
  if (!bare) { const cp = {}; for (const h of rows) for (const p of h.corner || []) { cp[p] ||= [0, 0]; cp[p][0]++; cp[p][1] += h.win; }
    L(`CORNER: picks ${Object.entries(cp).map(([p, [k, w]]) => `${p} ${k} (bouts with it won ${Math.round((100 * w) / k)}%)`).join(', ')}; scout saves a bout ${avg(rows.map((h) => h.scoutSaves))}, upgrade post-effects a bout ${avg(rows.map((h) => h.posts))}`);
    const cnt = {}; for (const C of Cs) for (const u of C.ups) cnt[u] = (cnt[u] || 0) + 1; L(`upgrades taken: ${Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([u, k]) => `${u} ${k}`).join(', ')}`); }
  return { rows, Cs }; }

const arms = arg.arm === 'bare' ? [true] : arg.arm === 'build' ? [false] : [false, true]; for (const b of arms) arm(b);
