/* narrate4.js (NARRATE1 + NARRATE2 + NARRATE3, S597) - the fight's narrator: a play-by-play line (what happened, the thrower named
   first in his colour, YOU / YOUR for the player), the whole exchange as one chain of punches in order, exactly one WHY (from
   the top factor of the roll the rules already computed - never a line that restates the result), "Next: X attacks", a round
   story at each bell (the score once, the turning points with their exchange numbers, one thing to try) and a fight story.
   Owner S597: "i want you to improve the narration of what is happeniong the strip is too small and yo do not have narrator";
   his pick (Q-S294-374) "a with my comments": the slabs sit on the side of the man who acts.
   It READS the same log lines the strip reads (core/fight4_rules.mjs say()) and writes nothing back. Every line is bound to a
   field or a word of the rules' own text. Voice rules (SOUND_BENCHMARK_S385): no voice file twice in a round; the analyst
   speaks only with a reason, not two exchanges running unless the moment is big; a knockdown or a crit speaks on its own beat.
   Text markup: [[k|words]] = words in fighter k's colour (plain() strips it). */

/* THE CAST - two voices, never real commentators (Ludo speech presets; change by ear on the sound board). */
export const CAST = {
  pbp: { voice: 'Eric', delivery: 'live boxing commentator, excited, fast' },
  an: { voice: 'George', delivery: 'boxing analyst, calm, knowing' },
};

/* THE BANK: key -> spoken variants. pbp_* = play-by-play, an_* = analyst, nm_<kind>_<fighter id> = a line with a name.
   NARRATE2: every line says the thrower's action first (the lines marked 2 were re-made). */
export const BANK = {
  pbp_kd: ['Down he goes!', "He's down! He's on the canvas!", 'Knockdown! What a shot!', 'Down! The referee is counting!'],
  pbp_crit: ['Oh, flush!', 'What a shot, right on the button!', 'Huge punch! He felt that one!', 'Bang! Clean as you like!'],
  pbp_hurt: ["He's hurt!", "He's in trouble now!", 'His legs have gone!'],
  pbp_counter: ['Countered!', 'Caught him coming in!', 'Beautiful counter!'],
  pbp_feint_bit: ['He sells the feint, and he bites!', 'Sold the fake, and he bought it!', 'Feint, and he jumped at it!'],   /* 2: 1 */
  pbp_feint_held: ['He shows the feint. No sale.', 'Tries the fake. Nobody bites.'],   /* 2: both */
  pbp_trade: ['They trade!', 'Both men let them go!', 'He fires straight back!'],
  pbp_stopped: ['Stops the combination dead!', 'Cut him off in the middle of it!'],
  pbp_clinch: ['Ties him up.', 'Into the clinch.', 'Holding on now.'],
  pbp_warn: ['The referee warns him for holding.', 'Referee steps in, a warning there.'],
  pbp_deduct: ['And the referee takes a point!'],
  pbp_guardbreak: ['The guard breaks!', 'Smashed right through the guard!'],
  pbp_body: ['Digs to the body.', 'Downstairs, good shot.', 'Right into the ribs.'],
  pbp_jab: ['Snaps the jab.', 'Pops the jab home.', 'Jab lands.'],
  pbp_land: ['That one lands.', 'Good shot.', 'Lands it clean.', 'Snaps the head back.'],
  pbp_slip: ['He throws, and hits nothing but air!', 'He swings, and the man is gone!', 'Nothing but air!'],   /* 2: 1, 2 */
  pbp_block: ['All on the gloves.', 'Blocked, tight guard.', 'Fires right into the gloves.'],   /* 2: 3 */
  pbp_miss: ['Nothing clean lands.', 'Swinging and missing.', 'Not much landing there.'],
  pbp_breath: ['A quiet moment.', 'Catching his breath.'],
  pbp_bell: ["There's the bell!", "That's the end of the round.", 'Bell, back to the corners.'],
  pbp_ko: ["It's all over!", "That's it, it's over!"],
  pbp_draw: ['The judges call it a draw.'],
  an_kd_hurt: ["A crit on a hurt head. That's what puts a man down.", 'He was already hurt, and the big one finished the job.'],
  an_counter: ['Caught him while he was punching. Counters land harder.', "That's the counter. He waited, and he made him pay."],
  an_trade_crit: ['Hit while he was throwing. Punches coming in hurt twice.', 'He walked onto that one.'],
  an_feint: ['The feint pulled his defence early. The real punch found him.', "He's selling the fakes, and the other man keeps buying."],
  an_read: ["Same defence again. He's being read.", 'He keeps giving the same answer, and now it costs him.'],
  an_wrong_slip: ['A slip only beats straight punches.', 'That one comes round the side. A slip cannot beat it.'],   /* 2: 2 */
  an_wrong_roll: ['A roll beats hooks. That was straight down the middle.', 'The straight punch went right through the roll.'],   /* 2: 2 */
  an_wrong_block: ['He went to the body, under the high guard.', 'Guard up top, punch downstairs.'],   /* 2: 1 */
  an_wrong_low: ['He went upstairs, over the low guard.', 'Guard down low, and it came over the top.'],   /* 2: 1 */
  an_guard: ['Nothing gets through that guard.', "He's got to find a way around those gloves."],
  an_tired: ["He's tired now. Everything gets slower.", 'Running low on gas, and it shows.'],
  an_hurt: ['He is hurt. One more big shot could put him down.', 'Hurt now. He has to survive this.'],
  an_body: ['The body work is adding up.', 'Those body shots will slow him down later.'],
  an_dictate: ["He's dictating now. The other man can't get going.", 'Three in a row. He owns the lead.'],
  an_trade: ['The quicker punch wins the trade.', 'First one there wins it.'],
  an_round_kd: ['The knockdown won him that round.'],
  an_round_power: ['The heavy shots won that round.', 'Fewer punches, but the big ones landed.'],
  an_round_volume: ['He simply did more.', 'Busier, and more accurate. His round.'],
  an_round_close: ['Close round. It came down to damage.'],
  an_fight: ['He found the pattern and kept going back to it.', 'In the end, the cleaner work won it.'],
  nm_kd_silk: ['Silk puts him down!'], nm_kd_iron: ['Iron puts him down!'], nm_kd_ghost: ['Ghost puts him down!'],
  nm_round_silk: ['Round to Silk.'], nm_round_iron: ['Round to Iron.'], nm_round_ghost: ['Round to Ghost.'],
  nm_win_silk: ['Silk wins it!'], nm_win_iron: ['Iron wins it!'], nm_win_ghost: ['Ghost wins it!'],
};
export const voiceFile = (key, i) => `snd/voice/${key}_${i + 1}.ogg`;
export const plain = (s) => String(s || '').replace(/\[\[[\dgd]\|([^\]]*)\]\]/g, '$1');

const PN = (id, CARDS) => (CARDS[id] ? CARDS[id].n : id);
const lc = (s) => s.charAt(0).toLowerCase() + s.slice(1), cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const ANS = /^(\S+) answers: (.*)$/;
const land = (l) => l.res === 'hit' || l.res === 'crit';
const RANGE = ['', 'Close', 'Mid', 'Long', 'out of reach'], SPD = (c) => 4 - c.w;
/* the player is YOU (critic S597: "never Silk" for the player); k: 0 / 1 */
const Who = (N, k) => (k === N.me ? 'You' : N.names[k]), who = (N, k) => (k === N.me ? 'you' : N.names[k]);
const Whose = (N, k) => (k === N.me ? 'Your' : N.names[k] + "'s"), whose = (N, k) => (k === N.me ? 'your' : N.names[k] + "'s");
const vb = (N, k, you, he) => (k === N.me ? you : he);
const tk = (k, s) => `[[${k}|${s}]]`;
const head = (N, l) => tk(l.k, `${Whose(N, l.k)} ${PN(l.id, N.CARDS)}`.toUpperCase()), hp = (N, l) => tk(l.k, PN(l.id, N.CARDS).toUpperCase());
const resWord = (N, l) => (l.res === 'blocked' && /HIS GUARD BREAKS/.test(l.t || '') ? 'blocked, GUARD BROKEN' : land(l) ? `−${l.dmg}${l.res === 'crit' ? ' CRIT' : ''}` : l.res === 'slipped' ? (N.CARDS[l.id] && N.CARDS[l.id].line === 'hook' ? 'rolled' : 'slipped') : l.res === 'miss' ? 'missed' : l.res);
/* the whole exchange as the strip shows it (NARRATE3, critic round 2: "build the chain from the same event list as the bottom
   strip"): every punch with its result, a feint (bit / no bite), a step, a tie-up and the punches that never came (STOPPED / NOT
   THROWN), in order, both men; an owner chip (YOU / IRON) where the owner changes. A unit never breaks across lines. */
