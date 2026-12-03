import sys; sys.path.insert(0, r"E:/FightCamp/Lean/ops/research/hudfx1")
from mock_common import *

CSS = """
body{background:radial-gradient(ellipse at 50% 40%,#3a2717 0,#1b120b 55%,#0b0705 100%)}
.felt{position:absolute;inset:0;background:repeating-linear-gradient(45deg,#ffffff05 0 2px,#0000 2px 6px)}
.stage{position:absolute;left:36px;top:78px;width:1848px;height:708px;border-radius:20px;padding:6px;
 background:linear-gradient(135deg,#f7e3a1,#b07a22 30%,#f2d27c 50%,#8c5c14 75%,#f7e3a1);box-shadow:0 18px 40px #000c,0 0 0 2px #3b2608}
.stage .in{position:absolute;inset:6px;border-radius:15px;overflow:hidden;box-shadow:inset 0 0 40px #000c}
.gemc{position:absolute;width:26px;height:26px;transform:rotate(45deg);background:radial-gradient(circle at 35% 30%,#fff,#e04848 40%,#6b0f0f);border:2px solid #f2d27c;box-shadow:0 2px 6px #000}
.plq{position:absolute;top:10px;height:60px;border-radius:10px;background:linear-gradient(#232c44,#121827);border:2px solid #c9a24a;box-shadow:0 6px 16px #000a,inset 0 1px 0 #ffffff22;
 font-family:Cambria,Georgia,serif;font-weight:700;display:flex;align-items:center}
.mid{position:absolute;left:760px;top:4px;width:400px;height:72px;border-radius:12px;background:linear-gradient(#ffe7a0,#d9a536 55%,#a8761d);border:2px solid #5b3c0a;
 color:#2a1800;text-align:center;font-family:Cambria,Georgia,serif;box-shadow:0 8px 18px #000b}
.mid b{display:block;font-size:30px;line-height:38px;margin-top:4px}.mid i{display:block;font-style:normal;font-family:Bahnschrift;font-size:16px;letter-spacing:1px}
.rib{position:absolute;left:820px;top:76px;width:280px;height:36px;text-align:center;font-weight:700;font-size:20px;line-height:36px;letter-spacing:2px;
 clip-path:polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,6% 50%);box-shadow:0 4px 10px #000}
.say{position:absolute;left:70px;top:104px;max-width:640px;font-family:Cambria,Georgia,serif;font-style:italic;font-size:22px;color:#f3ead6;text-shadow:0 2px 6px #000,0 0 2px #000}
.say i{font-style:normal;font-family:Bahnschrift;font-size:13px;letter-spacing:2px;color:#f2d27c;display:block}
.habit{position:absolute;right:70px;top:104px;padding:8px 14px;border-radius:8px;background:#120d08d8;border:1px solid #c9a24a88;font-size:16px;color:#e8dcc0}
.habit b{color:#fff}
.med{position:absolute;top:448px;width:236px;height:316px;border-radius:16px;padding:4px;background:linear-gradient(160deg,#f7e3a1,#a8741d 45%,#f2d27c);box-shadow:0 10px 26px #000c}
.med .g{position:absolute;inset:4px;border-radius:13px;background:radial-gradient(ellipse at 50% 30%,#1d2740f2,#0a0e18f6)}
.med .nm{position:absolute;left:0;right:0;top:10px;text-align:center;font-family:Cambria,Georgia,serif;font-size:28px;font-weight:700;letter-spacing:1px}
.med .st{position:absolute;left:0;right:0;top:44px;text-align:center;font-size:13px;color:#c9b98f}
.med .h{position:absolute;left:53px;top:62px}
.crys{position:absolute;bottom:10px;width:60px;height:60px;border-radius:50%;text-align:center;font-weight:700;font-size:25px;line-height:46px;border:3px solid #f2d27c;box-shadow:0 4px 10px #000c}
.crys i{position:absolute;left:-14px;right:-14px;top:-17px;font-style:normal;font-size:11px;letter-spacing:1px;color:#f2d27c;line-height:1;text-shadow:0 1px 2px #000}
.crys s{position:absolute;left:0;right:0;bottom:8px;text-decoration:none;font-size:11px;line-height:1;font-weight:400}
.tag{position:absolute;height:26px;padding:0 12px;border-radius:13px;font-size:14px;font-weight:700;line-height:24px;letter-spacing:.5px;border:1px solid #f2d27c;box-shadow:0 2px 6px #000a}
.rg{position:absolute;left:770px;top:742px;width:380px;height:50px;border-radius:25px;background:linear-gradient(#2a1d12,#120c07);border:2px solid #c9a24a;display:flex;align-items:center;padding:0 6px;gap:6px;box-shadow:0 6px 14px #000c}
.rg span{flex:1;text-align:center;height:36px;line-height:36px;border-radius:18px;font-size:16px;font-weight:700;color:#c9b98f}.rg span.on{background:radial-gradient(circle at 40% 30%,#fff1b8,#e9b21c 50%,#9a6a10);color:#2a1800}
.sock{position:absolute;width:96px;height:136px;border-radius:10px;background:#0d0906;box-shadow:inset 0 2px 8px #000,0 1px 0 #ffffff14;border:1px solid #c9a24a55;color:#c9a24a66;font-family:Cambria,Georgia,serif;font-size:44px;font-weight:700;text-align:center;line-height:134px}
.lab{position:absolute;font-size:14px;color:#c9b98f;letter-spacing:1.5px}
.orb{position:absolute;border-radius:50%;text-align:center;color:#2a1800;font-weight:700;background:radial-gradient(circle at 38% 30%,#fff6cf,#f2c440 38%,#b07a14 70%,#5b3c0a);border:4px solid #3b2608;
 box-shadow:0 0 0 4px #f2d27c,0 0 40px #ffcf4d99,0 12px 24px #000c}
.bcard{position:absolute;top:812px;width:178px;height:254px;border-radius:12px;padding:3px;background:linear-gradient(160deg,#f7e3a1,#a8741d 45%,#f2d27c);box-shadow:0 10px 20px #000c}
.bcard .i{position:absolute;inset:3px;border-radius:10px;overflow:hidden;background:#111}
.bcard img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%}
.bcard .sh{position:absolute;left:0;right:0;bottom:0;height:55%;background:linear-gradient(#0000,#000e 60%)}
.bcard .who{position:absolute;left:8px;top:8px;height:24px;padding:0 8px;border-radius:12px;font-size:13px;font-weight:700;line-height:24px;letter-spacing:1px}
.bcard .act{position:absolute;left:0;right:0;bottom:62px;text-align:center;font-family:Cambria,Georgia,serif;font-size:21px;font-weight:700;text-shadow:0 2px 3px #000}
.bcard .res{position:absolute;left:-4px;right:-4px;bottom:28px;height:30px;text-align:center;font-size:18px;font-weight:700;line-height:30px;letter-spacing:.5px;box-shadow:0 3px 8px #000c}
.bcard .why{position:absolute;left:0;right:0;bottom:6px;text-align:center;font-size:12.5px;color:#d9cfb5}
"""

