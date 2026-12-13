// Step 5 prerequisite: runlab.mjs's worth throw-out rows, in its own worker lane (no stronger rows, no rewritten bench).
import { ARTS, PLAIN, deckOf, mk, laneRows, stat, averageStats, args, save, pct, fmt, last, TEXT } from './common.mjs';

export function normalize(rows) {
  return rows.map(r => { const cards = r.cards.map(c => ({ ...c, bench: c.bench ?? Math.round(c.cells.reduce((a, x) => a + Math.round(x.rate), 0) / c.cells.length) })); cards.sort((a, b) => b.bench - a.bench || a.order - b.order); return { ...r, cards, order: cards.map(c => c.id) }; });
}
export function worthRows(styles = ARTS) {
  return styles.flatMap(me => {
    const base = deckOf(me), ids = [...new Set(base)];
    return ['plain', ...ids.map(id => `cut:${id}`)].flatMap(name => ARTS.filter(him => him !== me).map(him => ({ me, him, name, A: mk(me, PLAIN, name === 'plain' ? base : base.filter((id, i) => i !== base.indexOf(name.slice(4)))), B: mk(him, PLAIN), pa: 'think', pb: 'think' })));
  });
}
export async function worth(n, opt = {}) {
  const rows = worthRows(opt.styles), data = await laneRows(rows, n, { ...opt, which: 'runlab' });
  const by = new Map();
  rows.forEach((r, i) => { const x = stat(data[i].map(s => ({ over: { w: s === 1 ? 'A' : s === 0 ? 'B' : null } }))); const key = `${r.me}:${r.name}`; if (!by.has(key)) by.set(key, []); by.get(key).push({ ...x, foe: r.him }); });
  return (opt.styles || ARTS).map(me => {
    const base = averageStats(by.get(`${me}:plain`));
    const cards = [...new Set(deckOf(me))].map((id, order) => { const cells = by.get(`${me}:cut:${id}`), field = averageStats(cells), bench = Math.round(cells.reduce((a, c) => a + Math.round(c.rate), 0) / cells.length); return { id, name: TEXT[id].name, order, field, bench, delta: field.rate - base.rate, cells }; });
    cards.sort((a, b) => b.bench - a.bench || a.order - b.order);
    return { me, base, cells: by.get(`${me}:plain`), cards, order: cards.map(c => c.id) };
  });
}
if (process.argv[1]?.replace(/\\/g, '/').endsWith('/worth.mjs')) {
  const q = args(100), rows = await worth(q.n, q);
  console.log('Population: each style vs the three other plain styles; thinking/thinking; sides swapped and shared seeds. One copy thrown out; field n=3×n.');
  for (const r of rows) console.log(`${r.me}: plain ${pct(r.base)}; ${r.cards.map(c => `${c.id} ${fmt(c.delta, 1)}`).join(' | ')}`);
  await save(q.out || `results/worth-${q.n}.json`, { n: q.n, fieldN: 3 * q.n, seed: q.seed, rows });
  const bad = rows.flatMap(r => r.cards.filter(c => c.field.rate === 0 || c.field.rate === 100));
  if (bad.length) console.log('TRIAL EXTREMES: ' + bad.map(c => c.id).join(', '));
  last('worth', `${rows.length} styles; ${q.n} bouts per foe; field n=${3 * q.n}; ${bad.length} extreme field cells`);
}
