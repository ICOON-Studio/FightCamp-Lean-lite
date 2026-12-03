import sys; sys.path.insert(0, r"E:/FightCamp/Lean/ops/research/hudfx1")
from mock_common import *

CSS = """
body{font-family:Bahnschrift,'Segoe UI',sans-serif}
.it{font-style:italic;font-weight:700}
.bdg{position:absolute;top:18px;width:560px;height:150px}
.bdg .sl{position:absolute;inset:0;background:linear-gradient(100deg,#05070cf0,#0b1020e6);clip-path:polygon(0 0,100% 0,94% 100%,0 100%)}
.bdg.r .sl{clip-path:polygon(0 0,100% 0,100% 100%,6% 100%)}
.bdg .edge{position:absolute;left:0;right:0;bottom:0;height:5px}
.bdg .nm{position:absolute;top:10px;font-size:44px;font-style:italic;font-weight:700;letter-spacing:1px;line-height:1}
.bdg .st{position:absolute;top:56px;font-size:14px;color:#9aa6bd;letter-spacing:1px}
.bdg .h{position:absolute;top:4px}
.bdg .k{position:absolute;top:84px;line-height:1}.bdg .k i{display:block;font-style:normal;font-size:12px;color:#9aa6bd;letter-spacing:1.5px}.bdg .k b{font-size:38px;font-style:italic}.bdg .k s{text-decoration:none;font-size:16px;color:#9aa6bd}
.pips{position:absolute;top:126px;display:flex;gap:3px}.pips span{width:10px;height:8px;transform:skewX(-20deg);background:#ffffff22}.pips span.on{background:#ffd200}
.hex{position:absolute;left:836px;top:14px;width:248px;height:118px;background:#05070cf2;clip-path:polygon(12% 0,88% 0,100% 50%,88% 100%,12% 100%,0 50%);text-align:center}
.hex b{display:block;font-size:52px;font-style:italic;line-height:62px;margin-top:6px;color:#ffd200}.hex i{display:block;font-style:normal;font-size:15px;letter-spacing:2px;color:#cfd6e6}
.jd{position:absolute;top:44px;width:60px;height:56px;background:#05070cf2;font-size:40px;font-style:italic;font-weight:700;text-align:center;line-height:56px}
.lead{position:absolute;left:810px;top:136px;width:300px;height:40px;text-align:center;font-size:22px;font-style:italic;font-weight:700;letter-spacing:2px;line-height:40px;transform:skewX(-14deg)}
.tick{position:absolute;top:236px;width:560px;font-size:17px;font-style:italic;color:#e6ebf5;text-shadow:0 2px 4px #000,0 0 2px #000}
.chipc{position:absolute;height:26px;padding:0 12px;transform:skewX(-14deg);font-size:14px;font-weight:700;line-height:26px;letter-spacing:1px}
.fade{position:absolute;left:0;top:760px;width:1920px;bottom:0;height:auto;background:linear-gradient(#0000,#000c 30%,#000f 70%)}
.rngc{position:absolute;left:36px;top:752px;display:flex;gap:6px}.rngc span{width:118px;height:38px;transform:skewX(-14deg);background:#05070cdd;text-align:center;font-size:17px;font-weight:700;line-height:38px;color:#9aa6bd;font-style:italic}
.rngc span.on{background:#ffd200;color:#111}
.slotc{position:absolute;width:96px;height:136px;clip-path:polygon(0 0,86% 0,100% 12%,100% 100%,14% 100%,0 88%);background:#ffffff12;color:#ffffff40;font-size:44px;font-style:italic;font-weight:700;text-align:center;line-height:136px}
.cut .card,.cutc{clip-path:polygon(0 0,88% 0,100% 8%,100% 100%,12% 100%,0 92%);border-radius:0!important}
.cut .card .frame{border-radius:0}
.throw{position:absolute;height:64px;background:#ffd200;color:#111;transform:skewX(-14deg);font-style:italic;font-weight:700;box-shadow:0 0 0 3px #111,0 0 0 5px #ffd200,0 0 30px #ffd20088}
.lab{position:absolute;font-size:14px;color:#9aa6bd;letter-spacing:2px;font-style:italic}
.slab{position:absolute;height:120px;transform:skewX(-14deg);box-shadow:0 10px 26px #000c}
.combo{position:absolute;text-align:right;font-style:italic;font-weight:700;line-height:.9;text-shadow:0 4px 0 #000,0 0 18px #000}
.beat{position:absolute;top:842px;width:236px;height:200px;background:#0b1020ee;clip-path:polygon(0 0,90% 0,100% 12%,100% 100%,10% 100%,0 88%)}
.beat img{position:absolute;left:0;top:30px;width:100%;height:96px;object-fit:cover;object-position:50% 40%}
.beat .w{position:absolute;left:0;top:0;right:0;height:30px;font-size:14px;font-weight:700;font-style:italic;letter-spacing:1px;line-height:30px;padding-left:14px}
.beat .a{position:absolute;left:14px;top:132px;font-size:20px;font-weight:700;font-style:italic}.beat .r{position:absolute;left:14px;top:158px;font-size:21px;font-weight:700;font-style:italic}
.beat .y{position:absolute;left:26px;top:183px;font-size:12px;color:#9aa6bd}
"""

