// CUP598: the balance table of the fix arms (fight4_sim on the c2 copy, 4 seeds, both bots, the fixed lines) - mean of the seeds per arm.
//   node ops/research/cup598/balance/agg.mjs [dir]
import fs from 'node:fs'; import path from 'node:path';
const dir = process.argv[2] || path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const arms = {}; for (const f of fs.readdirSync(dir).filter((f) => /^(\w+)_L(\d)_s\d+\.txt$/.test(f))) { const t = fs.readFileSync(path.join(dir, f), 'utf8'); if (!/bouts=/.test(t)) continue; const [, arm, lv] = /^(\w+)_L(\d)/.exec(f), k = arm + ' L' + lv, A = (arms[k] = arms[k] || []);
  const num = (re) => { const m = re.exec(t); return m ? +m[1] : NaN; }, r = { silk: num(/silk (\d+)%,/), iron: num(/iron (\d+)%,/), ghost: num(/ghost (\d+)%;/), early: num(/ending early (\d+)%/), kd: num(/a bout: knockdowns ([\d.]+)/), clinch: num(/clinches ([\d.]+)/), breaths: num(/breaths ([\d.]+)/),
    crit: ['silk', 'iron', 'ghost'].map((s) => num(new RegExp(s + ' damage \\d+, thrown \\d+, landed \\d+, crits ([\\d.]+)'))).reduce((a, b) => a + b, 0) / 3, block: num(/block (\d+)%, trade/), stam: num(/stamina left at the end (\d+)%/) };
  for (const p of t.matchAll(/(\w+) v (\w+) (\d+)% of/g)) r[p[1] + '-' + p[2]] = +p[3]; for (const l of t.matchAll(/LINE (\w+): wins (\d+)%/g)) r['line ' + l[1]] = +l[2]; A.push(r); }
const keys = [...new Set(Object.values(arms).flat().flatMap((r) => Object.keys(r)))];
const L = ['| measure | ' + Object.keys(arms).sort().map((k) => k + ' (' + arms[k].length + ' seeds)').join(' | ') + ' |', '|---|' + Object.keys(arms).map(() => '---|').join('')];
for (const x of keys) L.push('| ' + x + ' | ' + Object.keys(arms).sort().map((k) => { const v = arms[k].map((r) => r[x]).filter((n) => !isNaN(n)); return v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : '-'; }).join(' | ') + ' |');
console.log(L.join('\n'));
