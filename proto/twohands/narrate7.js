/* narrate7.js (NARRATE7, S597, METHOD: "the WHY comes from the rules, not from the log") - the narrator WORDS the rules' own record.
   core/fight4_rules.mjs causeOf() writes, on every exchange's lead line, what decided it (cause: the top one, then the first failure
   before it or the next, then one more) and every punch line carries what its dice met (c). This file turns those records into
   words: the WHY (at most two lines), the hurt-choice line before he clicks, the net headline, the third-person NEXT rule and the
   round story (one pattern, one turning point, one plan). Nothing here reads the log to guess a cause.
   TWO HOMES OF ONE THING: scripts/rules/fight4/F4NarrateCause.gd says the same words (tests/fight4_narrate_test.gd, 0 differences). */
const PN = (N, id) => (N.CARDS[id] ? N.CARDS[id].n : String(id));
const me = (N, k) => k === N.me && !N.spec;
const Who = (N, k) => (me(N, k) ? 'You' : N.names[k]), who = (N, k) => (me(N, k) ? 'you' : N.names[k]);
const Whose = (N, k) => (me(N, k) ? 'Your' : N.names[k] + "'s"), whose = (N, k) => (me(N, k) ? 'your' : N.names[k] + "'s");
const him = (N, k) => (me(N, k) ? 'you' : 'him'), his = (N, k) => (me(N, k) ? 'your' : 'his'), are = (N, k) => (me(N, k) ? 'are' : 'is');
const RNG = ['', 'Close', 'Mid', 'Long', 'out of reach'];
const DEFW = { block_head: 'blocked high', block_body: 'blocked low', slip: 'slipped', roll: 'rolled', back: 'stepped back', in: 'stepped in', cover: 'covered up' };
const DEFN = { block_head: 'high block', block_body: 'low block', slip: 'slip', roll: 'roll', cover: 'cover', guard: 'guard', back: 'step back', in: 'step in' };
const TOPW = { counter: 'a counter', 'he is punching': 'he was punching too', 'he is hurt': 'he was already hurt', 'he has no stamina': 'he had no stamina', 'the ropes': 'he was on the ropes',
  'behind the jab': 'behind the jab', 'after the body punch': 'after the body punch', 'at full reach': 'at full reach', 'guard broken': 'his guard was broken', 'the press': 'the press',
  'he moved into it': 'he moved into it', fresh: 'still fresh', 'the lead holds': 'the lead held', 'body work': 'body work' };
