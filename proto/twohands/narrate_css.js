/* narrate_css.js (NARRATE6, S597) - the narrator booth's CSS, out of narrate4.js (500-line rule). NARRATE1-5 rules first, then
   NARRATE6's sofa sizes, which win the cascade. */
export const BOOTH_CSS = `
#narr{position:absolute;z-index:5;font-family:Bahnschrift,'Segoe UI',sans-serif;pointer-events:none;transition:opacity .15s,left .2s,right .2s}#narr .on{pointer-events:auto}
#narr .who{display:inline-flex;align-items:center;gap:7px;font-size:15px;font-weight:700;letter-spacing:3px;padding:2px 11px;transform:skewX(-14deg);vertical-align:middle}
#narr .who>*{transform:skewX(14deg)}#narr svg{width:1em;height:1em;flex:none}
#narr .wv{display:inline-flex;gap:3px;align-items:center;height:24px;vertical-align:middle;margin-left:8px;opacity:0}#narr .wv i{width:4px;border-radius:2px;background:currentColor;animation:nwv .5s ease-in-out infinite alternate}
#narr.talk .wv{opacity:1}@keyframes nwv{0%{height:5px}100%{height:22px}}
#ncom{position:absolute;right:30px;top:198px;z-index:7;font:700 14px Bahnschrift;letter-spacing:2px;color:#cfd6e6;background:#05070ccc;padding:4px 12px;border:1px solid #ffffff33;border-radius:6px;cursor:pointer;display:flex;gap:8px;align-items:center}
#ncom b{color:#5fe08e}#ncom.off b{color:#ff6b74}#ncom svg{width:16px;height:16px}
#narr .k0{color:#2f7bff}#narr .k1{color:#ff3b4a}#narr .npb .k0,#narr .npb .k1{color:#fff;padding:0 6px;border-radius:3px;font-style:normal}#narr .npb .k0{background:#1d5fd6}#narr .npb .k1{background:#c8202c}
#narr .npb,#narr .nay{display:none}#narr .nay.none{display:none!important}
#narr .npb b{display:block;font:italic 700 30px/1.15 Bahnschrift}#narr .ch{font:700 22px/1.25 Bahnschrift;margin-top:6px}
#narr .nay p{margin:4px 0 0;font:700 26px/1.2 Bahnschrift;color:#ffe08a}#narr .nx{margin-top:7px;font:700 20px Bahnschrift;letter-spacing:1px;color:#e6ebf5;text-transform:uppercase}#narr .nx i{font-style:normal;color:#9aa6bd;margin-left:12px;font-size:16px}
#narr .nay ol{margin:6px 0 0;padding:0;list-style:none}#narr .nay li{font:700 22px/1.25 Bahnschrift;color:#fff;margin-top:5px}#narr .nay li.tr{color:#ffd200}
#narr .pop{animation:npop .22s ease-out}@keyframes npop{0%{transform:translateX(var(--px,-24px))}100%{transform:none}}   /* never an opacity fade: critic round 1 read it ghosted at the result */
/* look a: booth slabs on the side of the man who acts (L = you, R = him) */
#narr.na{left:0;top:244px;width:600px;max-height:556px;overflow:hidden;display:flex;flex-direction:column;gap:0}#narr.na .npb,#narr.na .nay{display:block}
#narr.na .who{font-size:24px}#narr.na .npb b{font-size:36px;line-height:1.12}#narr.na .nay p{font-size:30px;line-height:1.18;color:#ffe08a}#narr.na .nx{font-size:26px;line-height:1.2}   /* NARRATE3: the booth starts at y 244 (his picks moved to the other edge) and may run to y 744, so the NEXT line with its reason is never cut */
#narr.na .ls{font:700 24px/1.15 Bahnschrift;color:#2e2600;margin:2px 0 4px;max-width:530px}   /* NARRATE5: wraps, never an ellipsis */
#narr.na .chs{background:#05070cf2;padding:7px 26px 8px;font:700 26px/1.25 Bahnschrift;color:#fff;width:574px}#narr.na .chs .k0,#narr.na .chs .k1{color:#fff;padding:0 6px;border-radius:3px;font-size:24px;letter-spacing:1px;vertical-align:0}#narr.na .chs .k0{background:#1d5fd6}#narr.na .chs .k1{background:#c8202c}
#narr.na .chs i{display:block;font-style:normal;color:#cfd6e6;font-size:24px;margin-top:2px}
#narr.na .npb,#narr.na .nay{flex:none}#narr.na .chs{flex:0 1 auto;min-height:0;overflow:hidden}   /* NARRATE5: a 24 px floor - a long booth steps the headline and WHY down, never the chain under 24 */
#narr.na .chs .kd,#narr .kd{color:#8fe9ff;font-style:italic}
#narr.na.L .npb,#narr.na.L .chs{box-shadow:inset 8px 0 0 #2f7bff}#narr.na.R .npb,#narr.na.R .chs{box-shadow:inset -8px 0 0 #ff3b4a}#narr.na.L .nay{border-left-color:#2f7bff}#narr.na.R .nay{border-right-color:#ff3b4a}
#narr.na.mv{animation:nslide .15s ease-out}#narr.na.R{--sx:90px}@keyframes nslide{0%{transform:translateX(var(--sx,-90px));opacity:.35}100%{transform:none;opacity:1}}
#stage.narr-a #habits,#stage.narr-a #habits .hx,#stage.narr-a #habits .ph small{font-size:24px}   /* NARRATE4: t1 / t2 = the booth stepped down to fit; the chain gives way first */
#narr.na .st{display:flex;gap:8px;align-items:center;margin-top:8px;background:#b3121d;color:#fff;font:700 24px Bahnschrift;padding:4px 12px;border-radius:4px;text-transform:uppercase}#narr.na .st.am{background:#a86a00}
#narr.na .npb{background:linear-gradient(100deg,#ffd200,#ffb000);color:#111;clip-path:polygon(0 0,100% 0,95% 100%,0 100%);padding:8px 44px 10px 26px}#narr.na .npb .who{background:#111;color:#ffd200;margin-bottom:5px}

#narr.na .nay{background:linear-gradient(100deg,#0b1020f7,#0b1020ee);clip-path:polygon(0 0,100% 0,96% 100%,0 100%);padding:8px 38px 10px 26px;border-left:6px solid #3dd9ff;width:600px;margin-top:6px}#narr.na .nay li{font-size:26px}#narr.na .nay .who{background:#3dd9ff;color:#05070c}
#narr.na.R{left:auto;right:0;align-items:flex-end;--px:24px}#narr.na.R .npb{clip-path:polygon(5% 0,100% 0,100% 100%,0 100%);padding:8px 26px 10px 44px}#narr.na.R .nay{clip-path:polygon(4% 0,100% 0,100% 100%,0 100%);padding:8px 26px 10px 38px;border-left:0;border-right:6px solid #3dd9ff}#narr.na.R .chs{padding:7px 26px 8px 40px}
#narr.na.bell .npb b{font-size:40px}
/* NARRATE3 (critic round 2: "the right booth is jammed under IRON'S PICKS"): his picks sit on the edge away from the booth (look A hides the ringside line, so the left top is free) */
#stage.narr-a:has(#narr.na.R) #habits{right:auto;left:30px;text-align:left}
#narr .ch,#narr.na .chs{white-space:pre-line}#narr .kg{color:#8d99b3;font-weight:600}#narr.na .chs .kg{color:#c8ced9;background:none;padding:0;font-size:inherit;letter-spacing:0;vertical-align:0}
/* one voice (critic round 1): in look A the booth says why the lead moved, so the strip's end tile keeps only its numbers line */
#stage.narr-a .lend .le.me,#stage.narr-a .lend .le.he{display:none}#stage.narr-a #ringside{display:none}#stage.narr-b #ringside .rs,#stage.narr-c #ringside .rs{display:none}
/* look b: broadcast bar over the strip + analyst box right */
#narr.nb{left:30px;top:742px;width:1860px;height:0}#narr.nb .npb{display:flex;position:absolute;left:0;top:0;width:1230px;height:58px;background:linear-gradient(90deg,#05070cf2,#0b1020f0);border-top:4px solid #ffd200;align-items:center;gap:14px;padding:0 16px;box-shadow:0 -6px 24px #000a}
#narr.nb .npb b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fff}#narr.nb .npb .who{background:#ffd200;color:#111}#narr.nb .npb .ch{display:none}
#narr.nb .nay{display:block;position:absolute;left:1240px;top:-200px;width:620px;background:#0b1020f2;border-left:6px solid #3dd9ff;padding:10px 16px 12px}#narr.nb .nay .who{background:#3dd9ff;color:#05070c;margin-bottom:6px}
#narr.nb .nay:empty,#narr.nb .nay.none{display:none}
/* look c: the story rail, right */
#narr.nc{right:30px;top:322px;width:500px}#narr.nc .nhd{background:#05070cd9;padding:5px 12px;font:700 15px Bahnschrift;letter-spacing:3px;color:#e6ebf5;display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
#narr .nrows{display:none}#narr.nc .nrows{display:block}
#narr .nr{display:flex;align-items:center;gap:10px;background:#05070cd9;border-left:6px solid var(--c);margin-bottom:6px;padding:7px 12px;min-height:56px}
#narr .nr .n{font:italic 700 24px Bahnschrift;color:#9aa6bd;width:28px;flex:none}#narr .nr .th{display:flex;gap:3px;flex:none}#narr .nr .th img{width:44px;height:56px;object-fit:cover;border-radius:4px;border:2px solid var(--c)}
#narr .nr .t{flex:1;font:italic 700 20px/1.15 Bahnschrift;color:#fff}#narr .nr .ri{font-size:28px;display:flex;flex:none}
#narr .nr.top{flex-wrap:wrap;background:#0b1020f2;box-shadow:0 0 0 2px #ffd200,0 8px 24px #000c}#narr .nr.top .t{font-size:30px}#narr .nr .ch{flex-basis:100%;color:#e6ebf5}
#narr .nr .an{flex-basis:100%;margin-top:4px;font:700 26px/1.2 Bahnschrift;color:#ffe08a;border-top:1px solid #ffffff22;padding-top:6px;display:flex;gap:9px}#narr .nr .an svg{color:#3dd9ff;margin-top:3px}#narr .nr .nx{flex-basis:100%}
#narr .nr.old{opacity:.85}#narr .nr.bell{--c:#ffd200}#narr .nr.bell .t{font-size:30px}#narr .nr.bell li{font:700 20px/1.25 Bahnschrift;color:#fff;list-style:none}
/* HUDC1's CRIT! slab wins its side for its 0.8 s: the slabs / rail on that side step back (never while a result waits) */
#stage:has(#slab.r.go) #narr.nc,#stage:has(#slab.l.go) #narr.na.L,#stage:has(#slab.r.go) #narr.na.R{opacity:.12}
#over #nstory{margin:14px 0 4px;font:italic 600 22px/1.4 Bahnschrift;color:#e6ebf5;text-align:center;max-width:900px}#over #nstory b{color:#ffd200;font-style:italic}
/* NARRATE6 (critic S597: SOFA 5 - "secondary text is too small for a sofa"): headline 40, chain + WHY 30, LAST 24, nothing under 22;
   the booth 640 wide, 32 px off both edges (his pick A: on the acting man's side, the 150 ms slide kept); one punch a line with
   its chip, the wrap hung under the words; the % in a grey line under the WHY; NEXT = who + the lead rule (+ the deciding punch, grey).
   fit() (narrate4.js) keeps the booth 24 px above the card tray / strip and steps it t1..t4 (never under 22) before anything is cut. */
#narr.na{top:244px;width:640px;left:32px}#narr.na.R{left:auto;right:32px}#narr.na .nay,#narr.na .chs{width:640px;box-sizing:border-box}
#narr.na .npb{box-sizing:border-box;width:640px}#narr.na.R .npb,#narr.na.R .chs,#narr.na.R .nay{width:640px}
#narr.na .npb b{font-size:40px;line-height:1.1}#narr.na .ls{font-size:24px;max-width:560px}
#narr.na .chs{font:700 30px/1.22 Bahnschrift}#narr.na .chs .cl{padding-left:92px;text-indent:-92px}
#narr .ch .cl{padding-left:70px;text-indent:-70px}
#narr.na .chs .k0,#narr.na .chs .k1{display:inline-block;min-width:80px;box-sizing:border-box;text-align:center;text-indent:0;font-size:24px;margin-right:6px;vertical-align:2px}
#narr .ka{color:#8fe9ff;font-style:italic;text-transform:uppercase}#narr .kq{color:#9aa6bd;font-weight:400;font-size:22px;font-style:normal;text-transform:none}
#narr.na .chs .kg{color:#aab3c5;font-weight:400}#narr.na .chs i{font-size:24px}
#narr.na .nay p{font-size:30px;line-height:1.18}#narr.na .nay .pc{display:block;font:400 24px/1.2 Bahnschrift;color:#b8c1d3;margin-top:4px}
#narr.na .nx{font-size:26px;line-height:1.2;text-transform:none;letter-spacing:0}#narr.na .nx b{text-transform:uppercase;letter-spacing:1px}#narr.na .nx .nw{display:block;font:400 22px/1.2 Bahnschrift;color:#9aa6bd}
#narr.na .nay li{font-size:30px;line-height:1.2}#narr.na.bell .npb b{font-size:40px}#narr.na .st{font-size:24px}





   /* the last step: the glosses step out before a line is cut */
/* the corner screen is up: no new play-by-play over the stool (the round story may stay) */
#stage:has(#cornerpic[style*="block"]) #narr.na:not(.bell){visibility:hidden}
/* IRON'S PICKS on a 85% panel (critic: "sits on the white top rope"), each pick kept whole on its line */
#stage.narr-a:has(#combo[style*="block"]) #habits{visibility:hidden}   /* the HITS count takes that edge while punches land; his picks are back for the choosing */
#stage.narr-a #habits{background:#05070cd9;padding:10px 16px;border-radius:6px;text-shadow:none;box-sizing:border-box}#stage.narr-a #habits .hb{white-space:nowrap;display:inline-block}
/* NARRATE7 (critic 12-17, S597 SOFA): one size set in every mode - headline 40, body (chain, WHY, NEXT, story) 28, notes 22-24 in
   light grey (>= 70%); fit() steps drop content, never size (t1 tag, t2 total, t3 second WHY line, t4 chain to 3, t5 chain to 2 + the hero line).
   The booth stays on the left; the edge colour (blue you / red him) says who acts. HISTORY button + modal. No glow. */
#narr.na,#narr.na.R{left:32px;right:auto;align-items:stretch}
#narr.na .who{font-size:22px}#narr.na .npb b,#narr.na.bell .npb b{font-size:40px;line-height:1.1}#narr.na .hero{font:italic 700 28px/1.15 Bahnschrift;color:#2e2600;margin-top:2px}
#narr.na .chs{font:700 28px/1.22 Bahnschrift}#narr.na .chs .k0,#narr.na .chs .k1{font-size:22px}#narr.na .chs i{font-size:24px;color:#d8deea}#narr.na .chs .kg,#narr .kq{color:#c3cad8;font-size:22px}
#narr.na .nay p{font-size:28px;line-height:1.18}#narr.na .nay .pc{font:700 28px/1.18 Bahnschrift;color:#e6ebf5}#narr.na .nx{font-size:28px;line-height:1.2}#narr.na .nay li{font-size:28px}#narr.na .st{font-size:24px}
#narr.na.L .npb,#narr.na.L .chs{box-shadow:inset 8px 0 0 #2f7bff}#narr.na.L .nay{border-left-color:#2f7bff}#narr.na.kR .npb,#narr.na.kR .chs{box-shadow:inset 8px 0 0 #ff3b4a}#narr.na.kR .nay{border-left-color:#ff3b4a}
#narr.na.t1 .st,#narr.na.t2 .chs i,#narr.na.t3 .nay .pc,#narr.na.t5 .hero{display:none}#narr.na.t4 .chs .cl:nth-child(n+4),#narr.na.t5 .chs .cl:nth-child(n+3){display:none}
#nhist{position:absolute;left:32px;top:198px;z-index:7;font:700 18px Bahnschrift;letter-spacing:2px;color:#e6ebf5;background:#05070ccc;padding:5px 14px;border:1px solid #ffffff33;border-radius:6px;cursor:pointer;display:flex;gap:8px;align-items:center}#nhist b{color:#ffd200;border:1px solid #ffd20088;border-radius:3px;padding:0 5px;font-size:15px}#nhist svg{width:18px;height:18px}
#nhmod{position:absolute;inset:0;z-index:60;background:#000a;display:flex;justify-content:center;align-items:flex-start;padding-top:90px}
#nhmod .hp{width:1100px;max-height:880px;display:flex;flex-direction:column;background:#0b1020;border:2px solid #ffd200;border-radius:8px;font-family:Bahnschrift,'Segoe UI',sans-serif}
#nhmod .hhd{display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-bottom:1px solid #ffffff22;font:700 28px Bahnschrift;letter-spacing:3px;color:#ffd200}#nhmod .hhd span{display:flex;gap:10px;align-items:center}#nhmod svg{width:26px;height:26px}
#nhmod .hx{font:700 20px Bahnschrift;letter-spacing:2px;color:#e6ebf5;background:#1a2238;border:1px solid #ffffff44;border-radius:6px;padding:6px 14px;cursor:pointer}#nhmod .hx b{color:#ffd200}
#nhmod .hl{overflow:auto;padding:12px 20px 18px}#nhmod .hr{border-left:6px solid var(--c,#ffd200);background:#05070c;padding:10px 16px;margin-bottom:10px;color:#fff}
#nhmod .hr b{display:block;font:italic 700 32px/1.15 Bahnschrift}#nhmod .hn{float:right;font:700 22px Bahnschrift;color:#c3cad8}#nhmod .hh{font:italic 700 24px Bahnschrift;color:#d8deea}
#nhmod .hr p{margin:6px 0 0;font:700 26px/1.2 Bahnschrift;color:#ffe08a}#nhmod .hr p.s{color:#e6ebf5}#nhmod .hr i{display:block;font:400 22px Bahnschrift;color:#c3cad8;font-style:normal;margin-top:4px}
#nhmod details{margin-top:6px}#nhmod summary{font:400 22px Bahnschrift;color:#c3cad8;cursor:pointer}#nhmod .ch{font:700 24px/1.25 Bahnschrift;white-space:pre-line}#nhmod .hr.bell{--c:#ffd200}#nhmod .hr.bell li{font:700 24px/1.25 Bahnschrift;list-style:none;margin-top:4px}#nhmod ol{margin:6px 0 0;padding:0}
#nhmod .k0,#nhmod .k1{color:#fff;padding:0 6px;border-radius:3px;font-style:normal}#nhmod .k0{background:#1d5fd6}#nhmod .k1{background:#c8202c}#nhmod .kg{color:#c3cad8}
`;
