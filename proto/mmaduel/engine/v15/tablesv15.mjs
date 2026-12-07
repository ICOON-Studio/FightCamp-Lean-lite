// V15MIX1 tables: MMA_ROWS=<rows> node v15/tablesv15.mjs <label,label,...> [--plans] [--turns]
// = READCARD1's bar + release gates (v14/tables14.mjs), GUARDPOOL1's answer rows (v15g/tables15.mjs) and SIGNATURE1's meter rows
// (v15s/tables15.mjs), plus the V15MIX1 bar row: every bar of the brief in one line per arm.
import { leverTable, gateTable, fighterLine, planBlock } from '../v14/tables14.mjs';
import { measure15, guardTable, loopTable, turnTable, KNAME } from '../v15g/tables15.mjs';
import { mirror, sigTable, pairedTable, STYLE } from '../v15s/tables15.mjs';
import { FIGHTERS, SHORT, pct } from '../v11/report.mjs';

// the brief's bars (V15MIX1 "Do" 1): [name, value text, pass]
export function v15Bars(m) {
  const g = m.g, ft = g.ft, mi = mirror(m.nm.replace(/^(s|)/, '')) || mirror(m.nm);
  const beats = FIGHTERS.filter((a) => FIGHTERS.filter((b) => b !== a).every((b) => ft.v(a, b) > 0.5));
  // paired reading (SIGNATURE1's): his meter on minus the meters-off control mirror on the same seeds (GONLY, with this arm's Boxer patch)
  const ctl = mirror(m.nm === 'FINALV15' ? 'CTLF' : m.nm.includes('BOXA4') ? 'GONLY+BOXA4' : 'GONLY');
  const val = (f) => (mi && mi[f] ? (ctl && ctl[f] ? 100 * (mi[f].on - ctl[f].on) : 100 * mi[f].on - 50) : NaN);
  const meterOk = mi ? FIGHTERS.every((f) => val(f) >= 5) : null;
  return [
    ['gates >= 9/10', g.nPass + '/' + g.nGates, g.nPass >= 9],
    ['each fighter 45-55', m.bar[3][1], m.bar[3][2]],
    ['strikers v grapplers 47-53', m.bar[4][1], m.bar[4][2]],
    ['no fighter beats all three', beats.map((f) => SHORT[f]).join(', ') || 'none', !beats.length],
    ['Read premium >= 8', m.bar[0][1], m.bar[0][2]],
    ['oracle >= 65', m.bar[1][1], m.bar[1][2]],
    ['best fixed plan <= 60', m.bar[2][1], m.bar[2][2]],
    ['finishes 45-60', m.bar[6][1], m.bar[6][2]],
    ['draws <= 2', m.bar[5][1], m.bar[5][2]],
    ['no answer above 60', KNAME[m.gm.top[0]] + ' ' + pct(m.gm.top[1]), m.gm.maxOk],
    ['each meter worth 5+ (on v off; paired value)', mi ? FIGHTERS.map((f) => (mi[f] ? pct(mi[f].on) + ' (' + val(f).toFixed(1) + ')' : '-')).join(' / ') + (ctl ? '' : ' (raw: no control)') : '(no mirror)', meterOk],
  ];
}
export function v15Table(ms) {
  const head = v15Bars(ms[0]).map((b) => b[0]);
  const o = ['| arm | ' + head.join(' | ') + ' | bars passed | round 3 | Wrestler v BJJ |', '|---|' + head.map(() => '---').join('|') + '|---:|---:|---:|'];
  for (const m of ms) {
    const b = v15Bars(m);
    o.push('| ' + m.nm + ' | ' + b.map((x) => (x[2] === true ? 'ok ' : x[2] === false ? 'X ' : '') + x[1]).join(' | ') + ' | ' + b.filter((x) => x[2] === true).length + '/' + b.length
      + ' | ' + pct(m.g.fin.round3) + ' | ' + pct(m.g.ft.v('fighter_chain_wrestler', 'fighter_bjj_technician')) + ' |');
  }
  return o.join('\n');
}
export const passesAll = (m) => v15Bars(m).every((b) => b[2] === true);
if (process.argv[1] && process.argv[1].endsWith('tablesv15.mjs')) {
  const names = process.argv[2].split(',');
  const ms = names.map(measure15).filter(Boolean), out = [];
  out.push('### The V15MIX1 bars\n', v15Table(ms));
  out.push('\n### READCARD1 bar row\n', leverTable(ms));
  out.push('\n### Release gates side by side\n', gateTable(ms));
  out.push('\n### The answer as a choice (LOOKAHEAD v LOOKAHEAD pairs)\n', guardTable(ms));
  out.push('\n### Loops: Reads, round 3, finishes\n', loopTable(ms));
  out.push('\n### The meters (mirror: his meter on v himself off; pays = pairs)\n', sigTable(names));
  if (process.argv.includes('--paired')) out.push('\n### Meter value paired with a meters-off control on the same mirror seeds (' + process.argv[process.argv.indexOf('--paired') + 1] + ')\n', pairedTable(names[0], process.argv[process.argv.indexOf('--paired') + 1]));
  out.push('\n### Fighters (row v column)\n', ms.map((m) => '- ' + fighterLine(m)).join('\n'));
  if (process.argv.includes('--turns')) for (const m of ms) out.push('\n#### Turn types on ' + m.nm + '\n', turnTable(m));
  if (process.argv.includes('--plans')) for (const m of ms) if (m.R.top.length) out.push('\n#### Fixed plans on ' + m.nm + ' (v LOOKAHEAD)\n', planBlock(m, m.R.top));
  for (const m of ms) out.push('RESULT_ROW ' + m.nm + ' bars ' + v15Bars(m).filter((x) => x[2] === true).length + '/' + v15Bars(m).length + ' gates ' + m.g.nPass + '/' + m.g.nGates + ' all ' + passesAll(m));
  console.log(out.join('\n'));
}
void STYLE;
