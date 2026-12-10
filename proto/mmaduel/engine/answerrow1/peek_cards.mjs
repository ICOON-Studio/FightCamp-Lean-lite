import { loadK20 } from '../kd20/load_k20.mjs';
const C = loadK20(process.argv[2] || 'CTL');
console.log('basics', C.basics.join(','));
console.log('kit', JSON.stringify(C.rules.kit));
for (const [id, c] of Object.entries(C.cards)) console.log([id, c.kind, c.family, c.tell, c.timing, 'r=' + (c.ranges||[]).join('/'), c.source_positions.join('/'), 'ap' + c.ap, 'sta' + c.sta, 'dmg' + (c.dmg||0), 'hb' + (c.hit_bonus||0), c.basic ? 'BASIC' : '', c.effect_id||'', c.dir||'', JSON.stringify(c.destination_position_on_success||'')].join(' | '));
for (const [f, d] of Object.entries(C.decks)) { const n = {}; for (const id of d) n[id] = (n[id]||0)+1; console.log(f, d.length, JSON.stringify(n)); }
