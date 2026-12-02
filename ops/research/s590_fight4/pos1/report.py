#!/usr/bin/env python3
"""Render tables from saved run text, never synthesize missing measurements."""
from pathlib import Path
import re, sys
D=Path(__file__).parent
ids=['silk','iron','ghost']; order=[(a,b) for a in ids for b in ids if a!=b]
def read(name):
 p=D/(name+'.txt')
 return p.read_text() if p.exists() else ''
def habit(t):
 m=re.search(r'^HABIT (\w+): wins (\d+)% of (\d+); (.*); ending early (\d+)%',t,re.M)
 if not m:return None
 pairs={}
 for a,pc,inside in re.findall(r'(silk|iron|ghost) (\d+)% \(([^)]+)\)',m[4]):
  for b,v in re.findall(r'v (\w+) (\d+)%',inside):pairs[(a,b)]=int(v)
 metrics=dict(re.findall(r'([\w/]+)=([\d.]+)',next(l for l in t.splitlines() if l.startswith('METRICS'))))
 return dict(win=int(m[2]),n=int(m[3]),early=int(m[5]),pairs=pairs,metrics=metrics)
def feedback(h):
 m=h['metrics'];return ' / '.join(m[k] for k in ['punches/bout','steps/lead','leadChanges/bout'])
def row_plain(name,label,seed,level):
 h=habit(read(name))
 if not h:return None
 return f'| {label} | {seed} | {level} | {h["win"]} | '+ ' / '.join(str(h['pairs'][p]) for p in order)+f' | {feedback(h)} |'
def table(head,rows):return '\n'.join(['| '+' | '.join(head)+' |','|'+'|'.join(['---']*len(head))+'|',*filter(None,rows)])+'\n'
def baseline():
 return table(['Bot','Seed','Level','plainOnly %','S→I / S→G / I→S / I→G / G→S / G→I %','P / S / L'],[row_plain(f'base_s{s}_l{l}','main',s,l) for s in [30,31] for l in [1,2]])
