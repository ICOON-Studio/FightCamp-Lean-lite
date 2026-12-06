# CLICKMOCK1 (S602): the click-the-men fight screen, drawn at 1920x1080 per ops/research/RINGCLICK_SCOPE_S601.md.
# Writes A (hand hidden behind an icon) and B (hand open), then: python tools/render_mockup.py <both html>.
import pathlib

HERE = pathlib.Path(__file__).parent
IMG = "../../../proto/twohands/img"

CSS = """
*{box-sizing:border-box;margin:0;padding:0}
body{width:1920px;height:1080px;overflow:hidden;background:#0d0f14;font-family:'Segoe UI',Arial,sans-serif;color:#e9ecf2}
.stage{position:absolute;left:0;top:0;width:1920px;height:800px;background:url(IMG/ring_bg_c.webp) center 62%/cover}
.men{position:absolute;left:444px;top:-6px;width:1032px;height:1032px;background:url(IMG/guard.webp) 0 0/1032px 1032px}
.lit{position:absolute;left:444px;top:-6px;width:1032px;height:1032px;background:url(IMG/guard.webp) 0 0/1032px 1032px;
  clip-path:circle(50px at 757px 236px);filter:brightness(1.45) saturate(1.15)}
.cursor{position:absolute;left:1222px;top:232px;width:34px;height:40px}
/* top panels: nothing near the fighters */
.panel{position:absolute;top:18px;width:560px;height:92px;background:rgba(10,12,18,.82);border:1px solid #2a2f3a;border-radius:10px;padding:12px 16px}
.panel.me{left:18px}.panel.him{right:18px;text-align:right}
.name{font-size:22px;font-weight:700}.name small{font-size:15px;font-weight:400;color:#9aa3b2;margin:0 8px}
.bars{display:flex;gap:10px;margin-top:10px}.him .bars{flex-direction:row-reverse}
.bar{flex:1;height:18px;background:#1d222c;border-radius:4px;position:relative;overflow:hidden}
.bar i{position:absolute;top:0;bottom:0;left:0;border-radius:4px}
.him .bar i{left:auto;right:0}
.bar b{position:absolute;top:0;left:8px;font-size:13px;line-height:18px;font-weight:700;color:#0d0f14}
.him .bar b{left:auto;right:8px}
.st i{background:#3fbf6a}.dm i{background:#d8453b}
.round{position:absolute;top:18px;left:50%;transform:translateX(-50%);width:300px;height:92px;background:rgba(10,12,18,.82);
  border:1px solid #2a2f3a;border-radius:10px;text-align:center;padding-top:10px}
.round .r{font-size:15px;color:#9aa3b2;letter-spacing:.08em}.round .s{font-size:34px;font-weight:800;margin-top:2px}
.round .s em{font-style:normal;color:#9aa3b2;font-size:22px;margin:0 10px}
.cams{position:absolute;top:126px;right:18px;display:flex;gap:6px}
.cam{width:54px;height:40px;background:rgba(10,12,18,.82);border:1px solid #2a2f3a;border-radius:8px;display:flex;align-items:center;justify-content:center}
.cam.on{border-color:#e9ecf2;background:#1d222c}
.cam svg{width:30px;height:22px;stroke:#e9ecf2;fill:none;stroke-width:2}
/* ring map */
.map{position:absolute;right:18px;top:530px;width:250px;height:250px;background:rgba(10,12,18,.86);border:1px solid #2a2f3a;border-radius:10px;padding:14px}
.map svg{width:222px;height:222px}
.maplab{position:absolute;right:18px;top:500px;width:250px;font-size:14px;color:#9aa3b2;text-align:center}
/* bottom: the strip */
.bottom{position:absolute;left:0;top:800px;width:1920px;height:280px;background:linear-gradient(#11141b,#0b0d12);border-top:1px solid #2a2f3a}
.time{position:absolute;left:300px;top:22px;width:1080px;height:26px}
.time .lab{position:absolute;left:-104px;top:2px;font-size:16px;font-weight:700;color:#9aa3b2;width:96px;text-align:right}
.seg{position:absolute;top:0;height:26px;border-radius:4px;font-size:13px;font-weight:700;line-height:26px;text-align:center;color:#0d0f14}
.slots{position:absolute;left:300px;top:62px;display:flex;gap:14px}
.slot{width:258px;height:190px;background:#171b24;border:2px solid #2f3542;border-radius:12px;position:relative;padding:10px 12px 0 108px}
.slot .n{position:absolute;left:10px;top:8px;font-size:14px;font-weight:800;color:#9aa3b2}
.slot .art{position:absolute;left:10px;top:30px;width:88px;height:120px;border-radius:8px;background:#0d0f14 center/cover}
.slot .t{font-size:20px;font-weight:800;margin-top:14px}
.slot .big{font-size:34px;font-weight:800;margin-top:6px;line-height:1}
.slot .big span{font-size:16px;color:#9aa3b2;font-weight:600;margin-left:4px}
.slot .dmg{font-size:18px;font-weight:700;color:#e06a60;margin-top:6px}
.slot.auto{border-style:dashed;border-color:#7c8698}
.slot.sel{border-color:#e9ecf2}
.slot.empty{padding-left:12px;display:flex;align-items:center;justify-content:center;color:#5b6374;font-size:17px;text-align:center}
.sweet{position:absolute;left:10px;right:12px;bottom:12px;height:10px;background:#252b36;border-radius:5px}
.sweet i{position:absolute;top:0;bottom:0;border-radius:5px;background:#5c6b85}
.sweet u{position:absolute;top:-4px;width:4px;height:18px;background:#e9ecf2;border-radius:2px}
.pick{position:absolute;left:18px;top:470px;width:600px;background:#171b24;border:2px solid #e9ecf2;border-radius:12px;padding:8px}
.opt{display:flex;align-items:center;height:42px;padding:0 10px;border-radius:8px;font-size:17px}
.opt.on{background:#252b36}
.opt .nm{width:190px;font-weight:700}.opt .p{width:90px;font-weight:800;font-size:20px}.opt .d{width:80px;color:#e06a60;font-weight:700}
.opt .w{color:#9aa3b2;font-size:14px}
.opt.off{color:#5b6374}.opt.off .d{color:#5b6374}
.side{position:absolute;left:1442px;top:62px;width:190px}
.btn{height:56px;background:#171b24;border:2px solid #2f3542;border-radius:10px;margin-bottom:11px;font-size:18px;font-weight:700;display:flex;align-items:center;justify-content:center}
.go{position:absolute;left:1650px;top:62px;width:252px;height:190px;background:#e9ecf2;color:#0d0f14;border-radius:12px;font-size:30px;font-weight:900;
  display:flex;flex-direction:column;align-items:center;justify-content:center;letter-spacing:.04em}
.go small{font-size:15px;font-weight:600;letter-spacing:0;margin-top:6px;color:#3a404c}
.hand{position:absolute;left:24px;top:62px;width:250px;height:190px;background:#171b24;border:2px solid #2f3542;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.hand .ic{position:relative;width:90px;height:96px}
.hand .ic i{position:absolute;width:56px;height:80px;border-radius:7px;background:#2f3542;border:2px solid #7c8698}
.hand .k{font-size:17px;font-weight:700;margin-top:8px;color:#9aa3b2}
.hand .k b{color:#e9ecf2;font-size:22px}
.fan{position:absolute;left:18px;top:560px;width:690px;height:230px;display:flex;gap:6px;align-items:flex-end}
.card{width:93px;height:150px;border-radius:10px;background:#171b24 center 30%/cover;border:2px solid #2f3542;position:relative}
.card b{position:absolute;left:0;right:0;bottom:0;background:rgba(10,12,18,.9);font-size:12px;padding:6px 8px;border-radius:0 0 8px 8px}
.card b em{font-style:normal;float:right;font-weight:800}
.card.used{opacity:.35}
.note{position:absolute;left:18px;top:126px;font-size:14px;color:#9aa3b2;background:rgba(10,12,18,.82);border:1px solid #2a2f3a;border-radius:8px;padding:6px 10px}
""".replace("IMG", IMG)