def badge(side, name, style, col, head, hmax, body, bmax, sta, smax, grd, gmax, chunk=0, flash=False, hurt=False, delta=None):
    x = 18 if side == "L" else 1920 - 18 - 560
    cls = "bdg" + (" r" if side == "R" else "")
    o = '<div class="%s" style="left:%dpx"><div class="sl"></div><div class="edge" style="background:%s;box-shadow:0 0 14px %s"></div>' % (cls, x, col, col)
    hx = 10 if side == "L" else 560 - 10 - 110
    o += '<div class="h" style="left:%dpx">%s</div>' % (hx, holo(col, head, hmax, body, bmax, w=110, hurt_head=hurt, chunk_head=chunk, flash=flash))
    tx = 126 if side == "L" else None
    if side == "L":
        o += '<div class="nm" style="left:134px;color:%s">%s</div><div class="st" style="left:128px">%s</div>' % (col, name, style)
        o += '<div class="k" style="left:128px"><i>STAMINA</i><b>%d</b><s> /%d</s></div><div class="k" style="left:290px"><i>GUARD</i><b>%d</b><s> /%d</s></div>' % (sta, smax, grd, gmax)
        o += '<div class="pips" style="left:130px">%s</div>' % "".join('<span class="%s"></span>' % ("on" if i < round(sta / smax * 12) else "") for i in range(12))
    else:
        o += '<div class="nm" style="right:134px;color:%s">%s</div><div class="st" style="right:128px">%s</div>' % (col, name, style)
        o += '<div class="k" style="right:290px;text-align:right"><i>STAMINA</i><b>%d</b><s> /%d</s></div><div class="k" style="right:128px;text-align:right"><i>GUARD</i><b>%d</b><s> /%d</s></div>' % (sta, smax, grd, gmax)
        o += '<div class="pips" style="right:130px">%s</div>' % "".join('<span class="%s"></span>' % ("on" if i < round(sta / smax * 12) else "") for i in range(12))
    if delta:
        o += '<div class="abs" style="%s:%dpx;top:22px;background:#ff2e3d;color:#fff;font-weight:700;font-style:italic;font-size:26px;padding:0 10px;transform:skewX(-14deg);box-shadow:0 0 16px #ff2e3d">%s</div>' % ("left" if side == "L" else "right", 104, delta) if False else ""
        o += '<div class="abs" style="%s:%dpx;top:96px;background:#ff2e3d;color:#fff;font-weight:700;font-style:italic;font-size:24px;padding:0 10px;transform:skewX(-14deg);box-shadow:0 0 16px #ff2e3d">%s</div>' % ("left" if side == "L" else "right", 440 if side == "L" else 440, delta)
    return o + "</div>"