const land = (x) => x.res === 'hit' || x.res === 'crit';
const ln = (N, x) => `${whose(N, x.by)} ${PN(N, x.id)}`;
/* one record -> [words, voice key] */
export function wordOf(N, x) { const C = N.CARDS, c = C[x.id] || {};
  if (x.k === 'def') {
    if (x.a === 'slip' || x.a === 'roll') return [`${Who(N, x.d)} ${x.a === 'roll' ? 'rolled under' : 'slipped'} ${x.n > 1 ? `${x.n} of ${whose(N, x.by)} punches` : ln(N, x)} - a ${x.a === 'roll' ? 'roll beats hooks' : 'slip beats straight punches'}.`, null];
    if (x.a === 'back') return [`${Who(N, x.d)} stepped back - ${ln(N, x)} could not reach.`, null];
    if (x.res === 'checked') return [`${Who(N, x.d)} checked ${ln(N, x)} with ${his(N, x.d)} shin.`, 'an_guard'];
    if (x.a === 'guard') return [`${Whose(N, x.d)} guard was up - ${ln(N, x)} hit the gloves.`, 'an_guard'];
    if (x.a === 'cover') return [`${Who(N, x.d)} covered up - ${x.n > 1 ? `${x.n} of ${whose(N, x.by)} punches` : ln(N, x)} hit the gloves${x.gb ? `, and ${his(N, x.d)} guard broke` : ''}.`, 'an_guard'];
    return [`${Who(N, x.d)} ${x.a === 'block_body' ? 'blocked low' : 'blocked high'} - ${x.n > 1 ? `${x.n} of ${whose(N, x.by)} punches` : ln(N, x)} went ${c.zone === 'body' ? 'to the body' : 'to the head'}, right into the gloves${x.gb ? `, and ${his(N, x.d)} guard broke` : ''}.`, 'an_guard']; }
  if (x.k === 'wrong') {
    if (x.a === 'slip') return [`${Who(N, x.d)} slipped, but ${ln(N, x)} ${c.line === 'up' ? 'came from below' : c.line === 'kick' ? 'was a kick' : 'came round the side'} - a slip only beats straight punches.`, 'an_wrong_slip'];
    if (x.a === 'roll') return [`${Who(N, x.d)} rolled, but ${ln(N, x)} came ${c.line === 'up' ? 'from below' : 'straight'} - a roll only beats hooks.`, 'an_wrong_roll'];
    if (x.a === 'block_head') return [`${Who(N, x.d)} blocked high - ${ln(N, x)} went ${c.zone === 'legs' ? 'to the legs' : 'to the body'}, under the gloves.`, 'an_wrong_block'];
    if (x.a === 'block_body') return [`${Who(N, x.d)} blocked low - ${ln(N, x)} went upstairs, over the gloves.`, 'an_wrong_low'];
    if (x.a === 'back') return [`${Who(N, x.d)} stepped back - ${ln(N, x)} still reached.`, null];
    if (x.a === 'in') return [`${Who(N, x.d)} stepped in - right onto ${ln(N, x)}.`, null];
    return [`${Who(N, x.d)} ${DEFW[x.a] || x.a} - it does not stop ${ln(N, x)}.`, null]; }
  if (x.k === 'open') {
    if (x.a === 'caught_back' || x.a === 'caught_in') return [`${Who(N, x.d)} tried to step ${x.a === 'caught_in' ? 'in' : 'back'} and ${me(N, x.d) ? 'were' : 'was'} caught - ${ln(N, x)} came in clean.`, null];
    if (x.a === 'caught_clinch') return [`${Who(N, x.d)} tried to tie ${him(N, x.by)} up and missed - ${ln(N, x)} came in clean.`, null];
    if (x.a === 'clinch') return [`${Who(N, x.d)} went for the tie-up - ${ln(N, x)} landed first.`, null];
    if (x.a === 'bit') return [`${Who(N, x.d)} bit on the feint - ${ln(N, x)} came in clean.`, 'an_feint'];
    if (x.a === 'broken') return [`${Whose(N, x.d)} guard was broken - nothing stopped ${ln(N, x)}.`, null];
    return [`${Who(N, x.d)} took it with no defence - ${ln(N, x)} came in clean.`, null]; }
  if (x.k === 'counter') return [land(x) ? `${Who(N, x.by)} countered with ${his(N, x.by)} ${PN(N, x.id)} - a counter is a free punch after a miss.` : `${Who(N, x.by)} countered with ${his(N, x.by)} ${PN(N, x.id)}, but it ${x.res === 'blocked' ? 'was blocked' : x.res === 'slipped' ? 'was slipped' : 'missed'}.`, 'an_counter'];
  if (x.k === 'trade') return x.into ? [`${Who(N, x.d)} punched back instead of defending - ${ln(N, x)} landed into it.`, x.res === 'crit' ? 'an_trade_crit' : 'an_trade']
    : [`${Who(N, x.by)} punched back with ${his(N, x.by)} ${PN(N, x.id)} and it landed.`, 'an_trade'];
  if (x.k === 'feint') return x.bit ? [`${Whose(N, x.by)} ${PN(N, x.id)} was a feint - ${who(N, 1 - x.by)} ${x.a === 'roll' ? 'rolled' : 'slipped'} at nothing, and the real punches came free.`, 'an_feint']
    : [`${Who(N, 1 - x.by)} did not bite on ${whose(N, x.by)} feint.`, null];
  if (x.k === 'range') return x.how === 'jam' ? [`${ln(N, x)} was jammed - too close to kick.`.replace(/^./, (s) => s.toUpperCase()), null]
    : x.how === 'smother' ? [`${Whose(N, x.by)} ${PN(N, x.id)} was smothered - a straight punch is weak at Close.`, null]
    : [`${Whose(N, x.by)} ${PN(N, x.id)} fell short - out of its reach.`, null];
  if (x.k === 'tired') { const s = `${Who(N, x.w)} ${are(N, x.w)}`;
    if (x.cut) return [`${s} out of stamina - the combination stopped there.`, 'an_tired'];
    if (x.def) return [`${s} tired (stamina ${x.st}) - ${his(N, x.w)} hands dropped and the punch got in.`, 'an_tired'];
    if (x.id) return [`${s} tired (stamina ${x.st}) - ${his(N, x.w)} ${PN(N, x.id)} missed; tired punches land less.`, 'an_tired'];
    return [`${s} out of gas (stamina ${x.st}) - ${his(N, x.w)} punches land less and ${his(N, x.w)} hands drop${me(N, x.w) ? '' : ': make him work'}.`, 'an_tired']; }
  if (x.k === 'hurt') return x.kd ? [`${Whose(N, x.w)} head was already hurt - a crit there puts a man down.`, 'an_kd_hurt'] : [`${Whose(N, x.w)} ${x.z} is hurt now - a crit there can drop ${him(N, x.w)}.`, 'an_hurt'];
  if (x.k === 'tie') return x.held ? [`${Who(N, x.w)} tied ${him(N, 1 - x.w)} up to stop the punches.`, null] : [`${Who(N, x.w)} tried to tie ${him(N, 1 - x.w)} up and missed.`, null];
  if (x.k === 'odds') return x.p ? [`${Whose(N, x.d)} ${DEFN[x.a] || 'defence'} stops ${x.p}% - this time ${ln(N, x)} came through.`, null] : [`${ln(N, x)} missed - it lands ${x.h}% of the time.`.replace(/^./, (s) => s.toUpperCase()), null];
  if (x.k === 'crit') return [`${Whose(N, x.by)} ${PN(N, x.id)} crit - a ${x.cr}% chance${x.top && TOPW[x.top] ? ', ' + TOPW[x.top] : ''}.`, null];
  if (x.k === 'quiet') return [`No punch thrown - ${who(N, x.by)} ${me(N, x.by) ? 'take' : 'takes'} a breath.`, null];
  return ['', null]; }
