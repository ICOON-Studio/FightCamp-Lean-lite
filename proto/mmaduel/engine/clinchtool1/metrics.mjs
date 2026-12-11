// CLINCHTOOL1: statistics for answer quality. Inputs are answered ATTACK slots only;
// an answer is "right" iff it fits the hidden card's family/zone. Rates are descriptive,
// not bout win rates. The normalized read value is (reader-random)/(oracle-random).
export function rightAnswerRate(rows) {
  const answered = rows.filter((r) => r.answered);
  return { n: answered.length, correct: answered.filter((r) => r.fits).length,
    rate: answered.length ? answered.filter((r) => r.fits).length / answered.length : null };
}
export function readWorth({ reader, random, oracle }) {
  if ([reader, random, oracle].some((x) => !Number.isFinite(x))) return null;
  const ceiling = oracle - random;
  if (ceiling <= 1e-12) return Math.abs(reader - random) <= 1e-12 ? 0 : null;
  return Math.max(0, Math.min(1, (reader - random) / ceiling));
}
export function summarizeReadArms({ reader, random, oracle }) {
  const rates = { reader: rightAnswerRate(reader), random: rightAnswerRate(random), oracle: rightAnswerRate(oracle) };
  return { rates, worth: readWorth({ reader: rates.reader.rate, random: rates.random.rate, oracle: rates.oracle.rate }) };
}
export function perTurn(total, turns) { return turns ? total / turns : null; }

// Deliberately tiny, inspectable mutants. The random policy selects uniformly from the
// legal answers; the reader only knows the threat where `told` is true; oracle sees it.
export function mutantRows(kind, policy, n = 4096, seed = 0x51c614) {
  if (!['giveaway', 'coin'].includes(kind)) throw new Error(`unknown mutant ${kind}`);
  let x = seed >>> 0;
  const rand = () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 0x100000000; };
  const rows = [];
  for (let i = 0; i < n; i++) {
    const threat = kind === 'giveaway' ? 'A' : (rand() < 0.5 ? 'A' : 'B');
    const target = kind === 'giveaway' ? 'answer-A' : (threat === 'A' ? 'answer-A' : 'answer-B');
    let answer;
    if (policy === 'oracle' || (policy === 'reader' && kind === 'coin')) answer = target;
    else if (policy === 'reader' && kind === 'giveaway') answer = 'answer-A';
    else answer = kind === 'giveaway' ? 'answer-A' : (rand() < 0.5 ? 'answer-A' : 'answer-B');
    rows.push({ answered: true, fits: answer === target, threat, answer });
  }
  return rows;
}
