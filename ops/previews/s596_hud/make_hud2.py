# HUDMOCK2 (S596): the fight HUD he picked - A (broadcast) as the base, with C's beat-by-beat row under the ring.
# Static mock-up at his browser window (1920x945) and the game's window (1920x1080), from our own art (s595_hud).
#   python ops/previews/s596_hud/make_hud2.py   -> hud_ac.html, hud_ac.png (945), hud_ac_1080.html, hud_ac_1080.png
import os, glob
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); S595 = os.path.join(HERE, '..', 's595_hud')
IMG = os.path.join(HERE, '..', '..', '..', 'proto', 'twohands', 'img')
U = lambda p: 'file:///' + os.path.abspath(p).replace('\\', '/')
C = lambda n: U(os.path.join(IMG, 'cards', n + '.webp'))
PAIR = U(os.path.join(S595, 'pair_idle.png'))           # cut by s595 make_hud.py (our rig's frame)
BG = U(sorted(glob.glob(os.path.join(S595, 'bg', '*-v2.png')))[0])
CSS = U(os.path.join(S595, 'hud.css'))
# the moment shown (same as s595): round 2, exchange 4 of 10, your lead at Mid; Step back + Check Hook picked
HAND = [('jab', 'Jab', 3, 'HEAD', 90, 3, 1, ''), ('bjab', 'Body Jab', 3, 'BODY', 90, 2, 1, ''), ('cross', 'Cross', 2, 'HEAD', 80, 5, 2, ''), ('hook', 'Left Hook', 2, 'HEAD', 76, 7, 2, 'off'),
        ('stiff', 'Stiff Jab', 3, 'HEAD', 86, 3, 1, ''), ('check', 'Check Hook', 2, 'HEAD', 76, 6, 2, 'pick'), ('guard', 'Guard', 0, '', 78, 0, 1, '')]
def hc(c, style, n=''):
    i, name, spd, zone, hit, dmg, cost, st = c
    k = f'SPEED {spd} &middot; <b>{zone}</b>' if spd else 'DEFENCE'
    nums = (f'<div><small>HIT</small><b>{hit}%</b></div><div><small>DAMAGE</small><b class="o">{dmg}</b></div>' if spd
            else f'<div><small>STOPS HIS TRADE</small><b style="color:var(--grn)">{hit}%</b></div>')
    return (f'<div class="hc {st}" style="{style}"><div class="art" style="background-image:url({C(i)})"></div>'
            f'{f"<span class=n>{n}</span>" if n else ""}<span class="gem">{cost}</span><span class="gl">STAMINA</span>'
            f'<h3>{name}</h3><div class="k">{k}</div><div class="nums">{nums}</div></div>')
def slots():
    return (f'<div class="sl"><span class="n">1</span><div class="art" style="background-image:url({C("back")})"></div><b>Step back</b><i>to Long</i></div>'
            f'<div class="sl"><span class="n">2</span><div class="art" style="background-image:url({C("check")})"></div><b>Check Hook</b><i>HIT 76%</i><i>DAMAGE 6</i></div>'
            '<div class="sl e">3</div><div class="sl e">4</div>')
def beat(art, name, stamp, col, sub=''):
    return (f'<div class="bt" style="border-color:{col}"><u style="background-image:url({C(art)})"></u><div><div class="bn">{name}</div>'
            f'<div class="bs" style="color:{col}">{stamp} <span>{sub}</span></div></div></div>')

