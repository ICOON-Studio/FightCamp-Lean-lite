import sys; sys.path.insert(0, r"E:/FightCamp/Lean/ops/research/hudfx1")
from mock_common import *

CSS = """
.bug{position:absolute;left:28px;top:22px;display:flex;height:58px;border-radius:6px;overflow:hidden;box-shadow:0 6px 18px #000a;font-weight:700}
.bug .n{background:linear-gradient(#1a2233f0,#0c111bf0);display:flex;align-items:center;padding:0 16px;font-size:30px;letter-spacing:1px}
.bug .s{background:#0c111bf0;width:52px;text-align:center;font-size:34px;line-height:58px;border-left:1px solid #ffffff18}
.bug .r{background:linear-gradient(#ffd75a,#e9b21c);color:#1d1400;text-align:center;padding:5px 14px;line-height:1.05}
.bug .r b{display:block;font-size:22px}.bug .r i{display:block;font-style:normal;font-size:14px;letter-spacing:.5px}
.tab{position:absolute;left:28px;top:80px;height:30px;padding:0 16px;border-radius:0 0 6px 6px;font-weight:700;font-size:18px;line-height:30px;letter-spacing:1px}
.cap{position:absolute;right:28px;top:22px;width:640px;background:linear-gradient(90deg,#0c111bf2,#141c2cf2);border-left:4px solid #ffd34d;border-radius:4px;padding:8px 14px;box-shadow:0 6px 18px #000a}
.cap i{font-style:normal;color:#ffd34d;font-size:13px;letter-spacing:1px}.cap div{font-size:19px;margin-top:1px}
.read{position:absolute;right:28px;top:92px;width:640px;background:#0c111be0;border-radius:4px;padding:7px 14px;font-size:15px;color:#c9d2e6;display:flex;align-items:center;gap:10px}
.read b{color:#fff}.read .bar{flex:1;height:6px;border-radius:3px;background:#ffffff1c;overflow:hidden}.read .bar div{height:100%;background:#ff5a5a}
.fp{position:absolute;top:var(--fpt,474px);width:214px;height:318px;background:linear-gradient(#0b1019c8,#0b1019ee);border-radius:8px;box-shadow:0 8px 22px #000b;padding:10px 12px}
.fp .nm{font-size:30px;font-weight:700;letter-spacing:1px;line-height:1}.fp .st{font-size:13px;color:#aeb8cc;margin-top:2px}
.fp .h{position:absolute;left:32px;top:62px}
.fp .nums{position:absolute;left:22px;right:22px;bottom:12px;display:flex;justify-content:space-between}
.fp .nums div{text-align:center}.fp .nums i{display:block;font-style:normal;font-size:11px;color:#aeb8cc;letter-spacing:.8px}.fp .nums b{font-size:24px}.fp .nums s{text-decoration:none;font-size:14px;color:#aeb8cc}
.chip{position:absolute;height:24px;padding:0 9px;border-radius:12px;font-size:13px;font-weight:700;line-height:24px;letter-spacing:.5px;box-shadow:0 2px 6px #000a}
.rng{position:absolute;left:770px;top:752px;width:380px;height:44px;background:#0c111be8;border-radius:22px;display:flex;align-items:center;padding:0 6px 0 16px;gap:6px;box-shadow:0 6px 16px #000a}
.rng i{font-style:normal;font-size:13px;color:#aeb8cc;letter-spacing:1px;margin-right:6px}.rng span{flex:1;text-align:center;height:32px;line-height:32px;border-radius:16px;font-size:16px;font-weight:700;color:#c9d2e6}
.rng span.on{background:#ffd34d;color:#1d1400}
.tray{position:absolute;left:0;top:812px;width:1920px;height:268px;background:linear-gradient(#0a0e17f4,#05070cfa);border-top:2px solid #ffd34d55}
.lab{position:absolute;font-size:14px;color:#aeb8cc;letter-spacing:1px}
.slot{position:absolute;width:92px;height:128px;border-radius:8px;border:2px dashed #ffffff30;color:#ffffff40;font-size:40px;font-weight:700;text-align:center;line-height:124px}
.mv{position:absolute;height:30px;padding:0 10px;border-radius:6px;background:#12301e;color:#7fe3a0;font-size:14px;line-height:30px}
.go{position:absolute;border-radius:8px;background:linear-gradient(#ffdc62,#f0b51d);color:#1d1400;font-weight:700;box-shadow:0 0 0 3px #ffd34d44,0 8px 20px #000a}
.tile{position:absolute;top:846px;width:250px;height:216px;border-radius:8px;overflow:hidden;background:#101624;box-shadow:0 6px 14px #000a}
.tile img{position:absolute;left:0;top:28px;width:100%;height:108px;object-fit:cover;object-position:50% 40%}
.tile .who{position:absolute;left:0;top:0;right:0;height:28px;font-size:14px;font-weight:700;line-height:28px;padding:0 10px;letter-spacing:1px}
.tile .act{position:absolute;left:10px;top:142px;font-size:20px;font-weight:700}
.tile .res{position:absolute;left:10px;top:170px;font-size:22px;font-weight:700}
.tile .why{position:absolute;left:10px;top:196px;font-size:12px;color:#aeb8cc}
.edge{position:absolute;left:0;top:300px;height:84px;padding:0 30px 0 22px;background:linear-gradient(90deg,#ffd34d,#f0b51d);color:#1d1400;clip-path:polygon(0 0,100% 0,92% 100%,0 100%);box-shadow:0 8px 20px #000a}
.edge b{display:block;font-size:44px;line-height:52px;letter-spacing:2px}.edge i{display:block;font-style:normal;font-size:17px;margin-top:-4px}
.lbx{position:absolute;left:0;width:1920px;height:46px;background:#000}
"""