const MVW = { in: 'Step in', back: 'Step back', circle: 'Circle out' };
const DEFN = /^\S+ (is caught stepping back|cannot tie him up|covers up)\b/;
const ANSW = (a) => (/^Trade/.test(a) ? 'Trade' : /^takes it/.test(a) ? 'No defence' : a);
const clinchK = (N, l) => { const k = N.names.indexOf(String(l.t || '').split(' ')[0]); return k >= 0 ? k : l.k != null ? l.k : 0; };
const TAGS = [[/ counters$/, 'Counter'], [/ presses$/, 'Press'], [/ fires back$/, 'Fires back']];   /* critic round 1 (NARRATE3): say a counter / press when it comes (two Uppercuts read as a copy error) */
export const unitsOf = (N, L) => { const u = [], C = N.CARDS, ld = L.find((l) => l.lead != null), tg = {};
  for (const l of L) {
    if (!l.p && !l.feint && !l.step && l.t) for (const [re, w] of TAGS) if (re.test(l.t)) { const k = l.k != null ? l.k : N.names.indexOf(l.t.split(' ')[0]); if (k >= 0) tg[k] = w; }
    if (l.p) { u.push([l.k, `${tg[l.k] ? tg[l.k] + ': ' : ''}${PN(l.id, C)} ${resWord(N, l)}`]); delete tg[l.k]; }
    else if (l.feint && l.id && l.k != null) { const o = 1 - l.k, bit = l.bit || /empty air/.test(l.t || ''); u.push([l.k, `fake ${PN(l.id, C)} - ${o === N.me ? 'you' : N.names[o]} ${bit ? 'bit' : 'did not bite'}`]); }   /* critic: "FEINT bit" is jargon */
    else if (l.note && ANS.test(l.t || '')) { const m = ANS.exec(l.t), k = N.names.indexOf(m[1]); if (k >= 0) u.push([k, `[[d|${ANSW(m[2])}]]`]); }   /* NARRATE5 (critic: the WHY named a slip the chain never showed): every defence picked, in its place */
    else if (l.combo && / his guard up$/.test(l.t || '') && l.lk != null) u.push([l.lk, '[[d|Guard up]]']);   /* NARRATE5: the leader's GUARD card is a defence too */
    else if (l.note && DEFN.test(l.t || '')) { const k = N.names.indexOf(l.t.split(' ')[0]), m = DEFN.exec(l.t); if (k >= 0) u.push([k, `[[d|${m[1] === 'is caught stepping back' ? 'Step back - caught' : m[1] === 'cannot tie him up' ? 'Tie-up failed' : 'Cover up'}]]`]); }
    else if (l.clinch) u.push([clinchK(N, l), 'Tie-up']);
    else if (l.step && l.k != null) u.push([l.k, l.step === 'circle' ? 'Circle out' : `${MVW[l.step] || 'Move'} to ${RANGE[Math.min(4, l.d)] || '?'}`]); }
  if (ld && ld.left && ld.left.length && ld.lk != null) for (const id of ld.left) u.push([ld.lk, `[[g|${PN(id, C)} ${ld.ended === 'stopped' ? 'STOPPED' : 'NOT THROWN'}]]`]);   /* the punches that never came: dim */
  return u; };
const chainOf = (N, L) => unitsOf(N, L).map(([k, s], i, U) => (i && U[i - 1][0] === k ? ' · ' : (i ? '\n' : '') + tk(k, Who(N, k).toUpperCase()) + '\xa0') + s.replace(/ /g, '\xa0')).join('');   /* one owner a line, the chip glued to its first punch (critic: a chip ending a line read as the next phrase) */
/* NEXT with its reason in a few words (NARRATE3): the rules' own why (core finish()), said from the player's side.
   A = the man who attacked this exchange, L = the man who attacks next. */
export function leadReason(N, ld, P = []) {
  if (!ld || ld.lead == null) return ''; const L = ld.lead, A = ld.lk != null ? ld.lk : ld.was != null ? ld.was : 1 - L, me = N.me, C = N.CARDS;
  const Wo = (k) => (k === me ? 'you' : N.names[k]), Ws = (k) => (k === me ? 'your' : N.names[k] + "'s"), v = (k, a, b) => (k === me ? a : b), pn = (l) => PN(l.id, C);
  const by = (k) => P.filter((l) => l.k === k && land(l)), f = by(L)[0], g = by(1 - L)[0];
  /* NARRATE5 (critic: "IRON LANDED CLEAN" after you stopped him): the reason names the punch that decided it, read from the result */
  const R = {
    'he made him miss': () => { const s = P.filter((l) => l.k === A && l.res === 'slipped').at(-1); return s ? `${Wo(L)} ${C[s.id] && C[s.id].line === 'hook' ? 'rolled under' : 'slipped'} ${Ws(A)} ${pn(s)}` : `${Wo(L)} made ${Wo(A)} miss`; },
    'made him miss and countered': () => { const s = P.filter((l) => l.k === A && l.res !== 'hit' && l.res !== 'crit').at(-1); return (s ? `${Wo(L)} ${s.res === 'blocked' ? 'blocked' : C[s.id] && C[s.id].line === 'hook' ? 'rolled under' : 'slipped'} ${Ws(A)} ${pn(s)}` : `${Wo(L)} made ${Wo(A)} miss`) + (f ? ' and countered' : ''); },
    'every punch was stopped': () => (A === me ? 'every punch of yours was stopped' : `every punch ${N.names[A]} threw was stopped`),
    'a clean punch landed': () => (!f ? `${Wo(L)} landed clean` : g && P.indexOf(g) < P.indexOf(f) ? `${Wo(L)} still landed the ${pn(f)}` : g ? `${Ws(L)} ${pn(f)} landed first` : `${Ws(L)} ${pn(f)} landed`),
    'his jab won it': () => `${Ws(L)} jab won the trade`,
    'the critical hit': () => { const c = P.filter((l) => l.k === L && l.res === 'crit').at(-1); return c ? `${Ws(L)} ${pn(c)} crit` : `${Ws(L)} crit`; },
    'the knockdown': () => `${Ws(L)} knockdown`,
    'the trade landed': () => (f ? `only ${Ws(L)} ${pn(f)} landed` : `${Ws(L)} trade punch landed`),
    'a missed heavy punch': () => { const h = P.filter((l) => l.k === A && !land(l) && l.res !== 'blocked').sort((x, y) => ((C[y.id] || {}).w || 0) - ((C[x.id] || {}).w || 0))[0]; return h ? `${Wo(A)} missed the heavy ${pn(h)}` : `${Wo(A)} missed a heavy punch`; },
    'he hit air': () => `${Ws(A)} punches all fell short`,
    'he threw nothing': () => `${Wo(A)} threw nothing`,
    'he keeps it': () => (ld.ended === 'clinch' ? 'the tie-up ended it, ' : '') + `${Wo(L)} ${ld.was === L ? v(L, 'keep', 'keeps') : v(L, 'take', 'takes')} the lead${!P.some(land) && ld.ended !== 'clinch' ? ', nothing landed' : ''}`,
    'he landed more': () => `${Wo(L)} landed ${by(L).length}, ${Wo(1 - L)} ${by(1 - L).length}`,
    'more of his punches landed than were stopped': () => `more of ${Ws(L)} punches landed than were stopped`,
    'more were stopped than landed': () => `more of ${Ws(A)} punches were stopped than landed`,
    'level: it changes hands': () => 'level, so the lead changes hands',
    'the faster man after the break': () => `${Wo(L)} ${v(L, 'are', 'is')} faster out of the clinch`,
    'he broke the guard': () => `${Wo(L)} broke ${Ws(1 - L)} guard`,
  }[ld.why];
  return R ? R() : String(ld.why || ''); }
/* NARRATE5: on the round's last exchange the next thing is the bell, never an attack that will not come */
const nextOf = (N, ld, P) => { if (!ld || ld.lead == null) return ''; if (N.TUNE && N.TUNE.exch && ld.x >= N.TUNE.exch) return 'Next: the bell'; const r = leadReason(N, ld, P || []);
  return (ld.lead === N.me ? 'Next: you attack' : `Next: ${N.names[ld.lead]} attacks`) + (r ? ' - ' + r : ''); };
const tookOf = (P) => { const t = [0, 0]; for (const l of P) if (land(l)) t[1 - l.k] += l.dmg || 0; return t; };
const an = (n) => (/^(8|11|18)(\D|$)/.test(String(n)) ? 'an' : 'a');
const freshRound = () => ({ mine: { slipped: 0, rolled: 0, blocked: 0, short: 0, landed: {} }, ans: {}, ansHit: {}, cnt: [0, 0] });

/* a narrator for one bout. o: { ids: pool ids (for the name lines), names, me: the player's index (0), CARDS, TUNE, have } */
export function newNarrator(o) {
  return { ids: o.ids || ['', ''], names: o.names, me: o.me == null ? 0 : o.me, CARDS: o.CARDS, TUNE: o.TUNE || {}, have: o.have || null,
    used: {}, round: 1, lastAn: -9, ex: 0, ans: [[], []], streak: [0, 0], tired: [0, 0], beatSpoke: 0, spoke: [], beat: null, tp: [], rs: freshRound(),
    rl: [], bout: { kd: [], crits: [0, 0], landed: [0, 0], ans: [{}, {}], punished: [{}, {}] } };
}

/* THE VOICE: the next unused variant of a key in this round, or null (silent). */
export function say(N, key) {
  if (!key || !BANK[key] || (N.have && !N.have.has(key))) return null;
  const used = (N.used[key] = N.used[key] || []), free = BANK[key].map((_, i) => i).filter((i) => !used.includes(i));
  if (!free.length) return null; const i = free[(N.ex * 7 + N.round * 3) % free.length]; used.push(i);
  const v = { key, i, file: voiceFile(key, i), text: BANK[key][i] }; N.spoke.push({ r: N.round, f: v.file }); return v;
}
const nameKey = (N, kind, k) => (N.ids[k] && BANK[`nm_${kind}_${N.ids[k]}`] ? `nm_${kind}_${N.ids[k]}` : null);

/* ONE LINE as it plays: only the big beats speak at once (the picture is on screen). Returns { k, text, voice, icon } or null. */
export function onLine(N, e) {
  const C = N.CARDS; let r = null;
  if (e.kd) r = { k: e.k, text: `${tk(e.k, Who(N, e.k).toUpperCase())} ${vb(N, e.k, 'put', 'puts')} ${who(N, 1 - e.k)} down!`, key: nameKey(N, 'kd', e.k) || 'pbp_kd', icon: 'kd', big: 1 };
  else if (e.p && e.res === 'crit') r = { k: e.k, text: `${head(N, e)} lands flush! −${e.dmg} ${C[e.id] ? C[e.id].zone : ''}`, key: 'pbp_crit', icon: 'crit', big: 1 };
  else if (e.p && /HIS GUARD BREAKS/.test(e.t)) r = { k: e.k, text: `${head(N, e)} breaks ${whose(N, 1 - e.k)} guard!`, key: 'pbp_guardbreak', icon: 'shield' };
  else if (e.feint && (e.bit || /empty air/.test(e.t))) r = { k: e.k, text: `${tk(e.k, (Whose(N, e.k) + ' feint').toUpperCase())} - ${who(N, 1 - e.k)} ${vb(N, 1 - e.k, 'bite', 'bites')}!`, key: 'pbp_feint_bit', icon: 'feint' };
  if (!r) return null;
  if (r.big || !N.beatSpoke) { const v = say(N, r.key) || (r.key.startsWith('nm_') ? say(N, 'pbp_kd') : null); if (v) N.beatSpoke = 1; r.voice = v; }
  N.beat = r; return r;
}

