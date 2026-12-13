// 5. The same current level-4 man with 9/12/15/18 cards. Cuts follow runlab worth; additions follow GOOD (runlab won/far best first).
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ARTS, BUILDS, GOOD, deckOf, laneRows, measure, averageStats, args, save, pct, fmt, last, HERE } from './common.mjs';
import { worth, normalize } from './worth.mjs';

export const SIZES = [9, 12, 15, 18];
export async function ranking(n, opt = {}) {
  if (opt.rank) return normalize(JSON.parse(await readFile(path.isAbsolute(opt.rank) ? opt.rank : path.join(HERE, opt.rank), 'utf8')).rows);
  const file = path.join(HERE, 'results', `worth-${n === 10 ? 10 : 100}.json`);
  try { return normalize(JSON.parse(await readFile(file, 'utf8')).rows); } catch { return worth(n === 10 ? 10 : 100, { ...opt, styles: opt.styles }); }
}
export function deckAt(art, size, rank) {
  const base = [...deckOf(art), ...BUILDS[art].extra], d = [...base], cuts = [], adds = [];
  const order = rank?.find(r => r.me === art)?.order; if (!order) throw new Error(`no worth ranking for ${art}`);
  if (size < d.length) for (const id of order) { if (d.length <= size) break; if (!deckOf(art).includes(id)) continue; const i = d.indexOf(id); if (i >= 0 && !cuts.includes(id)) { d.splice(i, 1); cuts.push(id); } }
  if (size > d.length) for (const id of GOOD[art]) { if (d.length >= size) break; if (!d.includes(id)) { d.push(id); adds.push(id); } }
  if (d.length !== size) throw new Error(`${art}: cannot make deck ${size} (got ${d.length})`);
  return { deck: d, cuts, adds, base: base.length };
}
export function deckRows(rank, sizes = SIZES, styles = ARTS) {
  return styles.flatMap(me => sizes.flatMap(size => { const d = deckAt(me, size, rank); return ARTS.filter(him => him !== me).map(him => ({ me, him, size, a: me, b: him, A: { ...BUILDS[me], deck: d.deck }, B: BUILDS[him], deck: d.deck, cuts: d.cuts, adds: d.adds, base: d.base })); }));
}
export async function decks(n, opt = {}) {
  const rank = await ranking(n, opt), rows = deckRows(rank, opt.sizes, opt.styles), data = await laneRows(rows, n, opt);
  const cells = rows.map((r, i) => ({ me: r.me, him: r.him, size: r.size, cuts: r.cuts, adds: r.adds, base: r.base, deck: r.deck, ...measure(data[i]) }));
  const field = (opt.styles || ARTS).flatMap(me => (opt.sizes || SIZES).map(size => { const rs = cells.filter(r => r.me === me && r.size === size); return { me, size, base: rs[0].base, cuts: rs[0].cuts, adds: rs[0].adds, deck: rs[0].deck, field: averageStats(rs), cells: rs.map(r => ({ him: r.him, ...r })) }; }));
  return { rank: rank.map(r => ({ me: r.me, order: r.order })), cells, field };
}
if (process.argv[1]?.replace(/\\/g, '/').endsWith('/decks.mjs')) {
  const q = args(), x = await decks(q.n, q);
  console.log('Population: each style vs three other current level-4 men; thinking/thinking; same attrs/perks/won cards, only deck size changes; paired seeds and swapped sides.');
  for (const r of x.field) console.log(`${r.me.padEnd(4)} ${r.size} base ${r.base} ${pct(r.field)} | ${r.cells.map(c => `${c.him} ${pct(c)}`).join(' | ')} cuts ${r.cuts.join(',')} adds ${r.adds.join(',')}`);
  await save(q.out || `results/decks-${q.n}.json`, { n: q.n, seed: q.seed, ...x });
  const bad = x.cells.filter(r => r.rate === 0 || r.rate === 100); if (bad.length) console.log('TRIAL EXTREMES: ' + bad.map(r => `${r.me}:${r.him}:${r.size}`).join(', '));
  last('decks', `${x.cells.length} cells; n=${q.n}; field n=${3 * q.n}; ${bad.length} extreme pairing cells`);
}
