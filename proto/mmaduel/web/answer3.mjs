// ANSWER3 (S608, owner Q-S294-438 "Read earns a second"): what the page shows of the answers on his turn. The rule is the engine's
// (engine/answer2/a2.mjs, keys answersPerTurn / answer2Read / answer2Chain from engine/rulings.json); this file only reads it.
// Works on the live state's fighter (st.f[d]) and on snap()'s copy (duel.mjs carries a2n / a2read).
// ansState: on (the second answer is in the rules), max = answers this turn (1, or 2 once a Read earned it), used, left,
// earned (a Read spent this turn), readEarns (a Read is what earns it).
export function ansState(R, f) {
  const on = R.answersPerTurn > 1;
  if (!on) return { on: false, max: 1, used: f.token > 0 ? 0 : 1, left: f.token > 0 ? 1 : 0, earned: false, readEarns: false };
  const used = f.a2n || 0, earned = !R.answer2Read || !!f.a2read, max = earned ? R.answersPerTurn : 1;
  return { on, max, used, left: Math.max(0, Math.min(f.token, max - used)), earned, readEarns: !!R.answer2Read };
}
// Why no answer is open at this slot after the first (plain words), or null. chained = the engine's no-second-answer chain rule
// holds here (his Combo chain has a link); reads = his Reads left.
export function secondWhy(R, f, chained) {
  const a = ansState(R, f);
  if (!a.on || a.used < 1) return null;
  if (!a.earned) return f.reads > 0 ? 'ANSWER USED · Read one of his ? to earn a second answer this turn' : 'ANSWER USED this turn · no Read left to earn a second';
  if (a.left <= 0) return 'BOTH ANSWERS USED this turn';
  if (chained) return R.answer2Chain === 2 ? 'NO SECOND ANSWER while his Combo chain holds a link - only your first answer stops him' : 'NO SECOND ANSWER on a chained punch (his Combo chain holds a link) - only your first answer stops it';
  return null;
}
// The ANSWER counter of the right panel: ANSWERS n (1, 2 once a Read earned it), the READ: +1 ANSWER tag, n left.
export function counterHTML(R, f) {
  const a = ansState(R, f);
  if (!a.on) return '<div class="hb2" data-tip="res:ANSWER">YOUR ANSWER <b>' + (f.token > 0 ? 'READY' : 'USED') + '</b></div>';
  return '<div class="hb2 a3c" data-tip="res:ANSWER">ANSWERS <b>' + a.max + '</b>' + (a.earned && a.readEarns ? '<span class="a3tag">READ: +1 ANSWER</span>' : '')
    + '<span class="a3left">' + a.left + ' LEFT</span></div>';
}
// The ANSWER hover text for these rules
export function answerTip(R) {
  if (!(R.answersPerTurn > 1)) return null;
  return { name: 'ANSWER', does: 'One answer a turn of his: an answer card (or Basic Cover) against one of his attacks. Read one of his ? this turn and you earn a SECOND answer for a later attack of the same turn.'
    + (R.answer2Chain === 2 ? ' Not while the Boxer\'s Combo chain holds a link: then only your first answer can stop him.' : R.answer2Chain ? ' The second answer cannot stop a chained punch (the Boxer\'s Combo chain holds a link).' : ''), get: 'Back at the start of each of his turns. 2 at most.' };
}