/* WHILE THE EXCHANGE PLAYS: the slab so far - the last big beat (or "Iron attacks") and the chain of punches played. Its side
   is the attacker's for the whole exchange (critic round 1: it jumped mid-exchange); the last exchange shrinks to a LAST line */
export function onPartial(N, L) {
  const P = L.filter((l) => l.p), c = L.find((l) => l.lk != null), A = c ? c.lk : P.length ? P[0].k : (L.find((l) => l.k != null) || { k: 0 }).k, b = N.beat;
  const lp = P.at(-1), ct = L.some((l) => / counters$/.test(l.t || ''));   /* critic: the slab said YOU attack while Iron countered */
  return { k: A, last: N.last || '', text: b ? b.text : lp && lp.k !== A ? `${tk(lp.k, Who(N, lp.k).toUpperCase())} ${ct ? vb(N, lp.k, 'counter', 'counters') : vb(N, lp.k, 'fire back', 'fires back')}` : `${tk(A, Who(N, A).toUpperCase())} ${vb(N, A, 'attack', 'attacks')}`, chain: chainOf(N, L), icon: b ? b.icon : 'hit' };
}

/* never the same WHY twice in a round (critic round 1): a repeat gets a second wording, or says it is the pattern again */
const ALT = [
  [/^(\S+) (?:is|are) tired - tired punches land less\.$/, (m) => `${m[1]} ${m[1] === 'You' ? 'are' : 'is'} running on empty - another tired punch that missed.`],
  [/^(\S+) made (\S+) miss, then countered - a counter crits more\.$/, (m) => `Another counter - ${m[2]} missed, and ${m[1] === 'You' ? 'you were' : m[1] + ' was'} waiting for it.`],
  [/^(\S+) picked no defence - it came in clean\.$/, (m) => `${m[1]} took it again with no defence - nothing stood in the way.`],
  [/^(\S+) (?:was|were) punching too - a punch into a punch crits more\.$/, (m) => `${m[1]} walked onto it again - a punch into a punch crits more.`],
];
const fresh1 = (N, w) => { const seen = (N.rs.whys = N.rs.whys || []); if (seen.includes(w.text)) { const a = ALT.find(([re]) => re.test(w.text)); const t2 = a ? a[1](a[0].exec(w.text)) : `Again: ${w.text.charAt(0).toLowerCase()}${w.text.slice(1)}`; w = { ...w, text: seen.includes(t2) ? `Same story: ${w.text.charAt(0).toLowerCase()}${w.text.slice(1)}` : t2 }; } seen.push(w.text); return w; };

/* THE EXCHANGE, at its lead line: { pbp: { k, text, chain, voice, icon }, an: { text, tip, voice } (always one), next, tag, row } */
export function onExchange(N, L) {
  const nm = N.names, C = N.CARDS, P = L.filter((l) => l.p), ld = L.find((l) => l.lead != null) || {}, A = ld.lk != null ? ld.lk : P.length ? P[0].k : 0, B = 1 - A;
  const byA = P.filter((l) => l.k === A && land(l)), byB = P.filter((l) => l.k === B && land(l));
  const kd = L.find((l) => l.kd), crit = P.find((l) => l.res === 'crit'), hurt = P.find((l) => / is HURT/.test(l.t)), ctr = L.find((l) => / counters$/.test(l.t || ''));
  const feintBit = L.find((l) => l.feint && (l.bit || /empty air/.test(l.t))), feintHeld = L.find((l) => l.feint && /did not bite/.test(l.t));
  const cl = L.find((l) => l.clinch), warn = L.find((l) => /the referee (warns|takes)/.test(l.t || '')), gb = P.find((l) => /HIS GUARD BREAKS/.test(l.t)), stop = L.find((l) => /^it stops/.test(l.t || ''));
  const ans = {}; for (const l of L) { const m = ANS.exec(l.t || ''); if (m) { const k = nm.indexOf(m[1]); if (k >= 0) ans[k] = m[2].replace(/^Trade, .*/, 'Trade'); } }
  for (const l of P) if (land(l)) N.bout.landed[l.k]++; for (const l of P) if (l.res === 'crit') N.bout.crits[l.k]++;
  if (kd) N.bout.kd.push({ r: kd.r, k: kd.k, by: crit ? PN(crit.id, C) : '' });
  for (const k of [0, 1]) if (ans[k]) { N.ans[k].push(ans[k]); N.bout.ans[k][ans[k]] = (N.bout.ans[k][ans[k]] || 0) + 1; }
  /* PLAY-BY-PLAY: the biggest thing first, the thrower named first. kind + kl (the punch the line is about) feed the WHY */
  let p, kind, kl = null;
  const mk = (k, text, key, icon) => ({ k, text, key, icon });
  if (kd) { kl = crit || P.filter(land).at(-1) || null; kind = 'kd'; p = mk(kd.k, kl ? `${head(N, kl)} puts ${who(N, 1 - kd.k)} down!` : `${tk(kd.k, Who(N, kd.k).toUpperCase())} ${vb(N, kd.k, 'put', 'puts')} ${who(N, 1 - kd.k)} down!`, nameKey(N, 'kd', kd.k) || 'pbp_kd', 'kd'); }
  else if (crit) { kl = crit; kind = 'crit'; p = mk(crit.k, `${head(N, crit)} lands flush!`, 'pbp_crit', 'crit'); }
  else if (warn) { kind = 'warn'; p = mk(A, cap(warn.t.replace(nm[N.me], 'you')) + '.', /takes/.test(warn.t) ? 'pbp_deduct' : 'pbp_warn', 'card'); }
  else if (hurt) { kl = hurt; kind = 'land'; p = mk(hurt.k, `${head(N, hurt)} hurts ${who(N, 1 - hurt.k)}!`, 'pbp_hurt', 'hurt'); }
  else if (ctr && byB.length) { kl = byB[0]; kind = 'counter'; p = mk(B, `${head(N, byB[0])} lands on the counter!`, 'pbp_counter', 'counter'); }
  else if (gb) { kl = gb; kind = byA.length || byB.length ? 'land' : 'block'; p = mk(gb.k, `${head(N, gb)} breaks ${whose(N, 1 - gb.k)} guard!`, 'pbp_guardbreak', 'shield'); if (kind === 'land') kl = byA[0] || byB[0]; }
  else if (feintBit && byA.length) { kl = byA[0]; kind = 'feint'; p = mk(A, `${tk(A, (Whose(N, A) + ' feint').toUpperCase())} works - ${hp(N, byA[0])} lands!`, 'pbp_feint_bit', 'feint'); }
  else if (stop && byB.length) { kl = byB[0]; kind = 'stop'; p = mk(B, `${head(N, byB[0])} stops ${whose(N, A)} combination!`, 'pbp_stopped', 'counter'); }
  else if (byA.length && byB.length) { kl = byA[0]; kind = 'trade'; const f1 = P.filter(land)[0]; p = mk(f1.k, `${head(N, f1)} lands first in the trade!`, 'pbp_trade', 'trade'); }   /* NARRATE5: one subject a headline */
  else if (cl) { const ck = Math.max(0, nm.indexOf(cl.t.split(' ')[0])); kind = 'clinch'; p = mk(ck, `${tk(ck, Who(N, ck).toUpperCase())} ${vb(N, ck, 'tie', 'ties')} ${who(N, 1 - ck)} up.`, 'pbp_clinch', 'clinch'); }
  else if (byA.length || byB.length) { const by = byA.length ? byA : byB, k = by[0].k; kl = by[0]; kind = 'land'; const body = by.every((l) => C[l.id] && C[l.id].zone === 'body'), jab = by.every((l) => C[l.id] && C[l.id].jab);
    p = mk(k, `${head(N, by[0])}${by.length > 1 ? ' + ' + by.slice(1).map((l) => hp(N, l)).join(' + ') + ' land!' : ' lands' + (body && !/^Body/.test(PN(by[0].id, C)) ? ' to the body.' : '.')}`, body ? 'pbp_body' : jab ? 'pbp_jab' : 'pbp_land', 'hit'); }
  else if (P.some((l) => l.k === A && l.res === 'slipped')) { kl = P.find((l) => l.k === A && l.res === 'slipped'); kind = 'slip'; p = mk(A, `${head(N, kl)} is ${C[kl.id] && C[kl.id].line === 'hook' ? 'rolled under' : 'slipped'}.`, 'pbp_slip', 'miss'); }
  else if (P.some((l) => l.k === A) && P.filter((l) => l.k === A).every((l) => l.res === 'blocked')) { const ps = P.filter((l) => l.k === A); kl = ps[0]; kind = 'block';
    p = mk(A, ps.length > 1 ? `${tk(A, (Whose(N, A) + ' ' + ps.length + ' punches').toUpperCase())}: all blocked.` : `${head(N, kl)} is blocked.`, 'pbp_block', 'shield'); }
  else if (feintHeld && !P.length) { const fk = feintHeld.k != null ? feintHeld.k : A; kind = 'feintHeld'; p = mk(fk, `${tk(fk, (Whose(N, fk) + ' feint').toUpperCase())} - ${who(N, 1 - fk)} ${vb(N, 1 - fk, 'do', 'does')} not bite.`, 'pbp_feint_held', 'feint'); }
  else if (P.some((l) => l.k === A && l.res === 'short')) { kl = P.find((l) => l.k === A && l.res === 'short'); kind = 'short'; const sh = P.filter((l) => l.k === A); p = mk(A, sh.length > 1 && sh.every((l) => l.res === 'short') ? `${tk(A, (Whose(N, A) + ' ' + sh.length + ' punches').toUpperCase())} all fall short.` : `${head(N, kl)} falls short.`, 'pbp_miss', 'miss'); }
  else if (P.length) { kl = P.find((l) => l.k === A) || P[0]; kind = 'miss'; p = mk(kl.k, `${head(N, kl)} misses.`, 'pbp_miss', 'miss'); }
  else { kind = 'breath'; p = mk(A, `${tk(A, Who(N, A).toUpperCase())} ${vb(N, A, 'take', 'takes')} a breath.`, 'pbp_breath', 'breath'); }
  p.chain = chainOf(N, L); const took = tookOf(P);
  /* NARRATE5 (critic: "IRON WINS IT 16-6 - YOUR CHECK HOOK..." had two subjects and read as a score): one subject a headline; who took more is the damage line */
  p.side = A; p.total = took[0] || took[1] ? `Damage: you took ${took[N.me]} - ${N.names[1 - N.me]} took ${took[1 - N.me]}` : '';
  const next = nextOf(N, ld, P);
  const X = { kind, kl, A, B, L, P, ans, ld, byA, kd, feintBit, stop, gb }, why = fresh1(N, analyst(N, X)), tag = statusTag(N, X);
  const big = !!(kd || crit || hurt);
  p.voice = N.beatSpoke ? null : say(N, p.key);   /* the knockdown / crit spoke on its own beat already */
  if (why.key && (big || N.ex - N.lastAn >= 2)) { why.voice = say(N, why.key); if (why.voice) N.lastAn = N.ex; }
  roundBook(N, X, p);
  const row = { n: L[0] ? L[0].x : N.ex + 1, k: A, total: p.total, cards: P.filter((l) => l.k === A).map((l) => l.id), res: p.icon, text: p.text, chain: p.chain, why: why.text, next, tag };
  N.rl.push(row); N.ex++; N.beatSpoke = 0; N.beat = null; N.last = plain(p.text);
  return { pbp: p, an: why, next, tag, row };
}

