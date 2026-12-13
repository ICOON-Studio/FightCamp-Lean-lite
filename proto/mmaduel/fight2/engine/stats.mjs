// What happened in a bout, counted from its log (S623, owner: "you need to make a screen for the end fight with the stats etc"). Pure: the page
// draws it, the game will read the same numbers. stats(s) = { A, B, rows, finish, why }.
import { CARDS } from './cards.mjs';
const STRIKE = ['punch', 'kick', 'knee', 'elbow'], FALL = ['shot', 'trip', 'slam', 'matreturn', 'catch'];
const blank = () => ({ dmg: 0, head: 0, body: 0, legs: 0, thrown: 0, landed: 0, crits: 0, biggest: 0, shots: 0, downs: 0, stops: 0, kd: 0, top: 0, lock: 0, dry: 0, mat: 0, best: { cards: [], dmg: 0, lock: 0 } });
export function stats(s) {
  const S = { A: blank(), B: blank() }, o = w => (w === 'A' ? 'B' : 'A'), breath = { A: s.R.start, B: s.R.start }, hp = { A: s.R.health, B: s.R.health }; let turn = null, T = null, ground = null, clinch = null, last = null;
  const close = () => { if (T && turn) { const b = S[turn].best; if (T.dmg > b.dmg || (T.dmg === b.dmg && T.lock > b.lock)) S[turn].best = T; } T = null; };
  // damage is counted where it is taken off a man's health, so a counter, a slam and a cut are in it and the rows add up to his health
  for (const e of s.log) {
    const m = e.w && S[e.w];
    if (e.t === 'round') { ground = clinch = null; for (const w of ['A', 'B']) breath[w] = Math.max(breath[w], s.R.start); }
    else if (e.t === 'turn') { close(); turn = e.w; T = { cards: [], dmg: 0, lock: 0 }; }
    else if (e.t === 'play') { breath[e.w] = e.breath; if (T) T.cards.push({ id: e.id, at: e.where }); if (STRIKE.includes(e.kind) && CARDS[e.id].type === 'Attack') m.thrown++; if (e.kind === 'shot') m.shots++; last = e; }
    else if (e.t === 'answer' || e.t === 'cover') breath[e.w] -= e.cost;
    else if (e.t === 'breath') breath[e.w] = Math.max(0, breath[e.w] + e.n);
    else if (e.t === 'hit') { if (e.dmg) { m.landed++; m.biggest = Math.max(m.biggest, e.dmg); if (e.crit) m.crits++; } }
    else if (e.t === 'hurt') { const a = S[o(e.w)], n = hp[e.w] - e.hp; hp[e.w] = e.hp; a.dmg += n; a[e.zone] += n; if (breath[e.w] <= 0) a.dry += n; if (ground) a.mat += n; if (T && turn === o(e.w)) T.dmg += n; }
    else if (e.t === 'stop') m.stops++;
    else if (e.t === 'down') S[o(e.w)].kd++;
    else if (e.t === 'ground') { ground = e.w; clinch = null; if (FALL.includes(e.why)) m.downs++; }
    else if (e.t === 'stand') ground = null; else if (e.t === 'clinch') clinch = e.w; else if (e.t === 'free') clinch = null;
    else if (e.t === 'end') { if (ground === e.w || clinch === e.w) m.top++; }
    else if (e.t === 'lock' && e.n > 0) { const a = S[o(e.w)]; a.lock = Math.max(a.lock, e.at); if (T && turn === o(e.w)) T.lock += e.n; }
  }
  close();
  const r = (name, k, fmt) => ({ name, a: S.A[k], b: S.B[k], A: fmt ? fmt(S.A) : String(S.A[k]), B: fmt ? fmt(S.B) : String(S.B[k]) });
  const rows = [r('Damage', 'dmg'), r('to the head', 'head'), r('to the body', 'body'), r('to the legs', 'legs'), r('Strikes landed', 'landed', x => (x.thrown ? `${x.landed} of ${x.thrown}` : '0')), r('Biggest hit', 'biggest'), r('Knockdowns', 'kd'), r('Takedowns', 'downs', x => (x.shots || x.downs ? `${x.downs} of ${Math.max(x.shots, x.downs)}` : '0')), r('Attacks stopped', 'stops'), r('Turns on top', 'top'), r('Tightest Lock', 'lock', x => `${x.lock} of ${s.R.lock}`)]
    .filter(x => x.a || x.b || x.name === 'Damage' || (x.name === 'Takedowns' && (S.A.shots || S.B.shots)));
  // the card that ended it: the last one the winner played (a counter ends it on the loser's turn: none)
  const end = s.over, finish = end && end.w && !['points', 'draw'].includes(end.how) && last && last.w === end.w ? { id: last.id, at: last.where } : null;
  return { A: S.A, B: S.B, rows, finish, why: end ? why(S, end, s.f.A.breath) : '' };
}
// one line on what decided it, from the player's seat (A): the largest share of what was done, said as a fact
function why(S, end, breath) {
  const w = end.w; if (!w) return 'Nothing between you: the judges had it level.';
  const L = w === 'A' ? 'B' : 'A', W = S[w], me = w === 'A', share = n => Math.round(100 * n / Math.max(1, W.dmg));
  if (end.how === 'tap' && !me && breath < 2) return `He worked the Lock to ${W.lock} and you had ${breath} breath: nothing to pull free with. Keep 3 for his turn once his Lock is on you.`;
  if (end.how === 'tap') return me ? `You worked the Lock to ${W.lock} and he had nothing left to pull free with.` : `He worked the Lock to ${W.lock}. Pulling free early is the cheap moment: it costs more with every step.`;
  if (share(W.dry) >= 40) return me ? `${share(W.dry)}% of your damage landed while he was out of breath.` : `${share(W.dry)}% of his damage landed while you had 0 breath. Keep 1 or 2 for his turn.`;
  if (share(W.mat) >= 60) return me ? `You won it on the ground: ${share(W.mat)}% of your damage was done there.` : `He won it on the ground: ${share(W.mat)}% of his damage was done there.`;
  if (W.kd) return me ? `${W.kd} knockdown${W.kd > 1 ? 's' : ''} made the difference.` : `He put you down ${W.kd === 1 ? 'once' : W.kd + ' times'}. 9 to the head in one turn drops a man.`;
  if (share(W.body + W.legs) >= 50) return me ? 'You broke him down: more than half of it went to the body and legs.' : 'He broke you down: more than half of it went to your body and legs.';
  if (S[L].thrown && S[L].landed / S[L].thrown < 0.5) return me ? `He landed only ${S[L].landed} of ${S[L].thrown}.` : `You landed only ${S[L].landed} of ${S[L].thrown}. A feint or a setup opens him.`;
  if (W.landed >= 1.5 * Math.max(1, S[L].landed)) return me ? `You landed ${W.landed} strikes to his ${S[L].landed}.` : `He landed ${W.landed} strikes to your ${S[L].landed}.`;
  return me ? `You did ${W.dmg} damage and took ${S[L].dmg}.` : `He did ${W.dmg} damage and took ${S[L].dmg}.`;
}