def bug(lead_txt="YOUR LEAD", lead_col="#2f7bff"):
    b = '<div class="bug"><div class="n" style="color:#6fb2ff;border-left:6px solid #2f7bff">SILK</div><div class="s">0</div>'
    b += '<div class="r"><b>ROUND 1 / 3</b><i>EXCHANGE 5 / 10</i></div><div class="s">0</div><div class="n" style="color:#ff6b6b;border-right:6px solid #ff3b3b">IRON</div></div>'
    b += '<div class="tab" style="background:%s">%s</div>' % (lead_col, lead_txt)
    return b

def panel(side, name, style, col, head, hmax, body, bmax, sta, smax, grd, gmax, chips, chunk=0, flash=False, hurt=False, delta=None):
    x = 24 if side == "L" else 1920 - 24 - 214
    al = "left" if side == "L" else "right"
    o = '<div class="fp" style="left:%dpx;text-align:%s"><div class="nm" style="color:%s">%s</div><div class="st">%s</div>' % (x, al, col, name, style)
    o += '<div class="h">%s</div>' % holo(col, head, hmax, body, bmax, w=150, hurt_head=hurt, chunk_head=chunk, flash=flash)
    o += '<div class="nums"><div><i>STAMINA</i><b>%d</b><s> /%d</s></div><div><i>GUARD</i><b>%d</b><s> /%d</s></div></div>' % (sta, smax, grd, gmax)
    if delta:
        o += '<div class="abs" style="%s:-6px;top:118px;background:#ff3b3b;color:#fff;font-weight:700;font-size:20px;padding:2px 8px;border-radius:6px;box-shadow:0 2px 8px #000c">%s</div>' % ("right" if side == "L" else "left", delta)
    o += "</div>"
    y = 444
    cx = x if side == "L" else x + 214
    for t, c in chips:
        o += '<div class="chip" style="%s:%dpx;top:%dpx;background:%s">%s</div>' % ("left" if side == "L" else "right", x if side == "L" else 24, y, c, t)
        y -= 30
    return o

def lead_tray():
    t = '<div class="tray"></div><div class="lab" style="left:28px;top:822px">YOUR COMBINATION  ·  from Long</div>'
    t += card(HAND[6][:1] + (NEW["feint"],) + HAND[6][2:], 28, 846, 92, 128, extra_cls="mini") if False else ""
    t += mini(28, 846, NEW["feint"], "Jab feint", "shown, not thrown", "#b48cff", 1)
    t += mini(128, 846, OLD("stiff"), "Stiff Jab", "HIT 86%  DMG 3", "#ff7a45", 2)
    t += '<div class="slot" style="left:228px;top:846px">3</div><div class="slot" style="left:328px;top:846px">4</div>'
    t += '<div class="mv" style="left:28px;top:982px">Step in &#8594; Close · 1</div><div class="mv" style="left:228px;top:982px">Step back &#8594; Long · 1</div>'
    t += '<div class="go" style="left:28px;top:1018px;width:392px;height:50px"><span style="position:absolute;left:18px;top:6px;font-size:30px;letter-spacing:2px">THROW</span><span style="position:absolute;right:16px;top:16px;font-size:15px">costs 2 stamina</span></div>'
    t += '<div class="lab" style="left:452px;top:822px">YOUR HAND  ·  up to 4 cards, in click order  ·  numbers from Long</div>'
    x = 452
    for i, c in enumerate(HAND):
        sel = 1 if c[0] == "Jab" else (2 if c[0] == "Stiff Jab" else None)
        t += card(c, x, 846 - (10 if sel else 0), 172, 222 if not sel else 222, sel=sel)
        x += 182
    return t

