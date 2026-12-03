/* narrate4.js (NARRATE1, S597) - the fight's narrator: a play-by-play line (what happened, big, timed to the picture) and an
   analyst line (WHY, from the rules' own reasons: the crit's parts, the answer he keeps picking, hurt / tired, the read), a
   round story at each bell and a fight story at the end. Owner S597: "i want you to improve the narration of what is
   happeniong the strip is too small and yo do not have narrator maybe you can come up with some smart design".
   It READS the same log lines the strip reads (core/fight4_rules.mjs say(): p, res, dmg, kd, lead + why, round, end, feint,
   clinch, note) and writes nothing back. Nothing is invented: every line is bound to a field or a word of the rules' own
   text. The voice says the generic line (BANK); the caption carries the names and the punch.
   Voice rules (SOUND_BENCHMARK_S385: repeats are what reviewers punish): no voice file plays twice in a round - when a key's
   variants are used up it stays silent; the analyst speaks only when he has a reason, and not two exchanges running unless
   it is a big moment; a knockdown or a crit speaks on its own beat. */

/* THE CAST - two voices, never real commentators (Ludo speech presets; change by ear on the sound board). */
export const CAST = {
  pbp: { voice: 'Eric', delivery: 'live boxing commentator, excited, fast' },
  an: { voice: 'George', delivery: 'boxing analyst, calm, knowing' },
};

