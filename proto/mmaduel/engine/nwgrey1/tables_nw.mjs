// NWGREY1 tables. Run from proto/mmaduel/engine.
//   node nwgrey1/tables_nw.mjs refit <dir with gates_*.json>      the 10 release gates: today (KD20's tables, same instrument + seeds) v as builds
//   node nwgrey1/tables_nw.mjs search <rows dir> <budget>          the build search (field_*.jsonl rows) -> markdown + search_<budget>.json
//   node nwgrey1/tables_nw.mjs swing <rows dir> <budget>           each threshold alone v none, its owners, paired seeds
import { readFileSync, existsSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { BARS, NAMES, ARTS, bars } from './build.mjs';
import { RULES } from './thr.mjs';
const [mode, dir, budArg] = process.argv.slice(2);
const ROOT = new URL('../../../../', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const GATES = ['Round 3 reached 60-80%', 'KO+TKO+SUB 45-60%', 'Decision 38-52%', 'Draws <= 2%', 'First-activator decisive share <= 53%', 'Striker-first v grappler-first 47-53%', 'No pairing side > 60%', 'Fixed plan <= 60% (best plan, worst deck)', 'Read premium >= 5 points (LOOKAHEAD v the same bot never Reading)', 'LOOKAHEAD v GREEDY >= 65%'];
const OKF = [(x) => x >= 60 && x <= 80, (x) => x >= 45 && x <= 60, (x) => x >= 38 && x <= 52, (x) => x <= 2, (x) => x <= 53, (x) => x >= 47 && x <= 53, (x) => x <= 60, (x) => x <= 60, (x) => x >= 55, (x) => x >= 65];
// the published column of KD20's gate table for one arm: the number each gate reads (fixed plan: the worst deck's best plan)
function docGates(file, col) {
  const L = readFileSync(join(ROOT, file), 'utf8').split('\n'), h = L.findIndex((l) => l.startsWith('| gate |') && l.includes(col));
  const ci = L[h].split('|').map((s) => s.trim()).indexOf(col), out = [], fighters = {};
  for (let i = h + 2; L[i] && L[i].startsWith('|'); i++) {
    const c = L[i].split('|').map((s) => s.trim()), g = c[1], v = c[ci], nums = (v.match(/\d+\.\d+/g) || []).map(Number);
    const k = GATES.indexOf(g);
    if (k === 7) out[k] = Math.max(...nums); else if (k >= 0) out[k] = nums[0];
    if (g === 'Each fighter 45-55%') for (const m of v.matchAll(/(Boxer|Kickboxer|Wrestler|BJJ) (\d+\.\d+)/g)) fighters[m[1]] = +m[2];
  }
  return { num: out, win: fighters, label: col, file };
}
const f1 = (x) => (x == null || isNaN(x) ? '-' : x.toFixed(1));
const pct = (x) => (100 * x).toFixed(1);
if (mode === 'refit') {
  const J = (f) => JSON.parse(readFileSync(join(dir, f), 'utf8'));
  const sets = [['LIVE 1.9', docGates('docs/kd20/tables.md', 'k20_CTL'), J('gates_nw_CTL_builds.json')],
    ['TEST 2.1', docGates('docs/kd20/tables_s611_test21.md', 'k20_BRM-SND-FLS-BRE1'), existsSync(join(dir, 'gates_nw_BRM-SND-FLS-BRE1_builds.json')) ? J('gates_nw_BRM-SND-FLS-BRE1_builds.json') : null]];
  const o = [];
  for (const [nm, a, b] of sets) {
    if (!b) { o.push('(' + nm + ': no rows yet)'); continue; }
    o.push('#### ' + nm + ' (today: ' + a.file + ' column ' + a.label + '; as builds: ' + b.nm + ', ' + b.n + ' pair bouts, ' + b.top + ' top-plan bouts)\n');
    o.push('| gate | today | as builds | gap (points) | within 1.5 |', '|---|---:|---:|---:|---|');
    let within = 0, pa = 0, pb = 0;
    GATES.forEach((g, i) => { const x = a.num[i], y = b.num[i], d = y - x, w = Math.abs(d) <= 1.5; within += w; pa += OKF[i](x); pb += OKF[i](y);
      o.push('| ' + g + ' | ' + (OKF[i](x) ? '' : 'FAIL ') + f1(x) + ' | ' + (OKF[i](y) ? '' : 'FAIL ') + f1(y) + ' | ' + (d >= 0 ? '+' : '') + f1(d) + ' | ' + (w ? 'yes' : '**no**') + ' |'); });
    o.push('| each fighter (Boxer / Kickboxer / Wrestler / BJJ) | ' + ['Boxer', 'Kickboxer', 'Wrestler', 'BJJ'].map((k) => f1(a.win[k])).join(' / ') + ' | ' + ['Boxer', 'Kickboxer', 'Wrestler', 'BJJ'].map((k) => f1(b.win[k])).join(' / ') + ' | | |');
    o.push('', 'RESULT: refit ' + nm + ' -> ' + within + '/10 gates within 1.5 points; gates passed today ' + pa + '/10, as builds ' + pb + '/10 (worst pairing ' + b.maxPair + ', beats all three ' + (b.beatsAll.join(',') || 'none') + ')', '');
  }
  console.log(o.join('\n'));
} else if (mode === 'search' || mode === 'swing') {
  const bud = +budArg, rows = {};
  const files = readdirSync(dir).filter((f) => f.startsWith('field_') && f.endsWith('.jsonl') && f.includes('_' + bud + '_'));
  for (const f of files) { const arm = f.replace('.jsonl', '').split('_')[2]; /* field_<budget>_<arm>_<part>.jsonl */ for (const l of readFileSync(join(dir, f), 'utf8').split('\n')) if (l) { const r = JSON.parse(l); ((rows[arm] = rows[arm] || {})[r.b] = rows[arm][r.b] || []).push(r); } }
  const S = JSON.parse(readFileSync(join(dir, '..', 'sample_' + bud + '.json'), 'utf8')), byId = Object.fromEntries(S.map((b) => [b.id, b]));
  const field = JSON.parse(readFileSync(join(dir, '..', 'field_' + bud + '.json'), 'utf8')), today = field.slice(0, 4).map((b) => b.id);
  const win = (l) => l.reduce((n, r) => n + r.w, 0) / l.length;
  const top = (b) => { const x = bars(b), m = Math.max(...BARS.map((k) => x[k])); return BARS.filter((k) => x[k] === m); };
  const pure = (b) => { const x = bars(b), A = ARTS[b.art], two = BARS.slice().sort((p, q) => x[q] - x[p]).slice(0, 2), third = Math.max(...BARS.filter((k) => k !== A.p && k !== A.s).map((k) => x[k])); return x[A.p] > third && x[A.s] >= third && two.length; };
  const line = (b, w, n) => '| ' + b.id.replace('nw_', '') + (today.includes(b.id) ? ' **(today)**' : '') + ' | ' + b.art + ' | ' + BARS.map((k) => bars(b)[k]).join(' / ') + ' | ' + top(b).map((k) => NAMES[k]).join(' + ') + ' | ' + (pure(b) ? 'pure' : 'mixed') + ' | ' + pct(w) + ' | ' + n + ' |';
  if (mode === 'search') {
    const all = rows.all || {}, scr = {};
    for (const [id, l] of Object.entries(all)) scr[id] = { w: win(l), n: l.length, b: byId[id] };
    const ranked = Object.values(scr).filter((x) => x.b).sort((p, q) => q.w - p.w);
    const deep = ranked.filter((x) => x.n >= 200), top20 = deep.slice(0, 20);
    const o = ['| build | art | Power / Speed / Grappling / Ring IQ / Cardio | top attribute | pure / mixed | win % v the field | bouts |', '|---|---|---|---|---|---:|---:|'];
    for (const x of top20) o.push(line(x.b, x.w, x.n));
    const inBand = (l) => l.filter((x) => x.w >= 0.5 && x.w <= 0.58).length;
    const tops = new Set(top20.flatMap((x) => top(x.b))), p10 = deep.slice(0, 10);
    const best = {}; for (const k of BARS) { const x = deep.find((y) => top(y.b).includes(k)) || ranked.find((y) => top(y.b).includes(k)); best[k] = x; }
    const artAvg = {}; for (const x of ranked) (artAvg[x.b.art] = artAvg[x.b.art] || []).push(x.w);
    const out = { bud, screened: ranked.length, deep: deep.length, maxDeep: deep[0] && deep[0].w, over58: deep.filter((x) => x.w > 0.58).length, bandDeep: inBand(deep), bandAll: inBand(ranked), tops: [...tops], pureTop10: p10.filter((x) => pure(x.b)).length, mixedTop10: p10.filter((x) => !pure(x.b)).length,
      today: today.map((id) => scr[id] && { id, w: scr[id].w, n: scr[id].n }), points: ranked.map((x) => ({ id: x.b.id, art: x.b.art, w: x.w, n: x.n, bars: BARS.map((k) => bars(x.b)[k]) })) };
    writeFileSync(join(dir, '..', 'search_' + bud + '.json'), JSON.stringify(out));
    console.log('### The top 20 (refined: ' + deep.length + ' builds with 200+ bouts; ' + ranked.length + ' screened)\n\n' + o.join('\n'));
    console.log('\n### Each attribute\'s best build\n\n| attribute | best build where it is the top bar | win % | bouts |\n|---|---|---:|---:|\n' + BARS.map((k) => { const x = best[k]; return '| ' + NAMES[k] + ' | ' + (x ? x.b.id.replace('nw_', '') + ' (' + BARS.map((q) => bars(x.b)[q]).join('/') + ')' : '-') + ' | ' + (x ? pct(x.w) : '-') + ' | ' + (x ? x.n : '-') + ' |'; }).join('\n'));
    console.log('\n### By art (every screened build)\n\n' + Object.entries(artAvg).map(([a, l]) => '- ' + a + ': mean ' + pct(l.reduce((p, q) => p + q, 0) / l.length) + '%, best ' + pct(Math.max(...l)) + '%, builds ' + l.length).join('\n'));
    console.log('\n### Today\'s four as builds in the search\n\n' + out.today.map((t) => t ? '- ' + t.id + ': ' + pct(t.w) + '% (' + t.n + ' bouts)' : '-').join('\n'));
    console.log('\nRESULT: search ' + bud + ' -> best ' + pct(out.maxDeep) + '% (' + (out.over58 ? out.over58 + ' above 58: FAIL' : 'none above 58') + '); top attributes in the top 20: ' + out.tops.map((k) => NAMES[k]).join(', ') + ' (' + out.tops.length + '/5); top 10 pure ' + out.pureTop10 + ' / mixed ' + out.mixedTop10 + '; distinct builds in 50-58%: ' + out.bandDeep + ' of ' + deep.length + ' refined, ' + out.bandAll + ' of ' + ranked.length + ' screened');
  } else {
    const none = rows.none || {}, o = ['| threshold | the rule | owners | owners win % none -> alone | swing (points) | 2-5? | fires a bout |', '|---|---|---:|---|---:|---|---:|'];
    const sw = {};
    for (const k of Object.keys(RULES)) {
      const al = rows[k]; if (!al) { o.push('| ' + k + ' | ' + RULES[k] + ' | 0 | - | - | - | - |'); continue; }
      let a = 0, b = 0, n = 0, fires = 0;
      for (const [id, l] of Object.entries(al)) { const base = none[id]; if (!base) continue; const m = Math.min(l.length, base.length); a += win(base.slice(0, m)) * m; b += win(l.slice(0, m)) * m; n += m; fires += l.slice(0, m).reduce((p, r) => p + (r.nw[k] || 0), 0); }
      const d = 100 * (b - a) / n; sw[k] = d;
      o.push('| ' + k + ' | ' + RULES[k] + ' | ' + Object.keys(al).length + ' (' + n + ' bouts) | ' + pct(a / n) + ' -> ' + pct(b / n) + ' | ' + (d >= 0 ? '+' : '') + d.toFixed(1) + ' | ' + (Math.abs(d) > 6 ? '**above 6**' : d >= 2 && d <= 5 ? 'yes' : 'no') + ' | ' + (fires / n).toFixed(2) + ' |');
    }
    const inR = Object.values(sw).filter((d) => d >= 2 && d <= 5).length, over = Object.values(sw).filter((d) => Math.abs(d) > 6).length;
    console.log(o.join('\n') + '\n\nRESULT: swing ' + bud + ' -> ' + inR + '/15 thresholds move their owners 2-5 points, ' + over + ' above 6');
  }
}