def mini(x, y, art, nm, ln, col, n):
    return ('<div class="card" style="--f:%s;left:%dpx;top:%dpx;width:92px;height:128px"><img class="art" src="%s"><div class="shade"></div><div class="frame"></div>'
            '<div class="pick" style="left:4px;top:4px">%d</div><div class="nm" style="bottom:24px;font-size:14px">%s</div><div class="ln" style="font-size:10px">%s</div></div>') % (col, x, y, art, n, nm, ln)

def frame_a():
    r, g = ring(0, 0, 1920, 812, "blue_guard_0", 2.05)
    b = r + bug()
    b += '<div class="cap"><i>RINGSIDE</i><div>Iron swings big and misses. Silk is hurt! Now it is Silk\'s lead.</div></div>'
    b += '<div class="read"><span>IRON\'S HABIT</span><b>Slip 100%</b><div class="bar"><div style="width:100%"></div></div><span>2 seen  ·  he sees yours too</span></div>'
    b += panel("L", "SILK", "Out-fighter · you", "#4f9bff", 58, 122, 65, 65, 28, 31, 6, 6, [("HEAD HURT", "#d8323a"), ("FEINT READY", "#6b46c1")], hurt=True)
    b += panel("R", "IRON", "Pressure fighter", "#ff5a5a", 111, 124, 69, 69, 1, 22, 6, 6, [("TIRED · STAMINA 1", "#c98a00"), ("FEINT READY", "#6b46c1")])
    b += '<div class="rng"><i>RANGE</i><span>CLOSE</span><span>MID</span><span class="on">LONG</span></div>'
    b += lead_tray()
    return page("A_tv_a_lead", CSS, b)

def frame_b():
    r, g = ring(0, 0, 1920, 812, "red_cross_landed_6", 2.05)
    b = r + bug("NEXT: YOUR LEAD", "#2f7bff")
    b += '<div class="abs" style="left:28px;top:128px;background:#d8323a;color:#fff;font-weight:700;font-size:15px;letter-spacing:2px;padding:4px 10px;border-radius:4px">&#9654; REPLAY  ·  BEAT 3  ·  HIS OVERHAND</div>'
    b += '<div class="cap"><i>RINGSIDE</i><div>Iron lands the overhand and the cross. Silk is hurt!</div></div>'
    b += panel("L", "SILK", "Out-fighter · you", "#4f9bff", 58, 122, 65, 65, 28, 31, 6, 6, [("HEAD HURT", "#d8323a")], chunk=19, hurt=True, delta="-19")
    b += panel("R", "IRON", "Pressure fighter", "#ff5a5a", 111, 124, 69, 69, 1, 22, 6, 6, [("TIRED · STAMINA 1", "#c98a00")])
    b += '<div class="tray"></div><div class="lab" style="left:28px;top:822px">THE EXCHANGE YOU JUST WATCHED  ·  round 1, exchange 4</div>'
    tiles = [("YOU · BEAT 1", "#2f7bff", OLD("back"), "Step back", "WORKS", "#5fe08e", "to Mid · rolled 10, needed 67"),
             ("IRON · BEAT 2", "#d8323a", OLD("upper"), "Uppercut", "FALLS SHORT", "#aeb8cc", "out of reach after your step"),
             ("IRON · BEAT 3", "#d8323a", OLD("over"), "Overhand", "LANDS -12 HEAD", "#ff5a5a", "rolled 35, needed 60"),
             ("IRON · BEAT 4", "#d8323a", OLD("cross"), "Cross", "LANDS -7 HEAD", "#ff5a5a", "rolled 33, needed 58"),
             ("IRON · BEAT 5", "#d8323a", OLD("back"), "Steps back", "TO LONG", "#aeb8cc", "a move, no punch")]
    x = 28
    for who, wc, art, act, res, rc, why in tiles:
        b += ('<div class="tile" style="left:%dpx"><div class="who" style="background:%s">%s</div><img src="%s"><div class="act">%s</div><div class="res" style="color:%s">%s</div><div class="why">%s</div></div>'
              % (x, wc, who, art, act, rc, res, why))
        x += 262
    b += '<div class="abs" style="left:1352px;top:846px;width:540px;height:216px;border-radius:8px;background:#101624;box-shadow:0 6px 14px #000a;padding:14px 18px">'
    b += '<div style="font-size:14px;color:#aeb8cc;letter-spacing:1px">WHAT IT MEANS</div>'
    b += '<div style="font-size:22px;margin-top:6px">He missed a heavy punch: <b style="color:#6fb2ff">your lead</b>.</div>'
    b += '<div style="font-size:18px;margin-top:6px;color:#c9d2e6">You <b style="color:#ff5a5a">-19 head</b> · Iron <b>tired, stamina 1</b></div>'
    b += '<div class="go" style="left:18px;top:130px;width:504px;height:68px;box-shadow:0 0 0 6px #ffd34d55,0 0 34px #ffd34d88"><span style="position:absolute;left:22px;top:10px;font-size:34px;letter-spacing:2px">YOUR LEAD</span><span style="position:absolute;right:22px;top:22px;font-size:17px">pick your punches &#9654;</span></div></div>'
    return page("A_tv_b_after", CSS, b)

