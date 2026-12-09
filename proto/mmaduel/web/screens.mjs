// MMAWEB1: the pick screen (your fighter, his fighter, the seed) and the end screen (who won, how, the cards, the numbers).
import { STYLE, METHOD } from './words.mjs';
import { CHANGES, VERSION } from './version.mjs';
import { FIGHTERS } from './duel.mjs';
import { RULESETS, rulesName } from './loader.mjs';
import { whyHTML, DIFF, difficulty } from './fivefix.mjs';   // FIVEFIX1: why you lost, the judges' rounds; who reads

const STATS = [['power', 'POWER'], ['speed', 'SPEED'], ['accuracy', 'ACCURACY'], ['wrestling', 'WRESTLING'], ['grappling', 'GRAPPLING'], ['defense', 'DEFENSE'], ['cardio', 'CARDIO']];
function fcard(C, fid, side, sel) {
  const F = C.fighters[fid], st = STYLE[fid];
  return '<div class="fpick ' + side + (sel ? ' sel' : '') + '" data-act="pick:' + side + ':' + fid + '"><div class="fpaint" style="background-image:url(img/' + st.paint + '.webp)"></div>'
    + '<div class="fname">' + F.name.toUpperCase() + '</div><div class="fline">' + st.line + '</div><div class="fstats">'
    + STATS.map(([k, l]) => '<div><span>' + l + '</span><i>' + Array.from({ length: 5 }, (_, i) => '<b class="' + (i < F.stats[k] ? 'on' : '') + '"></b>').join('') + '</i></div>').join('') + '</div></div>';
}
export function pickHTML(C, P) {
  const rv = '<div class="prules"><span class="plab2" data-tip="res:RULESET">RULES</span>' + RULESETS.map((r) => '<span class="btn ghost small rv' + (r.v === C.rulesKey ? ' on' : '') + '" data-act="rules:' + r.v + '" data-tip="rv:' + r.v + '">' + rulesName(r) + '</span>').join('') + '<span class="rvline">' + ((RULESETS.find((r) => r.v === C.rulesKey) || {}).line || '') + '</span></div>';
  return rv + '<div class="ptop"><div class="title">PUNCHER&#39;S CHANCE</div><div class="sub">The tuned rules (v' + ((RULESETS.find((r) => r.v === C.rulesKey) || {}).label || C.rulesVersion) + ') against the computer. Pick your fighter, then his.</div></div>'
    + '<div class="prow"><div class="plab you">YOU</div>' + FIGHTERS.map((f) => fcard(C, f, 'you', P.you === f)).join('') + '</div>'
    + '<div class="prow"><div class="plab him">HIM</div>' + FIGHTERS.map((f) => fcard(C, f, 'him', P.him === f)).join('') + '</div>'
    + '<div class="pgo"><span class="seed" data-tip="res:SEED">BOUT No. <input id="seedIn" value="' + P.seed + '" spellcheck="false"></span><span class="btn ghost" data-act="reseed">NEW No.</span><span class="btn go" data-act="fight">FIGHT</span><span class="btn" data-act="gauntlet" data-tip="gg">THE GAUNTLET: 8 BOUTS</span></div>'
    + '<div class="pwho" data-tip="res:DIFF">THE COMPUTER: <b>' + DIFF[difficulty()].name + '</b> - ' + DIFF[difficulty()].line + '. Change it in SETTINGS.</div>'   // FIVEFIX1 item 3
    + '<div class="chg"><b>v' + VERSION + '</b> ' + CHANGES[0][1] + '</div>';
}
export function endHTML(U, st) {
  const o = st.over, H = U.human, win = o.winner === H ? 'YOU WIN' : o.winner < 0 ? 'DRAW' : 'HE WINS';
  const cls = o.winner === H ? 'you' : o.winner < 0 ? 'even' : 'him';
  const tot = (p, k) => st.score.reduce((a, r) => a + (k === 'dmg' ? r[p].dmg.HEAD + r[p].dmg.BODY + r[p].dmg.LEGS : r[p][k]), 0);
  const rows = [['DAMAGE DONE', 'dmg'], ['KNOCKDOWNS', 'kd'], ['TAKEDOWNS', 'td'], ['POSITIONS WON', 'adv'], ['SUBMISSION TRIES', 'sub']]
    .map(([l, k]) => '<tr><td class="you">' + tot(H, k) + '</td><th>' + l + '</th><td class="him">' + tot(1 - H, k) + '</td></tr>').join('');
  const cards = o.cards ? '<div class="cards">' + Object.entries(o.cards).map(([n, t]) => '<span>' + n.toLowerCase() + ' judge <b class="you">' + t[H] + '</b>-<b class="him">' + t[1 - H] + '</b></span>').join('') + '</div>' : '';
  const ko = o.method !== 'DECISION' && o.method !== 'DRAW';
  return '<div class="ebox ' + cls + '"><div class="ewin">' + win + '</div><div class="ehow">' + (METHOD[o.method] || o.method) + (ko ? ' · ROUND ' + o.round : ' · ' + st.rules.rounds + ' ROUNDS') + '</div>' + cards
    + whyHTML(st, H)   // FIVEFIX1 item 2: one plain line from the fight's own log, each judge's rounds, damage by round
    + '<div class="elogbox hidden" id="elog"></div>'
    + '<table class="etab"><tr><td class="you">' + U.names[H].toUpperCase() + '</td><th></th><td class="him">' + U.names[1 - H].toUpperCase() + '</td></tr>' + rows + '</table>'
    + '<div class="ebtns"><span class="btn go" data-act="rematch">REMATCH</span><span class="btn" data-act="again">NEW BOUT</span><span class="btn ghost" data-act="picker">PICK FIGHTERS</span><span class="btn ghost elog" data-act="endlog">FIGHT LOG</span></div>'
    + '<div class="eseed">Bout No. ' + U.seed + ' - the same number deals the same cards.</div></div>';
}
