/* TWO HOMES OF ONE THING (NARREXE1, S597): this file and scripts/rules/fight4/F4Narrate*.gd (the .exe) say the same words - change both the same day, re-dump (node proto/twohands/tools/narrate4_dump.mjs) and run tests/fight4_narrate_test.gd (0 differences). */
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
export const plain = (s) => String(s || '').replace(/\[\[[\dgdaq]\|([^\]]*)\]\]/g, '$1');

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
const resWord = (N, l) => (l.res === 'blocked' && /HIS GUARD BREAKS/.test(l.t || '') ? 'blocked, GUARD BROKEN' : land(l) ? `−${l.dmg}${l.res === 'crit' ? ' CRIT' : ''}` : l.res === 'slipped' ? (N.CARDS[l.id] && N.CARDS[l.id].line === 'hook' ? 'rolled' : 'slipped') : l.res === 'miss' ? 'missed' : l.res === 'checked' ? 'CHECKED' : l.res === 'jammed' ? 'JAMMED' : l.res);
/* the whole exchange as the strip shows it (NARRATE3, critic round 2: "build the chain from the same event list as the bottom
   strip"): every punch with its result, a feint (bit / no bite), a step, a tie-up and the punches that never came (STOPPED / NOT
   THROWN), in order, both men; an owner chip (YOU / IRON) where the owner changes. A unit never breaks across lines. */
const MVW = { in: 'Step in', back: 'Step back', circle: 'Circle out' };
const DEFN = /^\S+ (is caught stepping back|cannot tie him up|covers up)\b/;
const ANSW = (a) => (/^Trade/.test(a) ? 'Trade' : /^takes it/.test(a) ? 'No defence' : a);
/* NARRATE6 (critic: "Trade", "Press", "Trade 2nd", "Feint" never explained): each jargon word glossed once a fight, in grey, on
   the exchange where it first shows (the same exchange keeps it while the chain redraws) */
const GLOSS = { Trade: 'punches back instead of defending', Slip: 'dodges straight punches', Roll: 'ducks under hooks', 'Block high': 'covers the head', 'Block low': 'covers the body',
  Clinch: 'holds to stop the punches', 'No defence': 'takes it', 'Guard up': "the attacker's own block", Counter: 'a free punch after a miss', Press: 'one more punch while he is hurt',
  'Fires back': 'punches back in the middle of the combination', fake: 'a feint: shown, not thrown', CRIT: 'critical hit: extra damage', 'GUARD BROKEN': 'his block is gone for this combination', 'Tie-up': 'holds to stop the punches' };
const gl = (N, w) => { const g = (N.gl = N.gl || {}), x = N.round * 100 + N.ex; if (!GLOSS[w]) return ''; if (g[w] == null) g[w] = x; return g[w] === x ? ` [[q|(${GLOSS[w]})]]` : ''; };
const clinchK = (N, l) => { const k = N.names.indexOf(String(l.t || '').split(' ')[0]); return k >= 0 ? k : l.k != null ? l.k : 0; };
const TAGS = [[/ counters$/, 'Counter'], [/ presses$/, 'Press'], [/ fires back$/, 'Fires back']];   /* critic round 1 (NARRATE3): say a counter / press when it comes (two Uppercuts read as a copy error) */
export const unitsOf = (N, L) => { const u = [], C = N.CARDS, ld = L.find((l) => l.lead != null), tg = {};
  for (const l of L) {
    if (!l.p && !l.feint && !l.step && l.t) for (const [re, w] of TAGS) if (re.test(l.t)) { const k = l.k != null ? l.k : N.names.indexOf(l.t.split(' ')[0]); if (k >= 0) tg[k] = w; }
    if (l.p) { const rw = resWord(N, l); u.push([l.k, `${tg[l.k] ? tg[l.k] + ': ' : ''}${PN(l.id, C)} → ${rw}${tg[l.k] ? gl(N, tg[l.k]) : ''}${/CRIT$/.test(rw) ? gl(N, 'CRIT') : /GUARD BROKEN/.test(rw) ? gl(N, 'GUARD BROKEN') : ''}`]); delete tg[l.k]; }
    else if (l.feint && l.id && l.k != null) { const o = 1 - l.k, bit = l.bit || /empty air/.test(l.t || ''); u.push([l.k, `fake ${PN(l.id, C)} - ${o === N.me ? 'you' : N.names[o]} ${bit ? 'bit' : 'did not bite'}${gl(N, 'fake')}`]); }   /* critic: "FEINT bit" is jargon */
    else if (l.note && ANS.test(l.t || '')) { const m = ANS.exec(l.t), k = N.names.indexOf(m[1]); if (k >= 0) u.push([k, `defends: [[a|${ANSW(m[2])}]]${gl(N, ANSW(m[2]))}`, 1]); }   /* NARRATE5 (critic: the WHY named a slip the chain never showed): every defence picked, in its place */
    else if (l.combo && / his guard up$/.test(l.t || '') && l.lk != null) u.push([l.lk, `[[d|Guard up]]${gl(N, 'Guard up')}`]);   /* NARRATE5: the leader's GUARD card is a defence too */
    else if (l.note && DEFN.test(l.t || '')) { const k = N.names.indexOf(l.t.split(' ')[0]), m = DEFN.exec(l.t); if (k >= 0) u.push([k, `[[d|${m[1] === 'is caught stepping back' ? 'Step back - caught' : m[1] === 'cannot tie him up' ? 'Tie-up failed' : 'Cover up'}]]`]); }
    else if (l.clinch) u.push([clinchK(N, l), `Tie-up${gl(N, 'Tie-up')}`]);
    else if (l.step && l.k != null) u.push([l.k, l.step === 'circle' ? 'Circle out' : `${MVW[l.step] || 'Move'} to ${RANGE[Math.min(4, l.d)] || '?'}`]); }
  if (ld && ld.left && ld.left.length && ld.lk != null) for (const id of ld.left) u.push([ld.lk, `[[g|${PN(id, C)}: not thrown (${ld.ended === 'stopped' ? 'stopped' : 'combo cut'})]]`]);   /* the punches that never came: dim */
  return [...u.filter((x) => x[2]), ...u.filter((x) => !x[2])]; };   /* NARRATE6: the defence choice first, labelled ("IRON defends: TRADE") */
