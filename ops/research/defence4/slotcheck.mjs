import { newGame, odds, TUNE, CARDS, POOL } from './fight4_rules.mjs';
for (const [k,v] of Object.entries({ansCover:1,coverPen:15,coverStep:10,slotFix:+process.argv[2]})) TUNE[k]=v;
const ids=Object.keys(POOL); const G=newGame(ids[0],ids[1],5); const f=G.f[0]; const L=f.list;
const fake=L[0], p1=L[1], p2=L[2];
const out=[];
for (const feint of [0,1]) { const combo = feint ? [fake,p1,p2] : [p1,p2]; const row=[];
  for (let ci = feint; ci < combo.length; ci++) { G.cur = { k:0, combo, i: ci+1, feint, fi:0, thrown:[], landed:[], prevJab:[], bodyHit:[] }; row.push(odds(G,0,combo[ci],{def:{t:'cover'}}).stop); }
  out.push((feint?'fake+2: ':'2 punches: ')+row.join(' / ')); }
console.log('slotFix '+process.argv[2]+' -> '+out.join(' | '));