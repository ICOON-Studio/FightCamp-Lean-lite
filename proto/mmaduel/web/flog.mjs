// S606 (owner: "i do 2 attacks i see only one reaction from him can you make the log stay so i can read what happenned"):
// the fight log - every card of every turn in plain words, kept on screen in the stage's top-right corner (never near the
// men). Built only from the engine's own event log up to what the page has shown; it adds no rule.
// One line a card: who, the card, where it went, his answer (or why there was none), what came of it.
import { POS } from './words.mjs';

const ZW = { HEAD: 'head', BODY: 'body', LEGS: 'legs' };
const esc = (t) => String(t).replace(/</g, '&lt;');
// V15MIX1: a meter payoff in plain words (METER_PAY {p, kind, what, n}); mine = the meter is the player's
export function payWords(e, mine) {
  const Y = mine ? 'YOUR ' : 'HIS ', him = mine ? 'he' : 'you', his = mine ? 'his' : 'your';
  const t = {
    'COMBO|dmg': 'COMBO CHAIN: +' + e.n + ' damage', 'COMBO|rhythm': 'COMBO CHAIN: +1 point',
    'CHOP|legs': 'CHOP: ' + him + ' get' + (mine ? 's' : '') + ' ' + e.n + ' breath less back', 'CHOP|step': 'CHOP: ' + his + ' step costs +' + e.n + ' breath',
    'CHOP|slip': 'CHOP: ' + his + ' slip costs +' + e.n + ' breath', 'CHOP|kick': 'CHOP: ' + his + ' kick costs +' + e.n + ' breath',
    'CONTROL|escape': 'CONTROL: ' + his + ' escape costs +' + e.n + ' breath', 'CONTROL|drain': 'CONTROL: ' + him + ' lose' + (mine ? 's' : '') + ' ' + e.n + ' breath underneath',
    'CONTROL|ride': 'CONTROL: the referee waits one more turn',
    'THREAT|sub': 'SUBMISSION THREAT: the submission counts double', 'THREAT|tried': 'SUBMISSION THREAT: spent on the try',
  }[e.kind + '|' + e.what];
  return t ? Y + t : null;
}

