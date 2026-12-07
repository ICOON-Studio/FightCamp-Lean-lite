// READCARD1 dominated-card audit: for every pair of cards one fighter can hold (deck + basics), each card that is never
// better than another: same kind / tell / timing / effect, same or wider ranges, positions and zones, numbers not lower,
// costs not lower. node v14/audit14.mjs [content.json] [deckKey]  -> markdown on stdout
import { readJson } from './content14.mjs';

const SUBSET = ['source_positions', 'zones'];
const LOWER = ['cost_ap', 'cost_stamina', 'cost_momentum', 'cd'];
const HIGHER = ['dmg', 'hit_bonus', 'crit_bonus', 'control', 'progress', 'amount', 'combo_bonus', 'cage_push', 'counter'];
const SAME = ['kind', 'tell', 'timing', 'dir', 'effect_id', 'attack_family', 'destination_position_on_success', 'destination_position_on_failure', 'sub', 'push', 'clinch_break', 'control_side', 'requires_status', 'applies_status'];
const ONCE = ['once_act', 'once_round', 'once_fight'];
const SKIP = new Set(['id', 'name', 'src', 'rarity', 'tags', 'basic', 'type', 'family', 'response_tags', 'legal_ranges', 'reaction', ...SUBSET, ...LOWER, ...HIGHER, ...SAME, ...ONCE]);
const ALLR = ['LONG', 'MID', 'CLOSE'];
const sub = (a, b) => b.every((x) => a.includes(x));
const eq = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
// a's reaction at least as good as b's against everything b answers
function rxAtLeast(a, b) {
  if (!a && !b) return { ok: true, why: [] };
  if (!a || !b || a.kind !== b.kind) return { ok: false };
  const why = [];
  for (const [fam, m] of Object.entries(b.answers || {})) { const x = (a.answers || {})[fam]; if (x == null || x < m) return { ok: false }; if (x > m) why.push('answers ' + fam + ' better'); }
  if (Object.keys(a.answers || {}).length > Object.keys(b.answers || {}).length) why.push('answers more');
  for (const k of ['strength', 'block', 'partial', 'counter', 'counter_body']) { if ((a[k] || 0) < (b[k] || 0)) return { ok: false }; if ((a[k] || 0) > (b[k] || 0)) why.push(k + ' higher'); }
  for (const k of ['stat', 'away', 'fatigue']) if (!eq(a[k], b[k])) return { ok: false };
  if (!sub(a.vs || [], b.vs || [])) return { ok: false };
  return { ok: true, why };
}
// does card a dominate card b? returns null or the list of ways a is better (empty = identical in play)
export function dominates(a, b) {
  const why = [];
  for (const k of SAME) if (!eq(a[k], b[k])) return null;
  for (const k of SUBSET) { const A = a[k] || [], B = b[k] || []; if (!sub(A, B)) return null; if (A.length > B.length) why.push('wider ' + k.replace('source_', '')); }
  const RA = (a.legal_ranges || []).length ? a.legal_ranges : ALLR, RB = (b.legal_ranges || []).length ? b.legal_ranges : ALLR;
  if (!sub(RA, RB)) return null;
  if (RA.length > RB.length) why.push('wider ranges (' + RA.join('/') + ' v ' + RB.join('/') + ')');
  for (const k of LOWER) { if ((a[k] || 0) > (b[k] || 0)) return null; if ((a[k] || 0) < (b[k] || 0)) why.push('cheaper ' + k.replace('cost_', '') + ' ' + (a[k] || 0) + ' v ' + (b[k] || 0)); }
  for (const k of HIGHER) { if ((a[k] || 0) < (b[k] || 0)) return null; if ((a[k] || 0) > (b[k] || 0)) why.push('more ' + k + ' ' + (a[k] || 0) + ' v ' + (b[k] || 0)); }
  for (const k of ONCE) if (a[k] && !b[k]) return null;
  const rx = rxAtLeast(a.reaction, b.reaction);
  if (!rx.ok) return null;
  why.push(...rx.why);
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) if (!SKIP.has(k) && !eq(a[k], b[k])) return null;
  return why;
}
export function audit(raw, deckKey) {
  const byId = Object.fromEntries(raw.cards.map((c) => [c.id, c]));
  const basics = raw.cards.filter((c) => c.basic).map((c) => c.id);
  const out = [];
  for (const [f, deck] of Object.entries(raw.decks[deckKey])) {
    const held = [...new Set(deck)].concat(basics);
    for (const x of held) for (const y of held) {
      if (x === y) continue;
      const w = dominates(byId[x], byId[y]);
      if (w == null) continue;
      if (!w.length && x > y) continue; // identical pair: list once
      out.push({ f, better: x, worse: y, why: w.length ? w.join(', ') : 'identical in play', betterBasic: !!byId[x].basic, worseBasic: !!byId[y].basic });
    }
  }
  return out;
}
// Usage: how often each deck card is played a bout by the fighter who holds it (LOOKAHEAD v LOOKAHEAD rows): a card that
// is never strictly dominated can still be dead in play. node v14/audit14.mjs usage <rows.jsonl> <content.json> <deckKey>
export function usage(rows, raw, deckKey) {
  const out = [];
  for (const [f, deck] of Object.entries(raw.decks[deckKey])) {
    const mine = rows.flatMap((r) => [r.fa === f ? r.plays[0] : null, r.fb === f ? r.plays[1] : null]).filter(Boolean);
    const copies = {}; for (const id of deck) copies[id] = (copies[id] || 0) + 1;
    for (const [id, n] of Object.entries(copies)) {
      const c = raw.cards.find((x) => x.id === id);
      if (c.kind === 'REACTION') continue;
      out.push({ f, id, copies: n, perBout: mine.reduce((a, p) => a + (p[id] || 0), 0) / mine.length });
    }
  }
  return out.sort((a, b) => a.perBout - b.perBout);
}
if (process.argv[1] && process.argv[1].endsWith('audit14.mjs') && process.argv[2] === 'usage') {
  const { readFileSync } = await import('node:fs');
  const rows = readFileSync(process.argv[3], 'utf8').trim().split('\n').map((l) => JSON.parse(l));
  const raw = readJson(process.argv[4]), key = process.argv[5];
  console.log('| fighter | deck card | copies | played a bout |\n|---|---|---:|---:|');
  for (const u of usage(rows, raw, key).filter((u) => u.perBout < 0.1)) console.log('| ' + u.f.replace('fighter_', '') + ' | ' + u.id + ' | ' + u.copies + ' | ' + u.perBout.toFixed(3) + ' |');
} else if (process.argv[1] && process.argv[1].endsWith('audit14.mjs')) {
  const raw = readJson(process.argv[2] || 'content_v13.json'), key = process.argv[3] || Object.keys(raw.decks)[0];
  const rows = audit(raw, key), pairs = {};
  for (const r of rows) { const k = r.better + ' > ' + r.worse; (pairs[k] = pairs[k] || { ...r, fs: [] }).fs.push(r.f.replace('fighter_', '')); }
  console.log('| never better than | the dominated card | fighters holding both | why | slot |\n|---|---|---|---|---|');
  for (const r of Object.values(pairs)) console.log('| ' + r.better + (r.betterBasic ? ' (basic)' : '') + ' | ' + r.worse + (r.worseBasic ? ' (basic)' : '') + ' | ' + r.fs.join(', ') + ' | ' + r.why + ' | ' + (r.worseBasic ? 'basic (no deck slot)' : 'deck slot') + ' |');
  console.log('\nAUDIT ' + Object.keys(pairs).length + ' dominated pairs in ' + process.argv[2]);
}
