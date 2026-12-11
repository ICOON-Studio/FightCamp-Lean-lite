// RED_TEST / regression contract for the measurement instrument. Run from any directory:
// node proto/mmaduel/engine/check_clinchtool1.mjs
import { mutantRows, rightAnswerRate, readWorth, summarizeReadArms } from './clinchtool1/metrics.mjs';
import * as CL from './clinch1/cl.mjs';
import { loadCL } from './clinch1/load_cl.mjs';
import { runMatch } from './v12/turn.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { hashSeed } from './rng.mjs';
import { readFileSync } from 'node:fs';
let pass = 0, fail = 0;
const ok = (condition, message) => { if (condition) pass++; else fail++; console.log(`${condition ? 'ok' : 'FAIL'} ${message}`); };
const near = (x, target, eps) => Math.abs(x - target) <= eps;

// Mutant I: card identity gives no additional information when there is one possible threat.
const giveaway = {
  reader: rightAnswerRate(mutantRows('giveaway', 'reader')),
  random: rightAnswerRate(mutantRows('giveaway', 'random')),
  oracle: rightAnswerRate(mutantRows('giveaway', 'oracle')),
};
const giveawayWorth = readWorth({ reader: giveaway.reader.rate, random: giveaway.random.rate, oracle: giveaway.oracle.rate });
ok(giveaway.reader.rate === 1 && giveaway.random.rate === 1 && giveaway.oracle.rate === 1, 'give-away control has one legal answer: reader, random and oracle are 1.000');
ok(near(giveawayWorth, 0, 0.02), `give-away read worth is near zero (${giveawayWorth?.toFixed(3)})`);

// Mutant II: a fair hidden coin chooses two threats with disjoint answers.
const coin = summarizeReadArms({ reader: mutantRows('coin', 'untold'), random: mutantRows('coin', 'random'), oracle: mutantRows('coin', 'oracle') });
const told = summarizeReadArms({ reader: mutantRows('coin', 'reader'), random: mutantRows('coin', 'random'), oracle: mutantRows('coin', 'oracle') });
ok(near(coin.rates.random.rate, 0.5, 0.03) && near(coin.rates.reader.rate, 0.5, 0.03), `hidden coin random and untold reader are 0.500 (n=${coin.rates.random.n})`);
ok(near(coin.worth, 0, 0.02), `hidden coin is not readable without the tell (worth=${coin.worth?.toFixed(3)})`);
ok(near(told.rates.reader.rate, 1, 0.001) && near(told.worth, 1, 0.001), `told coin reader reaches 1.000 read worth (n=${told.rates.reader.n})`);
ok(coin.rates.oracle.rate === 1 && coin.worth != null, 'coin mutant separates oracle ceiling from random baseline');
ok(rightAnswerRate([{ answered: false, fits: true }]).rate === null, 'unanswered slots are excluded from the rate');

// Price-the-guess primitive: one answer, one/two breath, and a one-use next-strike hit bonus.
const paidState = (sta = 5) => ({ rules: { clinch1: {}, clinchPrice: 1 }, clinch: true, f: [{ sta: 7 }, { sta }],
  cl: { answerCount: [0, 0], guessHit: [0, 0], grip: null, back: [0, 0], setup: [0, 0], cut: [0, 0], fails: [0, 0] }, log: [] });
