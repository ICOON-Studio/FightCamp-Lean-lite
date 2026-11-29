// GRID MEMORY (S580, owner: "add memory between bouts and the summary"). Pure: no I/O.
//   summarize(G, names)  -> { text, stats }: WHAT DECIDED THE BOUT, from the log and the actions both men took (grid_agent
//                           playTurn records them in G.acts): landed head / body, counters that read, feints, guard, rounds.
//   scout(G, k)          -> the habits of corner k AS THE OTHER CORNER SAW THEM (his hidden counters only once they fired
//                           or were wasted): how he moves at each range, which punches, how often he sits on a guard, plants.
//   addBout(mem, ...)    -> folds one bout into a memory entry (one per observer and opponent agent, kept across leagues)
//   memoryText(entry)    -> the words an agent reads at the top of its turn in the rematch.
import { CARDS, RANGE } from './grid_rules.mjs';

const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
function sideStats(G, k) { const L = G.log, mine = (l) => l.k === k, s = { head: 0, body: 0, landed: 0, punches: 0, reads: 0, readDmg: 0, wasted: 0, feints: 0, feintHits: 0, blocked: 0, biggest: null, rounds: 0 };
  for (const l of L) { let m;
    if (mine(l) && (m = /^(.+) lands (\d+) to the (head|body)$/.exec(l.t))) { const d = +m[2]; s[m[3]] += d; s.landed += d; if (!s.biggest || d > s.biggest.d) s.biggest = { d, what: m[1], round: l.round }; if (/Slip|Pull|Check/.test(m[1])) s.readDmg += d; }
    if (mine(l) && / reads the |meets him stepping in/.test(l.t)) s.reads++;
    if (mine(l) && /does not answer a .* - wasted/.test(l.t)) s.wasted++;
    if (mine(l) && /^Feint:/.test(l.t)) { s.feints++; if (!/nothing there/.test(l.t)) s.feintHits++; }
    if (mine(l) && /^guard takes (\d+)/.test(l.t)) s.blocked += +/^guard takes (\d+)/.exec(l.t)[1];
    if (l.k < 0 && (m = /^Round \d+ to (.+) \(/.exec(l.t)) && m[1] === G.f[k].n) s.rounds++; }
  for (const a of G.acts || []) if (a.k === k && a.kind === 'card' && CARDS[a.card] && CARDS[a.card].type === 'A') s.punches++;
  return s; }

export function summarize(G, names = ['Blue', 'Red']) { const S = [sideStats(G, 0), sideStats(G, 1)], w = G.winner, who = (k) => `${names[k]} (${G.f[k].n})`, why = [];
  const gap = (key, label, min = 4) => { const d = S[0][key] - S[1][key]; if (Math.abs(d) >= min) why.push({ k: d > 0 ? 0 : 1, size: Math.abs(d), t: `${label}: ${S[0][key]} v ${S[1][key]}` }); };
  gap('head', 'damage to the head'); gap('body', 'damage to the body'); gap('readDmg', 'damage from counters that read him', 3); gap('blocked', 'damage taken off by the guard', 4);
  for (const k of [0, 1]) { if (S[k].wasted >= 2) why.push({ k: 1 - k, size: S[k].wasted * 2, t: `${who(k)} wasted ${S[k].wasted} counters (wrong guess)` }); if (S[k].feintHits >= 3) why.push({ k, size: S[k].feintHits, t: `${who(k)} feinted ${S[k].feintHits} times with effect` }); }
  why.sort((a, b) => b.size - a.size);
  const end = w < 0 ? `A draw ${G.score.join('-')}` : G.how === 'the judges' ? `${who(w)} won on the judges ${Math.max(...G.score)}-${Math.min(...G.score)} (rounds ${S[w].rounds}-${S[1 - w].rounds})` : `${who(w)} won by ${G.how} in round ${G.round}`;
  const big = [0, 1].map((k) => S[k].biggest && `${who(k)}'s biggest: ${S[k].biggest.what} for ${S[k].biggest.d} (round ${S[k].biggest.round})`).filter(Boolean);
  const decided = why.filter((x) => w < 0 || x.k === w).slice(0, 3).map((x) => x.t);
  if (w >= 0 && G.how !== 'the judges') { const fin = [...G.log].reverse().find((l) => l.k === w && / lands \d+ to the /.test(l.t)); if (fin) decided.unshift(`the finish - ${fin.t} in round ${fin.round}`); }
  const text = [`${end}.`, `What decided it: ${decided.length ? decided.join('; ') : 'nothing stood out - it was close all the way'}.`,
    ...[0, 1].map((k) => `${who(k)}: landed ${S[k].landed} (head ${S[k].head}, body ${S[k].body}) from ${S[k].punches} punches; counters read ${S[k].reads}, wasted ${S[k].wasted}; feints ${S[k].feints} (${S[k].feintHits} worked); guard took off ${S[k].blocked}.`), ...big].join('\n');
  return { text, stats: S }; }

export function scout(G, k) { const A = (G.acts || []).filter((a) => a.k === k), turns = new Set(A.map((a) => `${a.round}.${a.half}`)).size || 1, h = { turns, byRange: {}, punches: {}, feints: 0, plants: 0, sitTurns: 0, counters: {} };
  const perTurn = {}; for (const a of A) { const key = `${a.round}.${a.half}`; (perTurn[key] ||= []).push(a); }
  for (const list of Object.values(perTurn)) { const r = RANGE(list[0].d0), steps = list.filter((a) => a.kind === 'step'), R = (h.byRange[r] ||= { turns: 0, in: 0, out: 0, punch: 0 }); R.turns++;
    const net = steps.length ? list[list.length - 1].d1 - list[0].d0 : 0; if (net < 0) R.in++; if (net > 0) R.out++;
    if (list.some((a) => a.kind === 'card' && CARDS[a.card].type === 'A')) R.punch++; else h.sitTurns++; }
  for (const a of A) { if (a.kind === 'lock') h.plants++; if (a.kind !== 'card') continue; const C = CARDS[a.card]; if (C.type === 'A') h.punches[C.n] = (h.punches[C.n] || 0) + 1; if (C.type === 'F') h.feints++; }
  for (const l of G.log) { let m; if (l.k === k && (m = /^(Slip & Cross|Pull Counter|Check Hook) (reads the|does not answer|meets him)/.exec(l.t))) h.counters[m[1]] = (h.counters[m[1]] || 0) + 1; }
  return h; }

const merge = (a, b) => { const o = { ...a }; for (const [k, v] of Object.entries(b)) o[k] = typeof v === 'number' ? (o[k] || 0) + v : merge(o[k] || {}, v); return o; };
export function addBout(entry, { result, summary, habits, note }) { const e = entry || { bouts: 0, w: 0, d: 0, l: 0, habits: {}, last: [], notes: [] };
  e.bouts++; e[result]++; e.habits = merge(e.habits, habits); e.last = [summary, ...e.last].slice(0, 2); if (note) e.notes = [note, ...e.notes].slice(0, 4); return e; }

export function memoryText(name, e) { if (!e) return ''; const H = e.habits, T = H.turns || 1, top = Object.entries(H.punches || {}).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([n, c]) => `${n} ${c}`).join(', ');
  const rng = Object.entries(H.byRange || {}).map(([r, R]) => `at ${r} (${R.turns} turns) he stepped in ${pct(R.in, R.turns)}%, out ${pct(R.out, R.turns)}%, punched ${pct(R.punch, R.turns)}%`).join('; ');
  const ctr = Object.entries(H.counters || {}).map(([n, c]) => `${n} ${c}`).join(', ') || 'none seen';
  return [`WHAT YOU KNOW ABOUT ${name} FROM ${e.bouts} EARLIER BOUT${e.bouts > 1 ? 'S' : ''} (you: ${e.w} won, ${e.d} drawn, ${e.l} lost; his fighter may differ, his habits are the agent's):`,
    `  Habits: ${rng}. Punches he throws most: ${top || 'none'}. He sat on his guard ${pct(H.sitTurns || 0, T)}% of his turns, feinted ${H.feints || 0} times, planted ${H.plants || 0} times. His counters you saw: ${ctr}.`,
    ...e.last.map((s, i) => `  ${i ? 'The bout before' : 'Last bout'}: ${s.split('\n').slice(0, 2).join(' ')}`),
    ...(e.notes.length ? [`  Your own notes: ${e.notes.join(' | ')}`] : [])].join('\n'); }
