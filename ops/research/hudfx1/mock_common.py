"""HUDFX1 mock-up maker (S596): three art directions x three frames, 1920x1080 HTML -> PNG via tools/render_mockup.py.
Design only. Our own assets: ring_bg, our rig frames (assets/fight4/men), look-B card paintings (CARDART3) and today's card pictures."""
import pathlib, sys
ROOT = pathlib.Path(r"E:/FightCamp/Lean")
OUT = ROOT / "ops/previews/s596_hudfx/mock"
OUT.mkdir(parents=True, exist_ok=True)
U = lambda p: (ROOT / p).as_uri()
RING = U("assets/fight4/ring_bg.webp")
MEN = lambda n: U("assets/fight4/men/" + n + ".webp")
NEW = {"jab": U("ops/previews/s596_cardart3/art/jab.webp"), "feint": U("ops/previews/s596_cardart3/art/feint.webp"),
       "guard": U("ops/previews/s596_cardart3/art/guard.webp")}
OLD = lambda k: U("assets/fight4/cards/" + k + ".webp")
FAM = {"punch": "#ff7a45", "trick": "#b48cff", "defence": "#5fa8ff", "move": "#5fe08e"}

# today's hand from Long (fight4_a_lead still): name, art, family, cost, hit, dmg, crit, line, out_of_reach
HAND = [("Jab", NEW["jab"], "punch", 1, "90%", "3", "17%", "next punch crit +10", False),
        ("Body Jab", OLD("bjab"), "punch", 1, "90%", "2", "27%", "combo: crit +10", False),
        ("Cross", OLD("cross"), "punch", 2, "80%", "5", "32%", "combo: crit +10", False),
        ("Left Hook", OLD("hook"), "punch", 2, "76%", "7", "27%", "too far from Long", True),
        ("Stiff Jab", OLD("stiff"), "punch", 1, "86%", "3", "17%", "pushes him back", False),
        ("Check Hook", OLD("check"), "punch", 2, "76%", "6", "27%", "too far from Long", True),
        ("Feint", NEW["feint"], "trick", 1, "-15%", "", "", "his slip / roll, if he bites", False),
        ("Guard", NEW["guard"], "defence", 1, "78%", "", "", "stops his Trade", False)]

BASE_CSS = """*{box-sizing:border-box;margin:0;padding:0}html,body{width:1920px;height:1080px;overflow:hidden;background:#05070c;color:#fff;
font-family:Bahnschrift,'Segoe UI',sans-serif}.abs{position:absolute}.ring{position:absolute;overflow:hidden}
.ring .bg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
.men{position:absolute;transform-origin:50% 50%;image-rendering:auto}
.men img{width:100%;height:100%;transform:scaleX(-1)}
.card{position:absolute;border-radius:10px;overflow:hidden;background:#111;box-shadow:0 6px 14px #000a}
.card .art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.card .old{object-fit:cover;object-position:50% 40%}
.card .shade{position:absolute;left:0;right:0;bottom:0;height:52%;background:linear-gradient(#0000,#000d 55%,#000f)}
.card .frame{position:absolute;inset:0;border-radius:10px;border:3px solid var(--f);box-shadow:inset 0 0 0 1px #0008,inset 0 0 18px #0009}
.card .gem{position:absolute;left:6px;top:6px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0,#f2b81f 45%,#8a5a00);
 color:#2a1800;font-weight:700;font-size:20px;text-align:center;line-height:34px;box-shadow:0 2px 4px #000c}
.card .hit{position:absolute;right:6px;top:6px;padding:2px 6px;border-radius:6px;background:#000c;border:2px solid var(--f);text-align:center;line-height:1}
.card .hit i{display:block;font-style:normal;font-size:11px;color:#cfd6e6;letter-spacing:.5px;margin-top:2px}.card .hit b{font-size:21px}
.card .nm{position:absolute;left:0;right:0;bottom:56px;text-align:center;font-size:19px;font-weight:700;text-shadow:0 2px 3px #000}
.card .bl,.card .br{position:absolute;bottom:20px;line-height:1}.card .bl{left:8px}.card .br{right:8px;text-align:right}
.card .bl i,.card .br i{display:block;font-style:normal;font-size:11.5px;color:#cfd6e6;letter-spacing:.5px}.card .bl b,.card .br b{font-size:19px}
.card .ln{position:absolute;left:0;right:0;bottom:4px;text-align:center;font-size:12.5px;color:#d7deeb}
.card.dim .art{filter:grayscale(1) brightness(.45)}.card.dim .nm,.card.dim .bl,.card.dim .br,.card.dim .hit{opacity:.5}.card.dim .ln{color:#ff9d7a}
.card.sel{box-shadow:0 0 0 3px #ffd34d,0 0 24px #ffd34d88,0 10px 18px #000a}
.pick{position:absolute;left:6px;top:46px;width:28px;height:28px;border-radius:50%;background:#ffd34d;color:#201500;font-weight:700;font-size:17px;text-align:center;line-height:28px;box-shadow:0 2px 6px #000c}
"""

