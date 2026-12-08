// RULECHECK1 check 5 (EVERY REFUSAL SAYS WHY): through the same bouts, with each seat read as the player -
//   a card the player cannot put on his strip -> options.whyNot names a cause (not blank, not "not now");
//   a committed card that fizzles -> words.fizzleWhy names a cause, and the cause is the engine's;
//   an answer card in his hand that is not offered on an attack -> the answer panel says so;
//   a card that came up and did nothing -> the board stamp or the log says why.
import { createMatch, posOf, pinned, pressured } from '../v12/state.mjs';
import { playActivation, advance, defaultDiscard } from '../v12/turn.mjs';
import { cardOf, staCost, destOf } from '../v12/odds.mjs';
import { sigRxCost } from '../v15s/sig.mjs';
import { snap } from '../../web/duel.mjs';
import { planOptions, whyNot, answerOptions } from '../../web/options.mjs';
import { leftPanel } from '../../web/turnui.mjs';
import { fizzleWhy } from '../../web/words.mjs';
import { fizzleExtra, costShown } from '../../web/rulefix.mjs';   // RULEFIX1 D: the page's own taxed cost (cross-checked below)
import { logLines } from '../../web/flog.mjs';
import { pairing, seedOf, hashSeed, findings } from './load.mjs';
import { makeLookahead, makeRandom } from '../v12/bots.mjs';
import { makeHammer } from './answers.mjs';

// the engine's own cause of a fizzle, in the order legalNow asks (odds.mjs)
export function trueCause(st, a, c) {
  const p = posOf(st, a), f = st.f[a];
  if (!c.source_positions.includes(p)) return 'position';
  if (c.ranges.length && (p === 'STANDING' || p === 'CLINCH') && !c.ranges.includes(p === 'CLINCH' ? 'CLOSE' : st.range)) return 'range';
  if (c.retreat && pinned(st, a) && !(c.clinch_break && st.clinch)) return 'pinned on the cage';
  if ((c.requires_status || []).includes('CAGE_PRESSURE') && !pressured(st, a)) return 'not on the cage';
  if (c.kind === 'MOVE' && c.dir === 'CLOSER' && (st.clinch || st.range === 'CLOSE')) return 'already close';
  if (c.kind === 'MOVE' && c.dir === 'AWAY' && !st.clinch && st.range === 'LONG') return 'already far';
  const dest = destOf(st, a, c);
  if (['GROUND', 'ESCAPE'].includes(c.kind) && (dest === 'no_change' || dest === p)) return 'nowhere to go';
  if ((c.mom || 0) > f.mom) return 'momentum';
  if (f.sta < staCost(st, a, c)) return 'breath';
  return 'other';
}
const SAYS = {
  position: /ground|back on the feet|clinch|position changed|fight moved|knocked down/, range: /out of range/, 'pinned on the cage': /cage/, 'not on the cage': /cage/,
  'already close': /already close/, 'already far': /already far/, 'nowhere to go': /already there|position/, momentum: /momentum/, breath: /tired/,
};
const VAGUE = /^(not now|the fight moved|too tired or not possible from there)?$/;
// the empty results: what the card is for, did any of it happen
function emptyOf(c, a, b) {
  if (c.kind === 'RECOVERY' && a.sta === b.sta && a.fat === b.fat) return 'breath and fatigue already full';
  if (c.effect_id === 'STUDY' && a.reads === b.reads) return 'Reads already at the most';
  if (c.effect_id === 'RECYCLE' && a.hand === b.hand) return 'no used card to bring back';
  if (c.effect_id === 'PIVOT_OUT' && !a.cageMe) return 'not on the cage';
  if (c.kind === 'MOVE' && !c.effect_id && !c.clinch_break && a.range === b.range && a.clinch === b.clinch && a.cageMe === b.cageMe) return 'the range did not change';
  return null;
}
const state = (st, p) => ({ sta: st.f[p].sta, fat: st.f[p].fat, reads: st.f[p].reads, hand: st.f[p].hand.length, range: st.range, clinch: st.clinch, cageMe: st.cage.on === p ? st.cage.n : 0 });