def frame_c():
    s = 2.05
    w, h = 1920, 900
    ml = int(w / 2 - 480 * s / 2); mt = int(h * 0.90 - 360 * s)
    sp = spark(int(ml + 280 * s), int(mt + 118 * s), 300, core="#ffffff", ring_col="#ffd34d")
    r, g = ring(0, 0, w, h, "blue_cross_landed_6", s, zoom=1.08, extra_inside=sp)
    b = r + '<div class="abs" style="inset:0;height:900px;background:radial-gradient(ellipse at 55% 35%,#0000 45%,#000a 100%)"></div>'
    b += bug("SILK THROWS", "#2f7bff")
    b += '<div class="edge"><b>CRIT</b><i>Cross  ·  -15 head</i></div>'
    b += '<style>.fp{--fpt:562px}.chip{margin-top:88px}</style>'
    b += panel("L", "SILK", "Out-fighter · you", "#4f9bff", 58, 122, 65, 65, 26, 31, 6, 6, [])
    b += panel("R", "IRON", "Pressure fighter", "#ff5a5a", 96, 124, 69, 69, 1, 22, 6, 6, [("HEAD HURT", "#d8323a")], chunk=15, flash=True, hurt=True, delta="-15")
    b += '<div class="tray" style="top:900px;height:180px"></div><div class="lab" style="left:28px;top:910px">THIS EXCHANGE  ·  your combination plays</div>'
    b += ('<div class="tile" style="left:28px;top:936px;height:130px;width:300px"><div class="who" style="background:#2f7bff">YOU · BEAT 1</div><div class="act" style="top:40px">Jab feint</div><div class="res" style="top:70px;color:#b48cff">HE BIT</div><div class="why" style="top:100px">his slip -15%</div></div>')
    b += ('<div class="tile" style="left:340px;top:926px;height:140px;width:300px;box-shadow:0 0 0 3px #ffd34d,0 0 26px #ffd34daa"><div class="who" style="background:#ffd34d;color:#1d1400">YOU · BEAT 2  ·  NOW</div><div class="act" style="top:40px">Cross</div><div class="res" style="top:70px;color:#ffd34d">CRIT -15 HEAD</div><div class="why" style="top:102px">crit 32% · rolled 12</div></div>')
    b += ('<div class="tile" style="left:652px;top:936px;height:130px;width:300px;opacity:.55"><div class="who" style="background:#2f7bff">YOU · BEAT 3</div><div class="act" style="top:40px">Left Hook</div><div class="res" style="top:70px;color:#aeb8cc">next</div></div>')
    b += '<div class="abs" style="left:1400px;top:936px;width:492px;height:130px;border-radius:8px;border:2px dashed #ffffff30;padding:10px 16px;color:#aeb8cc;font-size:15px"><b style="letter-spacing:1px">MOTION NOTE (not on screen):</b> hit-stop 180 ms · punch-in 8% · white flash 60 ms · gold spark at the glove 300 ms · his HEAD meter flashes and holds the white chunk, then drains 500 ms after the last punch</div>'
    return page("A_tv_c_crit", CSS, b)

for f in (frame_a, frame_b, frame_c):
    print(f())
