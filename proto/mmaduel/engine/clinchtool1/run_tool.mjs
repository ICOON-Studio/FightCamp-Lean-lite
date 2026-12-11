// Node-only live-instrument probe. Prints tables, never writes raw bout rows.
// node clinchtool1/run_tool.mjs --n 8 [--seed 614]
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { cardOf, reactionFits } from '../v12/odds.mjs';
import { hashSeed, makeRng } from '../rng.mjs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rightAnswerRate, perTurn } from './metrics.mjs';

const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
const HERE = dirname(fileURLToPath(import.meta.url));
process.env.CL_CONTENT ??= join(HERE, '..', 'clinch1', 'content_cardsonly.json');
const { loadCL } = await import('../clinch1/load_cl.mjs');
const N = Math.max(1, Number(opt('n', 8))), BASE = Number(opt('seed', 614));
const C = loadCL('ON');
C.rules = { ...C.rules, ...JSON.parse(opt('rules', '{}')) };
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const short = Object.fromEntries(F.map((id, i) => [id, ['Boxer', 'Kickboxer', 'Wrestler', 'BJJ'][i]]));
function bot(kind, seed) {
  const b = makeLookahead(seed, { k1: 2, k2: 3, top: 3, reads: kind === 'reader', oracle: kind === 'oracle' });
  if (kind !== 'random') return b;
  const rng = makeRng(seed ^ 0x51c614);
  return { ...b, name: 'RANDOM_ANSWER', read: () => null,
    react(st, d, k, opts) { return opts.length ? opts[rng.int(opts.length)] : null; } };
}
function run(kind, fa, fb, i, role = 'defense') {
  const seed = hashSeed('CLINCHTOOL1', BASE, fa, fb, i, role);
  const a0 = makeLookahead(hashSeed(seed, 'a'), { k1: 2, k2: 3, top: 3 });
  const b0 = bot(kind, hashSeed(seed, 'b'));
  const records = [];
  const wrap = (b, side) => ({ ...b,
    react(st, d, k, opts) {
      const planSlot = st.plan?.cards?.[k];
      const attacker = st.plan?.pi;
      const c = planSlot ? cardOf(st, planSlot.iid) : null;
      const pick = b.react(st, d, k, opts);
      if (c && c.tell === 'ATTACK' && pick != null) records.push({ clinch: !!st.clinch, card: c.id, zone: planSlot.zone,
        fitting: reactionFits(st, cardOf(st, pick), c, planSlot.zone) != null,
        read: !!planSlot.readBy, answer: cardOf(st, pick).id, attacker, defender: d });
      return pick;
    },
  });
  const bots = [wrap(a0, 0), wrap(b0, 1)];
  // Tests keep the measured defender in B/seat 1, so the observed responder is always that side.
  const { st } = runMatch(C, fa, fb, bots[0], bots[1], seed, {});
  const r = records.filter((x) => x.defender === 1);
  const clinch = r.filter((x) => x.clinch), outside = r.filter((x) => !x.clinch);
  let clinchTurns = 0, damage = 0, controlled = 0, current = null;
  for (const e of st.log || []) {
    if (e.t === 'START' && e.p === 1 && e.at === 'CLINCH') clinchTurns++;
    if (e.t === 'SLOT' && e.p === 0) current = e.at === 'CLINCH';
    if (e.t === 'DMG' && e.p === 0 && current) damage += e.d;
    if (e.t === 'GRIP' && e.p === 0) controlled++;
    if (e.t === 'GRIP_TAKEN' && e.p === 0) controlled++;
  }
  const dec = st.log?.filter((e) => e.t === 'SLOT' && e.p === 0 && e.at === 'CLINCH').map((e) => e.card) || [];
  return { records: r, clinchTurns, damage, controlled, cards: dec, bout: st.over, events: st.log };
}
const add = (a, b) => { a.n += b.n; a.good += b.good; };
const stat = () => ({ n: 0, good: 0 });
const arms = Object.fromEntries(['reader', 'random', 'oracle'].map((x) => [x, stat()]));
const allObs = Object.fromEntries(['reader', 'random', 'oracle'].map((x) => [x, []]));
const matrix = [];
for (const fa of F) for (const fb of F) for (let i = 0; i < N; i++) {
  for (const kind of ['reader', 'random', 'oracle']) {
    const x = run(kind, fa, fb, i);
    allObs[kind].push(...x.records.filter((r) => r.clinch));
    const rr = rightAnswerRate(x.records.filter((r) => r.clinch).map((r) => ({ answered: true, fits: r.fitting })));
    add(arms[kind], { n: rr.n, good: rr.correct });
    matrix.push({ kind, fa, fb, i, ...x });
  }
}
const rate = (x) => x.n ? x.good / x.n : null;
const random = rate(arms.random), oracle = rate(arms.oracle), reader = rate(arms.reader);
const worth = oracle == null || random == null || reader == null ? null : (oracle <= random ? 0 : Math.max(0, Math.min(1, (reader - random) / (oracle - random))));
const sourceName = basename(process.env.CL_CONTENT);
const designName = sourceName === 'content_cardsonly.json' ? 'cards-only' : sourceName === 'content_clinch_split.json' ? 'cards-only / split answers' : sourceName.includes('balance') ? `cards-only / ${sourceName.replace('content_clinch_', '').replace('.json', '').replaceAll('_', ' ')}` : 'CLINCH1 grips';
console.log(`TOOL live ${designName} | clinchPrice=${C.rules.clinchPrice || 0} | bouts per responder arm=${F.length * F.length * N}; total=${matrix.length}; seed=${BASE}; reduced lookahead samples k1=2,k2=3,top=3`);
console.log('| defender | answered clinch slots | correct | right-answer rate |');
console.log('|---|---:|---:|---:|');
for (const k of ['reader', 'random', 'oracle']) console.log(`| ${k} | ${arms[k].n} | ${arms[k].good} | ${rate(arms[k]) == null ? 'n/a' : (100 * rate(arms[k])).toFixed(1) + '%'} |`);
console.log(`RESULT: right-answer tool -> reader=${arms.reader.good}/${arms.reader.n}; random=${arms.random.good}/${arms.random.n}; oracle=${arms.oracle.good}/${arms.oracle.n}; normalized read worth=${worth == null ? 'n/a' : worth.toFixed(3)}; bouts=${F.length * F.length * N} per arm`);
// Separate, asymmetric one-side comparison: the defending B bot alone loses clinch information.
const premium = { aware: { damage: 0, turns: 0, controlled: 0, bouts: 0 }, blind: { damage: 0, turns: 0, controlled: 0, bouts: 0 } };
for (const fbkind of ['aware', 'blind']) for (const fa of F) for (const fb of F) for (let i = 0; i < N; i++) {
  const seed = hashSeed('CLPREM', BASE, fa, fb, i);
  // Matched seeds; only B's clinch-blind flag changes.
  const a = makeLookahead(hashSeed(seed, 'a'), { k1: 2, k2: 3, top: 3 });
  const b = makeLookahead(hashSeed(seed, 'b'), { k1: 2, k2: 3, top: 3, clBlind: fbkind === 'blind' });
  const { st } = runMatch(C, fa, fb, a, b, seed, {});
  let turns = 0, damage = 0, controlled = 0, atClinch = false;
  for (const e of st.log || []) {
    if (e.t === 'START' && e.p === 1 && e.at === 'CLINCH') turns++;
    if (e.t === 'SLOT' && e.p === 0) atClinch = e.at === 'CLINCH';
    if (e.t === 'DMG' && e.p === 0 && atClinch) damage += e.d;
    if ((e.t === 'GRIP' || e.t === 'GRIP_TAKEN') && e.p === 0) controlled++;
  }
  const p = premium[fbkind]; p.damage += damage; p.turns += turns; p.controlled += controlled; p.bouts++;
}
console.log('\n| defender B | bouts | damage taken in clinch | clinch turns | damage / clinch turn | control events against B |');
console.log('|---|---:|---:|---:|---:|---:|');
for (const k of ['aware', 'blind']) { const x = premium[k]; console.log(`| ${k} | ${x.bouts} | ${x.damage} | ${x.turns} | ${perTurn(x.damage, x.turns)?.toFixed(3) ?? 'n/a'} | ${x.controlled} |`); }
console.log(`RESULT: asymmetric clinch premium -> aware ${premium.aware.damage}/${premium.aware.turns} damage/turn=${perTurn(premium.aware.damage, premium.aware.turns)?.toFixed(3)}; blind ${premium.blind.damage}/${premium.blind.turns}=${perTurn(premium.blind.damage, premium.blind.turns)?.toFixed(3)}; n=${premium.aware.bouts} matched seeds per arm; B only is blinded`);