export function checkRefusals(C, { bouts = 600, why = whyNot, fizz = fizzleWhy } = {}) {
  const out = findings(), n = { refused: 0, fizzles: 0, answers: 0, hidden: 0, empty: 0 };
  const mk = (i, s, seed) => ((i + s) % 5 < 2 ? makeHammer(seed) : (i + s) % 5 === 2 ? makeRandom(seed) : makeLookahead(seed));
  for (let i = 0; i < bouts; i++) {
    const [fa, fb] = pairing(i), seed = seedOf('ans', i);   // the second-answer check's bouts
    const st = createMatch(C, fa, fb, seed, {}), snaps = [], log = [], empties = [];
    let open = null;
    const close = () => {
      if (!open) return;
      const e = emptyOf(open.c, open.before, state(st, open.p));
      if (e) empties.push({ ...open, cause: e });
      open = null;
    };
    log.push = function (ev) {
      Array.prototype.push.call(this, ev); snaps.push(snap(st));
      if (ev.t === 'SLOT' || ev.t === 'FIZZLE' || ev.t === 'END') close();
      if (ev.t === 'SLOT') open = { c: C.cards[ev.card], p: ev.p, before: state(st, ev.p), at: this.length - 1 };
      if (ev.t === 'FIZZLE') {
        const c = C.cards[ev.card], cause = trueCause(st, ev.p, c);
        const sn = snap(st), x = fizzleExtra(st.rules, sn, ev.p, c, 0);
        const said = fizz(c, ev.at, st.range, st.f[ev.p].sta, st.f[ev.p].mom, x);
        n.fizzles++;
        // RULEFIX1 (a gained case): the cost the page reads from its snapshot is the engine's own
        if (costShown(st.rules, sn, ev.p, c) !== staCost(st, ev.p, c)) out.add('fizzle cost on the page differs from the engine', ev.card + ': page ' + costShown(st.rules, sn, ev.p, c) + ', engine ' + staCost(st, ev.p, c), 'FIZZLE', i);
        if (!said || VAGUE.test(said)) out.add('fizzle with no real reason', ev.card + ' at ' + ev.at + ': engine cause "' + cause + '", page says "' + (said || '') + '"', 'FIZZLE', i);
        else if (SAYS[cause] && !SAYS[cause].test(said)) out.add('fizzle reason names the wrong cause', ev.card + ': engine cause "' + cause + '", page says "' + said + '"', 'FIZZLE', i);
      }
      return this.length;
    };
    st.log = log;
    const bot = [0, 1].map((s) => mk(i, s, hashSeed(seed, s === 0 ? 'a' : 'b')));
    const unoffered = (s1, d, k) => {
      if (s1.plan.cards[k].tell !== 'ATTACK' || s1.f[d].token <= 0) return;
      const opts = answerOptions(s1, d, k), have = new Set(opts.map((x) => s1.inst[x]));
      const held = [...new Set(s1.f[d].hand.concat(s1.f[d].basics).filter((x) => cardOf(s1, x).kind === 'REACTION').map((x) => s1.inst[x]))];
      const gone = held.filter((id) => !have.has(id));
      n.answers += held.length;
      if (!gone.length) return;
      const U = { C, R: C.rules, human: d, draft: [], hints: false, decor: { stamps: {}, answers: {}, odds: {}, lines: {} }, speed: 1 };
      const html = leftPanel(U, snap(s1), { t: 'read', st: s1, pi: d, k });
      const said = /class="pwhy"/.test(html);
      for (const id of gone) {
        const c = C.cards[id];
        if (said || html.includes(c.name.toUpperCase())) continue;
        n.hidden++;
        const cause = !c.source_positions.includes(posOf(s1, d)) ? 'wrong position' : c.retreat && pinned(s1, d) ? 'back on the cage' : sigRxCost(s1, d, c) > s1.f[d].sta ? 'cannot pay its breath (Chop)'
          : s1.f[d].a2n && !s1.f[d].a2read ? 'second answer not earned' : c.basic && cardOf(s1, s1.plan.cards[k].iid).kind === 'SUB' ? 'Submission threat full (second answer)' : 'other';
        out.add('answer card not offered, the panel does not say why', id + ': ' + cause, 'answer panel', i);
      }
    };
    const ctl = [0, 1].map((me) => ({
      commit: (s1, pi) => {
        const v = bot[me].commit(s1, pi) || [];
        for (let len = 0; len <= v.length; len++) {
          const draft = v.slice(0, len), ok = new Set(planOptions(s1, pi, draft).map((o) => o.id)), seen = new Set();
          for (const iid of s1.f[pi].hand.concat(s1.f[pi].basics)) {
            const c = cardOf(s1, iid);
            if (ok.has(c.id) || seen.has(c.id) || draft.some((x) => x.iid === iid)) continue;
            seen.add(c.id); n.refused++;
            const said = why(s1, pi, draft, iid);
            if (!said || VAGUE.test(said)) out.add('refused card with no real reason', c.id + ' at ' + posOf(s1, pi) + ': "' + (said || '') + '"' + (len ? ' (with cards on the strip)' : ''), 'whyNot', i);
          }
        }
        return v;
      },
      read: (s1, d, k) => { unoffered(s1, d, k); return bot[me].read(s1, d, k); },
      react: (s1, d, k, opts) => bot[me].react(s1, d, k, opts),
      discard: (s1, p) => defaultDiscard(s1, p),
    }));
    while (!st.over) { playActivation(st, ctl); if (!st.over) advance(st); }
    close();
    // empty results: the log line of that card must say why
    for (const e of empties) {
      const next = log.findIndex((x, j) => j > e.at && (x.t === 'SLOT' || x.t === 'FIZZLE' || x.t === 'END'));
      const U = { human: e.p, C };
      const lines = logLines(log, next < 0 ? log.length : next + 1, U, snaps).filter((l) => l.cls.startsWith('you') || l.cls.startsWith('him'));
      const mine = lines.filter((l) => l.html.includes(e.c.name.replace(' (basic)', ''))).pop();
      n.empty++;
      if (!mine || !/class="r"|class="g"|class="m"/.test(mine.html)) out.add('a card did nothing and nothing says why', e.c.id + ': ' + e.cause, 'log line (the board stamp says DONE / SET / the range)', i);
    }
  }
  return { found: out.list(), n, summary: 'refusals: ' + bouts + ' bouts, ' + n.refused + ' refused cards, ' + n.fizzles + ' fizzles, ' + n.answers + ' held answers (' + n.hidden + ' hidden without a word), ' + n.empty + ' empty results' };
}