def top(lead="YOUR LEAD", lead_bg="linear-gradient(#5aa0ff,#2a62c9)"):
    b = '<div class="plq" style="left:330px;width:400px;padding:0 18px;justify-content:space-between"><span style="font-size:32px;color:#7fb6ff">SILK</span><span style="font-family:Bahnschrift;font-size:13px;color:#c9b98f">JUDGES</span><span style="font-size:36px">0</span></div>'
    b += '<div class="plq" style="left:1190px;width:400px;padding:0 18px;justify-content:space-between"><span style="font-size:36px">0</span><span style="font-family:Bahnschrift;font-size:13px;color:#c9b98f">JUDGES</span><span style="font-size:32px;color:#ff7b7b">IRON</span></div>'
    b += '<div class="mid"><b>Round 1 of 3</b><i>EXCHANGE 5 OF 10</i></div>'
    b += '<div class="rib" style="background:%s">%s</div>' % (lead_bg, lead)
    return b

def stage(man, scale=2.0, zoom=1.0, extra=""):
    w, h = 1836, 696
    r, g = ring(0, 0, w, h, man, scale, zoom=zoom, extra_inside=extra)
    corners = "".join('<div class="gemc" style="left:%dpx;top:%dpx"></div>' % (x, y) for x, y in ((24, 64), (1870, 64), (24, 772), (1870, 772)))
    return '<div class="stage"><div class="in">%s</div></div>%s' % (r, corners)