CURSOR = """<svg class="cursor" viewBox="0 0 34 40"><path d="M11 2v22l-5-5-4 4 11 14h16l3-15c0-3-2-4-4-4h-3v-3c0-2-2-3-4-3h-2v-2c0-2-2-3-4-3s-4 1-4 3z"
 fill="#fff" stroke="#0d0f14" stroke-width="2"/></svg>"""

CAMS = """<div class="cams">
<div class="cam on" title="Side"><svg viewBox="0 0 30 22"><rect x="2" y="5" width="18" height="12" rx="2"/><path d="M20 9l7-4v12l-7-4"/></svg></div>
<div class="cam" title="Over your shoulder"><svg viewBox="0 0 30 22"><circle cx="9" cy="8" r="4"/><path d="M2 21c1-5 4-7 7-7s6 2 7 7M19 11l8-5v10z"/></svg></div>
<div class="cam" title="From above"><svg viewBox="0 0 30 22"><rect x="5" y="2" width="20" height="18" rx="1"/><circle cx="12" cy="11" r="2"/><circle cx="19" cy="11" r="2"/></svg></div>
</div>"""

# ring map: 18 ft ring (5.5 m) drawn 222 px -> 40.4 px a metre; you at (2.3,3.1), him at (3.6,2.6)
MAP = """<div class="maplab">RING &middot; 1.4 m apart</div><div class="map"><svg viewBox="0 0 222 222">
<rect x="1" y="1" width="220" height="220" fill="#1a1f28" stroke="#4a5160" stroke-width="2"/>
<rect x="1" y="1" width="12" height="12" fill="#c8453b"/><rect x="209" y="209" width="12" height="12" fill="#3b6fd8"/>
<rect x="209" y="1" width="12" height="12" fill="#e9ecf2"/><rect x="1" y="209" width="12" height="12" fill="#e9ecf2"/>
<circle cx="145" cy="105" r="62" fill="none" stroke="#5c6b85" stroke-width="16" opacity=".55"/>
<line x1="93" y1="125" x2="145" y2="105" stroke="#9aa3b2" stroke-width="1.5" stroke-dasharray="4 4"/>
<circle cx="93" cy="125" r="11" fill="#d8453b"/><path d="M93 125l14-5" stroke="#fff" stroke-width="3"/>
<circle cx="145" cy="105" r="11" fill="#3b6fd8"/><path d="M145 105l-14 5" stroke="#fff" stroke-width="3"/>
<circle cx="78" cy="131" r="8" fill="none" stroke="#e9ecf2" stroke-width="2" stroke-dasharray="3 3"/>
</svg></div>"""


