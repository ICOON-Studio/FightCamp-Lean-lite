// KICKFIGHT2 (S597): the new kick rules, one check each. node proto/twohands/tools/kickfight2/kick2_check.mjs -> KICK2_CHECK ok=N bad=0
import * as R from '../../core/fight4_rules.mjs';
let ok = 0, bad = 0; const t = (c, m) => { if (c) ok++; else { bad++; console.log('BAD ' + m); } };
const G0 = (d = 2, lead = 0) => { const G = R.newGame('silk', 'iron', 7, 'kickboxing'); G.x = [3, 3 + d]; G.lead = lead; return G; };
// 1. the height read
t(R.seenKey('lowk') === 'kick:low', 'low kick shows LOW'); for (const id of ['bodyk', 'headk', 'teep']) t(R.seenKey(id) === 'kick:high', id + ' shows HIGH'); t(R.seenKey('knee') === 'body:knee', 'the knee is not hidden');
{ const G = G0(); const hi = { t: 'block', zone: 'head' }, lo = { t: 'block', zone: 'body' };
  for (const id of ['bodyk', 'headk', 'teep']) { t(R.odds(G, 0, id, { def: hi }).how === 'blocked', 'Block high blocks ' + id); t(!R.odds(G, 0, id, { def: lo }).stop, 'Block low does not stop ' + id); }
  t(R.odds(G, 0, 'lowk', { def: lo }).how === 'checked', 'Block low checks the low kick'); t(!R.odds(G, 0, 'lowk', { def: hi }).stop, 'Block high does not stop the low kick');
  t(R.odds(G, 0, 'headk', { def: { t: 'roll' } }).stop > 0 && !R.odds(G, 0, 'bodyk', { def: { t: 'roll' } }).stop, 'a Roll ducks only the head kick'); }
// 2. a feint may show the wrong height: fake Low Kick, then the Head Kick
{ const G = G0(); G.f[0].st = 20; t(R.planLegal(G, { step: 'none', combo: ['lowk', 'headk'], feint: 1, fi: 0 }), 'fake low kick then head kick is legal'); t(!R.planLegal(G, { step: 'none', combo: ['lowk', 'headk'] }), 'two real kicks are not'); }
// 3. the knee is a kick: ends the combination, never opens it, one a combination
{ const G = G0(1); G.f[0].st = 20; t(R.planLegal(G, { step: 'none', combo: ['hook', 'knee'] }), 'hook then knee'); t(!R.planLegal(G, { step: 'none', combo: ['knee', 'hook'] }), 'the knee cannot open'); }
{ const G = G0(1); const a = R.odds(G, 0, 'knee', {}), b = R.odds(G, 0, 'knee', { def: { t: 'none', failed: 'clinch' } }); t(b.crit === a.crit + R.TUNE.kneeCrit && b.dmg === a.dmg + R.TUNE.kneeDmg, 'the knee from the hold: +crit +dmg');
  G.x = [3, 8]; G.x[0] = 7; const c = R.odds(G, 0, 'knee', {}); t(c.parts.crit.some((p) => p[0] === 'the knee on the ropes'), 'the knee on the ropes'); }
// 4. step in priced: caught stepping in = moved into it; a jammed kick's counter is light
{ const G = G0(); const a = R.odds(G, 0, 'bodyk', {}), b = R.odds(G, 0, 'bodyk', { def: { t: 'none', failed: 'in' } }); t(b.wrong && b.dmg === a.dmg + R.TUNE.wrongDmg && b.crit > a.crit, 'caught stepping in: he moved into it'); }
{ let seen = 0; for (let s = 1; s < 400 && seen < 5; s++) { const G = R.newGame('silk', 'iron', s, 'kickboxing'); G.lead = 0; G.f[0].st = 20; G.f[1].st = 20; R.setLead(G, { step: 'none', combo: ['bodyk'] });
    if (G.phase !== 'answer') continue; R.setAnswer(G, { t: 'in' }); if (G.phase === 'react' && G.win.kind === 'counter') { seen++; t(G.win.opts.every((o) => o.t === 'stay' || R.CARDS[o.id].w <= 1), 'jam counter is light only'); } } t(seen > 0, 'a jam counter window was seen'); }
// 5. the teep keeps the lead only when it pushed
{ let pushed = 0, ropes = 0; for (let s = 1; s < 300; s++) { const G = R.newGame('silk', 'iron', s, 'kickboxing'); G.lead = 0; R.setLead(G, { step: 'none', combo: ['teep'] }); if (G.phase === 'answer') R.setAnswer(G, { t: 'none' });
    const e = G.log.find((x) => x.p && x.id === 'teep'); if (e && (e.res === 'hit' || e.res === 'crit')) { pushed++; t(G.lead === 0, 'a pushing teep keeps the lead'); } if (pushed > 3) break; }
  for (let s = 1; s < 300; s++) { const G = R.newGame('silk', 'iron', s, 'kickboxing'); G.lead = 0; G.x = [6, 8]; R.setLead(G, { step: 'none', combo: ['teep'] }); if (G.phase === 'answer') R.setAnswer(G, { t: 'none' });
    const e = G.log.find((x) => x.p && x.id === 'teep'); if (e && (e.res === 'hit' || e.res === 'crit')) { ropes++; t(G.lead === 1, 'a teep on the ropes (no push) gives the lead'); } if (ropes > 3) break; } t(pushed && ropes, 'teeps landed both ways'); }
// 6. hurt legs cost his heavy punches
{ const G = G0(1); const a = R.odds(G, 0, 'over', {}); G.f[0].lowN = R.TUNE.legCount; const b = R.odds(G, 0, 'over', {}), j = R.odds(G, 0, 'jab', {});
  t(b.hit === a.hit - R.TUNE.legPunchHit && b.dmg === a.dmg - R.TUNE.legPunchDmg, 'hurt legs: heavy punch -hit -dmg'); t(!j.parts.hit.some((p) => p[0] === 'his legs are gone'), 'a light punch is untouched'); }
// 7. a boxing bout never meets any of it
{ const G = R.newGame('silk', 'iron', 3); t(!G.kb && R.odds(G, 0, 'over', {}).hit === R.odds(G, 0, 'over', {}).hit, 'boxing bout'); }
console.log(`KICK2_CHECK ok=${ok} bad=${bad}`); if (bad) process.exitCode = 1;
