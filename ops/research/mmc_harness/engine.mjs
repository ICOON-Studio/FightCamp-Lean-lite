// MMCPLAY1 (our code): run the demo's own rules offline, from the scratch copy made by extract.mjs.
// A virtual clock (Date.now / performance.now / timers) lets a bout run in seconds; their server is never loaded.
// Nothing is written: comms is a recorder, the server stub has empty save functions.
const ROOT = (process.env.MMC_X || 'E:/FightCamp/wt_tmp/mmc_x').replace(/\\/g, '/');
const B = 'file:///' + ROOT + '/dist/src/';

// ---- seeded Math.random (MMC_SEED) so a bout can be replayed move by move (play_by_message) -------
if (process.env.MMC_SEED) {
  let a = (+process.env.MMC_SEED >>> 0) || 1;
  Math.random = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---- virtual clock -------------------------------------------------------------------------------
let now = 1_800_000_000_000;
const timers = []; let tid = 1;
const realSetTimeout = globalThis.setTimeout;
Date.now = () => now;
globalThis.performance.now = () => now - 1_800_000_000_000;
globalThis.setTimeout = (fn, ms = 0, ...a) => { const id = tid++; timers.push({ id, at: now + Math.max(0, +ms || 0), fn, a }); return id; };
globalThis.clearTimeout = (id) => { const i = timers.findIndex((t) => t.id === id); if (i >= 0) timers.splice(i, 1); };
globalThis.setInterval = (fn, ms) => { const id = tid++; const rep = () => { fn(); timers.push({ id, at: now + ms, fn: rep, a: [] }); }; timers.push({ id, at: now + ms, fn: rep, a: [] }); return id; };
globalThis.clearInterval = globalThis.clearTimeout;
const flush = () => new Promise((r) => realSetTimeout(r, 0));
export async function advance(ms) {
  const end = now + ms;
  for (;;) {
    timers.sort((x, y) => x.at - y.at);
    const t = timers[0];
    if (!t || t.at > end) break;
    timers.shift(); now = Math.max(now, t.at);
    try { await t.fn(...t.a); } catch (e) { console.error('timer error', e?.message); }
    await flush();
  }
  now = end; await flush();
}

// ---- their modules -------------------------------------------------------------------------------
const quiet = console.log; console.log = () => {};
export const L = await import(B + 'logic.js');
export const C = await import(B + 'cards.js');
export const T = (await import(B + 'templateDecks.js')).TemplateDecks;
export const SP = await import(B + 'singleplayer/logic.js');
export const AI = await import(B + 'ai.js');
export const RNG = await import(B + 'rng.js');
const SPM = await import(B + 'singleplayer/singleplayer.js');
console.log = quiet;
// their campaign opponents (an AI with its own rules and its own deck list), by match id: coach-1 coach-3 match-3 match-4 ...
export const CAMPAIGN = Object.fromEntries((SPM.allSpMatchContent?.matches || []).map((m) => [m.id, m.scenario?.opponent?.ai]).filter((x) => x[1]));

let idn = 0; const newId = () => 'id' + (++idn) + '-' + Math.floor(Math.random() * 1e6);

// their starter decks are already built (originalSet + piles): copy one with fresh card ids per bout
const pile = (p) => ({ originalSet: p.originalSet.map((c) => ({ ...c, id: newId() })), drawPile: [], exilePile: [], discardPile: [] });
const copyDeck = (d) => ({ ...d, id: newId(), perks: [...d.perks], standardCards: pile(d.standardCards), grapplingCards: pile(d.grapplingCards) });
// OUR test variant "<deck>+D": the starter deck with 8 cards swapped for 2 each of their distance / clinch cards
// (Push kick, Disengage, Pursue, Clinch), none of which is in any starter deck. Removed: 8 cards spread over the most
// numerous names, so the deck stays 50 cards.
const DIST = ['PushKick', 'Disengage', 'Pursue', 'Clinch'];
function deckFor(name) {
  if (CAMPAIGN[name]) return L.createDeck(CAMPAIGN[name].deck);   // what their server does for a campaign AI
  const [base, v] = name.split('+'); const d = T[base]; if (!d) throw new Error('no deck ' + name); if (!v) return d;
  const set = d.standardCards.originalSet.slice(); const count = {}; for (const c of set) count[c.name] = (count[c.name] || 0) + 1;
  for (let k = 0; k < 8; k++) { const top = Object.entries(count).sort((a, b) => b[1] - a[1])[0][0]; count[top]--; set.splice(set.findIndex((c) => c.name === top), 1); }
  for (const key of DIST) for (let k = 0; k < 2; k++) { const c0 = C.Cards[key]; set.push({ ...(typeof c0 === 'function' ? c0() : c0) }); }
  return { ...d, name: d.name + ' +distance', standardCards: { ...d.standardCards, originalSet: set } };
}

// a fresh fighter, the same fields their server gives a new player (our list of them)
function fighter(name, deckDef, restStamina = 30) {
  const p = {
    playerData: undefined, autoPassEnabled: false, receivedDmgs: { hp: 0, hhp: 0, stamina: 0 }, scoreForTieSituation: 0,
    statusHistory: {}, _notResolved: false, username: name, id: newId(), maxCardsInHand: 10, bodyKnockoutMultiplier: 1,
    judgePointMultiplier: 1, exchangeLengthStaminaCostMultiplier: 1, cardDrawAlters: [], achievementsCompleted: {},
    healthMax: 100, health: 100, staminaMax: 100, stamina: 100, _staminaDisplayForOpponent: 100, hhpMax: 100, hhp: 100,
    gr: 10, grMax: 10, cards: [], exilePile: [], discardPile: [], deck: copyDeck(deckDef), drawPile: [], statuses: [],
    allowCreateDistance: true, gatherTrainingData: false, restRecoverStats: { stamina: restStamina, hp: 0, hhp: 0 },   // their server: +30 stamina at each rest
  };
  // what their server does when a fighter joins: perks may cap the bars, the draw piles are filled from the deck
  const cap = (key, start) => p.deck.perks.reduce((m, k) => Math.min(m, k[key] ?? Number.MAX_SAFE_INTEGER), start);
  p.healthMax = p.health = cap('maxHP', 100); p.staminaMax = p.stamina = cap('maxStamina', 100); p.hhpMax = p.hhp = cap('maxHHP', 100);
  p._staminaDisplayForOpponent = p.stamina;
  p.deck.standardCards.drawPile = p.deck.standardCards.originalSet.slice();
  p.deck.grapplingCards.drawPile = p.deck.grapplingCards.originalSet.slice();
  p.drawPile = p.deck.standardCards.drawPile.slice();
  return p;
}

// comms: everything the rules send to the screens lands here (the 'events' list); nothing leaves the process
export function makeComms(onEvent) {
  return new Proxy({}, { get: (_t, k) => (k === 'then' ? undefined : (...a) => onEvent?.(String(k), a) ?? {}) });
}

export function deckNames() { return Object.keys(T); }

// build a match the way their server's createGame does (fields in our order; scenario-free)
export function makeGame({ deck1 = 'Combos', deck2 = 'LegDecimator', name1 = 'Red', name2 = 'Blue', mode = 'normal', ai1 = 'medium', ai2 = 'medium', seed, restStamina = 30 } = {}) {
  // restStamina 0 = the S577 harness bug (kept only to replay bouts started before the fix)
  const p1 = fighter(name1, deckFor(deck1), restStamina), p2 = fighter(name2, deckFor(deck2), restStamina);
  const s = seed ?? (process.env.MMC_SEED ? 'mmc' + process.env.MMC_SEED : RNG.makeSeed());
  const first = Math.random() < 0.5 ? p1 : p2, second = first === p1 ? p2 : p1;
  const game = {
    eventLog: [], seed: s, _rngState: s, _spectate: [], _timeline: { p1Id: p1.id, p2Id: p2.id, snapshots: [], events: [] },
    gameTimeEnd: undefined, isCoaching: false, mulliganEnabled: false, restEnabled: true, showDecks: false,
    timestampTurnChange: Date.now(), isTutorial: false, isCustomMatch: false, showPreviousInstructions: false,
    settings: { animationSpeed: 1 }, isRest: false, id: newId(), AIs: [], player1: p1, player2: p2, paused: false,
    lobbyActive: false, winner: undefined, activePlayerId: undefined,
    activeExchange: { exchangeIndex: 0, previousChainLinks: [], activeChainLink: { id: newId(), initiatorId: first.id, responderId: second.id, playStack: [], phase: 'choose-attack+predict', events: [], predictionPassed: false, flags: [], setNextInitiatorEffects: [], initiativeExtraDetails: [] } },
    previousExchanges: [], counterTimeStart: undefined, gameTimeStart: undefined, mode, includeGrappling: true,
    round: 0, roundCount: 4, turnIndex: 0, fightState: 'standing', grapplingState: undefined, scenario: undefined, testML: false,
  };
  const ai = (p, diff, deck) => (CAMPAIGN[deck] ? CAMPAIGN[deck] : SP.createAI({ id: 'ai-' + p.id, name: p.username, deck: deckFor(deck), difficulty: diff }));
  if (ai1) game.AIs.push({ playerId: p1.id, ai: ai(p1, ai1, deck1) });
  if (ai2) game.AIs.push({ playerId: p2.id, ai: ai(p2, ai2, deck2) });
  return game;
}

export async function startGame(comms, game) {
  game.gameTimeStart = Date.now(); game.round = 1; game.activePlayerId = game.activeExchange.activeChainLink.initiatorId;
  game.counterTimeStart = Date.now(); game.lobbyActive = true;
  await settle(() => L.startExchange(comms, game));
}

export const clock = () => now;

// run one of their async calls while the virtual clock moves (their rules may wait on waitMs inside it)
export async function settle(fn, step = 100, maxMs = 600000) {
  let done = false, err; const p = Promise.resolve().then(fn).catch((e) => { err = e; }).finally(() => { done = true; });
  for (let t = 0; !done && t < maxMs; t += step) await advance(step);
  await p; if (err) throw err; if (!done) throw new Error('their rules did not settle in ' + maxMs + ' ms');
}
export const tick = (comms, game) => settle(() => L.gameTick(comms, game), 50);