const chainOf = (N, L) => unitsOf(N, L).map(([k, s]) => tk(k, Who(N, k).toUpperCase()) + '\xa0' + s).join('\n');   /* NARRATE6 (critic: wrapped run-ons lost their owner): one unit a line, each with its man's chip (the booth hangs the wrap under the words) */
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
    'the critical hit': () => { const c = P.filter((l) => l.k === L && l.res === 'crit').sort((x, y) => (y.dmg || 0) - (x.dmg || 0))[0]; return c ? `${Ws(L)} ${pn(c)} crit` : `${Ws(L)} crit`; },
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
/* NARRATE6 (critic: "the NEXT line names an event, not the rule"): the lead rule the rules applied (core finish() why), in plain words */
const RULE = { 'the knockdown': 'a knockdown takes the lead', 'the critical hit': 'a crit takes the lead', 'made him miss and countered': 'make him miss and counter: the lead is yours',
  'he made him miss': 'make him miss and the lead is yours', 'the faster man after the break': 'after a tie-up the faster man leads', 'he broke the guard': 'break his guard and you keep the lead',
  'he hit air': 'punches that only hit air lose the lead', 'his jab won it': 'a jab that lands in the trade takes the lead', 'a missed heavy punch': 'miss a heavy punch and you lose the lead',
  'more of his punches landed than were stopped': 'land more than he stops and you keep the lead', 'more were stopped than landed': 'more stopped than landed: the lead goes over',
  'he landed more': 'the man who lands more leads', 'level: it changes hands': 'level: the lead changes hands', 'a clean punch landed': 'land clean and you keep the lead',
  'he threw nothing': 'throw nothing and you lose the lead', 'every punch was stopped': 'stop every punch and you take the lead', 'the trade landed': 'land your trade punch and you take the lead',
  'he keeps it': 'nothing decided it: the lead stays' };
