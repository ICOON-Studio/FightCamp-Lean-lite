import {fighter,bout} from './lib.mjs';
const C = {
 base_silk_iron: ['silk','iron',{}, {}], base_iron_ghost: ['iron','ghost',{}, {}], base_ghost_silk: ['ghost','silk',{}, {}],
 cardio1_iron_ghost: ['iron','ghost',{add:{cardio:1}},{}], cardio2_iron_ghost: ['iron','ghost',{add:{cardio:2}},{}],
 speed1_silk_iron: ['silk','iron',{add:{speed:1}},{}],
 head80_silk_iron: ['silk','iron',{},{head:0.8}], head80_iron_ghost: ['iron','ghost',{},{head:0.8}], head80_ghost_silk: ['ghost','silk',{},{head:0.8}],
 head60_silk_iron: ['silk','iron',{},{head:0.6}],
 upper_silk_iron: ['silk','iron',{cards:['stiff','check','upper']},{}], over_silk_iron: ['silk','iron',{cards:['stiff','check','over']},{}],
 nostiff_silk_iron: ['silk','iron',{cards:['check']},{}], head80over_silk_iron: ['silk','iron',{cards:['stiff','check','over']},{head:0.8}],
};
const n = +(process.argv[3]||240);
for (const key of process.argv[2].split(',')) { const [a,b,mod,opts]=C[key]; let w=0, e=0; const t=Date.now();
  for (let s=1;s<=n;s++){ const r=bout(fighter(a,mod),fighter(b),5000+s,opts); w+=r.win; e+=r.early; }
  console.log('CELL', key, (100*w/n).toFixed(1), 'early', (100*e/n).toFixed(0)+'%', 'n', n, ((Date.now()-t)/1000).toFixed(0)+'s'); }
