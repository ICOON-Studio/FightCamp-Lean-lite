"""FORMAT605 (S605): basic mock-ups of the final fight format's HUD and menus. Writes one 1920x1080 HTML page each, here.
    python docs/format605/build.py && python tools/render_mockup.py docs/format605/<page>.html
Art: our own (proto/twohands/img). Words and numbers are examples, not results."""
from pathlib import Path

HERE = Path(__file__).resolve().parent
IMG = "../../proto/twohands/img"
CSS = """
@font-face{font-family:Bebas;src:url(../../proto/twohands/fonts/BebasNeue-Regular.ttf)}
@font-face{font-family:Barlow;src:url(../../proto/twohands/fonts/Barlow-SemiBold.ttf)}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1920px;height:1080px;overflow:hidden;background:#0b1020;color:#e9edf7;font-family:Barlow,Arial,sans-serif;font-size:20px;position:relative}
h1,h2,h3,.b{font-family:Bebas,Impact,sans-serif;font-weight:400;letter-spacing:1.5px}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.shade{position:absolute;inset:0;background:linear-gradient(#0b1020cc,#0b1020f2)}
.abs{position:absolute}
.panel{background:#121a31;border:2px solid #25304f}
.you{color:#4c9bff}.him{color:#ff4b4b}.gold{color:#ffd21f}.grn{color:#3fd68a}.red{color:#ff5a4f}.dim{color:#8e9bbd}
.tag{font-family:Bebas;font-size:22px;letter-spacing:2px;padding:2px 12px;background:#ffd21f;color:#141414;display:inline-block}
.tag.new{background:#3fd68a}.tag.grey{background:#3a4566;color:#c9d2ea}
.btn{font-family:Bebas;font-size:34px;letter-spacing:2px;background:#ffd21f;color:#141414;padding:8px 26px;display:inline-block;border:3px solid #141414;outline:2px solid #ffd21f}
.btn.off{background:#2b3553;color:#8e9bbd;outline-color:#2b3553}
.title{position:absolute;left:60px;top:34px;font-size:64px;line-height:1}
.sub{position:absolute;left:62px;top:102px;font-size:24px;color:#aab6d6}
.crumb{position:absolute;right:60px;top:40px;font-size:22px;color:#8e9bbd;text-align:right}
.card{position:absolute;background:#141d38;border:2px solid #2c3a63}
.card img.art{width:100%;display:block}
.card h3{font-size:40px;line-height:1;padding:12px 18px 2px}
.card .facts{padding:6px 18px 0;font-size:22px;line-height:1.5}
.card .facts b{font-family:Bebas;font-size:28px;font-weight:400;letter-spacing:1px}
.card .foot{position:absolute;left:18px;right:18px;bottom:16px;display:flex;justify-content:space-between;align-items:center}
.slot{position:absolute;width:196px;height:172px;background:#101830;border:2px solid #34426d}
.slot img{width:100%;height:112px;object-fit:cover;display:block}
.slot .n{position:absolute;left:0;top:0;width:34px;height:34px;background:#0b1020;font-family:Bebas;font-size:26px;text-align:center;line-height:34px;color:#ffd21f}
.slot .nm{font-family:Bebas;font-size:26px;padding:2px 10px 0;letter-spacing:1px}
.slot .st{padding:0 10px;font-size:18px;color:#aab6d6;margin-top:-4px}
.slot.q{background:repeating-linear-gradient(135deg,#141d38 0 14px,#182342 14px 28px)}
.slot.q .big{font-family:Bebas;font-size:110px;text-align:center;line-height:128px;color:#5d6c99}
.slot.q .st{text-align:center}
.slot.empty{border-style:dashed;background:#0f162b99}
.slot.empty .big{font-family:Bebas;font-size:70px;text-align:center;line-height:168px;color:#34426d}
.bar{height:12px;background:#25304f;position:relative}.bar i{position:absolute;left:0;top:0;bottom:0}
"""


def page(name, body, bg=None, shade=True):
    b = f'<div class="bg" style="background-image:url({IMG}/{bg})"></div>' if bg else ""
    s = '<div class="shade"></div>' if (bg and shade) else ""
    (HERE / f"{name}.html").write_text(f'<!doctype html><html><head><meta charset="utf-8"><title>{name}</title><style>{CSS}</style></head><body>{b}{s}{body}</body></html>', encoding="utf-8")


def flag(c, w=96, h=60):
    f = {
        "Cuba": '<rect width="96" height="60" fill="#fff"/><rect width="96" height="12" fill="#1d4fa8"/><rect y="24" width="96" height="12" fill="#1d4fa8"/><rect y="48" width="96" height="12" fill="#1d4fa8"/><polygon points="0,0 44,30 0,60" fill="#d8232a"/><circle cx="14" cy="30" r="6" fill="#fff"/>',
        "Japan": '<rect width="96" height="60" fill="#fff"/><circle cx="48" cy="30" r="17" fill="#c8102e"/>',
        "USA": ''.join(f'<rect y="{i * 60 / 13:.1f}" width="96" height="{60 / 13:.1f}" fill="{"#b22234" if i % 2 == 0 else "#fff"}"/>' for i in range(13)) + '<rect width="40" height="32" fill="#3c3b6e"/>',
        "Thailand": '<rect width="96" height="60" fill="#c8102e"/><rect y="10" width="96" height="40" fill="#fff"/><rect y="20" width="96" height="20" fill="#2d2a4a"/>',
        "Brazil": '<rect width="96" height="60" fill="#229e45"/><polygon points="48,6 88,30 48,54 8,30" fill="#f8e509"/><circle cx="48" cy="30" r="13" fill="#2b49a3"/>',
        "Russia": '<rect width="96" height="20" fill="#fff"/><rect y="20" width="96" height="20" fill="#1c3578"/><rect y="40" width="96" height="20" fill="#d52b1e"/>',
    }[c]
    return f'<svg width="{w}" height="{h}" viewBox="0 0 96 60" style="border:2px solid #0b1020;vertical-align:middle">{f}</svg>'


