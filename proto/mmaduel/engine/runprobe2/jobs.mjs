// RUNPROBE2 lane driver: runs a list of jobs (a JSON file) over the given lanes, resuming what is already on disk.
//   node runprobe2/jobs.mjs <jobs.json> --lanes 2 --dir <rows dir> [--only tag]
// A job: { tag, bot, n, arm, steps, without, give, finals }. One rows_<tag>.jsonl a job; a job whose file already holds n
// lines is skipped (so a stopped lane resumes where it was).
import { spawn } from 'node:child_process';
import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const jobs = JSON.parse(readFileSync(args[0], 'utf8')), dir = opt('dir', '/tmp/rp2/rows'), lanes = +opt('lanes', 2), only = opt('only', null);
mkdirSync(dir, { recursive: true });
const todo = jobs.filter((j) => !only || j.tag.includes(only)).filter((j) => {
  const f = join(dir, 'rows_' + j.tag + '.jsonl');
  const have = existsSync(f) ? readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).length : 0;
  const want = j.from ? j.n - j.from : j.n;
  return have < want;
});
const run = (j) => new Promise((res) => {
  const f = join(dir, 'rows_' + j.tag + '.jsonl'), a = [join(here, 'measure2.mjs'), 'runs', '--bot', j.bot || 'READER', '--n', String(j.n), '--arm', j.arm || 'kept', '--out', f, '--label', j.tag];
  if (j.steps) a.push('--steps', String(j.steps));
  if (j.without) a.push('--without', j.without);
  if (j.give) a.push('--give', j.give);
  if (j.finals) a.push('--finals', String(j.finals));
  if (j.tourney) a.push('--tourney', j.tourney);
  if (j.reader) a.push('--reader', JSON.stringify(j.reader));
  const from = existsSync(f) ? readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).length : 0;
  if (from) a.push('--from', String(from));
  const t0 = Date.now();
  const p = spawn(process.execPath, a, { stdio: ['ignore', 'inherit', 'inherit'] });
  p.on('exit', (c) => { console.log('done ' + j.tag + ' rc ' + c + ' in ' + Math.round((Date.now() - t0) / 1000) + 's'); res(); });
});
const queue = todo.slice();
await Promise.all(Array.from({ length: lanes }, async () => {
  while (queue.length) { const j = queue.shift(); console.log('start ' + j.tag + ' (n=' + j.n + ')'); await run(j); }
}));
console.log('ALL DONE ' + todo.length + ' jobs');
