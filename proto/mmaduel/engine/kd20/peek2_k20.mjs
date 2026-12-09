import { loadK20 } from './load_k20.mjs';
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
const C = loadK20(process.argv[2] || 'CTL'); let shown = 0;
for (let i = 0; i < 200 && shown < 6; i++) { const s = hashSeed('peek2', i);
  const { st } = runMatch(C, 'fighter_pressure_boxer', 'fighter_kickboxer', makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {});
  const k = st.log.findIndex((e) => e.t === 'KNOCKDOWN'); if (k < 0) continue; shown++;
  const d = 1 - st.log[k].p; const pre = st.log.slice(0, k).reverse().find((e) => e.t === 'START');
  console.log('KD by', st.log[k].p, 'in act of', pre && pre.p, 'act', st.log[k].a);
  let c = 0; for (const e of st.log.slice(k + 1)) { if (['START','AVAIL','COMMIT','KD_RETREAT'].includes(e.t) && (e.p === d)) { console.log('  ', e.t, e.at || '', e.cls || '', e.cards || '', e.sta ?? ''); if (e.t === 'COMMIT' && ++c >= 2) break; } }
}