/* THE WHY: exactly one a row, from the top factor of the roll the rules computed (the crit's parts, the stop %, the hit %, the
   range, the answer that did not fit the punch) - about the punch the headline names. tip = the numbers for the hover. */
const CRITWHY = {
  counter: (N, k, o) => [`${Who(N, k)} made ${who(N, o)} miss, then countered - a counter crits more.`, 'an_counter'],
  'he is punching': (N, k, o) => [`${Who(N, o)} ${vb(N, o, 'were', 'was')} punching too - a punch into a punch crits more.`, 'an_trade_crit'],
  'he has no stamina': (N, k, o) => [`${Who(N, o)} had no stamina left - ${vb(N, o, 'you', 'he')} could not cover.`, 'an_tired'],
  'he is hurt': (N, k, o) => [`${Who(N, o)} ${vb(N, o, 'were', 'was')} already hurt there - a hurt man gets hit flush.`, 'an_hurt'],
  'the ropes': (N, k, o) => [`${Who(N, o)} ${vb(N, o, 'were', 'was')} on the ropes - nowhere to go.`, null],
  fresh: (N, k) => [`${Who(N, k)} ${vb(N, k, 'were', 'was')} still fresh - sharp punches crit more.`, null],
  'the lead holds': (N, k) => [`${Who(N, k)} kept the lead - the attack gets sharper each exchange.`, 'an_dictate'],
  'guard broken': (N, k, o) => [`${Whose(N, o)} guard was broken - nothing to stop it.`, null],
  'he moved into it': (N, k, o) => [`${Who(N, o)} moved the wrong way - right into the punch.`, null],
  'the press': (N, k) => [`${Who(N, k)} walked in behind it - the press adds power.`, null],
  'at full reach': (N, k) => [`Thrown at full reach - a straight punch is best at the end of its range.`, null],
  'behind the jab': (N, k) => [`The jab set it up - a punch behind the jab crits more.`, null],
  'after the body punch': (N, k, o) => [`The body punch brought ${whose(N, o)} guard down - then upstairs.`, null],
};
const critParts = (t) => { const m = /crit \d+% \(([^)]*)\)/.exec(t || ''); return m ? m[1].split(', ').map((s) => { const x = /^([+-]?\d+) (.*)$/.exec(s); return x ? [x[2], +x[1]] : null; }).filter(Boolean) : []; };
const pctOf = (t, re) => { const m = re.exec(t || ''); return m ? +m[1] : null; };
/* the answer that did not fit the punch: a slip beats straight punches, a roll beats hooks, a block covers one zone */
const caught = (N, L, o) => L.some((l) => l.note && (l.t || '').startsWith(N.names[o] + ' is caught stepping back'));
const misfit = (N, c, a, o) => (/^Slip/.test(a) && c.line !== 'straight' ? [`${Who(N, o)} slipped - a slip only beats straight punches, and the ${c.n} is ${c.line === 'hook' ? 'a hook' : 'an uppercut'}.`, 'an_wrong_slip']
  : /^Roll/.test(a) && c.line === 'straight' ? [`${Who(N, o)} rolled - a roll only beats hooks, and the ${c.n} came straight.`, 'an_wrong_roll']
  : /^Block high/i.test(a) && c.zone === 'body' ? [`${Who(N, o)} blocked high - the ${c.n} went to the body.`, 'an_wrong_block']
  : /^Block low/i.test(a) && c.zone === 'head' ? [`${Who(N, o)} blocked low - the ${c.n} went upstairs.`, 'an_wrong_low'] : null);
