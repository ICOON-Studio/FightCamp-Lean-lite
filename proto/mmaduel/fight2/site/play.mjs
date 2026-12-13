// Interactive shell player for the local Fight2 match server. No credentials are written to disk.
import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const [name, style, ...args] = process.argv.slice(2);
if (!name || !['box', 'kick', 'wres', 'bjj'].includes(style) ||
    (args.length && (args.length !== 2 || !['--vs', '--level'].includes(args[0]))) ||
    (args[0] === '--level' && !/^[0-3]$/.test(args[1]))) {
  console.error('Usage: node play.mjs <name> <box|kick|wres|bjj> [--vs name | --level 0-3]');
  process.exit(1);
}
const base = `http://127.0.0.1:${process.env.FIGHT2_PORT || 8794}`;
async function call(path, data) {
  const r = await fetch(base + path, data === undefined ? {} : {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data),
  });
  const value = await r.json();
  if (!r.ok || value.error) throw new Error(value.error || `HTTP ${r.status}`);
  return value;
}
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const rl = readline.createInterface({ input: stdin, output: stdout });
let token, state;
function print(s) {
  state = s;
  const { options = [], ...rest } = s;
  console.log(JSON.stringify(rest, null, 2));
  options.forEach((o, i) => console.log(`${i + 1}. ${o.say}`));
}
async function getState() { return call(`/api/state?token=${encodeURIComponent(token)}`); }
try {
  ({ token } = await call('/api/join', { name }));
  const request = { token, style };
  if (args[0] === '--vs') request.vs = args[1];
  if (args[0] === '--level') request.level = Number(args[1]);
  let found = await call('/api/find', request);
  while (found.waiting) { console.log('Waiting for an opponent...'); await sleep(2000); found = await call('/api/find', request); }
  console.log('Matched:', found.match);
  print(await getState());
  while (true) {
    const line = (await rl.question('state | act <number> | wait | quit > ')).trim();
    if (line === 'quit') break;
    try {
      if (line === 'state') print(await getState());
      else if (line === 'wait') {
        do { await sleep(1000); state = await getState(); } while (!state.yourMove && !state.over);
        print(state);
      } else if (/^act [1-9]\d*$/.test(line)) {
        const o = state?.options?.[Number(line.slice(4)) - 1];
        if (!o) console.log('No such option; request state first.');
        else print(await call('/api/act', { token, id: o.id }));
      } else console.log('Use state, act <number>, wait, or quit.');
    } catch (e) { console.error(e.message); }
  }
} catch (e) { console.error(e.message); process.exitCode = 1; }
finally { rl.close(); }
