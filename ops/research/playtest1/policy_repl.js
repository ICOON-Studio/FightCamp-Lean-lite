// PLAYTEST1 round 2: the screen-reading policy used from the Claude Code REPL to drive play.py (cmd() writes ctl/cmd_N.json, reads res_N.json).
// It reads only page text. NOTE: decide() was extended in steps (corner, counter, press phases) - see playtest logs; outer wrappers are in the report.

// look
globalThis.look = async () => {
  const t = (await cmd({op:'text'})).value || '';
  const i = t.indexOf('YOUR HAND');
  const top = t.slice(t.indexOf('SILK') >= 0 ? 0 : 0, i).replace(/\n+/g,' | ').replace(/^.*?New bout v[\d.a-z]+ \| /,'');
  const hand = (await cmd({op:'eval', js:`[...document.querySelectorAll('.ac')].map(e=>e.className.replace('ac','').trim()+'::'+e.innerText.replace(/\\n+/g,' '))`})).value;
  return {top, hand: (hand||[]).map(h=>h.replace(/HIT |DAMAGE |CRIT DMG |CRIT /g,'').slice(0,140)), handHdr: t.slice(i, i+160).split('\n')[0]};
};

// card
globalThis.card = async (name) => cmd({op:'click', sel:`.ac:has(h3:text-is("${name}"))`});

// say
globalThis.say = async (s) => { await cmd({op:'banner', text:s}); await cmd({op:'eval', js:`(()=>{const b=document.getElementById('__pt_banner'); b.style.top='auto'; b.style.bottom='6px'; b.style.right='8px'; b.style.maxWidth='760px'; b.style.fontSize='16px'; return 1})()`}); await sleep(1600); };

// brief
globalThis.brief = (l) => { const b = _brief(l); const t = l.top; const firstYou = /^[A-Z]+ \| [A-Za-z-]+ - you/.test(t.replace(/^.*?(SILK|IRON|GHOST) \| /, '$1 | ')) ; 
  // if the left panel is not "you", swap so stats[0] is always me
  const leftIsMe = / - you \| HEAD/.test(t.split('ROUND')[0]); if (!leftIsMe && b.stats.length===2) b.stats = [b.stats[1], b.stats[0]]; return b; };

// act
globalThis.act = async (b, clicks, banner, note) => {
  await say(banner);
  for (const c of clicks) { const r = typeof c==='string' ? await cmd({op:'click', text:c, exact:true}) : await cmd(c); if(!r.ok) { self.log('click fail', JSON.stringify(c), r.error.slice(0,300)); } await sleep(1300); }
  if (note) logb(b, note);
};

// cont
globalThis.cont = async () => { await sleep(1200); for (let i=0;i<4;i++){ const has=(await cmd({op:'eval', js:`[...document.querySelectorAll('button,div')].some(e=>e.innerText==='CONTINUE'&&e.offsetParent)`})).value; if(!has) break; await cmd({op:'click', text:'CONTINUE', exact:true}); await sleep(2200);} return brief(await look()); };

// phaseOf
globalThis.phaseOf = (l) => {
  const t = l.top;
  if (/CONTINUE \| Space or Enter/.test(t)) return 'continue';
  if (/YOU ARE HURT - one click/.test(t)) return 'hurt';
  if (/YOUR MOVE - pick one card/.test(t)) return 'defend';
  if (l.hand.some(h=>h.startsWith('lead'))) return 'lead';
  return 'other';
};

// parseHis
globalThis.parseHis = (t) => {
  const m = t.match(/THROWS \| ([^|]+)\| 1 \| ([^|]+?) \| (\d+)% - (\d+) dmg - speed (\d) \| (\w+) - (\w+) to the (\w+)/);
  const st = (t.match(/He has (\d+) stamina/)||[])[1];
  const only = /It is the only one/.test(t);
  return m ? {name:m[2], hit:+m[3], dmg:+m[4], weight:m[6], kind:m[7], target:m[8], st: st?+st:null, only} : {st: st?+st:null, only};
};