function analyst(N, X) {
  const nm = N.names, C = N.CARDS, T = N.TUNE, { kind, kl, A, B, L, P, ans, ld, byA, kd, stop } = X, c = kl && C[kl.id], S = (L.at(-1) || {}).s;
  const k = kl ? kl.k : A, o = 1 - k, a = ans[o] || '', tip = kl ? kl.t : '', R = (text, key = null, t = tip) => ({ text, key, tip: t });
  if (ld.lead != null) { N.streak[ld.lead] = ld.lead === ld.was ? N.streak[ld.lead] + 1 : 1; N.streak[1 - ld.lead] = 0; }
  if (kind === 'kd') return R(`${Whose(N, 1 - kd.k)} head was already hurt - a crit there puts a man down.`, 'an_kd_hurt', kd.t);
  if (kind === 'crit') { const top = critParts(kl.t).filter((x) => x[1] > 0 && x[0] !== c.n && !/^(Timing|his Chin)$/.test(x[0])).sort((x, y) => y[1] - x[1])[0];
    const ctip = `crit: ${(/crit \d+% \(([^)]*)\)/.exec(kl.t) || [])[1] || ''}`, mis = misfit(N, c, a, o);
    if (top && CRITWHY[top[0]]) { const [t, key] = CRITWHY[top[0]](N, k, o); return R(t, key, ctip); }
    if (mis) return R(mis[0], mis[1], ctip);
    const cp = pctOf(kl.t, /crit (\d+)%/);   /* NARRATE4 (critic: "some whys only blame the dice"): first why it got through, then the roll */
    const df = /(?:his|your) (block|slip|roll) (\d+)%: rolled \d+, it comes through/.exec(kl.t || '');   /* round 2: read the failed defence from the punch's own line, never from the answer list (it said "You traded" after a tie-up) */
    const sbk = L.find((l) => l.step === 'back' && l.k === o);
    const thru = df && df[1] === 'block' && o === A ? `${Whose(N, o)} raised guard failed (it stops ${df[2]}%) - the ${c.n} came through` : !df && !a && sbk ? `${Who(N, o)} stepped back to ${RANGE[Math.min(4, sbk.d)]} - the ${c.n} still reached` : df ? `${Whose(N, o)} ${df[1]} was the right answer but failed (it works ${df[2]}%) - the ${c.n} came through` : o === A ? `${Who(N, o)} ${vb(N, o, 'were', 'was')} punching - nothing covered the ${c.n}` : caught(N, L, o) ? `${Who(N, o)} ${vb(N, o, 'were', 'was')} caught stepping back - the ${c.n} came in clean` : !a || /^takes it/.test(a) ? `${Who(N, o)} picked no defence - the ${c.n} came in clean` : `The ${c.n} got through`;   /* NARRATE5: the attacker never "picked no defence" - he was punching */
    return R(`${thru}, and its ${cp}% crit chance came up.`, null, ctip); }
  if (kind === 'feint') return R(`${Whose(N, A)} feint pulled ${whose(N, B)} defence - the real punch was free.`, 'an_feint', (X.feintBit || {}).t);
  if (kind === 'stop') { const cut = ld.left && ld.left[0] && C[ld.left[0]];
    const firstIn = !P.some((l) => l.k === A && land(l) && P.indexOf(l) < P.indexOf(kl));   /* his punch landed before any of the combination's */
    if (cut && firstIn && SPD(c) > SPD(cut)) return R(`${Whose(N, B)} ${c.n} (speed ${SPD(c)}) beat ${whose(N, A)} ${cut.n} (speed ${SPD(cut)}) - the faster punch goes first.`, 'an_trade');
    if (cut && firstIn && SPD(c) === SPD(cut)) return R(`Same speed (${SPD(c)}) - a tie goes to the man who traded, and ${who(N, B)} did.`, 'an_trade');
    return R(`${Who(N, B)} traded and landed - that ends the combination${cut ? ` (the ${cut.n} never came)` : ''}.`, 'an_trade'); }
  if (kind === 'counter') { const m = P.find((l) => l.k === A && (l.res === 'slipped' || l.res === 'short'));
    const bl = P.find((l) => l.k === A && l.res === 'blocked'), fh = L.find((l) => l.feint && /did not bite/.test(l.t));
    if (!m && fh) return R(`${Who(N, B)} did not bite on ${whose(N, A)} feint - and the counter was free.`, 'an_counter');
    return R(m ? `${Who(N, B)} ${m.res === 'short' ? 'stepped back from' : C[m.id] && C[m.id].line === 'hook' ? 'rolled under' : 'slipped'} ${whose(N, A)} ${PN(m.id, C)} - the counter was free.` : bl ? `${Who(N, B)} blocked ${whose(N, A)} ${PN(bl.id, C)}, then countered.` : `${Who(N, B)} countered into the opening.`, 'an_counter'); }
  if (kind === 'land' || kind === 'trade') {
    const mis = misfit(N, c, a, o); if (mis) return R(mis[0], mis[1]);
    const h = N.ans[o], run = h.length >= 3 && h.slice(-3).every((x) => x === h.at(-1)) ? h.at(-1) : '';
    if (run && run === a && !/^(takes it|Trade)$/.test(run)) { N.bout.punished[o][run] = (N.bout.punished[o][run] || 0) + 1; return R(`${Who(N, o)} picked ${lc(run)} ${h.filter((x) => x === run).length} times - ${who(N, k)} ${vb(N, k, 'have', 'has')} read it.`, 'an_read', `${Whose(N, o)} answers so far: ${h.join(', ')}`); }
    const st = /his (block|slip|roll) (\d+)%: rolled (\d+), it comes through/.exec(kl.t || '');
    if (st && st[1] === 'block' && o === A) return R(`${Whose(N, k)} ${c.n} beat ${whose(N, o)} raised guard - it stops ${st[2]}% of them.`);
    if (st) return R(st[1] === 'block' ? `${Whose(N, k)} ${c.n} beat the block - it was in the right place and stops ${st[2]}% of them.` : `${Whose(N, k)} ${c.n} beat the odds - ${whose(N, o)} ${st[1]} was the right answer and stops it ${st[2]}% of the time.`);   /* critic round 2: open with the result, not the defender's right choice */
    if (kind === 'trade' || a === 'Trade') return R(`Both threw at once - the faster punch lands first.`, 'an_trade');
    if (caught(N, L, o)) return R(`${Who(N, o)} ${vb(N, o, 'were', 'was')} caught stepping back - the ${c.n} came in clean.`);
    { const sb = L.find((l) => l.step === 'back' && l.k === o); if (sb && !a) return R(`${Who(N, o)} stepped back to ${RANGE[Math.min(4, sb.d)]} - the ${c.n} still reached.`); }
    if (o === A && !a) return R(`${Who(N, o)} ${vb(N, o, 'were', 'was')} punching - nothing covered the ${c.n}.`);
    if (!a || /^takes it/.test(a)) return R(`${Who(N, o)} picked no defence - it came in clean.`);
    return R(`${cap(whose(N, o))} ${lc(a)} does not cover the ${c.n} - it had ${pctOf(kl.t, /under (\d+)%/) || '?'}% to land.`); }
  if (kind === 'slip') { const roll = c.line === 'hook', p = pctOf(kl.t, /his (?:slip|roll) (\d+)%/);
    return R(`${Who(N, B)} picked the right answer - a ${roll ? 'roll beats hooks' : 'slip beats straight punches'}, and ${whose(N, A)} ${c.n} is ${roll ? 'a hook' : 'straight'}${p ? ` (it works ${p}% of the time)` : ''}.`); }
  if (kind === 'block' && X.gb) return R(`${Whose(N, X.gb.k)} ${PN(X.gb.id, C)} hit the block so hard it broke ${whose(N, 1 - X.gb.k)} guard - heavy punches into a guard wear it down.`);   /* critic round 2: "breaks your guard" over a chain that said "blocked" */
  if (kind === 'block') { const zs = [...new Set(P.filter((l) => l.k === A).map((l) => C[l.id].zone))], p = pctOf(kl.t, /his block (\d+)%/);
    return R(`${Who(N, B)} blocked ${zs.length === 1 && zs[0] === 'body' ? 'low' : 'high'} and ${whose(N, A)} punches went ${zs.length === 1 ? (zs[0] === 'body' ? 'to the body' : 'to the head') : 'where the gloves were'} - right into the block${p ? ` (it stops ${p}% of each)` : ''}.`); }
  if (kind === 'short') { const sb = L.find((l) => l.step === 'back' && l.k === o);   /* critic round 2: credit the step that decided it */
    return R(sb ? `${Who(N, o)} stepped back to ${RANGE[Math.min(4, sb.d)]} - the ${c.n} could not reach.` : `${RANGE[Math.min(4, kl.d)]} is too far for the ${c.n}.`); }
  if (kind === 'miss') { const sb = L.find((l) => l.step === 'back' && l.k === o); if (sb) return R(`${Who(N, o)} stepped back to ${RANGE[Math.min(4, sb.d)]} - the ${c.n} lost its reach and missed.`);
    if (S && T.tired != null && S[k][2] <= T.tired) return R(`${Who(N, k)} ${vb(N, k, 'are', 'is')} tired - tired punches land less.`, 'an_tired');
    if (c.line === 'straight' && kl.d === 1) return R(`Too close for a straight punch - it gets smothered.`);
    const hp = pctOf(kl.t, /over (\d+)%/); return R(hp != null && hp < 60 ? `${RANGE[Math.min(4, kl.d)]} is a hard range for the ${c.n} - only ${hp}% to land from there.` : `The ${c.n} had ${hp != null ? hp : '?'}% to land from ${RANGE[Math.min(4, kl.d)]} - a ${hp != null ? 100 - hp : '?'}% miss came up. Keep throwing it.`); }
  if (kind === 'feintHeld') return R(`${Who(N, B)} held still - a feint only works if he moves.`, null, '');
  if (kind === 'clinch') return R(`Holding buys stamina - the referee breaks them at Mid.`, null, '');
  if (kind === 'warn') return R(`Too many holds this round - the referee counts every one.`, null, '');
  return R(`No punch thrown - ${who(N, A)} ${vb(N, A, 'get', 'gets')} stamina back.`, null, '');
}
/* a small dim tag beside "Next": the state that matters for what comes (never the why) */
function statusTag(N, X) {
  const S = (X.L.at(-1) || {}).s, T = N.TUNE, ld = X.ld, hurt = X.P.find((l) => / is HURT/.test(l.t));
  if (hurt) return `${(Whose(N, 1 - hurt.k) + ' ' + N.CARDS[hurt.id].zone).toUpperCase()} HURT - a crit there can drop ${vb(N, 1 - hurt.k, 'you', 'him')}`;
  if (S && T.tired != null) for (const k of [0, 1]) if (S[k][2] <= T.tired && !N.tired[k]) { N.tired[k] = 1; return `${Who(N, k).toUpperCase()} ${vb(N, k, 'ARE', 'IS')} TIRED`; }
  if (ld.lead != null && N.streak[ld.lead] >= 3) return `${Who(N, ld.lead).toUpperCase()} ${vb(N, ld.lead, 'HAVE', 'HAS')} ATTACKED ${N.streak[ld.lead]} IN A ROW`;
  return '';
}
/* the round's book: turning points (with their exchange numbers) and what the player's punches and answers met */
function roundBook(N, X, p) {
  const { P, ans, kd, kind } = X, me = N.me, R = N.rs, dmg = P.filter(land).reduce((t, l) => t + (l.dmg || 0), 0), x = (X.L[0] || {}).x || N.ex + 1;
  const sc = kd ? 10 : kind === 'crit' ? 6 : P.some((l) => / is HURT/.test(l.t)) ? 5 : kind === 'feint' ? 4 : kind === 'stop' || kind === 'counter' ? 3 : dmg >= 15 ? 2 : 0;
  const kl = X.kl, pn = kl ? PN(kl.id, N.CARDS) : '', ws = kl ? whose(N, kl.k) : '', tw = kl ? who(N, 1 - kl.k) : '';
  const tt = kd ? `${ws} ${pn} put ${tw} down` : kind === 'crit' ? `${ws} ${pn} crit, −${kl.dmg}` : P.some((l) => / is HURT/.test(l.t)) && kl ? `${ws} ${pn} hurt ${tw}` : kind === 'feint' ? `${ws} feint opened up the ${pn}`
    : kind === 'stop' ? `${ws} ${pn} stopped the combination` : kind === 'counter' ? `${ws} counter ${pn}` : `${P.filter(land).length} punches landed, −${dmg}`;
  if (sc) N.tp.push({ x, s: sc + dmg / 100, k: kl ? kl.k : X.A, t: cap(tt) });
  for (const l of P) if (land(l)) R.cnt[l.k]++;
  for (const l of P) if (l.k === me) { if (land(l)) R.mine.landed[l.id] = (R.mine.landed[l.id] || 0) + 1; else if (l.res === 'slipped') R.mine[N.CARDS[l.id].line === 'hook' ? 'rolled' : 'slipped']++; else if (l.res === 'blocked') R.mine.blocked++; else if (l.res === 'short') R.mine.short++; }
  const a = ans[me]; if (a && !/^(takes it|Trade)$/.test(a)) { R.ans[a] = (R.ans[a] || 0) + 1; if (P.some((l) => l.k !== me && land(l))) R.ansHit[a] = (R.ansHit[a] || 0) + 1; }
}
const advice = (N) => { const R = N.rs, m = R.mine, he = N.names[1 - N.me], hit = Object.entries(R.ansHit).sort((a, b) => b[1] - a[1])[0], best = Object.entries(m.landed).sort((a, b) => b[1] - a[1])[0];
  if (hit && hit[1] >= 2) return `Try: change your defence - ${he} hit through your ${lc(hit[0])} ${hit[1]} times.`;
  if (m.slipped >= 2) return `Try: hooks - ${he} slipped ${m.slipped} of your straight punches.`;
  if (m.rolled >= 2) return `Try: straight punches - ${he} rolled under ${m.rolled} of your hooks.`;
  if (m.blocked >= 3) return `Try: aim where his gloves are not - ${he} blocked ${m.blocked} of your punches.`;
  if (m.short >= 2) return `Try: step in first - ${m.short} of your punches fell short.`;
  if (best && best[1] >= 2) return `Keep going: your ${PN(best[0], N.CARDS)} landed ${best[1]} times.`;
  return ''; };

