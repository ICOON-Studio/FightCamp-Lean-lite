// RULECHECK1 check 3 (HIDDEN INFORMATION). At every question of a bout the hidden data is changed AFTER the engine built the
// question - the opponent's hand and draw order, the cards on his strip not yet shown, the match dice - keeping everything
// public the same (ATTACK / NO ATTACK, STRIKE / GRAPPLE, width, basic or not, the same multiset of cards). Then:
//   bots: a twin bot (same seed) asked on the changed state must answer the same;
//   page: the panels, the strip cells, the offered answers and the fight log must render the same.
// And a Read: only the chosen card becomes public.
import { createMatch, cloneState } from '../v12/state.mjs';
import { playActivation, advance, defaultDiscard } from '../v12/turn.mjs';
import { makeLookahead, makeGreedy } from '../v12/bots.mjs';
import { publicStrip, kindBand } from '../v12/view.mjs';
import { staCost } from '../v12/odds.mjs';
import { snap } from '../../web/duel.mjs';
import { offerOptions, readOptions, coverGone, blindView } from '../../web/options.mjs';   // RULEFIX1: the page's own offer
import { cells, leftPanel, rightPanel } from '../../web/turnui.mjs';
import { logHTML } from '../../web/flog.mjs';
import { F, pairing, seedOf, hashSeed, makeRng, findings, short } from './load.mjs';