export function logLines(log, upto, U) {
  const H = U.human, C = U.C.cards, out = [];
  let turn = null, slot = null;
  const nm = (id) => (C[id] ? C[id].name.replace(' (basic)', '') : id);
  const flush = () => {
    if (!slot) return;
    const c = C[slot.id], atk = c && c.tell === 'ATTACK' && c.kind !== 'FEINT';
    let ans = '';
    if (slot.react) ans = (slot.react.p === H ? 'your ' : 'his ') + nm(slot.react.card) + (slot.react.read ? ' (read)' : '') + ': ' + slot.res;
    else if (atk && turn) ans = turn.answered ? (turn.mine ? 'no answer: he had used his one answer' : 'no answer: you had used your one answer')
      : (turn.mine ? 'he did not answer' : 'you did not answer');
    const gl = slot.soak ? '<div class="g">' + (slot.soakP === H ? 'your' : 'his') + ' Guard took ' + slot.soak + (slot.ctrl ? ' (a takedown / sub ' + slot.ctrl + ' harder)' : '') + ' · ' + slot.left + ' left</div>' : '';
    const ml = (slot.pays || []).map((t) => '<div class="m">' + esc(t) + '</div>').join('');
    out.push({ cls: (turn && turn.mine ? 'you' : 'him') + (slot.good ? ' good' : slot.bad ? ' bad' : ''),
      html: '<b>' + (turn && turn.mine ? 'YOU' : 'HE') + '</b> ' + esc(nm(slot.id)) + (slot.zone ? ' <small>' + ZW[slot.zone] + '</small>' : '')
        + (slot.out ? ' <span class="r">' + esc(slot.out) + '</span>' : '') + (ans ? '<div class="a">' + esc(ans) + '</div>' : '') + gl + ml });
    slot = null;
  };
  for (let i = 0; i < upto && i < log.length; i++) {
    const e = log[i];
    switch (e.t) {
      case 'COMMIT': {
        flush();
        const mine = e.p === H;
        turn = { mine, cards: (e.cards || '').split(' ').filter(Boolean).map((x) => x.split(':')), answered: false };
        out.push({ cls: 'turn ' + (mine ? 'you' : 'him'), html: (mine ? 'YOUR TURN' : 'HIS TURN') + (turn.cards.length ? '' : ' · passed') });
        break;
      }
      case 'SLOT': {
        flush();
        const x = turn && turn.cards[e.k];
        slot = { id: x ? x[0] : '?', zone: x && x[1] ? x[1] : null };
        break;
      }
      case 'REACT': if (slot) { slot.react = { p: e.p, card: e.card, read: e.read }; if (turn) turn.answered = true; } break;
      case 'GUARD_SET': if (slot && e.by !== 'passive') slot.res = 'up (' + e.n + ')'; break;
      case 'GUARD_SOAK': if (slot) { slot.soak = (slot.soak || 0) + e.d; slot.left = e.left; slot.soakP = e.p; if (e.zone === 'CONTROL') slot.ctrl = e.ctrl; } break;
      case 'METER_PAY': { const t = payWords(e, e.p === H); if (!t) break; if (e.what === 'legs' || e.what === 'drain') flush(); if (slot) (slot.pays = slot.pays || []).push(t); else out.push({ cls: 'meter ' + (e.p === H ? 'you' : 'him'), html: '<div class="m">' + esc(t) + '</div>' }); break; }
      case 'CONTEST': if (slot) slot.res = e.res === 'FULL' ? 'stopped it' : e.res === 'PARTIAL' ? 'took some off' : e.fit ? 'beaten' : 'wrong answer'; break;
      case 'CRIT': if (slot) slot.crit = true; break;
      case 'DMG':
        if (slot && turn) {
          const attacker = (e.p === H) === turn.mine;
          if (attacker) { slot.out = e.d > 0 ? (slot.crit ? 'CRIT ' : 'HIT ') + e.d : 'blocked'; if (e.d > 0) slot.good = turn.mine, slot.bad = !turn.mine; }
          else slot.res = (slot.res || 'stopped it') + ', hit back ' + e.d;
        }
        break;
      case 'MISS': if (slot) slot.out = 'missed (' + e.hit + '%)'; break;
      case 'FAILED': if (slot) slot.out = 'failed (' + e.ch + '%)'; break;
      case 'FIZZLE': if (slot) slot.out = 'fizzled'; break;
      case 'CONTROL_OK': if (slot) slot.out = e.sub != null ? 'sub ' + e.sub + '/3' : e.pos ? (POS[e.pos] || e.pos).toLowerCase() : 'worked'; break;
      case 'BAITED': if (slot) slot.out = 'he bit: +1 momentum'; break;
      case 'KNOCKDOWN': flush(); out.push({ cls: 'big', html: 'KNOCKDOWN · ' + (e.p === H ? 'he is down' : 'you are down') }); break;
      case 'LIMPING': flush(); out.push({ cls: 'big', html: (e.p === H ? 'YOU ARE' : 'HE IS') + ' LIMPING' }); break;
      case 'REF_STANDUP': flush(); out.push({ cls: 'big', html: 'REFEREE: STAND UP' }); break;
      case 'ROUND_END': flush(); out.push({ cls: 'round', html: 'END OF ROUND ' + e.r }); break;
      case 'END': flush(); break;
    }
  }
  flush();
  return out;
}
export function logHTML(log, upto, U) {
  const L = logLines(log, upto, U).slice(-60);
  return '<div class="ftitle" data-tip="res:FLOG">FIGHT LOG</div><div class="flines">' + L.map((l) => '<div class="fl ' + l.cls + '">' + l.html + '</div>').join('') + '</div>';
}