def med(side, name, style, col, head, hmax, body, bmax, sta, smax, grd, gmax, tags, chunk=0, flash=False, hurt=False, delta=None):
    x = 60 if side == "L" else 1920 - 60 - 236
    o = '<div class="med" style="left:%dpx"><div class="g"></div><div class="nm" style="color:%s">%s</div><div class="st">%s</div>' % (x, col, name, style)
    o += '<div class="h">%s</div>' % holo(col, head, hmax, body, bmax, w=130, hurt_head=hurt, chunk_head=chunk, flash=flash)
    o += '<div class="crys" style="left:14px;background:radial-gradient(circle at 38%% 30%%,#fff1b8,#e9b21c 45%%,#7a5208);color:#2a1800">%d<i>STAMINA</i><s>/%d</s></div>' % (sta, smax)
    o += '<div class="crys" style="right:14px;background:radial-gradient(circle at 38%% 30%%,#cfe6ff,#3f7fd6 45%%,#13305e)">%d<i>GUARD</i><s>/%d</s></div>' % (grd, gmax)
    if delta:
        o += '<div class="abs" style="%s:-22px;top:92px;width:56px;height:56px;border-radius:50%%;background:radial-gradient(circle at 38%% 30%%,#ffb3b3,#e02b2b 50%%,#6b0f0f);border:3px solid #f2d27c;text-align:center;line-height:50px;font-weight:700;font-size:22px;box-shadow:0 4px 12px #000c">%s</div>' % ("right" if side == "L" else "left", delta)
    o += '</div>'
    y = 412
    for t, c in tags:
        o += '<div class="tag" style="%s:%dpx;top:%dpx;background:%s">%s</div>' % ("left" if side == "L" else "right", 60, y, c, t)
        y -= 32
    return o

def mini(x, y, art, nm, ln, col, n):
    return ('<div class="card" style="--f:%s;left:%dpx;top:%dpx;width:96px;height:136px"><img class="art" src="%s"><div class="shade"></div><div class="frame"></div>'
            '<div class="pick" style="left:4px;top:4px">%d</div><div class="nm" style="bottom:26px;font-size:14px">%s</div><div class="ln" style="font-size:10.5px">%s</div></div>') % (col, x, y, art, n, nm, ln)

def frame_a():
    b = '<div class="felt"></div>' + stage("blue_guard_0", 1.95) + top()
    b += '<div class="say"><i>RINGSIDE</i>Iron swings big and misses. Silk is hurt! Now it is Silk\'s lead.</div>'
    b += '<div class="habit">Iron\'s habit: <b>Slip 100%</b> · 2 seen · he sees yours too</div>'
    b += med("L", "SILK", "Out-fighter · you", "#4f9bff", 58, 122, 65, 65, 28, 31, 6, 6, [("HEAD HURT", "#b3262d"), ("FEINT READY", "#5b3aa8")], hurt=True)
    b += med("R", "IRON", "Pressure fighter", "#ff5a5a", 111, 124, 69, 69, 1, 22, 6, 6, [("TIRED · STAMINA 1", "#a87100"), ("FEINT READY", "#5b3aa8")])
    b += '<div class="rg"><span>CLOSE</span><span>MID</span><span class="on">LONG</span></div>'
    b += '<div class="lab" style="left:40px;top:806px">YOUR COMBINATION · from Long</div>'
    b += mini(40, 830, NEW["feint"], "Jab feint", "shown, not thrown", "#b48cff", 1) + mini(144, 830, OLD("stiff"), "Stiff Jab", "HIT 86% DMG 3", "#ff7a45", 2)
    b += '<div class="sock" style="left:248px;top:830px">3</div><div class="sock" style="left:352px;top:830px">4</div>'
    b += '<div class="abs" style="left:40px;top:980px;font-size:15px;color:#9fe3b6">Step in &#8594; Close · 1 stamina</div><div class="abs" style="left:250px;top:980px;font-size:15px;color:#9fe3b6">Step back &#8594; Long · 1</div>'
    # fan
    n = len(HAND); x0 = 470; step = 152
    for i, c in enumerate(HAND):
        rot = (i - (n - 1) / 2) * 1.2
        dy = abs(i - (n - 1) / 2) ** 2 * 1.1
        sel = 1 if c[0] == "Jab" else (2 if c[0] == "Stiff Jab" else None)
        b += card(c, x0 + i * step, int(836 + dy - (14 if sel else 0)), 148, 214, sel=sel, rot=rot)
    b += '<div class="orb" style="left:1700px;top:850px;width:196px;height:196px"><div style="font-family:Cambria,Georgia,serif;font-size:36px;margin-top:58px;letter-spacing:2px">THROW</div><div style="font-size:15px">costs 2 stamina</div></div>'
    return page("B_table_a_lead", CSS, b)

