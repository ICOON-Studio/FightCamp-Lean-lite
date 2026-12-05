// RTMIX1 rules: pure, seeded, fixed tick. The fighter boxes alone (range, jabs, basic guard); inputs cast the rest.
// inputs per fighter: { stance, cast, block:'head'|'body'|null, evade, feint, clinch }
import { D, FIGHTERS } from './rt_data.mjs';

function rnd(s) { let t = (s.seed += 0x6D2B79F5); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function fighter(kind, side) {
  const p = FIGHTERS[kind];
  return { kind, side, name: p.name, p, stance: p.home, stanceT: 0, head: D.hp.head, body: D.hp.body, stam: D.stam.max, top: D.stam.max,
    cast: null, wait: 0, cd: {}, block: null, blockSince: 0, brokenT: 0, evadeAt: -9, evadeT: 0, feintT: 0, clinchLeft: D.clinch.perRound,
    open: 0, openT: 0, hurtT: 0, recent: [], kd: 0, jabT: 1 + side * 0.4, stepT: 0.3 + side * 0.28, back: D.backRoom, backT: 0, noRefillT: 0,
    tally: 0, card: 0, kdR: 0, pressTime: 0, n: { cast: 0, clean: 0, blocked: 0, evaded: 0, jab: 0, jabClean: 0, feint: 0, kdGiven: 0, stanceT: { press: 0, hold: 0, box: 0 } } };
}
export function newGame(seed, a = 'boxer', b = 'slugger') {
  const s = { seed: seed >>> 0, t: 0, round: 1, roundT: 0, phase: 'fight', phaseT: 0, band: 1, f: [fighter(a, 0), fighter(b, 1)], ev: [], over: null, cards: [] };
  for (const f of s.f) { f.jabT = 0.8 + rnd(s) * 0.8; f.stepT = 0.2 + rnd(s) * 0.5; }   // no corner starts its rhythm first
  return s;
}
export const hurt = (s, f) => s.t < f.hurtT;
export const blockUp = (s, f) => f.block && s.t - f.blockSince >= (f.blockRaise ?? D.block.raise);
export function castInfo(s, f) { // what the OTHER man may see of f's wind-up
  if (!f.cast) return null; const el = s.t - f.cast.t0;
  return { el, dur: f.cast.dur, left: f.cast.dur - el, known: el >= D.reveal * f.cast.dur, id: f.cast.id, h: D.punches[f.cast.id].h };
}
// the place this punch would take in a combo (2 or 3), or 0: the window is open and it is not the punch that just landed
export function comboNext(s, f, id) { return s.band <= 1 && s.t < (f.chainT || 0) && id !== f.chainLast ? f.chainK + 1 : 0; }
// RTMIX3 option feint.follow: a feint that fooled him pays the next punch thrown within follow s (it costs nothing)
const costOf = (s, f, p, k) => s.t < (f.freeT || 0) ? 0 : p.cost * (k ? D.combo.cost : 1);
export function canCast(s, f, id) {
  const p = D.punches[id]; if (!p) return 'none';
  const k = comboNext(s, f, id);
  if (s.phase !== 'fight') return 'stopped'; if (f.cast) return 'busy'; if (s.t < f.wait && !k) return 'wait';
  if (s.t < (f.cd[id] || 0)) return 'cooldown'; if (f.stam < costOf(s, f, p, k)) return 'stamina'; if (!p.bands.includes(s.band)) return 'range';
  return '';
}
function ev(s, type, who, x) { s.ev.push(Object.assign({ t: +s.t.toFixed(2), type, who }, x)); }
function damage(s, o, h, dmg) {
  o.takR = (o.takR || 0) + dmg;   // RTMIX5: the damage he took this round (option card.by 'dmg')
  if (h === 'head') { o.head -= dmg; o.recent.push([s.t, dmg]); }
  else { o.body -= dmg; o.top = Math.max(D.stam.topFloor, o.top - dmg * D.hp.bodyTop); o.stam = Math.min(o.stam, o.top); }
}
function payBlock(s, o, cost) {
  o.stam -= cost * D.block.pay;
  if (o.stam <= 0) { o.stam = 0; o.block = null; o.brokenT = s.t + D.block.breakOpen; ev(s, 'guardbreak', o.side); }
}
function knockdown(s, f, o) {
  o.kd++; o.kdR++; f.tally += D.tally.kd; f.n.kdGiven++;
  ev(s, 'knockdown', o.side, { n: o.kd });
  if (o.kd >= D.kd.max) { s.over = { winner: f.side, how: 'stopped' }; s.phase = 'over'; return; }
  // RTMIX4 option kd.heal false: the count no longer lifts him back to kd.back; it gives him kd.countRefill stamina a second of the count instead
  // RTMIX5: kd.heal may be a SHARE - he gets back heal x the way up to kd.back (true / unset = 1, false = 0)
  const hl = D.kd.heal === false ? 0 : (D.kd.heal == null || D.kd.heal === true) ? 1 : +D.kd.heal;
  if (o.head < D.kd.back) o.head += hl * (D.kd.back - o.head); if (o.body < D.kd.back) o.body += hl * (D.kd.back - o.body);
  // RTMIX4 option stam.kdFloor: the floor of his top after knockdowns (today topFloor - kdTop = 55, below the 70 the page shows)
  o.top = Math.max(D.stam.kdFloor ?? D.stam.topFloor - D.stam.kdTop, o.top - D.stam.kdTop); o.stam = Math.min(o.stam + (D.kd.countRefill || 0) * D.kd.count, o.top);
  for (const x of s.f) { x.cast = null; x.open = 0; x.hurtT = 0; x.recent = []; x.block = null; x.back = D.backRoom; }
  o.safeT = s.t + D.kd.count + D.kd.safe;
  s.band = 1; s.phase = 'count'; s.phaseT = s.t + D.kd.count;
}
function afterHit(s, f, o, h, power) {
  if (s.phase !== 'fight') return;
  if (o.head <= D.kd.at || o.body <= D.kd.at) return knockdown(s, f, o);   // nobody stands at zero
  if (h === 'head') {
    if (power && hurt(s, o)) return knockdown(s, f, o);
    o.recent = o.recent.filter(r => s.t - r[0] <= D.hurt.win);
    if (!hurt(s, o) && s.t >= (o.safeT || 0) && o.recent.reduce((a, r) => a + r[1], 0) >= D.hurt.dmg) { o.hurtT = s.t + D.hurt.dur; o.recent = []; ev(s, 'hurt', o.side); }
  }
}
function alone(s, f, o, inp) {   // nobody at the keys: his own basic fight (D.auto)
  if (inp.cast || inp.block || inp.evade || inp.feint || inp.clinch) { f.lastIn = s.t; return inp; }
  if (s.t - (f.lastIn || 0) < D.auto.idle) return inp;
  const out = { stance: inp.stance }, ci = castInfo(s, o);
  if (ci && ci.known) { if (f.autoSeen !== o.cast.t0) { f.autoSeen = o.cast.t0; f.autoCover = rnd(s) < D.auto.cover; } if (f.autoCover) out.block = ci.h; }
  else if (!ci && s.t >= (f.autoNext || D.auto.every)) { const id = f.p.fav.find(x => canCast(s, f, x) === '' && f.stam - D.punches[x].cost >= D.stam.jabReserve); if (id) { out.cast = id; out.auto = true; f.autoNext = s.t + D.auto.every; } }
  return out;
}
function applyInput(s, f, o, inp) {
  inp = alone(s, f, o, inp);
  if (inp.stance && D.stance[inp.stance] && inp.stance !== f.stance && s.t >= f.stanceT) { f.stance = inp.stance; f.stanceT = s.t + D.stanceChange; ev(s, 'stance', f.side, { stance: f.stance }); }
  let wantBlock = (!f.cast && s.t >= f.brokenT && (inp.block === 'head' || inp.block === 'body')) ? inp.block : null;
  if (s.t < (f.lockT || 0)) wantBlock = f.block;   // RTMIX3 option block.wrongLock: a guard caught at the wrong height when his punch shows stays there
  if (wantBlock !== f.block) {
    // RTMIX3 option block.switch: moving the guard from one height to the other (or back up at the other height within 0.3 s) takes switch s to be up
    const sw = D.block.switch != null && wantBlock && ((f.block && f.block !== wantBlock) || (f.dropH && f.dropH !== wantBlock && s.t - f.dropT < 0.3));
    if (f.block && !wantBlock) { f.dropH = f.block; f.dropT = s.t; }
    f.block = wantBlock; f.blockSince = s.t; f.blockRaise = sw ? D.block.switch : undefined; }
  if (inp.feint && f.cast && s.t - f.cast.t0 < D.feint.until * f.cast.dur && s.t >= f.feintT && f.stam >= D.feint.cost) {
    const p = D.punches[f.cast.id], fool = blockUp(s, o) || o.evadeAt >= f.cast.t0;   // RTMIX2 option refundFooled: a feint that fools him gives more of the punch back
    f.stam += p.cost * (fool ? (D.feint.refundFooled ?? D.feint.refund) : D.feint.refund) - D.feint.cost; f.feintT = s.t + D.feint.cd; f.n.feint++;
    const fooled = blockUp(s, o) || o.evadeAt >= f.cast.t0;
    f.cast = null; f.wait = s.t + (fooled ? 0 : 0.3);
    if (fooled) { f.open = Math.min(D.open.max, f.open + 1); f.openT = s.t; if (D.feint.follow) f.freeT = s.t + D.feint.follow;
      if (D.feint.open) { o.block = null; o.brokenT = Math.max(o.brokenT, s.t + D.feint.open); }
      if (D.feint.lock) o.lockT = Math.max(o.lockT || 0, s.t + D.feint.lock); }   // RTMIX3 option feint.lock s: the man who bit cannot evade (or move his guard) for lock s   // RTMIX2 option: the fooled man's guard is open for feint.open s
    ev(s, 'feint', f.side, { fooled });
  }
  if (inp.evade && !f.cast && s.t >= f.evadeT && f.stam >= D.evade.cost && !(s.t < (f.lockT || 0))) { f.stam -= D.evade.cost; f.evadeT = s.t + D.evade.cd; f.evadeAt = s.t; ev(s, 'evade', f.side); }
  if (inp.clinch && f.clinchLeft > 0 && s.band <= 1 && s.phase === 'fight') {
    f.clinchLeft--; f.n.clinch = (f.n.clinch || 0) + 1;
    // RTMIX4 option clinch.smother: a clinch started after his punch has shown smothers it, not cancels it - it lands at smother x (scored as a late block)
    const ci = castInfo(s, o); if (D.clinch.smother != null && ci && ci.known) { const id = o.cast.id, p = D.punches[id], dmg = p.dmg * o.p.power * D.clinch.smother;
      o.cast = null; damage(s, f, p.h, dmg); o.tally += D.tally.late; ev(s, 'smother', f.side, { id, dmg: +dmg.toFixed(1) }); afterHit(s, o, f, p.h, false); if (s.phase !== 'fight') return; }
    // RTMIX4 option clinch.cost: the clincher pays cost stamina and nobody gets the clinch refill
    for (const x of s.f) { x.cast = null; if (D.clinch.cost == null) x.stam = Math.min(x.top, x.stam + D.clinch.stam); x.block = null; }
    if (D.clinch.cost != null) f.stam = Math.max(0, f.stam - D.clinch.cost);
    s.band = 1; s.phase = 'clinch'; s.phaseT = s.t + D.clinch.pause; ev(s, 'clinch', f.side); return;
  }
  if (inp.cast && canCast(s, f, inp.cast) === '') {
    const p = D.punches[inp.cast], k = inp.auto ? 0 : comboNext(s, f, inp.cast); f.stam -= inp.auto ? p.cost : costOf(s, f, p, k); f.freeT = 0; f.block = null; f.chainT = 0;
    const dur = p.wind * f.p.wind * (k ? D.combo.wind * (f.p.combo || 1) : 1) * (f.stam < D.stam.tiredAt ? D.stam.tiredSlow : 1) * (hurt(s, f) ? D.hurt.slow : 1);
    f.cast = { id: inp.cast, t0: s.t, dur, auto: !!inp.auto, k: k || 1 }; f.n.cast++; if (k) f.n.combo = (f.n.combo || 0) + 1; ev(s, 'windup', f.side, { id: inp.cast, dur: +dur.toFixed(2), k: k || 1 });
  }
}
function resolve(s, f, o) {
  // a punch he throws by himself (c.auto) spends no openings and cannot put a hurt man down: those need the player's key
  const c = f.cast, p = D.punches[c.id], n = c.auto ? 0 : f.open; f.cast = null; if (!c.auto) f.open = 0;
  f.wait = s.t + D.wait + D.combo.waitPer * (c.k - 1); f.cd[c.id] = s.t + p.cd; f.noRefillT = s.t + D.stam.afterCast; f.chainT = 0;
  const chain = () => { if (!c.auto && c.k < D.combo.max && s.phase === 'fight') { f.chainT = s.t + D.combo.window; f.chainK = c.k; f.chainLast = c.id; } };
  let base = p.dmg * f.p.power * (1 + D.open.dmg * n) * (p.straight && s.band === 0 ? 1 - D.closeLoss : 1);
  if (!p.bands.includes(s.band)) return ev(s, 'short', f.side, { id: c.id });
  if (o.evadeAt >= c.t0 + (1 - D.evade.window) * c.dur) {
    o.open = Math.min(D.open.max, o.open + 1); o.openT = s.t; o.wait = s.t; o.n.evaded++; o.tally += D.tally.evade; return ev(s, 'evaded', o.side, { id: c.id });
  }
  if (o.block === p.h && blockUp(s, o)) {
    // a block raised before the punch shows what it is takes the full 75%; one raised after the reveal is LATE (40%)
    // RTMIX3 option block.inTime: the share of the wind-up by which a block must be up to count in time (default: the reveal)
    const late = o.blockSince > c.t0 + (D.block.inTime ?? D.reveal) * c.dur + 1e-9;
    const off = Math.max(0, (late ? D.block.offLate : D.block.off) - D.open.pierce * n); damage(s, o, p.h, base * (1 - off)); o.n.blocked++; if (late) f.tally += D.tally.late;
    ev(s, 'blocked', o.side, { id: c.id, dmg: +(base * (1 - off)).toFixed(1), spent: n, late, k: c.k }); if (D.tally.dmg) f.tally += D.tally.dmg * base * (1 - off) - (late ? D.tally.late : 0); payBlock(s, o, p.cost); f.blkT = s.t; afterHit(s, f, o, p.h, false); return chain();
  }
  if (D.block.wrong && o.block && o.block !== p.h && blockUp(s, o)) base *= 1 + D.block.wrong;   // RTMIX3 option: a guard at the wrong height leaves the other open
  if (!o.cast && !hurt(s, o) && s.t >= o.brokenT) base *= 1 - D.block.basicPower;    // his own basic guard takes a little off
  damage(s, o, p.h, base); f.tally += D.tally.dmg ? D.tally.dmg * base : D.tally.power; f.n.clean++;   // RTMIX3 option tally.dmg: the judges score a power punch by the damage it did (any tier)
  if (p.h === 'body' && !c.auto) { f.open = 1; f.openT = s.t; }
  if (p.h === 'body') o.bodyT = s.t;   // RTMIX4: the situation tables (FIGHTERS.habits) read when a body shot last landed on him
  const cut = !!o.cast && s.t < o.cast.t0 + o.cast.dur; if (cut) o.cast = null;   // two punches due on the same tick both land (no corner wins the trade)
  ev(s, 'clean', f.side, { id: c.id, dmg: +base.toFixed(1), spent: n, cut, h: p.h, k: c.k }); afterHit(s, f, o, p.h, !c.auto); chain();
}
function autoJab(s, f, o) {
  if (s.t < f.jabT || f.cast || f.stam < D.stam.jabReserve) return;
  f.jabT = s.t + D.stance[f.stance].jab / f.p.jabRate; f.stam -= D.jab.cost; f.n.jab++;
  const h = rnd(s) < D.jab.bodyShare ? 'body' : 'head'; let dmg = D.jab.dmg * f.p.power, clean = false;
  if (o.block === h && blockUp(s, o)) { dmg *= 1 - D.block.off; payBlock(s, o, D.jab.cost); }
  else { clean = !!o.cast || hurt(s, o) || s.t < o.brokenT || rnd(s) < D.jab.through; if (!clean) dmg *= 1 - D.jab.guardOff; }
  dmg = Math.max(0, Math.min(dmg, (h === 'head' ? o.head : o.body) - D.jab.floor));   // his own jabs never floor a man
  damage(s, o, h, dmg);
  if (clean) { f.open = Math.min(D.open.max, f.open + 1); f.openT = s.t; f.tally += D.tally.jab; f.n.jabClean++; }
  ev(s, 'jab', f.side, { h, clean }); afterHit(s, f, o, h, false);
}
// RTMIX4 options: stance[x].stepX scales his step time (fighter feet too); range.contest: a step OUT spends room only when the other man
// wants it closer AND steps at least as fast (he is pressed); press.stepOpen: a step IN while the other man has a straight ready gives him +1 opening
const stepOf = f => D.step * (D.stance[f.stance].stepX ?? 1) * (f.p.feet ?? 1);
function move(s, f, o) {
  if (s.t < f.stepT || f.cast || hurt(s, f)) return; f.stepT = s.t + stepOf(f);
  const want = D.stance[f.stance].band;
  if (s.band > want) { s.band--; f.back = Math.min(D.backRoom, f.back + 0.5);
    if (D.press?.stepOpen && (canCast(s, o, 'cross') === '' || canCast(s, o, 'bcross') === '')) { o.open = Math.min(D.open.max, o.open + D.press.stepOpen); o.openT = s.t; } }
  else if (s.band < want && D.range?.contest && !(D.stance[o.stance].band < s.band && stepOf(o) <= stepOf(f))) { s.band++; f.backT = s.t; }
  else if (s.band < want && f.back > 0) { s.band++; f.back -= 0.5; f.backT = s.t; }
  else if (s.t - f.backT > D.backGain) { f.back = Math.min(D.backRoom, f.back + 0.5); f.backT = s.t; }
}
function refill(s, f, o) {
  f.n.stanceT[f.stance] += D.tick; if (f.stance === 'press') f.pressTime += D.tick;
  if (f.cast || s.t < f.noRefillT) return;
  let r = ((s.band === 2 ? D.stam.refillLong : D.stam.refillIn) + D.stance[f.stance].refill) * f.p.refill;
  // a held block taxes the refill (the price of covering up all day); RTMIX2 option blockFreeVsCast: not while his punch is on its way
  const taxed = f.block && !(D.stam.blockFreeVsCast && o && o.cast);
  if (taxed) r *= D.stam.blockRefill ?? 0.5; if (f.back <= 0) r *= 0.5; if (taxed && f.stance === 'box') r = -D.stam.boxBlockDrain;
  f.stam = clamp(f.stam + r * D.tick, 0, f.top);
}
function endRound(s) {
  // the ten-point must: the round's better man 10, the other 9, a point off for each time he went down (the round's points are s.f[i].tally)
  // RTMIX5 options: card.margin M - the round is 10-10 when the two tallies are within M (a knockdown still takes its point);
  // card.by 'dmg' - the round goes to the man who dealt more damage in it, the tally only breaks a tie
  const [a, b] = s.f, M = D.card?.margin || 0, byD = D.card?.by === 'dmg';
  let ga = a.tally, gb = b.tally; if (byD) { const da = b.takR || 0, db = a.takR || 0; ga = da + (da === db ? a.tally * 1e-6 : 0); gb = db + (da === db ? b.tally * 1e-6 : 0); }
  const even = M > 0 && Math.abs(ga - gb) <= M + 1e-9;
  let A = even || ga >= gb ? 10 : 9, B = even || gb >= ga ? 10 : 9; A = Math.max(7, A - a.kdR); B = Math.max(7, B - b.kdR);
  s.cards.push([A, B, a.tally, b.tally, even || ga === gb ? 1 : 0]); a.card += A; b.card += B; ev(s, 'bell', -1, { round: s.round, card: [A, B] });
  for (const x of s.f) { x.tally = 0; x.kdR = 0; x.takR = 0; }
  if (s.round >= D.rounds) { const lv = D.card?.level, lr = s.cards[s.cards.length - 1];   // RTMIX4 option card.level: 'draw' (winner -1) | 'last' (the last round's better man) | today: Press time
    const w = a.card !== b.card ? (a.card > b.card ? 0 : 1) : lv === 'draw' ? -1 : lv === 'last' && lr[2] !== lr[3] ? (lr[2] > lr[3] ? 0 : 1) : lv === 'last' ? -1 : (a.pressTime >= b.pressTime ? 0 : 1);
    s.over = { winner: w, how: a.card === b.card ? (w < 0 ? 'a draw' : 'a split card') : 'points' }; s.phase = 'over'; return; }
  for (const x of s.f) { x.top = Math.min(D.stam.max, x.top + D.stam.breakTop); x.stam = Math.min(x.top, x.stam + D.stam.breakStam); x.cast = null; x.block = null; x.open = 0; x.hurtT = 0; x.recent = []; x.back = D.backRoom; x.clinchLeft = D.clinch.perRound; }
  s.band = 1; s.phase = 'break'; s.phaseT = s.t + D.breakLen;
}
export function step(s, inputs) {
  s.ev = []; if (s.over) return s; s.t += D.tick;
  if (s.phase !== 'fight') { if (s.t >= s.phaseT) { if (s.phase === 'break') { s.round++; s.roundT = 0; } s.phase = 'fight'; } return s; }
  s.roundT += D.tick;
  for (let i = 0; i < 2 && s.phase === 'fight'; i++) applyInput(s, s.f[i], s.f[1 - i], inputs[i] || {});
  const due = s.f.filter(f => f.cast && s.t >= f.cast.t0 + f.cast.dur).sort((x, y) => (x.cast.t0 + x.cast.dur) - (y.cast.t0 + y.cast.dur));
  if (due.length === 2 && Math.abs((due[0].cast.t0 + due[0].cast.dur) - (due[1].cast.t0 + due[1].cast.dur)) < 1e-9 && rnd(s) < 0.5) due.reverse();
  if (D.block.wrongLock) for (const f of s.f) { const o = s.f[1 - f.side];   // RTMIX3 option block.wrongLock s: the reveal catches a guard up at the other height
    if (f.cast && !f.cast.shown && s.t - f.cast.t0 >= D.reveal * f.cast.dur) { f.cast.shown = true; if (o.block && o.block !== D.punches[f.cast.id].h) o.lockT = s.t + D.block.wrongLock; } }
  for (const f of due) if (f.cast && s.phase === 'fight') resolve(s, f, s.f[1 - f.side]);
  for (let k = 0; k < 2 && s.phase === 'fight'; k++) { const i = (Math.round(s.t / D.tick) + k) % 2, f = s.f[i], o = s.f[1 - i]; move(s, f, o); autoJab(s, f, o); if (s.phase === 'fight') refill(s, f, o); if (f.open && s.t - f.openT > D.open.fade) f.open = 0; }
  if (s.phase === 'fight' && s.roundT >= D.roundLen) endRound(s);
  return s;
}