def holo(x, y, part=None, col="#ffd21f", flip=False, h=140):
    w = int(h * 172 / 300)
    lit = f'<div class="abs" style="inset:0;background:{col};-webkit-mask:url({IMG}/holo/m_{part}.png) center/100% 100% no-repeat"></div>' if part else ""
    return f'<div class="abs" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px{";transform:scaleX(-1)" if flip else ""}"><img src="{IMG}/holo/holo_m.webp" style="width:100%;height:100%">{lit}</div>'


def topbar(lit=None, mine=None, exch="EXCH 4 / 10"):
    def side(left, name, style, cls, head, body, st, stm, lit_part):
        x = 20 if left else 1340
        fig = holo(x + (10 if left else 470), 12, lit_part, flip=not left)
        al = "left" if left else "right"
        tx = 110 if left else 20
        return f'''<div class="abs panel" style="left:{x}px;top:14px;width:560px;height:150px;border-color:{"#4c9bff" if left else "#ff4b4b"};border-width:0 0 4px 0;background:#0e1630e8">{fig.replace(f"left:{x + (10 if left else 470)}px", f"left:{10 if left else 470}px")}
<div class="abs" style="left:{tx}px;width:430px;top:4px;text-align:{al}"><span class="b {cls}" style="font-size:62px;line-height:1">{name}</span><div class="dim" style="font-size:18px;letter-spacing:2px;margin-top:-6px">{style}</div>
<div style="font-size:19px;margin-top:8px"><span class="dim">HEAD</span> <span class="b" style="font-size:30px">{head}</span> &nbsp; <span class="dim">BODY</span> <span class="b" style="font-size:30px">{body}</span> &nbsp; <span class="dim">STAMINA</span> <span class="b grn" style="font-size:30px">{st}</span><span class="dim">/{stm}</span></div></div></div>'''
    mid = f'''<div class="abs" style="left:770px;top:10px;width:380px;height:128px;text-align:center"><div class="abs b" style="left:0;top:34px;width:60px;height:56px;background:#0b1020;font-size:46px;line-height:56px">1</div><div class="abs b" style="right:0;top:34px;width:60px;height:56px;background:#0b1020;font-size:46px;line-height:56px">0</div>
<div class="abs" style="left:70px;right:70px;top:0;height:122px;background:#0b1020"><div class="b gold" style="font-size:66px;line-height:70px">R2</div><div class="b" style="font-size:22px;letter-spacing:3px">{exch}</div><div class="dim" style="font-size:16px;letter-spacing:2px">THE JUDGES SO FAR</div></div></div>'''
    return side(True, "REYES", "CUBA · OUT-FIGHTER · YOU", "you", 104, 61, 19, 31, mine) + mid + side(False, "MARSH", "CLUB BELT HOLDER · HOLDS WHEN HURT", "him", 97, 48, 14, 22, lit)


def men(scale=1.0, y=250):
    """Both guard layers share one canvas (the men face each other in it); the pair is mirrored so YOU stand on the left, as in the game."""
    s = int(600 * scale)
    return f'<div class="abs" style="left:{960 - s // 2}px;top:{y}px;width:{s}px;height:{s}px;transform:scaleX(-1)"><img class="abs" src="{IMG}/layers/blue_guard_bob_blue_0.webp" style="left:0;top:0;width:{s}px"><img class="abs" src="{IMG}/layers/blue_guard_bob_red_0.webp" style="left:0;top:0;width:{s}px"></div>'


def slot(x, y, n, art=None, name="", st="", kind="card", extra=""):
    if kind == "q":
        return f'<div class="slot q" style="left:{x}px;top:{y}px"><div class="n">{n}</div><div class="big">?</div><div class="st" style="margin-top:-8px">{st}</div></div>'
    if kind == "empty":
        return f'<div class="slot empty" style="left:{x}px;top:{y}px"><div class="big">{n}</div></div>'
    if kind == "word":
        return f'<div class="slot" style="left:{x}px;top:{y}px;border-color:#ffd21f"><div class="n">{n}</div><div class="b gold" style="font-size:44px;text-align:center;line-height:1;padding-top:44px">{name}</div><div class="st" style="text-align:center;margin-top:6px">{st}</div></div>'
    return f'<div class="slot" style="left:{x}px;top:{y}px;{extra}"><div class="n">{n}</div><img src="{IMG}/cards/{art}.webp"><div class="nm">{name}</div><div class="st">{st}</div></div>'