def bcard(x, who, wc, art, act, res, rbg, why, glow=False):
    g = "box-shadow:0 0 0 3px #ffd34d,0 0 30px #ffd34daa,0 10px 20px #000c;" if glow else ""
    return ('<div class="bcard" style="left:%dpx;%s"><div class="i"><img src="%s"><div class="sh"></div><div class="who" style="background:%s">%s</div>'
            '<div class="act">%s</div><div class="res" style="background:%s">%s</div><div class="why">%s</div></div></div>') % (x, g, art, wc, who, act, rbg, res, why)

def frame_b():
    b = '<div class="felt"></div>' + stage("red_cross_landed_6", 1.95) + top("NEXT: YOUR LEAD")
    b += '<div class="say"><i>RINGSIDE</i>Iron lands the overhand and the cross. Silk is hurt!</div>'
    b += '<div class="habit" style="background:#6b0f0fd8;border-color:#f2d27c"><b>REPLAY</b> · beat 3 · his Overhand</div>'
    b += med("L", "SILK", "Out-fighter · you", "#4f9bff", 58, 122, 65, 65, 28, 31, 6, 6, [("HEAD HURT", "#b3262d")], chunk=19, hurt=True, delta="-19")
    b += med("R", "IRON", "Pressure fighter", "#ff5a5a", 111, 124, 69, 69, 1, 22, 6, 6, [("TIRED · STAMINA 1", "#a87100")])
    b += '<div class="lab" style="left:40px;top:792px">THE EXCHANGE · round 1, exchange 4 · beat by beat</div>'
    cards = [("YOU · 1", "#2a62c9", OLD("back"), "Step back", "WORKS", "#1f7a45", "to Mid · rolled 10, needed 67"),
             ("IRON · 2", "#b3262d", OLD("upper"), "Uppercut", "FALLS SHORT", "#4a4a4a", "out of reach"),
             ("IRON · 3", "#b3262d", OLD("over"), "Overhand", "LANDS  -12 HEAD", "#b3262d", "rolled 35, needed 60"),
             ("IRON · 4", "#b3262d", OLD("cross"), "Cross", "LANDS  -7 HEAD", "#b3262d", "rolled 33, needed 58"),
             ("IRON · 5", "#b3262d", OLD("back"), "Steps back", "TO LONG", "#4a4a4a", "a move")]
    x = 40
    for i, cd in enumerate(cards):
        b += bcard(x, *cd, glow=(i == 2))
        if i < 4:
            b += '<div class="abs" style="left:%dpx;top:925px;color:#f2d27c;font-size:22px">&#9656;</div>' % (x + 182)
        x += 198
    b += '<div class="abs" style="left:1036px;top:812px;width:560px;height:254px;border-radius:14px;background:linear-gradient(#1d2740f0,#0a0e18f4);border:2px solid #c9a24a;padding:18px 22px;box-shadow:0 10px 20px #000c">'
    b += '<div style="font-size:14px;letter-spacing:1.5px;color:#c9b98f">WHAT IT MEANS</div>'
    b += '<div style="font-family:Cambria,Georgia,serif;font-size:28px;margin-top:8px">He missed a heavy punch:<br><b style="color:#7fb6ff">your lead.</b></div>'
    b += '<div style="font-size:19px;margin-top:12px;color:#e8dcc0">You <b style="color:#ff6b6b">-19 head</b> · Iron <b>tired, stamina 1</b></div></div>'
    b += '<div class="orb" style="left:1640px;top:828px;width:236px;height:236px;box-shadow:0 0 0 4px #f2d27c,0 0 0 16px #ffcf4d33,0 0 60px #ffcf4dcc,0 12px 24px #000c"><div style="font-family:Cambria,Georgia,serif;font-size:34px;margin-top:66px;line-height:1.05">YOUR<br>LEAD</div><div style="font-size:15px;margin-top:6px">pick your punches &#9654;</div></div>'
    return page("B_table_b_after", CSS, b)