/* AT THE BELL: the round story - the score once, 1-2 turning points with their exchange numbers, one thing to try. e: END OF ROUND. */
export function onRound(N, e) {
  const nm = N.names, m = /END OF ROUND (\d+): (?:level 10-10|(\S+) 10-(\d))(?: \(([a-z ]+) (\d+) v (\d+)\))?/.exec(e.t) || [], w = m[2] ? nm.indexOf(m[2]) : -1;
  const kds = N.bout.kd.filter((k) => k.r === N.round), R = N.round, hi = m[5] != null ? Math.max(+m[5], +m[6]) : 0, lo = m[5] != null ? Math.min(+m[5], +m[6]) : 0;
  let why;
  if (w < 0) why = { key: 'an_round_close', text: 'Level round - nothing in it.' };
  else if (kds.some((k) => k.k === w)) why = { key: 'an_round_kd', text: `The knockdown won it${kds.find((k) => k.k === w).by ? ` - the ${kds.find((k) => k.k === w).by}` : ''}.` };
  else if (m[5] != null && hi - lo >= 8) why = { key: 'an_round_power', text: `The heavier punches won it.` };
  else if (m[5] != null) why = { key: 'an_round_volume', text: `${Who(N, w)} edged it - a little more clean work.` };
  else why = { key: 'an_round_close', text: 'Close round.' };
  const top = N.tp.slice().sort((a, b) => (b.k === w) - (a.k === w) || b.s - a.s)[0], other = N.tp.filter((t) => t !== top).sort((a, b) => b.s - a.s)[0], adv = advice(N);
  const tps = [top && w >= 0 && top.k === w ? `${Who(N, w)} won it on exchange ${top.x}: ${/^Your /.test(top.t) ? lc(top.t) : top.t}.` : top ? `Exchange ${top.x}: ${top.t}.` : '', other ? `Exchange ${other.x}: ${other.t}.` : ''].filter(Boolean);
  const score = w < 0 ? 'LEVEL 10-10' : `${w === N.me ? 'YOU' : nm[w].toUpperCase()} 10-${m[3]}`;
  const pbp = { k: w < 0 ? N.me : w, text: `Round ${R}: ${tk(w < 0 ? N.me : w, score)}`, voice: say(N, 'pbp_bell') };
  pbp.voice2 = w >= 0 ? say(N, nameKey(N, 'round', w)) : null; why.voice = say(N, why.key);
  let story = [...(tps.length && /won it on/.test(tps[0]) ? [] : [why.text]), ...tps, ...(adv ? [adv] : [])].slice(0, 3);
  if (story.length < 2) story.push(`Clean punches this round: ${who(N, N.me)} ${N.rs.cnt[N.me]}, ${nm[1 - N.me]} ${N.rs.cnt[1 - N.me]}.`);
  if (story.length < 2) story.unshift(why.text);
  N.round++; N.used = {}; N.rl = []; N.ex = 0; N.lastAn = -9; N.tired = [0, 0]; N.tp = []; N.rs = freshRound(); N.beat = null; N.last = '';   /* a new round: every line is free again */
  return { pbp, an: why, story, adv };
}

/* THE END: two or three lines for the end panel - who and how, the turning point, the pattern. e: the end line. */
export function fightStory(N, e) {
  const nm = N.names, m = /^(\S+) wins by (.*)$/.exec(e.t), w = m ? nm.indexOf(m[1]) : -1, l = 1 - w, lines = [];
  lines.push(w < 0 ? 'A draw.' : `${Who(N, w)} ${vb(N, w, 'win', 'wins')} by ${m[2].replace(/ \(.*\)$/, '')}.`);
  const kd = N.bout.kd[0]; if (kd) lines.push(`The turn: round ${kd.r}, ${kd.by ? `${whose(N, kd.k)} ${kd.by}` : who(N, kd.k)} put ${who(N, 1 - kd.k)} down.`);
  if (w >= 0) { const top = Object.entries(N.bout.ans[l]).sort((a, b) => b[1] - a[1])[0], pun = top ? N.bout.punished[l][top[0]] || 0 : 0;
    lines.push(top && top[1] >= 3 ? `${Who(N, l)} went to ${lc(top[0])} ${top[1]} times${pun ? ` - ${who(N, w)} read it ${pun} ${pun > 1 ? 'times' : 'time'}` : ''}.` : `Clean punches: ${who(N, w)} ${N.bout.landed[w]}, ${who(N, l)} ${N.bout.landed[l]}.`); }
  const ko = /knockout|stopp|body shot/.test(e.t);
  return { lines: lines.map(cap), voice: [ko ? say(N, 'pbp_ko') : null, w >= 0 ? say(N, nameKey(N, 'win', w)) : say(N, 'pbp_draw'), say(N, 'an_fight')].filter(Boolean) };
}

/* ======================= THE PAGE PART (fight4.html): the booth on screen + the voice ======================= */
/* One DOM, three looks (board Q-S294-374): a = booth slabs (his pick, the default since NARRATE2), on the side of the man who
   acts, y 300-596 between the plates / his picks and the moment banners (604+); the HITS / CRIT! words go to the other edge
   (fight4.html edge()); b = a broadcast bar over the strip + the analyst box on the right; c = the story rail on the right.
   ?narr=a|b|c picks; ?narr=0 hides. Sizes at 1080p from the critic's list: headline 30, why 26 bold warm, chain 22, older 20. */
