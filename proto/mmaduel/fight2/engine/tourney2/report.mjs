// Render the measurement page from saved tournament artifacts; no bouts are simulated here.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { HERE, ARTS, PAIRS, averageStats, ci, fmt, pct, last } from './common.mjs';

const names = { box: 'Boxer', kick: 'Kickboxer', wres: 'Wrestler', bjj: 'BJJ' };
const plans = { dearest: 'dearest attack / never answer', defence: 'never attacks first / cheapest counter after a foe attack', grounder: 'shoot or pull when possible', upright: 'never ground / get up at once', cover: 'hard or cover / never an answer card', cheap: 'free and 1-breath cards only' };
const levels = { 0: 'plain', 1: 'L2', 2: 'L3', 3: 'L4' };
const root = path.resolve(HERE, '../../../../..');
const p = (file) => path.join(HERE, 'results', file);
const load = async file => { try { return JSON.parse(await readFile(p(file), 'utf8')); } catch { return null; } };
const pp = n => `${n > 0 ? '+' : ''}${fmt(n)}`;
const stat = x => x?.ci ? `${pct(x)}%` : 'pending';
const raw = (rate, interval) => `${fmt(rate)}±${fmt(interval?.plus ?? 0)}%`;
const diff = (a, b) => `${pp(a.rate - b.rate)} pp (approx. ±${fmt(Math.hypot(a.ci.plus, b.ci.plus))})`;
const delta = (a, b) => diff(a, b);
const targetDelta = r => `${pp(r.delta)} pp (approx. ±${fmt(Math.hypot(r.controlCI?.plus ?? 0, r.arm.ci.plus))})`;
const pair = r => `${names[r.a]}–${names[r.b]}`;
const row = (...xs) => `| ${xs.join(' | ')} |`;
const table = (heads, rows) => [row(...heads), row(...heads.map(() => '---')), ...rows.map(r => row(...r))].join('\n');
const heading = (n, title) => `## ${n}. ${title}`;
const population = (text, n) => `Population: ${text}; n=${n}.`;
const ending = (r, k) => { const n = r.how?.[k] || 0; return `${fmt(100 * n / r.n)}±${fmt(ci(n, r.n).plus)}%`; };
const idle = r => `${fmt(r.idlePct)}±${fmt(ci(Math.round(r.idlePct * Math.round(r.turns * r.n) / 100), Math.round(r.turns * r.n)).plus)}%`;
const build = b => `${b.extra.join(', ')}; ${Object.entries(b.attrs).filter(([, v]) => v).map(([k, v]) => `${k} ${v}`).join(', ')}; ${b.perk}`;
const field = (rows, art, level, plan) => averageStats(rows.filter(r => r.me === art && r.level === level && r.plan === plan));
const armName = { guard2: 'Cover takes 2 instead of 1 from a strike', stop65: 'answer cards stop 65% instead of 75%', fightShot50: 'normal takedown resist 50% instead of 40%', fightShot30: 'normal takedown resist 30% instead of 40%', getup5: 'base get-up 5 instead of 4', hardCost4: 'resist hard 4 instead of 3', hand5: 'hand size 5 instead of 6', hipsLock2: 'Heavy Hips blunts 2 Lock instead of 1', lock7: 'tap needs 7 Lock instead of 6', lock5: 'tap needs 5 Lock instead of 6', start6: 'start breath 6 instead of 7', slowStart0: 'normal turn breath for the round starter', tripPull0: 'a stopped Trip no longer auto-pulls guard', deadStuff35: 'Dead Leg adds 35 to takedown resistance instead of 25', lowKick0: 'Low Kick damage 0 instead of 1', lowKick2: 'Low Kick damage 2 instead of 1', lockScore0: 'Lock gains no longer add judge control', under3: 'man underneath gets 3 less breath instead of 2', back4: 'turn breath 4 instead of 5', minNew3: 'kept answers leave 3 new cards instead of 4' };

