// CLINCH1 per-bout clinch numbers (the row's cl field), read from the log:
//   acts[p] / cl[p]: his activations / those that started in the clinch;  cards {"p:id": n}: the new cards played (SLOT);
//   dmg {id: n}: damage each new card did;  ev {event: n}: GRIP (+ GRIP_HEAD / _UNDER / _FHL), GRIP_LOST, GRIP_TAKEN, GRIP_SLIP,
//   REF_BREAK, CLINCH_IN, CLINCH_BREAK, BREAK_FAIL, TRAP, TRAP_HIT, DOCTOR, CORNER, KNEE_BREATH, BACK_GIVEN, POSTURE;
//   cutMax[p]: his worst cut grade;  cutOpen: cuts opened;  kdKnee: knockdowns by a Knee to the Head
import { X } from './load_cl.mjs';
export const NEW = new Set(X.cards.map((c) => c.id));
const EV = new Set(['GRIP', 'GRIP_LOST', 'GRIP_TAKEN', 'GRIP_SLIP', 'REF_BREAK', 'CLINCH_IN', 'CLINCH_BREAK', 'BREAK_FAIL', 'TRAP', 'TRAP_HIT', 'DOCTOR', 'CORNER', 'KNEE_BREATH', 'BACK_GIVEN', 'POSTURE', 'FAKE', 'FAKE_PAYS', 'GUILLOTINE', 'CLINCH_ANSWER']);
export function clFields(st) {
  const o = { acts: [0, 0], cl: [0, 0], cards: {}, dmg: {}, ev: {}, cutMax: [0, 0], cutOpen: 0, kdKnee: 0 };
  let last = null;
  for (const e of st.log || []) {
    if (e.t === 'START') { o.acts[e.p]++; if (e.at === 'CLINCH') o.cl[e.p]++; continue; }
    if (e.t === 'SLOT') { last = e.card; if (NEW.has(e.card)) { const k = e.p + ':' + e.card; o.cards[k] = (o.cards[k] || 0) + 1; } continue; }
    if (e.t === 'REACT' && NEW.has(e.card)) { const k = e.p + ':' + e.card; o.cards[k] = (o.cards[k] || 0) + 1; } // the answers
    if (e.t === 'TRAP_HIT') last = 'break_elbow';
    if (e.t === 'DMG' && last && NEW.has(last)) o.dmg[last] = (o.dmg[last] || 0) + e.d;
    if (e.t === 'KNOCKDOWN' && last === 'knee_head') o.kdKnee++;
    if (EV.has(e.t)) o.ev[e.t] = (o.ev[e.t] || 0) + 1;
    if (e.t === 'GRIP' || e.t === 'GRIP_TAKEN') o.ev['GRIP_' + e.kind] = (o.ev['GRIP_' + e.kind] || 0) + 1;
    if (e.t === 'CUT') { o.cutMax[e.p] = Math.max(o.cutMax[e.p], e.g); if (e.g === 1) o.cutOpen++; }
  }
  return o;
}
