// KICKBAL1 aggregator: reads docs/kickbal1/runs/*.jsonl and prints one markdown row per run (label = the file name).
//   node proto/twohands/tools/kickbal1/kickbal1_agg.mjs [dir=docs/kickbal1/runs] [match=regex]
import fs from 'node:fs'; import path from 'node:path';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const dir = arg.dir || 'docs/kickbal1/runs', re = new RegExp(arg.match || '.');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jsonl') && re.test(f)).sort();
console.log('| run | row | lv | bouts | P side win | out / press / counter | early | Teep opens M+L (M / L) | Jab in M / L leads | Teep as trade | legs hurt | ended by legs | Head Kick leads | dmg a stamina: low / body / head / teep | press win / pressed | clinch ans | corner legs / body / cut / shin | hash |');
console.log('|' + '---|'.repeat(19));
for (const f of files) for (const line of fs.readFileSync(path.join(dir, f), 'utf8').split('\n').filter(Boolean)) { const s = JSON.parse(line), k = s.kev || {}, d = (id) => (k[id] ? k[id].dmgPerSt : '-');
  console.log('| ' + [f.replace('.jsonl', ''), s.row, s.lv, s.bouts, s.row === 'base' ? '-' : s.hw, Object.values(s.W).join(' / '), s.early, s.teepOpenML + ' (' + s.teepOpenM + ' / ' + s.teepOpenL + ')', s.jabM + ' / ' + s.jabL, s.teepTrade, s.legsHurt, s.legsEnd, s.headkLeads,
    [d('lowk'), d('bodyk'), d('headk'), d('teep')].join(' / '), s.pressWin + ' / ' + s.pressed, s.clinchAns, Object.values(s.corner).join(' / '), s.hash].join(' | ') + ' |'); }
