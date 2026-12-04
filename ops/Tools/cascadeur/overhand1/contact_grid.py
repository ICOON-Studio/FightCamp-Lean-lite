
import sys, json
from PIL import Image, ImageDraw
out=sys.argv[1]; dirs=sys.argv[2:]
tiles=[]
for d in dirs:
    fr=json.load(open(d+'/frames.json'))['runs']
    for run,r in sorted(fr.items()):
        im=Image.open(d+'/'+r['files'][r['contact']]).convert('RGBA')
        bb=im.getchannel('A').getbbox(); im=im.crop(bb)
        bg=Image.new('RGBA',im.size,(235,235,235,255)); bg.alpha_composite(im)
        t=bg.convert('RGB'); d2=ImageDraw.Draw(t); d2.text((4,4),run+(' GATE:'+str(r.get('gate_fails')) if r.get('gate_fails') else ''),fill='red')
        tiles.append(t)
h=max(t.height for t in tiles); cols=3
rows=(len(tiles)+cols-1)//cols; w=max(t.width for t in tiles)
S=Image.new('RGB',(w*cols,h*rows),'white')
for i,t in enumerate(tiles): S.paste(t,((i%cols)*w,(i//cols)*h))
S.save(out); print(out,S.size,len(tiles))