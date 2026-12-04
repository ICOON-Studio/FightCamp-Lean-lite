/* decks_data.mjs (DECKS1, S597): the DECKS page's data, read live from the rules - which cards each discipline's deck holds, and
   whether a man can play it today. Pure (no DOM): decks.js draws it; run under node it writes scripts/ui/decks/DecksData.gd, the .exe's copy
   (node proto/twohands/decks_data.mjs). A card switched off in the rules (TUNE) is not in a deck. Nothing here runs a rule. */
import * as F4 from './core/fight4_rules.mjs';
import * as FM from './core/fight4m_data.mjs';

/* the boxing deck's defences and moves (the fight's own answer and step cards; their names as the fight says them) */
export const BOX_DEF = { guard: 'Guard', blockhigh: 'Block high', blocklow: 'Block low', slip: 'Slip', roll: 'Roll', clinch: 'Clinch', takeit: 'Take it', in: 'Step in', back: 'Step back', circle: 'Circle out', feint: 'Feint' };
/* the paintings: the fight's look-B cards (img/cards_b) by card id - the boxing deck's */
export const ART = { feint: 'feint', jab: 'jab', stiff: 'stiff', cross: 'cross', hook: 'hook', check: 'check', rhook: 'rhook', upper: 'upper', over: 'over', bjab: 'bjab', bhook: 'bhook', bcross: 'bjab',
  guard: 'guard', in: 'stepin', back: 'back', circle: 'circle', blockhigh: 'blockhigh', blocklow: 'blocklow', slip: 'slip', roll: 'roll', clinch: 'clinch', takeit: 'takeit',
  };
/* DECKS2 (S597, owner: "wrestlers are wearing gloves, you need to check all of them"): every other deck shows its OWN paintings - its
   sport's gear and place (kickboxing / muay thai: boxing gloves, barefoot, ring; wrestling: singlet, shoes, round mat; bjj: gi, tatami;
   mma: open-finger gloves, cage) - as <pre><card id>, with a few of its own (OWN_X). A card with none shows no painting: never the boxer's. */
const STRIKES = ['jab', 'bjab', 'cross', 'hook', 'over', 'upper', 'bhook', 'lowk', 'bodyk', 'headk', 'teep', 'knee', 'hknee', 'elbow'];
/* DECKS4: the ground and hold strikes had no painting (the .exe MMA browser showed five blank cards) */
const GNP = ['gpunch', 'bpunch', 'gbody', 'hhit'];
const GRAPPLES = ['shot', 'tie', 'lock', 'pull', 'tsub', 'gsub'];
export const OWN = { kb_: STRIKES, wr_: ['shot', 'tie', 'lock'], bjj_: ['pull', 'tsub', 'gsub'], mma_: [...STRIKES, ...GRAPPLES, ...GNP] };
/* DECKS4 (critic DECKS3C: the fan covered a fighter on 6 of 7 tiles): each painting names the corner it leaves empty (fanAt: tl / tr / bl / br)
   and where its men are (men: [x0, y0, x1, y1] as parts of the painting box); the fan (about 22% of the tile) sits in that corner and
   decks_screen_test fails if it touches a man's box. */
export const FAN_AT = {
  boxing: ['br', [[0.04, 0.1, 0.68, 1]]], kickboxing: ['br', [[0.06, 0.08, 0.71, 1]]], muaythai: ['br', [[0.2, 0, 0.65, 1]]],
  wrestling: ['tr', [[0.1, 0, 0.72, 1], [0.72, 0.62, 0.9, 1]]], bjj: ['br', [[0.05, 0, 0.71, 0.9]]], mma: ['tl', [[0.24, 0.08, 1, 1]]],
  karate: ['br', [[0.02, 0, 0.82, 0.62], [0.02, 0.62, 0.7, 1]]] };
