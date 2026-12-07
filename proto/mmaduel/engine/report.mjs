// Aggregates the JSONL rows into the result tables. node report.mjs <file.jsonl> [kind]
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
export const SHORT = { fighter_pressure_boxer: 'Boxer', fighter_kickboxer: 'Kickboxer', fighter_chain_wrestler: 'Wrestler', fighter_bjj_technician: 'BJJ' };
export const FIGHTERS = Object.keys(SHORT);
export const load = (f) => readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l));
const pct = (x) => (100 * x).toFixed(1);
const pts = (r, seat) => (r.winner === seat ? 1 : r.winner < 0 ? 0.5 : 0);

export function fighterTable(rows) {
  const per = {}, mx = {};
  for (const f of FIGHTERS) { per[f] = [0, 0]; mx[f] = {}; for (const g of FIGHTERS) mx[f][g] = [0, 0]; }
  for (const r of rows) {
    per[r.fa][0] += pts(r, 0); per[r.fa][1]++; per[r.fb][0] += pts(r, 1); per[r.fb][1]++;
    mx[r.fa][r.fb][0] += pts(r, 0); mx[r.fa][r.fb][1]++; mx[r.fb][r.fa][0] += pts(r, 1); mx[r.fb][r.fa][1]++;
  }
  const win = Object.fromEntries(FIGHTERS.map((f) => [f, per[f][0] / per[f][1]]));
  const beatsAll = FIGHTERS.filter((f) => FIGHTERS.filter((g) => g !== f).every((g) => mx[f][g][0] / mx[f][g][1] > 0.5));
  let md = '| fighter | overall | ' + FIGHTERS.map((g) => 'v ' + SHORT[g]).join(' | ') + ' |\n|---|---:|' + FIGHTERS.map(() => '---:').join('|') + '|\n';
  for (const f of FIGHTERS) md += '| ' + SHORT[f] + ' | ' + pct(win[f]) + ' | ' + FIGHTERS.map((g) => (f === g ? '(50)' : pct(mx[f][g][0] / mx[f][g][1]))).join(' | ') + ' |\n';
  return { win, beatsAll, md, mx };
}

export function finishTable(rows) {
  const m = {}, rounds = {}, acts = {};
  for (const r of rows) {
    m[r.method] = (m[r.method] || 0) + 1;
    if (!['DECISION', 'DRAW'].includes(r.method)) { rounds[r.round] = (rounds[r.round] || 0) + 1; const k = 'R' + r.round + '.' + r.act; acts[k] = (acts[k] || 0) + 1; }
  }
  const n = rows.length, fin = n - (m.DECISION || 0) - (m.DRAW || 0);
  const share = Object.fromEntries(['KO', 'TKO_BODY', 'TKO_LEGS', 'SUBMISSION', 'DECISION', 'DRAW'].map((k) => [k, (m[k] || 0) / n]));
  const late = ((rounds[2] || 0) + (rounds[3] || 0)) / Math.max(1, fin);
  const topActs = Object.entries(acts).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => k + ' ' + pct(v / Math.max(1, fin))).join(', ');
  return { finish: fin / n, share, late, rounds, md: '| KO | TKO body | TKO legs | submission | decision | draw | finish rate | finishes in R1 / R2 / R3 |\n|---:|---:|---:|---:|---:|---:|---:|---|\n| '
    + ['KO', 'TKO_BODY', 'TKO_LEGS', 'SUBMISSION', 'DECISION', 'DRAW'].map((k) => pct(share[k])).join(' | ') + ' | ' + pct(fin / n) + ' | '
    + [1, 2, 3].map((k) => pct((rounds[k] || 0) / Math.max(1, fin))).join(' / ') + ' |\n', topActs };
}

export function firstActivator(rows) {
  let s = 0; for (const r of rows) s += pts(r, r.first); return s / rows.length;
}

export function loops(rows) {
  const n = rows.length, fins = rows.filter((r) => !['DECISION', 'DRAW'].includes(r.method));
  const re = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
  for (const r of rows) r.roundEnds.forEach((e, i) => { re[i][0] += e.sta[0] + e.sta[1]; re[i][1] += e.fat[0] + e.fat[1]; re[i][2] += 2; re[i][3] += ['LONG', 'MID', 'CLOSE', 'CLINCH'].includes(e.pos) ? 0 : 1; });
  const deadActs = rows.reduce((a, r) => a + r.dead[0] + r.dead[1], 0) / rows.reduce((a, r) => a + r.acts[0] + r.acts[1], 0);
  const groundActs = rows.reduce((a, r) => a + r.groundActs, 0) / rows.reduce((a, r) => a + r.acts[0] + r.acts[1], 0);
  return {
    spiral: fins.filter((r) => r.spiral).length / Math.max(1, fins.length), fat6: rows.filter((r) => r.fat6[0] || r.fat6[1]).length / n,
    deadActs, groundActs,
    roundEnd: re.map(([s, f, k, g]) => k ? { sta: (s / k).toFixed(2), fat: (f / k).toFixed(2), onGround: pct(g / (k / 2)) } : null),
    kd: rows.reduce((a, r) => a + r.kds[0] + r.kds[1], 0) / n, td: rows.reduce((a, r) => a + r.tds[0] + r.tds[1], 0) / n,
  };
}

