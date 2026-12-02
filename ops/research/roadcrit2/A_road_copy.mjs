import {fighter,bout} from './lib.mjs';
import { rngOf } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4_rules.mjs';
const ATTR=['power','speed','timing','defence','chin','cardio'];   // body left out: the map says it does nothing for two styles
const OFFER={ silk:['over','rhook','bhook'], ghost:['over','stiff'], iron:[] };
const RUNGS=[{n:'club',lvl:-1,need:2},{n:'regional',lvl:0,need:2},{n:'national',lvl:1,need:2},{n:'title',lvl:2,need:1}];
const strat=process.argv[2], R=+(process.argv[3]||200);
function opp(rng, you, lvl){ const others=['silk','iron','ghost'].filter(x=>x!==you); const id=others[Math.floor(rng()*others.length)]; const add={}; const k=Math.abs(lvl), sg=Math.sign(lvl);
  const pool=[...ATTR]; for(let i=0;i<k;i++){ const j=Math.floor(rng()*pool.length); add[pool[j]]=(add[pool[j]]||0)+sg; pool.splice(j,1);} return fighter(id,{add}); }
const pickR=(rng,l)=>l[Math.floor(rng()*l.length)];
const S={wonRoads:0, bouts:0, wins:0, early:0, picks:{}, endRung:{}, hurtBells:0};
for(let road=0; road<R; road++){ const rng=rngOf(90000+road), you=['silk','iron','ghost'][road%3], hand=[...({silk:['stiff','check'],iron:['over','upper','bhook'],ghost:['rhook','bhook']})[you]];
  let rung=0, steps=0, losses=0, head=1, st=0, bno=0, won=false; const choose=rngOf(777+road);
  while(losses<3 && !won && bno<20){ const R0=RUNGS[rung];
    // THE OFFER
    let offer; if(strat==='random') offer=pickR(choose,['tune','even','danger']); else if(strat==='danger') offer='danger'; else if(strat==='tune') offer='tune'; else offer='even';
    if(R0.n==='title' && offer!=='even') offer = offer; // allowed as the map has no rule against it
    const lvl=R0.lvl+(offer==='tune'?-1:offer==='danger'?1:0); const him=opp(rng,you,lvl);
    // FIGHT WEEK: three of five dealt; REST always one of them when hurt
    const deck=['learn','rest','tape','cond','spar']; const dealt=[]; if(head<1) dealt.push('rest'); while(dealt.length<3){ const c=pickR(rng,deck); if(!dealt.includes(c)) dealt.push(c);} 
    const canLearn=OFFER[you].filter(c=>!hand.includes(c));   // hand = 4 basics + these + the Guard, cap 8: room for one, then a new card REPLACES one
    const avail=dealt.filter(c=>c!=='learn'||canLearn.length);
    let wk; if(strat==='random') wk=pickR(choose,avail);
    else if(strat==='learn') wk=avail.includes('learn')?'learn':avail.includes('cond')?'cond':avail.includes('rest')?'rest':avail[0];
    else if(strat==='rest') wk=avail.includes('rest')?'rest':avail.includes('cond')?'cond':avail[0];
    else wk=head<1&&avail.includes('rest')?'rest':avail.includes('learn')?'learn':avail.includes('cond')?'cond':avail[0];   // the rule of thumb
    S.picks[wk]=(S.picks[wk]||0)+1;
    if(wk==='learn'){ const c=strat==='random'?pickR(choose,canLearn):canLearn[0]; if(4+hand.length+1<8) hand.push(c); else { const j=strat==='random'?Math.floor(choose()*hand.length):0; S.replaced=(S.replaced||0)+1; hand[j]=c; } }
    if(wk==='rest') head=1; st = wk==='cond'?2:0;
    if(head<1) S.hurtBells++;
    const r=bout(fighter(you,{cards:hand}),him,road*100+bno+1,{head,st}); bno++; S.bouts++; S.early+=r.early;
    head = (!r.stopWin && r.headEnd<0.8) ? 0.8 : 1;
    if(r.win===1){ S.wins++; steps += offer==='danger'?R0.need:1; if(steps>=R0.need){ if(rung===3) won=true; else { rung++; steps=0; } } }
    else if(r.win===0) losses++;
  }
  if(won) S.wonRoads++; S.endRung[won?'BELT':RUNGS[rung].n]=(S.endRung[won?'BELT':RUNGS[rung].n]||0)+1;
}
console.log('ROAD', strat, 'roads', R, 'belt', (100*S.wonRoads/R).toFixed(1)+'%', 'bouts/road', (S.bouts/R).toFixed(1), 'bout win', (100*S.wins/S.bouts).toFixed(1)+'%', 'hurt bells', (100*S.hurtBells/S.bouts).toFixed(0)+'%', 'ended', JSON.stringify(S.endRung), 'week picks', JSON.stringify(S.picks), 'replaced', S.replaced||0);
