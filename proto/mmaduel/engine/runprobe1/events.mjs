// RUNPROBE1: the twelve road events of docs/RUNEVENTS2_V1SET.md as plain effects. Each: maps, when it can appear, its choices
// (kind paid / risky / free - every event's free choice differs), apply(). Numbers in rp_rules.json events.n. Caps in world.mjs.
import { hurt, heal, pay, eventCash, eventArt, giveCard, freeCut, say } from './world.mjs';

// x: { C, RR, RP, W, run, rng, spar(tier, champ) -> won (a one-round unscored bout, health carried) }
export const EVENTS = {
  doctor: { when: (N, r) => r.h <= N.hMax, opts: [
    { k: 'pay', kind: 'paid', can: (N, r) => r.cash >= N.pay, go: (N, x) => { pay(x.run, N.pay); heal(x.RP, x.run, N.payHeal); } },
    { k: 'nomom', kind: 'paid', go: (N, x) => { x.run.next.breath += N.noMomBreath; heal(x.RP, x.run, N.noMomHeal); } },
    { k: 'free', kind: 'free', go: (N, x) => { x.run.next.reads += N.freeReads; } }] },
  interview: { when: (N, r) => r.wins >= N.wins && r.losses === 0, opts: [
    { k: 'talk', kind: 'paid', go: (N, x) => { x.run.nextOpp.reads += N.oppReads; eventCash(x.RP, x.run, N.oppCash); } },
    { k: 'free', kind: 'free', go: (N, x) => { eventCash(x.RP, x.run, N.freeCash); } }] },
  cornerman: { when: (N, r) => r.losses >= N.losses, opts: [
    { k: 'cut', kind: 'paid', can: (N, r, x) => r.led.freeCuts < x.RP.caps.freeCuts, go: (N, x) => { hurt(x.RP, x.run, N.cutHurt); freeCut(x.RP, x.RR, x.run, x.W); } },
    { k: 'answer', kind: 'paid', can: (N, r) => r.cash >= N.answerPay && !!r.lastBeat, go: (N, x) => { pay(x.run, N.answerPay); giveCard(x.C, x.RR, x.run, x.W, x.rng, { answer: x.run.lastBeat }); } },
    { k: 'free', kind: 'free', go: (N, x) => { heal(x.RP, x.run, N.freeHeal); } }] },
  fatpurse: { when: (N, r) => r.cash >= N.cashMin, opts: [
    { k: 'look', kind: 'paid', go: (N, x) => { pay(x.run, N.lookPay); x.run.reveal = true; x.run.vsChamp.reads += N.champReads; } },
    { k: 'art', kind: 'paid', can: (N, r, x) => r.led.eventArt < x.RP.caps.eventArt, go: (N, x) => { pay(x.run, N.artPay); eventArt(x.RP, x.run, 1); } },
    { k: 'free', kind: 'free', go: (N, x) => { x.run.reveal = true; } }] },
  spar: { when: (N, r) => r.h >= N.hMin, opts: [
    { k: 'gamble', kind: 'risky', go: (N, x) => { x.run.led.gambles++; if (x.rng.float() < N.pWin) { eventArt(x.RP, x.run, 1); eventCash(x.RP, x.run, N.winCash); } else { hurt(x.RP, x.run, N.loseHurt); eventCash(x.RP, x.run, N.loseCash); } } },
    { k: 'safe', kind: 'paid', go: (N, x) => { hurt(x.RP, x.run, N.safeHurt); eventCash(x.RP, x.run, N.safeCash); x.run.next.breath += N.safeBreath; } },
    { k: 'free', kind: 'free', go: () => {} }] },
  tonic: { when: (N, r) => r.h <= N.hMax, opts: [
    { k: 'gamble', kind: 'risky', can: (N, r) => r.cash >= N.pay, go: (N, x) => { x.run.led.gambles++; pay(x.run, N.pay); if (x.rng.float() < N.pGood) { heal(x.RP, x.run, N.goodHeal); x.run.next.breath += N.goodBreath; } else { heal(x.RP, x.run, N.badHeal); x.run.next.breath += N.badBreath; } } },
    { k: 'sure', kind: 'paid', can: (N, r) => r.cash >= N.surePay, go: (N, x) => { pay(x.run, N.surePay); heal(x.RP, x.run, N.sureHeal); } },
    { k: 'free', kind: 'free', go: () => {} }] },
  promoter: { when: () => true, opts: [
    { k: 'owe', kind: 'paid', can: (N, r) => r.cash >= N.owePay, go: (N, x) => { pay(x.run, N.owePay); x.run.chain.promoter = 'owed'; } },
    { k: 'bound', kind: 'risky', go: (N, x) => { eventCash(x.RP, x.run, N.boundCash); x.run.bound = true; x.run.chain.promoter = 'bound'; } },
    { k: 'free', kind: 'free', go: (N, x) => { eventCash(x.RP, x.run, N.freeCash); } }] },
  callback: { chain: 'promoter', when: (N, r) => !!r.chain.promoter, opts: [
    { k: 'cash', kind: 'paid', can: (N, r) => r.chain.promoter === 'owed', go: (N, x) => { eventCash(x.RP, x.run, N.oweCash); freeCut(x.RP, x.RR, x.run, x.W); } },
    { k: 'champ', kind: 'paid', can: (N, r) => r.chain.promoter === 'owed', go: (N, x) => { x.run.vsChamp.reads += N.champReads; } },
    { k: 'rare', kind: 'risky', can: (N, r) => r.chain.promoter === 'bound', go: (N, x) => { hurt(x.RP, x.run, N.boundHurt); eventCash(x.RP, x.run, N.boundCash); giveCard(x.C, x.RR, x.run, x.W, x.rng, { rare: true }); } },
    { k: 'art', kind: 'paid', can: (N, r, x) => r.chain.promoter === 'bound' && r.cash >= N.artPay && r.led.eventArt < x.RP.caps.eventArt, go: (N, x) => { pay(x.run, N.artPay); eventArt(x.RP, x.run, 1); } }] },
  loan: { when: (N, r) => r.cash < N.cashMax, opts: [
    { k: 'loan', kind: 'risky', go: (N, x) => { eventCash(x.RP, x.run, N.loanCash); x.run.chain.loan = true; } },
    { k: 'small', kind: 'paid', go: (N, x) => { eventCash(x.RP, x.run, N.smallCash); x.run.loanCut += N.smallCut; } },
    { k: 'free', kind: 'free', go: (N, x) => { x.run.discount += N.discount; } }] },
  collector: { chain: 'loan', when: (N, r) => !!r.chain.loan, opts: [
    { k: 'big', kind: 'paid', go: (N, x) => { eventCash(x.RP, x.run, -N.payBig); giveCard(x.C, x.RR, x.run, x.W, x.rng, {}); x.run.next.reads += N.payReads; } },
    { k: 'small', kind: 'paid', go: (N, x) => { eventCash(x.RP, x.run, -N.paySmall); hurt(x.RP, x.run, N.smallHurt); } },
    { k: 'round', kind: 'risky', go: (N, x) => { if (!x.spar(N.tier, false)) eventCash(x.RP, x.run, -N.roundLose); } }] },
  firstto3: { when: () => true, opts: [
    { k: 'fight', kind: 'risky', go: (N, x) => { eventCash(x.RP, x.run, x.spar(N.tier, false) ? N.winCash : N.loseCash); } },
    { k: 'sit', kind: 'free', go: (N, x) => { x.run.next.breath += N.sitBreath; } },
    { k: 'seat', kind: 'free', go: (N, x) => { eventCash(x.RP, x.run, N.seatCash); x.run.reveal = true; } }] },
  partner: { when: (N, r, x) => x.beforeChamp, opts: [
    { k: 'round', kind: 'risky', go: (N, x) => { if (x.spar(7, true)) { x.run.vsChamp.reads += N.winReads; x.run.vsChamp.breath += N.winBreath; } } },
    { k: 'habit', kind: 'paid', can: (N, r) => r.cash >= N.habitPay, go: (N, x) => { pay(x.run, N.habitPay); x.run.vsChamp.reads += N.habitReads; } },
    { k: 'pads', kind: 'free', go: (N, x) => { x.run.vsChamp.breath += N.padsBreath; } }] },
};
const GAMBLES = ['spar', 'tonic'];
// the event met at an event stop: an armed chain's second part first, else a fresh one that can appear here; null = a quiet road
export function pickEvent(RP, run, map, x, rng) {
  const ok = (id) => { const E = EVENTS[id], N = RP.events.n[id]; return N.maps.includes(map) && !run.seen?.[id] && E.when(N, run, x) && !(GAMBLES.includes(id) && run.led.gambles >= RP.caps.gambles); };
  for (const id of ['callback', 'collector']) if (ok(id)) return id;
  const pool = Object.keys(EVENTS).filter((id) => !EVENTS[id].chain && ok(id));
  return pool.length ? pool[rng.int(pool.length)] : null;
}
export function options(RP, run, id, x) { const E = EVENTS[id], N = RP.events.n[id]; return E.opts.filter((o) => !o.can || o.can(N, run, x)); }
export function runEvent(RP, run, id, key, x) {
  const E = EVENTS[id], N = RP.events.n[id], o = E.opts.find((q) => q.k === key);
  run.seen = run.seen || {}; run.seen[id] = 1; run.led.events++;
  const before = { cash: run.cash, h: run.h, art: run.art }, reg = run.led.eventCash;
  o.go(N, x);
  const spent = run.cash - before.cash - (run.led.eventCash - reg);   // money paid out inside the event (not through eventCash): counts in the net
  run.led.eventCash += spent; run.led.outside += spent;
  say(run, 'event ' + id + ' -> ' + key + ' (cash ' + before.cash + '->' + run.cash + ', health ' + before.h.toFixed(2) + '->' + run.h.toFixed(2) + ', art ' + before.art + '->' + run.art + ')');
  return o;
}
