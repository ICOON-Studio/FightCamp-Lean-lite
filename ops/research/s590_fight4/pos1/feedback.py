#!/usr/bin/env python3
from pathlib import Path
import re, runpy
D=Path(__file__).parent
api=runpy.run_path(str(D/'report.py'));read=api['read'];habit=api['habit']
rows=[]
def compare(label,base,new):
 if base and new: rows.append((label,base,new,100*(new/base-1)))
for name in ['sample','next','turn','together']:
 for seed in [30,31]:
  for level in [1,2]:
   a=habit(read(f'base_s{seed}_l{level}'));b=habit(read(f'{name}_s{seed}_l{level}_plain'))
   if a and b:compare(f'plain {name} s{seed} l{level}',float(a['metrics']['punches/bout']),float(b['metrics']['punches/bout']))
   def sim_p(t):
    if not re.search(r'^pairs:',t,re.M):return None
    return int(re.search(r'^punches (\d+)',t,re.M)[1])/int(re.search(r'bouts=(\d+)',t)[1])
   compare(f'style {name} s{seed} l{level}',sim_p(read(f'base_s{seed}_l{level}_style')),sim_p(read(f'{name}_s{seed}_l{level}_style')))
 for h in ['blockFirst','readLine','saver','trader']:
  a=habit(read(f'base_s30_{h}'));b=habit(read(f'{name}_s30_{h}'))
  if a and b:compare(f'habit {name} {h}',float(a['metrics']['punches/bout']),float(b['metrics']['punches/bout']))
 # sim_before is n=10 seed=30 level=1 old v old with precisely the same bout
 # seeds/style order as this direct comparison, hence a matched 60-bout control.
 t=read(f'{name}_s30_l1_direct');m=re.search(r'punche?s/bout=([\d.]+)',t)
 if m:
  old=read('sim_before');base=int(re.search(r'^punches (\d+)',old,re.M)[1])/int(re.search(r'bouts=(\d+)',old)[1]);compare(f'direct {name} s30 l1',base,float(m[1]))
with (D/'feedback_comparison.txt').open('w') as f:
 f.write('Matched-seed controls only. P = BOTH fighters actual thrown punches/bout.\n')
 for label,a,b,delta in rows:f.write(f'{label}: P {a:.3f} -> {b:.3f}; change {delta:+.2f}%'+(' DROP >15%' if delta < -15 else '')+'\n')
 if rows:f.write(f'Worst matched total-punch change: {min(rows,key=lambda r:r[3])[0]} {min(r[3] for r in rows):+.2f}%; {sum(r[3]<-15 for r in rows)} drops >15% of {len(rows)} comparisons.\n')
 f.write('Fresh seeds 32/33 have P/S/L in each table but no separately-run old control; do not claim a matched percentage change for them. Direct matches other than s30/l1 likewise have no exact old-v-old n=10 control in this study.\n')
