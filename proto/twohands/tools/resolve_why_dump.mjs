// RESOLVE2 (S600): the web half of tests/fight4_resolve_why_test.gd - the deciding beat's Why for every exchange of every
// seeded fixture bout, written to tests/fixtures/fight4/resolve_why.json; the .exe test compares its own words to these, line
// for line (two homes, one thing).   node proto/twohands/tools/resolve_why_dump.mjs
import fs from 'node:fs';
import { newNarrator } from '../narrate4.js';
import { decided } from '../f4_resolve_why.js';
import { verdictOf, verdictLine } from '../f4_verdict.js';   /* RESOLVE4: the verdict card's words too, compared by tests/fight4_verdict_card_test.gd */
import { CARDS } from '../core/fight4_rules.mjs';
const fx = JSON.parse(fs.readFileSync('tests/fixtures/fight4/narrate.json', 'utf8')), tmpl = new Map();
for (const b of fx.bouts) if (b.src.length > 1 && !tmpl.has(b.src[0])) tmpl.set(b.src[0], b);
const out = [], ver = []; let bouts = 0;
for (const [path, t0] of tmpl) { const j = JSON.parse(fs.readFileSync(path, 'utf8'));
  j.bouts.forEach((bt) => { bouts++; const N = newNarrator({ names: t0.names, ids: t0.ids, me: t0.me, CARDS, TUNE: t0.TUNE }); let acc = [];
    for (const e of bt.log) { if (e.round) { acc = []; continue; } if (e.end || e.corner != null) continue;
      if (e.lead == null) { acc.push(e); continue; } const d = decided(N, acc); ver.push(verdictLine(verdictOf(N, acc, e.lead))); acc = []; out.push(d ? d.text : ''); } }); }
fs.writeFileSync('tests/fixtures/fight4/resolve_why.json', JSON.stringify({ bouts, whys: out, verdicts: ver }));
console.log(`RESOLVE_WHY_DUMP bouts=${bouts} verdicts=${out.length} named=${out.filter(Boolean).length} cards=${ver.length} why_over_10_words=${ver.filter((l) => l.split(' | ')[3].split(' ').length > 10).length}`);