def chips(side, items, y=172):
    o = ""
    x = 30
    for t, c in items:
        o += '<div class="chipc" style="%s:%dpx;top:%dpx;background:%s">%s</div>' % ("left" if side == "L" else "right", x, y, c, t)
        x += len(t) * 9 + 40
    return o

def center(lead="YOUR LEAD", lc="#2f7bff"):
    o = '<div class="jd" style="left:770px">0</div><div class="jd" style="left:1090px">0</div>'
    o += '<div class="hex"><b>R1</b><i>EXCH 5 / 10</i></div>'
    o += '<div class="lead" style="background:%s">%s</div>' % (lc, lead)
    return o

def mini(x, y, art, nm, ln, col, n):
    return ('<div class="card cutc" style="--f:%s;left:%dpx;top:%dpx;width:96px;height:136px"><img class="art" src="%s"><div class="shade"></div><div class="frame"></div>'
            '<div class="pick" style="left:4px;top:4px">%d</div><div class="nm" style="bottom:26px;font-size:14px">%s</div><div class="ln" style="font-size:10.5px">%s</div></div>') % (col, x, y, art, n, nm, ln)

def base(man, scale, zoom=1.0, extra=""):
    r, g = ring(0, 0, 1920, 1080, man, scale, mtop=int(770 - 360 * scale), zoom=zoom, extra_inside=extra)
    return r

def frame_a():
    b = base("blue_guard_0", 2.2) + '<div class="fade"></div>'
    b += badge("L", "SILK", "OUT-FIGHTER · YOU", "#3d8bff", 58, 122, 65, 65, 28, 31, 6, 6, hurt=True)
    b += badge("R", "IRON", "PRESSURE FIGHTER", "#ff3b4a", 111, 124, 69, 69, 1, 22, 6, 6)
    b += chips("L", [("HEAD HURT", "#d8323a"), ("FEINT READY", "#6b46c1")]) + chips("R", [("TIRED", "#c98a00"), ("FEINT READY", "#6b46c1")])
    b += center()
    b += '<div class="tick" style="left:30px;top:236px">&#9654; Iron swings big and misses. Silk is hurt! Now it is Silk\'s lead.</div>'
    b += '<div class="tick" style="right:30px;top:236px;text-align:right">IRON\'S HABIT <b style="color:#ffd200">SLIP 100%</b> · 2 seen · he sees yours too</div>'
    b += '<div class="rngc"><span>CLOSE</span><span>MID</span><span class="on">LONG</span></div>'
    b += '<div class="lab" style="left:30px;top:800px">COMBINATION · FROM LONG</div>'
    b += mini(30, 826, NEW["feint"], "Jab feint", "shown, not thrown", "#b48cff", 1) + mini(134, 826, OLD("stiff"), "Stiff Jab", "HIT 86% DMG 3", "#ff7a45", 2)
    b += '<div class="slotc" style="left:238px;top:826px">3</div><div class="slotc" style="left:342px;top:826px">4</div>'
    b += '<div class="abs it" style="left:30px;top:972px;font-size:15px;color:#5fe08e">STEP IN &#8594; CLOSE · 1</div><div class="abs it" style="left:238px;top:972px;font-size:15px;color:#5fe08e">STEP BACK &#8594; LONG · 1</div>'
    b += '<div class="throw" style="left:40px;top:1002px;width:390px"><span style="position:absolute;left:20px;top:6px;font-size:40px;letter-spacing:3px">THROW</span><span style="position:absolute;right:18px;top:22px;font-size:16px">2 STAMINA</span></div>'
    b += '<div class="lab" style="left:470px;top:800px">HAND · UP TO 4 · CLICK ORDER</div><div class="cut">'
    x = 466
    for c in HAND:
        sel = 1 if c[0] == "Jab" else (2 if c[0] == "Stiff Jab" else None)
        b += card(c, x, 826 - (14 if sel else 0), 170, 236, sel=sel)
        x += 180
    b += "</div>"
    return page("C_arcade_a_lead", CSS, b)