def page(H):
    big = H >= 1080
    RING = 620 if big else 512          # the ring fills the top
    STRIP = 138                         # C's beat-by-beat row
    HAND_TOP = RING + STRIP
    CARD_H = 252 if big else 226
    PAIR_TOP = 132                      # below the score bug and the YOUR LEAD tab
    PAIR_H = 412 if big else 316        # feet end above the range box
    PL_TOP = RING - 186                 # name plates sit on the ring's lower edges
    return f'''<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="{CSS}"><style>
body{{height:{H}px}}
.bug{{position:absolute;left:50%;top:14px;transform:translateX(-50%);display:flex;align-items:stretch;height:78px;filter:drop-shadow(0 6px 10px #000b)}}
.bug .s{{display:flex;align-items:center;gap:16px;padding:0 26px;font-weight:900;font-size:34px;letter-spacing:3px;background:#10141ff2}}
.bug .sc{{display:flex;flex-direction:column;align-items:center;line-height:1}}.bug .sc b{{font-size:50px}}.bug .sc small{{font-size:11px;letter-spacing:2px;color:var(--dim)}}
.bug .b{{border-left:8px solid var(--blue);clip-path:polygon(0 0,100% 0,100% 100%,22px 100%)}}.bug .r{{border-right:8px solid var(--red);clip-path:polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%)}}
.bug .m{{background:var(--gold);color:#14110a;padding:6px 26px;text-align:center;font-weight:900;line-height:1.05}}.bug .m small{{display:block;font-size:12px;letter-spacing:3px}}.bug .m b{{font-size:34px}}
.lead{{position:absolute;left:50%;top:92px;transform:translateX(-50%);background:var(--blue);color:#081326;font-weight:900;letter-spacing:5px;font-size:17px;padding:5px 26px;border-radius:0 0 10px 10px}}
.l3{{position:absolute;top:{PL_TOP}px;width:560px;height:186px;white-space:nowrap;background:linear-gradient(90deg,#0b0e15f2,#0b0e15cc);padding:12px 18px 14px;border-top:4px solid}}
.l3 .who{{font-size:40px;font-weight:900;letter-spacing:2px;line-height:1}}.l3 .who i{{font-style:normal;font-size:15px;color:var(--dim);letter-spacing:0;margin-left:10px}}
.bar{{position:relative;height:26px;background:#05070bcc;border-radius:5px;margin-top:8px;overflow:hidden}}.bar span{{position:absolute;left:0;top:0;bottom:0;border-radius:5px}}
.bar em{{position:absolute;left:10px;top:4px;font-style:normal;font-size:13px;font-weight:900;letter-spacing:2px;color:#0a0d17}}.bar b{{position:absolute;right:10px;top:1px;font-size:19px}}
.tiles{{display:flex;gap:10px;margin-top:10px;align-items:center}}.tl{{background:#05070bcc;border-radius:8px;padding:5px 12px;display:flex;align-items:baseline;gap:8px}}.tl small{{font-size:12px;font-weight:900;letter-spacing:2px}}.tl b{{font-size:30px;line-height:1}}.tl i{{font-style:normal;font-size:13px;color:var(--dim)}}
.rng{{position:absolute;left:50%;top:{RING - 48}px;transform:translateX(-50%);display:flex;gap:8px;align-items:center;background:#0b0e15e6;padding:6px 10px;border-radius:10px}}
.strip{{position:absolute;left:0;right:0;top:{RING}px;height:{STRIP}px;background:#080a10;border-top:2px solid var(--line);border-bottom:2px solid var(--line);padding:8px 24px}}
.strip .hd,.strip .row{{display:flex;gap:10px;align-items:center}}.strip .row{{margin-top:6px}}
.strip .lab{{width:150px;flex:none}}.strip .hd .tag{{flex:1}}
.bt{{flex:1;display:flex;gap:10px;align-items:center;background:var(--pan2);border-radius:9px;padding:4px 12px 4px 4px;border-left:5px solid;min-width:0;height:48px}}
.bt u{{width:66px;height:40px;border-radius:6px;background:#222 center/cover;flex:none}}
.bn{{font-weight:800;font-size:17px;white-space:nowrap}}.bs{{font-weight:900;font-size:14px;letter-spacing:1px;white-space:nowrap}}.bs span{{color:var(--dim);font-weight:700;letter-spacing:0}}
.hc .gl{{position:absolute;right:2px;top:47px;width:66px;text-align:center;font-size:11px;font-weight:900;letter-spacing:1px;color:var(--gold);background:#0b0e15e0;border-radius:4px;padding:1px 0}}
</style><body>
<div class="abs" style="left:0;right:0;top:0;height:{RING}px;overflow:hidden"><img class="abs" src="{BG}" style="left:0;top:{-260 if not big else -200}px;width:1920px">
 <div class="abs" style="inset:0;background:linear-gradient(180deg,#0b0e15d0 0%,#0b0e1500 26%,#0b0e1500 78%,#0b0e15 100%)"></div>
 <img class="pair" src="{PAIR}" style="top:{PAIR_TOP}px;height:{PAIR_H}px"></div>
<div class="bug"><div class="s b"><span style="color:var(--blue)">SILK</span><div class="sc"><b>9</b><small>JUDGES</small></div></div><div class="m"><small>ROUND 2 OF 3</small><b>2</b><small>EXCHANGE 4 OF 10</small></div><div class="s r"><div class="sc"><b>10</b><small>JUDGES</small></div><span style="color:var(--red)">IRON</span></div></div>
<div class="lead">YOUR LEAD</div>
<div class="l3" style="left:0;border-color:var(--blue)"><div class="who" style="color:var(--blue)">SILK<i>Out-fighter &middot; you</i></div>
 <div class="bar"><span style="width:53%;background:var(--red)"></span><em>HEAD</em><b>65 / 122</b></div><div class="bar"><span style="width:68%;background:var(--org)"></span><em>BODY</em><b>44 / 65</b></div>
 <div class="tiles"><div class="tl"><small style="color:var(--gold)">STAMINA</small><b style="color:var(--gold)">31</b><i>of 31</i></div><div class="tl"><small style="color:var(--grn)">GUARD</small><b style="color:var(--grn)">6</b><i>of 6</i></div><span class="chip">FEINT READY</span></div></div>
<div class="l3" style="right:0;border-color:var(--red);background:linear-gradient(270deg,#0b0e15f2,#0b0e15cc)"><div class="who" style="color:var(--red);text-align:right"><i style="margin:0 10px 0 0">Pressure fighter</i>IRON</div>
 <div class="bar"><span style="width:95%;background:var(--red)"></span><em>HEAD</em><b>118 / 124</b></div><div class="bar"><span style="width:100%;background:var(--org)"></span><em>BODY</em><b>69 / 69</b></div>
 <div class="tiles" style="justify-content:flex-end"><span class="chip t">TIRED</span><span class="chip">FEINT READY</span><div class="tl"><small style="color:var(--grn)">GUARD</small><b style="color:var(--grn)">6</b><i>of 6</i></div><div class="tl"><small style="color:var(--gold)">STAMINA</small><b style="color:var(--gold)">3</b><i>of 22</i></div></div></div>
<div class="rng"><span class="tag" style="margin:0 6px">RANGE</span><span class="pill">CLOSE</span><span class="pill on">MID</span><span class="pill">LONG</span></div>
<div class="strip">
 <div class="hd"><span class="tag lab" style="color:var(--gold)">LAST EXCHANGE</span><span class="tag">BEAT 1</span><span class="tag">BEAT 2</span><span class="tag">BEAT 3</span><span class="tag">AFTER</span></div>
 <div class="row"><b class="lab" style="color:var(--blue);font-size:18px">YOU</b>{beat('slip', 'Slip', 'NO COVER', 'var(--dim)', 'nothing to slip')}{beat('slip', 'Slip', 'FAILED', 'var(--red)', 'rolled 91, needed 54')}{beat('slip', 'Slip', 'NO COVER', 'var(--dim)', 'nothing to slip')}{beat('check', 'You lead next', 'HE MISSED BIG', 'var(--blue)', '2 of 3 missed')}</div>
 <div class="row"><b class="lab" style="color:var(--red);font-size:18px">IRON</b>{beat('bhook', 'Body Hook', 'MISSED', 'var(--grn)', 'rolled 83, needed 66')}{beat('cross', 'Cross', 'LANDS', 'var(--red)', '&minus;7 HEAD')}{beat('over', 'Overhand', 'MISSED', 'var(--grn)', 'rolled 90, needed 56')}{beat('takeit', 'Iron', 'TIRED', 'var(--gold)', 'STAMINA 3 of 22')}</div></div>
<div class="abs" style="left:0;right:0;top:{HAND_TOP}px;bottom:0;background:#0b0e15"></div>
<div class="abs" style="left:36px;top:{HAND_TOP + 14}px;width:456px"><div class="tag">YOUR COMBINATION</div><div style="display:flex;gap:10px;margin-top:8px">{slots()}</div>
 <div class="throw" style="height:{70 if big else 56}px;font-size:28px;margin-top:{20 if big else 12}px">THROW<small>costs 3 stamina</small></div></div>
<div class="abs" style="left:520px;top:{HAND_TOP + 14}px"><div class="tag">YOUR HAND</div><div style="display:flex;gap:9px;margin-top:8px">{''.join(hc(c, f'width:190px;height:{CARD_H}px', '2' if c[7] == 'pick' else '') for c in HAND)}</div></div>
'''

if __name__ == '__main__':
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge', headless=True)
        for H, name in ((945, 'hud_ac'), (1080, 'hud_ac_1080')):
            pg = b.new_page(viewport={'width': 1920, 'height': H})
            f = os.path.join(HERE, name + '.html'); open(f, 'w', encoding='utf-8').write(page(H))
            pg.goto(U(f)); pg.wait_for_timeout(800); pg.screenshot(path=os.path.join(HERE, name + '.png'))
            over = pg.evaluate(f"[...document.querySelectorAll('body *')].filter(e => {{ const r = e.getBoundingClientRect(); return r.width && (r.bottom > {H + 1} || r.right > 1921) }}).map(e => e.className || e.tagName)")
            cut = pg.evaluate("[...document.querySelectorAll('.bn,.bs,.hc h3,.hc .k,.sl b,.sl i,.tl,.who')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent)")
            print(name, 'past the edge:', over, '| cut text:', cut)
            pg.close()
        b.close()
