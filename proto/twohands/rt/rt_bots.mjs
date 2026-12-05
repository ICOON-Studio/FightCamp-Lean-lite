// RTMIX1 bots: the reading bot (a reaction time, reads the wind-up after it shows) and the bar bots of section 8.
import { D, FIGHTERS } from './rt_data.mjs';
import { castInfo, canCast, hurt, comboNext, blockUp } from './rt_rules.mjs';

// RTMIX4: the situation a puncher f is in (his habit tables, FIGHTERS.habits): a body shot just landed on him, his last punch was just
// blocked, or the other man is on his ropes. null = no situation.
export function sitOf(s, f, o) { const w = D.sitWin ?? 2.5;
  if (s.t - (f.bodyT ?? -99) < w) return 'body'; if (s.t - (f.blkT ?? -99) < w) return 'blocked'; if (o.back <= 0.5) return 'ropes'; return null; }
function pick(s, f, o, ci, o2, self) {
  let ids = Object.keys(D.punches).filter(id => canCast(s, f, id) === '');
  // RTMIX4 opt habits: in a situation his table names a height and how often he goes there (o2.roll is the bot's dice)
  const hb = o2.habits && f.p.habits && f.p.habits[sitOf(s, f, o)];
  // RTMIX5 opt habitSoft k: the habit height is not forced, its punches score k times more (he still goes to an open height or his favourite)
  const hh = hb ? (o2.roll < hb[1] ? hb[0] : (hb[0] === 'head' ? 'body' : 'head')) : null;
  if (hb && !o2.habitSoft) { const sub = ids.filter(id => D.punches[id].h === hh); if (sub.length) ids = sub; }
  let best = null, bs = -1;
  for (const id of ids) {
    const p = D.punches[id], k = comboNext(s, f, id), wf = k ? D.combo.wind * (f.p.combo || 1) : 1;
    if (k && o2.noCombo) continue;
    if (!o2.all && !hurt(s, o) && f.stam - p.cost < o2.reserve) continue;
    if (ci && p.wind * f.p.wind * wf >= ci.left - 0.05) continue;
    if (o2.maxWind && p.wind * f.p.wind * wf > o2.maxWind) continue;                // RTMIX3: a follow-up must land while his guard is open             // his lands first: do not start a slower one
    let sc = p.dmg * (p.straight && s.band === 0 ? 0.7 : 1);
    if (f.p.fav.includes(id)) sc *= 1.15;
    if (hh && o2.habitSoft && p.h === hh) sc *= o2.habitSoft;
    if (k && p.h !== D.punches[f.chainLast].h) sc *= 1.3;                 // a combo that changes height beats the guard he just raised
    if (o.block && o.block !== p.h) sc *= 1.6; else if (o.block === p.h) sc *= 0.5;
    if (o2.mix && self && !(hb && !o2.habitSoft)) { const hs = self.n < 3 ? 0.5 : self.head / self.n, d = 2 * o2.mix * (0.5 - hs); sc *= Math.max(0.1, p.h === 'head' ? 1 + d : 1 - d); }   // RTMIX3 opt mix
    if (sc > bs) { bs = sc; best = id; }
  }
  return best;
}
// RTMIX3 (S600, live v0.600.2): every bot's defaults - his guess goes up 0.15 s into the other man's wind-up, likelier the surer he is of
// his habit (guessSoft); he keeps his own heights mixed (mix); he evades a punch only when his guard is at the wrong height (or it is heavy
// / he is fresh), with a person's timing (evPerson); after a feint that fooled him the feinter throws a punch that lands inside the gap.
// RTMIX4: the options the page (rt_ui.js) gives its opponent; the grid plays against PAGE + BOT
export const PAGE = { react: 0.5, clinchAt: 13, feintSmart: true };   // v0.600.3: he clinches a shown punch of 13+ he cannot evade, and feints only when it will fool you
export const BOT = { guessAt: 0.15, mix: 0.4, guessSoft: 2, evWrongOnly: true, evPerson: 0.1, followWind: 1.2, feinterSmart: true };
// kind: reader | handsoff | turtle | evade | spam | stance | feinter
export function makeBot(kind, opt = {}) {
  opt = { ...BOT, ...opt };
  const combo = opt.combo ?? true, react = opt.react ?? 0.45, patience = opt.patience ?? 2.4, reserve = opt.reserve ?? 22;
  let rs = (opt.seed ?? 7) >>> 0, nextT = 1.5, fakeT = 0; const mem = { head: 0, body: 0, id: -1 }, memS = {}, memo = { t0: -1 }, self = { head: 0, n: 0 };
  const r = () => { rs = (Math.imul(rs, 1664525) + 1013904223) >>> 0; return rs / 4294967296; };
  return function bot(s, i) {
    const f = s.f[i], o = s.f[1 - i], inp = {}, ci = castInfo(s, o);
    if (kind === 'handsoff' || s.phase !== 'fight') return inp;
    if (kind === 'reader' || kind === 'stance' || kind === 'feinter') {
      let st = f.p.home;
      if (hurt(s, f) || f.stam < 28) st = 'box'; else if (hurt(s, o) || o.stam < 25 || f.open >= 2) st = 'press';
      else if (opt.pressAhead != null && f.tally >= o.tally + opt.pressAhead && f.stam > 50) st = 'press';   // RTMIX4 opt pressAhead: Press when ahead on the round's points
      inp.stance = st; if (kind === 'stance') return inp;
    }
    const seen = ci && ci.el >= D.reveal * ci.dur + react, coming = ci && ci.el >= react;
    // RTMIX3 opts: guessAt = when his habit guess goes up (s into the wind-up; default react, today's line); noGuess; oracle p = probe-only,
    // his guess is the true height p of the time; evPerson sp = a person's evade timing (window open + 0.1 s +/- sp), not the tick after the feint window
    const guessing = ci && ci.el >= (opt.guessAt ?? react);
    if ((opt.oracle || opt.evPerson || opt.guessSoft) && ci && o.cast && memo.t0 !== o.cast.t0) { memo.t0 = o.cast.t0; memo.or = r() < (opt.oracle || 0); memo.g = r(); memo.ev = (1 - D.evade.window) * ci.dur + 0.1 + (r() * 2 - 1) * (opt.evPerson || 0); }
    const evAt = opt.evPerson ? memo.ev : Math.max(D.feint.until, 1 - D.evade.window) * (ci ? ci.dur : 0) + 0.02;
    const inWin = ci && o.cast && f.evadeAt >= o.cast.t0 + (1 - D.evade.window) * ci.dur;
    if (kind === 'turtle') { if (seen) inp.block = ci.h; return inp; }
    if (kind === 'spam') { const id = pick(s, f, o, null, { all: true, reserve: 0 }); if (id) inp.cast = id; return inp; }
    if (ci && f.cast) {                                                    // both winding up: cancel mine if his lands first
      if (coming && o.cast.t0 + ci.dur < f.cast.t0 + f.cast.dur && s.t - f.cast.t0 < D.feint.until * f.cast.dur - 0.06 && s.t >= f.feintT && kind !== 'evade') inp.feint = true;
    } else if (ci && !inWin) {
      const canEv = s.t >= f.evadeT && f.stam >= D.evade.cost + 6;
      if (opt.sitRead && memo.st !== o.cast.t0) { memo.st = o.cast.t0; memo.sit = sitOf(s, o, f); }   // RTMIX4 opt sitRead: the situation he threw it in
      if (seen && opt.sitRead && mem.sid !== o.cast.t0 && memo.sit) { mem.sid = o.cast.t0; const m = (memS[memo.sit] ??= { head: 0, body: 0 }); m[ci.h]++; }
      if (seen && mem.id !== o.cast.t0) { mem.id = o.cast.t0; if (opt.memDecay) { mem.head *= opt.memDecay; mem.body *= opt.memDecay; } mem[ci.h]++; }   // RTMIX3 opt memDecay: recent habits weigh more         // learn his head / body share
      const heavy = seen && D.punches[ci.id].dmg >= 13;
      // RTMIX4 opt clinchAt: clinch a shown punch of clinchAt+ damage when the evade is not there (cooldown / stamina) or his guard is at the wrong height
      if (opt.clinchAt && seen && f.clinchLeft > 0 && s.band <= 1 && D.punches[ci.id].dmg >= opt.clinchAt && (!canEv || (f.block && f.block !== ci.h)) && f.stam >= (D.clinch.cost || 0) + 8) inp.clinch = true;
      else if (kind === 'evade') { if (seen && canEv && ci.el >= evAt) inp.evade = true; }
      else if (seen && canEv && !opt.noEvade && (opt.evHeavy ? heavy : (heavy || (opt.evWrongOnly ? f.block && f.block !== ci.h : f.block !== ci.h) || f.stam > 55))) { if (ci.el >= evAt) inp.evade = true; else if (f.block) inp.block = f.block; }
      else if (seen) inp.block = ci.h;                                               // right height: early if the guess was right, late if not
      else if (guessing && !opt.noGuess) { const ms = opt.sitRead && memo.sit && memS[memo.sit], st = ms && ms.head + ms.body >= 3;
        const tot = mem.head + mem.body, ph = st ? ms.head / (ms.head + ms.body) : tot < 3 ? 0.6 : mem.head / tot, cut = opt.guessCut ?? 0.62;
        if (f.block) inp.block = f.block; else if (opt.oracle) inp.block = memo.or ? ci.h : (ci.h === 'head' ? 'body' : 'head');
        else if (opt.guessSoft) { if (memo.g < Math.min(1, Math.max(0, Math.abs(ph - 0.5) - (opt.guessFloor || 0)) * 2 * opt.guessSoft)) inp.block = ph >= 0.5 ? 'head' : 'body'; }   // RTMIX3 opt: the surer he is, the likelier he guesses
        else if (ph >= cut) inp.block = 'head'; else if (ph <= 1 - cut) inp.block = 'body'; }
    }
    const fs = opt.feintSmart || (kind === 'feinter' && opt.feinterSmart);   // RTMIX3 opt feinterSmart: the bar's feinter feints like a man (finding 10), not half his punches away
    if (kind === 'feinter' && !opt.feinterSmart && f.cast && !ci && s.t >= f.feintT && s.t >= fakeT && s.t - f.cast.t0 > 0.6 * f.cast.dur) { inp.feint = true; fakeT = s.t + 5; }
    // RTMIX2 opt.feintSmart: a reader who feints only when it is sure to fool him (his block is up at this punch's height, or he has evaded it)
    if (fs && f.cast && !inp.feint && s.t >= fakeT && s.t >= f.feintT && f.stam >= D.feint.cost && s.t - f.cast.t0 < D.feint.until * f.cast.dur - 0.03 &&
      ((blockUp(s, o) && o.block === D.punches[f.cast.id].h) || o.evadeAt >= f.cast.t0)) { inp.feint = true; fakeT = s.t + (opt.feintGap ?? 2.5); }   // then he commits: the next punch is thrown
    if (!f.cast && !inp.evade && !inp.block && !inp.feint) {
      const want = kind === 'evade' ? f.open >= 1 : (hurt(s, o) || f.open >= 2 || (f.open >= 1 && s.t >= f.wait && s.t - f.openT < 0.3) || s.t < o.evadeT - 1.2 || s.t >= nextT) || (combo && kind !== 'evade' && s.band <= 1 && s.t < (f.chainT || 0));
      if (want) { const id = pick(s, f, o, ci, { reserve, all: kind === 'evade' || (fs && f.open >= 1 && s.t - f.openT < 0.4), noCombo: !combo, mix: opt.mix, habits: opt.habits, habitSoft: opt.habitSoft, roll: opt.habits ? r() : 0, maxWind: fs && opt.followWind && f.open >= 1 && s.t - f.openT < 0.4 ? opt.followWind : 0 }, self); if (id) { inp.cast = id; if (opt.mix) { self.head = self.head * 0.85 + (D.punches[id].h === 'head' ? 1 : 0); self.n = self.n * 0.85 + 1; } nextT = s.t + patience * (0.7 + 0.6 * r()); } }
    }
    return inp;
  };
}