/* THE BANK: key -> spoken variants. pbp_* = play-by-play, an_* = analyst, nm_<kind>_<fighter id> = a line with a name. */
export const BANK = {
  pbp_kd: ['Down he goes!', "He's down! He's on the canvas!", 'Knockdown! What a shot!', 'Down! The referee is counting!'],
  pbp_crit: ['Oh, flush!', 'What a shot, right on the button!', 'Huge punch! He felt that one!', 'Bang! Clean as you like!'],
  pbp_hurt: ["He's hurt!", "He's in trouble now!", 'His legs have gone!'],
  pbp_counter: ['Countered!', 'Caught him coming in!', 'Beautiful counter!'],
  pbp_feint_bit: ['He bit on the feint!', 'Sold the fake, and he bought it!', 'Feint, and he jumped at it!'],
  pbp_feint_held: ["He didn't buy the feint.", 'Not biting on that one.'],
  pbp_trade: ['They trade!', 'Both men let them go!', 'He fires straight back!'],
  pbp_stopped: ['Stops the combination dead!', 'Cut him off in the middle of it!'],
  pbp_clinch: ['Ties him up.', 'Into the clinch.', 'Holding on now.'],
  pbp_warn: ['The referee warns him for holding.', 'Referee steps in, a warning there.'],
  pbp_deduct: ['And the referee takes a point!'],
  pbp_guardbreak: ['The guard breaks!', 'Smashed right through the guard!'],
  pbp_body: ['Digs to the body.', 'Downstairs, good shot.', 'Right into the ribs.'],
  pbp_jab: ['Snaps the jab.', 'Pops the jab home.', 'Jab lands.'],
  pbp_land: ['That one lands.', 'Good shot.', 'Lands it clean.', 'Snaps the head back.'],
  pbp_slip: ['Slipped it!', 'Makes him miss!', 'Nothing but air!'],
  pbp_block: ['All on the gloves.', 'Blocked, tight guard.', 'Takes it on the arms.'],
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
  an_wrong_slip: ['A slip only beats straight punches.', "He slipped, but that one doesn't come straight."],
  an_wrong_roll: ['A roll beats hooks. That was straight down the middle.', 'He rolled under nothing. The straight punch found him.'],
  an_wrong_block: ['He covered the head, and it went to the body.', 'Guard up top, punch downstairs.'],
  an_wrong_low: ['He covered the body, and it went upstairs.', 'Guard down low, and it came over the top.'],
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

const PN = (id, CARDS) => (CARDS[id] ? CARDS[id].n : id);
const lc = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const ANS = /^(\S+) answers: (.*)$/;
const land = (l) => l.res === 'hit' || l.res === 'crit';

/* a narrator for one bout. o: { ids: pool ids (for the name lines), names, CARDS, TUNE, have: Set of voice keys with files } */
export function newNarrator(o) {
  return { ids: o.ids || ['', ''], names: o.names, CARDS: o.CARDS, TUNE: o.TUNE || {}, have: o.have || null,
    used: {}, round: 1, lastAn: -9, ex: 0, ans: [[], []], streak: [0, 0], tired: [0, 0], bodySeen: [0, 0], beatSpoke: 0, spoke: [],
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

/* ONE LINE as it plays: only the big beats speak at once (the picture is on screen). Returns { text, voice, icon } or null. */
export function onLine(N, e) {
  const nm = N.names; let r = null;
  if (e.kd) r = { text: `${nm[e.k]} drops ${nm[1 - e.k]}!`, key: nameKey(N, 'kd', e.k) || 'pbp_kd', icon: 'kd', big: 1 };
  else if (e.p && e.res === 'crit') r = { text: `${PN(e.id, N.CARDS)} - flush!`, key: 'pbp_crit', icon: 'crit', big: 1 };
  else if (e.p && /HIS GUARD BREAKS/.test(e.t)) r = { text: 'The guard breaks!', key: 'pbp_guardbreak', icon: 'shield' };
  else if (e.feint && /goes on empty air/.test(e.t)) r = { text: `${nm[1 - e.k]} bites on the feint!`, key: 'pbp_feint_bit', icon: 'feint' };
  if (!r) return null;
  if (r.big || !N.beatSpoke) { const v = say(N, r.key) || (r.key.startsWith('nm_') ? say(N, 'pbp_kd') : null); if (v) N.beatSpoke = 1; r.voice = v; }
  return r;
}

/* THE EXCHANGE, at its lead line: { pbp: { text, voice, icon }, an: { text, tip, voice } | null, row }. L: its lines in order. */
export function onExchange(N, L) {
  const nm = N.names, C = N.CARDS, P = L.filter((l) => l.p), ld = L.find((l) => l.lead != null) || {}, A = ld.lk != null ? ld.lk : P.length ? P[0].k : 0, B = 1 - A;
  const byA = P.filter((l) => l.k === A && land(l)), byB = P.filter((l) => l.k === B && land(l));
  const kd = L.find((l) => l.kd), crit = P.find((l) => l.res === 'crit'), hurt = P.find((l) => / is HURT/.test(l.t)), ctr = L.find((l) => / counters$/.test(l.t || ''));
  const feintBit = L.find((l) => l.feint && /empty air/.test(l.t)), feintHeld = L.find((l) => l.feint && /did not bite/.test(l.t));
  const cl = L.find((l) => l.clinch), warn = L.find((l) => /the referee (warns|takes)/.test(l.t || '')), gb = P.find((l) => /HIS GUARD BREAKS/.test(l.t)), stop = L.find((l) => /^it stops/.test(l.t || ''));
  const ans = {}; for (const l of L) { const m = ANS.exec(l.t || ''); if (m) { const k = nm.indexOf(m[1]); if (k >= 0) ans[k] = m[2].replace(/^Trade, .*/, 'Trade'); } }
  const pn = (l) => PN(l.id, C), list = (a) => a.map(pn).join(', ');
  for (const l of P) if (land(l)) N.bout.landed[l.k]++; for (const l of P) if (l.res === 'crit') N.bout.crits[l.k]++;
  if (kd) N.bout.kd.push({ r: kd.r, k: kd.k, by: crit ? pn(crit) : '' });
  for (const k of [0, 1]) if (ans[k]) { N.ans[k].push(ans[k]); N.bout.ans[k][ans[k]] = (N.bout.ans[k][ans[k]] || 0) + 1; }
  /* PLAY-BY-PLAY: the biggest thing first */
  let p;
  if (kd) p = { text: `${nm[kd.k]} drops ${nm[1 - kd.k]}${crit ? ` with the ${pn(crit)}` : ''}!`, key: nameKey(N, 'kd', kd.k) || 'pbp_kd', icon: 'kd' };
  else if (crit) p = { text: `${pn(crit)} - flush! ${nm[1 - crit.k]} felt that.`, key: 'pbp_crit', icon: 'crit' };
  else if (warn) p = { text: warn.t.charAt(0).toUpperCase() + warn.t.slice(1) + '.', key: /takes/.test(warn.t) ? 'pbp_deduct' : 'pbp_warn', icon: 'card' };
  else if (hurt) p = { text: `${nm[hurt.k]} hurts him with the ${pn(hurt)}!`, key: 'pbp_hurt', icon: 'hurt' };
  else if (ctr && byB.length) p = { text: `${nm[B]} counters - ${list(byB)}!`, key: 'pbp_counter', icon: 'counter' };
  else if (gb) p = { text: `${nm[gb.k]} smashes through the guard!`, key: 'pbp_guardbreak', icon: 'shield' };
  else if (feintBit && byA.length) p = { text: `${nm[A]} sells the feint - ${list(byA)} lands!`, key: 'pbp_feint_bit', icon: 'feint' };
  else if (stop) p = { text: `${nm[B]} stops the combination${byB.length ? ` with the ${pn(byB[0])}` : ''}!`, key: 'pbp_stopped', icon: 'counter' };
  else if (byA.length && byB.length) p = { text: `They trade - ${list(byA)} for ${nm[A]}, ${list(byB)} for ${nm[B]}.`, key: 'pbp_trade', icon: 'trade' };
  else if (cl) p = { text: `${cl.t.split(' ')[0]} ties him up.`, key: 'pbp_clinch', icon: 'clinch' };
  else if (byA.length) { const body = byA.every((l) => C[l.id] && C[l.id].zone === 'body'), jab = byA.every((l) => C[l.id] && C[l.id].jab);
    p = { text: byA.length > 1 ? `${list(byA)} - ${byA.length === 2 ? 'both' : 'all'} land!` : `${pn(byA[0])} lands${body && !/^Body/.test(pn(byA[0])) ? ' to the body' : ''}.`, key: body ? 'pbp_body' : jab ? 'pbp_jab' : 'pbp_land', icon: 'hit' }; }
  else if (P.some((l) => l.k === A && l.res === 'slipped')) p = { text: `${nm[B]} slips the ${pn(P.find((l) => l.res === 'slipped'))}!`, key: 'pbp_slip', icon: 'miss' };
  else if (P.length && P.filter((l) => l.k === A).every((l) => l.res === 'blocked')) p = { text: `${nm[B]} blocks it all.`, key: 'pbp_block', icon: 'shield' };
  else if (feintHeld && !P.length) p = { text: `${nm[B]} does not buy the feint.`, key: 'pbp_feint_held', icon: 'feint' };
  else if (P.length) p = { text: `${nm[A]} throws - nothing clean.`, key: 'pbp_miss', icon: 'miss' };
  else p = { text: `${nm[A]} takes a breath.`, key: 'pbp_breath', icon: 'breath' };
  if (ld.lead != null && ld.was != null && ld.lead !== ld.was && !kd) p.text += ` ${nm[ld.lead]} leads now.`;
  /* ANALYST: why, from the rules' own words; tip = the numbers for the hover */
  const why = analyst(N, { L, P, A, B, kd, crit, hurt, feintBit, ans, ld, byA });
  const big = !!(kd || crit || hurt);
  p.voice = N.beatSpoke ? null : say(N, p.key);   /* the knockdown / crit spoke on its own beat already */
  if (why && (big || N.ex - N.lastAn >= 2)) { why.voice = say(N, why.key); if (why.voice) N.lastAn = N.ex; }
  const row = { n: L[0] ? L[0].x : N.ex + 1, k: A, cards: P.filter((l) => l.k === A).map((l) => l.id), res: p.icon, text: p.text, why: why ? why.text : '' };
  N.rl.push(row); N.ex++; N.beatSpoke = 0;
  return { pbp: p, an: why, row };
}

function analyst(N, X) {
  const nm = N.names, C = N.CARDS, T = N.TUNE, { L, P, A, B, kd, crit, hurt, feintBit, ans, ld, byA } = X;
  const parts = (l) => { const m = /crit \d+% \(([^)]*)\)/.exec(l.t); return m ? m[1] : ''; };
  const S = (L.at(-1) || {}).s;
  if (ld.lead != null) { N.streak[ld.lead] = ld.lead === ld.was ? N.streak[ld.lead] + 1 : 1; N.streak[1 - ld.lead] = 0; }
  if (kd && /hurt head/.test(kd.t)) return { key: 'an_kd_hurt', text: 'A crit on a hurt head - that is what puts a man down.', tip: kd.t };
  if (crit && /\+\d+ counter/.test(crit.t)) return { key: 'an_counter', text: `${nm[crit.k]} waited and countered - a counter crits more.`, tip: `crit: ${parts(crit)}` };
  if (crit && /he is punching/.test(crit.t)) return { key: 'an_trade_crit', text: `${nm[1 - crit.k]} was hit while throwing - that lands harder.`, tip: `crit: ${parts(crit)}` };
  if (feintBit && byA.length) return { key: 'an_feint', text: `The feint pulled ${nm[B]}'s defence early - the real punch found him.`, tip: feintBit.t };
  /* the answer that did not fit the punch (a slip beats straight punches, a roll beats hooks, a block covers one zone) */
  const a = ans[B] || '', hitA = byA[0];
  if (hitA && C[hitA.id]) { const c = C[hitA.id];
    if (/^Slip/.test(a) && c.line !== 'straight') return { key: 'an_wrong_slip', text: `A slip beats straight punches only - the ${c.n} is not one.`, tip: hitA.t };
    if (/^Roll/.test(a) && c.line === 'straight') return { key: 'an_wrong_roll', text: `A roll beats hooks - the ${c.n} came straight down the middle.`, tip: hitA.t };
    if (/^Block high/i.test(a) && c.zone === 'body') return { key: 'an_wrong_block', text: `${nm[B]} covered the head - the ${c.n} went to the body.`, tip: hitA.t };
    if (/^Block low/i.test(a) && c.zone === 'head') return { key: 'an_wrong_low', text: `${nm[B]} covered the body - the ${c.n} went upstairs.`, tip: hitA.t }; }
  /* the habit: the same answer three times running, and it was punished */
  const h = N.ans[B], run = h.length >= 3 && h.slice(-3).every((x) => x === h.at(-1)) ? h.at(-1) : '';
  if (run && byA.length) { N.bout.punished[B][run] = (N.bout.punished[B][run] || 0) + 1; return { key: 'an_read', text: `${nm[B]} picks ${lc(run)} again - ${h.filter((x) => x === run).length} times now. ${nm[A]} has read it.`, tip: `${nm[B]}'s answers so far: ${h.join(', ')}` }; }
  if (hurt) return { key: 'an_hurt', text: `${nm[1 - hurt.k]} is hurt - a crit on him now can put him down.`, tip: hurt.t };
  if (S && T.tired != null) { for (const k of [A, B]) if (S[k][2] <= T.tired && !N.tired[k]) { N.tired[k] = 1; return { key: 'an_tired', text: `${nm[k]} is tired now - his punches land less.`, tip: `stamina ${S[k][2]} (tired at ${T.tired})` }; }
    }
  if (ld.why === 'every punch was stopped') return { key: 'an_guard', text: `Nothing got through ${nm[B]}'s guard.`, tip: P.map((l) => l.t).join(' / ') };
  if (ld.why === 'the trade landed') return { key: 'an_trade', text: 'The quicker punch wins the trade.', tip: ld.t };
  if (!N.bodySeen[B] && byA.some((l) => /body is HURT/.test(l.t))) { N.bodySeen[B] = 1; return { key: 'an_body', text: `The body work has added up - ${nm[B]}'s body is hurt.`, tip: '' }; }
  if (ld.lead != null && N.streak[ld.lead] === 3) return { key: 'an_dictate', text: `${nm[ld.lead]} has led three exchanges running - he is dictating.`, tip: '' };
  return null;
}

/* AT THE BELL: two lines - who won it, and why (from the round's own numbers). e: the END OF ROUND line. */
export function onRound(N, e) {
  const nm = N.names, m = /END OF ROUND (\d+): (?:level 10-10|(\S+) 10-(\d))(?: \(([a-z ]+) (\d+) v (\d+)\))?/.exec(e.t) || [], w = m[2] ? nm.indexOf(m[2]) : -1;
  const kds = N.bout.kd.filter((k) => k.r === N.round), R = N.round, hi = m[5] != null ? Math.max(+m[5], +m[6]) : 0, lo = m[5] != null ? Math.min(+m[5], +m[6]) : 0;
  let why;
  if (w < 0) why = { key: 'an_round_close', text: 'Level round - nothing in it.' };
  else if (kds.some((k) => k.k === w)) why = { key: 'an_round_kd', text: `The knockdown won it${kds.find((k) => k.k === w).by ? ` - the ${kds.find((k) => k.k === w).by}` : ''}.` };
  else if (m[5] != null && hi - lo >= 8) why = { key: 'an_round_power', text: `The heavier work won it - ${m[4]} ${hi} to ${lo}.` };
  else if (m[5] != null) why = { key: 'an_round_volume', text: `${nm[w]} edged it - ${m[4]} ${hi} to ${lo}.` };
  else why = { key: 'an_round_close', text: 'Close round.' };
  const pbp = { text: w < 0 ? `Round ${R}: level, 10-10` : `Round ${R} to ${nm[w]}, 10-${m[3]}`, voice: say(N, 'pbp_bell') };
  pbp.voice2 = w >= 0 ? say(N, nameKey(N, 'round', w)) : null; why.voice = say(N, why.key);
  N.round++; N.used = {}; N.rl = []; N.ex = 0; N.lastAn = -9; N.tired = [0, 0];   /* a new round: every line is free again */
  return { pbp, an: why };
}

/* THE END: two or three lines for the end panel - who and how, the turning point, the pattern. e: the end line. */
export function fightStory(N, e) {
  const nm = N.names, m = /^(\S+) wins by (.*)$/.exec(e.t), w = m ? nm.indexOf(m[1]) : -1, l = 1 - w, lines = [];
  lines.push(w < 0 ? 'A draw.' : `${nm[w]} wins by ${m[2].replace(/ \(.*\)$/, '')}.`);
  const kd = N.bout.kd[0]; if (kd) lines.push(`The turn: round ${kd.r}, ${nm[kd.k]}'s ${kd.by ? kd.by + ' ' : ''}put ${nm[1 - kd.k]} down.`);
  if (w >= 0) { const top = Object.entries(N.bout.ans[l]).sort((a, b) => b[1] - a[1])[0], pun = top ? N.bout.punished[l][top[0]] || 0 : 0;
    lines.push(top && top[1] >= 3 ? `${nm[l]} went to ${lc(top[0])} ${top[1]} times${pun ? ` - ${nm[w]} read it ${pun} ${pun > 1 ? 'times' : 'time'}` : ''}.` : `Clean punches: ${nm[w]} ${N.bout.landed[w]}, ${nm[l]} ${N.bout.landed[l]}.`); }
  const ko = /knockout|stopp/.test(e.t);
  return { lines, voice: [ko ? say(N, 'pbp_ko') : null, w >= 0 ? say(N, nameKey(N, 'win', w)) : say(N, 'pbp_draw'), say(N, 'an_fight')].filter(Boolean) };
}
