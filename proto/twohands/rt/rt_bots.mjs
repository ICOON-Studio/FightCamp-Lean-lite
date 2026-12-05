// RTMIX1 bots: the reading bot (a reaction time, reads the wind-up after it shows) and the bar bots of section 8.
import { D } from './rt_data.mjs';
import { castInfo, canCast, hurt, comboNext, blockUp } from './rt_rules.mjs';

function pick(s, f, o, ci, o2) {
  const ids = Object.keys(D.punches).filter(id => canCast(s, f, id) === '');
  let best = null, bs = -1;
  for (const id of ids) {
    const p = D.punches[id], k = comboNext(s, f, id), wf = k ? D.combo.wind * (f.p.combo || 1) : 1;
    if (k && o2.noCombo) continue;
    if (!o2.all && !hurt(s, o) && f.stam - p.cost < o2.reserve) continue;
    if (ci && p.wind * f.p.wind * wf >= ci.left - 0.05) continue;             // his lands first: do not start a slower one
    let sc = p.dmg * (p.straight && s.band === 0 ? 0.7 : 1);
    if (f.p.fav.includes(id)) sc *= 1.15;
    if (k && p.h !== D.punches[f.chainLast].h) sc *= 1.3;                 // a combo that changes height beats the guard he just raised
    if (o.block && o.block !== p.h) sc *= 1.6; else if (o.block === p.h) sc *= 0.5;
    if (sc > bs) { bs = sc; best = id; }
  }
  return best;
}
// kind: reader | handsoff | turtle | evade | spam | stance | feinter
export function makeBot(kind, opt = {}) {
  const combo = opt.combo ?? true, react = opt.react ?? 0.45, patience = opt.patience ?? 2.4, reserve = opt.reserve ?? 22;
  let rs = (opt.seed ?? 7) >>> 0, nextT = 1.5, fakeT = 0; const mem = { head: 0, body: 0, id: -1 };
  const r = () => { rs = (Math.imul(rs, 1664525) + 1013904223) >>> 0; return rs / 4294967296; };
  return function bot(s, i) {
    const f = s.f[i], o = s.f[1 - i], inp = {}, ci = castInfo(s, o);
    if (kind === 'handsoff' || s.phase !== 'fight') return inp;
    if (kind === 'reader' || kind === 'stance' || kind === 'feinter') {
      let st = f.p.home;
      if (hurt(s, f) || f.stam < 28) st = 'box'; else if (hurt(s, o) || o.stam < 25 || f.open >= 2) st = 'press';
      inp.stance = st; if (kind === 'stance') return inp;
    }
    const seen = ci && ci.el >= D.reveal * ci.dur + react, coming = ci && ci.el >= react;
    const inWin = ci && o.cast && f.evadeAt >= o.cast.t0 + (1 - D.evade.window) * ci.dur;
    if (kind === 'turtle') { if (seen) inp.block = ci.h; return inp; }
    if (kind === 'spam') { const id = pick(s, f, o, null, { all: true, reserve: 0 }); if (id) inp.cast = id; return inp; }
    if (ci && f.cast) {                                                    // both winding up: cancel mine if his lands first
      if (coming && o.cast.t0 + ci.dur < f.cast.t0 + f.cast.dur && s.t - f.cast.t0 < D.feint.until * f.cast.dur - 0.06 && s.t >= f.feintT && kind !== 'evade') inp.feint = true;
    } else if (ci && !inWin) {
      const canEv = s.t >= f.evadeT && f.stam >= D.evade.cost + 6;
      if (seen && mem.id !== o.cast.t0) { mem.id = o.cast.t0; mem[ci.h]++; }         // learn his head / body share
      const heavy = seen && D.punches[ci.id].dmg >= 13;
      if (kind === 'evade') { if (seen && canEv && ci.el >= Math.max(D.feint.until, 1 - D.evade.window) * ci.dur + 0.02) inp.evade = true; }
      else if (seen && canEv && !opt.noEvade && (opt.evHeavy ? heavy : (heavy || f.block !== ci.h || f.stam > 55))) { if (ci.el >= Math.max(D.feint.until, 1 - D.evade.window) * ci.dur + 0.02) inp.evade = true; else if (f.block) inp.block = f.block; }
      else if (seen) inp.block = ci.h;                                               // right height: early if the guess was right, late if not
      else if (coming) { const tot = mem.head + mem.body, ph = tot < 3 ? 0.6 : mem.head / tot; if (f.block) inp.block = f.block; else if (ph >= 0.62) inp.block = 'head'; else if (ph <= 0.38) inp.block = 'body'; }
    }
    if (kind === 'feinter' && f.cast && !ci && s.t >= f.feintT && s.t >= fakeT && s.t - f.cast.t0 > 0.6 * f.cast.dur) { inp.feint = true; fakeT = s.t + 5; }
    // RTMIX2 opt.feintSmart: a reader who feints only when it is sure to fool him (his block is up at this punch's height, or he has evaded it)
    if (opt.feintSmart && f.cast && !inp.feint && s.t >= fakeT && s.t >= f.feintT && f.stam >= D.feint.cost && s.t - f.cast.t0 < D.feint.until * f.cast.dur - 0.03 &&
      ((blockUp(s, o) && o.block === D.punches[f.cast.id].h) || o.evadeAt >= f.cast.t0)) { inp.feint = true; fakeT = s.t + (opt.feintGap ?? 2.5); }   // then he commits: the next punch is thrown
    if (!f.cast && !inp.evade && !inp.block && !inp.feint) {
      const want = kind === 'evade' ? f.open >= 1 : (hurt(s, o) || f.open >= 2 || (f.open >= 1 && s.t >= f.wait && s.t - f.openT < 0.3) || s.t < o.evadeT - 1.2 || s.t >= nextT) || (combo && kind !== 'evade' && s.band <= 1 && s.t < (f.chainT || 0));
      if (want) { const id = pick(s, f, o, ci, { reserve, all: kind === 'evade' || (opt.feintSmart && f.open >= 1 && s.t - f.openT < 0.4), noCombo: !combo }); if (id) { inp.cast = id; nextT = s.t + patience * (0.7 + 0.6 * r()); } }
    }
    return inp;
  };
}