/* THE WHY: line 1 = the top cause (a defence and the counter it opened read as one), line 2 = the next record */
export function causeWhy(N, cz) { const a = cz[0], b = cz[1]; if (!a) return { text: '', key: null, tip: '', sub: '' };
  let [t, key] = wordOf(N, a), rest = cz.slice(1);
  const pair = (x, y) => y && y.k === 'counter' && ((x.k === 'def' && y.by === x.d) || (x.k === 'feint' && !x.bit && y.by === 1 - x.by));   /* a defence (or a feint he did not bite on) and the counter it opened read as one */
  const f = pair(a, b) ? a : b && pair(b, a) ? b : null, g = f === a ? b : a;
  if (f) { t = wordOf(N, f)[0].replace(/\.$/, '') + ` - and ${his(N, g.by)} ${PN(N, g.id)} was a free counter${land(g) ? '' : ', but it missed'}.`; key = 'an_counter'; rest = cz.slice(2); }
  const s = rest[0] ? wordOf(N, rest[0])[0] : '';
  return { text: t, key, tip: '', sub: s }; }
/* a punch line's own record as a cause (what its dice met) - the hurt choice's line, before he clicks */
export function factCause(e) { const c = e.c || {}, A = e.k, D = 1 - A, b = { by: A, id: e.id, res: e.res, dmg: e.dmg, d: D };
  if (c.a === 'counter') return { k: 'counter', ...b };
  if (c.p) return { k: 'odds', ...b, a: c.a, p: c.p };
  if (c.a === 'trade') return { k: 'trade', ...b, into: 1 };
  if (['slip', 'roll', 'block_head', 'block_body', 'back', 'in', 'cover'].includes(c.a) && !c.bk) return { k: 'wrong', ...b, a: c.a };
  return { k: 'open', ...b, a: c.bk ? 'broken' : c.a || 'none' }; }