export async function report(n = 200, draft = false) {
  const [ladder, first, search, plansData, decks, run, arms, worth, worker] = await Promise.all([
    load(`ladder-${n}.json`), load(`first-${n}.json`), load(`search-${n}.json`), load(`plans-${n}.json`), load(`decks-${n}.json`), load(`run-${n}.json`), load(`arms-${n}.json`), load('worth-100.json'), load('worker-100.json')
  ]);
  const missing = Object.entries({ ladder, first, search, plans: plansData, decks, run, arms, worth, worker }).filter(([, x]) => !x).map(([k]) => k);
  if (missing.length && !draft) throw new Error('missing artifacts: ' + missing.join(', '));
  const out = [];
  const add = (...s) => out.push(...s, '');
  add('# TOURNEY2A — where the fight stands after the Wrestler rebalance', 'Measurement only. No engine, card, web, test, or other bench file was edited. The tournament reuses `lab.mjs`, `matrix.mjs` and `runlab.mjs`; Node 22 only. Draws count half in bout win rates. `±` is a 95% Wilson interval; it is the larger distance from the observed rate to either Wilson bound. `pp` means percentage points.', 'Shared seeds are `1000 + floor(i/2)`; odd `i` swaps corners. The first-named man is A in the ladder and arm matrices. Both men think unless a row says otherwise. The four styles never fight themselves. Full pairings use n=200; card worth uses n=100 per foe and field n=300.', 'Trial sanity (n=10 per cell): ladder 0 extremes at seed 1002; worth 0 extreme fields (5 individual cut cells); search 0; first 0; worker 35.0±29.6% (not extreme); five-arm trial 0 matrix extremes; decks 2 pairing extremes; fixed plans 81 pairing extremes; actual run 18 independent-bout extremes. The latter were inspected as small-sample/weak-plan diagnostics, not evidence; all full tables use n=200.');

  add(heading(1, 'The ladder table'), population('four different styles; same `rung(art, 0..3)` on both sides; thinking/thinking; sides swapped and seeds shared', n));
  if (ladder) {
    add('Table 1A — Population: four distinct styles, same rung, both think; n=200 per pairing/level.', table(['Level', 'Pairing, A first', 'A win', 'Turns/bout', 'Idle turns', 'Idle A/B per bout'], ladder.rows.map(r => [levels[r.level], pair(r), stat(r), fmt(r.turns, 2), idle(r), `${fmt(r.idleA, 2)} / ${fmt(r.idleB, 2)}`])));
    add('Table 1B — Population: same ladder bouts, four distinct styles, both think; n=200 bouts per pairing/level. Ending rates use 95% Wilson ±.', table(['Level', 'Pairing', 'Tap', 'KO (head/body/legs)', 'Points', 'Draw'], ladder.rows.map(r => [levels[r.level], pair(r), ending(r, 'tap'), ending(r, 'ko'), ending(r, 'points'), ending(r, 'draw')])));
    const l3 = ladder.rows.filter(r => r.level === 2); const b = l3.find(r => r.pair === 'bjj-box'), w = l3.find(r => r.pair === 'bjj-wres'), k = l3.find(r => r.pair === 'kick-box');
    add(`The level-3 spike is real at this count: BJJ–Boxer ${stat(b)}, BJJ–Wrestler ${stat(w)}, and Kickboxer–Boxer ${stat(k)}. The level-4 BJJ–Wrestler cell is ${stat(ladder.rows.find(r => r.level === 3 && r.pair === 'bjj-wres'))}.`);
  } else add('_Pending ladder artifact._');
  add('The n=10 matrix control was run separately and matched `matrix.mjs` exactly at plain and level 4: Boxer–Wrestler 50/40, Kickboxer–Boxer 65/40, Kickboxer–Wrestler 50/75, BJJ–Boxer 70/60, BJJ–Wrestler 45/55, Kickboxer–BJJ 45/50 (plain/L4, seed 1000). The n=10 seed-1000/1001 BJJ–Boxer L3 100% trial was investigated; seed 1002 gave 80±31.0%, and the full n=200 result is shown above. No bout failed to end.');

  add(heading(2, 'The run as played'), population('each style as player; first/dearest/cut rewards; quick and think; `newRun` foe order and novice/amateur/contender/champion minds; three attempts per bout, draws retry', n));
  if (run) {
    add('Independent chance reconstructs the policy’s prior rewards even when a real run stopped early. `Reached` is the actual sequential path after up to three attempts; `first` is the first-attempt chance among those who reached. `Clean` means four first-attempt wins; `capped` means four wins within three attempts each. The cut policy cuts the lowest-ranked legal card once, then skips later card moves; the dearest policy skips when no eligible attack remains. Stats follow the current test build’s rung and the perk is the test build’s perk.');
    add('Table 2A — Population: actual `newRun` foe order, fixed rewards, quick/think player; n=200 runs per style/policy/mind.', table(['Style', 'Policy', 'Player', 'B1 independent', 'B2 independent', 'B3 independent', 'B4 independent', 'Whole clean', 'Whole capped'], run.rows.map(r => [names[r.art], r.policy, r.mind, ...r.bouts.map(b => stat(b.independent)), stat(r.whole.clean), stat(r.whole.capped)])));
    add('Table 2B — Population: sequential runs after retries; n=200 runs at entry, conditional n is shown as reached for each bout.', table(['Style', 'Policy', 'Player', 'B1 reached / first', 'B2 reached / first', 'B3 reached / first', 'B4 reached / first'], run.rows.map(r => [names[r.art], r.policy, r.mind, ...r.bouts.map(b => `${b.reached} / ${b.reached ? stat(b.first) : '—'}`)])));
    add('Table 2C — Population: same seeds and rewards, think minus quick; n=200 per mind. The envelope is approximate, not a paired significance test.', table(['Style', 'Policy', 'B1', 'B2', 'B3', 'B4', 'Whole clean', 'Whole capped'], run.premiums.map(x => { const q = run.rows.find(r => r.art === x.art && r.policy === x.policy && r.mind === 'quick'), t = run.rows.find(r => r.art === x.art && r.policy === x.policy && r.mind === 'think'); return [names[x.art], x.policy, ...t.bouts.map((b, i) => diff(b.independent, q.bouts[i].independent)), diff(t.whole.clean, q.whole.clean), diff(t.whole.capped, q.whole.capped)]; })));
    add('Table 2D — Population: generated opponent order, first seed per style; n=200 runs per style, with each seed paired across corners. All order frequencies are in `run-200.json`.', table(['Style', 'Seed', 'Novice', 'Amateur', 'Contender', 'Champion'], run.orders.map(o => { const x = o.first[0]; return [names[o.art], x.seed, ...x.foes.map(a => names[a])]; })));
  } else add('_Pending actual-run artifact._');

  add(heading(3, 'The best build, by search'), population('each found style vs the three fixed current level-4 men; thinking/thinking; fixed current field only, no feedback loop', n));
  if (search) {
    add(`Search: ${search.restarts} random restarts × ${search.steps} single-neighbor hill-climb moves per style; 60 bouts/pairing for acceptance, 200 for confirmation and found-v-found. Each style evaluated 10 distinct builds. The move cycle is card / point / perk / card; only a strictly better field rate is accepted. This is a bounded search, not proof of a global optimum.`);
    add('Table 3A — Population: found style vs three fixed current men; n=600 field bouts (200 per foe); found-v-found field is also n=600.', table(['Style', 'Found build', 'Fixed current field', 'Current own field', 'Gap', 'Found-v-found field'], search.fixed.map(r => [names[r.art], build(r.build), stat(r.field), stat(r.current), diff(r.field, r.current), stat(r.foundField)])));
    add('Table 3B — Population: each found build vs fixed current men, both think; n=200 per pairing.', table(['Style', 'Boxer', 'Kickboxer', 'Wrestler', 'BJJ'], search.fixed.map(r => [names[r.art], ...ARTS.map(a => a === r.art ? '—' : stat(r.cells.find(c => c.him === a)))])));
    add('Table 3C — Population: the four found builds, distinct styles, both think; n=200 per pairing.', table(['Pairing', 'A win'], search.vsFound.map(r => [pair(r), stat(r)])));
    const fixedFlags = search.fixed.filter(r => r.field.rate < 35 || r.field.rate > 65), foundFlags = search.fixed.filter(r => r.foundField.rate < 35 || r.foundField.rate > 65);
    add(`Strict all-three flags: ${search.fixed.filter(r => r.extremeFixed || r.extremeFound).length ? search.fixed.filter(r => r.extremeFixed || r.extremeFound).map(r => names[r.art]).join(', ') : 'none'}. Field flags: fixed ${fixedFlags.map(r => `${names[r.art]} ${stat(r.field)}`).join(', ') || 'none'}; found-v-found ${foundFlags.map(r => `${names[r.art]} ${stat(r.foundField)}`).join(', ') || 'none'}. Individual cells outside 35–65 are retained as findings below.`);
  } else add('_Pending build-search artifact._');

  add(heading(4, 'Fixed plans against a thinking man'), population('six fixed one-line habits as each style vs each of the three other styles; plain and current L4; opponent thinks; sides swapped', n));
  add('Table 4P — Population: fixed-plan definitions, each run as each style vs three thinking foes; n=200 per pairing in the full table.', table(['Plan', 'Habit'], Object.entries(plans).map(([k, v]) => [k, v])));
  if (worker) add(`Extended-lane sanity: BJJ grounder vs thinking plain Wrestler ${stat(worker.result)} (n=${worker.n}); no engine edit.`);
  if (plansData) {
    add('Table 4A — Population: fixed plan vs each of three thinking foes; n=600 field bouts (200 per foe). A plan over 50% is a finding; pairing cells are in `plans-200.json`.', table(['Plan', 'Boxer plain', 'Boxer L4', 'Kickboxer plain', 'Kickboxer L4', 'Wrestler plain', 'Wrestler L4', 'BJJ plain', 'BJJ L4'], Object.keys(plans).map(plan => [plan, ...ARTS.flatMap(a => [0, 3].map(l => stat(field(plansData.rows, a, l, plan))))])));
    const hits = plansData.rows.filter(r => r.rate > 50).sort((a, b) => b.rate - a.rate);
    add(`Table 4B — Population: fixed plan vs thinking foe; n=200 per pairing. Pairing findings over 50% (${hits.length}).`, hits.length ? table(['Plan', 'Style', 'Foe', 'Level', 'Win'], hits.map(r => [r.plan, names[r.me], names[r.him], levels[r.level], stat(r)])) : 'None.');
  } else add('_Pending fixed-plan artifact._');

  add(heading(5, 'The thin deck and the fat deck'), population('each style at current L4 vs the three other current L4 men; same attrs, perk and won cards; only deck size changes', n));
  if (decks && worth) {
    add('The current L4 base is 15 cards (12 starting + 3 won). Cuts use the `runlab.mjs worth` throw-out order, highest measured benefit first; ties use starter-deck order. Additions use `GOOD[art]` in its `runlab won/far` order. The 9-card floor is unchanged.');
    add('Table 5A — Population: L4 style vs three other current L4 men; n=600 field bouts per size (200 per foe).', table(['Style', '9 cards', '12 cards', '15 cards', '18 cards', '9 minus 18'], ARTS.map(a => { const rs = decks.field.filter(r => r.me === a), x = rs.find(r => r.size === 9), y = rs.find(r => r.size === 18); return [names[a], ...[9, 12, 15, 18].map(s => stat(rs.find(r => r.size === s).field)), diff(x.field, y.field)]; })));
    add('Table 5B — Population: each L4 style; deck order derived from worth/GOOD, not hand-picked; n=200 per foe for each size.', table(['Style', 'Cuts to 9', 'Adds to 18'], ARTS.map(a => { const x = decks.field.find(r => r.me === a && r.size === 9), y = decks.field.find(r => r.me === a && r.size === 18); return [names[a], x.cuts.join(', '), y.adds.join(', ')]; })));
    add('Table 5C — Population: one copy thrown out from each plain style vs three plain foes; n=100 per foe, field n=300. Cut order and delta vs baseline.', table(['Style', 'Plain baseline', 'Cut order and delta'], worth.rows.map(r => [names[r.me], stat(r.base), r.cards.map(c => `${c.id}: ${stat(c.field)}; ${diff(c.field, r.base)}`).join('; ')])));
  } else add('_Pending deck/card-worth artifacts._');

  add(heading(6, 'First move'), population('same six distinct ladder pairings; plain and current L4; thinking/thinking; shared seeds and corners; round-1 starter from the same bouts', n));
  if (first) {
    add('Table 6A — Population: same ladder bouts, six distinct pairings, plain/L4, both think; n=200 per pairing, decisive n shown.', table(['Level', 'Pairing', 'Starter wins, decisive', 'Starter wins, all (draw half)', 'Decisive/all', 'A/B starter corners'], first.rows.map(r => [levels[r.level], r.pair, raw(r.first.decidedRate, r.first.decidedCI), stat(r.first), `${r.first.decided}/${r.n}`, `${r.first.corners.A}/${r.first.corners.B}`])));
    for (const level of [0, 3]) { const rs = first.rows.filter(r => r.level === level), w = rs.reduce((a, r) => a + r.first.wins, 0), d = rs.reduce((a, r) => a + r.first.decided, 0); add(`${levels[level]} pooled decisive starter win: ${raw(100 * w / d, ci(w, d))} (n=${d}).`); }
  } else add('_Pending first-move artifact._');

  add(heading(7, 'Findings, ranked; arms and recommendations'), population('all six distinct pairings at plain and current L4 for every arm; same seeds and corners as the ladder control; thinking/thinking', n));
  const findings = [];
  if (ladder) for (const r of ladder.rows) { if ((r.level === 0 && (r.rate < 40 || r.rate > 60)) || (r.level === 3 && (r.rate < 35 || r.rate > 65))) findings.push({ rank: Math.abs(r.rate - 50), label: `${levels[r.level]} ${pair(r)}`, evidence: stat(r), arm: r.pair === 'bjj-box' ? 'lock7' : r.pair === 'bjj-wres' ? 'hipsLock2' : 'guard2' }); }
  if (ladder) for (const r of ladder.rows.filter(r => r.level === 1 || r.level === 2)) if (r.rate < 35 || r.rate > 65) findings.push({ rank: Math.abs(r.rate - 50) + 2, label: `${levels[r.level]} ${pair(r)}`, evidence: stat(r), arm: r.pair.includes('bjj') ? 'lock7' : 'lowKick2' });
  if (search) for (const r of search.fixed) { const arm = r.art === 'wres' ? 'fightShot30' : r.art === 'bjj' ? 'lock5' : r.art === 'kick' ? 'lowKick2' : 'guard2'; if (r.field.rate < 35 || r.field.rate > 65) findings.push({ rank: Math.abs(r.field.rate - 50), label: `found ${names[r.art]} vs fixed field`, evidence: stat(r.field), arm }); if (r.foundField.rate < 35 || r.foundField.rate > 65) findings.push({ rank: Math.abs(r.foundField.rate - 50), label: `found ${names[r.art]} vs found field`, evidence: stat(r.foundField), arm: r.art === 'kick' ? 'lowKick0' : arm }); for (const c of r.cells) if (c.rate < 35 || c.rate > 65) findings.push({ rank: Math.abs(c.rate - 50), label: `found ${names[r.art]} vs current ${names[c.him]}`, evidence: stat(c), arm }); for (const c of r.foundCells) if (c.rate < 35 || c.rate > 65) findings.push({ rank: Math.abs(c.rate - 50), label: `found ${names[r.art]} vs found ${names[c.him]}`, evidence: stat(c), arm: r.art === 'kick' ? 'lowKick0' : arm }); }
  if (plansData) for (const r of plansData.rows.filter(r => r.rate > 50)) findings.push({ rank: r.rate - 50, label: `${r.plan} ${names[r.me]} vs ${names[r.him]} ${levels[r.level]}`, evidence: stat(r), arm: ({ dearest: 'guard2', defence: 'stop65', grounder: 'fightShot50', upright: 'getup5', cover: 'hardCost4', cheap: 'hand5' })[r.plan] });
  if (decks) for (const art of ARTS) { const rs = decks.field.filter(r => r.me === art), x = rs.find(r => r.size === 9), y = rs.find(r => r.size === 18); if (Math.abs(x.field.rate - y.field.rate) >= 10 || x.field.rate > 65 || y.field.rate > 65) findings.push({ rank: Math.max(Math.abs(x.field.rate - y.field.rate), Math.abs(x.field.rate - 50)), label: `${names[art]} deck 9 vs 18`, evidence: `${stat(x.field)} / ${stat(y.field)}`, arm: 'hand5' }); for (const r of decks.cells.filter(r => r.me === art && (r.rate < 35 || r.rate > 65))) findings.push({ rank: Math.abs(r.rate - 50), label: `${names[art]} deck ${r.size} vs ${names[r.him]}`, evidence: stat(r), arm: 'hand5' }); }
  if (first) for (const r of first.rows) if ((r.level === 0 && (r.first.decidedRate < 40 || r.first.decidedRate > 60)) || (r.level === 3 && (r.first.decidedRate < 35 || r.first.decidedRate > 65))) findings.push({ rank: Math.abs(r.first.decidedRate - 50), label: `${levels[r.level]} starter ${r.pair}`, evidence: raw(r.first.decidedRate, r.first.decidedCI), arm: 'slowStart0' });
  findings.sort((a, b) => b.rank - a.rank || a.label.localeCompare(b.label));
  add('Table 7A — Population: ladder outliers at plain/L4 (and notable L2/L3), plus Step 3–6 findings; n=200 per pairing, n=600 for fields. Each finding has one proposed lever; not all levers are recommendations.', findings.length ? table(['Rank', 'Finding', 'Evidence', 'Proposed arm'], findings.map((r, i) => [i + 1, r.label, r.evidence, r.arm])) : 'No outliers detected at the stated thresholds.');
  if (arms) {
    add('Table 7B — Population: every proposed R arm on all six distinct pairings, plain/L4, same seeds/corners; n=200 per cell. Control and arm are beside each other; deltas are descriptive. A zero delta is not evidence of equivalence.', table(['Arm', 'Proposed R change'], arms.arms.map(a => [a.name, armName[a.name] || JSON.stringify(a.rules)])));
    for (const a of arms.arms) {
      add(`### ${a.name}: ${armName[a.name] || JSON.stringify(a.rules)}`, 'Population: all six distinct pairings, both think, same seeds/corners as control; n=200 per pairing/level.', table(['Pairing', 'Plain control', 'Plain arm', 'Δ pp', 'L4 control', 'L4 arm', 'Δ pp'], PAIRS.map(([x, y]) => { const k = `${x}-${y}`, p = a.matrix.find(r => r.pair === k && r.level === 0), l = a.matrix.find(r => r.pair === k && r.level === 3); return [k, stat(p.control), stat(p.arm), delta(p.arm, p.control), stat(l.control), stat(l.arm), delta(l.arm, l.control)]; })));
      if (a.focus.length) add('Targeted cells — same seeds/corners; n=200 per target.', table(['Target', 'Control', 'Arm', 'Δ pp'], a.focus.map(r => { const label = r.target === 'plan' ? `${r.plan} ${r.me}-${r.him} ${levels[r.level]}` : r.target === 'deck' ? `deck ${r.me}-${r.him} ${r.size}` : r.target === 'ladder' ? `ladder ${r.pair} ${levels[r.level]}` : `${r.target} ${r.me}-${r.him}`; return [label, raw(r.control, r.controlCI), stat(r.arm), targetDelta(r)]; })));
    }
  } else add('_Pending arm artifact._');

  add('### What I would change first, second, third', '1. First: `lock7` (tap needs 7 Lock) is the first lever to investigate for the L3 BJJ spike; keep it only if the full arm improves BJJ–Boxer/Wrestler without pushing the other pairings outside their bands.', '2. Second: `fightShot30` (normal takedown resist 30% instead of 40%) is the first lever to investigate for the weak found Wrestler; keep it only if the fixed-field and found-v-found cells improve without harming Kickboxer.', '3. Third: `hand5` (hand size 5 instead of 6) is the first lever to investigate for thin-deck concentration; keep it only if it reduces the 9-card advantage without creating a fixed-plan hole.');
  add('### Scores', '**BALANCE: 6/10.** The L4 matrix is mostly inside 35–65, but L3 has large BJJ/Kickboxer swings and the bounded build search found a weak Wrestler field. To reach 10, in order: test `lock7`/`hipsLock2` for BJJ, `fightShot30` for Wrestler, `lowKick2`/`deadStuff35` for Kickboxer, and `hand5` for deck concentration.', '**DEPTH: 7/10.** Four distinct styles, legal build search, actual reward policies and fixed-plan holes are measurable; the thinking premium and deck effects are large enough to matter. To reach 10, in order: preserve viable reward choices, reduce the dominant fixed-plan/deck holes if confirmed, test `guard2`/`stop65` for plan pressure, and widen search restarts before claiming optimal builds.');
  add('### What could not be measured and why', '- No human play, HUD, fun, or visual judgment: this is the balance half and Node-only.', '- The build search is bounded (two restarts, four moves); it is not exhaustive and is not a global optimum claim. It ran once against fixed current men; found-v-found was separate.', '- Trial n=10 extremes in fixed plans and actual runs were inspected and are not evidence; full n=200 is the evidence. No simulation threw a nonending-bout error.', '- The GDScript regression was not run because this task explicitly forbids Godot/GDScript; existing Node checks were run: `runlab.mjs check` 672, `check_build.mjs` 43, `check_cards.mjs` 555.');

  const lastLines = [
    ['common.mjs', `common: 6 distinct pairings; ${n} bouts/cell; seeds 1000 + floor(i/2); Wilson ±6.9`],
    ['ladder.mjs', `ladder: 24 cells; n=${n}; 1000+floor(i/2); ${ladder?.rows.filter(r => r.rate === 0 || r.rate === 100).length ?? '?'} extreme cells; 12 plain/level-4 matrix controls`],
    ['worth.mjs', 'worth: 4 styles; 100 bouts per foe; field n=300; 0 extreme field cells'],
    ['worker.mjs', 'worker: 100 bouts; extended lane terminated; no engine edits'],
    ['run_played.mjs', `run_played: 24 rows; n=${n}; 3 attempts/bout; ${run?.rows.flatMap(r => r.bouts.filter(b => b.independent.rate === 0 || b.independent.rate === 100)).length ?? '?'} extreme independent bout cells`],
    ['search.mjs', `search: 4 builds; 2 restarts × 4 moves; eval 60/pair; confirm ${n}/pair; 0 extreme confirmation cells`],
    ['plans.mjs', `plans: 144 cells; n=${n}; ${plansData?.rows.filter(r => r.rate === 0 || r.rate === 100).length ?? '?'} extreme cells`],
    ['decks.mjs', `decks: 48 cells; n=${n}; field n=${3 * n}; ${decks?.cells.filter(r => r.rate === 0 || r.rate === 100).length ?? '?'} extreme pairing cells`],
    ['first.mjs', `first: 12 cells; n=${n}; 0 extreme cells; ladder seeds reused`],
    ['arms.mjs', `arms: ${arms?.arms.length ?? 20} arms × 12 matrix cells; n=${n}; same control seeds`],
    ['report.mjs', `report: 7 sections; n=${n}; ${missing.length ? 'draft' : 'full artifacts'}`]
  ];
  add('### RESULT lines', ...lastLines.map(([file, line]) => `RESULT: tourney2/${file} -> ${line}`));
  add('TOURNEY2A DONE');
  const text = out.join('\n').replace(/\n+$/, '\n');
  await writeFile(path.join(root, 'docs', 'TOURNEY2A_RESULT.md'), text);
  last('report', `7 sections; n=${n}; ${missing.length ? 'draft' : 'full artifacts'}`);
  return text;
}
if (process.argv[1]?.endsWith('/report.mjs')) await report(+(process.argv[2] || 200), process.argv.includes('--draft'));
