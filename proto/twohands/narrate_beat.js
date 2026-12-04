/* narrate_beat.js (RESOLVE1, S597) - ONE BEAT, ONE LINE. The owner (4 Dec): "i want the text/narration to appear as it happens ,
   how about you you play each beat and each to card are resolved like hearthstone does with animating the cards".
   A beat is one punch line of the rules' log (plus a feint that was bitten or not, and a knockdown): who threw which card, what
   the other man answered (the rules' own record e.c.a, else his "answers:" line), the result stamp, the damage number and the
   ringside call for THIS beat ("IRON HITS YOU WITH THE JAB FOR 5"). Pure words, no page: f4_resolve.js draws it, the .exe twin
   is scripts/rules/fight4/F4NarrateBeat.gd (word for word - tests/fight4_narrate_test.gd compares every beat). */
const U = (s) => String(s).toUpperCase();
const isMe = (N, k) => k === N.me && !N.spec;
const SUBJ = (N, k) => (isMe(N, k) ? 'YOU' : U(N.names[k]));
const OBJ = (N, k) => (isMe(N, k) ? 'YOU' : isMe(N, 1 - k) ? 'HIM' : U(N.names[k]));   /* the man who takes it */
const POSS = (N, k) => (isMe(N, k) ? 'YOUR' : isMe(N, 1 - k) ? 'HIS' : U(N.names[k]) + "'S");   /* the thrower's punch, said by the other man */
const POSS0 = (N, k) => (isMe(N, k) ? 'YOUR' : U(N.names[k]) + "'S");   /* the thrower's punch as the subject */
const v = (N, k, you, he) => (isMe(N, k) ? you : he);
const CN = (N, id) => U((N.CARDS[id] || {}).n || id || 'punch');
/* what the punch met, from the rules' record (e.c.a): the answer card's words and picture */
export const ANS_A = { slip: ['Slip', 'slip'], roll: ['Roll', 'roll'], block_head: ['Block high', 'blockhigh'], block_body: ['Block low', 'blocklow'], back: ['Step back', 'back'],
  in: ['Step in', 'stepin'], cover: ['Cover up', 'guard'], guard: ['Guard', 'guard'], trade: ['Trade', 'cross'], clinch: ['Clinch', 'clinch'], none: ['No defence', 'takeit'],
  counter: ['Open', 'takeit'], bit: ['Bit the feint', 'feint'], caught_clinch: ['Clinch', 'clinch'], caught_back: ['Step back', 'back'], caught_in: ['Step in', 'stepin'], broken: ['Guard broken', 'takeit'] };
