// RULECHECK1 (S609): node proto/mmaduel/engine/check_rulecheck1.mjs [--quick] [--out findings.json]
// The reusable rule checks of docs/S608_RECONCILIATION_AND_NEXT_WORK.md (4, 6, 8) on Rules 1.6 LIVE. Checks only.
//   PROPERTY lines: the rule property on the real game - FAIL when a defect is found (listed in the findings table).
//   MUTANT lines:   a planted bug must be caught, else the check proves nothing.
// Prints "RULECHECK1: <passed>/<total>"; exit 1 on any FAIL.
import { writeFileSync } from 'node:fs';
import { live } from './rulecheck1/load.mjs';
import { checkGraph } from './rulecheck1/graph.mjs';
import { checkFlow } from './rulecheck1/flow.mjs';
import { checkHidden } from './rulecheck1/hidden.mjs';
import { checkAnswers, checkDeterminism } from './rulecheck1/answers.mjs';
import { checkRefusals } from './rulecheck1/refusals.mjs';
import { makeLookahead, makeRandom } from './v12/bots.mjs';
import { whyNot } from '../web/options.mjs';
import { fizzleWhy } from '../web/words.mjs';

const args = process.argv.slice(2), quick = args.includes('--quick');
const N = quick ? { hidden: 8, answers: 100, det: 12, refusals: 100 } : { hidden: 48, answers: 600, det: 60, refusals: 600 };
const C = live();
let pass = 0, total = 0;
const report = { findings: [], notes: [], examples: {}, summaries: [] };
const ok = (c, line) => { total++; if (c) pass++; console.log((c ? 'ok   ' : 'FAIL ') + line); };
const property = (check, name, res, match = () => true) => {
  const bad = res.found.filter(match);
  ok(!bad.length, 'PROPERTY ' + check + ': ' + name + (bad.length ? ' - ' + bad.length + ' finding(s)' : ''));
  for (const f of bad) report.findings.push({ check, ...f });
};
const mutant = (check, name, res, expect) => ok(res.found.some(expect), 'MUTANT   ' + check + ': ' + name + ' is caught');
const say = (r) => { report.summaries.push(r.summary); console.log('     ' + r.summary); };

