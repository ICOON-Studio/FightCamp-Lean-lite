// SYNERGY2B identity: 20 seeded bouts (SYNERGY2A's trial population) under every SYNERGY2A switch on, and 20 with all off - the hash of
// every log line + stats. write=1 stores the hashes taken on synergy2a (before any SYNERGY2B code); without it, compares.
//   node proto/twohands/tools/synergy2b/identity.mjs [write=1]
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
import { oddsBot, BOT } from '../../core/fight4_bots.mjs'; import { applySpec, bout, PAIRS } from './sim.mjs';
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../docs/synergy2b/identity_base.json');
BOT.N = 20; const arg = Object.fromEntries(process.argv.slice(2).map((x) => x.split('=')));
const res = {}; for (const spec of ['PDCOFLS', 'off', 'PDC@fxCoGap=2,fxDaN=4', 'PDC+pay@fxCoGap=2,fxDaN=4']) { applySpec(spec); const h = crypto.createHash('sha256');
  for (let j = 0; j < 20; j++) { const [a, b] = PAIRS[j % 6], L = 1 + (Math.floor(j / 6) % 2), G = bout(a, b, 9000 + j, [oddsBot(L), oddsBot(L)], j); h.update(JSON.stringify(G.log) + JSON.stringify(G.stats) + G.winner + G.how); }
  res[spec] = h.digest('hex').slice(0, 16); }
if (arg.write) { fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(res, null, 1) + '\n'); console.log('SYNERGY2B_IDENTITY written ' + JSON.stringify(res)); }
else { const base = JSON.parse(fs.readFileSync(OUT, 'utf8')); const bad = Object.keys(base).filter((k) => base[k] !== res[k]); console.log(`SYNERGY2B_IDENTITY ${bad.length ? 'FAIL ' + bad.join(',') : 'ok'} n=${Object.keys(base).length} ${JSON.stringify(res)}`); if (bad.length) process.exitCode = 1; }
