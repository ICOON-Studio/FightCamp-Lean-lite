// 7. Proposed R levers are isolated arms; lab.mjs runs each on all six pairings at plain and current level 4, on the control seeds.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ARTS, PAIRS, PLAIN, BUILDS, HERE, laneRows, measure, args, save, pct, fmt, last, pairName } from './common.mjs';
import { ladder } from './ladder.mjs';
import { planRows } from './plans.mjs';
import { deckRows } from './decks.mjs';
import { normalize } from './worth.mjs';

export const ARMS = {
  guard2: { rules: { guard: 2 }, why: 'Cover takes 2 instead of 1 from a strike; dearest-attack/no-answer plan', focus: 'dearest' },
  stop65: { rules: { stop: 65 }, why: 'Answer cards stop 65% instead of 75%; defensive no-attack plan', focus: 'defence' },
  fightShot50: { rules: { fightShot: 50 }, why: 'A normal takedown resist is 50% instead of 40%; ground-first plan', focus: 'grounder' },
  fightShot30: { rules: { fightShot: 30 }, why: 'A normal takedown resist is 30% instead of 40%; weak found Wrestler', focus: 'search', style: 'wres' },
  getup5: { rules: { getup: 5 }, why: 'The base get-up costs 5 instead of 4; never-ground plan', focus: 'upright' },
  hardCost4: { rules: { hardCost: 4 }, why: 'Resist hard costs 4 instead of 3; hard/cover-only plan', focus: 'cover' },
  hand5: { rules: { hand: 5 }, why: 'Hand size 5 instead of 6; a counterweight to 9-card concentration and cheap-card plan', focus: 'cheap/deck' },
  hipsLock2: { rules: { hipsLock: 2 }, why: 'Heavy Hips blunts 2 instead of 1 Lock from underneath; BJJ vs Wrestler', focus: 'matrix' },
  lock7: { rules: { lock: 7 }, why: 'A tap needs 7 Lock instead of 6; submission-heavy found builds', focus: 'search', style: 'bjj' },
  lock5: { rules: { lock: 5 }, why: 'A tap needs 5 Lock instead of 6; weak found BJJ', focus: 'search', style: 'bjj' },
  start6: { rules: { start: 6 }, why: 'Start breath 6 instead of 7; first-move advantage', focus: 'first' },
  slowStart0: { rules: { slowStart: 0 }, why: 'The round starter gets normal turn breath instead of being suppressed; second-move advantage', focus: 'first' },
  tripPull0: { rules: { tripPull: 0 }, why: 'A stopped Trip no longer auto-pulls guard; ground-first BJJ plan', focus: 'grounder' },
  deadStuff35: { rules: { deadStuff: 35 }, why: 'Dead Leg adds 35 instead of 25 to takedown resistance; Kickboxer vs Wrestler', focus: 'matrix' },
  lowKick0: { rules: { lowKick: 0 }, why: 'Low Kick does 0 instead of 1 damage; it still applies Dead Leg', focus: 'matrix' },
  lowKick2: { rules: { lowKick: 2 }, why: 'Low Kick does 2 instead of 1 damage; weak found Kickboxer', focus: 'search', style: 'kick' },
  lockScore0: { rules: { lockScore: 0 }, why: 'Lock gains no longer add judge control; submission and points balance', focus: 'matrix' },
  under3: { rules: { under: 3 }, why: 'The man underneath gets 3 instead of 2 less breath per turn', focus: 'matrix' },
  back4: { rules: { back: 4 }, why: 'Turn breath 4 instead of 5; cheap-card plan', focus: 'cheap' },
  minNew3: { rules: { minNew: 3 }, why: 'Kept answers leave 3 new cards instead of 4; answer-heavy plan', focus: 'defence' }
};
async function load(file) { try { return JSON.parse(await readFile(path.isAbsolute(file) ? file : path.join(HERE, file), 'utf8')); } catch { return null; } }
function matrixRows() { return [0, 3].flatMap(level => PAIRS.map(([a, b]) => ({ a, b, level, A: level ? BUILDS[a] : PLAIN, B: level ? BUILDS[b] : PLAIN }))); }
async function controls(n, opt) { const x = await load(opt.baseline || `results/ladder-${n}.json`); if (x?.n === n && x.seed === (opt.seed || 1000)) return x.rows.filter(r => r.level === 0 || r.level === 3); return (await ladder(n, opt)).filter(r => r.level === 0 || r.level === 3); }
async function targeted(arm, n, opt) {
  const rows = [], a = ARMS[arm];
  if (a.focus && !['matrix', 'first', 'search'].includes(a.focus) && a.focus !== 'cheap/deck') {
    const x = await load(`results/plans-${n}.json`), flagged = x?.rows.filter(r => r.plan === a.focus && r.rate > 50) || [];
    const candidates = flagged;
    for (const r of candidates) { const q = planRows([a.focus], [r.me]).find(x => x.him === r.him && x.level === r.level); if (q) rows.push({ ...q, control: r.rate, controlCI: r.ci, target: 'plan' }); }
  }
  if (arm === 'lock7' || arm === 'hipsLock2') {
    const p = await load(`results/plans-${n}.json`); if (p) for (const r of p.rows.filter(r => r.rate > 50 && r.me === 'bjj' && ((arm === 'lock7' && ['grounder', 'defence'].includes(r.plan)) || (arm === 'hipsLock2' && r.plan === 'defence' && r.him === 'wres' && r.level === 3)))) { const q = planRows([r.plan], [r.me]).find(x => x.him === r.him && x.level === r.level); if (q) rows.push({ ...q, control: r.rate, controlCI: r.ci, target: 'plan' }); }
  }
  if (a.focus === 'cheap/deck') {
    const p = await load(`results/plans-${n}.json`), flagged = p?.rows.filter(r => r.plan === 'cheap' && r.rate > 50) || [];
    for (const r of flagged) { const q = planRows(['cheap'], [r.me]).find(x => x.him === r.him && x.level === r.level); if (q) rows.push({ ...q, control: r.rate, controlCI: r.ci, target: 'plan' }); }
    const d = await load(`results/decks-${n}.json`), worth = await load(`results/worth-${n === 10 ? 10 : 100}.json`);
    if (d && worth) for (const me of opt.styles || ARTS) { const rs = d.field.filter(r => r.me === me && [9, 18].includes(r.size)); const gap = (rs.find(r => r.size === 9)?.field.rate || 0) - (rs.find(r => r.size === 18)?.field.rate || 0); if (Math.abs(gap) < 10 && (rs.find(r => r.size === 9)?.field.rate || 0) <= 65) continue; for (const r of rs) for (const c of r.cells) { const q = deckRows(normalize(worth.rows), [r.size], [me]).find(x => x.him === c.him); if (q) rows.push({ ...q, target: 'deck', control: c.rate, controlCI: c.ci }); } }
  }
  if (a.focus === 'search' || arm === 'guard2') {
    const s = await load(`results/search-${n}.json`);
    if (s) for (const r of s.fixed.filter(x => ((!a.style && arm !== 'guard2') || x.art === (a.style || 'box')))) {
      const fixed = r.cells.filter(c => r.extremeFixed || r.field.rate < 35 || r.field.rate > 65 || c.rate < 35 || c.rate > 65);
      const found = r.foundCells.filter(c => r.extremeFound || r.foundField.rate < 35 || r.foundField.rate > 65 || c.rate < 35 || c.rate > 65);
      for (const c of fixed) rows.push({ a: r.art, b: c.him, A: r.build, B: BUILDS[c.him], target: 'search', control: c.rate, controlCI: c.ci, me: r.art, him: c.him });
      for (const c of found) rows.push({ a: r.art, b: c.him, A: r.build, B: s.found[c.him], target: 'search-found', control: c.rate, controlCI: c.ci, me: r.art, him: c.him });
    }
  }
  if (arm === 'guard2' || arm === 'lock7') {
    const l = await load(`results/ladder-${n}.json`); if (l) for (const r of l.rows) if ((arm === 'guard2' && r.level === 2 && r.pair === 'kick-box') || (arm === 'lock7' && ((r.level === 1 && r.pair === 'bjj-box') || (r.level === 2 && ['bjj-box', 'bjj-wres', 'kick-bjj'].includes(r.pair))))) rows.push({ a: r.a, b: r.b, A: r.A, B: r.B, level: r.level, pair: r.pair, target: 'ladder', control: r.rate, controlCI: r.ci });
  }
  return rows;
}
export async function arms(n, opt = {}) {
  const names = opt.arms?.length ? opt.arms : Object.keys(ARMS), control = await controls(n, opt), result = [];
  const report = async (name, phase) => { if (opt.progress) await opt.progress({ n, seed: opt.seed || 1000, control, arms: result }, name, phase); };
  for (const name of names) {
    if (!ARMS[name]) throw new Error('unknown arm ' + name);
    const a = ARMS[name], rows = matrixRows(), data = await laneRows(rows, n, { ...opt, rules: a.rules });
    const matrix = rows.map((r, i) => { const x = measure(data[i]), c = control.find(z => z.level === r.level && z.pair === pairName(r.a, r.b)); return { pair: pairName(r.a, r.b), level: r.level, control: c, arm: x, delta: x.rate - c.rate }; });
    result.push({ name, ...a, matrix, focus: [] }); await report();
  }
  for (const arm of result) {
    const name = arm.name, a = ARMS[name], targets = await targeted(name, n, opt), td = targets.length ? await laneRows(targets, n, { ...opt, which: targets.some(r => r.target === 'plan') ? 'worker' : 'lab', rules: a.rules }) : [];
    arm.focus = targets.map((r, i) => ({ ...r, arm: measure(td[i]), delta: measure(td[i]).rate - r.control })); await report();
  }
  return { n, seed: opt.seed || 1000, control, arms: result };
}
if (process.argv[1]?.endsWith('/arms.mjs')) {
  const q = args(); if (q.list) { for (const [k, v] of Object.entries(ARMS)) console.log(`${k}: ${JSON.stringify(v.rules)} ${v.why}`); last('arms', `${Object.keys(ARMS).length} available R arms; no engine edits`); }
  else { const file = q.out || `results/arms-${q.n}${q.arms?.length ? '-' + q.arms.join('-') : ''}.json`; console.log('Population: all six distinct pairings, plain/current level 4; thinking/thinking; same seeds and corners as control; draw half.'); const x = await arms(q.n, { ...q, progress: async (x, name, phase) => { const a = x.arms.find(a => a.name === name); console.log(`progress ${x.arms.length} ${a.name} ${phase}: ${a.matrix.length} matrix rows; ${a.focus.length} targets`); await save(file, x); } }); for (const a of x.arms) { console.log(`${a.name} ${JSON.stringify(a.rules)}`); for (const r of a.matrix) console.log(`${r.level ? 'L4' : 'P '} ${r.pair.padEnd(10)} control ${pct(r.control)} arm ${pct(r.arm)} delta ${fmt(r.delta)}`); for (const r of a.focus) console.log(`  target ${r.target} ${r.me || r.a}-${r.him || r.b} ${r.plan || r.size || ''} ${fmt(r.control)} -> ${pct(r.arm)} delta ${fmt(r.delta)}`); } await save(file, x); last('arms', `${x.arms.length} arms × 12 matrix cells; n=${q.n}; same control seeds`); }
}