export const ruleOf = (N, ld) => (!ld || ld.lead == null || (N.TUNE && N.TUNE.exch && ld.x >= N.TUNE.exch) ? '' : ld.why === 'he keeps it' && ld.ended === 'clinch' ? 'a tie-up ends it: the lead stays' : RULE[ld.why] || '');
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
  const byA = P.filter((l) => l.k === A && land(l)), byB = P.filter((l) => l.k === B && land(l)), dm = (l) => (l && l.dmg ? ` −${l.dmg}` : '');   /* NARRATE6: the headline freezes on the biggest punch, with its number */
  const big1 = (a) => a.slice().sort((x, y) => (y.dmg || 0) - (x.dmg || 0))[0], kd = L.find((l) => l.kd), crit = big1(P.filter((l) => l.res === 'crit')), hurt = P.find((l) => / is HURT/.test(l.t)), ctr = L.find((l) => / counters$/.test(l.t || ''));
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
  else if (crit) { kl = crit; kind = 'crit'; p = mk(crit.k, `${head(N, crit)} lands flush!${dm(crit)}`, 'pbp_crit', 'crit'); }
  else if (warn) { kind = 'warn'; p = mk(A, cap(warn.t.replace(nm[N.me], 'you')) + '.', /takes/.test(warn.t) ? 'pbp_deduct' : 'pbp_warn', 'card'); }
  else if (hurt) { kl = hurt; kind = 'land'; p = mk(hurt.k, `${head(N, hurt)} hurts ${who(N, 1 - hurt.k)}!${dm(hurt)}`, 'pbp_hurt', 'hurt'); }
  else if (ctr && byB.length) { kl = big1(byB); kind = 'counter'; p = mk(B, `${head(N, kl)} lands on the counter!${dm(kl)}`, 'pbp_counter', 'counter'); }
  else if (gb) { kl = gb; kind = byA.length || byB.length ? 'land' : 'block'; p = mk(gb.k, `${head(N, gb)} breaks ${whose(N, 1 - gb.k)} guard!`, 'pbp_guardbreak', 'shield'); if (kind === 'land') { kl = big1(byA.length ? byA : byB); p.text = `${head(N, gb)} breaks the guard - ${hp(N, kl)} lands!${dm(kl)}`; } }
  else if (feintBit && byA.length) { kl = big1(byA); kind = 'feint'; p = mk(A, `${tk(A, (Whose(N, A) + ' feint').toUpperCase())} works - ${hp(N, kl)} lands!${dm(kl)}`, 'pbp_feint_bit', 'feint'); }
  else if (stop && byB.length) { kl = byB[0]; kind = 'stop'; p = mk(B, `${head(N, kl)} stops ${whose(N, A)} combination!${dm(kl)}`, 'pbp_stopped', 'counter'); }
  else if (byA.length && byB.length) { kind = 'trade'; const f1 = P.filter(land)[0]; kl = f1; p = mk(f1.k, `${head(N, f1)} lands first in the trade!${dm(f1)}`, 'pbp_trade', 'trade'); }   /* NARRATE5: one subject a headline; NARRATE6: the WHY talks about the same punch */
  else if (cl) { const ck = Math.max(0, nm.indexOf(cl.t.split(' ')[0])); kind = 'clinch'; p = mk(ck, `${tk(ck, Who(N, ck).toUpperCase())} ${vb(N, ck, 'tie', 'ties')} ${who(N, 1 - ck)} up.`, 'pbp_clinch', 'clinch'); }
  else if (byA.length || byB.length) { const by = byA.length ? byA : byB, k = by[0].k; kl = big1(by); kind = 'land'; const body = by.every((l) => C[l.id] && C[l.id].zone === 'body'), jab = by.every((l) => C[l.id] && C[l.id].jab);
    p = mk(k, `${head(N, kl)} lands${C[kl.id] && C[kl.id].zone === 'legs' ? ' - his leg' : body && !/^Body/.test(PN(kl.id, C)) ? ' to the body' : ''}!${dm(kl)}${by.length > 1 ? ` (+${by.length - 1} more)` : ''}`, body ? 'pbp_body' : jab ? 'pbp_jab' : 'pbp_land', 'hit'); }
  else if (P.some((l) => l.k === A && l.res === 'checked')) { kl = P.find((l) => l.k === A && l.res === 'checked'); kind = 'block'; p = mk(A, `${head(N, kl)} is CHECKED - the kicker's own leg pays.`, 'pbp_block', 'shield'); }   /* KICKFIGHT1: kick words */
  else if (P.some((l) => l.k === A && l.res === 'jammed')) { kl = P.find((l) => l.k === A && l.res === 'jammed'); kind = 'miss'; p = mk(A, `${head(N, kl)} is JAMMED - too close to kick.`, 'pbp_miss', 'miss'); }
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
  const row = { n: L[0] ? L[0].x : N.ex + 1, k: A, total: p.total, cards: P.filter((l) => l.k === A).map((l) => l.id), res: p.icon, text: p.text, chain: p.chain, why: why.text, sub: why.sub || '', next, rule: ruleOf(N, ld), tag };
  N.rl.push(row); N.ex++; N.beatSpoke = 0; N.beat = null; N.last = plain(p.text);
  return { pbp: p, an: why, next, rule: row.rule, tag, row };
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
  'at full reach': (N, k, o, c) => [`${Whose(N, k)} ${c ? c.n : 'punch'} was thrown at full reach - a straight punch is best at the end of its range.`, null],
  'behind the jab': (N, k, o, c) => [`The jab set up ${whose(N, k)} ${c ? c.n : 'punch'} - a punch behind the jab crits more.`, null],
  'after the body punch': (N, k, o, c) => [`The body punch brought ${whose(N, o)} guard down - then ${whose(N, k)} ${c ? c.n : 'punch'} went upstairs.`, null],
};
const critParts = (t) => { const m = /crit \d+% \(([^)]*)\)/.exec(t || ''); return m ? m[1].split(', ').map((s) => { const x = /^([+-]?\d+) (.*)$/.exec(s); return x ? [x[2], +x[1]] : null; }).filter(Boolean) : []; };
const pctOf = (t, re) => { const m = re.exec(t || ''); return m ? +m[1] : null; };
/* the answer that did not fit the punch: a slip beats straight punches, a roll beats hooks, a block covers one zone */
const caught = (N, L, o) => L.some((l) => l.note && (l.t || '').startsWith(N.names[o] + ' is caught stepping back'));
const misfit = (N, c, a, o) => (/^Slip/.test(a) && c.line !== 'straight' ? [`${Who(N, o)} slipped - a slip only beats straight punches, and the ${c.n} is ${c.line === 'hook' ? 'a hook' : 'an uppercut'}.`, 'an_wrong_slip']
  : /^Roll/.test(a) && c.line === 'straight' ? [`${Who(N, o)} rolled - a roll only beats hooks, and the ${c.n} came straight.`, 'an_wrong_roll']
  : /^Block high/i.test(a) && c.zone === 'body' ? [`${Who(N, o)} blocked high - the ${c.n} went to the body.`, 'an_wrong_block']
  : /^Block low/i.test(a) && c.zone === 'head' ? [`${Who(N, o)} blocked low - the ${c.n} went upstairs.`, 'an_wrong_low'] : null);