def frame_b():
    b = base("red_cross_landed_6", 2.2) + '<div class="fade" style="top:720px"></div>'
    b += badge("L", "SILK", "OUT-FIGHTER · YOU", "#3d8bff", 58, 122, 65, 65, 28, 31, 6, 6, hurt=True, chunk=19, delta="-19")
    b += badge("R", "IRON", "PRESSURE FIGHTER", "#ff3b4a", 111, 124, 69, 69, 1, 22, 6, 6)
    b += chips("L", [("HEAD HURT", "#d8323a")]) + chips("R", [("TIRED", "#c98a00")])
    b += center("NEXT: YOUR LEAD")
    b += '<div class="tick" style="left:30px;top:236px">&#9654; Iron lands the overhand and the cross. Silk is hurt!</div>'
    b += '<div class="abs it" style="right:30px;top:236px;background:#ff2e3d;padding:2px 12px;transform:skewX(-14deg);font-size:16px;letter-spacing:2px">REPLAY · BEAT 3</div>'
    # combo counter at the edge of the man who did it (Iron = right)
    b += '<div class="combo" style="right:40px;top:300px;color:#ff3b4a"><div style="font-size:92px">2 HITS</div><div style="font-size:48px;color:#fff">-19 HEAD</div><div style="font-size:22px;color:#cfd6e6;margin-top:8px">IRON\'S EXCHANGE</div></div>'
    b += '<div class="lab" style="left:30px;top:810px">THE EXCHANGE · ROUND 1, EXCHANGE 4</div>'
    tiles = [("YOU · 1", "#2f7bff", OLD("back"), "Step back", "WORKS", "#5fe08e", "to Mid · rolled 10, needed 67"),
             ("IRON · 2", "#d8323a", OLD("upper"), "Uppercut", "FALLS SHORT", "#9aa6bd", "out of reach"),
             ("IRON · 3", "#d8323a", OLD("over"), "Overhand", "-12 HEAD", "#ff4d5a", "rolled 35, needed 60"),
             ("IRON · 4", "#d8323a", OLD("cross"), "Cross", "-7 HEAD", "#ff4d5a", "rolled 33, needed 58"),
             ("IRON · 5", "#d8323a", OLD("back"), "Steps back", "TO LONG", "#9aa6bd", "a move")]
    x = 30
    for who, wc, art, act, res, rc, why in tiles:
        b += '<div class="beat" style="left:%dpx"><div class="w" style="background:%s">%s</div><img src="%s"><div class="a">%s</div><div class="r" style="color:%s">%s</div><div class="y">%s</div></div>' % (x, wc, who, art, act, rc, res, why)
        x += 246
    b += '<div class="abs it" style="left:1290px;top:846px;font-size:24px;line-height:1.2">HE MISSED A HEAVY PUNCH<br><span style="color:#cfd6e6;font-size:18px">You -19 head · Iron tired, stamina 1</span></div>'
    b += '<div class="throw" style="left:1300px;top:946px;width:580px;height:84px;box-shadow:0 0 0 3px #111,0 0 0 6px #ffd200,0 0 50px #ffd200cc"><span style="position:absolute;left:24px;top:8px;font-size:54px;letter-spacing:3px">YOUR LEAD</span><span style="position:absolute;right:22px;top:30px;font-size:20px">PICK YOUR PUNCHES &#9654;</span></div>'
    return page("C_arcade_b_after", CSS, b)