const OWN_X = { muaythai: { tie: 'mt_tie' } };
const artOf = (deck, id) => (deck.rules === 'f4' ? ART[id] || '' : (OWN_X[deck.id] || {})[id] || ((OWN[deck.pre] || []).includes(id) ? deck.pre + id : ''));
const PUNCH = ['jab', 'bjab', 'cross', 'hook', 'over', 'upper', 'bhook'];
const on = (c) => !c.sw || FM.TUNE[c.sw] !== 0;
const mm = (ids) => ids.filter((id) => FM.CARDS[id] && on(FM.CARDS[id]));
const boxIds = () => Object.keys(F4.CARDS).filter((id) => (id !== 'bcross' || F4.TUNE.outBody) && !F4.CARDS[id].kb).concat(Object.keys(BOX_DEF).filter((id) => id !== 'feint' || F4.TUNE.feint));
/* status: ready = PLAY opens the fight with it; test = its rules are built and bot-tested, the fight screen does not deal it yet; soon = no rules */
export const DECKS = [
  { id: 'boxing', n: 'BOXING', col: '#c8202c', st: 'ready', play: 'fight4.html', fan: ['jab', 'cross', 'hook'], rules: 'f4', ids: boxIds(),
    tip: 'Punches, blocks, slips and steps. The fight you play today.' },
  { id: 'kickboxing', n: 'KICKBOXING', col: '#e0661c', st: 'ready', play: 'fight4.html?deck=kickboxing', pre: 'kb_', fan: ['lowk', 'headk', 'bodyk'], rules: 'f4m', ids: mm([...PUNCH, 'lowk', 'bodyk', 'headk', 'teep', 'knee']),   /* KICKFIGHT1 (S597): READY - the fight screen deals it (fight4_rules deck 'kickboxing') */
    tip: 'The punches plus low, body and head kicks and the teep.' },
  { id: 'muaythai', n: 'MUAY THAI', col: '#b8326e', st: 'test', pre: 'kb_', fan: ['knee', 'hknee', 'elbow'], rules: 'f4m', ids: mm([...PUNCH, 'lowk', 'bodyk', 'headk', 'teep', 'knee', 'hknee', 'elbow', 'tie', 'pummel', 'out', 'kneeshot']),
    tip: 'Kickboxing plus the clinch: knees, elbows, the tie-up.' },
  { id: 'wrestling', n: 'WRESTLING', col: '#2f7d3a', st: 'test', pre: 'wr_', fan: ['shot', 'tie', 'lock'], rules: 'f4m', ids: mm(Object.keys(FM.CARDS).filter((id) => FM.CARDS[id].sk === 'wrestle')),
    tip: 'Takedowns, the clinch, holding him down and getting up.' },
  { id: 'bjj', n: 'BJJ', col: '#5a3fb0', st: 'test', pre: 'bjj_', fan: ['pull', 'gsub', 'tsub'], rules: 'f4m', ids: mm(Object.keys(FM.CARDS).filter((id) => FM.CARDS[id].sk === 'bjj')),
    tip: 'Pull guard, pass, sweep and submit.' },
  { id: 'mma', n: 'MMA', col: '#1f5fbf', st: 'test', pre: 'mma_', fan: ['shot', 'headk', 'tsub'], rules: 'f4m', ids: mm(Object.keys(FM.CARDS)),
    tip: 'Every card above in one deck: standing, clinch and ground.' },
  { id: 'karate', n: 'KARATE', col: '#6b7488', st: 'soon', fan: [], rules: '', ids: [],
    tip: 'No karate rules yet.' },
];
export const STATUS = { ready: 'READY', test: 'IN TESTING', soon: 'COMING SOON' };
/* why PLAY is grey, in plain words (the hover) */
export const NOPLAY = { test: 'Its rules are built and played by bots; the fight screen does not deal these cards yet.', soon: 'There are no karate rules yet: nothing to play.' };
const WHERE = { stand: 'standing', clinch: 'in the clinch', top: 'on top', bot: 'underneath', hold: 'in a hold' };
/* one card as plain data: name, cost, kind, numbers, where it is played */
export function card(deck, id) {
  if (deck.rules === 'f4' && BOX_DEF[id]) return { id, n: BOX_DEF[id], cost: id === 'takeit' ? 0 : 1, kind: id === 'feint' ? 'trick' : ['in', 'back', 'circle'].includes(id) ? 'move' : 'defence', art: ART[id] || '' };
  const c = (deck.rules === 'f4' || (deck.id === 'kickboxing' && F4.CARDS[id]) ? F4.CARDS : FM.CARDS)[id];   /* KICKFIGHT1: the kickboxing fight plays fight4's numbers */
  const o = { id, n: c.n, cost: c.cost, art: artOf(deck, id), where: (c.at || ['stand']).map((a) => WHERE[a]).filter(Boolean).join(', ') };
  if (c.dmg != null) Object.assign(o, { kind: c.line === 'kick' ? 'kick' : c.line === 'knee' || c.line === 'elbow' ? c.line : 'punch', hit: c.hit, dmg: c.dmg, crit: c.crit });
  else if (c.ans) o.kind = 'answer';
  else Object.assign(o, { kind: c.g === 'sub' ? 'submission' : 'grapple', base: c.base });
  return o; }
export const deckCards = (d) => d.ids.map((id) => card(d, id));
/* the .exe's copy, one card a line (the 500-line rule) */
const gd = (o) => '{\n\t"made": ' + JSON.stringify(o.made) + ',\n\t"status": ' + JSON.stringify(o.status) + ',\n\t"noplay": ' + JSON.stringify(o.noplay) + ',\n\t"decks": [\n'
  + o.decks.map((d) => '\t\t{"id": ' + JSON.stringify(d.id) + ', "n": ' + JSON.stringify(d.n) + ', "col": ' + JSON.stringify(d.col) + ', "st": ' + JSON.stringify(d.st) + ', "tip": ' + JSON.stringify(d.tip) + ', "fan": ' + JSON.stringify(d.fan) + ', "fan_at": ' + JSON.stringify(d.fan_at) + ', "men": ' + JSON.stringify(d.men) + ', "cards": [\n'
    + d.cards.map((c) => '\t\t\t' + JSON.stringify(c)).join(',\n') + (d.cards.length ? '\n' : '') + '\t\t]}').join(',\n') + '\n\t]\n}';
export const dump = () => ({ made: 'node proto/twohands/decks_data.mjs (DECKS1)', status: STATUS, noplay: NOPLAY,
  decks: DECKS.map((d) => ({ id: d.id, n: d.n, col: d.col, st: d.st, tip: d.tip, fan: d.fan, fan_at: FAN_AT[d.id][0], men: FAN_AT[d.id][1], cards: deckCards(d) })) });
if (typeof process !== 'undefined' && process.argv && /decks_data\.mjs$/.test(process.argv[1] || '')) {
  const fs = await import('node:fs'), url = await import('node:url'), path = await import('node:path');
  const out = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '../../scripts/ui/decks/DecksData.gd');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, 'extends RefCounted\n## DECKS1: the decks of the DECKS screen, WRITTEN by node proto/twohands/decks_data.mjs from the rules (never edit by hand;\n## decks_screen_test checks the counts against F4Data).\n\nconst DATA := ' + gd(dump()) + '\n'); console.log('DECKS_DUMP', out, DECKS.map((d) => d.id + ' ' + d.ids.length).join(', ')); }
