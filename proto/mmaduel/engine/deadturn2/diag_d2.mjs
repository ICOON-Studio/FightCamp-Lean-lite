// DEADTURN2 diagnosis: for one fighter's NO-ATTACK turns at a place, why each hand card was out (the arm's rules).
// node deadturn2/diag_d2.mjs --arm CTL --f kickboxer --n 60
import { setPriority } from 'node:os';
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import { cardOf } from '../v12/odds.mjs';
import { place } from '../tourney1/dead_t1.mjs';
import { classify } from './taxo_d2.mjs';
import { loadD2 } from './load_d2.mjs';
try { setPriority(19); } catch (e) { /* idle */ }
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const C = loadD2(opt('arm', 'CTL')), who = opt('f', 'kickboxer'), n = +opt('n', 60);
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const me = F.find((f) => f.includes(who)), tally = {}, turns = {};
const spy = (bot) => new Proxy(bot, { get(t, k) {
  if (k !== 'commit') return typeof t[k] === 'function' ? t[k].bind(t) : t[k];
  return (st, pi) => {
    if (st.f[pi].id === me) {
      const L = classify(st, pi), pl = place(st, pi);
      turns[pl] = (turns[pl] || 0) + 1;
      if (L.atk.length === 0) {
        const k0 = pl + ' NOATK';
        tally[k0] = (tally[k0] || 0) + 1;
        for (const iid of st.f[pi].hand) { const c = cardOf(st, iid); const w = L.why[c.id] || (c.kind === 'REACTION' ? 'answer card' : 'legal non-attack'); const k = pl + ' | ' + c.id + ' (' + c.kind + ' ' + (c.ranges || []).join('/') + ') | ' + w; tally[k] = (tally[k] || 0) + 1; }
      }
    }
    return t.commit(st, pi);
  };
} });
for (const opp of F) for (let i = 0; i < n; i++) {
  const s = hashSeed('diagD2', me, opp, i);
  runMatch(C, me, opp, spy(makeLookahead(hashSeed(s, 'a'))), spy(makeLookahead(hashSeed(s, 'b'))), s, {});
}
console.log('turns by place', JSON.stringify(turns));
for (const [k, v] of Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, +opt('top', 45))) console.log(v, k);