def frame_c():
    s = 2.2
    ml = int(1920 / 2 - 480 * s / 2); mt = int(770 - 360 * s)
    sp = spark(int(ml + 280 * s), int(mt + 118 * s), 380, core="#ffffff", ring_col="#6fd0ff")
    sp += spark(int(ml + 280 * s), int(mt + 118 * s), 220, core="#fff", ring_col="#ffd200", rays=False, embers=False)
    b = base("blue_cross_landed_6", s, zoom=1.08, extra=sp)
    b += '<div class="abs" style="inset:0;background:radial-gradient(ellipse at 56% 30%,#0000 40%,#000b 100%)"></div>'
    # speed lines from the edges toward the hit
    b += '<div class="abs" style="inset:0;background:repeating-conic-gradient(from 0deg at 57% 28%,#ffffff10 0 1deg,#0000 1deg 9deg);-webkit-mask:radial-gradient(circle at 57% 28%,#0000 30%,#000 75%);mask:radial-gradient(circle at 57% 28%,#0000 30%,#000 75%)"></div>'
    b += '<div class="fade" style="top:840px"></div>'
    b += badge("L", "SILK", "OUT-FIGHTER · YOU", "#3d8bff", 58, 122, 65, 65, 26, 31, 6, 6)
    b += badge("R", "IRON", "PRESSURE FIGHTER", "#ff3b4a", 96, 124, 69, 69, 1, 22, 6, 6, hurt=True, chunk=15, flash=True, delta="-15")
    b += chips("R", [("HEAD HURT", "#d8323a")])
    b += center("SILK THROWS")
    # the event slab at the edge of the man who did it (Silk = left), never over the men
    b += '<div class="slab" style="left:-30px;top:330px;width:420px;background:linear-gradient(90deg,#ffd200,#ffb000)"><div style="position:absolute;left:60px;top:4px;font-size:84px;font-style:italic;font-weight:700;color:#111;letter-spacing:3px;transform:skewX(14deg)">CRIT!</div></div>'
    b += '<div class="slab" style="left:-30px;top:452px;width:340px;height:52px;background:#111"><div style="position:absolute;left:60px;top:8px;font-size:28px;font-style:italic;font-weight:700;color:#ffd200;transform:skewX(14deg)">CROSS · -15 HEAD</div></div>'
    b += '<div class="lab" style="left:30px;top:900px">THIS EXCHANGE</div>'
    b += '<div class="beat" style="left:30px;top:926px;height:130px"><div class="w" style="background:#2f7bff">YOU · 1</div><div class="a" style="top:40px">Jab feint</div><div class="r" style="top:68px;color:#b48cff">HE BIT</div><div class="y" style="top:98px">his slip -15%</div></div>'
    b += '<div class="beat" style="left:276px;top:912px;height:144px;background:#ffd200;color:#111"><div class="w" style="background:#111;color:#ffd200">YOU · 2 · NOW</div><div class="a" style="top:40px">Cross</div><div class="r" style="top:68px">CRIT -15 HEAD</div><div class="y" style="top:100px;color:#333">crit 32% · rolled 12</div></div>'
    b += '<div class="beat" style="left:522px;top:926px;height:130px;opacity:.5"><div class="w" style="background:#2f7bff">YOU · 3</div><div class="a" style="top:40px">Left Hook</div><div class="r" style="top:68px;color:#9aa6bd">NEXT</div></div>'
    b += '<div class="abs" style="left:1290px;top:916px;width:600px;height:140px;border:2px dashed #ffffff30;padding:10px 16px;color:#9aa6bd;font-size:15px;line-height:1.45"><b style="letter-spacing:1px">MOTION NOTE (not on screen):</b> hit-stop 180 ms, screen shake 6 px 120 ms, punch-in 8%, speed lines 250 ms, white-blue burst + yellow core 300 ms, the CRIT! slab slams in from the left edge (90 ms) and holds 700 ms; his badge flashes and the head number rolls 111 &#8594; 96</div>'
    return page("C_arcade_c_crit", CSS, b)

for f in (frame_a, frame_b, frame_c):
    print(f())