// inCard
globalThis.inCard = (title, chip) => ({op:'click', sel:`.ac:has(h3:text-is("${title}")) >> text=${chip}`});

// C
globalThis.C = (title) => ({op:'click', sel:`.ac:has(h3:text-is("${title}"))`});

// beats
globalThis.beats = (t) => { const i=t.indexOf('BEAT BY BEAT'); return i<0?'':t.slice(i+12, t.indexOf('CONTINUE', i)).replace(/ \| /g,' | ').slice(0,700); };

// run
globalThis.run = async (b, P, maxSteps=40) => {
  let others = 0;
  for (let k=0;k<maxSteps;k++) {
    const l = await look(); const ph = phaseOf(l);
    if (ph==='continue') { others=0; const tt=l.top; logb(b, '  -> '+brief(l).stats.join(' / ')+' :: '+beats(tt));
      if (/KNOCK|DOWN|exchange 10 of 10|END OF ROUND|DECISION|WINS|STOPPAGE|COUNT/i.test(beats(tt))) { await cmd({op:'shot', path:`${dir}/${b}_k${k}_${Date.now()%100000}.png`}); await sleep(3000); }
      await cmd({op:'click', text:'CONTINUE', exact:true}); await sleep(2200); continue; }
    const d = decide(l, P);
    if (!d) { if (++others < 5) { await sleep(2000); continue; } return {stop:'other', l: brief(l)}; }
    others = 0;
    await say(d.why); logb(b, d.why);
    for (const c of d.clicks) { const r = await cmd(c); if (!r.ok) { logb(b,'click failed '+JSON.stringify(c)); return {stop:'clickfail', c, err:r.error.slice(0,300), l: brief(l)}; } await sleep(1300); }
    await sleep(3500);
  }
  return {stop:'max'};
};

// outLead
globalThis.outLead = (ok, hisS, myS, t) => {
  const atClose = /CLOSE\b/.test((t.match(/Your combination, from (\w+)/)||[])[1]||'') || /from Close/.test(t);
  let cards = [];
  if (atClose && ok('Step back') && hisS > 6) cards.push('Step back');
  if (hisS <= 6) { cards.push('Jab'); cards.push(ok('Left Hook')?'Left Hook':'Check Hook'); cards.push('Cross'); return {cards: cards.filter(ok).slice(0,4), why:`He is tired (${hisS} stamina): Jab to set up, then the hooks and Cross for crits.`}; }
  const r = Math.random();
  if (r<0.4) cards.push('Jab','Cross','Guard'); else if (r<0.7) cards.push('Stiff Jab','Body Cross','Guard'); else cards.push('Body Jab','Check Hook','Guard');
  return {cards: cards.filter(ok).slice(0,4), why:`My lead${atClose?' at Close':''}: ${cards.join(', ')} - work behind the jab, keep a Guard for his answer.`};
};

// pressLead
globalThis.pressLead = (ok, hisS, myS, t) => {
  const from = (t.match(/Your combination, from (\w+)/)||[])[1];
  let cards = [];
  if (from !== 'Close' && ok('Step in')) cards.push('Step in');
  const pool = ['Jab','Left Hook','Overhand','Left Body Hook','Uppercut','Cross','Body Jab'];
  const r = Math.random();
  const seq = hisS <= 6 ? ['Jab','Overhand','Left Hook'] : (r<0.5 ? ['Jab','Left Body Hook','Left Hook'] : ['Body Jab','Cross','Overhand']);
  for (const s of seq) if (cards.length<4) cards.push(s);
  return {cards: cards.filter(c=>ok(c)).slice(0,4), why:`Pressure fighter: ${from!=='Close'?'walk in to Close, then ':''}${seq.join(', ')} - body and hooks to break him down.`};
};

// tdecide
globalThis.tdecide = (t, P) => { const d = _td(t, P); if (d) return d; if (/\| END TURN \| \d+ AP to the bank/.test(t) && !/how do you answer/.test(t)) return {clicks:[tbtn('END TURN')], why:'Out of useful AP - END TURN.'}; return null; };