def portrait(w, h, who="red", size=760):
    """A head-and-shoulders crop of our own guard picture (the man's head sits at 37% / 72% across, 26% down)."""
    fx = 0.37 if who == "red" else 0.72
    return f'<div style="height:{h}px;background:url({IMG}/layers/blue_guard_bob_{who}_0.webp) {int(w / 2 - fx * size)}px {int(h * 0.42 - 0.26 * size)}px/{size}px no-repeat #0b1020"></div>'


def cursor(x, y):
    return f'<svg class="abs" style="left:{x}px;top:{y}px" width="44" height="52" viewBox="0 0 22 26"><path d="M2 1 L2 20 L7 15.5 L10.5 24 L14 22.5 L10.5 14.5 L17 14.5 Z" fill="#fff" stroke="#111" stroke-width="1.6"/></svg>'


def hover(x, y, head, rows, foot):
    r = "".join(f'<div style="display:flex;justify-content:space-between;font-size:21px;line-height:1.45"><span class="dim">{a}</span><span class="b" style="font-size:26px">{b}</span></div>' for a, b in rows)
    return f'<div class="abs panel" style="left:{x}px;top:{y}px;width:330px;padding:12px 16px;background:#0b1020f2;border-color:#ffd21f"><div class="b gold" style="font-size:30px">{head}</div>{r}<div class="dim" style="font-size:18px;margin-top:6px;border-top:1px solid #25304f;padding-top:6px">{foot}</div></div>'


RANGE = '<div class="abs" style="left:{x}px;top:{y}px"><span class="tag grey">LONG</span> <span class="tag">MID</span> <span class="tag grey">CLOSE</span></div>'
ICONS = '<div class="abs" style="right:24px;top:180px;text-align:right"><span class="tag grey">HAND · H</span> <span class="tag grey">HISTORY</span> <span class="tag grey">SPEED 1x</span></div>'
VER = '<div class="abs dim" style="right:14px;bottom:6px;font-size:15px">mock-up S605</div>'


def hud_lead(name, layout):
    b = topbar(lit="head") + men(1.6 if layout == "A" else 1.0, 100 if layout == "A" else 190) + ICONS + (cursor(1090, 340) if layout == "A" else cursor(1040, 335))
    mine = [("jab", "JAB", "90% · dmg 3"), ("bjab", "BODY JAB", "88% · dmg 2")]
    if layout == "A":   # the strips side by side, each under its man
        y = 884
        b += f'<div class="abs" style="left:0;top:852px;width:1920px;height:228px;background:#0b1020f0;border-top:3px solid #25304f"></div>'
        b += f'<div class="abs b you" style="left:28px;top:856px;font-size:26px">YOUR TURN <span class="dim" style="font-family:Barlow;font-size:18px">click his head or body · the floor to step · yourself to guard</span></div>'
        b += f'<div class="abs b him" style="right:28px;top:856px;font-size:26px;text-align:right"><span class="dim" style="font-family:Barlow;font-size:18px">his answer comes after yours</span> MARSH</div>'
        for i in range(4):
            x = 28 + i * 206
            b += slot(x, y + 8, i + 1, *mine[i]) if i < 2 else slot(x, y + 8, i + 1, kind="empty")
            b += slot(1068 + i * 206, y + 8, i + 1, st="his answer" if i == 0 else "", kind="q") if i == 0 else slot(1068 + i * 206, y + 8, i + 1, kind="empty")
        b += f'<div class="abs" style="left:862px;top:890px;width:196px;text-align:center"><div class="btn" style="width:190px">GO</div><div style="margin-top:10px;font-size:18px" class="grn">3 stamina</div><div class="btn off" style="font-size:22px;width:190px;margin-top:8px;padding:4px">TAKE A BREATH</div></div>'
        b += RANGE.format(x=846, y=812)
        b += hover(40, 560, "HIS HEAD · SLOT 3", [("Cross", "80%"), ("damage", '<span class="red">5 - 9</span>'), ("crit", "12%"), ("stamina", '<span class="grn">2</span>')], "Click: add it. Click the slot after: every head punch with its numbers.")
    else:               # the classic board: his 4 over your 4, in the middle
        bx, by = 544, 700
        b += f'<div class="abs" style="left:{bx - 20}px;top:{by - 34}px;width:{4 * 206 + 30}px;height:414px;background:#0b1020e8;border:3px solid #25304f"></div>'
        b += f'<div class="abs b him" style="left:{bx}px;top:{by - 30}px;font-size:24px">MARSH <span class="dim" style="font-family:Barlow;font-size:17px">his answer comes after yours</span></div>'
        b += f'<div class="abs b you" style="left:{bx}px;top:{by + 172}px;font-size:24px">YOUR TURN <span class="dim" style="font-family:Barlow;font-size:17px">click his head or body · the floor · yourself</span></div>'
        for i in range(4):
            x = bx + i * 206
            b += slot(x, by, i + 1, st="his answer", kind="q") if i == 0 else slot(x, by, i + 1, kind="empty")
            b += slot(x, by + 200, i + 1, *mine[i]) if i < 2 else slot(x, by + 200, i + 1, kind="empty")
        b += f'<div class="abs" style="left:1400px;top:900px;text-align:center"><div class="btn" style="width:200px">GO</div><div style="margin-top:8px;font-size:18px" class="grn">3 stamina</div></div><div class="abs" style="left:1400px;top:1000px"><div class="btn off" style="font-size:22px;width:200px;padding:4px;text-align:center">TAKE A BREATH</div></div>'
        b += RANGE.format(x=1392, y=850)
        b += hover(170, 760, "HIS HEAD · SLOT 3", [("Cross", "80%"), ("damage", '<span class="red">5 - 9</span>'), ("crit", "12%"), ("stamina", '<span class="grn">2</span>')], "Click: add it. Click the slot after: every head punch with its numbers.")
    page(name, b + VER, bg="ring_bg_c.webp", shade=False)


