// Sequential small-sample rule probe; summaries only, no raw rows.
// node clinchtool1/run_rules.mjs trial|full --n N --arms control,price [--content path]
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { hashSeed } from '../rng.mjs';
const args = process.argv.slice(2), mode = args[0], opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
const HERE = dirname(fileURLToPath(import.meta.url));
const N = Math.max(1, Number(opt('n', mode === 'trial' ? 50 : 50))), BASE = Number(opt('seed', 615));
process.env.CL_CONTENT = resolve(opt('content', join(HERE, '..', 'clinch1', 'content_cardsonly.json')));
const [{ loadCL }, { runMatch }, { makeLookahead }] = await Promise.all([
  import('../clinch1/load_cl.mjs'), import('../v12/turn.mjs'), import('../v12/bots.mjs'),
]);
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const short = Object.fromEntries(F.map((id, i) => [id, ['Boxer', 'Kickboxer', 'Wrestler', 'BJJ'][i]]));
const trials = mode === 'trial' ? [['fighter_kickboxer', 'fighter_chain_wrestler'], ['fighter_pressure_boxer', 'fighter_bjj_technician']] : F.flatMap((a) => F.map((b) => [a, b]));
if (!['trial', 'full'].includes(mode)) throw new Error('usage: run_rules.mjs trial|full --n N --arms control,price');
const arms = opt('arms', 'control,price').split(',');
const makeBot = (seed) => makeLookahead(seed, { k1: 1, k2: 2, top: 2 });
function empty() { return { bouts: 0, finishes: 0, decisions: 0, draws: 0, round3: 0, firstDecisive: 0, decisive: 0,
  clinchTurns: 0, starts: 0, cutFinishes: 0, wrong: 0, answers: 0, breathPaid: 0, pair: {}, fighter: Object.fromEntries(F.map((f) => [f, { win: 0, n: 0 }])), methods: {}, cards: {}, turns: 0,
  firstStyle: { striker: { bouts: 0, wins: 0 }, grappler: { bouts: 0, wins: 0 } } };
}
function runOne(C, fa, fb, seed) {
  const swap = (seed & 1) === 1, A = swap ? fb : fa, B = swap ? fa : fb;
  const { st } = runMatch(C, A, B, makeBot(hashSeed(seed, 'A')), makeBot(hashSeed(seed, 'B')), seed, {});
  const winner = st.over.winner;
  const decisive = st.over.method !== 'DECISION' && st.over.method !== 'DRAW';
  let turns = 0, clinch = 0, wrong = 0, answers = 0, breath = 0;
  const cardMix = {};
  for (const e of st.log || []) {
    if (e.t === 'START') { turns++; if (e.at === 'CLINCH') clinch++; }
    if (e.t === 'SLOT' && e.at === 'CLINCH' && e.p === 0) cardMix[e.card] = (cardMix[e.card] || 0) + 1;
    if (e.t === 'CLINCH_ANSWER') { answers++; if (!e.correct) wrong++; breath += e.paid; }
  }
  const first = st.log.find((e) => e.t === 'START')?.p ?? st.order[0], isStriker = (id) => id.endsWith('boxer') || id.endsWith('kickboxer');
  const firstType = isStriker(first === 0 ? A : B) ? 'striker' : 'grappler';
  return { st, fa: A, fb: B, winner, method: st.over.method, decisive, first, firstType, turns, clinch, wrong, answers, breath, cardMix };
}
function collect(x, r) {
  x.bouts++; x.turns += r.turns; x.clinchTurns += r.clinch; x.answers += r.answers; x.wrong += r.wrong; x.breathPaid += r.breath;
  x.methods[r.method] = (x.methods[r.method] || 0) + 1;
  if (r.decisive) { x.finishes++; x.decisive++; if (r.winner === r.first) x.firstDecisive++; }
  else if (r.method === 'DRAW') x.draws++; else x.decisions++;
  if (r.st.over.round >= 3) x.round3++;
  if (r.method === 'TKO_CUT') x.cutFinishes++;
  for (const [id, n] of Object.entries(r.cardMix)) x.cards[id] = (x.cards[id] || 0) + n;
  const key = [r.fa, r.fb].sort().join('|'), p = x.pair[key] || (x.pair[key] = { bouts: 0, wins: {} });
  p.bouts++;
  if (r.winner >= 0) { const winner = r.winner === 0 ? r.fa : r.fb; p.wins[winner] = (p.wins[winner] || 0) + 1; }
  else { p.wins[r.fa] = (p.wins[r.fa] || 0) + 0.5; p.wins[r.fb] = (p.wins[r.fb] || 0) + 0.5; }
  for (const [seat, id] of [[0, r.fa], [1, r.fb]]) { const f = x.fighter[id]; f.n++; if (r.winner === seat) f.win++; else if (r.winner < 0) f.win += 0.5; }
  const fighterName = (id) => id.endsWith('boxer') || id.endsWith('kickboxer');
  if (fighterName(r.fa) !== fighterName(r.fb)) {
    x.strikerGroup = (x.strikerGroup || { n: 0, wins: 0 }); x.strikerGroup.n++;
    if (r.winner >= 0) x.strikerGroup.wins += fighterName(r.winner === 0 ? r.fa : r.fb) ? 1 : 0;
    const first = x.firstStyle[r.firstType]; first.bouts++;
    if (r.winner === r.first) first.wins++; else if (r.winner < 0) first.wins += 0.5;
  }
}
const all = {};
for (const arm of arms) {
  const C = loadCL('ON');
  if (arm === 'price') C.rules = { ...C.rules, clinchPrice: 1 };
  else if (arm !== 'control') throw new Error('unsupported arm: ' + arm);
  const x = empty(); all[arm] = x;
  for (const [fa, fb] of trials) for (let i = 0; i < N; i++) {
    const seed = hashSeed('CLINCHTOOL1_RULE', BASE, fa, fb, i); collect(x, runOne(C, fa, fb, seed));
  }
}
const pct = (a, b) => b ? (100 * a / b).toFixed(1) + '%' : 'n/a';
const avg = (a, b) => b ? (a / b).toFixed(3) : 'n/a';
console.log(`RULE PROBE ${mode} | n=${N} each cell | cells=${trials.length} | bouts per arm=${N * trials.length} | content=${process.env.CL_CONTENT} | seeds=${BASE}`);
console.log('| arm | bouts | clinch share of turns | finishes | decisions | draws | Round 3 reached | first-activator decisive | striker-side wins in mixed fights | first striker wins / first grappler wins | TKO-CUT | wrong answers / answers | answer breath paid |');
console.log('|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
for (const [arm, x] of Object.entries(all)) console.log(`| ${arm} | ${x.bouts} | ${pct(x.clinchTurns, x.turns)} | ${pct(x.finishes, x.bouts)} | ${pct(x.decisions, x.bouts)} | ${pct(x.draws, x.bouts)} | ${pct(x.round3, x.bouts)} | ${pct(x.firstDecisive, x.decisive)} (n=${x.decisive}) | ${pct(x.strikerGroup?.wins || 0, x.strikerGroup?.n || 0)} (n=${x.strikerGroup?.n || 0}) | ${pct(x.firstStyle.striker.wins, x.firstStyle.striker.bouts)} (n=${x.firstStyle.striker.bouts}) / ${pct(x.firstStyle.grappler.wins, x.firstStyle.grappler.bouts)} (n=${x.firstStyle.grappler.bouts}) | ${pct(x.cutFinishes, x.bouts)} | ${x.wrong}/${x.answers} | ${x.breathPaid} |`);
console.log('\n| arm | pairing | bouts | strongest side win share |');
console.log('|---|---|---:|---:|');
for (const [arm, x] of Object.entries(all)) for (const [key, p] of Object.entries(x.pair).sort()) {
  const ids = key.split('|'), strongest = Math.max(0, ...Object.values(p.wins)), side = Object.entries(p.wins).sort((a, b) => b[1] - a[1])[0];
  console.log(`| ${arm} | ${ids.map((id) => short[id]).join(' v ')} | ${p.bouts} | ${ids[0] === ids[1] ? 'mirror matchup' : short[side?.[0]] + ' ' + pct(strongest, p.bouts)} |`);
}
console.log('\n| arm | fighter | win share | bouts involving fighter |');
console.log('|---|---|---:|---:|');
for (const [arm, x] of Object.entries(all)) for (const id of F) console.log(`| ${arm} | ${short[id]} | ${pct(x.fighter[id].win, x.fighter[id].n)} | ${x.fighter[id].n} |`);
console.log('\n| arm | clinch card | plays |');
console.log('|---|---|---:|');
for (const [arm, x] of Object.entries(all)) for (const [id, n] of Object.entries(x.cards).sort()) console.log(`| ${arm} | ${id} | ${n} |`);
const maxPairEntry = (x) => Object.entries(x.pair).filter(([key]) => { const [a, b] = key.split('|'); return a !== b; }).map(([key, p]) => ({ key, p, side: Object.entries(p.wins).sort((a, b) => b[1] - a[1])[0] })).sort((a, b) => Math.max(...Object.values(b.p.wins)) / b.p.bouts - Math.max(...Object.values(a.p.wins)) / a.p.bouts)[0];
const maxPairShare = (x) => { const p = maxPairEntry(x); return p ? Math.max(...Object.values(p.p.wins)) / p.p.bouts : 0; };
const beatsAll = (x) => F.filter((f) => F.filter((o) => o !== f).every((o) => { const p = x.pair[[f, o].sort().join('|')]; return p && (p.wins[f] || 0) / p.bouts > 0.5; }));
console.log(`RESULT: rule ${arms.join(' vs ')} (${mode}) -> ${arms.map((a) => { const x = all[a], p = maxPairEntry(x); return a + ' ' + x.bouts + ' bouts, clinch ' + pct(x.clinchTurns, x.turns) + ', finishes ' + pct(x.finishes, x.bouts) + ', first-striker ' + pct(x.firstStyle.striker.wins, x.firstStyle.striker.bouts) + ', first-grappler ' + pct(x.firstStyle.grappler.wins, x.firstStyle.grappler.bouts) + ', max non-mirror pairing ' + (p ? short[p.side[0]] + ' ' + pct(maxPairShare(x), 1) : 'n/a') + ', beats all three ' + (beatsAll(x).map((f) => short[f]).join(',') || 'none'); }).join('; ')}`);