// Read premium: observed damage per answered attack, split by Read and location. The match is
// observational (the bot chooses when a Read is valuable), not a randomized causal contrast.
const read = { clinch: { read: { n: 0, dmg: 0 }, noRead: { n: 0, dmg: 0 } }, outside: { read: { n: 0, dmg: 0 }, noRead: { n: 0, dmg: 0 } } };
for (const row of matrix.filter((x) => x.kind === 'reader')) {
  let current = null; const answered = [];
  for (const e of row.events || []) {
    if (e.t === 'SLOT' && e.p === 0) current = { area: e.at === 'CLINCH' ? 'clinch' : 'outside', read: false, damage: 0, answered: false };
    if (e.t === 'REACT' && e.p === 1 && current) { current.read = !!e.read; current.answered = true; answered.push(current); }
    if (e.t === 'DMG' && e.p === 0 && current) current.damage += e.d;
  }
  for (const a of answered) { const v = read[a.area][a.read ? 'read' : 'noRead']; v.n++; v.dmg += a.damage; }
}
console.log('\n| location | Read spent: n / damage / damage per answer | no Read: n / damage / damage per answer |');
console.log('|---|---:|---:|');
for (const k of ['clinch', 'outside']) { const x = read[k]; console.log(`| ${k} | ${x.read.n} / ${x.read.dmg} / ${perTurn(x.read.dmg, x.read.n)?.toFixed(3) ?? 'n/a'} | ${x.noRead.n} / ${x.noRead.dmg} / ${perTurn(x.noRead.dmg, x.noRead.n)?.toFixed(3) ?? 'n/a'} |`); }
console.log(`RESULT: Read premium -> observed damage per answered attack, stratified by Read status and location; ${F.length * F.length * N} bouts; observational, not a randomized counterfactual`);