def slot(n, title, pct, dmg, art, sweet, mark, cls=""):
    return (f'<div class="slot {cls}"><div class="n">{n}</div><div class="art" style="background-image:url({IMG}/cards_b/{art}.webp)"></div>'
            f'<div class="t">{title}</div><div class="big">{pct}<span>%</span></div><div class="dmg">{dmg}</div>'
            f'<div class="sweet"><i style="left:{sweet[0]}%;width:{sweet[1]}%"></i><u style="left:{mark}%"></u></div></div>')


def page(hand_open: bool) -> str:
    slots = (slot(1, "Jab", 78, "6 damage", "jab", (8, 34), 26, "")
             + slot(2, "Cross", 64, "11 damage", "cross", (26, 30), 30, "auto sel")
             + slot(3, "Step back", "", "", "back", (0, 0), 0, "").replace('<div class="big"><span>%</span></div><div class="dmg"></div>',
                                                                           '<div class="big" style="font-size:22px;margin-top:14px">0.5 m</div>').replace('<div class="sweet"><i style="left:0%;width:0%"></i><u style="left:0%"></u></div>', '')
             + '<div class="slot empty">Click him to add<br>a punch, or the floor<br>to step</div>')
    pick = """<div class="pick"><div class="opt" style="height:30px;color:#9aa3b2;font-size:14px;font-weight:700">SLOT 2 &middot; other punches that reach his head</div>
<div class="opt on"><span class="nm">Cross</span><span class="p">64%</span><span class="d">11</span><span class="w">best at this distance</span></div>
<div class="opt"><span class="nm">Right hook</span><span class="p">51%</span><span class="d">12</span><span class="w">step in for 63%</span></div>
<div class="opt"><span class="nm">Overhand</span><span class="p">43%</span><span class="d">15</span><span class="w">slow: he sees it</span></div>
<div class="opt off"><span class="nm">Uppercut</span><span class="p">18%</span><span class="d">13</span><span class="w">too far</span></div>
</div>"""
    # time budget: 3.2 s this turn; jab 0.5, cross 0.7, step 0.6 used
    time = """<div class="time"><div class="lab">TIME</div>
<div class="seg" style="left:0;width:168px;background:#c9ced8">Jab 0.5</div>
<div class="seg" style="left:172px;width:236px;background:#c9ced8">Cross 0.7</div>
<div class="seg" style="left:412px;width:202px;background:#9aa3b2">Step 0.6</div>
<div class="seg" style="left:618px;width:462px;background:#252b36;color:#9aa3b2;text-align:left;padding-left:12px">1.4 s left</div></div>"""
    hand = ("""<div class="hand"><div class="ic"><i style="left:4px;top:10px;transform:rotate(-10deg)"></i><i style="left:20px;top:6px"></i>
<i style="left:36px;top:10px;transform:rotate(10deg)"></i></div><div class="k">HAND <b>7</b></div></div>""")
    fan = ""
    if hand_open:
        cards = [("jab", "Jab", "78%", True), ("cross", "Cross", "64%", True), ("hook", "Left hook", "55%", False),
                 ("bhook", "Body hook", "60%", False), ("bjab", "Body jab", "74%", False), ("feint", "Feint", "", False),
                 ("clinch", "Clinch", "", False)]
        fan = '<div class="fan">' + "".join(
            f'<div class="card{" used" if u else ""}" style="background-image:url({IMG}/cards_b/{a}.webp)"><b>{t}<em>{p}</em></b></div>'
            for a, t, p, u in cards) + "</div>"
    note = f'<div class="note">Mock-up {"B: hand open" if hand_open else "A: hand hidden"} &middot; not a build</div>'
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><title>Click flow mock-up</title><style>{CSS}</style></head><body>
<div class="stage"></div><div class="men"></div>{'' if hand_open else '<div class="lit"></div>' + CURSOR}
<div class="panel me"><div class="name">YOU <small>Danny Okafor</small></div>
<div class="bars"><div class="bar st"><i style="width:72%"></i><b>72</b></div><div class="bar dm"><i style="width:24%"></i><b>24</b></div></div></div>
<div class="round"><div class="r">ROUND 3 &middot; YOUR LEAD</div><div class="s">29<em>&ndash;</em>28</div></div>
<div class="panel him"><div class="name"><small>Marco Silva</small>HIM</div>
<div class="bars"><div class="bar st"><i style="width:58%"></i><b>58</b></div><div class="bar dm"><i style="width:41%"></i><b>41</b></div></div></div>
{CAMS}{note}{MAP}{fan}
<div class="bottom">{hand}{time}<div class="slots">{slots}</div>
<div class="side"><div class="btn">Slip</div><div class="btn">Roll</div><div class="btn">Clinch</div></div>
<div class="go">PLAY TURN<small>3 actions &middot; 1.8 s</small></div></div>
{'' if hand_open else pick}
</body></html>"""


for tag, op in (("A_hand_hidden", False), ("B_hand_open", True)):
    (HERE / f"clickflow_{tag}.html").write_text(page(op), encoding="utf-8")
print("written")


# C (S602, his Q-409 "Hidden, icon opens" + "we need the strip"): HIS turn, the ? strip uncovered by what you have seen him do;
# you answer by clicking your own man or a button. Hand hidden.
CSS_C = """
.his{position:absolute;left:300px;top:44px;display:flex;gap:14px}
.hs{width:258px;height:204px;background:#171b24;border:2px solid #2f3542;border-radius:12px;position:relative;text-align:center;padding-top:26px}
.hs .n{position:absolute;left:10px;top:8px;font-size:14px;font-weight:800;color:#9aa3b2}
.hs .lv{position:absolute;right:10px;top:9px;display:flex;gap:3px}.hs .lv i{width:14px;height:6px;border-radius:2px;background:#2f3542}.hs .lv i.on{background:#e9ecf2}
.hs .q{font-size:84px;font-weight:900;color:#3a4150;line-height:1;margin-top:18px}
.hs .k{font-size:26px;font-weight:900;letter-spacing:.06em;margin-top:22px}
.hs .ln{font-size:20px;font-weight:700;color:#9aa3b2;margin-top:6px}
.hs .art{width:76px;height:76px;margin:0 auto;border-radius:8px;background:#0d0f14 center/cover}
.hs .nm{font-size:22px;font-weight:800;margin-top:2px}
.hs .pr{font-size:15px;color:#e06a60;font-weight:700;margin-top:0}
.hs .seen{position:absolute;left:0;right:0;bottom:10px;font-size:13px;color:#7c8698}
.hstag{position:absolute;left:300px;top:14px;font-size:15px;font-weight:800;color:#9aa3b2;letter-spacing:.08em}
.ans{position:absolute;left:1442px;top:44px;width:460px;display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ab{height:46px;background:#171b24;border:2px solid #2f3542;border-radius:10px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;font-size:16px;font-weight:700}
.ab b{font-size:18px}.ab.on{border-color:#e9ecf2;background:#252b36}
.ab.go2{grid-column:1 / span 2;height:58px;background:#e9ecf2;color:#0d0f14;justify-content:center;font-size:24px;font-weight:900;letter-spacing:.04em}
.anstag{position:absolute;left:1442px;top:14px;font-size:15px;font-weight:800;color:#9aa3b2;letter-spacing:.08em}
.litme{position:absolute;left:444px;top:-6px;width:1032px;height:1032px;background:url(IMG/guard.webp) 0 0/1032px 1032px;
  clip-path:circle(52px at 380px 250px);filter:brightness(1.45) saturate(1.15)}
.cursor2{position:absolute;left:842px;top:236px;width:34px;height:40px}
""".replace("IMG", IMG)


def lv(n):
    return '<div class="lv">' + "".join(f'<i class="{"on" if i < n else ""}"></i>' for i in range(3)) + "</div>"


def page_answer() -> str:
    his = (f'<div class="hs"><div class="n">1</div>{lv(3)}<div class="art" style="background-image:url({IMG}/cards_b/jab.webp)"></div>'
           '<div class="nm">Jab</div><div class="pr">5 damage</div><div class="seen">seen 3 times</div></div>'
           f'<div class="hs"><div class="n">2</div>{lv(2)}<div class="k">ATTACK</div><div class="ln">HEAD</div><div class="seen">seen twice</div></div>'
           f'<div class="hs"><div class="n">3</div>{lv(1)}<div class="k">ATTACK</div><div class="ln">?</div><div class="seen">seen once</div></div>'
           f'<div class="hs"><div class="n">4</div>{lv(0)}<div class="q">?</div><div class="seen">new</div></div>')
    ans = ('<div class="ab on">Guard high <b>64%</b></div><div class="ab">Guard low <b>31%</b></div>'
           '<div class="ab">Slip <b>48%</b></div><div class="ab">Roll <b>35%</b></div>'
           '<div class="ab">Step back <b>57%</b></div><div class="ab">Clinch <b>40%</b></div>'
           '<div class="ab go2">ANSWER</div>')
    hand = ("""<div class="hand"><div class="ic"><i style="left:4px;top:10px;transform:rotate(-10deg)"></i><i style="left:20px;top:6px"></i>
<i style="left:36px;top:10px;transform:rotate(10deg)"></i></div><div class="k">HAND <b>7</b></div></div>""").replace('class="hand"', 'class="hand" style="top:44px;height:204px"')
    cur = CURSOR.replace('class="cursor"', 'class="cursor2"')
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><title>Click flow mock-up C</title><style>{CSS}{CSS_C}</style></head><body>
<div class="stage"></div><div class="men"></div><div class="litme"></div>{cur}
<div class="panel me"><div class="name">YOU <small>Danny Okafor</small></div>
<div class="bars"><div class="bar st"><i style="width:72%"></i><b>72</b></div><div class="bar dm"><i style="width:24%"></i><b>24</b></div></div></div>
<div class="round"><div class="r">ROUND 3 &middot; HIS LEAD</div><div class="s">29<em>&ndash;</em>28</div></div>
<div class="panel him"><div class="name"><small>Marco Silva</small>HIM</div>
<div class="bars"><div class="bar st"><i style="width:58%"></i><b>58</b></div><div class="bar dm"><i style="width:41%"></i><b>41</b></div></div></div>
{CAMS}<div class="note">Mock-up C: his turn, the ? strip &middot; not a build</div>{MAP}
<div class="bottom">{hand}<div class="hstag">HIS TURN</div><div class="his">{his}</div>
<div class="anstag">YOUR ANSWER &middot; or click your man</div><div class="ans">{ans}</div></div>
</body></html>"""


(HERE / "clickflow_C_his_strip.html").write_text(page_answer(), encoding="utf-8")
print("written C")