def men(name, left, top, scale, extra=""):
    s = 480 * scale
    return '<div class="men" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx;%s"><img src="%s"></div>' % (left, top, s, s, extra, MEN(name))

def ring(left, top, w, h, man="blue_guard_0", mscale=2.0, mtop=None, zoom=1.0, extra_inside=""):
    # the men stand centred; feet ~ 72% down the ring area when it is 800 tall
    s = 480 * mscale
    mt = mtop if mtop is not None else int(h * 0.90 - 360 * mscale)
    ml = int(w / 2 - s / 2)
    inner = '<img class="bg" src="%s">%s%s' % (RING, men(man, ml, mt, mscale), extra_inside)
    zs = "transform:scale(%.3f);transform-origin:%s;" % (zoom, "58% 30%") if zoom != 1.0 else ""
    return ('<div class="ring" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx"><div style="position:absolute;inset:0;%s">%s</div></div>'
            % (left, top, w, h, zs, inner)), (left + ml, top + mt, mscale)

def card(c, x, y, w=152, h=218, sel=None, extra_cls="", rot=0):
    name, art, fam, cost, hit, dmg, crit, line, far = c
    cls = "card" + (" dim" if far else "") + (" sel" if sel else "") + (" " + extra_cls if extra_cls else "")
    old = "" if art in NEW.values() else " old"
    hitlab = "HIT" if fam == "punch" else ("HIS SLIP" if fam == "trick" else "STOPS")
    body = '<img class="art%s" src="%s"><div class="shade"></div><div class="frame"></div>' % (old, art)
    body += '<div class="gem">%d</div><div class="hit"><i>%s</i><b>%s</b></div><div class="nm">%s</div>' % (cost, hitlab, hit, name)
    if dmg:
        body += '<div class="bl"><i>DAMAGE</i><b>%s</b></div><div class="br"><i>CRIT</i><b>%s</b></div>' % (dmg, crit)
    body += '<div class="ln">%s</div>' % line
    if sel:
        body += '<div class="pick">%d</div>' % sel
    r = "transform:rotate(%.1fdeg);" % rot if rot else ""
    return '<div class="%s" style="--f:%s;left:%dpx;top:%dpx;width:%dpx;height:%dpx;%s">%s</div>' % (cls, FAM[fam], x, y, w, h, r, body)