export const BOOTH_CSS = `
#narr{position:absolute;z-index:5;font-family:Bahnschrift,'Segoe UI',sans-serif;pointer-events:none;transition:opacity .15s,left .2s,right .2s}#narr .on{pointer-events:auto}
#narr .who{display:inline-flex;align-items:center;gap:7px;font-size:15px;font-weight:700;letter-spacing:3px;padding:2px 11px;transform:skewX(-14deg);vertical-align:middle}
#narr .who>*{transform:skewX(14deg)}#narr svg{width:1em;height:1em;flex:none}
#narr .wv{display:inline-flex;gap:3px;align-items:center;height:24px;vertical-align:middle;margin-left:8px;opacity:0}#narr .wv i{width:4px;border-radius:2px;background:currentColor;animation:nwv .5s ease-in-out infinite alternate}
#narr.talk .wv{opacity:1}@keyframes nwv{0%{height:5px}100%{height:22px}}
#ncom{position:absolute;right:30px;top:198px;z-index:7;font:700 14px Bahnschrift;letter-spacing:2px;color:#cfd6e6;background:#05070ccc;padding:4px 12px;border:1px solid #ffffff33;border-radius:6px;cursor:pointer;display:flex;gap:8px;align-items:center}
#ncom b{color:#5fe08e}#ncom.off b{color:#ff6b74}#ncom svg{width:16px;height:16px}
#narr .k0{color:#2f7bff}#narr .k1{color:#ff3b4a}#narr .npb .k0,#narr .npb .k1{color:#fff;padding:0 6px;border-radius:3px;font-style:normal}#narr .npb .k0{background:#1d5fd6}#narr .npb .k1{background:#c8202c}
#narr .npb,#narr .nay{display:none}#narr .nay.none{display:none!important}
#narr .npb b{display:block;font:italic 700 30px/1.15 Bahnschrift}#narr .ch{font:700 22px/1.25 Bahnschrift;margin-top:6px}
#narr .nay p{margin:4px 0 0;font:700 26px/1.2 Bahnschrift;color:#ffe08a}#narr .nx{margin-top:7px;font:700 20px Bahnschrift;letter-spacing:1px;color:#e6ebf5;text-transform:uppercase}#narr .nx i{font-style:normal;color:#9aa6bd;margin-left:12px;font-size:16px}
#narr .nay ol{margin:6px 0 0;padding:0;list-style:none}#narr .nay li{font:700 22px/1.25 Bahnschrift;color:#fff;margin-top:5px}#narr .nay li.tr{color:#ffd200}
#narr .pop{animation:npop .22s ease-out}@keyframes npop{0%{transform:translateX(var(--px,-24px))}100%{transform:none}}   /* never an opacity fade: critic round 1 read it ghosted at the result */
/* look a: booth slabs on the side of the man who acts (L = you, R = him) */
#narr.na{left:0;top:244px;width:600px;max-height:556px;overflow:hidden;display:flex;flex-direction:column;gap:0}#narr.na .npb,#narr.na .nay{display:block}
#narr.na .who{font-size:24px}#narr.na .npb b{font-size:36px;line-height:1.12}#narr.na .nay p{font-size:30px;line-height:1.18;color:#ffe08a}#narr.na .nx{font-size:26px;line-height:1.2}   /* NARRATE3: the booth starts at y 244 (his picks moved to the other edge) and may run to y 744, so the NEXT line with its reason is never cut */
#narr.na .ls{font:700 24px/1.15 Bahnschrift;color:#2e2600;margin:2px 0 4px;max-width:530px}   /* NARRATE5: wraps, never an ellipsis */
#narr.na .chs{background:#05070cf2;padding:7px 26px 8px;font:700 26px/1.25 Bahnschrift;color:#fff;width:574px}#narr.na .chs .k0,#narr.na .chs .k1{color:#fff;padding:0 6px;border-radius:3px;font-size:24px;letter-spacing:1px;vertical-align:0}#narr.na .chs .k0{background:#1d5fd6}#narr.na .chs .k1{background:#c8202c}
#narr.na .chs i{display:block;font-style:normal;color:#cfd6e6;font-size:24px;margin-top:2px}
#narr.na .npb,#narr.na .nay{flex:none}#narr.na .chs{flex:0 1 auto;min-height:0;overflow:hidden}#narr.na.t1 .chs{font-size:24px}#narr.na.t1 .npb b{font-size:31px}#narr.na.t1 .nay p{font-size:27px}#narr.na.t2 .chs{font-size:24px}#narr.na.t2 .npb b{font-size:28px}#narr.na.t2 .nay p{font-size:24px}#narr.na.t2 .nx{font-size:24px}#narr.na.t2 .ls,#narr.na.t2 .st{display:none}   /* NARRATE5: a 24 px floor - a long booth steps the headline and WHY down, never the chain under 24 */
#narr.na .chs .kd,#narr .kd{color:#8fe9ff;font-style:italic}
#narr.na.L .npb,#narr.na.L .chs{box-shadow:inset 8px 0 0 #2f7bff}#narr.na.R .npb,#narr.na.R .chs{box-shadow:inset -8px 0 0 #ff3b4a}#narr.na.L .nay{border-left-color:#2f7bff}#narr.na.R .nay{border-right-color:#ff3b4a}
#narr.na.mv{animation:nslide .15s ease-out}#narr.na.R{--sx:90px}@keyframes nslide{0%{transform:translateX(var(--sx,-90px));opacity:.35}100%{transform:none;opacity:1}}
#stage.narr-a #habits,#stage.narr-a #habits .hx,#stage.narr-a #habits .ph small{font-size:24px}   /* NARRATE4: t1 / t2 = the booth stepped down to fit; the chain gives way first */
#narr.na .st{display:flex;gap:8px;align-items:center;margin-top:8px;background:#b3121d;color:#fff;font:700 24px Bahnschrift;padding:4px 12px;border-radius:4px;text-transform:uppercase}#narr.na .st.am{background:#a86a00}
#narr.na .npb{background:linear-gradient(100deg,#ffd200,#ffb000);color:#111;clip-path:polygon(0 0,100% 0,95% 100%,0 100%);padding:8px 44px 10px 26px}#narr.na .npb .who{background:#111;color:#ffd200;margin-bottom:5px}

#narr.na .nay{background:linear-gradient(100deg,#0b1020f7,#0b1020ee);clip-path:polygon(0 0,100% 0,96% 100%,0 100%);padding:8px 38px 10px 26px;border-left:6px solid #3dd9ff;width:600px;margin-top:6px}#narr.na .nay li{font-size:26px}#narr.na .nay .who{background:#3dd9ff;color:#05070c}
#narr.na.R{left:auto;right:0;align-items:flex-end;--px:24px}#narr.na.R .npb{clip-path:polygon(5% 0,100% 0,100% 100%,0 100%);padding:8px 26px 10px 44px}#narr.na.R .nay{clip-path:polygon(4% 0,100% 0,100% 100%,0 100%);padding:8px 26px 10px 38px;border-left:0;border-right:6px solid #3dd9ff}#narr.na.R .chs{padding:7px 26px 8px 40px}
#narr.na.bell .npb b{font-size:40px}
/* NARRATE3 (critic round 2: "the right booth is jammed under IRON'S PICKS"): his picks sit on the edge away from the booth (look A hides the ringside line, so the left top is free) */
#stage.narr-a:has(#narr.na.R) #habits{right:auto;left:30px;text-align:left}
#narr .ch,#narr.na .chs{white-space:pre-line}#narr .kg{color:#8d99b3;font-weight:600}#narr.na .chs .kg{color:#c8ced9;background:none;padding:0;font-size:inherit;letter-spacing:0;vertical-align:0}
/* one voice (critic round 1): in look A the booth says why the lead moved, so the strip's end tile keeps only its numbers line */
#stage.narr-a .lend .le.me,#stage.narr-a .lend .le.he{display:none}#stage.narr-a #ringside{display:none}#stage.narr-b #ringside .rs,#stage.narr-c #ringside .rs{display:none}
/* look b: broadcast bar over the strip + analyst box right */
#narr.nb{left:30px;top:742px;width:1860px;height:0}#narr.nb .npb{display:flex;position:absolute;left:0;top:0;width:1230px;height:58px;background:linear-gradient(90deg,#05070cf2,#0b1020f0);border-top:4px solid #ffd200;align-items:center;gap:14px;padding:0 16px;box-shadow:0 -6px 24px #000a}
#narr.nb .npb b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fff}#narr.nb .npb .who{background:#ffd200;color:#111}#narr.nb .npb .ch{display:none}
#narr.nb .nay{display:block;position:absolute;left:1240px;top:-200px;width:620px;background:#0b1020f2;border-left:6px solid #3dd9ff;padding:10px 16px 12px}#narr.nb .nay .who{background:#3dd9ff;color:#05070c;margin-bottom:6px}
#narr.nb .nay:empty,#narr.nb .nay.none{display:none}
/* look c: the story rail, right */
#narr.nc{right:30px;top:322px;width:500px}#narr.nc .nhd{background:#05070cd9;padding:5px 12px;font:700 15px Bahnschrift;letter-spacing:3px;color:#e6ebf5;display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
#narr .nrows{display:none}#narr.nc .nrows{display:block}
#narr .nr{display:flex;align-items:center;gap:10px;background:#05070cd9;border-left:6px solid var(--c);margin-bottom:6px;padding:7px 12px;min-height:56px}
#narr .nr .n{font:italic 700 24px Bahnschrift;color:#9aa6bd;width:28px;flex:none}#narr .nr .th{display:flex;gap:3px;flex:none}#narr .nr .th img{width:44px;height:56px;object-fit:cover;border-radius:4px;border:2px solid var(--c)}
#narr .nr .t{flex:1;font:italic 700 20px/1.15 Bahnschrift;color:#fff}#narr .nr .ri{font-size:28px;display:flex;flex:none}
#narr .nr.top{flex-wrap:wrap;background:#0b1020f2;box-shadow:0 0 0 2px #ffd200,0 8px 24px #000c}#narr .nr.top .t{font-size:30px}#narr .nr .ch{flex-basis:100%;color:#e6ebf5}
#narr .nr .an{flex-basis:100%;margin-top:4px;font:700 26px/1.2 Bahnschrift;color:#ffe08a;border-top:1px solid #ffffff22;padding-top:6px;display:flex;gap:9px}#narr .nr .an svg{color:#3dd9ff;margin-top:3px}#narr .nr .nx{flex-basis:100%}
#narr .nr.old{opacity:.85}#narr .nr.bell{--c:#ffd200}#narr .nr.bell .t{font-size:30px}#narr .nr.bell li{font:700 20px/1.25 Bahnschrift;color:#fff;list-style:none}
/* HUDC1's CRIT! slab wins its side for its 0.8 s: the slabs / rail on that side step back (never while a result waits) */
#stage:has(#slab.r.go) #narr.nc,#stage:has(#slab.l.go) #narr.na.L,#stage:has(#slab.r.go) #narr.na.R{opacity:.12}
#over #nstory{margin:14px 0 4px;font:italic 600 22px/1.4 Bahnschrift;color:#e6ebf5;text-align:center;max-width:900px}#over #nstory b{color:#ffd200;font-style:italic}
`;
const SV = { mic: 'M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z', eye: 'M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  hit: 'M12 1l2.6 6.3L21 5l-3 6 5 3-6.5 1 1 7-5.5-4.5L6.5 22l1-7L1 14l5-3-3-6 6.4 2.3z', shield: 'M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z', bell: 'M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6V11a6 6 0 0 0-5-5.9V4a1 1 0 0 0-2 0v1.1A6 6 0 0 0 6 11v5l-2 2v1h16v-1z',
  spk: 'M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z', miss: 'M4 12h12M12 6l7 6-7 6', down: 'M12 3v14M5 11l7 7 7-7' };
const ico = (n, c) => `<svg viewBox="0 0 24 24"${c ? ` style="color:${c}"` : ''}><path ${n === 'miss' || n === 'down' ? 'fill="none" stroke="currentColor" stroke-width="3"' : 'fill="currentColor"'} d="${SV[n]}"/></svg>`;
const RICO = { kd: ['down', '#ff4d5a'], crit: ['hit', '#ffd200'], hurt: ['hit', '#ff4d5a'], hit: ['hit', '#5fe08e'], counter: ['hit', '#3dd9ff'], trade: ['hit', '#ffd200'], feint: ['eye', '#b98cff'], shield: ['shield', '#9aa6bd'], miss: ['miss', '#9aa6bd'], clinch: ['shield', '#cfd6e6'], card: ['bell', '#ffd200'], breath: ['miss', '#5a6478'] };
const wave = '<span class="wv">' + [0, 1, 2, 3, 4].map((i) => `<i style="animation-delay:${i * 0.09}s"></i>`).join('') + '</span>';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const mark = (s) => esc(s).replace(/\[\[([\dgd])\|([^\]]*)\]\]/g, (_, k, t) => `<span class="k${k}">${t}</span>`);

