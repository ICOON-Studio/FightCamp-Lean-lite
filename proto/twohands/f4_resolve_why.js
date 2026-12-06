/* f4_resolve_why.js (RESOLVE2, S600) - THE BEAT THAT DECIDED IT, and the beats the resolve plays. The critic of RESOLVE1 (WHY 4):
   "the one Why line explains the winner's only failure, not the win". Now the Why names the beat with the biggest damage swing
   toward the winner, in the winner's terms, worded from the rules' own record of that punch (e.c, NARRATE7's cause: what its
   dice met) - never the winner's own miss. Pure words, no page; the .exe twin is scripts/ui/fight4/Fight4ResolveWhy.gd (word for
   word, tests/fight4_resolve_why_test.gd). Also: a step is a beat of its own here (RESOLVE2 item 2: every beat gets its meeting). */
import { beatOf } from './narrate_beat.js';
const me = (N, k) => k === N.me && !N.spec;
const who = (N, k) => (me(N, k) ? 'you' : N.names[k]), whose = (N, k) => (me(N, k) ? 'your' : N.names[k] + "'s"), Whose = (N, k) => (me(N, k) ? 'Your' : N.names[k] + "'s"), his = (N, k) => (me(N, k) ? 'your' : 'his');
const DEFN = { block_head: 'high block', block_body: 'low block', slip: 'slip', roll: 'roll', cover: 'cover', guard: 'guard', back: 'step back', in: 'step in' };
const STEP = { in: ['STEP IN', 'stepin', 'STEPS IN', 'STEP IN'], back: ['STEP BACK', 'back', 'STEPS BACK', 'STEP BACK'] };
/* a step line -> its beat (one card, no answer) */
export function stepOf(N, e) { if (!e || !e.step || e.p) return null; const s = STEP[e.step] || ['CIRCLE', 'back', 'CIRCLES OUT', 'CIRCLE OUT'], k = e.k;
  const words = `${me(N, k) ? 'YOU' : String(N.names[k]).toUpperCase()} ${me(N, k) ? s[3] : s[2]}`;
  return { kind: 'step', k, d: 1 - k, id: s[1], ans: '', ansArt: '', stamp: s[0], dmg: 0, zone: '', words, tone: 'miss', num: '', rest: '', text: words }; }
/* every beat the resolve plays for these lines, in order, each with its line: [{ b, e }] */
export function beatsWith(N, L) { const out = [], acc = []; for (const e of L) { acc.push(e); const b = beatOf(N, e, acc) || stepOf(N, e); if (b) out.push({ b, e }); } return out; }
/* why the deciding punch got in: the rules' record of what it met (e.c), as a clause after "because" (RESOLVE3 item 2: one sentence,
   no colon chains; a counter after his feint says the feint, never "after a miss") */
