// MMACORE2 probe: where BJJ submission progress goes (400 LOOKAHEAD bouts, BJJ v each deck). node v11/probe_sub.mjs [v11|v11x]
import { loadV11 } from './content.mjs';
import { runMatch } from './turn.mjs';
import { makeLookahead } from './bots.mjs';
const C = loadV11(process.argv[2] || 'v11x');
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const S = { bouts: 0, subAttempts: 0, subOK: 0, subStopped: 0, progLost: { ref: 0, pass: 0, escape: 0, react: 0, roundEnd: 0 }, refWithSub: 0, maxProg: {} };
for (let i = 0; i < 400; i++) {
  const fa = 'fighter_bjj_technician', fb = F[i % 4];
  const { st } = runMatch(C, fa, fb, makeLookahead(i + 1), makeLookahead(i + 99), 777 + i, {});
  S.bouts++; let prog = 0;
  for (const e of st.log) {
    if (e.t === 'ODDS' && (e.card === 'armbar' || e.card === 'triangle_choke')) S.subAttempts++;
    if (e.t === 'CONTROL_OK') { if (e.card === 'armbar' || e.card === 'triangle_choke') { S.subOK++; prog = e.sub; S.maxProg[prog] = (S.maxProg[prog] || 0) + 1; } else if (prog && e.sub === 0) { S.progLost[['guard_pass', 'half_guard_pass'].includes(e.card) ? 'pass' : 'escape']++; prog = 0; } }
    if (e.t === 'CONTEST' && (e.vs === 'armbar' || e.vs === 'triangle_choke') && e.res === 'FULL') S.subStopped++;
    if (e.t === 'REF_STANDUP' && prog) { S.progLost.ref++; S.refWithSub++; prog = 0; }
    if (e.t === 'ROUND_END' && prog && e.at === 'STANDING') { S.progLost.roundEnd++; prog = 0; }
  }
}
console.log(JSON.stringify(S));