// Attacker planner comparison. Compare only the fighter card mix in observed clinch ATTACK slots.
const mixes = { historical_tell_only: {}, reader_aware_planner: {} };
for (const mode of Object.keys(mixes)) for (const fa of F) for (const fb of F) for (let i = 0; i < N; i++) {
  const seed = hashSeed('CLPLAN', BASE, fa, fb, i, mode);
  const a = makeLookahead(hashSeed(seed, 'a'), { k1: 2, k2: 3, top: 3, planAgainstReader: mode === 'reader_aware_planner' });
  const b = makeLookahead(hashSeed(seed, 'b'), { k1: 2, k2: 3, top: 3 });
  const { st } = runMatch(C, fa, fb, a, b, seed, {});
  let inClinch = false;
  for (const e of st.log || []) {
    if (e.t === 'SLOT' && e.p === 0) { inClinch = e.at === 'CLINCH'; if (inClinch && e.card) mixes[mode][e.card] = (mixes[mode][e.card] || 0) + 1; }
  }
}
const cardIds = [...new Set([...Object.keys(mixes.historical_tell_only), ...Object.keys(mixes.reader_aware_planner)])].sort();
console.log('\n| attacker card | tell-only planner | reader-aware planner |');
console.log('|---|---:|---:|');
for (const id of cardIds) console.log(`| ${id} | ${mixes.historical_tell_only[id] || 0} | ${mixes.reader_aware_planner[id] || 0} |`);
console.log(`RESULT: attacker-plan mix -> reader-aware commits use makeDefender({reads:false}) in their lookahead; ${F.length * F.length * N} bouts per planner arm; reduced k1=2,k2=3,top=3`);
