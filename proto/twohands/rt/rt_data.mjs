// RTMIX1 - every number of the real-time mix in one table (first guesses; the probe tunes them).
// Spec: ops/research/REALTIME_FIGHT_RULES_S599.md section 8.
export const D = {
  tick: 0.05, roundLen: 75, rounds: 3, breakLen: 1.5,
  hp: { head: 190, body: 240, bodyTop: 1 / 3 },   // RTMIX3 (S600): 295 -> 190 (blocks in time take more off, so a man needs less to be stopped)
  stam: { max: 100, refillLong: 8, refillIn: 5, topFloor: 70, breakStam: 30, breakTop: 25, tiredAt: 25,
    tiredSlow: 1.15, afterCast: 0.5, boxBlockDrain: 2, kdTop: 15, jabReserve: 30,
    blockFreeVsCast: 1 },   // RTMIX2 (S600): a held block taxes the refill, but not while his punch is on its way
  // band: 0 close, 1 mid, 2 long
  stance: { press: { band: 0, jab: 1.2, refill: -1 }, hold: { band: 1, jab: 1.6, refill: 0 }, box: { band: 2, jab: 1.8, refill: 1 } },
  stanceChange: 1.0, step: 0.57, backRoom: 3, backGain: 4,
  jab: { dmg: 1.4, cost: 2, through: 0.25, guardOff: 0.75, bodyShare: 0.35, floor: 15 },
  wait: 1.2,
  // COMBO: after one of YOUR power punches lands (clean or on his block) a short window opens: a DIFFERENT punch skips the wait,
  // winds up faster and costs more; the chain ends after `max` punches or when one is evaded; each chained punch adds to the wait after.
  combo: { window: 0.8, wind: 0.6, cost: 1.2, max: 3, waitPer: 0.4 },
  punches: {
    cross:    { key: '1', name: 'Cross',      h: 'head', wind: 1.1, cost: 10, dmg: 11, bands: [0, 1, 2], straight: true, cd: 0 },
    bcross:   { key: '2', name: 'Body cross', h: 'body', wind: 1.1, cost: 10, dmg: 9,  bands: [0, 1, 2], straight: true, cd: 0 },
    hook:     { key: '3', name: 'Lead hook',  h: 'head', wind: 1.3, cost: 12, dmg: 13, bands: [0, 1], cd: 0 },
    bhook:    { key: '4', name: 'Body hook',  h: 'body', wind: 1.3, cost: 12, dmg: 11, bands: [0, 1], cd: 0 },
    upper:    { key: '5', name: 'Uppercut',   h: 'head', wind: 1.4, cost: 13, dmg: 15, bands: [0], cd: 4 },
    overhand: { key: '6', name: 'Overhand',   h: 'head', wind: 1.6, cost: 16, dmg: 19, bands: [0, 1], cd: 8 },
  },
  closeLoss: 0.3,
  // RTMIX3 (S600): a block is IN TIME if it is up before the reveal - a guess as he starts (from his habits), never a reaction. A guard caught
  // at the WRONG height when the punch shows is stuck there for wrongLock s (no evade, no switch) and the punch lands 20% harder; moving
  // the guard from one height to the other takes switch s to be up.
  block: { off: 0.75, offLate: 0.4, basicPower: 0.2, pay: 0.4, raise: 0.15, breakOpen: 1.5, switch: 0.5, wrong: 0, wrongLock: 1.0 },   // RTMIX5 (v0.600.4): wrong 0.2 -> 0, a wrong guess costs the 1 s lock only
  evade: { cost: 10, cd: 6, window: 0.4 },
  // RTMIX3 (S600): a feint that FOOLS him (his guard up at that height, or he evaded it) gives the whole punch back, opens his guard for
  // open s and locks him (no evade, no guard) for lock s - the next punch finds the gap
  feint: { cost: 5, cd: 2, until: 0.7, refund: 0.5, refundFooled: 1, open: 1.6, lock: 1.6 },
  reveal: 0.25,
  // RTMIX4 set 01 (S600, live v0.600.3): a clinch started after his punch has shown smothers it (it lands at half), the man who
  // clinches pays cost stamina and nobody gets the old +stam refill (stam is read only when cost is not set)
  clinch: { perRound: 2, stam: 10, pause: 2, smother: 0.5, cost: 6 },
  open: { max: 3, fade: 5, dmg: 0.10, pierce: 0.15 },
  hurt: { dmg: 26, win: 3, dur: 3, slow: 1.2 },
  kd: { count: 4, max: 3, back: 50, safe: 4, at: 6 },   // RTMIX3: back 70 -> 50
  // left alone (no key for `idle` seconds) he fights a basic fight by himself: covers up late against some big punches, throws his
  // favourite now and then. Worse than a player, not helpless.
  auto: { idle: 3, cover: 0.6, every: 4 },
  tally: { power: 3, late: 0.27, evade: 0, jab: 0, kd: 6 },   // RTMIX3: a late-blocked punch scores 0.27 (was 1), one blocked in time 0
};
// Three opponents: never two identical fighters (numbers, home stance and habits all differ).
// RTMIX4 habits: in a situation (rt_bots sitOf: 'blocked' his last punch was blocked, 'body' a body shot just landed on him, 'ropes' the
// other man is on his ropes) he goes to that height that share of the time - read only by bots with opt.habits.
export const FIGHTERS = {
  boxer:   { name: 'Silk',  jabRate: 1.15, power: 0.96, wind: 0.92, refill: 1.05, combo: 1, home: 'box',   fav: ['cross', 'bcross', 'hook'],
    habits: { blocked: ['body', 0.75], body: ['head', 0.75], ropes: ['head', 0.65] } },
  slugger: { name: 'Iron',  jabRate: 0.9,  power: 1.08, wind: 1.0, refill: 1.0, home: 'press', fav: ['overhand', 'hook', 'bhook', 'upper'],
    habits: { blocked: ['head', 0.75], body: ['head', 0.8], ropes: ['body', 0.7] } },
  counter: { name: 'Ghost', jabRate: 1.0,  power: 1.05, wind: 1.0, refill: 1.0, combo: 0.6,  home: 'hold',  fav: ['cross', 'hook', 'bhook'],
    habits: { blocked: ['body', 0.7], body: ['body', 0.7], ropes: ['head', 0.7] } },
};