export const hurtWhy = (N, e) => (e && e.p && e.c && (e.res === 'crit' || e.c.hu) ? wordOf(N, factCause(e))[0] : '');
/* the net headline: who did more damage, both numbers named (RESOLVE3, owner on "IRON WINS IT - 5 TO 3 DAMAGE": "what does that mean") */
export function netHead(N, took) { if (!took[0] && !took[1]) return '';
  if (took[0] === took[1]) return `EVEN: ${took[0]} DAMAGE EACH`; const w = took[0] < took[1] ? 0 : 1, l = 1 - w;
  return `[[${w}|${me(N, w) ? 'YOU' : N.names[w].toUpperCase()} DID MORE DAMAGE]]: ${took[l]} TO ${me(N, l) ? 'YOUR' : N.names[l].toUpperCase() + "'S"} ${took[w]}`; }
/* NEXT: the lead rule the rules applied, in the third person with the winner's name (critic: "you" never meant Iron) */
const RULE3 = { 'the knockdown': 'a knockdown takes the lead', 'the critical hit': 'a crit takes the lead', 'made him miss and countered': '{W} made {o} miss and countered, so the lead is {hs}',
  'he made him miss': '{W} made {o} miss, so the lead is {hs}', 'the faster man after the break': 'after a tie-up the faster man leads', 'he broke the guard': '{W} broke the guard, so {he} {keeps} the lead',
  'he hit air': 'punches that only hit air lose the lead', 'his jab won it': 'a jab that lands in the trade takes the lead', 'a missed heavy punch': 'a missed heavy punch loses the lead',
  'more of his punches landed than were stopped': '{W} landed more than {o2} stopped, so {he} {keeps} the lead', 'more were stopped than landed': 'more stopped than landed: the lead goes over',
  'he landed more': 'the man who lands more leads', 'level: it changes hands': 'level: the lead changes hands', 'a clean punch landed': '{W} landed clean, so {he} {keeps} the lead',
  'he threw nothing': 'throwing nothing loses the lead', 'every punch was stopped': '{W} stopped every punch, so {he} {takes} the lead', 'the trade landed': '{W} landed the trade punch, so {he} {takes} the lead',
  'he keeps it': 'nothing decided it: the lead stays', 'his heaviest punch was stopped': 'his heaviest punch was stopped: the lead goes over', 'he has led long enough': 'a long run of leads ends: the lead goes over' };
export function rule3(N, ld) { const r = RULE3[ld.why]; if (!r) return ''; const L = ld.lead, y = me(N, L);
  return r.split('{W}').join(who(N, L)).split('{o2}').join(who(N, 1 - L)).split('{o}').join(him(N, 1 - L)).split('{hs}').join(y ? 'yours' : 'his').split('{he}').join(y ? 'you' : 'he').split('{keeps}').join(y ? 'keep' : 'keeps').split('{takes}').join(y ? 'take' : 'takes'); }
