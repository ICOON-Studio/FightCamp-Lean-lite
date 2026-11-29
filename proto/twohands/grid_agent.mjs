// GRID AGENT PROTOCOL (S580, owner relaying Fable: "make the game so that various AI agents can enjoy and compete vs each
// other in the game"). Any agent plays the grid fight from words or JSON - no page, no clicks. Pure: no DOM, no I/O.
//   observe(G, k)  -> a JSON view for fighter k: what a player on the page sees (never his hidden counter or guard zone)
//   describe(G, k) -> the same view in plain words + the rules an agent needs + how to answer (one line)
//   parsePlan(txt) -> a turn plan: [{kind:'step',x,y} | {kind:'card',card} | {kind:'lock'} | {kind:'end'}]
//   playTurn(G, k, plan) -> plays the plan for k until his turn ends; an illegal step or card ends the turn there (said in
//                     the log, so a sloppy agent loses tempo, not the bout). Returns { done, refused: [why, ...] }.
// Both corners are free (no committed "next turn" shown): agent v agent is a fair duel on the same rules as the page.
import { TUNE, apTurn, CARDS, N, ROUNDS, TURNS, RANGE, STYLE_N, PERK, dist, deck, why, act, stepCost, spd, pow, conditionTags } from './grid_rules.mjs';

const ZONE = { head: 'head', body: 'body' };
const cardRow = (G, k, id) => { const f = G.f[k], C = CARDS[id], w = G.turn === k ? why(G, { kind: 'card', card: id }) : 'not your turn';
  return { id, name: C.n, type: { A: 'punch', C: 'counter', F: 'feint', D: 'defence' }[C.type], ap: C.ap, stamina: C.st, cooldown: C.cd,
    reach: C.reach ? C.reach.map(RANGE) : null, damage: C.dmg || 0, zone: ZONE[C.zone] || null, kind: C.kind || C.answers || null, usable: !w, why_not: w || null, text: C.t }; };
const fighter = (G, k, me) => { const f = G.f[k];
  return { name: f.n, style: STYLE_N[f.style], perk: PERK[f.style], at: { x: f.x, y: f.y }, head: [f.head, f.headMax], body: [f.body, f.bodyMax],
    stamina: [f.st, f.stMax], action_points: G.turn === k ? f.ap : null, guard_blocks: f.guard, momentum: f.mom, planted: !!f.locked, lead_next_turn: !!f.lead,
    attributes: { ...f.a }, now: { speed: spd(f), power: pow(f) }, condition: conditionTags(f).map((c) => c.s), skill: { ...(f.skill || {}) }, cooling: { ...f.cool }, ...(me ? { my_hidden_counter: f.stance ? CARDS[f.stance.card].n : null } : { counters_seen: f.ctrSeen }) }; };

export function observe(G, k) { const f = G.f[k], o = G.f[1 - k], d = dist(f, o), steps = [];
  if (G.turn === k && !G.over) for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const x = f.x + dx, y = f.y + dy; if ((!dx && !dy) || why(G, { kind: 'step', x, y })) continue; steps.push({ x, y, cost: stepCost(G, k, x, y), distance_after: dist({ x, y }, o) }); }
  const log = G.log.filter((l) => !l.secret || l.k === k).slice(-14).map((l) => `${l.k < 0 ? 'Ref' : l.k === k ? 'You' : 'Him'}: ${l.t}`);
  return { round: G.round, of_rounds: ROUNDS, turn_in_round: Math.floor(G.half / 2) + 1, of_turns: TURNS, your_turn: G.turn === k, over: G.over, judges: { you: G.score[k], him: G.score[1 - k] },
    landed_this_round: { you: G.roundDealt[k], him: G.roundDealt[1 - k] }, board: N, distance: d, range: RANGE(d), you: fighter(G, k, true), him: fighter(G, 1 - k, false),
    cards: deck(f).map((id) => cardRow(G, k, id)), steps, can_plant: G.turn === k && !why(G, { kind: 'lock' }), can_push: G.turn === k && !why(G, { kind: 'push' }), can_spin: G.turn === k && !why(G, { kind: 'spin' }), can_clinch: G.turn === k && !why(G, { kind: 'clinch' }), can_angle: G.turn === k && !why(G, { kind: 'angle' }), can_lean: G.turn === k && !why(G, { kind: 'lean' }), log }; }

const mapOf = (G, k) => { const rows = []; for (let y = 0; y < N; y++) { let r = `${y} `; for (let x = 0; x < N; x++) r += G.f[k].x === x && G.f[k].y === y ? ' Y' : G.f[1 - k].x === x && G.f[1 - k].y === y ? ' H' : ' .'; rows.push(r); } return ['   ' + [...Array(N).keys()].join(' '), ...rows].join('\n'); };

