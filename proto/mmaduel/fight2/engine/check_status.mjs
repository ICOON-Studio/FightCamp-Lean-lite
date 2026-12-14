// S623: no status may be silent. Every flag the rules keep on a man (f.t.x, f.next.x, the named ones) is a chip in status.mjs or has its
// reason in SILENT; every icon has its file; and over real bouts every chip comes up at least once, with words for both seats.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { newFight, act, actor, options } from './fight.mjs';
import * as bots from './bots.mjs';
import { makeRng } from './rng.mjs';
import { CARDS } from './cards.mjs';
import { deckOf } from './decks.mjs';
import { RULES } from './twohands.mjs';
import { PERKS } from './cards_text.mjs';
import { statuses, ICON, SILENT } from './status.mjs';
const DIR = path.dirname(fileURLToPath(import.meta.url)), src = ['cards.mjs', 'cards_box.mjs', 'cards_kick.mjs', 'cards_wres.mjs', 'cards_bjj.mjs', 'cards_any.mjs', 'fight.mjs'].map(f => fs.readFileSync(path.join(DIR, f), 'utf8')).join('\n');
let bad = 0; const no = t => { bad++; console.log('WRONG ' + t); };
const flags = new Set();
for (const m of src.matchAll(/\.(?:t|next)\.([a-zA-Z_]+)\s*(?:=[^=]|\+\+|--)/g)) flags.add(m[1]);
for (const m of src.matchAll(/\bt\.([a-zA-Z]+)\s*=[^=]/g)) flags.add(m[1]);
for (const k of ['thai', 'pour', 'bodyLock', 'matReturn', 'reading', 'cut', 'chin', 'dead', 'wind', 'rhythm', 'bait', 'invest', 'philly', 'base', 'brace', 'sees', 'trap', 'cage', 'motor', 'closed', 'finisher', 'vet', 'curled', 'cameIn']) flags.add(k);
if (flags.size < 25) no(`only ${flags.size} flags found: the search is broken`);
for (const k of flags) if (!ICON[k] && !SILENT[k]) no(`the rules set "${k}" and the player is never told (add a chip, or a reason in SILENT)`);
const img = path.join(DIR, '../../web/img/status');
for (const [k, i] of Object.entries(ICON)) if (!fs.existsSync(path.join(img, i + '.svg'))) no(`no picture for ${k}: ${i}.svg`);
const seen = {}, K = ['box', 'kick', 'wres', 'bjj'], all = Object.keys(CARDS).filter(id => CARDS[id].type !== 'Junk'), perks = PERKS.map(p => p[0]); let states = 0, most = 0;
for (let seed = 1; seed <= 420; seed++) {
  const R0 = makeRng(seed * 77), r = () => R0.int(1000) / 1000, pick = a => a[R0.int(a.length)], man = art => ({ name: art, art, deck: [...deckOf(art), ...Array.from({ length: 8 }, () => pick(all.filter(id => [art, 'any'].includes(CARDS[id].art) || r() < 0.25)))].map(id => ({ id, up: r() < 0.3 })), attrs: {}, perks: [pick(perks), pick(perks)] });
  const s = newFight({ A: man(K[seed % 4]), B: man(K[(seed >> 2) % 4]), seed, rules: seed % 2 ? RULES : {} }), rng = makeRng(seed), q = n => R0.int(n);
  for (let n = 0; !s.over && n < 900; n++) {
    for (const w of ['A', 'B']) for (const me of [true, false]) { const L = statuses(s, w, me); most = Math.max(most, L.length); states++;
      for (const x of L) { seen[x.k] = (seen[x.k] || 0) + 1; if (!x.icon || !x.name || !x.tip || /undefined|NaN|null/.test(x.name + x.n + x.tip)) no(`${x.k}: ${JSON.stringify(x)}`); } }
    const w = actor(s), o = options(s); act(s, q(2) ? o[q(o.length)] : bots.quick(s, rng));
  }
}
// three need a run of luck random play does not have: set by hand, their words are still checked
for (const [k, set] of Object.entries({ cradle: (s, f) => { f.next.cradle = 3; }, bodyLock: (s, f) => { s.clinch = 'A'; f.bodyLock = true; }, cards: (s, f) => { f.next.cards = 2; }, hands: (s, f) => { f.t.hands = true; }, brace: (s, f) => { f.brace = 2; } })) for (const me of [true, false]) {
  const s = newFight({ A: { art: 'box', deck: deckOf('box') }, B: { art: 'wres', deck: deckOf('wres') }, seed: 3 }); s.turn = 'A'; if (k === 'hands') s.f.A.art = 'wres'; set(s, s.f.A); const x = statuses(s, 'A', me).find(y => y.k === k); if (x && !/undefined|NaN|null/.test(x.name + x.n + x.tip)) seen[k] = (seen[k] || 0) + 1; }
for (const k of Object.keys(ICON)) if (!seen[k]) no(`${k} never came up in ${states} states`);
console.log(`${bad ? 'FAIL' : 'PASS'}: ${flags.size} flags, ${Object.keys(ICON).length} statuses, ${states} looks, at most ${most} at once${bad ? `, ${bad} wrong` : ''}`); process.exitCode = bad ? 1 : 0;
