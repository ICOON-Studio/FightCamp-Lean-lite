// PIVOT2: summary of the probe runs (jsonl of PIVOT2_PROBE lines) -> docs/pivot2/probe/summary.json + a printout
//   node proto/twohands/tools/pivot2/summarize.mjs <runs.jsonl> [out.json]
import fs from 'node:fs';
const [, , inp, out] = process.argv;
const rows = fs.readFileSync(inp, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l.replace(/^PIVOT2_PROBE /, '')));
const ci = (x, n) => { if (!n) return '-'; const p = x / n, e = 1.96 * Math.sqrt((p * (1 - p)) / n); return `${(100 * p).toFixed(1)} [${(100 * (p - e)).toFixed(1)}-${(100 * (p + e)).toFixed(1)}]`; };
const by = {}; for (const r of rows) { const key = r.mode + (r.tune ? ' ' + r.tune : '') + (r.mode === 'blind' ? ' q' + r.q : '') + (r.lead === 0 ? ' lead0' : ''); (by[key] ||= []).push(r); }
const res = {};
for (const [key, R] of Object.entries(by)) { const A = (f) => R.reduce((s, r) => s + f(r), 0), st = (k) => A((r) => r.st[k] || 0), bouts = A((r) => r.bouts);
  const style = {}; for (const r of R) for (const [id, [w, n]] of Object.entries(r.style)) { style[id] ||= [0, 0]; style[id][0] += w; style[id][1] += n; }
  const ans = {}; let at = 0; for (const r of R) for (const [k, v] of Object.entries(r.st)) if (k.startsWith('ans_')) { ans[k.slice(4)] = (ans[k.slice(4)] || 0) + v; at += v; }
  const habPv = A((r) => r.habPv);
  res[key] = { seeds: R.map((r) => r.seed).join(','), bouts, habWin: ci(A((r) => r.hw), bouts), seedHab: R.map((r) => +((100 * r.hw) / r.bouts).toFixed(1)), early: ci(A((r) => r.early), bouts),
    style: Object.fromEntries(Object.entries(style).map(([k, [w, n]]) => [k, ci(w, n)])),
    ans: Object.fromEntries(Object.entries(ans).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, ci(v, at)])),
    pivotWindowsPerBout: +(st('win_pivot') / bouts).toFixed(2), pivotsPerBout: +(st('pv_n') / bouts).toFixed(2),
    pivotsOfAnswersAll: ci(st('pv_n'), at), pivotTakeOfWindows: ci(st('pv_n'), st('win_pivot')),
    habPivotsOfAnswers: ci(habPv, A((r) => r.habAns)), habPivotTake: ci(habPv, A((r) => r.habWin)), habShownStraight: ci(A((r) => r.habShowS), A((r) => r.habWin)),
    habOff: ci(A((r) => r.habOff), habPv), habInto: ci(A((r) => r.habInto), habPv), habFeint: ci(A((r) => r.habFeint), habPv),
    fieldOff: ci(st('pv_off'), st('pv_n')), fieldInto: ci(st('pv_into'), st('pv_n')), fieldFeint: ci(st('pv_feint'), st('pv_n')),
    hookAtHab: ci(A((r) => r.hookAt[0]), A((r) => r.hookAt[1])), secondNotStraight: ci(A((r) => r.second[0]), A((r) => r.second[1])),
    firstNormal: ci(st('pv_FL'), st('pv_FT')), firstAngle: ci(st('pv_angFL'), st('pv_angFT')), firstTurned: ci(st('pv_turnFL'), st('pv_turnFT')),
    leadPivotsPerBout: +(st('pv_lead') / bouts).toFixed(2), kdPerBout: +(st('kd') / bouts).toFixed(2), feintsPerBout: +(st('feint') / bouts).toFixed(2), feintBitPerBout: +(st('feint_bit') / bouts).toFixed(2), minutes: +(A((r) => r.ms) / 60000).toFixed(1) }; }
if (out) fs.writeFileSync(out, JSON.stringify(res, null, 1));
for (const [k, v] of Object.entries(res)) console.log(k.padEnd(14), JSON.stringify(v));