export const RULES = [
  'PUNCHER\'S CHANCE - the grid fight. Two boxers on a 7x7 ring, 3 rounds of 6 turns each; the turns alternate.',
  'Distance = the larger of the x and y gaps: 1 close, 2 mid, 3 long, 4+ far. A punch only lands if the distance is in its reach.',
  (TUNE.apRamp ? `Action points grow each turn of a round: ${TUNE.apRamp}, then +1 a turn up to ${apTurn()} (every round starts again at ${TUNE.apRamp}).` : `Each turn you have ${apTurn()} action points.`) + ' A step to a neighbour tile costs 1 (your style makes one step a turn free). Cards cost points and stamina.',
  'Action points you do not spend become your GUARD: each blocks 1 damage of his punches until your next turn (each block costs you 1 stamina).',
  'Counters are set face down: Slip & Cross answers a straight, Pull Counter a hook, Check Hook a man stepping in to mid. He cannot see yours; you cannot see his.',
  'A Feint kills a set counter or takes 1 off his guard, and gives you +1 action point next turn. The same punch twice in a turn costs +1 point.',
  'Condition: every 5 damage to the body takes 1 off his speed; under a third of his stamina he loses 1 power and 1 speed; a head punch of 5+ ROCKS him (no counters and half his guard until his own turn ends).',
  'Win by knockout (head or body to 0) or on the judges: each round goes 10-9 to the man who landed more.',
].join('\n');
export const HOWTO = 'Answer with ONE line: your actions for this turn in order, separated by ";". Actions: "step X Y" (a tile from your step list), a card id (e.g. "jab"), "plant" (Plant your feet), "end". Example: step 3 4; jab; cross; end';

// S580 league asks: Ziva - each step tile with its range and the punches that reach from it; Opus - cooldowns beside the plan
export function describe(G, k, memory = '', rules = true) { const O = observe(G, k), Y = O.you, H = O.him, hp = (v) => `${v[0]}/${v[1]}`;
  const fl = (F, me) => `${F.name} (${F.style}) at x${F.at.x} y${F.at.y} - head ${hp(F.head)}, body ${hp(F.body)}, stamina ${hp(F.stamina)}${me && F.action_points != null ? `, ${F.action_points} action points` : ''}${F.guard_blocks ? `, guard blocks ${F.guard_blocks}` : ''}${F.momentum ? `, momentum ${F.momentum}` : ''}${F.planted ? ', PLANTED' : ''}${F.lead_next_turn ? ', has the Lead (+1 point next turn)' : ''}. Power ${F.attributes.power}, hand & foot speed ${F.attributes.speed}, reach ${F.attributes.reach}, chin ${F.attributes.chin}, cardio ${F.attributes.cardio}, flexibility ${F.attributes.flex}, base ${F.attributes.base}${F.now.speed !== F.attributes.speed || F.now.power !== F.attributes.power ? ` - NOW hand & foot speed ${F.now.speed}, power ${F.now.power}` : ''}${F.condition.length ? ` [${F.condition.join('; ')}]` : ''}; skill: ${Object.entries(F.skill).map(([d, v]) => `${d} ${v}`).join(', ')}.${me ? ` Perk: ${F.perk}${F.my_hidden_counter ? ` Your hidden counter: ${F.my_hidden_counter}.` : ''}` : ` Counters of his you have seen: ${F.counters_seen}.`}`;
  return [...(rules ? [RULES, ''] : ['(rules: grid_play help, or the first view of the bout)', '']), ...(memory ? [memory, ''] : []),
    `ROUND ${O.round} of ${O.of_rounds}, turn ${O.turn_in_round} of ${O.of_turns}. Judges so far: you ${O.judges.you} - him ${O.judges.him}. Landed this round: you ${O.landed_this_round.you} - him ${O.landed_this_round.him}.`,
    `YOU: ${fl(Y, true)}`, `HIM: ${fl(H, false)}`, `Distance ${O.distance} (${O.range}). Map (Y = you, H = him):`, mapOf(G, k), '',
    `FROM WHERE YOU STAND (${O.range}): ${O.cards.filter((c) => c.type === 'punch' && c.usable).map((c) => c.id).join(', ') || 'no punch reaches'}. COOLING DOWN: ${Object.entries(Y.cooling).map(([c, n]) => `${CARDS[c] ? CARDS[c].n : c} back ${n <= 1 ? 'next turn' : `in ${n} turns`}`).join(', ') || 'nothing'}.`,
    'YOUR CARDS:', ...O.cards.map((c) => `  ${c.id}: ${c.name} - ${c.ap} pts, ${c.stamina} stamina${c.reach ? `, reach ${c.reach.join('/')}` : ''}${c.damage ? (c.zone ? `, ${c.damage} to the ${c.zone}` : `, lands ${c.damage} when it answers`) : ''}${c.cooldown ? `, cooldown ${c.cooldown}` : ''}. ${c.usable ? 'USABLE NOW' : `not now: ${c.why_not}`}. ${c.text}`),
    `STEPS YOU CAN TAKE NOW (each tile: its range and what reaches from there): ${O.steps.map((s) => { const r = RANGE(s.distance_after), hits = O.cards.filter((c) => c.type === 'punch' && c.reach && c.reach.includes(r) && !(c.why_not || '').startsWith('cooling')).map((c) => c.id); return `(${s.x} ${s.y}) cost ${s.cost} -> ${r}${hits.length ? `: ${hits.join(', ')} reach` : ': no punch reaches'}`; }).join('; ') || 'none'}${O.can_plant ? '. You can also "plant".' : ''}${O.can_push ? ' "push" (1 point, 1 stamina: he goes one tile straight back, you follow; ropes pin him, base 8+ may hold).' : ''}${O.can_spin ? ' "spin" (2 points, 1 stamina: swap places with him if your hand & foot speed or flexibility is above his).' : ''}${O.can_clinch ? ' "clinch" (1 point, +1 stamina: you hold him, the referee breaks you to Mid, your turn ends).' : ''}${O.can_angle ? ' "angle" (1 point, 1 stamina: step around him; your next punch this turn goes past his guard and his counter).' : ''}`,
    'LAST EVENTS:', ...O.log.map((l) => `  ${l}`), '', HOWTO].join('\n'); }