def hud_answer():
    b = topbar(mine="head") + men(1.6, 100) + ICONS + cursor(755, 345)
    y = 884
    b += '<div class="abs" style="left:0;top:852px;width:1920px;height:228px;background:#0b1020f0;border-top:3px solid #25304f"></div>'
    b += '<div class="abs b you" style="left:28px;top:856px;font-size:26px">YOUR ANSWER <span class="dim" style="font-family:Barlow;font-size:18px">click your head or body to block · the floor behind you · him to trade</span></div>'
    b += '<div class="abs b him" style="right:28px;top:856px;font-size:26px;text-align:right"><span class="dim" style="font-family:Barlow;font-size:18px">you have seen this lead from Mid twice</span> MARSH LEADS</div>'
    b += slot(28, y + 8, 1, "blockhigh", "BLOCK HIGH", "stops 59% · 1 stamina", extra="border-color:#ffd21f")
    for i, (t, s) in enumerate([("SLIP", "27% · counter"), ("ROLL", "27% · counter"), ("CLINCH", "holds 64%"), ("TAKE IT", "free")]):
        b += f'<div class="abs panel" style="left:{240 + (i % 2) * 300}px;top:{y + 8 + (i // 2) * 90}px;width:288px;height:82px;padding:6px 14px"><div class="b" style="font-size:30px">{t}</div><div class="dim" style="font-size:18px;margin-top:-4px">{s}</div></div>'
    b += slot(1068, y + 8, 1, name="STEP", st="kind only", kind="word") + slot(1274, y + 8, 2, name="BODY PUNCH", st="kind + area", kind="word")
    b += slot(1480, y + 8, 3, st="not read yet", kind="q") + slot(1686, y + 8, 4, st="not read yet", kind="q")
    b += RANGE.format(x=846, y=812)
    b += '<div class="abs" style="left:870px;top:900px;width:180px;text-align:center"><div class="b gold" style="font-size:40px;line-height:1">ONE ANSWER</div><div class="dim" style="font-size:18px">covers his whole turn</div></div>'
    b += hover(40, 540, "YOUR HEAD · BLOCK HIGH", [("stops a head punch", "88%"), ("stops a body punch", "0%"), ("his next is a body punch", '<span class="red">likely</span>'), ("stamina", '<span class="grn">1</span>')], "The strip says BODY at slot 2: the low block fits what you have read.")
    page("hud_answer", b + VER, bg="ring_bg_c.webp", shade=False)


def head(title, sub, crumb):
    return f'<h1 class="title">{title}</h1><div class="sub">{sub}</div><div class="crumb">{crumb}</div>'


def new_fighter():
    b = head("NEW FIGHTER", "Pick who you take to the title. His school gives one card, one edge and one gap.", "REYES GYM &nbsp;·&nbsp; fighter 3")
    rows = [("Cuba", "an amateur school in Havana", "stiff", "STIFF JAB", "Step Back free twice a round", "Clinch costs +1"),
            ("USA", "a Philadelphia boxing gym", "check", "CHECK HOOK", "first two Rolls a round are free", "Step Back costs +1"),
            ("Japan", "a Tokyo university club", "bjab", "BODY CROSS", "two light punches score a weight more", "no Left Hook at the start"),
            ("Thailand", "a Bangkok fight camp", "bhook", "LEFT BODY HOOK", "tired at 2 stamina, not 3", "first Slip or Roll costs +1"),
            ("Russia", "a Caucasus wrestling school", "upper", "UPPERCUT", "+2 stamina at each round break", "no Cross at the start"),
            ("Brazil", "a jiu-jitsu academy", "clinch", "FRAME", "tired: the first clinch is free", "no Body Jab at the start")]
    for i, (c, s, art, card, edge, gap) in enumerate(rows):
        x = 60 + i * 302
        sel = "border-color:#ffd21f;border-width:4px;" if i == 0 else ""
        b += f'''<div class="card" style="left:{x}px;top:170px;width:286px;height:760px;{sel}"><img class="art" src="{IMG}/cards/{art}.webp">
<div style="padding:12px 18px 0">{flag(c, 64, 40)} <span class="b" style="font-size:44px;vertical-align:middle">&nbsp;{c.upper()}</span></div><div class="dim" style="padding:0 18px;font-size:18px">{s}</div>
<div class="facts" style="margin-top:14px"><div class="dim" style="font-size:17px;letter-spacing:2px">STARTS WITH</div><b class="gold">{card}</b>
<div class="dim" style="font-size:17px;letter-spacing:2px;margin-top:12px">EDGE</div><span class="grn">{edge}</span>
<div class="dim" style="font-size:17px;letter-spacing:2px;margin-top:12px">GAP</div><span class="red">{gap}</span>
<div class="dim" style="font-size:17px;letter-spacing:2px;margin-top:12px">HIS EYE</div>reads nobody yet</div>
<div class="foot">{'<span class="btn" style="font-size:28px">SIGN HIM</span>' if i == 0 else '<span class="tag grey">LOOK</span>'}</div></div>'''
    b += '<div class="abs dim" style="left:60px;top:960px;font-size:22px">5 basic cards for every fighter: Jab, Body Jab, Cross, Left Hook + the school card. More are trained on the road.</div>'
    page("menu_new_fighter", b + VER, bg="decks/boxing.webp")


