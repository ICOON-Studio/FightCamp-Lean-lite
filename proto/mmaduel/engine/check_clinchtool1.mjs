// RED_TEST / regression contract for the measurement instrument. Run from any directory:
// node proto/mmaduel/engine/check_clinchtool1.mjs
import { mutantRows, rightAnswerRate, readWorth, summarizeReadArms } from './clinchtool1/metrics.mjs';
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
console.log(`RESULT: check_clinchtool1 -> ${pass}/${pass + fail} ${fail ? 'FAIL' : 'passed'}`);
process.exit(fail ? 1 : 0);