def measurements():
 out=['## Measurements\n','All six ordered pairings are retained; the bar is **each** plainOnly pairing ≤42%, not just the mean. P / S / L = actual punches thrown per bout / planned movement cards per lead / lead changes per bout (both corners). The three singles use the weights documented above; **together** means all three at those same weights. Each candidate had an `n=4 seed=30 log=1` one-pairing trial before its table; the `trial_*` files retain those logs. In the combined trial a Cross, step back, Body Jab actually improves the second card’s range, but Iron’s walk-through can erase the exit afterward; the logs were read before the larger runs.\n', '### Plain-only adversary, singles and combined (`n=80`)\n']
 rows=[]
 for name in ['sample','next','turn','together']:
  for s in ([30,31,32,33] if name=='together' else [30,31]):
   for l in [1,2]:rows.append(row_plain(f'{name}_s{s}_l{l}_plain',name,s,l))
 out.append(table(['Switch','Seed','Level','plainOnly %','S→I / S→G / I→S / I→G / G→S / G→I %','P / S / L'],rows))
 out+=['### New against genuinely old BOT (`fight4_think.mjs pos=1 n=10`)\n','60 bouts per row, all six ordered style pairings, alternating the tuned corner; identical bout seeds for all switch comparisons. Small direct-match samples are reported as such, not inflated to the 480-bout habit sample. The pass bar is tuned wins ≥58%. Direct percentages below are reconstructed from the six exact 10-bout pairing scores, including half-points for draws, rather than averaging rounded overall rates.\n']
 rows=[]
 for name in ['sample','next','turn','together']:
  for s in ([30,31,32,33] if name=='together' else [30,31]):
   for l in [1,2]:
    t=read(f'{name}_s{s}_l{l}_direct'); m=re.search(r'^THINK .*: wins (\d+)% of (\d+)',t,re.M)
    if not m:continue
    mm=dict(re.findall(r'([\w/]+)=([\d.]+)',next(x for x in t.splitlines() if x.startswith('METRICS'))));fb=' / '.join(mm[k] for k in ['punches/bout','steps/lead','leadChanges/bout'])
    sec=re.search(r'^\((\d+) s\)',t,re.M)
    pairline=next(x for x in t.splitlines() if x.startswith('PAIRS')); rates=list(map(int,re.findall(r'v \w+ (\d+)%',pairline))); assert len(rates)==6; direct_pc=sum(rates)/6
    rows.append(f'| {name} | {s} | {l} | {direct_pc:.1f} | {fb} | {mm["ms/lead"]} / {mm["maxMs"]} | {int(sec[1])/int(m[2]):.3f} |')
 out.append(table(['Switch','Seed','Level','New wins %','P / S / L','Mean / max ms per lead','s/bout'],rows))
 out+=['### Style table (`fight4_sim.mjs n=30 lines=0`)\n','180 bouts per row. Bars unchanged: styles 42–58%, pairings 40–60%, early endings 25–40%. **OUT** marks any failure. Here S† is **executed** movement cards per lead, calculated from the unchanged sim’s rounded movement/lead-count counters, rather than planned steps/lead; it is approximate and not interchangeable with the planned S above. P is actual thrown punches/bout, L is lead changes/bout. For zero-draw style runs, exact style shares are reconstructed from the three 60-bout pairings (each rounded pairing uniquely determines its integer wins); this avoids treating a printed 42% that is actually 41.7% as inside the band. Rows with draws retain the tool’s rounded style shares, marked ~. No style statistic or rule was retuned to flatten these findings.\n']
 rows=[]
 for name in ['base','sample','next','turn','together']:
  for s in ([30,31,32,33] if name=='together' else [30,31]):
   for l in [1,2]:
    t=read(f'{name}_s{s}_l{l}_style');m=re.search(r'^win %: (.*); ending early (\d+)%',t,re.M)
    if not m:continue
    styles=[int(v) for v in re.findall(r'(?:silk|iron|ghost) (\d+)%',m[1])]
    pairs=[int(v) for v in re.findall(r'v \w+ (\d+)%',next(x for x in t.splitlines() if x.startswith('pairs:')))]
    exact = 'draws 0%' in t
    if exact:
     pairline=next(x for x in t.splitlines() if x.startswith('pairs:'))
     counts={}
     for a,b,pc,n in re.findall(r'(silk|iron|ghost) v (silk|iron|ghost) (\d+)% of (\d+)',pairline):
      n=int(n);possible=[w for w in range(n+1) if int(100*w/n+0.5)==int(pc)];assert len(possible)==1
      counts[(a,b)]=(possible[0],n)
     sw,si=counts[('silk','iron')];sg,sn=counts[('silk','ghost')];iw,ig=counts[('iron','ghost')]
     styles=[100*(sw+sg)/(si+sn),100*(si-sw+iw)/(si+ig),100*(sn-sg+ig-iw)/(sn+ig)]
    early=int(m[2]);bad=any(not 42<=v<=58 for v in styles) or any(not 40<=v<=60 for v in pairs) or not 25<=early<=40
    lc,ex=map(float,re.search(r'lead changes ([\d.]+) of ([\d.]+) exchanges',t).groups())
    mv=sum(map(float,re.findall(r'([\d.]+)',next(x for x in t.splitlines() if x.startswith('moves a bout:')))))
    leadn=sum(map(float,re.findall(r'(?:\d+ punches|a breath|step only) ([\d.]+)',next(x for x in t.splitlines() if x.startswith('leads:')))))
    punches=int(re.search(r'^punches (\d+)',t,re.M)[1]);bouts=int(re.search(r'bouts=(\d+)',t)[1])
    rows.append(f'| {name} | {s} | {l} | '+ ' / '.join(f'{v:.1f}' if exact else f'~{v}' for v in styles)+' | '+' / '.join(map(str,pairs))+f' | {early} | {punches/bouts:.2f} / {mv/leadn:.3f} / {lc:.1f} | '+('**OUT**' if bad else 'IN')+' |')
 out.append(table(['Switch','Seed','Level','Silk / Iron / Ghost %','S v I / S v G / I v G %','Early %','P / S† / L','Bands'],rows))
 out+=['### Habit safety (`n=80 seed=30`, level-1 opponent)\n','Each habit is run separately (480 bouts), so its baseline and every tuned run use exactly the same seeds. A **positive** delta means the habit beats the house more often, i.e. the house got worse; the limit is +5 percentage points. The worst ordered-pair delta is also shown so an aggregate cannot hide a style-specific hole. Feedback columns use the same P / planned S / L definition as the plain-only table.\n']
 for h in ['blockFirst','readLine','saver','trader']:
  rows=[];base=habit(read(f'base_s30_{h}'))
  if not base:continue
  for name in ['base','sample','next','turn','together']:
   v=habit(read(f'{name}_s30_{h}'))
   if not v:continue
   delta=v['win']-base['win'];worst=max(v['pairs'][p]-base['pairs'][p] for p in order)
   rows.append(f'| {name} | {v["win"]} | {delta:+d} | {worst:+d} | {feedback(v)} | '+('**OUT**' if delta>5 else 'AT LIMIT (rounded)' if delta==5 else 'IN')+' |')
  out.append(f'**{h}**\n\n'+table(['Switch','Habit wins %','Δ pp','Worst pairing Δ pp','P / S / L','+5 overall bar'],rows))
 return '\n'.join(out)
if '--complete' in sys.argv:
 expected={line.split('\t')[0] for line in (D/'matrix.tsv').read_text().splitlines()}
 status={line.split('\t')[0]:int(line.split('\t')[1]) for line in (D/'matrix_status.tsv').read_text().splitlines()}
 assert expected <= status.keys(), f'Missing runs: {sorted(expected-status.keys())}'
 assert all(status[x]==0 for x in expected), 'A measurement command failed'
 for name in expected:
  assert read(name), f'Empty run: {name}'
 assert read('check_after').strip()=='FIGHT4_CHECK ok=94 bad=0'
 assert 'FIGHT4POS1_SELFTEST ok=162 bad=0' in read('selftest')
 print(f'COMPLETE {len(expected)} matrix runs; all exit 0; original check 94/0; extra selftest 162/0')

p=Path('docs/FIGHT4POS1_RESULT.md');s=p.read_text();s=re.sub(r'<!-- BASELINE -->.*?(?=### Three logged)', '<!-- BASELINE -->\n\n'+baseline()+'\n',s,flags=re.S)
s=re.sub(r'<!-- MEASUREMENTS -->.*?(?=## Guardrails)', '<!-- MEASUREMENTS -->\n\n'+measurements()+'\n',s,flags=re.S)
p.write_text(s)