/* the booth on a page. root: the 1920x1080 stage; o: { look: 'a'|'b'|'c'|'0', artOf(id) -> picture url, me: the player (0) } */
export function booth(root, o) {
  const look = ['a', 'b', 'c'].includes(o.look) ? o.look : o.look === '0' ? '' : 'a', me = o.me == null ? 0 : o.me;
  if (!document.getElementById('narrcss')) { const st = document.createElement('style'); st.id = 'narrcss'; st.textContent = BOOTH_CSS; document.head.appendChild(st); }
  let el = null, com = null, N = null, acc = [], rows = [], live = null, story = null, on = localStorage.getItem('f4comm') !== 'off', have = null, q = [], cur = null, G = null, side = me;
  fetch('snd/voice/voice.json').then((r) => r.json()).then((j) => { have = new Set(Object.keys(j.have || {})); if (N) N.have = have; }).catch(() => { have = new Set(); if (N) N.have = have; });
  if (look) { el = document.createElement('div'); el.id = 'narr'; el.className = 'n' + look; root.appendChild(el); root.classList.add('narr-' + look);
    com = document.createElement('button'); com.id = 'ncom'; com.dataset.tip = 'The commentary voice: on or off. The words stay on screen either way.'; root.appendChild(com);
    const paint = () => { com.className = on ? '' : 'off'; com.innerHTML = `${ico('spk')} COMMENTARY <b>${on ? 'ON' : 'OFF'}</b>`; };
    com.onclick = () => { on = !on; localStorage.setItem('f4comm', on ? 'on' : 'off'); if (!on) { q = []; if (cur) cur.pause(); cur = null; el.classList.remove('talk'); } paint(); }; paint(); }
  /* THE VOICE: one line at a time; a big line cuts in, the rest wait (at most three waiting, the oldest dropped) */
  const playNext = () => { if (cur || !q.length || !on) return; const v = q.shift(), a = new Audio(v.file); a.volume = 0.85; cur = a; if (el) el.classList.add('talk');
    const end = () => { if (cur === a) { cur = null; if (el) el.classList.remove('talk'); setTimeout(playNext, 120); } }; a.onended = end; a.onerror = end; a.play().catch(end); };
  const speak = (vs, big) => { vs = (vs || []).filter(Boolean); if (!vs.length || !on || !look) return; if (big) { q = []; if (cur) { cur.pause(); cur = null; } } q.push(...vs); while (q.length > 3) q.shift(); playNext(); };
  const thumbs = (ids) => ids.slice(0, 3).map((id) => (o.artOf && o.artOf(id) ? `<img src="${o.artOf(id)}" alt="">` : '')).join('');
  const nx = (r) => (r.next || r.tag ? `<div class="nx">${esc(r.next || '')}${r.tag ? `<i>${esc(r.tag)}</i>` : ''}</div>` : '');
  const storyHTML = (r) => `<ol>${(r.story || []).map((l) => `<li class="${/^(Try|Keep going)/.test(l) ? 'tr' : ''}">${mark(l)}</li>`).join('')}</ol>`;
  const rowHTML = (r, top) => r.bell ? `<div class="nr bell${top ? ' top' : ' old'}"><span class="ri">${ico('bell', '#ffd200')}</span><span class="t">${mark(r.text)}</span>${top ? `<div class="an">${storyHTML(r)}</div>` : ''}</div>`
    : `<div class="nr${top ? ' top' : ' old'}" style="--c:${r.k === 0 ? '#3d8bff' : '#ff3b4a'}"${r.tip ? ` data-tip="${esc(r.tip)}"` : ''}><span class="n">${r.n}</span><span class="th">${thumbs(r.cards || [])}</span><span class="t">${mark(r.text)}</span><span class="ri">${ico(...(RICO[r.res] || RICO.hit))}</span>${top && r.chain ? `<div class="ch">${mark(r.chain)}</div>` : ''}${r.why && top ? `<div class="an">${ico('eye')}<span>${mark(r.why)}</span></div>` : ''}${top ? nx(r) : ''}</div>`;
  /* d: what to show now - { k (whose side), n, text, chain, why, next, tag, tip } or a bell { bell, k, text, story } */
  const stRow = (t) => (t ? `<div class="st${/TIRED|IN A ROW/.test(t) ? ' am' : ''}">${ico('hit')}<span>${esc(t)}</span></div>` : '');
  const draw = (d, popIt) => { if (!el || !d) return; const moved = d.k !== side; side = d.k; const pop = popIt ? ' pop' : '';   /* NARRATE5 (critic: the booth jumps sides every exchange): a side change slides the whole booth in 150 ms from its own edge; the edge colour says who acts */
    if (look === 'a' && moved) { el.classList.remove('mv'); void el.offsetWidth; el.classList.add('mv'); }
    if (look === 'a') { el.classList.toggle('L', side === me); el.classList.toggle('R', side !== me); el.classList.toggle('bell', !!d.bell); }
    const hd = `<div class="nhd"><span>${ico('mic')} RINGSIDE · ROUND ${N ? Math.min(N.round, (G && G.round) || N.round) : 1}</span>${wave}</div>`;
    const P = `<div class="npb${pop}"><span class="who">${ico(d.bell ? 'bell' : 'mic')}<span>${d.bell ? 'BELL' : look === 'b' ? 'LIVE' : 'PLAY-BY-PLAY'}${d.n && !d.bell ? ' · EXCHANGE ' + d.n : ''}</span></span>${look === 'b' ? wave : ''}${d.last && look === 'a' ? `<div class="ls">LAST: ${esc(d.last)}</div>` : ''}<b>${mark(d.text)}</b>${d.chain && look !== 'a' ? `<div class="ch">${mark(d.chain)}</div>` : ''}</div>`
      + (look === 'a' && (d.chain || d.total) ? `<div class="chs${pop}">${mark(d.chain || '')}${d.total ? `<i>${esc(d.total)}</i>` : ''}</div>` : '');
    const A = d.bell ? `<div class="nay${pop}"><span class="who">${ico('eye')}<span>ROUND STORY</span></span>${storyHTML(d)}</div>`
      : d.why ? `<div class="nay on${pop}"${d.tip ? ` data-tip="${esc(d.tip)}"` : ''}><span class="who">${ico('eye')}<span>WHY</span></span><p>${mark(d.why)}</p>${look === 'a' ? (d.next ? `<div class="nx">${esc(d.next)}</div>` : '') + stRow(d.tag) : nx(d)}</div>` : '<div class="nay none"></div>';
    const R = look === 'c' ? [live, ...rows].filter(Boolean).slice(0, 5).map((r, i) => rowHTML(r, i === 0)).join('') : '';
    el.innerHTML = (look === 'c' ? hd : '') + (look === 'c' ? '' : P + A) + `<div class="nrows">${R}</div>`;
    if (look === 'a') { el.classList.remove('t1', 't2'); const mx = parseFloat(getComputedStyle(el).maxHeight) || 1e9, need = () => [...el.children].reduce((s, c) => s + (c.classList.contains('chs') ? c.scrollHeight : c.offsetHeight) + (parseFloat(getComputedStyle(c).marginTop) || 0), 0); for (const c of ['t1', 't2']) if (need() > mx) el.classList.add(c); } };   /* NARRATE4 (critic: the WHY card's NEXT line and its badge were cut at the booth's bottom): a long booth steps its chain and words down a size, never cutting the WHY */
  const api = {
    look,
    get spoke() { return N ? N.spoke : []; },
    get side() { return side; },   /* look A: the side the booth is on (fight4.html puts the HITS / CRIT! words and the banners on the other) */
    /* a new bout: G from newGame; CARDS / TUNE from the rules */
    start(g, CARDS, TUNE) { G = g; N = newNarrator({ ids: g.f.map((f) => f.id), names: g.f.map((f) => f.n), me, CARDS, TUNE, have }); acc = []; rows = []; live = null; story = null; q = []; if (cur) cur.pause(); cur = null; side = me;
      const s = document.getElementById('nstory'); if (s) s.remove(); if (el) { el.innerHTML = ''; el.classList.remove('talk'); } },
    /* every log line AFTER its picture has played (fight4.html playNew) */
    line(e) { if (!N) return;
      if (e.round) { const r = onRound(N, e), d = { bell: 1, k: side, text: r.pbp.text, story: r.story };   /* the round story stays on the booth's side: the NEXT banner already took the other edge */ if (live) rows.unshift(live); rows.unshift(d); live = null; acc = []; draw(d, 1); speak([r.pbp.voice, r.pbp.voice2, r.an.voice], 1); return; }
      if (e.end) { story = fightStory(N, e); speak(story.voice, 1); return; }
      if (e.corner != null) return;
      if (e.start && !acc.length && live) { rows.unshift(live); live = null; }
      const fresh = !acc.length; acc.push(e); const b = onLine(N, e);
      /* NARRATE3 (critic round 1: the WHY and the round story were gone in 1.5 s): his opening step / answer does not redraw the booth - the last result or the round story stays while you choose, until the first punch (or a big beat) of the new exchange */
      if (b) speak([b.voice], b.big);
      if (e.lead == null) { const x = onPartial(N, acc);   /* NARRATE5: every line of the exchange (steps and answers too) - the chain grows as it plays */ live = { n: e.x, k: x.k, last: x.last, cards: acc.filter((l) => l.p).map((l) => l.id), res: x.icon, text: x.text, chain: x.chain }; draw(live, !!b); }
      if (e.lead != null) { const x = onExchange(N, acc); acc = []; live = { ...x.row, tip: x.an && x.an.tip ? x.an.tip : '' }; draw(live, 1); speak([x.pbp.voice, x.an && x.an.voice], 0); rows.unshift(live); live = null; while (rows.length > 6) rows.pop(); } },
    /* NARRATE5 (critic: the booth lagged 0.5-1 s into a new exchange, the round story stayed 13 s into round 2): the moment an exchange starts, before its first picture, the booth clears to a one-line LAST and who attacks */
    begin(e) { if (!N || !el || !e) return; const k = e.lk != null ? e.lk : e.v && e.v.lead != null ? e.v.lead : e.k != null ? e.k : side;
      draw({ n: e.x, k, last: N.last || '', text: `${tk(k, Who(N, k).toUpperCase())} ${vb(N, k, 'attack', 'attacks')}`, chain: '' }); },
    /* the end panel's story (fight4.html shows it under the result) */
    storyHTML() { return story ? `<div id="nstory">${story.lines.map((l, i) => (i === 0 ? `<b>${esc(l)}</b>` : esc(l))).join('<br>')}</div>` : ''; },
    stop() { q = []; if (cur) cur.pause(); cur = null; },
  };
  window.f4Narr = api;   /* tests read the voice record (repeats per round) */
  return api;
}