def road():
    b = head("THE ROAD", "Four belts to the title, then defend it until 10 wins.", "REYES &nbsp;·&nbsp; 2 - 0 &nbsp;·&nbsp; rank 14 at the club")
    belts = [("CLUB BELT", "Danny Marsh", "THE HOLDER", "holds when hurt", "3 leads from Mid", "you have read 2 of 3", True),
             ("REGIONAL BELT", "Jordan Hale", "THE STORM", "leads, never waits", "5 leads from Close", "not seen yet", False),
             ("NATIONAL BELT", "Kofi Mensah", "THE LONG MAN", "keeps you at Long", "4 leads from Long", "not seen yet", False),
             ("THE TITLE", "Rafael Ortega", "THE SHELL", "blocks, then trades", "6 leads, hard to read", "not seen yet", False)]
    for i, (belt, who, nick, habit, mask, read, nxt) in enumerate(belts):
        x = 60 + i * 456
        b += f'''<div class="card" style="left:{x}px;top:190px;width:432px;height:560px;{"border-color:#ffd21f;border-width:4px" if nxt else ""}">
{portrait(432, 200, "blue" if i % 2 else "red")}
<div style="padding:10px 18px 0"><span class="tag{"" if nxt else " grey"}">{belt}</span></div><h3>{who}</h3><div class="b gold" style="padding:0 18px;font-size:26px">{nick}</div>
<div class="facts"><span class="dim">habit</span> &nbsp;{habit}<br><span class="dim">his mask</span> &nbsp;{mask}<br><span class="dim">your eye</span> &nbsp;<span class="{"grn" if nxt else "dim"}">{read}</span></div>
<div class="foot">{'<span class="dim">2 bouts away</span><span class="btn" style="font-size:28px">FIGHT WEEK</span>' if nxt else '<span class="dim">locked: win the belt before</span>'}</div></div>'''
    b += '<div class="abs panel" style="left:60px;top:790px;width:1800px;height:210px;padding:16px 24px"><div class="b" style="font-size:30px">THE LADDER TO DANNY MARSH</div><div style="display:flex;gap:14px;margin-top:10px">'
    for t, s, c in [("WON", "Tune-up · points", "grn"), ("WON", "Rung 16 · stoppage R3", "grn"), ("NEXT", "Rung 14 · even bout", "gold"), ("THEN", "Danny Marsh · the belt", "him"), ("", "", "dim")]:
        b += f'<div style="flex:1;background:#0b1020;padding:10px 16px;height:112px"><div class="b {c}" style="font-size:34px">{t}</div><div style="font-size:20px">{s}</div></div>' if t else ""
    b += '</div></div>'
    page("menu_road", b + VER, bg="ring_bg_c.webp")


def week():
    b = head("FIGHT WEEK", "Two days before the bell. One thing a day.", "v RUNG 14, an even bout &nbsp;·&nbsp; Danny Marsh after")
    days = [("PADS", "jab", "A new punch, or sharpen one you have", "pick 1 of 3", "Coach: Pads, tier 2", ""),
            ("TAPE", "guard", "Watch the next man's bouts", "his 2 usual leads open to KIND + AREA", "your eye on him: 0 of 3", "new"),
            ("STRENGTH", "bhook", "A stat step", "+1 of 3 offered", "potential left: 3", ""),
            ("REST", "takeit", "Heal before the bout", "head 90% → 100%", "the cut closes", "")]
    for i, (t, art, what, gives, foot, new) in enumerate(days):
        x = 60 + i * 340
        b += f'''<div class="card" style="left:{x}px;top:180px;width:322px;height:520px;{"border-color:#ffd21f;border-width:4px" if i == 1 else ""}"><img class="art" src="{IMG}/cards/{art}.webp">
<h3>{t} {'<span class="tag new" style="font-size:18px;vertical-align:middle">NEW</span>' if new else ''}</h3><div class="facts">{what}<br><b class="gold">{gives}</b><br><span class="dim">{foot}</span></div>
<div class="foot"><span class="dim">1 day</span><span class="btn" style="font-size:26px">{"TAKE IT" if i == 1 else "PICK"}</span></div></div>'''
    b += f'''<div class="card" style="left:1440px;top:180px;width:420px;height:820px">{portrait(420, 210)}
<div style="padding:10px 18px 0"><span class="tag">NEXT · SAT</span></div><h3>Luis Ferrer</h3><div class="facts"><span class="dim">rung 14 · pressure fighter · 5 - 3</span><br>earns <b class="gold">RANK 11</b><br><span class="dim">WHAT YOU HAVE READ OF HIM</span></div>
<div style="position:relative;height:190px;margin:8px 0 0 12px;transform:scale(.62);transform-origin:left top;width:840px">{slot(0, 0, 1, st="not read yet", kind="q")}{slot(206, 0, 2, st="not read yet", kind="q")}{slot(412, 0, 3, st="not read yet", kind="q")}</div>
<div class="facts" style="margin-top:-60px"><span class="dim">from Mid, his lead</span><br>Tape opens the first two.</div></div>'''
    b += '<div class="abs panel" style="left:60px;top:730px;width:1340px;height:270px;padding:16px 24px"><div class="b" style="font-size:30px">THE WEEK</div><div style="display:flex;gap:14px;margin-top:10px">'
    for d, t, c in [("THU", "day 1 · pick above", "gold"), ("FRI", "day 2", "dim"), ("SAT", "THE BOUT · Luis Ferrer", "him")]:
        b += f'<div style="flex:1;background:#0b1020;padding:12px 18px;height:150px"><div class="b {c}" style="font-size:44px">{d}</div><div style="font-size:22px">{t}</div></div>'
    b += '</div></div>'
    page("menu_week", b + VER, bg="corner/corner_scene.webp")