/* NARRATE6 (critic: "the WHY often reports a dice roll instead of a reason"): cause first - what he chose + what it beats or loses to
   -> the result; the % goes to a grey second line (sub). When his picks explain it, the sub says the read and its answer. */
const ANSWERS_IT = [[/^Trade/, 'a feint or a body shot answers it'], [/^Slip/, 'hooks and uppercuts beat it'], [/^Roll/, 'straight punches and uppercuts beat it'], [/^Block high/i, 'body punches go under it'], [/^Block low/i, 'head punches go over it']];
const readOf = (N, o, a) => { if (o === N.me || !a) return ''; const h = N.ans[o].filter((x) => !/^takes it/.test(x)), n = h.filter((x) => x === a).length, w = ANSWERS_IT.find(([re]) => re.test(a));
  return w && h.length >= 4 && n * 2 >= h.length ? `${N.names[o]} has picked ${lc(a)} ${n} of ${h.length} - ${w[1]}.` : ''; };
const how = (d) => (d === 'roll' ? 'rolled' : d === 'slip' ? 'slipped' : 'blocked');
function analyst(N, X) {
  const nm = N.names, C = N.CARDS, T = N.TUNE, { kind, kl, A, B, L, P, ans, ld, kd } = X, c = kl && C[kl.id], S = (L.at(-1) || {}).s;
  const k = kl ? kl.k : A, o = 1 - k, a = ans[o] || '', tip = kl ? kl.t : '', R = (text, key = null, t = tip, sub = '') => ({ text, key, tip: t, sub });
  if (ld.lead != null) { N.streak[ld.lead] = ld.lead === ld.was ? N.streak[ld.lead] + 1 : 1; N.streak[1 - ld.lead] = 0; }
  if (kind === 'kd') return R(`${Whose(N, 1 - kd.k)} head was already hurt - a crit there puts a man down.`, 'an_kd_hurt', kd.t);
  if (kind === 'crit') { const top = critParts(kl.t).filter((x) => x[1] > 0 && x[0] !== c.n && !/^(Timing|his Chin)$/.test(x[0])).sort((x, y) => y[1] - x[1])[0];
    const cp = pctOf(kl.t, /crit (\d+)%/), ctip = `crit: ${(/crit \d+% \(([^)]*)\)/.exec(kl.t) || [])[1] || ''}`, csub = cp != null ? `Its crit chance was ${cp}%.` : '', mis = misfit(N, c, a, o);
    if (top && CRITWHY[top[0]]) { const [t, key] = CRITWHY[top[0]](N, k, o, c); return R(t, key, ctip, csub); }
    if (mis) return R(mis[0], mis[1], ctip, csub);
    const df = /(?:his|your) (block|slip|roll) (\d+)%: rolled \d+, it comes through/.exec(kl.t || ''), sbk = L.find((l) => l.step === 'back' && l.k === o);
    const thru = df && df[1] === 'block' && o === A ? `The ${c.n} got past ${whose(N, o)} raised guard - it stops ${df[2]}%, this one came through`
      : !df && !a && sbk ? `${Who(N, o)} stepped back to ${RANGE[Math.min(4, sbk.d)]} - the ${c.n} still reached`
      : df ? `${Who(N, o)} ${how(df[1])} - the right answer, it works ${df[2]}% of the time; this time the ${c.n} got through`
      : o === A ? `${Who(N, o)} ${vb(N, o, 'were', 'was')} punching - nothing covered the ${c.n}` : caught(N, L, o) ? `${Who(N, o)} ${vb(N, o, 'were', 'was')} caught stepping back - the ${c.n} came in clean`
      : !a || /^takes it/.test(a) ? `${Who(N, o)} picked no defence - the ${c.n} came in clean` : `The ${c.n} got through`;
    return R(`${thru}, and it crit.`, null, ctip, csub); }
  if (kind === 'feint') return R(`${Whose(N, A)} feint pulled ${whose(N, B)} defence - the real punch was free.`, 'an_feint', (X.feintBit || {}).t);
  if (kind === 'stop') { const cut = ld.left && ld.left[0] && C[ld.left[0]], rd = readOf(N, B, ans[B]);
    const firstIn = !P.some((l) => l.k === A && land(l) && P.indexOf(l) < P.indexOf(kl));
    if (cut && firstIn && SPD(c) > SPD(cut)) return R(`${Whose(N, B)} ${c.n} beat ${whose(N, A)} ${cut.n} - the faster punch goes first.`, 'an_trade', tip, rd || `Speed ${SPD(c)} against ${SPD(cut)}.`);
    if (cut && firstIn && SPD(c) === SPD(cut)) return R(`Same speed - a tie goes to the man who traded, and ${who(N, B)} did.`, 'an_trade', tip, rd || `Both speed ${SPD(c)}.`);
    return R(`${Who(N, B)} traded and ${whose(N, B)} ${c.n} landed - that ends the combination${cut ? ` (the ${cut.n} never came)` : ''}.`, 'an_trade', tip, rd); }
  if (kind === 'counter') { const m = P.find((l) => l.k === A && (l.res === 'slipped' || l.res === 'short')), rd = readOf(N, B, ans[B]);
    const bl = P.find((l) => l.k === A && l.res === 'blocked'), fh = L.find((l) => l.feint && /did not bite/.test(l.t));
    if (!m && fh) return R(`${Who(N, B)} did not bite on ${whose(N, A)} feint - ${whose(N, B)} ${c.n} was a free counter.`, 'an_counter', tip, rd);
    const cn = `${whose(N, B)} ${c.n}`; return R(m ? `${Who(N, B)} ${m.res === 'short' ? 'stepped back from' : C[m.id] && C[m.id].line === 'hook' ? 'rolled under' : 'slipped'} ${whose(N, A)} ${PN(m.id, C)} - ${cn} was a free counter.` : bl ? `${Who(N, B)} blocked ${whose(N, A)} ${PN(bl.id, C)}, then countered with ${cn}.` : `${Who(N, B)} countered into the opening with ${cn}.`, 'an_counter', tip, rd); }
  if (kind === 'land' || kind === 'trade') {
    const mis = misfit(N, c, a, o); if (mis) return R(mis[0], mis[1]);
    const h = N.ans[o], run = h.length >= 3 && h.slice(-3).every((x) => x === h.at(-1)) ? h.at(-1) : '';
    if (run && run === a && !/^(takes it|Trade)$/.test(run)) { N.bout.punished[o][run] = (N.bout.punished[o][run] || 0) + 1; return R(`${Who(N, o)} picked ${lc(run)} ${h.filter((x) => x === run).length} times - ${who(N, k)} ${vb(N, k, 'have', 'has')} read it.`, 'an_read', `${Whose(N, o)} answers so far: ${h.join(', ')}`); }
    const st = /his (block|slip|roll) (\d+)%: rolled (\d+), it comes through/.exec(kl.t || '');
    if (st && st[1] === 'block' && o === A) return R(`${Whose(N, k)} ${c.n} got past ${whose(N, o)} raised guard - it stops ${st[2]}%, this one was in the other ${100 - st[2]}%.`);
    if (st && st[1] === 'block') return R(`${Whose(N, k)} ${c.n} got past ${whose(N, o)} ${c.zone === 'body' ? 'low' : 'high'} block - it stops ${st[2]}% of ${c.zone === 'body' ? 'body' : 'head'} punches, this one was in the ${100 - st[2]}%.`);   /* critic: "it was in the right place" read as if the block won */
    if (st) return R(`${Who(N, o)} ${how(st[1])} - the right answer, it works ${st[2]}% of the time; the ${c.n} was in the other ${100 - st[2]}%.`);
    if (kind === 'trade' || a === 'Trade') return R(`Both threw at once - the faster punch lands first.`, 'an_trade', tip, readOf(N, o, a));
    if (caught(N, L, o)) return R(`${Who(N, o)} ${vb(N, o, 'were', 'was')} caught stepping back - the ${c.n} came in clean.`);
    { const sb = L.find((l) => l.step === 'back' && l.k === o); if (sb && !a) return R(`${Who(N, o)} stepped back to ${RANGE[Math.min(4, sb.d)]} - the ${c.n} still reached.`); }
    if (o === A && !a) return R(`${Who(N, o)} ${vb(N, o, 'were', 'was')} punching - nothing covered the ${c.n}.`);
    if (!a || /^takes it/.test(a)) return R(`${Who(N, o)} picked no defence - it came in clean.`);
    const lp = pctOf(kl.t, /under (\d+)%/); return R(`${Who(N, o)} picked ${lc(a)} - it does not cover the ${c.n}.`, null, tip, lp != null ? `It had ${lp}% to land.` : ''); }
  if (kind === 'slip') { const roll = c.line === 'hook', p = pctOf(kl.t, /his (?:slip|roll) (\d+)%/);
    return R(`${Who(N, B)} ${roll ? 'rolled' : 'slipped'} - a ${roll ? 'roll beats hooks' : 'slip beats straight punches'}, and ${whose(N, A)} ${c.n} is ${roll ? 'a hook' : 'straight'}.`, null, tip, readOf(N, B, ans[B]) || (p ? `It works ${p}% of the time.` : '')); }
  if (kind === 'block' && X.gb) return R(`${Whose(N, X.gb.k)} ${PN(X.gb.id, C)} hit the block so hard it broke ${whose(N, 1 - X.gb.k)} guard - heavy punches into a guard wear it down.`);
  if (kind === 'block') { const zs = [...new Set(P.filter((l) => l.k === A).map((l) => C[l.id].zone))], p = pctOf(kl.t, /his block (\d+)%/);
    return R(`${Who(N, B)} blocked ${zs.length === 1 && zs[0] === 'body' ? 'low' : 'high'} and ${whose(N, A)} punches went ${zs.length === 1 ? (zs[0] === 'body' ? 'to the body' : 'to the head') : 'where the gloves were'} - right into the block.`, null, tip, readOf(N, B, ans[B]) || (p ? `It stops ${p}% of each.` : '')); }
  if (kind === 'short') { const sb = L.find((l) => l.step === 'back' && l.k === o);
    return R(sb ? `${Who(N, o)} stepped back to ${RANGE[Math.min(4, sb.d)]} - the ${c.n} could not reach.` : `${RANGE[Math.min(4, kl.d)]} is too far for the ${c.n}.`); }
  if (kind === 'miss') { const sb = L.find((l) => l.step === 'back' && l.k === o); if (sb) return R(`${Who(N, o)} stepped back to ${RANGE[Math.min(4, sb.d)]} - the ${c.n} lost its reach and missed.`);
    if (S && T.tired != null && S[k][2] <= T.tired) return R(`${Who(N, k)} ${vb(N, k, 'are', 'is')} tired - tired punches land less.`, 'an_tired');
    if (c.line === 'straight' && kl.d === 1) return R(`Too close for a straight punch - it gets smothered.`);
    const hp = pctOf(kl.t, /over (\d+)%/), rg = RANGE[Math.min(4, kl.d)];
    if (hp != null && hp < 60) return R(`${rg} is a hard range for the ${c.n}.`, null, tip, `Only ${hp}% to land from there.`);
    const cause = /^Trade/.test(a) ? `${Who(N, o)} chose to trade - ${vb(N, o, 'you', 'he')} stood and punched back, and the ${c.n} just missed.` : !a || /^takes it/.test(a) ? `Nothing stopped it - the ${c.n} just missed.` : `The ${c.n} just missed.`;
    return R(cause, null, tip, `${hp != null ? `It lands ${hp}% from ${rg}: a miss is about 1 in ${Math.max(2, Math.round(100 / Math.max(1, 100 - hp)))}.` : ''}${k === N.me ? ' Keep throwing it.' : ''}`.trim()); }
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
import { BOOTH_CSS } from './narrate_css.js';   /* NARRATE6: the booth CSS lives in its own file (500-line rule) */
export { BOOTH_CSS };
const SV = { mic: 'M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z', eye: 'M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  hit: 'M12 1l2.6 6.3L21 5l-3 6 5 3-6.5 1 1 7-5.5-4.5L6.5 22l1-7L1 14l5-3-3-6 6.4 2.3z', shield: 'M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z', bell: 'M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6V11a6 6 0 0 0-5-5.9V4a1 1 0 0 0-2 0v1.1A6 6 0 0 0 6 11v5l-2 2v1h16v-1z',
  spk: 'M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z', miss: 'M4 12h12M12 6l7 6-7 6', down: 'M12 3v14M5 11l7 7 7-7' };
const ico = (n, c) => `<svg viewBox="0 0 24 24"${c ? ` style="color:${c}"` : ''}><path ${n === 'miss' || n === 'down' ? 'fill="none" stroke="currentColor" stroke-width="3"' : 'fill="currentColor"'} d="${SV[n]}"/></svg>`;
const RICO = { kd: ['down', '#ff4d5a'], crit: ['hit', '#ffd200'], hurt: ['hit', '#ff4d5a'], hit: ['hit', '#5fe08e'], counter: ['hit', '#3dd9ff'], trade: ['hit', '#ffd200'], feint: ['eye', '#b98cff'], shield: ['shield', '#9aa6bd'], miss: ['miss', '#9aa6bd'], clinch: ['shield', '#cfd6e6'], card: ['bell', '#ffd200'], breath: ['miss', '#5a6478'] };
const wave = '<span class="wv">' + [0, 1, 2, 3, 4].map((i) => `<i style="animation-delay:${i * 0.09}s"></i>`).join('') + '</span>';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const mark = (s) => esc(s).replace(/\[\[([\dgdaq])\|([^\]]*)\]\]/g, (_, k, t) => `<span class="k${k}">${t}</span>`);
const lines = (s) => String(s || '').split('\n').map((l) => `<div class="cl">${mark(l)}</div>`).join('');   /* NARRATE6: one chain unit a block, its wrap hung under the words */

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
    : `<div class="nr${top ? ' top' : ' old'}" style="--c:${r.k === 0 ? '#3d8bff' : '#ff3b4a'}"${r.tip ? ` data-tip="${esc(r.tip)}"` : ''}><span class="n">${r.n}</span><span class="th">${thumbs(r.cards || [])}</span><span class="t">${mark(r.text)}</span><span class="ri">${ico(...(RICO[r.res] || RICO.hit))}</span>${top && r.chain ? `<div class="ch">${lines(r.chain)}</div>` : ''}${r.why && top ? `<div class="an">${ico('eye')}<span>${mark(r.why)}</span></div>` : ''}${top ? nx(r) : ''}</div>`;
  /* NARRATE6 (critic: "the WHY card sits right on the range buttons"): the booth ends 24 px above whatever tray / strip is up under
     it (read from the page, so a moved tray moves the limit), and steps its sizes t1..t4 (floor 22) until it fits; with the hand up
     the WHY keeps 3 lines */
  const TRAY = ['range', 'coming', 'q', 'cards', 'last', 'gobox'];
  const need = () => [...el.children].reduce((s, c) => s + (c.classList.contains('chs') ? c.scrollHeight : c.offsetHeight) + (parseFloat(getComputedStyle(c).marginTop) || 0), 0);
  const fit = () => { if (!el || look !== 'a') return; const st = root.getBoundingClientRect(), sc = st.width / 1920 || 1, x0 = side === me ? 32 : 1248, x1 = x0 + 640; let lim = 1080 - 24;
    for (const id of TRAY) { const x = document.getElementById(id); if (!x || !x.offsetParent || (!x.textContent.trim() && !x.querySelector('img,button'))) continue;
      for (const y of [x, ...x.querySelectorAll('*')]) { const r = y.getBoundingClientRect(); if (!r.height || !r.width) continue;   /* the cards stand taller than their row: read every box in the tray */
        const a = (r.left - st.left) / sc, b = (r.right - st.left) / sc; if (b < x0 || a > x1) continue; const t = (r.top - st.top) / sc - 24; if (t < lim) { lim = t; el.dataset.lim = id + ':' + (y.id || y.className || y.tagName) + ':' + Math.round(t + 24); } } }
    el.style.maxHeight = Math.max(240, lim - 244) + 'px'; el.classList.toggle('hand', !root.classList.contains('playing') && !root.classList.contains('done'));
    el.classList.remove('t1', 't2', 't3', 't4', 't5'); const mx = Math.max(240, lim - 244); for (const c of ['t1', 't2', 't3', 't4', 't5']) if (need() > mx) el.classList.add(c); };
  let fitQ = 0; const refit = () => { if (fitQ) return; fitQ = requestAnimationFrame(() => { fitQ = 0; fit(); setTimeout(fit, 320); }); };   /* the hand is drawn after the stage class changes, and its cards slide in */
  if (look === 'a') { const mo = new MutationObserver(() => { fit(); refit(); });   /* at once (before the frame is drawn), then again after the cards slide in */ mo.observe(root, { attributes: true, attributeFilter: ['class'] }); for (const id of ['ans', 'coming']) { const x = document.getElementById(id); if (x) mo.observe(x, { childList: true, subtree: true }); } }
  let pendB = false, take = '';   /* pendB: an exchange began on a corner / bell line - the booth waits for its first real line; take: the round's one takeaway */
  /* d: what to show now - { k (whose side), n, text, chain, why, next, tag, tip } or a bell { bell, k, text, story } */
  /* NARRATE6: NEXT = who attacks + the lead rule; the punch that decided it in grey under it */
  const nxA = (d) => { if (!d.next) return ''; const i = d.next.indexOf(' - '), who0 = i < 0 ? d.next : d.next.slice(0, i), why0 = i < 0 ? '' : d.next.slice(i + 3);
    return `<div class="nx"><b>${esc(who0)}</b>${d.rule ? ' - ' + esc(d.rule) : ''}${why0 ? `<span class="nw">${esc(cap(why0))}</span>` : ''}</div>`; };
  const stRow = (t) => (t ? `<div class="st${/TIRED|IN A ROW/.test(t) ? ' am' : ''}">${ico('hit')}<span>${esc(t)}</span></div>` : '');
  const draw = (d, popIt) => { if (!el || !d) return; const moved = d.k !== side; side = d.k; const pop = popIt ? ' pop' : '';   /* NARRATE5 (critic: the booth jumps sides every exchange): a side change slides the whole booth in 150 ms from its own edge; the edge colour says who acts */
    if (look === 'a' && moved) { el.classList.remove('mv'); void el.offsetWidth; el.classList.add('mv'); }
    if (look === 'a') { el.classList.toggle('L', side === me); el.classList.toggle('R', side !== me); el.classList.toggle('bell', !!d.bell); }
    const hd = `<div class="nhd"><span>${ico('mic')} RINGSIDE · ROUND ${N ? Math.min(N.round, (G && G.round) || N.round) : 1}</span>${wave}</div>`;
    const P = `<div class="npb${pop}"><span class="who">${ico(d.bell ? 'bell' : 'mic')}<span>${d.bell ? 'BELL' : look === 'b' ? 'LIVE' : 'PLAY-BY-PLAY'}${d.n && !d.bell ? ' · EXCHANGE ' + d.n : ''}</span></span>${look === 'b' ? wave : ''}${d.last && look === 'a' ? `<div class="ls">LAST: ${esc(d.last)}</div>` : ''}<b>${mark(d.text)}</b>${d.chain && look !== 'a' ? `<div class="ch">${lines(d.chain)}</div>` : ''}</div>`
      + (look === 'a' && (d.chain || d.total) ? `<div class="chs${pop}">${lines(d.chain || '')}${d.total ? `<i>${esc(d.total)}</i>` : ''}</div>` : '');
    const A = d.bell ? `<div class="nay${pop}"><span class="who">${ico('eye')}<span>ROUND STORY</span></span>${storyHTML(d)}</div>`
      : d.why ? `<div class="nay on${pop}"${d.tip ? ` data-tip="${esc(d.tip)}"` : ''}><span class="who">${ico('eye')}<span>WHY</span></span><p>${mark(d.why)}</p>${d.sub && look === 'a' ? `<small class="pc">${esc(d.sub)}</small>` : ''}${look === 'a' ? nxA(d) + stRow(d.tag) : nx(d)}</div>` : '<div class="nay none"></div>';
    const R = look === 'c' ? [live, ...rows].filter(Boolean).slice(0, 5).map((r, i) => rowHTML(r, i === 0)).join('') : '';
    el.innerHTML = (look === 'c' ? hd : '') + (look === 'c' ? '' : P + A) + `<div class="nrows">${R}</div>`;
    fit(); };
  const api = {
    look,
    get spoke() { return N ? N.spoke : []; },
    get side() { return side; },   /* look A: the side the booth is on (fight4.html puts the HITS / CRIT! words and the banners on the other) */
    /* a new bout: G from newGame; CARDS / TUNE from the rules */
    start(g, CARDS, TUNE) { G = g; pendB = false; take = ''; N = newNarrator({ ids: g.f.map((f) => f.id), names: g.f.map((f) => f.n), me, CARDS, TUNE, have }); acc = []; rows = []; live = null; story = null; q = []; if (cur) cur.pause(); cur = null; side = me;
      const s = document.getElementById('nstory'); if (s) s.remove(); if (el) { el.innerHTML = ''; el.classList.remove('talk'); } },
    /* every log line AFTER its picture has played (fight4.html playNew) */
    line(e) { if (!N) return;
      if (e.round) { const r = onRound(N, e), d = { bell: 1, k: side, text: r.pbp.text, story: r.story }; take = plain(r.adv || r.an.text);   /* the round story stays on the booth's side: the NEXT banner already took the other edge */ if (live) rows.unshift(live); rows.unshift(d); live = null; acc = []; draw(d, 1); speak([r.pbp.voice, r.pbp.voice2, r.an.voice], 1); return; }
      if (e.end) { story = fightStory(N, e); speak(story.voice, 1); return; }
      if (e.corner != null) return;
      if (pendB && e.lead == null) { pendB = false; api.begin(e); }   /* NARRATE6: the exchange that began on the corner line opens here */
      if (e.start && !acc.length && live) { rows.unshift(live); live = null; }
      const fresh = !acc.length; acc.push(e); const b = onLine(N, e);
      /* NARRATE3 (critic round 1: the WHY and the round story were gone in 1.5 s): his opening step / answer does not redraw the booth - the last result or the round story stays while you choose, until the first punch (or a big beat) of the new exchange */
      if (b) speak([b.voice], b.big);
      if (e.lead == null) { const x = onPartial(N, acc);   /* NARRATE5: every line of the exchange (steps and answers too) - the chain grows as it plays */ live = { n: e.x, k: x.k, last: x.last, cards: acc.filter((l) => l.p).map((l) => l.id), res: x.icon, text: x.text, chain: x.chain }; draw(live, !!b); }
      if (e.lead != null) { const x = onExchange(N, acc); acc = []; live = { ...x.row, tip: x.an && x.an.tip ? x.an.tip : '' }; draw(live, 1); speak([x.pbp.voice, x.an && x.an.voice], 0); rows.unshift(live); live = null; while (rows.length > 6) rows.pop(); } },
    /* NARRATE5 (critic: the booth lagged 0.5-1 s into a new exchange, the round story stayed 13 s into round 2): the moment an exchange starts, before its first picture, the booth clears to a one-line LAST and who attacks */
    begin(e) { if (!N || !el || !e) return; if (e.corner != null || e.round || e.end) { pendB = true; return; }   /* NARRATE6 (critic: a round-2 slab over the corner stool, the round story gone in 4.5 s): a corner line never opens the next exchange's booth */
      const k = e.lk != null ? e.lk : e.v && e.v.lead != null ? e.v.lead : e.k != null ? e.k : side;
      draw({ n: e.x, k, last: N.last || '', text: `${tk(k, Who(N, k).toUpperCase())} ${vb(N, k, 'attack', 'attacks')}`, chain: '' }); },
    /* NARRATE6: the round's one takeaway for the corner screen (its Try / Keep line, or why the round went that way) */
    takeaway() { return take; },
    /* the end panel's story (fight4.html shows it under the result) */
    storyHTML() { return story ? `<div id="nstory">${story.lines.map((l, i) => (i === 0 ? `<b>${esc(l)}</b>` : esc(l))).join('<br>')}</div>` : ''; },
    stop() { q = []; if (cur) cur.pause(); cur = null; },
  };
  window.f4Narr = api;   /* tests read the voice record (repeats per round) */
  return api;
}
