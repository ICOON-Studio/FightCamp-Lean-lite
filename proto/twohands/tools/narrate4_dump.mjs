// NARREXE1 (S597): golden narrator outputs for the GDScript port (scripts/rules/fight4/F4Narrate.gd).
//   node proto/twohands/tools/narrate4_dump.mjs [out=tests/fixtures/fight4/narrate.json]
// Feeds recorded fight4 logs (the fightnet1 bout, the silk_iron_30 replay, the default + edge fixture bouts) through
// narrate4.js line by line, routed exactly as the booth's line() does, and records every output. The voice "have" set is
// open (every BANK key), so every say() choice is recorded. tests/fight4_narrate_test.gd feeds the same logs to F4Narrate.gd.
import fs from 'node:fs';
import { BANK, CAST, newNarrator, onLine, onPartial, onExchange, onRound, fightStory, plain } from '../narrate4.js';
import { newGame, CARDS, TUNE } from '../core/fight4_rules.mjs';
import { beatOf } from '../narrate_beat.js';   /* RESOLVE1: one beat, one line - the .exe's F4NarrateBeat says the same */

const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const OUT = arg.out || 'tests/fixtures/fight4/narrate.json';
const pv = (v) => (v ? { key: v.key, i: v.i, file: v.file, text: v.text } : null);

/* the booth's line() routing (narrate4.js booth api.line), words only */
export function run(o, log) {
  const N = newNarrator(o), out = []; let acc = [];
  for (const e of log) {
    if (e.round) { const r = onRound(N, e); out.push({ t: 'round', pbp: { k: r.pbp.k, text: r.pbp.text, voice: pv(r.pbp.voice), voice2: pv(r.pbp.voice2) }, an: { key: r.an.key, text: r.an.text, voice: pv(r.an.voice) }, story: r.story, adv: r.adv }); acc = []; continue; }
    if (e.end) { const s = fightStory(N, e); out.push({ t: 'end', lines: s.lines, voice: s.voice.map(pv) }); continue; }
    if (e.corner != null) { out.push({ t: 'corner' }); continue; }
    acc.push(e); const bt = beatOf(N, e, acc), b = onLine(N, e), rec = { t: 'line', beat: bt, b: b ? { k: b.k, text: b.text, key: b.key, icon: b.icon, big: b.big ? 1 : 0, voice: pv(b.voice) } : null };
    if (e.lead == null) { const x = onPartial(N, acc); rec.part = { k: x.k, last: x.last, why: x.why, text: x.text, chain: x.chain, icon: x.icon };   /* NARRATE7: the hurt-choice WHY */ }
    else { const x = onExchange(N, acc); acc = [];
      rec.ex = { pbp: { k: x.pbp.k, text: x.pbp.text, hero: x.pbp.hero, key: x.pbp.key, icon: x.pbp.icon, chain: x.pbp.chain, side: x.pbp.side, total: x.pbp.total, voice: pv(x.pbp.voice) },
        an: { text: x.an.text, key: x.an.key, tip: x.an.tip || '', sub: x.an.sub || '', voice: pv(x.an.voice) }, next: x.next, rule: x.rule, tag: x.tag, row: x.row, last: N.last }; }
    out.push(rec); }
  return { out, spoke: N.spoke };
}

const bouts = [];
const add = (name, src, names, ids, me, T, log) => { const r = run({ names, ids, me, CARDS, TUNE: T }, log); bouts.push({ name, src, names, ids, me, TUNE: { exch: T.exch, tired: T.tired }, out: r.out, spoke: r.spoke }); };   /* src: where the test reads the log ([file] or [file, bout index]) */
const fnet = JSON.parse(fs.readFileSync('tests/data/fightnet1_bout.json', 'utf8'));
add('fightnet1 me0', ['tests/data/fightnet1_bout.json'], fnet.names, ['', ''], 0, TUNE, fnet.log);
add('fightnet1 me1', ['tests/data/fightnet1_bout.json'], fnet.names, ['', ''], 1, TUNE, fnet.log);
const rep = JSON.parse(fs.readFileSync('tests/data/silk_iron_30.fcbout.json', 'utf8'));
add('silk_iron_30', ['tests/data/silk_iron_30.fcbout.json'], rep.names, rep.fighters, 0, { ...TUNE, ...rep.tune }, rep.log);
/* KICKFIGHT1 (S597): every 5th kickboxing bout - the kick words (CHECKED, JAMMED, his leg) walk the port too */
{ const fx = JSON.parse(fs.readFileSync('tests/fixtures/fight4/kickboxing.json', 'utf8'));
  fx.bouts.forEach((b, i) => { if (i % 5) return; const names = newGame(b.a, b.b, b.seed, b.deck).f.map((f) => f.n);
    add(`kickboxing ${i} ${b.a}-${b.b} s${b.seed}`, ['tests/fixtures/fight4/kickboxing.json', i], names, [b.a, b.b], i % 3 === 2 ? 1 : 0, fx.TUNE, b.log); }); }
for (const set of ['default', 'edge']) { const fx = JSON.parse(fs.readFileSync(`tests/fixtures/fight4/${set}.json`, 'utf8'));
  fx.bouts.forEach((b, i) => { if (set === 'edge' && i % 2) return;   /* half the edge bouts: the file stays under 3 MB */
    const names = newGame(b.a, b.b, b.seed).f.map((f) => f.n), T = { ...fx.TUNE, ...(b.tune_over || {}) };
    add(`${set} ${i} ${b.a}-${b.b} s${b.seed}`, [`tests/fixtures/fight4/${set}.json`, i], names, [b.a, b.b], i % 3 === 2 ? 1 : 0, T, b.log); }); }
fs.writeFileSync(OUT, JSON.stringify({ made: 'proto/twohands/tools/narrate4_dump.mjs', BANK, CAST, bouts }));
console.log(`NARRATE4_DUMP bouts=${bouts.length} outputs=${bouts.reduce((t, b) => t + b.out.length, 0)} -> ${OUT} (${(fs.statSync(OUT).size / 1024).toFixed(0)} KB)`);
