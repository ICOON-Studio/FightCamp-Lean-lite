// S606 (owner: "i do 2 attacks i see only one reaction from him can you make the log stay so i can read what happenned"):
// the fight log - every card of every turn in plain words, kept on screen in the stage's top-right corner (never near the
// men). Built only from the engine's own event log up to what the page has shown; it adds no rule.
// One line a card: who, the card, where it went, his answer (or why there was none), what came of it.
import { POS, fizzleWhy } from './words.mjs';
import { fizzleExtra, emptyWhy } from './rulefix.mjs';   // RULEFIX1 D (taxed cost, knockdowns), F (a card that did nothing)
import { kdWords } from './reviewfix2.mjs';   // REVIEWFIX2 3: a knockout says KNOCKOUT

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

// REVIEWFIX1 (S608, REVIEW608 Fable): (D1) a card of his shows in the log only once it resolves, or as "Read: <card>" once
// Read - before that the line is "HE ATTACK ?" / "HE NO ATTACK ?"; (D2/D3) one line a card with one outcome, never
// "undefined"; (D5) a fizzled card gets its own line with the reason. snaps (optional, the duel's per-event snapshots)
// give the fizzle reason its range / breath.
const PENDING = new Set(['READ', 'RXOPP']);   // the only events between his SLOT and the question the page waits on
export function answerWord(slot, rc) {
  if (slot.gres) return slot.gres;
  if (slot.baited) return 'fooled by the feint';
  let w;
  if (!slot.cres) w = 'no effect';
  else if (slot.cres === 'FAIL') w = slot.fit ? 'beaten' : 'wrong answer';
  else if (slot.miss) w = 'not needed - it missed';
  else if (slot.failed || slot.ok) w = 'made it harder';
  else if (slot.dmg > 0) w = 'took some off';
  else if (slot.dmg === 0) w = 'blocked it';
  else w = 'stopped it';   // TOURNEY1B: no damage, no miss, no fail: the answer stopped the card (the line says "stopped"), whatever answered it
  return w + (slot.back ? ', hit back ' + slot.back : '');
}
export function logLines(log, upto, U, snaps = U.duel && U.duel.snaps) {
  const H = U.human, C = U.C.cards, out = [];
  let turn = null, slot = null, start = null, last = null;   // last: the snapshot before the event now read (RULEFIX1 F)
  const nm = (id) => (C[id] ? C[id].name.replace(' (basic)', '') : id);
  const n = Math.min(upto, log.length);
  const flush = (open) => {
    if (!slot) return;
    const c = C[slot.id], atk = c && c.tell === 'ATTACK' && c.kind !== 'FEINT', mine = !!(turn && turn.mine);
    const who = '<b>' + (mine ? 'YOU' : 'HE') + '</b> ';
    if (open && !mine) {   // D1: his card has not resolved yet - only what the board shows
      const read = turn && turn.read.has(slot.k);
      out.push({ cls: 'him', html: who + (read ? 'Read: ' + esc(nm(slot.id)) : (c && c.tell === 'ATTACK' ? 'ATTACK' : 'NO ATTACK') + ' ?') });
      slot = null; return;
    }
    if (!slot.out && slot.cres && slot.cres !== 'FAIL' && !slot.gres) slot.out = 'stopped';
    if (!slot.out && slot.p != null && slot.sn && last) slot.out = emptyWhy(c, slot.sn.f[slot.p], last.f[slot.p], U.R || U.C.rules);   // RULEFIX1 F (REVIEWFIX2 2: by the rule)
    let ans = '';
    if (slot.react) ans = (slot.react.p === H ? 'your ' : 'his ') + nm(slot.react.card) + (slot.react.read ? ' (read)' : '') + ': ' + answerWord(slot, C[slot.react.card]);
    else if (atk && turn && !slot.fizz) ans = turn.answered ? (mine ? 'no answer: he had used his answer' : 'no answer: you had used your answer')
      : (mine ? 'he did not answer' : 'you did not answer');
    const gl = slot.soak ? '<div class="g">' + (slot.soakP === H ? 'your' : 'his') + ' Guard took ' + slot.soak + (slot.ctrl ? ' (a takedown ' + slot.ctrl + ' harder)' : '') + ' · ' + slot.left + ' left</div>' : '';
    const ml = (slot.pays || []).map((t) => '<div class="m">' + esc(t) + '</div>').join('');
    out.push({ cls: (mine ? 'you' : 'him') + (slot.good ? ' good' : slot.bad ? ' bad' : ''),
      html: who + esc(nm(slot.id)) + (slot.zone ? ' <small>' + ZW[slot.zone] + '</small>' : '')
        + (slot.out ? ' <span class="r">' + esc(slot.out) + '</span>' : '') + (ans ? '<div class="a">' + esc(ans) + '</div>' : '') + gl + ml });
    slot = null;
  };
  const slotAt = (k, id) => { const x = turn && turn.cards[k]; return { id: id || (x ? x[0] : '?'), zone: x && x[1] ? x[1] : null, k }; };
  for (let i = 0; i < n; i++) {
    const e = log[i];
    last = snaps && i > 0 ? snaps[i - 1] : null;
    switch (e.t) {
      case 'START': start = e; break;
      case 'COMMIT': {
        flush();
        const mine = e.p === H;
        // D8: a pass at 0 breath says so (the rules let him rest; Recover Breath costs no breath - the bot chose to pass)
        const dry = !e.cards && start && start.p === e.p && start.sta === 0 ? (mine ? ' with 0 breath' : ' with 0 breath (he rests)') : '';
        turn = { mine, cards: (e.cards || '').split(' ').filter(Boolean).map((x) => x.split(':')), answered: false, k: -1, read: new Set() };
        out.push({ cls: 'turn ' + (mine ? 'you' : 'him'), html: (mine ? 'YOUR TURN' : 'HIS TURN') + (turn.cards.length ? '' : ' · passed' + dry) });
        break;
      }
      case 'SLOT': flush(); slot = slotAt(e.k, e.card); slot.p = e.p; slot.sn = snaps && snaps[i]; if (turn) turn.k = e.k; break;
      case 'FIZZLE': {   // D5: no SLOT comes before a fizzle - the card gets its own line, with why
        flush();
        const k = turn ? turn.k + 1 : 0; if (turn) turn.k = k;
        slot = slotAt(k, e.card); slot.fizz = true;
        const sn = snaps && snaps[i];
        slot.out = 'fizzled: ' + fizzleWhy(C[e.card], e.at, sn ? sn.range : null, sn ? sn.f[e.p].sta : 99, sn ? sn.f[e.p].mom : 9, sn ? fizzleExtra(U.R || U.C.rules, sn, e.p, C[e.card], H) : { mine: e.p === H });
        break;
      }
      case 'READ': if (turn) turn.read.add(e.k); break;
      case 'REACT': if (slot) { slot.react = { p: e.p, card: e.card, read: e.read }; if (turn) turn.answered = true; } break;
      case 'GUARD_SET': if (slot && e.by !== 'passive') slot.gres = 'up (' + e.n + ')'; break;
      case 'GUARD_SOAK': if (slot) { slot.soak = (slot.soak || 0) + e.d; slot.left = e.left; slot.soakP = e.p; if (e.zone === 'CONTROL') slot.ctrl = e.ctrl; } break;
      case 'METER_PAY': { const t = payWords(e, e.p === H); if (!t) break; if (e.what === 'legs' || e.what === 'drain') flush(); if (slot) (slot.pays = slot.pays || []).push(t); else out.push({ cls: 'meter ' + (e.p === H ? 'you' : 'him'), html: '<div class="m">' + esc(t) + '</div>' }); break; }
      case 'CONTEST': if (slot) { slot.cres = e.res; slot.fit = e.fit; } break;
      case 'CRIT': if (slot) slot.crit = true; break;
      case 'DMG':
        if (slot && turn) {
          const attacker = (e.p === H) === turn.mine;
          if (attacker) { slot.dmg = e.d; slot.out = e.d > 0 ? (slot.crit ? 'CRIT ' : 'HIT ') + e.d : 'blocked'; if (e.d > 0) slot.good = turn.mine, slot.bad = !turn.mine; }
          else slot.back = (slot.back || 0) + e.d;
        }
        break;
      case 'MISS': if (slot) { slot.miss = true; slot.out = 'missed: ' + e.hit + '% to hit, the ' + (100 - e.hit) + '% came up'; } break;
      case 'FAILED': if (slot) { slot.failed = true; slot.out = 'failed: ' + e.ch + '% to work, the ' + (100 - e.ch) + '% came up'; } break;
      case 'CONTROL_OK': if (slot) { slot.ok = true; slot.out = C[e.card] && C[e.card].kind === 'SUB' ? 'sub ' + e.sub + '/3' : e.pos ? (POS[e.pos] || e.pos).toLowerCase() : 'worked'; } break;
      case 'BAITED': if (slot) { slot.baited = true; slot.out = turn && turn.mine ? 'he bit: +1 momentum' : 'you bit: +1 his momentum'; } break;
      case 'KNOCKDOWN': { flush(); const k = kdWords(log, i, H); out.push({ cls: 'big', html: k.title + ' · ' + k.sub }); break; }
      case 'LIMPING': flush(); out.push({ cls: 'big', html: (e.p === H ? 'YOU ARE' : 'HE IS') + ' LIMPING' }); break;
      case 'REF_STANDUP': flush(); out.push({ cls: 'big', html: 'REFEREE: STAND UP' }); break;
      case 'ROUND_END': flush(); out.push({ cls: 'round', html: 'END OF ROUND ' + e.r }); break;
      case 'END': flush(); break;
    }
  }
  // the trailing card is still open (his question pending) when nothing but a Read / the answer prompt follows its SLOT
  let open = !!slot && !slot.fizz;
  if (open) for (let i = n - 1; i >= 0 && log[i].t !== 'SLOT'; i--) if (!PENDING.has(log[i].t) && !(log[i].t === 'METER' && log[i].why === 'read')) { open = false; break; }   // ANSWER3: a Read's chain link is pending too
  last = snaps && n > 0 ? snaps[n - 1] : null;
  flush(open);
  return out;
}
export function logHTML(log, upto, U, keep = 60) {
  const L = logLines(log, upto, U);
  // FIVEFIX1: the cards the hand dropped (the page plays the engine's own discard pick), each at its place in the log
  for (const d of (U && U.drops ? U.drops : []).filter((x) => x.at <= upto).reverse()) L.splice(logLines(log, d.at, U).length, 0, { cls: 'dlog', html: 'you dropped ' + d.name + ' (your hand holds 7)' });
  // RULEFIX1 B: an answer his hidden card forbade - the line after that card's line
  for (const d of (U && U.notes ? U.notes : []).filter((x) => x.at <= upto).reverse()) L.splice(logLines(log, d.at, U).length, 0, { cls: 'dlog', html: esc(d.html) });
  L.splice(0, Math.max(0, L.length - keep));
  return '<div class="ftitle" data-tip="res:FLOG">FIGHT LOG</div><div class="flines">' + L.map((l) => '<div class="fl ' + l.cls + '">' + l.html + '</div>').join('') + '</div>';
}