def pick():
    b = head("PADS · PICK ONE", "Each shows what it does to your next bout and to the belt holder.", "day 1 of 2 &nbsp;·&nbsp; v Luis Ferrer, then Danny Marsh")
    rows = [("NEW CARD", "bhook", "LEFT BODY HOOK", "a body punch at Close", "takes the wind out of a man who holds", "54% → 55%", "58% → 63%"),
            ("SHARPEN", "stiff", "STIFF JAB: PUSHING or STOPPING", "choose one half; the other is gone", "Pushing moves him back · Stopping meets his step in", "54% → 57%", "58% → 58%"),
            ("NEW CARD", "check", "CHECK HOOK", "a hook as he steps in", "answers a man who leads from Close", "54% → 58%", "58% → 59%")]
    for i, (kind, art, t, what, why, a, c) in enumerate(rows):
        x = 150 + i * 548
        b += f'''<div class="card" style="left:{x}px;top:180px;width:520px;height:740px;{"border-color:#ffd21f;border-width:4px" if i == 0 else ""}"><img class="art" src="{IMG}/cards/{art}.webp">
<div style="padding:12px 18px 0"><span class="tag{"" if kind == "NEW CARD" else " new"}">{kind}</span></div><h3>{t}</h3><div class="facts">{what}<br><span class="dim">{why}</span>
<div style="display:flex;gap:14px;margin-top:16px"><div style="flex:1;background:#0b1020;padding:8px 14px"><div class="dim" style="font-size:17px;letter-spacing:2px">v FERRER (NEXT)</div><b style="font-size:38px">{a}</b></div>
<div style="flex:1;background:#0b1020;padding:8px 14px"><div class="dim" style="font-size:17px;letter-spacing:2px">v MARSH (BELT)</div><b class="gold" style="font-size:38px">{c}</b></div></div></div>
<div class="foot"><span class="dim">{"goes in every bout" if kind == "NEW CARD" else "for good"}</span><span class="btn" style="font-size:30px">TAKE</span></div></div>'''
    b += '<div class="abs" style="left:150px;top:950px"><span class="btn off" style="font-size:26px">BANK IT: 4 to pick from, take 2, at the belt week</span></div>'
    page("menu_pick", b + VER, bg="corner/corner_scene.webp")


def fighter():
    b = head("MARCO REYES", f'{flag("Cuba", 48, 30)} &nbsp;Cuba · out-fighter · welterweight', "2 - 0 &nbsp;·&nbsp; rank 14 at the club &nbsp;·&nbsp; next: Sat")
    b += f'<div class="abs" style="left:40px;top:150px;width:520px;height:900px;background:url({IMG}/blue_corner.webp) center/cover"></div>'
    b += '<div class="abs b" style="left:600px;top:170px;font-size:32px">HIS CARDS <span class="dim" style="font-family:Barlow;font-size:19px">6 of 11 · every card he knows goes in the ring</span></div>'
    for i, (art, n, s, tag) in enumerate([("jab", "JAB", "90% · dmg 3", ""), ("bjab", "BODY JAB", "88% · dmg 2", ""), ("cross", "CROSS", "80% · dmg 5", ""), ("hook", "LEFT HOOK", "76% · dmg 6", ""), ("stiff", "STIFF JAB", "86% · pushes", "SCHOOL"), ("bhook", "BODY HOOK", "74% · dmg 6", "NEW")]):
        b += slot(600 + i * 206, 216, i + 1, art, n, s, extra="border-color:#3fd68a" if tag == "NEW" else "")
        if tag:
            b += f'<span class="tag {"new" if tag == "NEW" else ""} abs" style="left:{600 + i * 206 + 110}px;top:216px;font-size:17px">{tag}</span>'
    b += '<div class="abs panel" style="left:600px;top:420px;width:600px;height:330px;padding:14px 22px"><div class="b" style="font-size:32px">STATS</div>'
    for n, v, was in [("power", 6, 6), ("speed", 7, 7), ("timing", 7, 7), ("defence", 6, 6), ("chin", 6, 6), ("cardio", 8, 7)]:
        b += f'<div style="display:flex;align-items:center;gap:12px;margin-top:2px"><span style="width:110px">{n}</span><div class="bar" style="flex:1"><i style="width:{v * 10}%;background:{"#3fd68a" if v > was else "#4c9bff"}"></i></div><span class="b" style="font-size:28px;width:90px;text-align:right">{f"{was} → {v}" if v > was else v}</span></div>'
    b += '<div class="dim" style="margin-top:10px;font-size:18px">potential left: 2 steps</div></div>'
    b += '<div class="abs panel" style="left:1224px;top:420px;width:640px;height:330px;padding:14px 22px"><div class="b" style="font-size:32px">TRAITS <span class="dim" style="font-family:Barlow;font-size:19px">0 of 4 · one from each belt</span></div><div style="display:flex;gap:12px;margin-top:14px">'
    for t in ["CLUB BELT", "REGIONAL", "NATIONAL", "THE TITLE"]:
        b += f'<div style="flex:1;height:200px;border:2px dashed #34426d;text-align:center;padding-top:70px" class="dim"><div class="b" style="font-size:24px">{t}</div>empty</div>'
    b += '</div></div>'
    b += '<div class="abs panel" style="left:600px;top:774px;width:1264px;height:240px;padding:14px 22px"><div class="b" style="font-size:32px">HIS EYE <span class="tag new" style="font-size:18px;vertical-align:middle">NEW</span> <span class="dim" style="font-family:Barlow;font-size:19px">how fast he reads a man · how hard he is to read</span></div><div style="display:flex;gap:14px;margin-top:10px">'
    for t, v, s in [("EYE", "1", "a slot opens one sighting sooner"), ("TAPE ON FERRER", "0 of 3", "a tape day opens his two usual leads"), ("HIS OWN MASK", "3 leads from Mid", "a man with few leads is read by round 2")]:
        b += f'<div style="flex:1;background:#0b1020;padding:10px 16px;height:140px"><div class="dim" style="font-size:17px;letter-spacing:2px">{t}</div><div class="b gold" style="font-size:40px">{v}</div><div style="font-size:19px">{s}</div></div>'
    b += '</div></div>'
    page("menu_fighter", b + VER)


