// LOCK2 critics (S603): one Messages API call per critic, the cup598 way (key outside the repo). BALANCE and DEPTH only.
//   node lock2_critic.mjs <A|B> <model>   -> docs/lock2/critic_<id>.md (+ critic_<id>_10.html)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.resolve(here, '../../../..'), rd = (p) => fs.readFileSync(path.join(repo, p), 'utf8');
const [id, model] = process.argv.slice(2), KEY = fs.readFileSync(path.join(process.env.USERPROFILE, '.fightcamp', 'console_api_key.txt'), 'utf8').trim();
const brief = rd('docs/lock2/critic_brief_' + id + '.md'), rules = rd('proto/twohands/core/fight4_rules.mjs').split('\n');
const i0 = rules.findIndex((l) => l.startsWith('const STOPPED')), i1 = rules.findIndex((l, i) => i > i0 && l.startsWith('// THE CORNER'));
const parts = ['=== ops/research/CRITIC_PACK.md ===\n' + rd('ops/research/CRITIC_PACK.md'), '=== ops/research/CRITIC_ACCESS.md ===\n' + rd('ops/research/CRITIC_ACCESS.md'),
  '=== proto/twohands/core/fight4_rules.mjs: TUNE (lines 33-140) ===\n' + rules.slice(32, 140).join('\n'), '=== proto/twohands/core/fight4_rules.mjs: finish() ===\n' + rules.slice(i0, i1).join('\n'),
  ...(id === 'A' ? ['=== scripts/rules/fight4/F4Finish.gd (the .exe home) lines 1-175 ===\n' + rd('scripts/rules/fight4/F4Finish.gd').split('\n').slice(0, 175).join('\n')] : []),
  '=== docs/LOCK2_RESULT.md ===\n' + rd('docs/LOCK2_RESULT.md').split('## Critics')[0]];
const user = brief.replace(/## Output[\s\S]*$/, '') + '\n## Output (this run has no tools)\nAnswer in markdown: first line `BALANCE <n>/10  DEPTH <n>/10`, then everything the brief asks. Put your 1920x1080 10/10 page LAST, as one complete HTML document inside a single ```html fenced block. Do not run commands: the files are below.\n\n' + parts.join('\n\n');
const t0 = Date.now(); let d;
for (let t = 0; t < 4; t++) { try { const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'x-api-key': KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' }, body: JSON.stringify({ model, max_tokens: +(process.env.MAXT || 20000), messages: [{ role: 'user', content: user }] }) }); d = await r.json(); if (d.content) break; console.log('API error ' + JSON.stringify(d).slice(0, 300)); } catch (e) { console.log('API ' + e.message); } await new Promise((r) => setTimeout(r, 8000 * (t + 1))); }
if (!d || !d.content) { console.log('CRITIC ' + id + ' FAILED'); process.exit(1); }
const txt = d.content.filter((b) => b.type === 'text').map((b) => b.text).join('').trim(), m = /```html\s*([\s\S]*?)```/.exec(txt);
const md = txt.replace(/```html[\s\S]*?```/, '(the 10/10 page: docs/lock2/critic_' + id + '_10.html, picture critic_' + id + '_10.png)');
fs.writeFileSync(path.join(repo, 'docs/lock2/critic_' + id + '.md'), '<!-- LOCK2 critic ' + id + ', ' + model + ', fresh, ' + new Date().toISOString() + ', usage ' + JSON.stringify(d.usage) + ' -->\n' + md + '\n');
if (m) fs.writeFileSync(path.join(repo, 'docs/lock2/critic_' + id + '_10.html'), m[1]);
console.log('CRITIC ' + id + ' ' + model + ' ' + txt.split('\n')[0] + ' html=' + !!m + ' ' + ((Date.now() - t0) / 1000).toFixed(0) + ' s');
