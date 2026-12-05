/* f4_resolve_why.js (RESOLVE2, S600) - THE BEAT THAT DECIDED IT, and the beats the resolve plays. The critic of RESOLVE1 (WHY 4):
   "the one Why line explains the winner's only failure, not the win". Now the Why names the beat with the biggest damage swing
   toward the winner, in the winner's terms, worded from the rules' own record of that punch (e.c, NARRATE7's cause: what its
   dice met) - never the winner's own miss. Pure words, no page; the .exe twin is scripts/ui/fight4/Fight4ResolveWhy.gd (word for
   word, tests/fight4_resolve_why_test.gd). Also: a step is a beat of its own here (RESOLVE2 item 2: every beat gets its meeting). */
import { beatOf } from './narrate_beat.js';
const me = (N, k) => k === N.me && !N.spec;
const Who = (N, k) => (me(N, k) ? 'You' : N.names[k]), Whose = (N, k) => (me(N, k) ? 'Your' : N.names[k] + "'s"), his = (N, k) => (me(N, k) ? 'your' : 'his');
const was = (N, k) => (me(N, k) ? 'were' : 'was'), had = (N, k) => `${Who(N, k)} had`;
const DEFN = { block_head: 'high block', block_body: 'low block', slip: 'slip', roll: 'roll', cover: 'cover', guard: 'guard', back: 'step back', in: 'step in' };
const STEP = { in: ['STEP IN', 'stepin', 'STEPS IN', 'STEP IN'], back: ['STEP BACK', 'back', 'STEPS BACK', 'STEP BACK'] };
/* a step line -> its beat (one card, no answer) */
export function stepOf(N, e) { if (!e || !e.step || e.p) return null; const s = STEP[e.step] || ['CIRCLE', 'back', 'CIRCLES OUT', 'CIRCLE OUT'], k = e.k;
  const words = `${me(N, k) ? 'YOU' : String(N.names[k]).toUpperCase()} ${me(N, k) ? s[3] : s[2]}`;
  return { kind: 'step', k, d: 1 - k, id: s[1], ans: '', ansArt: '', stamp: s[0], dmg: 0, zone: '', words, tone: 'miss', num: '', rest: '', text: words }; }
/* every beat the resolve plays for these lines, in order, each with its line: [{ b, e }] */
export function beatsWith(N, L) { const out = [], acc = []; for (const e of L) { acc.push(e); const b = beatOf(N, e, acc) || stepOf(N, e); if (b) out.push({ b, e }); } return out; }
/* why the deciding punch got in: the rules' record of what it met (e.c) */
function reason(N, e, L) { const c = e.c || {}, d = 1 - e.k, a = c.bk ? 'broken' : c.a || 'none';
  if (a === 'counter') return 'a free counter after a miss';
  if (c.p) return `${Whose(N, d)} ${DEFN[a] || 'defence'} stops ${c.p}%, not this one`;
  if (a === 'trade') return `${Who(N, d)} punched back into it`;
  if (a === 'in' || a === 'back') return `${Who(N, d)} stepped ${a}${a === 'in' ? ', right onto it' : ', it still reached'}`;
  if (DEFN[a] && a !== 'guard' && a !== 'cover') return `${his(N, d)} ${DEFN[a]} cannot stop it`;
  if (a === 'broken') return `${Whose(N, d)} guard was broken`;
  if (a === 'guard' || a === 'cover') return `it beat ${his(N, d)} guard`;
  if (a === 'clinch' || a === 'caught_clinch') return `${Who(N, d)} went for the tie-up`;
  if (a === 'bit') return `${Who(N, d)} bit on the feint`;
  if (a === 'caught_back' || a === 'caught_in') return `${Who(N, d)} ${was(N, d)} caught stepping ${a === 'caught_in' ? 'in' : 'back'}`;
  const punching = L.some((l) => l.p && l.k === d);
  return `${had(N, d)} no defence${punching ? ` - ${me(N, d) ? 'you were' : 'he was'} punching` : ''}`; }
/* the beat that decided the exchange: { i (1-based beat number), b, e, w (the winner, -1 even), text (the Why) } or null (no damage) */
export function decided(N, L) { const B = beatsWith(N, L), t = [0, 0]; for (const { b } of B) if (b.kind === 'punch') t[b.k] += b.dmg;
  if (!t[0] && !t[1]) return null; const w = t[0] > t[1] ? 0 : t[1] > t[0] ? 1 : -1; let best = -1, bs = 0;
  B.forEach(({ b }, i) => { if (b.kind !== 'punch' || !b.dmg) return; const s = w < 0 ? b.dmg : b.k === w ? b.dmg : -b.dmg; if (s > bs) { bs = s; best = i; } });
  if (best < 0) return null; const { b, e } = B[best], nm = (N.CARDS[b.id] || {}).n || b.id;
  const text = `${Whose(N, b.k)} ${nm} (beat ${best + 1}), ${b.dmg} to the ${b.zone}: ${reason(N, e, L).replace(/^./, (x) => x.toUpperCase())}.`;
  return { i: best + 1, n: B.length, b, e, w, text: w < 0 ? `Even - the biggest: ${text}` : text }; }
/* the verb follows the damage, not the crit flag (critic item 7): a small crit says HITS, a big plain hit says ROCKS */
export function verbOf(b) { if (b.kind !== 'punch' || !b.dmg) return b.words; const big = b.dmg >= 10;
  return big ? b.words.replace(/ (HIT|HITS) /, (m, v) => (v === 'HIT' ? ' ROCK ' : ' ROCKS ')) : b.words.replace(/ (ROCK|ROCKS) /, (m, v) => (v === 'ROCK' ? ' HIT ' : ' HITS ')); }