export function reactionsTable(rows) {
  const card = {}, vs = {}, ap = {}; let total = 0, feints = 0;
  for (const r of rows) for (const x of r.reacts) { total++; if (x.feint) feints++; card[x.card] = (card[x.card] || 0) + 1; vs[x.vs] = (vs[x.vs] || 0) + 1; ap[x.apLeft] = (ap[x.apLeft] || 0) + 1; }
  const top = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => k + ' ' + pct(v / total)).join(', ');
  return { perBout: total / rows.length, feintShare: feints / Math.max(1, total), card: top(card), vs: top(vs), ap: top(ap) };
}

export function cardShare(rows) {
  const per = {};
  for (const r of rows) for (const [seat, f] of [[0, r.fa], [1, r.fb]]) {
    per[f] = per[f] || {}; for (const [c, k] of Object.entries(r.plays[seat])) per[f][c] = (per[f][c] || 0) + k;
  }
  const out = {};
  for (const [f, m] of Object.entries(per)) {
    const tot = Object.values(m).reduce((a, b) => a + b, 0);
    const s = Object.entries(m).sort((a, b) => b[1] - a[1]);
    out[f] = { top: s.slice(0, 5).map(([c, k]) => c + ' ' + pct(k / tot)).join(', '), max: s.length ? s[0][1] / tot : 0, playsPerBout: 0 };
  }
  return out;
}

export function zoneDamage(rows) {
  const per = {};
  for (const r of rows) for (const [seat, f] of [[0, r.fa], [1, r.fb]]) {
    per[f] = per[f] || { HEAD: 0, BODY: 0, LEGS: 0, n: 0 }; per[f].n++;
    for (const z of ['HEAD', 'BODY', 'LEGS']) per[f][z] += r.dmg[seat][z];
  }
  return Object.fromEntries(Object.entries(per).map(([f, v]) => [f, { HEAD: (v.HEAD / v.n).toFixed(2), BODY: (v.BODY / v.n).toFixed(2), LEGS: (v.LEGS / v.n).toFixed(2) }]));
}

export function planTable(rows) {
  const m = {};
  for (const r of rows) { const k = r.plan + '|' + r.fa; m[k] = m[k] || [0, 0]; m[k][0] += pts(r, 0); m[k][1]++; }
  const plans = {};
  for (const [k, v] of Object.entries(m)) { const [p, f] = k.split('|'); plans[p] = plans[p] || {}; plans[p][f] = v[0] / v[1]; }
  return plans;
}

export function premium(rows) {
  const m = {};
  for (const r of rows) { const k = r.strong + ' v ' + r.weak; m[k] = m[k] || [0, 0]; m[k][0] += pts(r, r.strongSeat); m[k][1]++; }
  return Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v[0] / v[1]]));
}

if (process.argv[2] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const rows = load(process.argv[2]);
  const kind = process.argv[3] || 'pairs';
  if (kind === 'pairs') {
    const ft = fighterTable(rows), fin = finishTable(rows);
    console.log(ft.md); console.log('beats all three:', ft.beatsAll.map((f) => SHORT[f]).join(',') || 'none');
    console.log(fin.md); console.log('top finish activations:', fin.topActs);
    console.log('first activator:', pct(firstActivator(rows)));
    console.log('loops:', JSON.stringify(loops(rows)));
    console.log('reactions:', JSON.stringify(reactionsTable(rows), null, 1));
    console.log('cards:', JSON.stringify(cardShare(rows), null, 1));
    console.log('zones:', JSON.stringify(zoneDamage(rows)));
  } else if (kind === 'grid') {
    const t = planTable(rows);
    const list = Object.entries(t).map(([p, v]) => [p, v, Math.max(...Object.values(v))]).sort((a, b) => b[2] - a[2]);
    for (const [p, v, mx] of list.slice(0, +(process.argv[4] || 15))) console.log(p.padEnd(22), FIGHTERS.map((f) => SHORT[f] + ' ' + pct(v[f] ?? NaN)).join('  '), ' max', pct(mx));
  } else if (kind === 'premium') console.log(JSON.stringify(premium(rows)));
  else if (kind === 'pick') {
    // the top 5 plans by best-deck score, plus each deck's own best plan
    const t = planTable(rows);
    const list = Object.entries(t).map(([p, v]) => [p, Math.max(...Object.values(v))]).sort((a, b) => b[1] - a[1]);
    const pick = new Set(list.slice(0, 5).map((x) => x[0]));
    for (const f of FIGHTERS) pick.add(Object.entries(t).sort((a, b) => b[1][f] - a[1][f])[0][0]);
    console.log([...pick].join(','));
  }
}
