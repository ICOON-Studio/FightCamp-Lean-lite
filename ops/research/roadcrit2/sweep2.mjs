// RUNDESIGN2 sweep: one line per rule set, the strategies side by side. node sweep2.mjs "<k=v ...>" ["<k=v ...>" ...]
import { execFileSync } from 'node:child_process';
const S = ['random', 'randoffer', 'tune_when_hurt', 'danger', 'tune', 'rest', 'learn', 'rest_when_hurt', 'learn_when_hurt', 'even_thumb', 'reader', 'thinker'];
for (const set of process.argv.slice(2)) { const out = execFileSync('node', ['road2.mjs', S.join(','), process.env.R || '3000', ...set.split(' ').filter(Boolean)], { encoding: 'utf8' });
  const r = Object.fromEntries(out.split('\n').filter((l) => l.startsWith('ROAD2')).map((l) => JSON.parse(l.slice(6))).map((x) => [x.name, x]));
  const rnd = r.random.belt, fixed = ['danger', 'tune', 'rest', 'learn', 'rest_when_hurt', 'tune_when_hurt'], worst = Math.max(...fixed.map((n) => r[n].belt));
  console.log(set.padEnd(60), S.map((n) => n.slice(0, 6) + ' ' + r[n].belt).join(' | '), '|| maxFixed-rnd', (worst - rnd).toFixed(1), 'rwh-lwh', (r.rest_when_hurt.belt - r.learn_when_hurt.belt).toFixed(1), 'offers: max(danger,tune,even)-randoffer', (Math.max(r.danger.belt, r.tune.belt, r.even_thumb.belt) - r.randoffer.belt).toFixed(1), 'reader-rnd', (r.reader.belt - rnd).toFixed(1), 'think-rnd', (r.thinker.belt - rnd).toFixed(1), 'rest% rd', r.reader.restShare, 'th', r.thinker.restShare); }