/* THE ROUND STORY (critic: "one pattern, one turning point, one plan"): what the round's causes add up to, then what to do next */
const benOf = (x) => (x.k === 'def' ? x.d : x.k === 'wrong' || x.k === 'open' || x.k === 'counter' || x.k === 'trade' || x.k === 'crit' ? x.by : x.k === 'feint' ? (x.bit ? x.by : 1 - x.by)
  : x.k === 'range' ? 1 - x.by : x.k === 'tired' || x.k === 'hurt' ? 1 - x.w : x.k === 'tie' ? x.w : x.k === 'odds' ? (land(x) ? x.by : x.d != null ? x.d : 1 - x.by) : -1);
export function bookCause(N, cz) { const x = cz && cz[0]; if (!x) return; const b = benOf(x); if (b < 0) return; const key = x.k + '|' + b + '|' + (x.k === 'def' || x.k === 'wrong' ? x.a : '');
  (N.rs.cz ||= []).push(key); }
const PAT = { def: (N, b, a) => `${Who(N, b)} stopped {n} attacks with ${his(N, b)} ${DEFN[a] || 'defence'}.`, wrong: (N, b, a) => `{n} times ${who(N, 1 - b)} picked the wrong defence (${DEFN[a] || a}) and ${who(N, b)} found the gap.`,
  open: (N, b) => `${Who(N, 1 - b)} took {n} with no defence.`, counter: (N, b) => `${Who(N, b)} countered {n} times off misses.`, trade: (N, b) => `${Who(N, b)} won {n} trades.`,
  feint: (N, b) => `${Who(N, b)} won {n} exchanges with the feint.`, range: (N, b) => `{n} of ${whose(N, 1 - b)} attacks fell short.`, tired: (N, b) => `${Who(N, 1 - b)} ran out of gas {n} times.`,
  hurt: (N, b) => `${Who(N, 1 - b)} ${me(N, 1 - b) ? 'were' : 'was'} hurt {n} times.`, tie: (N, b) => `${Who(N, b)} held {n} times to stop the punches.`, odds: (N, b) => `The dice went ${whose(N, b)} way {n} times.`, crit: (N, b) => `${Who(N, b)} landed {n} crits.` };
export function pattern(N, w) { const n = {}; for (const k of N.rs.cz || []) n[k] = (n[k] || 0) + 1; let best = null;
  for (const k of Object.keys(n)) { const b = +k.split('|')[1], s = n[k] * 10 + (b === w ? 1 : 0); if (n[k] >= 2 && (!best || s > best[1])) best = [k, s, n[k]]; }
  if (!best) return null; const [kind, b, a] = best[0].split('|'); return { kind, b: +b, a, n: best[2], text: PAT[kind](N, +b, a).replace('{n}', String(best[2])).replace(/^./, (s) => s.toUpperCase()) }; }
const BEATS = { slip: 'hooks and uppercuts - he slips straight punches', roll: 'straight punches - he rolls under hooks', block_head: 'go to the body - his gloves stay high', block_body: 'go upstairs - his gloves stay low', back: 'step in before you punch - he steps back', guard: 'feint first - his guard is up', cover: 'go to the body - he covers up' };
export function plan(N, e, pat, adv, w) { const o = 1 - N.me, S = e.s || [], T = N.TUNE || {};
  if (N.spec) return '';
  if (S[o] && T.tired != null && S[o][2] <= T.tired) return `Next round: ${N.names[o]} is at stamina ${S[o][2]} - make him work: step back and counter.`;
  if (pat && pat.b === o && pat.kind === 'def' && BEATS[pat.a]) return `Next round: ${BEATS[pat.a]}.`;
  if (pat && pat.b === o && (pat.kind === 'wrong' || pat.kind === 'open')) return 'Next round: change your defence - he keeps finding the gap.';
  if (pat && pat.b === o && pat.kind === 'counter') return 'Next round: shorter combinations - he counters your misses.';
  if (adv && !(w === o && /^Keep going/.test(adv))) return adv;
  if (S[N.me] && T.tired != null && S[N.me][2] <= T.tired) return `Next round: you are at stamina ${S[N.me][2]} - take a breath when you lead.`;
  return ''; }