def holo(col, head, headmax, body, bodymax, w=150, hurt_head=False, chunk_head=0, flash=False, glow=True, numcol="#fff"):
    """The holo fighter: a see-through figure, HEAD number on the head, BODY number on the body (Q-S294-367).
    The zone fill rises from the bottom with what is left; a white chunk holds what the last hit took."""
    h = w * 1.45
    hp = head / headmax; bp = body / bodymax; cp = (head + chunk_head) / headmax
    hc = "#ff4d4d" if hurt_head else col
    def zone_fill(cx, frac, top, bottom, color, op=".85"):
        y = bottom - (bottom - top) * frac
        return ('<rect x="0" y="%.1f" width="120" height="%.1f" fill="%s" opacity="%s"/>' % (y, bottom - y, color, op)
                + '<rect x="0" y="%.1f" width="120" height="1.6" fill="#fff" opacity=".9"/>' % y)
    svg = ['<svg viewBox="0 0 120 174" width="%d" height="%d" style="overflow:visible">' % (w, h)]
    svg.append('<defs><clipPath id="hd%s"><circle cx="60" cy="34" r="27"/></clipPath><clipPath id="bd%s"><path d="M24 72 Q60 60 96 72 L90 150 Q60 158 30 150 Z"/></clipPath>'
               '<filter id="gl%s"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' % ((col[1:],) * 3))
    # chunk (white) then remaining fill
    svg.append('<g clip-path="url(#hd%s)"><rect x="0" y="0" width="120" height="80" fill="#05070c" opacity=".7"/>%s%s</g>' % (
        col[1:], zone_fill(60, cp, 7, 61, "#ffffff", ".95") if chunk_head else "", zone_fill(60, hp, 7, 61, hc)))
    svg.append('<g clip-path="url(#bd%s)"><rect x="0" y="60" width="120" height="100" fill="#05070c" opacity=".7"/>%s</g>' % (col[1:], zone_fill(60, bp, 62, 156, col)))
    st = 'stroke="%s" stroke-width="2.2" fill="none"%s' % ("#fff" if flash else col, ' filter="url(#gl%s)"' % col[1:] if glow else "")
    svg.append('<circle cx="60" cy="34" r="27" %s/>' % st.replace(col, hc) if hurt_head and not flash else '<circle cx="60" cy="34" r="27" %s/>' % st)
    svg.append('<path d="M24 72 Q60 60 96 72 L90 150 Q60 158 30 150 Z" %s/>' % st)
    svg.append('<path d="M24 74 L10 118 L16 140 M96 74 L110 118 L104 140" %s opacity=".55"/>' % st)
    svg.append('<path d="M50 62 L50 66 M70 62 L70 66" %s/>' % st)
    svg.append('</svg>')
    hs = int(w * 0.215)
    sh = "text-shadow:0 0 6px #000,0 0 3px #000,0 1px 2px #000"
    nums = ('<div class="abs" style="left:0;width:%dpx;top:%dpx;text-align:center;font-weight:700;font-size:%dpx;line-height:1;color:%s;%s">%d<div style="font-size:%dpx;font-weight:400;opacity:.85">/%d</div></div>'
            % (w, int(h * 0.09), hs, numcol, sh, head, max(11, int(hs * 0.42)), headmax))
    nums += ('<div class="abs" style="left:0;width:%dpx;top:%dpx;text-align:center;font-weight:700;font-size:%dpx;line-height:1;color:%s;%s">%d<div style="font-size:%dpx;font-weight:400;opacity:.85">/%d</div></div>'
             % (w, int(h * 0.50), int(hs * 1.05), numcol, sh, body, max(11, int(hs * 0.42)), bodymax))
    return '<div class="abs" style="width:%dpx;height:%dpx">%s%s</div>' % (w, h, "".join(svg), nums)

def page(name, css, body):
    html = "<!doctype html><html><head><meta charset='utf-8'><style>" + BASE_CSS + css + "</style></head><body>" + body + "</body></html>"
    p = OUT / (name + ".html")
    p.write_text(html, encoding="utf-8")
    return p

def spark(x, y, size, core="#fff", ring_col="#ffd34d", rays=True, embers=True):
    """Hit layer at the contact point: flash core, ray burst, a ring wave, embers."""
    s = size
    out = '<div class="abs" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx;mix-blend-mode:screen;pointer-events:none">' % (x - s // 2, y - s // 2, s, s)
    out += '<div class="abs" style="inset:0;border-radius:50%%;background:radial-gradient(circle,%s 0,%s 10%%,%scc 22%%,%s55 38%%,#0000 62%%)"></div>' % (core, core, ring_col, ring_col)
    if rays:
        out += ('<div class="abs" style="inset:-12%%;border-radius:50%%;background:repeating-conic-gradient(from 8deg,%saa 0 3deg,#0000 3deg 17deg,%s66 17deg 19deg,#0000 19deg 31deg);'
                '-webkit-mask:radial-gradient(circle,#000 0,#000 18%%,#0000 60%%);mask:radial-gradient(circle,#000 0,#000 18%%,#0000 60%%)"></div>' % (ring_col, core))
    out += '<div class="abs" style="inset:14%%;border-radius:50%%;border:%dpx solid %s99;filter:blur(1px)"></div>' % (max(2, s // 60), ring_col)
    if embers:
        import math, random
        rnd = random.Random(7)
        for i in range(18):
            a = rnd.uniform(0, 6.283); r = rnd.uniform(0.28, 0.62) * s; d = rnd.uniform(3, 7)
            out += '<div class="abs" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:50%%;background:%s;box-shadow:0 0 8px %s"></div>' % (
                s / 2 + math.cos(a) * r, s / 2 + math.sin(a) * r, d, d, ring_col, ring_col)
    return out + "</div>"
