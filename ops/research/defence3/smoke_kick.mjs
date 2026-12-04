import { TUNE } from './fight4m_rules.mjs'; import { oddsBot } from './fight4m_bots.mjs'; import { bout } from './fight4m_sim.mjs';
for (const kv of (process.argv[2]||'').split(',').filter(Boolean)) { const [k,v]=kv.split(':'); TUNE[k]=+v; }
const one=oddsBot(1), P=[['blade','anvil'],['vine','hands'],['hands','blade'],['anvil','vine'],['hands','vine'],['blade','vine']]; let ok=0, bad=0;
for (let i=0;i<P.length;i++) { try { const G=bout(P[i][0],P[i][1],100+i,[one,one]); ok++; } catch(e) { bad++; console.log('CRASH', P[i].join(' v '), String(e.message).slice(0,120)); } }
console.log('ok='+ok+' bad='+bad);