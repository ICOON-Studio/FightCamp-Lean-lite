import { loadK20 } from './load_k20.mjs';
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import { kxFields } from './stats_k20.mjs';
const C = loadK20(process.argv[2] || 'BRM');
for (let i = 0; i < 40; i++) { const s = hashSeed('peek', i);
  const { st } = runMatch(C, 'fighter_pressure_boxer', 'fighter_kickboxer', makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {});
  const k = st.log.findIndex((e) => e.t === 'KNOCKDOWN'); if (k < 0 || st.log.length - k < 30) continue;
  for (const e of st.log.slice(k - 2, k + 30)) console.log(JSON.stringify(e).slice(0, 220));
  console.log(JSON.stringify(kxFields(st))); break; }
