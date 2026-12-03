// NARRATE1 check: every fixture bout through the narrator as the page plays it. Bars: repeats per round = 0, every exchange
// has a play-by-play line, no 'undefined' / NaN in any line. node ops/previews/s597_narrate1/narrate4_check.mjs [show=1]
import fs from 'node:fs';
import { CARDS, TUNE, POOL } from '../../../proto/twohands/core/fight4_rules.mjs';
import { newNarrator, onLine, onExchange, onRound, fightStory, BANK } from '../../../proto/twohands/narrate4.js';
const show = process.argv.includes('show=1');
const sets = ['default', 'switches', 'corner', 'startlong', 'edge'];
let bouts = 0, ex = 0, rep = 0, bad = 0, noP = 0, anN = 0, voiced = 0, rounds = 0; const keys = {}, perRound = [];
for (const s of sets) { const p = 'tests/fixtures/fight4/' + s + '.json'; if (!fs.existsSync(p)) continue; const J = JSON.parse(fs.readFileSync(p, 'utf8')); const list = Array.isArray(J) ? J : J.bouts;
  for (const b of list) { bouts++; const ids = [b.a, b.b].map((x) => (typeof x === 'string' ? x : x.id)), names = ids.map((i) => (POOL[i] ? POOL[i].n : i));
    const N = newNarrator({ ids, names, CARDS, TUNE }); let acc = [], out = [];
    const chk = (t) => { if (/undefined|NaN|null/.test(t)) { bad++; console.log('BAD', t); } };
    for (const e of b.log) {
      if (e.round) { const r = onRound(N, e); rounds++; chk(r.pbp.text); chk(r.an.text); out.push('  BELL  ' + r.pbp.text + '  |  ' + r.an.text); acc = []; continue; }
      if (e.end) { const f = fightStory(N, e); f.lines.forEach(chk); out.push('  END   ' + f.lines.join(' / ')); continue; }
      acc.push(e); const o = onLine(N, e); if (o) { chk(o.text); out.push('    beat ' + o.text + (o.voice ? '  [' + o.voice.text + ']' : '')); }
      if (e.lead != null) { const x = onExchange(N, acc); ex++; acc = []; if (!x.pbp.text) noP++; chk(x.pbp.text); keys[x.pbp.key] = (keys[x.pbp.key] || 0) + 1;
        if (x.an) { anN++; chk(x.an.text); keys[x.an.key] = (keys[x.an.key] || 0) + 1; }
        out.push('R' + e.r + ' x' + e.x + ' ' + x.pbp.text + (x.pbp.voice ? '  [' + x.pbp.voice.text + ']' : '') + (x.an ? '\n        WHY ' + x.an.text + (x.an.voice ? '  [' + x.an.voice.text + ']' : '') : '')); } }
    const seen = {}; for (const v of N.spoke) { const k = v.r + v.f; if (seen[k]) rep++; seen[k] = 1; } voiced += N.spoke.length;
    if (show && bouts <= 1) console.log(names.join(' v ') + ' (' + s + ')\n' + out.join('\n')); } }
console.log('bouts', bouts, 'exchanges', ex, 'rounds', rounds, '| repeats in a round', rep, '| bad lines', bad, '| no play-by-play', noP);
console.log('analyst lines', anN, '(' + Math.round((100 * anN) / ex) + '% of exchanges) | voice lines', voiced, '(' + (voiced / rounds).toFixed(1) + ' a round)');
console.log('keys', JSON.stringify(Object.entries(keys).sort((a, b) => b[1] - a[1])));
const unused = Object.keys(BANK).filter((k) => !keys[k] && !k.startsWith('nm_') && !/round|fight|bell|ko|draw/.test(k)); console.log('bank keys never hit', unused.join(', ') || 'none');
console.log(rep === 0 && bad === 0 && noP === 0 ? 'NARRATE4 CHECK PASS' : 'NARRATE4 CHECK FAIL');