const attack = { attack_family: { BODY: 'CLINCH_BODY_KNEE' }, kind: 'STRIKE', cl: 1 };
const right = paidState();
const rightCharge = CL.chargeAnswer(right, 1, { reaction: { answers: { CLINCH_BODY_KNEE: 0 } } }, attack, 'BODY');
ok(rightCharge.charged === 1 && right.f[1].sta === 4 && !CL.answerAllowed(right, 1), 'a fitting answer costs one breath and consumes the sole clinch answer');
const wrong = paidState();
const wrongCharge = CL.chargeAnswer(wrong, 1, { reaction: { answers: { ELBOW: 0 } } }, attack, 'BODY');
ok(wrongCharge.charged === 2 && wrong.f[1].sta === 3 && wrong.cl.guessHit[0] === 1, 'a wrong answer costs twice and arms the attacker +1 on his next clinch strike');
ok(CL.hitMod(wrong, 0, attack, false) === 1 && CL.hitMod(wrong, 0, attack, true) === 1 && wrong.cl.guessHit[0] === 0, 'the next clinch strike consumes exactly one +1 hit bonus');
const floor = paidState(1); CL.chargeAnswer(floor, 1, { reaction: { answers: { ELBOW: 0 } } }, attack, 'BODY');
ok(floor.f[1].sta === 1, 'a wrong answer preserves the one-breath floor');
const off = { rules: { clinch1: {} }, clinch: true, f: [{ sta: 7 }, { sta: 5 }], cl: { answerCount: [0, 0], guessHit: [0, 0] }, log: [] };
CL.chargeAnswer(off, 1, { reaction: { answers: {} } }, attack, 'BODY');
ok(off.f[1].sta === 5 && off.log.length === 0, 'clinchPrice absent/off leaves the answer and event log unchanged');
const baseContent = loadCL('ON'), offContent = loadCL('ON'); offContent.rules = { ...offContent.rules, clinchPrice: 0 };
const F = ['fighter_pressure_boxer', 'fighter_bjj_technician'];
let same = 0;
for (let i = 0; i < 4; i++) {
  const seed = hashSeed('price-off-identical', i), fa = F[i % 2], fb = F[1 - i % 2];
  const make = (s) => makeLookahead(s, { k1: 1, k2: 1, top: 1 });
  const a = runMatch(baseContent, fa, fb, make(hashSeed(seed, 'a')), make(hashSeed(seed, 'b')), seed).st.log;
  const b = runMatch(offContent, fa, fb, make(hashSeed(seed, 'a')), make(hashSeed(seed, 'b')), seed).st.log;
  if (JSON.stringify(a) === JSON.stringify(b)) same++;
}
ok(same === 4, `key clinchPrice=0: ${same}/4 seeded bout logs byte-identical to key absent`);
const pricedContent = loadCL('ON'); pricedContent.rules = { ...pricedContent.rules, clinchPrice: 1 };
let pricedAnswers = 0, maxAnswers = 0;
for (let i = 0; i < 12; i++) {
  const seed = hashSeed('price-cap-integration', i), fa = F[i % 2], fb = F[1 - i % 2];
  const make = (s) => makeLookahead(s, { k1: 1, k2: 1, top: 1 });
  const log = runMatch(pricedContent, fa, fb, make(hashSeed(seed, 'a')), make(hashSeed(seed, 'b')), seed).st.log;
  let activation = -1; const counts = {};
  for (const e of log) { if (e.t === 'START') activation++; if (e.t === 'CLINCH_ANSWER') { const k = `${e.r}:${activation}`; counts[k] = (counts[k] || 0) + 1; pricedAnswers++; } }
  maxAnswers = Math.max(maxAnswers, ...Object.values(counts));
}
ok(pricedAnswers > 0 && maxAnswers <= 1, `priced live bouts enforce at most one clinch answer per defending turn (${pricedAnswers} answers; max ${maxAnswers})`);
const splitFile = JSON.parse(readFileSync(new URL('./clinch1/content_clinch_split.json', import.meta.url), 'utf8'));
const baseFile = JSON.parse(readFileSync(new URL('./clinch1/content_cardsonly.json', import.meta.url), 'utf8'));
const card = (id) => splitFile.cards.find((c) => c.id === id);
ok(card('body_knee').attack_family.BODY === 'CLINCH_BODY_KNEE' && card('knee_head').attack_family.HEAD === 'CLINCH_HEAD_KNEE'
  && card('tight_guard').reaction.answers.CLINCH_BODY_KNEE === 0 && card('cross_face_frame').reaction.answers.CLINCH_HEAD_KNEE === 0,
'split answers are disjoint: safe Body Knee/Tight Guard vs big Knee to Head/Cross-Face Frame');
ok(card('knee_head').dmg > card('body_knee').dmg && JSON.stringify(splitFile.basics) === JSON.stringify(baseFile.basics),
  'the threat sizes differ and the split adds/removes no basic answer');
console.log(`RESULT: check_clinchtool1 -> ${pass}/${pass + fail} ${fail ? 'FAIL' : 'passed'}`);
process.exit(fail ? 1 : 0);