const ALIAS = Object.fromEntries(Object.entries(CARDS).flatMap(([id, C]) => [[id, id], [C.n.toLowerCase(), id], [C.n.toLowerCase().replace(/[^a-z]/g, ''), id]]));
export function parsePlan(txt) { const line = String(txt || '').split('\n').map((s) => s.trim()).filter(Boolean).find((s) => /step|end|plant|;|[a-z]/i.test(s)) || 'end', out = [];
  for (let part of line.replace(/^[^a-z]*(actions?|answer|plan)\s*:\s*/i, '').split(/[;|]+/)) { part = part.trim().toLowerCase().replace(/[."'`*]/g, '');
    if (!part) continue; let m;
    if ((m = /^(?:step|move)\s*(?:to\s*)?\(?\s*(\d)\s*[ ,]\s*(\d)\s*\)?/.exec(part))) out.push({ kind: 'step', x: +m[1], y: +m[2] });
    else if (/^(end|pass|guard|done|end turn)$/.test(part)) { out.push({ kind: 'end' }); break; }
    else if (/^plant/.test(part)) out.push({ kind: 'lock' });
    else if (/^push|^walk/.test(part)) out.push({ kind: 'push' });
    else if (/^spin/.test(part)) out.push({ kind: 'spin' });
    else if (/^clinch|^tie/.test(part)) out.push({ kind: 'clinch' });
    else if (/^lean/.test(part)) out.push({ kind: 'lean' });
    else if (/^angle|^take the angle/.test(part)) out.push({ kind: 'angle' });
    else { const id = ALIAS[part] || ALIAS[part.replace(/[^a-z]/g, '')]; out.push(id ? { kind: 'card', card: id } : { kind: 'bad', what: part }); } }
  return out; }

// S580 (Fable's change: 'check the whole plan before playing any of it ... send the line back with the reason'): a dry run on a copy
export function checkPlan(G, k, plan) { const C = structuredClone(G); return playTurn(C, k, plan).refused; }
export function playTurn(G, k, plan) { const refused = [], mark = `${G.round}.${G.half}`, same = () => !G.over && G.turn === k && `${G.round}.${G.half}` === mark; let n = 0;   /* S580 BUG FIX (Fable: 'my opening turn was skipped twice'): only THIS turn - when his turn ended a round and he lost it, he opens the next one, and that new turn was ended too */
  for (const a of plan) { if (!same() || n++ > 12) break;
    if (a.kind === 'bad') { refused.push(`"${a.what}" is not an action`); break; }
    const w = why(G, a); if (w) { refused.push(`${a.kind === 'step' ? `step ${a.x} ${a.y}` : a.card || a.kind}: ${w}`); break; }
    const d0 = dist(G.f[k], G.f[1 - k]), rd = G.round, half = G.half; act(G, a); (G.acts ||= []).push({ k, kind: a.kind, card: a.card, d0, d1: dist(G.f[k], G.f[1 - k]), round: rd, half }); }   /* S580: what each man did, for grid_memory (summary + scouting) */
  if (same()) { if (refused.length) G.log.push({ k, t: `(turn ends: ${refused[0]})`, round: G.round }); act(G, { kind: 'end' }); }
  return { done: true, refused }; }