def next_fight():
    b = head("THE NEXT FIGHT", "Pick the bout. A harder man earns more rank.", "REYES &nbsp;·&nbsp; 2 - 0 &nbsp;·&nbsp; rank 14")
    rows = [("SAFE", "Tom Bailey", "rung 17 · counter puncher · 2 - 4", "61%", "RANK 13", "a date spent, no step up", "grn"),
            ("EVEN", "Luis Ferrer", "rung 14 · pressure fighter · 5 - 3", "54%", "RANK 11", "the straight road", "gold"),
            ("DANGEROUS", "Sam Okoro", "rung 11 · out-fighter · 7 - 1", "47%", "RANK 8", "win it: a third day in fight week", "red")]
    for i, (k, who, line, pct, rank, note, c) in enumerate(rows):
        x = 150 + i * 548
        b += f'''<div class="card" style="left:{x}px;top:180px;width:520px;height:760px;{"border-color:#ffd21f;border-width:4px" if i == 1 else ""}">{portrait(520, 300, "blue" if i == 1 else "red", 900)}
<div style="padding:12px 18px 0"><span class="b {c}" style="font-size:34px">{k}</span></div><h3 style="padding-top:0">{who}</h3><div class="facts"><span class="dim">{line}</span>
<div style="display:flex;gap:14px;margin-top:14px"><div style="flex:1;background:#0b1020;padding:8px 14px"><div class="dim" style="font-size:17px;letter-spacing:2px">YOUR CHANCE</div><b style="font-size:44px">{pct}</b></div>
<div style="flex:1;background:#0b1020;padding:8px 14px"><div class="dim" style="font-size:17px;letter-spacing:2px">A WIN EARNS</div><b class="gold" style="font-size:44px">{rank}</b></div></div><div style="margin-top:12px">{note}</div></div>
<div class="foot"><span class="dim">in 1 week · no camp</span><span class="btn" style="font-size:30px">BOOK IT</span></div></div>'''
    page("menu_next_fight", b + VER, bg="ring_bg_c.webp")


