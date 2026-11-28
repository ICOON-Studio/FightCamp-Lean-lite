// MMCPLAY1 (our code): read a finished (or running) bout of the demo and turn it into one line per turn + counts.
// Turn = one chain link: the initiator's attack, the responder's answers in the three windows, what it did.
const WINDOW = { 'choose-attack+predict': 'attack', 'responder-predict': 'predict', 'responder-react': 'react', 'initiator-surprise': 'surpriseA', 'responder-surprise': 'surpriseD' };
const isLong = (c) => (c?.specialDescriptions || []).some((d) => /long range/i.test(d.title || ''));
const txt = (e) => String(e?.explanation || e?.main || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export function linkLine(game, link, ctx = {}) {
  const name = (id) => (id === game.player1.id ? game.player1.username : id === game.player2.id ? game.player2.username : '?');
  const parts = { attack: [], predict: [], react: [], surpriseA: [], surpriseD: [] };
  for (const p of link.playStack || []) {
    const w = WINDOW[p.phase] || p.phase; const c = p.card || {};
    const tag = (c.tags || []).includes('attack') ? (p.attackMode ? p.attackMode.replace('committed', 'normal').replace('full-power', 'FULL') : '') + (isLong(c) ? ',LR' : '') : '';
    let who = p.playerId === link.initiatorId ? '' : '';
    // the initiator's own card in the predict phase is the attack; the responder's card there is a prediction
    const slot = w === 'attack' && p.playerId !== link.initiatorId ? 'predict' : w;
    (parts[slot] || (parts[slot] = [])).push(c.name + (tag ? ' [' + tag + ']' : '') + who);
  }
  const dmg = [];
  for (const e of link.events || []) if (e.id === 'deal-damage') { const d = [e.hp && e.hp + 'HP', e.hhp && e.hhp + 'HHP', e.stamina && e.stamina + 'SP'].filter(Boolean).join(' '); if (d) dmg.push(name(e.targetId) + ' -' + d); }
  const special = (link.events || []).map(txt).filter((t) => /distance|clinch|takedown|grappl|overwhelm|off rhythm|dazed/i.test(t)).map((t) => t.replace(/^Give status /, '+'));
  const keep = link.nextInitiatorId === link.initiatorId ? 'keeps' : 'LOSES';
  return `${ctx.prefix || ''}${name(link.initiatorId)}: ${parts.attack.join(' + ') || '(pass)'} | ${name(link.responderId)} predict:${parts.predict.join('+') || '-'} react:${parts.react.join('+') || '-'} surprise:${[...parts.surpriseA.map((x) => 'A:' + x), ...parts.surpriseD.map((x) => 'D:' + x)].join('+') || '-'} | ${dmg.join(', ') || 'no damage'} | ${name(link.initiatorId)} ${keep} initiative (${link.nextInitiatorShortReason || '?'})${link.fightState && link.fightState !== 'standing' ? ' [' + link.fightState + ']' : ''}${special.length ? ' {' + [...new Set(special)].join('; ') + '}' : ''}`;
}

export function allLinks(game) {
  const out = [];
  for (const e of game.previousExchanges || []) for (const l of e.chainLinks || []) out.push({ ex: e.exchangeIndex, round: e.round, link: l });
  // the exchange still running: its finished turns
  const a = game.activeExchange;
  if (a && !(game.previousExchanges || []).some((e) => e.exchangeIndex === a.exchangeIndex)) for (const l of a.previousChainLinks || []) out.push({ ex: a.exchangeIndex, round: game.round, link: l });
  return out;
}

export function boutStats(game) {
  const s = { links: 0, exchanges: (game.previousExchanges || []).length, kept: 0, lost: 0, reasons: {}, windows: { predict: 0, react: 0, surpriseA: 0, surpriseD: 0 },
    linksWithAnswer: { predict: 0, react: 0, surprise: 0, none: 0 }, attacks: 0, longRange: 0, modes: {}, feints: 0, feintBitten: 0, feintCalled: 0,
    createDistance: 0, clinchOrGrapple: 0, grappleLinks: 0, cards: {}, exchangeLengths: [], winner: game.winner?.username, how: '', rounds: game.round,
    hp: [game.player1.health, game.player2.health], hpDamage: 0, hhpDamage: 0, damagingLinks: 0, distanceCards: {} };
  for (const e of game.previousExchanges || []) s.exchangeLengths.push((e.chainLinks || []).length);
  let prevState = 'standing';
  for (const { link } of allLinks(game)) {
    s.links++;
    if (link.nextInitiatorId === link.initiatorId) s.kept++; else s.lost++;
    const r = (link.nextInitiatorShortReason || '?').replace(game.player1.username, 'X').replace(game.player2.username, 'X');
    s.reasons[r] = (s.reasons[r] || 0) + 1;
    const seen = new Set();
    for (const p of link.playStack || []) {
      let w = WINDOW[p.phase] || p.phase; if (w === 'attack' && p.playerId !== link.initiatorId) w = 'predict';
      const c = p.card || {}; s.cards[c.name] = (s.cards[c.name] || 0) + 1;
      if (w === 'attack' && (c.tags || []).includes('attack')) {
        s.attacks++; if (isLong(c)) s.longRange++;
        const m = (p.attackMode || 'none').replace('committed', 'normal'); s.modes[m] = (s.modes[m] || 0) + 1;
        if (p.attackMode === 'feint') s.feints++;
      }
      if (w in s.windows) { s.windows[w]++; seen.add(w.startsWith('surprise') ? 'surprise' : w); }
    }
    if (seen.size === 0) s.linksWithAnswer.none++; for (const w of seen) s.linksWithAnswer[w]++;
    let hit = 0; for (const e of link.events || []) if (e.id === 'deal-damage') { s.hpDamage += e.hp || 0; s.hhpDamage += e.hhp || 0; hit += (e.hp || 0) + (e.hhp || 0); }
    if (hit > 0) s.damagingLinks++;
    for (const p of link.playStack || []) if (/^(Push kick|Disengage|Pursue|Clinch)$/.test(p.card?.name || '')) s.distanceCards[p.card.name] = (s.distanceCards[p.card.name] || 0) + 1;
    if (/fell for a feint/i.test(r)) s.feintBitten++;
    if (/feint was called/i.test(r)) s.feintCalled++;
    const evs = (link.events || []).map(txt).join(' | ');
    if (/distance/i.test(evs + ' ' + r)) s.createDistance++;
    const st = link.fightState || 'standing';
    if (st !== 'standing') s.grappleLinks++;
    if (st !== prevState && st !== 'standing') s.clinchOrGrapple++;
    prevState = st;
  }
  const last = (game.eventLog || []).map((e) => txt(e)).filter((t) => /wins/i.test(t)).pop();
  s.how = last ? last.replace(game.player1.username, 'X').replace(game.player2.username, 'X').replace(/^.*wins /, '').replace(/[!.]/g, '') : 'no result';
  return s;
}
