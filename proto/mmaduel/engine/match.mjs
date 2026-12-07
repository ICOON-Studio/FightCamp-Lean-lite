// Match driver: runs a whole bout with two controllers {act, react, discard?}. Records every decision
// so the same seed + the same command list replays to the identical event log (T011).
import { createMatch } from './state.mjs';
import { startActivation, endActivation, advance, canPlay, zoneChoices, cardOf, defaultDiscard } from './rules.mjs';
import { playCard } from './effects.mjs';

export function recording(ctl, cmds, who) {
  return {
    act: (st, pi) => { const v = ctl.act(st, pi); if (st.log) cmds.push({ who, t: 'act', v: v ? { card: st.inst[v.iid], iid: v.iid, zone: v.zone } : null }); return v; },
    react: (st, pi, q, opts) => { const v = ctl.react(st, pi, q, opts); if (st.log) cmds.push({ who, t: 'react', v: v ?? null }); return v; },
    discard: (st, pi) => { const v = ctl.discard ? ctl.discard(st, pi) : defaultDiscard(st, pi); if (st.log) cmds.push({ who, t: 'discard', v }); return v; },
  };
}
export function scripted(cmds) {
  let i = 0;
  const next = (t) => { const c = cmds[i++]; if (!c || c.t !== t) throw new Error('replay desync at ' + (i - 1)); return c.v; };
  const one = { act: () => { const v = next('act'); return v && { iid: v.iid, zone: v.zone }; }, react: () => next('react'), discard: () => next('discard') };
  return [one, one];
}

export function playActivation(st, ctl) {
  const pi = st.active;
  startActivation(st);
  for (let n = 0; n < 40 && !st.over; n++) {
    const choice = ctl[pi].act(st, pi);
    if (!choice) break;
    const c = cardOf(st, choice.iid);
    if (!st.f[pi].hand.includes(choice.iid) || !canPlay(st, pi, choice.iid) || !zoneChoices(c, st).includes(choice.zone)) {
      throw new Error('illegal play ' + c.id + ' by ' + pi);
    }
    playCard(st, ctl, pi, choice.iid, choice.zone);
  }
  if (!st.over) endActivation(st, ctl);
}

export function runMatch(content, fA, fB, ctlA, ctlB, seed, opts = {}) {
  const st = createMatch(content, fA, fB, seed, opts.rules || {});
  if (opts.noLog) st.log = null;
  const cmds = [];
  const ctl = opts.replay ? scripted(opts.replay) : [recording(ctlA, cmds, 0), recording(ctlB, cmds, 1)];
  while (!st.over) {
    playActivation(st, ctl);
    if (!st.over) advance(st);
  }
  return { st, cmds };
}