// 1 GRAPH
{
  const r = checkGraph(C); say(r); report.notes.push(...r.notes.map((x) => ({ check: 'graph', ...x })));
  property('graph', 'no dead card, no unreachable finish', r, (f) => /dead card|finish card/.test(f.finding));
  property('graph', 'no forced idle, no state without a way out', r, (f) => /forced idle|no way out/.test(f.finding));
  const M = live((content, rules) => {
    const like = (id, over) => ({ ...content.cards.find((c) => c.id === id), ...over });
    content.cards.push(like('armbar', { id: 'fake_sub', source_positions: ['NOWHERE_TOP'] }));
    content.decks[rules.content.decks].fighter_bjj_technician.push('fake_sub');
  });
  mutant('graph', 'a finish card from a state that does not exist', checkGraph(M), (f) => /finish card/.test(f.finding) && f.ids.includes('fake_sub'));
}
// 2 PRODUCER / CONSUMER
{
  const r = checkFlow(C); say(r);
  property('flow', 'everything declared is produced and read', r);
  const M = live((content) => { Object.assign(content.cards[0], { requires_status: ['FROZEN'], tags: ['ON_FIRE'], mystery_field: 1 }); });
  const m = checkFlow(M);
  mutant('flow', 'a status nobody produces', m, (f) => f.ids.includes('FROZEN'));
  mutant('flow', 'a tag and a card field nobody reads', m, (f) => f.ids === 'ON_FIRE' || f.ids === 'mystery_field');
}
// 3 HIDDEN INFORMATION
{
  const r = checkHidden(C, { bouts: N.hidden }); say(r); report.examples = r.examples;
  ok(r.n.swapped > 100 && r.n.reads > 10, 'hidden: the scramble really swapped strip cards (' + r.n.swapped + ') and Read cards were on screen (' + r.n.reads + ')');
  property('hidden', 'the bots never see his hidden cards, hand or draw order', r, (f) => /bot choice/.test(f.finding));
  property('hidden', 'a Read reveals only the chosen card', r, (f) => /Read|public/.test(f.finding));
  property('hidden', 'the page and its log show nothing hidden', r, (f) => /page shows/.test(f.finding));
  // a bot that peeks at his real hand, and a page that prints it
  const peek = (seed) => {
    const b = makeLookahead(seed), rnd = makeRandom(seed);
    return { name: 'PEEKER', read: () => null, react: (st, d, k, opts) => opts[st.inst[st.plan.cards[k].iid].length % opts.length], commit: (st, pi) => { const h = st.f[1 - pi].hand; return h.length && st.inst[h[0]] < 'j' ? [] : b.commit(st, pi) || rnd.commit(st, pi); } };
  };
  mutant('hidden', 'a bot that peeks at his hand and strip', checkHidden(C, { bouts: 4, mk: peek, page: false }), (f) => /bot choice/.test(f.finding));
  const wide = (seed) => { const b = makeLookahead(seed); return { name: 'WIDE_READ', commit: b.commit, react: b.react, read: (st, d, k) => { const v = b.read(st, d, k); if (v != null) for (const s of st.plan.cards) if (!s.resolved && (v < s.start || v >= s.start + s.width)) s.revealed = true; return v; } }; };
  mutant('hidden', 'a Read that uncovers more than the chosen card', checkHidden(C, { bouts: 6, mk: wide }), (f) => /not Read/.test(f.finding));
  mutant('hidden', 'a panel that prints his hidden card', checkHidden(C, { bouts: 2, leakPage: (v, q) => { v['left panel'] += q.st.inst[q.st.plan.cards[q.k].iid]; } }), (f) => /left panel/.test(f.finding));
}
// 4 THE SECOND ANSWER
{
  const r = checkAnswers(C, { bouts: N.answers }); say(r);
  ok(r.n.second > 100 && r.n.feintBit > 0 && r.n.feintLeft > 0, 'second answer: the case really happened (second ' + r.n.second + ', Read feints ' + r.n.feintRead + ')');
  property('answer', 'only after a Read, at most once a turn, never chained; a Read feint resolves one way', r);
  const noRead = live((c, rules, rulings) => { rulings.rules.answer2Read = 0; });
  mutant('answer', 'a second answer with no Read', checkAnswers(noRead, { bouts: 60 }), (f) => /without a Read/.test(f.finding));
  const three = live((c, rules, rulings) => { rulings.rules.answersPerTurn = 3; });
  mutant('answer', 'a third answer (double second)', checkAnswers(three, { bouts: 60 }), (f) => /third answer/.test(f.finding));
}
// 5 EVERY REFUSAL SAYS WHY
{
  const r = checkRefusals(C, { bouts: N.refusals }); say(r);
  property('refusal', 'a card refused for the strip says why', r, (f) => /refused card/.test(f.finding));
  property('refusal', 'a fizzle says its true cause', r, (f) => /fizzle/.test(f.finding));
  property('refusal', 'an answer card not offered says why', r, (f) => /not offered/.test(f.finding));
  property('refusal', 'a card that did nothing says why', r, (f) => /did nothing/.test(f.finding));
  const m = checkRefusals(C, { bouts: 6, why: (st, pi, p, iid) => (st.C[st.inst[iid]].kind === 'REACTION' ? '' : whyNot(st, pi, p, iid)), fizz: (c, ...a) => (c.id ? '' : fizzleWhy(c, ...a)) });
  mutant('refusal', 'a refused card with a blank reason', m, (f) => /refused card/.test(f.finding));
  mutant('refusal', 'a fizzle with a blank reason', checkRefusals(C, { bouts: 60, fizz: () => '' }), (f) => /fizzle with no real/.test(f.finding));
}
// 6 DETERMINISM
{
  const r = checkDeterminism(C, { bouts: N.det }); say(r);
  property('determinism', 'the same seed replays the same bout', r);
  const wild = () => makeRandom((Math.random() * 4e9) >>> 0);
  mutant('determinism', 'a bot with unseeded dice', checkDeterminism(C, { bouts: 4, mk: wild }), (f) => /another bout|do not replay/.test(f.finding));
}

console.log('\n| check | finding | ids | how | cases | bouts |\n|---|---|---|---|---|---|');
for (const f of report.findings) console.log('| ' + [f.check, f.finding, f.ids, f.how, f.n, f.bouts].join(' | ') + ' |');
for (const [k, v] of Object.entries(report.examples)) console.log('EXAMPLE ' + k + ': ' + v);
if (args.includes('--out')) writeFileSync(args[args.indexOf('--out') + 1], JSON.stringify({ ...report, pass, total }, null, 1));
console.log('RULECHECK1: ' + pass + '/' + total);
process.exit(pass === total ? 0 : 1);