// silkTurn
globalThis.silkTurn = (n, hisS, myS, t) => {
  const range = (t.match(/Range (\w+)/)||[])[1];
  const played = (t.match(/R\d\.\d+ {2}Silk: /g)||[]).length;
  if (n >= 5 && hisS > 8 && Math.random()<0.3) return {card:'Step back', why:`${n} AP. He is fresh (${hisS} stamina) - Step back to Long, make him walk.`};
  if (hisS <= 6 && n >= 2) return {card:'Check Hook', why:`He is tired (${hisS} stamina) - Check Hook now, it gains on a gassed man.`};
  if (n >= 4) return {card:'Jab', why:`${n} AP left. Jab first: +10 crit on the next punch.`};
  if (n >= 2) return {card: Math.random()<0.5?'Check Hook':'Cross', why:`${n} AP: follow the jab with a power shot.`};
  return {card:'END TURN', why:`1 AP left - bank it and breathe.`};
};

// ironTurn
globalThis.ironTurn = (n, hisS, myS, t) => {
  const range = (t.match(/Range (\w+)/)||[])[1];
  const has = (c) => t.includes('| '+c+' | ');
  if (range !== 'Close' && has('Step in') && n >= 2) return {card:'Step in', why:`${n} AP, range ${range}. Pressure fighter: Step in to Close first.`};
  if (myS <= 4) return {card:'END TURN', why:`Only ${myS} stamina left - END TURN and breathe (+4).`};
  if (n >= 3 && has('Jab')) { if (Math.random()<0.5) return {card:'Jab', why:`${n} AP. Jab to set up (+10 crit next).`}; }
  for (const c of (hisS <= 6 ? ['Overhand','Left Hook','Uppercut'] : ['Left Hook','Left Body Hook','Overhand','Cross'])) if (has(c)) { const cost = +(t.split('| '+c+' | ')[1]||'').split(' AP')[0]; if (cost <= n) return {card:c, why:`${n} AP. ${c} (${cost} AP)${hisS<=6?' - he is tired, go for the big one':''}.`}; }
  if (has('Jab') && n>=1) return {card:'Jab', why:`${n} AP: one more Jab.`};
  return {card:'END TURN', why:'Bank the rest.'};
};

// trun
globalThis.trun = async (b, P, maxSteps=60) => {
  let others=0, lastLog='';
  for (let k=0;k<maxSteps;k++) {
    const t = await tlook();
    const logTop = (t.match(/(R\d\.\d+ .*)$/)||[])[1]||'';
    if (logTop && logTop !== lastLog) { const fresh = logTop.slice(0, Math.max(0, logTop.indexOf(lastLog.slice(0,60)) > 0 ? logTop.indexOf(lastLog.slice(0,60)) : 600)); logb(b, '  log: '+fresh.replace(/ \| /g,' / ').slice(0,700)); lastLog = logTop; }
    if (/wins|WINS|by KO|stoppage|draw/i.test(t.slice(0, t.indexOf('Jab |') > 0 ? t.indexOf('Jab |') : 800)) && !/Silk: Jab/.test(t.slice(0,50))) { return {stop:'end', t: t.slice(0,1500)}; }
    const d = tdecide(t, P);
    if (!d) { if (++others<6) { await sleep(2000); continue; } return {stop:'other', t: t.slice(0,2500)}; }
    others=0; await say(d.why); logb(b, d.why);
    const r = await cmd(d.clicks[0]); if (!r.ok) return {stop:'clickfail', why:d.why, err:r.error.slice(0,300), t:t.slice(0,2000)};
    await sleep(3000);
  }
  return {stop:'max'};
};

// tlook
globalThis.tlook = async () => (await cmd({op:'text'})).value.replace(/\n+/g,' | ').replace(/^.*?New bout \| /,'').replace(/PLAYTESTER:.*$/,'');

// tbtn
globalThis.tbtn = (label) => ({op:'click', sel:`button.o:has-text("${label}")`});