def after():
    b = head("REYES WINS · POINTS 29 - 28", "v Luis Ferrer · 3 rounds", "the club ladder")
    b += f'<div class="abs" style="left:60px;top:170px;width:700px;height:560px;background:url({IMG}/blue_corner.webp) center 20%/cover;border:2px solid #2c3a63"></div>'
    b += '''<div class="card" style="left:790px;top:170px;width:520px;height:270px"><div class="facts" style="padding-top:14px"><div class="dim" style="font-size:17px;letter-spacing:2px">RANK EARNED</div>
<div class="b" style="font-size:96px;line-height:1"><span class="dim">14</span> → <span class="gold">11</span></div><div class="bar" style="margin-top:8px"><i style="width:62%;background:#ffd21f"></i></div><div style="margin-top:8px">2 bouts from the club belt</div></div></div>'''
    b += '''<div class="card" style="left:1340px;top:170px;width:520px;height:270px"><div class="facts" style="padding-top:14px"><div class="dim" style="font-size:17px;letter-spacing:2px">RECORD</div><div class="b" style="font-size:96px;line-height:1">2 - 0 → <span class="grn">3 - 0</span></div><div style="margin-top:18px">head <span class="red">88%</span> &nbsp; body 100% &nbsp; <span class="dim">rest heals it</span></div></div></div>'''
    b += '<div class="card" style="left:790px;top:460px;width:1070px;height:270px"><div class="facts" style="padding-top:12px"><div class="dim" style="font-size:17px;letter-spacing:2px">WHAT LANDED</div></div>'
    for i, (art, n, s) in enumerate([("stiff", "STIFF JAB", "9 of 21"), ("bhook", "BODY HOOK", "6 of 9"), ("cross", "CROSS", "4 of 12"), ("hook", "LEFT HOOK", "never in range")]):
        b += f'<div style="position:absolute;left:{18 + i * 262}px;top:52px;transform:scale(.95);transform-origin:left top">{slot(0, 0, i + 1, art, n, s)}</div>'
    b += '</div>'
    b += '<div class="card" style="left:60px;top:750px;width:1250px;height:260px"><div class="facts" style="padding-top:12px"><div class="dim" style="font-size:17px;letter-spacing:2px">WHAT YOU READ OF HIM · his lead from Mid</div></div><div style="position:absolute;left:18px;top:52px;transform:scale(.95);transform-origin:left top;width:1300px">'
    b += slot(0, 0, 1, "jab", "JAB", "named in round 2") + slot(206, 0, 2, name="BODY PUNCH", st="kind + area", kind="word") + slot(412, 0, 3, name="ATTACK", st="kind only", kind="word") + slot(618, 0, 4, st="never read", kind="q")
    b += '</div><div class="abs" style="left:900px;top:70px;width:320px;font-size:21px">You blocked the right area <b class="b gold" style="font-size:30px">11 of 19</b> times once his slots opened, 3 of 9 before.</div></div>'
    b += '<div class="abs" style="left:1340px;top:780px;width:520px;text-align:center"><div class="btn" style="font-size:40px;width:480px">THE NEXT FIGHT</div><div class="dim" style="margin-top:14px">or see Reyes: a new card is waiting</div></div>'
    page("menu_after_bout", b + VER, bg="ring_bg_c.webp")


def belt():
    b = head("BELT NIGHT · THE CLUB BELT", "Reyes beat Danny Marsh. One trait, for good.", "trait 1 of 4")
    rows = [("BODY TAX", "bhook", "every body punch that lands costs him 1 stamina more", "best v men who hold or press", "v HALE +6"),
            ("LIGHT FEET", "back", "your first step each exchange is free", "best v men who chase", "v HALE +3"),
            ("SECOND WIND", "takeit", "once a bout, at 3 stamina: +8", "best in long bouts", "v HALE +4")]
    for i, (t, art, what, best, num) in enumerate(rows):
        x = 150 + i * 548
        b += f'''<div class="card" style="left:{x}px;top:190px;width:520px;height:700px;{"border-color:#ffd21f;border-width:4px" if i == 0 else ""}"><img class="art" src="{IMG}/cards/{art}.webp"><h3 class="gold">{t}</h3>
<div class="facts">{what}<br><span class="dim">{best}</span><div style="background:#0b1020;padding:8px 14px;margin-top:16px;width:230px"><div class="dim" style="font-size:17px;letter-spacing:2px">THE NEXT BELT</div><b style="font-size:40px">{num}</b></div></div>
<div class="foot"><span class="dim">for good</span><span class="btn" style="font-size:30px">TAKE</span></div></div>'''
    page("menu_belt_night", b + VER, bg="corner/corner_scene.webp")


def gym():
    b = head("THE GYM", "What your fighters leave behind. The next one starts from here.", "Reyes retired: the Title, 10 wins")
    rows = [("COACHES", "commdesk.webp", [("Pads", "tier 2"), ("Defence", "tier 1"), ("Strength", "tier 1")], "6 points to spend", "RAISE A COACH"),
            ("THE WALL", "ring_bg_c.webp", [("Marco Reyes", "the Title, 10 - 2"), ("Legacy card", "Reyes Stop (a Stiff Jab)"), ("Cuba", "kit 2 open")], "1 legacy card in the Pads pool", "SEE THE WALL"),
            ("NEW FIGHTER", "decks/boxing.webp", [("Schools open", "6"), ("Kits", "Cuba 2, the rest 1"), ("He starts with", "the legacy card offered once")], "the road starts again", "SIGN ONE")]
    for i, (t, art, facts, foot, btn) in enumerate(rows):
        x = 150 + i * 548
        f = "<br>".join(f'<span class="dim">{a}</span> &nbsp;<b>{v}</b>' for a, v in facts)
        b += f'''<div class="card" style="left:{x}px;top:190px;width:520px;height:700px;{"border-color:#ffd21f;border-width:4px" if i == 2 else ""}"><div style="height:290px;background:url({IMG}/{art}) center/cover"></div><h3>{t}</h3><div class="facts">{f}</div>
<div class="foot"><span class="dim">{foot}</span><span class="btn" style="font-size:28px">{btn}</span></div></div>'''
    page("menu_gym", b + VER)


if __name__ == "__main__":
    hud_lead("hud_lead_a", "A"); hud_lead("hud_lead_b", "B"); hud_answer()
    new_fighter(); road(); week(); pick(); fighter(); next_fight(); after(); belt(); gym()
    print("FORMAT605 pages:", ", ".join(sorted(p.name for p in HERE.glob("*.html"))))
