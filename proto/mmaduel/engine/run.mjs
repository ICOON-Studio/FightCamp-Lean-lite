// Runner: node run.mjs <mode> [--n 200] [--seeds 2] [--rules literal|exits|<json>] [--out name] [--plans list]
// modes: trial | pairs | grid | top | premium. Rows -> docs/mmacore1/<out>.jsonl (one JSON row per bout).
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadContent } from './content.mjs';
import { runMatch } from './match.mjs';
import { makeRandom, makeGreedy, makeLookahead } from './bots.mjs';
import { makePlan, allPlans } from './plans.mjs';
import { summarize } from './stats.mjs';
import { hashSeed } from './rng.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
// Raw rows are large (150 MB for the full set): they go outside the repo when MMA_ROWS is set; docs/mmacore1 keeps summaries.
export const OUT_DIR = process.env.MMA_ROWS || join(HERE, '..', '..', '..', 'docs', 'mmacore1');
const args = process.argv.slice(2);
const mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const RULESETS = { literal: {}, exits: { resetStandingAtBreak: true, knockdownGround: false },
  exitsplus: { resetStandingAtBreak: true, knockdownGround: false, flexReset: true } };
for (const [k, v] of Object.entries(process.env.MMA_ARM ? JSON.parse(process.env.MMA_ARM) : {})) for (const r of Object.values(RULESETS)) r[k] = v;
const rulesArg = opt('rules', 'literal');
const rules = RULESETS[rulesArg] || JSON.parse(rulesArg);
const rulesName = opt('rname', RULESETS[rulesArg] ? rulesArg : 'custom');
const n = +opt('n', 200), seeds = +opt('seeds', 1), base = +opt('base', 1);
const C = loadContent();
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
mkdirSync(OUT_DIR, { recursive: true });
const outFile = join(OUT_DIR, opt('out', mode + '_' + rulesName) + '.jsonl');
if (mode !== 'trial') writeFileSync(outFile, '');

function bot(kind, seed) {
  if (kind === 'RANDOM') return makeRandom(seed);
  if (kind === 'GREEDY') return makeGreedy();
  if (kind === 'LOOKAHEAD') return makeLookahead(seed, +opt('k', 12));
  const [o, r, rec] = kind.split('/');
  return makePlan(o, r, +(rec || 'rec4').replace('rec', ''));
}

function bout(fa, fb, ka, kb, seed, meta, log = false) {
  const { st } = runMatch(C, fa, fb, bot(ka, hashSeed(seed, 'a')), bot(kb, hashSeed(seed, 'b')), seed, { rules, noLog: false });
  const row = summarize(st, { fa, fb, ka, kb, seed, rules: rulesName, ...meta });
  if (log) return { row, st };
  appendFileSync(outFile, JSON.stringify(row) + '\n');
  return row;
}

const t0 = Date.now();
let count = 0;
const tick = () => { if (++count % 100 === 0) console.log(count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's'); };

if (mode === 'trial') {
  // One bout per bot pairing, the full event log printed (feedback-loop rule: read before any n=200 row).
  const kinds = ['RANDOM', 'GREEDY', 'LOOKAHEAD'];
  for (const a of kinds) for (const b of kinds) {
    const { row, st } = bout(F[hashSeed(a + b) % 4], F[hashSeed(b + a, 1) % 4], a, b, hashSeed('trial', a, b), {}, true);
    console.log('==== ' + a + ' v ' + b + ' : ' + row.fa + ' v ' + row.fb + ' -> ' + row.method + ' winner ' + row.winner);
    for (const e of st.log) console.log(JSON.stringify(e));
  }
} else if (mode === 'pairs') {
  const kind = opt('bot', 'LOOKAHEAD');
  for (let s = 0; s < seeds; s++) for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
    bout(fa, fb, kind, kind, hashSeed('pairs', base + s, fa, fb, i), { set: 'pairs', seedSet: base + s }); tick();
  }
} else if (mode === 'grid' || mode === 'top') {
  const plans = opt('plans') ? opt('plans').split(',') : allPlans().map(([o, r, rec]) => o + '/' + r + '/rec' + rec);
  for (const plan of plans) for (const fa of F) for (let i = 0; i < n; i++) {
    const fb = F[i % 4];
    bout(fa, fb, plan, 'LOOKAHEAD', hashSeed(mode, base, plan, fa, i), { set: mode, plan }); tick();
  }
} else if (mode === 'premium') {
  for (const [a, b] of [['LOOKAHEAD', 'GREEDY'], ['GREEDY', 'RANDOM'], ['LOOKAHEAD', 'RANDOM']]) {
    for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
      // the stronger bot sits in seat 0 on even bouts and seat 1 on odd bouts
      const swap = i % 2 === 1;
      bout(fa, fb, swap ? b : a, swap ? a : b, hashSeed('premium', base, a, b, fa, fb, i), { set: 'premium', strong: a, weak: b, strongSeat: swap ? 1 : 0 }); tick();
    }
  }
}
console.log('DONE', mode, rulesName, count, 'bouts', ((Date.now() - t0) / 1000).toFixed(0) + 's', outFile);