const shuffle = (r, a) => { for (let i = a.length - 1; i > 0; i--) { const j = r.int(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const same = (c, d) => c.tell === d.tell && (c.tell !== 'ATTACK' || kindBand(c) === kindBand(d)) && Math.max(1, c.ap) === Math.max(1, d.ap) && !!c.basic === !!d.basic;
// me = the seat asking. Returns a copy of the state with every hidden thing changed.
export function scramble(st, me, r) {
  const x = cloneState(st), him = x.f[1 - me];
  x.log = st.log; x.inst = st.inst.slice(); x.rng = r.int(4294967295);
  shuffle(r, x.f[me].draw);
  const pool = shuffle(r, him.hand.concat(him.draw));
  him.hand = pool.slice(0, him.hand.length); him.draw = pool.slice(him.hand.length);
  const swapped = [];
  if (x.plan && x.plan.pi !== me) {
    const onPlan = new Set(x.plan.cards.map((s) => s.iid)), used = new Set();
    x.plan.cards.forEach((s, j) => {
      if (s.revealed) return;
      const c = x.C[x.inst[s.iid]];
      const cands = (c.basic ? him.basics.filter((i) => !him.usedBasics.includes(x.inst[i])) : him.hand.concat(him.draw))
        .filter((i) => !onPlan.has(i) && !used.has(i) && x.inst[i] !== x.inst[s.iid] && x.C[x.inst[i]].kind !== 'REACTION' && same(c, x.C[x.inst[i]]));
      if (!cands.length) return;
      const i = cands[r.int(cands.length)], was = x.inst[s.iid], now = x.inst[i];
      used.add(i); x.inst[s.iid] = now; x.inst[i] = was;
      const d = x.C[now];
      s.zone = d.zones.length ? d.zones[r.int(d.zones.length)] : null; s.timing = d.timing;
      swapped.push({ j, was, now });
    });
  }
  return { st: x, swapped };
}
const hideLog = (st, log, me, k, r) => {
  // the engine log up to now, with every card of his current strip that is not public rewritten
  const P = st.plan, out = log.slice();
  if (!P || P.pi === me) return out;
  const ci = out.map((e) => e.t).lastIndexOf('COMMIT');
  const ids = out[ci].cards.split(' ');
  P.cards.forEach((s, j) => { if (!s.revealed) ids[j] = st.inst[s.iid] + (s.zone ? ':' + s.zone : ''); });
  out[ci] = { ...out[ci], cards: ids.join(' ') };
  for (let i = out.length - 1; i > ci; i--) if (out[i].t === 'SLOT') { if (out[i].k === k && !P.cards[k].revealed) out[i] = { ...out[i], card: st.inst[P.cards[k].iid], zone: P.cards[k].zone }; break; }
  const sj = out.map((e) => e.t).lastIndexOf('START');
  out[sj] = { ...out[sj], hand: P.cards.length + ' hidden ' + r.int(1e6) };
  return out;
};
const mkU = (C, me) => ({ C, R: C.rules, human: me, draft: [], focus: -1, pickT: null, hints: false, handOpen: false, msg: null, lastT: null, speed: 1, decor: { stamps: {}, answers: {}, odds: {}, lines: {}, cur: -1 } });
// everything the page shows a defender at this question, each part apart so a difference names itself
export function pageView(U, q, log, snaps) {
  const st = q.st, d = q.pi, k = q.k, s = snap(st);
  const opts = offerOptions(st, d, k);   // RULEFIX1 B: what the page offers (it no longer shows the engine's q.opts)
  const Q = { ...q, opts };
  const ids = (l) => [...new Set(l.map((i) => st.inst[i]))].sort().join(',');
  const atk = st.plan.cards[k].tell === 'ATTACK';
  return {
    'public strip': JSON.stringify(publicStrip(st)), 'strip cells': JSON.stringify(cells(U, s, Q)), 'read slots': String(readOptions(st, d, k)),
    'offered answers': atk ? ids(opts) : '', 'no-Basic-Cover message': (atk && coverGone(st, d, k)) || '',
    'blind odds': atk && !st.plan.cards[k].revealed ? JSON.stringify(opts.map((i) => [st.inst[i], blindView(st, d, k, i)])) : '',
    'left panel': leftPanel(U, s, Q), 'right panel': rightPanel(U, s, Q),
    'fight log': logHTML(log, log.length, { ...U, duel: { snaps } }),
    'his breath bar': String(s.f[1 - d].sta),
  };
}
const diffAt = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return JSON.stringify(a.slice(Math.max(0, i - 40), i + 60)) + ' v ' + JSON.stringify(b.slice(Math.max(0, i - 40), i + 60)); };

// mk(seed, seat) -> bot; leakPage(view, q) lets the mutant show hidden data on the page
export function checkHidden(C, { bouts = 24, mk = null, leakPage = null, page = true } = {}) {
  const out = findings(), examples = {}, notes = findings();
  const n = { bots: 0, views: 0, swapped: 0, reads: 0 };
  const make = mk || ((seed, seat, i) => (i % 4 === 3 ? makeGreedy() : makeLookahead(seed)));
  for (let i = 0; i < bouts; i++) {
    const [fa, fb] = pairing(i), seed = seedOf('hidden', i), r = makeRng(hashSeed(seed, 'scramble'));
    const st = createMatch(C, fa, fb, seed, {}), snaps = [], log = [];
    log.push = function (e) { Array.prototype.push.call(this, e); snaps.push(snap(st)); return this.length; };
    st.log = log;
    const bot = [0, 1].map((s) => make(hashSeed(seed, s), s, i)), twin = [0, 1].map((s) => make(hashSeed(seed, s), s, i));
    const ctl = [0, 1].map((me) => {
      const twinAsk = (what, live, st1, args) => {
        const m = scramble(st1, me, r); n.bots++; n.swapped += m.swapped.length;
        const v = twin[me][what](m.st, ...args);
        if (JSON.stringify(v ?? null) !== JSON.stringify(live ?? null)) out.add('bot choice changes with hidden data', what + ' by ' + (bot[me].name || 'bot'), 'twin bot on the scrambled state', i);
      };
      const view = (q) => {
        if (!page) return;
        // the Read invariant: a card not yet come up is public only if a READ of this turn named its slot - one card a Read
        const since = log.slice(log.map((e) => e.t).lastIndexOf('COMMIT')), read = new Set(since.filter((e) => e.t === 'READ').map((e) => e.k));
        const strip = publicStrip(q.st);
        q.st.plan.cards.forEach((s, j) => {
          const shown = strip[s.start] && strip[s.start].card;
          if (shown && !s.resolved && !read.has(j)) out.add('a card is public that was not Read and has not come up', 'slot ' + (j + 1), 'publicStrip v the READ events', i);
          if (read.has(j)) n.reads++;
        });
        const m = scramble(q.st, me, r);
        const cur = q.st.plan.cards[q.k], sw = m.swapped.find((w) => w.j === q.k);
        const q1 = { ...q, st: m.st };
        if (sw) { // the engine already took his card's breath: give back the real cost, take the swapped one's (and its record)
          const f = m.st.f[1 - me], now = staCost(m.st, 1 - me, m.st.C[sw.now]);
          f.sta = q.st.f[1 - me].sta + (cur.paid ?? staCost(q.st, 1 - me, q.st.C[sw.was])) - now;
          m.st.plan.cards[q.k].paid = now;
        }
        const U = mkU(C, me);
        const A = pageView(U, q, log.slice(), snaps), B = pageView(U, q1, hideLog(m.st, log, me, q.k, r), snaps);
        if (leakPage) { leakPage(A, q); leakPage(B, q1); }
        n.views++;
        for (const k of Object.keys(A)) if (A[k] !== B[k]) {
          const why = !cur.revealed && sw ? q.st.C[sw.was].kind + ' v ' + q.st.C[sw.now].kind : 'hand / draw order';
          out.add('the page shows hidden data: ' + k, k, 'render on the real and the scrambled state', i);
          if (!examples[k]) examples[k] = short(st.f[1 - me].id) + ' seed ' + seed + ' turn ' + st.actNo + ' slot ' + (q.k + 1) + ' (' + why + (sw ? ': ' + sw.was + ' -> ' + sw.now : '') + '): ' + diffAt(A[k], B[k]);
        }
      };
      return {
        commit: (s1, pi) => { const m = scramble(s1, me, r); const v = bot[me].commit(s1, pi); n.bots++; const w = twin[me].commit(m.st, pi); if (JSON.stringify(v) !== JSON.stringify(w)) out.add('bot choice changes with hidden data', 'commit by ' + bot[me].name, 'twin bot on the scrambled state', i); return v; },
        read: (s1, d, k) => {
          view({ t: 'read', st: s1, pi: d, k });
          const v = bot[me].read(s1, d, k); twinAsk('read', v, s1, [d, k]);
          return v;
        },
        react: (s1, d, k, opts) => { view({ t: 'react', st: s1, pi: d, k, opts }); const v = bot[me].react(s1, d, k, opts); twinAsk('react', v, s1, [d, k, opts]); return v; },
        discard: (s1, pi) => defaultDiscard(s1, pi),
      };
    });
    while (!st.over) { playActivation(st, ctl); if (!st.over) advance(st); }
    // the Read events themselves: one card, one Read token each
    const seen = new Set();
    for (const e of log) {
      if (e.t === 'COMMIT') seen.clear();
      if (e.t === 'READ') { if (seen.has(e.k)) out.add('the same card Read twice', 'slot ' + e.k, 'log', i); seen.add(e.k); }
    }
  }
  return { found: out.list(), notes: notes.list(), examples, summary: 'hidden: ' + bouts + ' bouts, ' + n.bots + ' bot questions on a scrambled twin, ' + n.views + ' page views, ' + n.swapped + ' strip cards swapped (react / read), ' + n.reads + ' views of a Read card', n };
}