def frame_c():
    s = 1.95; w, h = 1836, 696
    ml = int(w / 2 - 480 * s / 2); mt = int(h * 0.90 - 360 * s)
    sp = spark(int(ml + 280 * s), int(mt + 118 * s), 320, core="#fffbe8", ring_col="#ffcf4d")
    b = '<div class="felt"></div>' + stage("blue_cross_landed_6", s, zoom=1.08, extra=sp) + top("SILK THROWS")
    b += '<div class="abs" style="left:42px;top:84px;width:1836px;height:696px;border-radius:15px;box-shadow:inset 0 0 120px #ffcf4d55;pointer-events:none"></div>'
    b += med("L", "SILK", "Out-fighter · you", "#4f9bff", 58, 122, 65, 65, 26, 31, 6, 6, [])
    b += med("R", "IRON", "Pressure fighter", "#ff5a5a", 96, 124, 69, 69, 1, 22, 6, 6, [("HEAD HURT", "#b3262d")], chunk=15, flash=True, hurt=True, delta="-15")
    b += '<div class="lab" style="left:40px;top:792px">THIS EXCHANGE · your combination plays</div>'
    b += bcard(40, "YOU · 1", "#2a62c9", NEW["feint"], "Jab feint", "HE BIT", "#5b3aa8", "his slip -15%")
    # the played card slams up over the stage edge, crit ribbon on the CARD, not on the men
    b += ('<div class="bcard" style="left:250px;top:770px;width:214px;height:300px;transform:rotate(-3deg);box-shadow:0 0 0 4px #ffd34d,0 0 50px #ffcf4d,0 14px 26px #000c"><div class="i"><img src="%s"><div class="sh"></div>'
          '<div class="who" style="background:#2a62c9">YOU · 2 · NOW</div><div class="act" style="font-size:26px;bottom:74px">Cross</div><div class="res" style="background:linear-gradient(#ffe27a,#e9a91c);color:#2a1800;height:38px;line-height:38px;font-size:24px;bottom:30px">CRIT  -15 HEAD</div><div class="why">crit 32%% · rolled 12</div></div></div>') % OLD("cross")
    b += '<div class="bcard" style="left:492px;opacity:.55"><div class="i"><img src="%s" style="filter:grayscale(.6)"><div class="sh"></div><div class="who" style="background:#2a62c9">YOU · 3</div><div class="act">Left Hook</div><div class="why">next</div></div></div>' % OLD("hook")
    b += '<div class="abs" style="left:1240px;top:830px;width:640px;height:220px;border-radius:14px;border:2px dashed #c9a24a66;padding:16px 20px;color:#c9b98f;font-size:15px;line-height:1.5"><b style="letter-spacing:1px">MOTION NOTE (not on screen):</b> the Cross card lifts from the row and slams (scale 1.0 &#8594; 1.18 &#8594; 1.1, 220 ms) · hit-stop 180 ms · stage punch-in 8% · gold rim glow on the stage 300 ms · gold spark + embers at the glove · his medallion shakes 4 px, the head flashes white, a -15 gem pops on the medallion rim, the white chunk drains 500 ms after the last punch</div>'
    return page("B_table_c_crit", CSS, b)

for f in (frame_a, frame_b, frame_c):
    print(f())
