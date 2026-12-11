// RUNPROBE1 calibration (node): what one carried thing is worth in ONE bout, paired seeds (the same bout with and without it).
//   node runprobe1/calib.mjs [--n 240] [--lane 0/2] [--out file]   -> one JSON line an arm
import { setPriority, freemem, totalmem } from 'node:os'; try { setPriority(19); } catch (e) {}
import { readFileSync, appendFileSync } from 'node:fs';
import { loadK20 } from '../kd20/load_k20.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import * as R from '../run/run.mjs';
import { boutWith, lost } from './bout.mjs';
const RR = JSON.parse(readFileSync(new URL('../run/run_rules.json', import.meta.url), 'utf8'));
const C = loadK20('BRM+SND+FLS+BRE');
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const n = +opt('n', 240), [lane, lanes] = opt('lane', '0/1').split('/').map(Number), out = opt('out', null);
const ARMS = {
  base: {}, h75: { health: 0.75 }, h875: { health: 0.875 },
  st_power: { art: 1, artStat: 'power' }, st_speed: { art: 1, artStat: 'speed' }, st_accuracy: { art: 1, artStat: 'accuracy' },
  st_wrestling: { art: 1, artStat: 'wrestling' }, st_grappling: { art: 1, artStat: 'grappling' }, st_defense: { art: 1, artStat: 'defense' },
  st_cardio: { art: 1, artStat: 'cardio' }, st_composure: { art: 1, artStat: 'composure' },
  POW4: { thr: { POW4: 1 } }, legs2: { zones: { legs: 2 } }, head2: { zones: { head: 2 } }, CAR4: { thr: { CAR4: 1 } }, IQ4: { thr: { IQ4: 1 } },
  SPD4: { thr: { SPD4: 1 } }, GRP4: { thr: { GRP4: 1 } }, W4: { thr: { W4: 1 } },
  read1: { mine: { reads: 1 } }, breath1: { mine: { breath: 1 } }, hardOpp: { hard: 1 },
  // item re-size round 1 (the brief allows two): candidates for each item's plain effect
  head1: { zones: { head: 1 } }, legs4: { zones: { legs: 4 } }, body2: { zones: { body: 2 } }, legs2body1: { zones: { legs: 2, body: 1 } },
  CAR7: { thr: { CAR7: 1 } }, CAR10: { thr: { CAR10: 1 } }, SPD7: { thr: { SPD7: 1 } }, POW7: { thr: { POW7: 1 } },
};
const only = (process.argv.includes('--arms') ? process.argv[process.argv.indexOf('--arms') + 1].split(',') : null);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const [arm, mods] of Object.entries(ARMS).filter(([a]) => !only || only.includes(a))) {
  let w = 0, b = 0, ls = 0;
  for (let i = lane; i < n; i += lanes) {
    while ((1 - freemem() / totalmem()) > 0.8) await sleep(30000); // the owner's RAM first
    const fid = R.FIGHTERS[i % 4], run = R.newRun(C, RR, fid, hashSeed('cal', i));
    const L = RR.ladder[3 + (i >> 2) % 5];   // the ladder's bouts 4-8 (the bouts an item is carried into)
    const opp = { fid: R.opponentsOf(fid)[(i >> 2) % 3], boosters: { health: 0, breath: 0, reads: 0, ...L.boosters } };
    if (mods.hard) { opp.boosters.health += 1; opp.boosters.breath += 1; }
    const bs = hashSeed('calb', i), h = mods.health ?? 1;
    const st = boutWith(C, run, opp, makeLookahead(hashSeed(bs, 'a')), makeLookahead(hashSeed(bs, 'b')), bs, mods, true);
    b++; if (st.over.winner === 0) w++; ls += lost(st, h);
  }
  const row = { arm, lane, n: b, w, lost: ls };
  if (out) appendFileSync(out, JSON.stringify(row) + '\n'); else console.log(JSON.stringify(row));
}
