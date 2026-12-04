import * as C from './fight4_rules.mjs'; import * as CB from './fight4_bots.mjs';
for (const v of (process.argv[2]||'0,A,B,C').split(',')) { C.setVariant(v); const t=Date.now(); let st={}; for (let s=1;s<=3;s++){ const G=C.newGame('silk','iron',s), r=[C.rngOf(s*7+3),C.rngOf(s*11+5)], bot=CB.oddsBot(1); let g=0;
 while(!G.over&&g++<3000){ if(G.phase==='lead') C.setLead(G,bot.lead(G,r[G.lead])); else if(G.phase==='answer') C.setAnswer(G,bot.answer(G,r[1-G.cur.k])); else C.react(G,bot.react(G,r[G.win.who])); }
 for(const [k,x] of Object.entries(G.stats)) if(['combos','bust','cleanCtr','sp7','sp8','sp9','open8','exch','kd'].includes(k)) st[k]=(st[k]||0)+x; st.w=(st.w||'')+G.winner; }
 console.log(v, ((Date.now()-t)/3000).toFixed(2)+' s/bout', JSON.stringify(st)); }
