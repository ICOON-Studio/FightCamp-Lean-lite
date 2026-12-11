// Optional full KD20-equivalent lanes for one or more GUARDCOST1 arms. Runs Node children sequentially and preserves exact command/output lines.
// Usage: MMA_ROWS=.cache/guardcost1/rows node guardcost1/measure_gc1.mjs LIVE19:G0,LIVE19:G1 --full
import { spawnSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url)), ENGINE = dirname(HERE), NODE = process.execPath;
const specs = (process.argv[2] || '').split(',').filter(Boolean).map((x) => x.split(':'));
const full = process.argv.includes('--full');
const rowsDir = process.env.MMA_ROWS || join(ENGINE, '..', '..', '..', '.cache', 'guardcost1', 'rows');
if (!specs.length) throw new Error('usage: node guardcost1/measure_gc1.mjs RULESET:ARM,... [--full]');
const n = { pairs: full ? 300 : 25, premium: full ? 50 : 10, grid: full ? 25 : 5, top: full ? 100 : 25 };
const run = (mode, rules, arm, more = []) => {
  const args = [join(HERE, 'run_gc1.mjs'), mode, '--rules', rules, '--arm', arm, '--n', String(n[mode]), ...more];
  const command = NODE + ' ' + args.map((x) => JSON.stringify(x)).join(' ');
  const r = spawnSync(NODE, args, { encoding: 'utf8', env: { ...process.env, MMA_ROWS: rowsDir }, maxBuffer: 1 << 28 });
  process.stdout.write('COMMAND ' + command + '\n');
  process.stdout.write(r.stdout || '');
  if (r.stderr) process.stderr.write(r.stderr);
  if (r.status !== 0) process.exit(r.status || 1);
};
for (const [rules, arm] of specs) {
  const nm = 'gc1_' + rules + '_' + arm;
  run('pairs', rules, arm);
  run('premium', rules, arm, ['--out', 'prem_' + nm]);
  if (!full) continue;
  run('grid', rules, arm);
  const pickedOut = spawnSync(NODE, [join(ENGINE, 'v15g/pick_top15.mjs'), join(rowsDir, 'grid_' + nm + '.jsonl')], { encoding: 'utf8' });
  if (pickedOut.status !== 0) throw new Error(pickedOut.stderr);
  const picked = pickedOut.stdout.trim();
  if (!picked) throw new Error('top-plan picker returned no candidates for ' + nm);
  process.stdout.write('PICKED ' + nm + ' ' + picked + '\n');
  run('top', rules, arm, ['--seedbase', '2', '--plans', picked]);
}