function reason(N, e, L, short) { const c = e.c || {}, d = 1 - e.k, a = c.bk ? 'broken' : c.a || 'none', wd = me(N, d) ? 'were' : 'was';
  if (a === 'counter') { const before = L.slice(0, Math.max(0, L.indexOf(e)));
    if (before.some((l) => l.feint && l.k === d)) return `${who(N, d)} ${wd} open after ${his(N, d)} feint`;
    if (before.some((l) => l.p && l.k === d && l.res !== 'hit' && l.res !== 'crit')) return `${who(N, d)} ${wd} open after ${his(N, d)} miss`;
    return 'it was a free counter'; }
  if (c.p) return short ? `${whose(N, d)} ${DEFN[a] || 'defence'} could not stop it` : `${whose(N, d)} ${DEFN[a] || 'defence'} only stops ${c.p}%`;   /* RESOLVE4 (critic: the chance was for the choice, not the result): the verdict card's Why has no % */
  if (a === 'trade') return `${who(N, d)} punched back into it`;
  if (a === 'in') return `${who(N, d)} stepped in right onto it`;
  if (a === 'back') return `it still reached when ${who(N, d)} stepped back`;
  if (DEFN[a] && a !== 'guard' && a !== 'cover') return `${his(N, d)} ${DEFN[a]} cannot stop it`;
  if (a === 'broken') return `${whose(N, d)} guard was broken`;
  if (a === 'guard' || a === 'cover') return `it beat ${his(N, d)} guard`;
  if (a === 'clinch' || a === 'caught_clinch') return `${who(N, d)} went for the tie-up`;
  if (a === 'bit') return `${who(N, d)} bit on the feint`;
  if (a === 'caught_back' || a === 'caught_in') return `${who(N, d)} ${wd} caught stepping ${a === 'caught_in' ? 'in' : 'back'}`;
  { const an = L.find((l) => l.combo && l.lk === d), left = an ? an.combo.slice(L.filter((l) => l.k === d && (l.p || (l.feint && l.note))).length) : []; if (left.length) { const ns = left.map((id) => (N.CARDS[id] || {}).n || id), nm = ns.length > 2 ? `${ns.slice(0, -1).join(', ')} and ${ns[ns.length - 1]}` : ns.join(' and '); return short ? (ns.length > 2 ? `${his(N, d)} last ${ns.length} punches never came` : `${his(N, d)} ${nm} never came`) : 'it landed first'; } }   /* the booth keeps it short (the verdict card and the NOT THROWN tiles name the punches) */   /* CUTWHY1 (S604, owner: 'so how the player knwos why his punch did nothing ?'): his combination was cut - say which punches never came */
  return L.some((l) => l.p && l.k === d) ? `${who(N, d)} ${wd} punching too` : `${who(N, d)} had no defence`; }
/* RESOLVE4: the verdict card's Why - the same reason, short (no %), as its own sentence: "You were punching too." */
export function whyShort(N, e, L) { const s = reason(N, e, L, true); return s.charAt(0).toUpperCase() + s.slice(1) + '.'; }
/* the beat that decided the exchange: { i (1-based beat number), b, e, w (the winner, -1 even), text (the Why) } or null (no damage).
   The Why is ONE sentence with the beat's number as a tag [n] (the booth paints it yellow): "Iron's Cross [1] landed 7 to the head
   because you were punching too." */
export function decided(N, L) { const B = beatsWith(N, L), t = [0, 0]; for (const { b } of B) if (b.kind === 'punch') t[b.k] += b.dmg;
  if (!t[0] && !t[1]) return null; const w = t[0] > t[1] ? 0 : t[1] > t[0] ? 1 : -1; let best = -1, bs = 0;
  B.forEach(({ b }, i) => { if (b.kind !== 'punch' || !b.dmg) return; const s = w < 0 ? b.dmg : b.k === w ? b.dmg : -b.dmg; if (s > bs) { bs = s; best = i; } });
  if (best < 0) return null; const { b, e } = B[best], nm = (N.CARDS[b.id] || {}).n || b.id, why = reason(N, e, L);
  const text = w < 0 ? `The biggest punch was ${whose(N, b.k)} ${nm} [${best + 1}], ${b.dmg} to the ${b.zone}, because ${why}.`
    : `${Whose(N, b.k)} ${nm} [${best + 1}] landed ${b.dmg} to the ${b.zone} because ${why}.`;
  return { i: best + 1, n: B.length, b, e, w, text }; }
/* the verb follows the damage, not the crit flag (critic item 7): a small crit says HITS, a big plain hit says ROCKS */
export function verbOf(b) { if (b.kind !== 'punch' || !b.dmg) return b.words; const big = b.dmg >= 10;
  return big ? b.words.replace(/ (HIT|HITS) /, (m, v) => (v === 'HIT' ? ' ROCK ' : ' ROCKS ')) : b.words.replace(/ (ROCK|ROCKS) /, (m, v) => (v === 'ROCK' ? ' HIT ' : ' HITS ')); }