const ANS_T = { Slip: 'slip', Roll: 'roll', 'Block high': 'block_head', 'Block low': 'block_body', Trade: 'trade', Clinch: 'clinch', 'takes it': 'none', 'Step back': 'back', 'Step in': 'in', 'Cover up': 'cover' };
/* his answer this exchange, from the lines so far ("Iron answers: Trade, Check Hook" -> trade) */
export function answerOf(N, L, k) { for (const l of L) { const m = /^(.+?) answers: ([^,(]+)/.exec(l.t || ''); if (m && N.names.indexOf(m[1]) === k) return ANS_T[m[2].trim()] || 'none'; } return ''; }
const TONE = { LANDED: 'land', CRIT: 'crit', TRADE: 'trade', BLOCKED: 'stop', CHECKED: 'stop', JAMMED: 'stop', SLIPPED: 'dodge', ROLLED: 'dodge', MISSED: 'miss', SHORT: 'miss', FEINT: 'feint', DOWN: 'kd' };
/* one line of the log -> its beat, or null (a step, an answer, a note). L: this exchange's lines so far (e included) */
export function beatOf(N, e, L) {
  if (!e) return null; const C = N.CARDS;
  if (e.kd) { const d = 1 - e.k; return mk({ kind: 'kd', k: e.k, d, id: '', ans: '', ansArt: '', stamp: 'DOWN', dmg: 0, zone: '', words: `${SUBJ(N, d)} ${v(N, d, 'ARE', 'IS')} DOWN!` }); }
  if (e.feint && e.note && e.id) { const d = 1 - e.k, bit = !!e.bit || /empty air/.test(e.t || '');
    return mk({ kind: 'feint', k: e.k, d, id: e.id, ans: bit ? 'Bit the feint' : 'Did not bite', ansArt: bit ? 'feint' : 'guard', stamp: 'FEINT', dmg: 0, zone: '',
      words: `${SUBJ(N, e.k)} ${v(N, e.k, 'FEINT', 'FEINTS')} THE ${CN(N, e.id)} - ${SUBJ(N, d)} ${bit ? v(N, d, 'BITE', 'BITES') : v(N, d, 'DO NOT BITE', 'DOES NOT BITE')}` }); }
  if (!e.p) return null;
  const k = e.k, d = 1 - k, c = C[e.id] || {}, a0 = e.c && e.c.bk ? 'broken' : e.c && e.c.a ? e.c.a : '', lead = L.find((l) => l.lk != null), A = lead ? lead.lk : k;
  const a = a0 || (k === A ? answerOf(N, L, d) || 'none' : 'none'), [ans, ansArt] = ANS_A[a] || ['No defence', 'takeit'];
  const res = e.res, land = res === 'hit' || res === 'crit', S = SUBJ(N, k), O = OBJ(N, d), D = SUBJ(N, d), P = POSS(N, k), CC = CN(N, e.id);
  let stamp, words;
  if (res === 'crit') { stamp = 'CRIT'; words = `${S} ${v(N, k, 'ROCK', 'ROCKS')} ${O} WITH THE ${CC}`; }
  else if (res === 'hit') { stamp = a === 'trade' ? 'TRADE' : 'LANDED'; words = `${S} ${v(N, k, 'HIT', 'HITS')} ${O} WITH THE ${CC}`; }
  else if (res === 'blocked') { stamp = 'BLOCKED'; words = `${D} ${v(N, d, 'BLOCK', 'BLOCKS')} ${P} ${CC}${/HIS GUARD BREAKS/.test(e.t || '') ? ' - THE GUARD BREAKS' : ''}`; }
  else if (res === 'slipped' && c.line === 'hook') { stamp = 'ROLLED'; words = `${D} ${v(N, d, 'ROLL', 'ROLLS')} UNDER ${P} ${CC}`; }
  else if (res === 'slipped') { stamp = 'SLIPPED'; words = `${D} ${v(N, d, 'SLIP', 'SLIPS')} ${P} ${CC}`; }
  else if (res === 'short') { stamp = 'SHORT'; words = `${POSS0(N, k)} ${CC} FALLS SHORT`; }
  else if (res === 'jammed') { stamp = 'JAMMED'; words = `${D} ${v(N, d, 'JAM', 'JAMS')} ${P} ${CC}`; }
  else if (res === 'checked') { stamp = 'CHECKED'; words = `${D} ${v(N, d, 'CHECK', 'CHECKS')} ${P} ${CC}`; }
  else { stamp = 'MISSED'; words = `${S} ${v(N, k, 'MISS', 'MISSES')} WITH THE ${CC}`; }
  return mk({ kind: 'punch', k, d, id: e.id, ans, ansArt, stamp, dmg: land ? e.dmg || 0 : 0, zone: land ? c.zone || 'head' : '', words });
}
function mk(b) { b.tone = TONE[b.stamp] || 'miss'; b.num = b.dmg ? String(b.dmg) : ''; b.rest = b.dmg ? 'TO THE ' + U(b.zone) : ''; b.text = b.num ? `${b.words} FOR ${b.num} ${b.rest}` : b.words; return b; }
/* every beat of one exchange's lines, in order (the tests add them up against the headline) */
export function beatsOf(N, L) { const out = [], acc = []; for (const e of L) { acc.push(e); const b = beatOf(N, e, acc); if (b) out.push(b); } return out; }
/* the damage each man DEALT in these beats: [by 0, by 1] */
export const dealt = (B) => B.reduce((t, b) => { if (b.kind === 'punch') t[b.k] += b.dmg; return t; }, [0, 0]);
