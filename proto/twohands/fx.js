// FX1 (S593) - the fight's big moments shown, not written. Owner S593 on the HE IS OPEN row ("He is hurt. One more punch,
// or bank it." + "A press costs 1 more stamina than the punch, comes undefended and has crit +10. You have 23 stamina."):
// "these needs to be shown with visual special effects deckbuilding games have a tone of effects the do not use the text like that".
// S594: the slam sits on the ring (y 168-384 on v0.594.2), not over the names and bars (CARDHUD1: it covered the HUD).
// FX2 (S595) - owner on the FX1 sheet: "more variety maybe ? all effects look similar" (every moment was the same ribbon,
// burst and sparks in another colour). Each moment now has its OWN look (M[kind].look): lock = a sight closing on him,
// shatter = a shield flying apart, pulse = a heartbeat, whoosh = wind streaks, star = a comic impact star, drop = the word
// falls and bounces on the floor, chev = a punch thrown from the leader toward the other man (no arrows, S597), card = the referee's card and tape,
// ghost = the punch that was never thrown. The API did not change.
// One file, no page edits: FX.moment(stage, kind, opts) plays a moment over the ring; FX.icon(name) and FX.badges([...])
// put the rule on a card as icons + numbers (the words go to the tooltip). FX.freeze(t) stops every animation at t seconds
// - for stills.
(() => {
  const css = `
.fx-layer{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:50;--cy:276px;--dir:1}
.fx-flash{position:absolute;inset:0;animation:fxFlash .55s ease-out both}
.fx-vig{position:absolute;inset:0;animation:fxVig 1.6s ease-out forwards}
.fx-c{position:absolute;left:50%;top:var(--cy)}
.fx-title{position:absolute;left:0;right:0;top:206px;text-align:center;isolation:isolate}
.fx-title b{display:inline-block;position:relative;font:900 84px/1.25 "Bahnschrift","Segoe UI",sans-serif;letter-spacing:4px;color:#fff;
  -webkit-text-stroke:5px #0a0d17;paint-order:stroke fill;text-shadow:0 0 30px var(--fxc),0 0 70px var(--fxc),6px 8px 0 #0a0d17;transform:skewX(-8deg)}
.fx-title i{display:table;margin:14px auto 0;font:800 22px "Bahnschrift","Segoe UI",sans-serif;font-style:normal;letter-spacing:6px;color:var(--fxc);text-shadow:0 2px 6px #000;animation:fxSub .9s ease-out both}
.fx-title b svg{width:70px;height:70px;vertical-align:-6px;margin-right:16px}
.fx-soft:before{content:"";position:absolute;left:22%;right:22%;top:-14px;height:140px;background:radial-gradient(ellipse,#0a0d17d9 0%,#0a0d1700 70%);z-index:-1}
.fx-shake{animation:fxShake .42s cubic-bezier(.36,.07,.19,.97) both}
.fx-quake{animation:fxQuake .5s cubic-bezier(.36,.07,.19,.97) both}
.fx-hurt{animation:fxHurt .9s ease-in-out 3}
@keyframes fxFlash{0%{opacity:.85}100%{opacity:0}}
@keyframes fxVig{0%{opacity:0}20%{opacity:1}100%{opacity:.55}}
@keyframes fxSub{0%,35%{opacity:0;transform:translateY(14px)}100%{opacity:1;transform:none}}
@keyframes fxSlam{0%{transform:scale(3.2);opacity:0;filter:blur(12px)}60%{transform:scale(.92);opacity:1;filter:blur(0)}100%{transform:scale(1)}}
@keyframes fxShake{10%,90%{translate:-2px 1px}20%,80%{translate:5px -3px}30%,50%,70%{translate:-9px 4px}40%,60%{translate:9px -4px}}   /* translate, not transform: the page scales #stage with transform (S594) */
@keyframes fxQuake{0%{translate:0 0}12%{translate:0 22px}26%{translate:0 -12px}42%{translate:-3px 9px}58%{translate:3px -6px}74%{translate:0 4px}100%{translate:0 0}}
@keyframes fxHurt{0%,100%{filter:none}50%{filter:drop-shadow(0 0 18px #ff2b2b) saturate(1.6) brightness(1.15)}}
/* lock - HE IS OPEN: a sight closes on him */
.fx-ret{width:320px;height:320px;margin:-160px 0 0 -160px;animation:fxLock .5s cubic-bezier(.2,.9,.3,1) both}
.fx-ret svg{width:100%;height:100%;overflow:visible}.fx-ret .sp{transform-box:fill-box;transform-origin:50% 50%;animation:fxSpin 7s linear infinite}
.fx-brk{width:64px;height:64px;border:7px solid var(--fxc);filter:drop-shadow(0 0 10px var(--fxc));animation:fxBrk .5s cubic-bezier(.2,.9,.3,1) both}
.fx-t-lock{animation:fxUp .4s .14s cubic-bezier(.2,1.3,.4,1) both}
.fx-t-lock b:after{content:"";position:absolute;left:0;right:0;bottom:4px;height:6px;background:var(--fxc);box-shadow:0 0 18px var(--fxc);transform:scaleX(0);animation:fxGrow .4s .34s ease-out forwards}
@keyframes fxLock{0%{transform:scale(3.6) rotate(-70deg);opacity:0}60%{opacity:1}100%{transform:none;opacity:1}}
@keyframes fxSpin{to{transform:rotate(360deg)}}
@keyframes fxBrk{0%{transform:translate(var(--bx),var(--by));opacity:0}100%{transform:none;opacity:1}}
@keyframes fxUp{0%{transform:translateY(46px);opacity:0}100%{transform:none;opacity:1}}
@keyframes fxGrow{to{transform:scaleX(1)}}
/* shatter - GUARD BROKEN: his shield flies apart */
.fx-shard{width:250px;height:250px;margin:-125px 0 0 -125px;filter:drop-shadow(0 0 14px var(--fxc));animation:fxShard 1.15s cubic-bezier(.2,.7,.3,1) both}
.fx-shard svg{width:100%;height:100%}
.fx-crack{width:2400px;height:1300px;margin:-650px 0 0 -1200px;animation:fxCrack 1.2s .12s ease-out both}
.fx-t-shatter{animation:fxSlam .5s .16s cubic-bezier(.2,1.6,.4,1) both}
.fx-t-shatter:before,.fx-t-shatter:after{content:"";position:absolute;top:6px;height:96px;background:#0a0d17e6;border-top:3px solid var(--fxc);border-bottom:3px solid var(--fxc);z-index:-1}
.fx-t-shatter:before{left:20%;right:50.4%;transform:translateY(-9px) skewX(-12deg) rotate(-1.6deg)}
.fx-t-shatter:after{left:50.4%;right:20%;transform:translateY(9px) skewX(-12deg) rotate(1.6deg)}
@keyframes fxShard{0%{transform:scale(.4);opacity:0}10%,20%{transform:scale(1);opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(var(--r)) scale(.75);opacity:0}}
@keyframes fxCrack{0%{opacity:0;transform:scale(1.3)}25%{opacity:1;transform:scale(1)}100%{opacity:.7}}
/* pulse - YOU ARE HURT: a heartbeat, the screen beats red */
.fx-beat{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#0000 28%,#7a0000f0 100%);animation:fxBeat 1.7s ease-in-out both}
.fx-ecg{position:absolute;left:0;width:100%;top:calc(var(--cy) + 34px);height:110px;filter:drop-shadow(0 0 9px var(--fxc))}
.fx-ecg path{fill:none;stroke:var(--fxc);stroke-width:5;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;animation:fxDraw 1s .05s linear forwards}
.fx-t-pulse{animation:fxThump .75s ease-in-out 2}
.fx-t-pulse b{animation:fxChroma .6s ease-out both}
@keyframes fxBeat{0%{opacity:0}8%{opacity:1}20%{opacity:.35}30%{opacity:1}52%{opacity:.3}60%{opacity:.95}72%{opacity:.3}82%{opacity:.9}100%{opacity:.5}}
@keyframes fxDraw{to{stroke-dashoffset:0}}
@keyframes fxThump{0%,100%{transform:scale(1)}18%{transform:scale(1.09)}36%{transform:scale(1)}48%{transform:scale(1.05)}}
@keyframes fxChroma{0%{text-shadow:-30px 0 #ff2b2b,30px 0 #2bd9ff;opacity:0}25%{opacity:1}60%{text-shadow:-9px 0 #ff2b2b,9px 0 #2bd9ff}100%{text-shadow:-4px 0 #ff2b2b,4px 0 #2bd9ffaa,0 0 40px var(--fxc)}}
/* whoosh - HE MISSED: the punch goes past, wind and no hit */
.fx-streak{position:absolute;left:0;top:var(--y);width:var(--w);height:var(--h);border-radius:var(--h);background:linear-gradient(90deg,#0000,var(--fxc) 70%,#fff);animation:fxStreak var(--d) cubic-bezier(.3,.1,.2,1) var(--dl) both}
.fx-t-whoosh{animation:fxSlide .5s .05s cubic-bezier(.2,1.3,.4,1) both}
.fx-t-whoosh:before{content:"";position:absolute;left:6%;right:24%;top:8px;height:92px;background:linear-gradient(90deg,#0a0d1700,#0a0d17e6 45%);clip-path:polygon(0 0,95% 0,100% 50%,95% 100%,0 100%);z-index:-1}
@keyframes fxStreak{0%{transform:translateX(-700px);opacity:0}15%{opacity:.9}100%{transform:translateX(2200px);opacity:0}}
@keyframes fxSlide{0%{transform:translateX(-1100px) skewX(-28deg);opacity:0;filter:blur(8px)}60%{opacity:1;filter:blur(0)}100%{transform:none}}
/* star - CRITICAL: a comic impact star */
.fx-burst{width:1400px;height:1400px;margin:-700px 0 0 -700px;animation:fxBurst 1.1s cubic-bezier(.15,.8,.3,1) both}
.fx-pow{width:860px;height:330px;margin:-165px 0 0 -430px;animation:fxPow .45s cubic-bezier(.2,1.5,.4,1) both}
.fx-pow svg{width:100%;height:100%;overflow:visible}
.fx-spark{width:12px;height:12px;margin:-6px;border-radius:3px;background:var(--fxc);box-shadow:0 0 12px var(--fxc);animation:fxSpark 1s ease-out both}
.fx-t-star{animation:fxSlam .45s .1s cubic-bezier(.2,1.6,.4,1) both}
.fx-t-star b{text-shadow:6px 8px 0 #0a0d17;-webkit-text-stroke:7px #0a0d17}
.fx-t-star i{color:#0a0d17;text-shadow:none;font-weight:900}
@keyframes fxBurst{0%{transform:scale(.1) rotate(0);opacity:1}70%{opacity:.9}100%{transform:scale(1) rotate(25deg);opacity:0}}
@keyframes fxPow{0%{transform:scale(0) rotate(-24deg)}60%{transform:scale(1.16) rotate(-5deg)}80%{transform:scale(.96) rotate(-5deg)}100%{transform:scale(1) rotate(-5deg)}}
@keyframes fxSpark{0%{transform:translate(0,0) rotate(0) scale(1.4);opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(540deg) scale(.2);opacity:0}}
/* drop - DOWN!: the word falls, bounces, the floor answers */
.fx-t-drop{top:164px;transform-origin:50% 100%;animation:fxDrop .8s cubic-bezier(.45,0,.75,.6) both}
.fx-t-drop b{font-size:132px;letter-spacing:12px;line-height:1.15}
.fx-wave{width:70px;height:16px;margin:-8px 0 0 -35px;top:calc(var(--cy) + 62px);border-radius:50%;border:7px solid var(--fxc);animation:fxWave .85s .37s ease-out both}
.fx-dust{top:calc(var(--cy) + 62px);width:var(--s);height:var(--s);margin:calc(var(--s) / -2);border-radius:50%;background:#d6dcea;filter:blur(6px);animation:fxDust 1s .37s ease-out both}
@keyframes fxDrop{0%{transform:translateY(-560px) scaleY(1.25);opacity:0}15%{opacity:1}46%{transform:translateY(0) scale(1.14,.78)}62%{transform:translateY(-36px) scale(.97,1.05)}78%{transform:translateY(0) scale(1.05,.93)}89%{transform:translateY(-9px)}100%{transform:none}}
@keyframes fxWave{0%{transform:scale(1);opacity:0}10%{opacity:1}100%{transform:scale(30,8);opacity:0}}
@keyframes fxDust{0%{transform:translate(0,0) scale(.3);opacity:0}15%{opacity:.6}100%{transform:translate(var(--dx),var(--dy)) scale(1.9);opacity:0}}
/* thrust - the lead changes hands (HUDC1, his mark 2026-12-03-06 on the old arrows: "can the arrows be replaced with like a
   punch thrown to the direction ? it looks cheap effects"): a punch shoots from the leader's side toward the other man in
   the leader's colour, a shock ring and rays where it lands; the same look as the .exe (Fight4FxLooks._look_thrust) */
.fx-flip{transform:scaleX(var(--dir))}
.fx-thr{width:1280px;height:400px;margin:-210px 0 0 -640px;overflow:visible;animation:fxThrOut 1.15s ease-out both}
.fx-thr .tr{transform-origin:210px 200px;animation:fxThrTr .24s cubic-bezier(.2,.8,.3,1) both}
.fx-thr .fi{animation:fxThrFi .24s cubic-bezier(.2,.8,.3,1) both}
.fx-thr .sp{animation:fxThrSp .5s ease-out both}
.fx-thr .hit{transform-origin:870px 200px;animation:fxThrHit .7s .2s cubic-bezier(.2,1.4,.4,1) both}
.fx-t-chev{top:230px;animation:fxFrom .45s cubic-bezier(.2,1.3,.4,1) both}
.fx-t-chev b{font-size:56px;line-height:1.3;padding:0 52px;background:var(--fxc);color:#0a0d17;-webkit-text-stroke:0;text-shadow:none;clip-path:polygon(22px 0,100% 0,calc(100% - 22px) 100%,0 100%)}
.fx-t-chev b svg{width:48px;height:48px;vertical-align:-8px;margin-right:12px}
.fx-t-chev i{background:#0a0d17d9;padding:4px 18px;border-radius:6px;margin-top:10px}
@keyframes fxThrOut{0%,55%{opacity:1}100%{opacity:0}}
@keyframes fxThrTr{0%{transform:scaleX(0)}100%{transform:none}}
@keyframes fxThrFi{0%{transform:translateX(-660px);opacity:.4}100%{transform:none;opacity:1}}
@keyframes fxThrSp{0%{transform:translateX(-500px);opacity:0}30%{opacity:.85}100%{transform:none;opacity:0}}
@keyframes fxThrHit{0%{transform:scale(.3);opacity:0}35%{transform:scale(1);opacity:1}100%{transform:scale(1.35);opacity:0}}
@keyframes fxFrom{0%{transform:translateX(calc(var(--dir) * -560px));opacity:0}100%{transform:none;opacity:1}}
/* card - the referee: his card comes up, tape closes the ring */
.fx-tape{position:absolute;left:-5%;width:110%;height:24px;background:repeating-linear-gradient(-45deg,var(--fxc) 0 24px,#0a0d17 24px 48px);box-shadow:0 3px 10px #000a;animation:fxTape .35s cubic-bezier(.2,.9,.3,1) both}
.fx-ref{z-index:2;width:104px;height:144px;margin:-72px 0 0 -52px;border-radius:12px;background:var(--fxc);border:5px solid #0a0d17;box-shadow:0 0 34px var(--fxc);display:flex;align-items:center;justify-content:center;font:900 70px "Bahnschrift","Segoe UI",sans-serif;color:#0a0d17;animation:fxFlip .5s .15s cubic-bezier(.2,1.5,.4,1) both}
.fx-minus{z-index:2;margin:-110px 0 0 -90px;width:180px;text-align:center;font:900 170px/1 "Bahnschrift","Segoe UI",sans-serif;color:var(--fxc);-webkit-text-stroke:6px #0a0d17;paint-order:stroke fill;animation:fxMinus 1.3s .3s cubic-bezier(.3,1.4,.5,1) both}
.fx-t-card{animation:fxUp .35s .2s ease-out both}
.fx-t-card:before{content:"";position:absolute;left:0;right:0;top:-10px;height:164px;background:#0a0d17d9;z-index:-1}
@keyframes fxTape{0%{transform:translateX(var(--tx))}100%{transform:none}}
@keyframes fxFlip{0%{transform:translateY(170px) rotateY(90deg) rotate(-30deg);opacity:0}100%{transform:rotate(-12deg);opacity:1}}
@keyframes fxMinus{0%{transform:translateY(-240px) scale(.4);opacity:0}30%{transform:none;opacity:1}75%{opacity:1}100%{transform:translateY(46px);opacity:0}}
/* ghost - FEINT: the punch that was never thrown */
.fx-fist{width:300px;height:300px;margin:-150px 0 0 -150px;animation:fxFade 1s ease-out both}
.fx-fist svg{width:100%;height:100%;overflow:visible}
/* NARRATE3 (critic: the slide-in rendered as "NTFEINT!EINTI" - two outline copies slid in from +-260 px and were cut by the edge,
   and the word flickered): ONE word slides in from its own edge, blurred, and settles; no copies, no flicker */
.fx-t-ghost{--gdir:1;animation:fxGhIn .42s cubic-bezier(.2,1.2,.4,1) both}.fxr .fx-t-ghost{--gdir:-1}
.fx-t-ghost b{-webkit-text-stroke:5px #0a0d17}
@keyframes fxGhIn{0%{transform:translateX(calc(var(--gdir) * -160px));opacity:0;filter:blur(10px)}55%{opacity:1;filter:blur(2px)}100%{transform:none;opacity:1;filter:none}}
@keyframes fxFade{0%{transform:translateX(-260px) scale(.7);opacity:0}25%{opacity:.95}100%{transform:translateX(110px) scale(1.25);opacity:0}}
@keyframes fxGhost{0%{transform:translateX(var(--gx));opacity:0}20%{opacity:.75}100%{transform:translateX(calc(var(--gx) * .1));opacity:.3}}
@keyframes fxFlick{0%{opacity:0}12%{opacity:1}20%{opacity:.2}28%{opacity:1}40%{opacity:.4}48%,100%{opacity:1}}
/* cards that carry the rule as icons */
.fx-card{animation:fxRise .55s cubic-bezier(.2,1.4,.4,1) both}
.fx-card.go{box-shadow:0 0 0 4px var(--fxc,#ffc83a),0 0 34px var(--fxc,#ffc83a);animation:fxRise .55s cubic-bezier(.2,1.4,.4,1) both,fxPulse 1.3s ease-in-out .6s infinite}
@keyframes fxRise{0%{transform:translateY(120px) rotate(-6deg) scale(.8);opacity:0}100%{transform:none;opacity:1}}
@keyframes fxPulse{0%,100%{box-shadow:0 0 0 4px var(--fxc,#ffc83a),0 0 22px var(--fxc,#ffc83a)}50%{box-shadow:0 0 0 6px var(--fxc,#ffc83a),0 0 48px var(--fxc,#ffc83a)}}
.fx-badges{display:flex;gap:8px;flex-wrap:wrap}
.fx-b{display:flex;align-items:center;gap:6px;padding:4px 10px 4px 5px;border-radius:22px;background:#0b1020;border:2px solid var(--bc);font:900 19px "Bahnschrift","Segoe UI",sans-serif;color:var(--bc);animation:fxPop .45s cubic-bezier(.2,1.8,.4,1) both}
.fx-b svg{width:30px;height:30px;flex:none}
@keyframes fxPop{0%{transform:scale(0)}100%{transform:scale(1)}}
.fx-gem{position:relative;width:54px;height:62px;display:inline-flex;align-items:center;justify-content:center;font:900 28px "Bahnschrift","Segoe UI",sans-serif;color:#1a1a1a}
.fx-gem svg{position:absolute;inset:0;width:100%;height:100%}.fx-gem span{position:relative}
.fx-gem em{position:absolute;right:-12px;top:-10px;font-style:normal;font-size:15px;background:#ff5d5d;color:#fff;border-radius:10px;padding:1px 6px;border:2px solid #0a0d17}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  // ---------- icons (one stroke family, filled, readable at 30 px) ----------
  const I = {
    bolt: (c) => `<svg viewBox="0 0 32 32"><path d="M18 2 6 18h8l-2 12 14-18h-8z" fill="${c}" stroke="#0a0d17" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
    crit: (c) => `<svg viewBox="0 0 32 32"><path d="M16 1l3.2 8.6L28 6l-4.4 8.2L31 18l-8.6 1.6L24 29l-8-5.2L8 29l1.6-9.4L1 18l7.4-3.8L4 6l8.8 3.6z" fill="${c}" stroke="#0a0d17" stroke-width="2"/><circle cx="16" cy="16" r="4" fill="#0a0d17"/></svg>`,
    noguard: (c) => `<svg viewBox="0 0 32 32"><path d="M16 2 4 7v8c0 7 5 12 12 15 7-3 12-8 12-15V7z" fill="#1d2438" stroke="${c}" stroke-width="2.5"/><path d="M10 10 22 22M22 10 10 22" stroke="${c}" stroke-width="4" stroke-linecap="round"/></svg>`,
    guard: (c) => `<svg viewBox="0 0 32 32"><path d="M16 2 4 7v8c0 7 5 12 12 15 7-3 12-8 12-15V7z" fill="${c}" stroke="#0a0d17" stroke-width="2.5"/></svg>`,
    fist: (c) => `<svg viewBox="0 0 32 32"><rect x="5" y="9" width="20" height="15" rx="7" fill="${c}" stroke="#0a0d17" stroke-width="2.5"/><rect x="9" y="22" width="12" height="7" rx="2" fill="#fff" stroke="#0a0d17" stroke-width="2"/><path d="M24 14c4 0 5 5 1 6" fill="${c}" stroke="#0a0d17" stroke-width="2.5"/></svg>`,
    stop: (c) => `<svg viewBox="0 0 32 32"><path d="M10 2h12l8 8v12l-8 8H10l-8-8V10z" fill="${c}" stroke="#0a0d17" stroke-width="2.5"/><rect x="9" y="14" width="14" height="4" rx="1" fill="#0a0d17"/></svg>`,
    swap: (c) => `<svg viewBox="0 0 32 32"><path d="M4 11h19l-5-5M28 21H9l5 5" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    heart: (c) => `<svg viewBox="0 0 32 32"><path d="M16 29S3 20 3 11a7 7 0 0 1 13-3 7 7 0 0 1 13 3c0 9-13 18-13 18z" fill="${c}" stroke="#0a0d17" stroke-width="2.5"/></svg>`,
  };
  const COL = { gold: '#ffc83a', red: '#ff5d5d', blue: '#5aa0ff', grn: '#3ccf7a', org: '#ff9a3c', dim: '#8d99b3' };
  const icon = (n, c = 'gold') => I[n](COL[c] || c);
  // a badge: {i: icon, t: text, c: colour, tip: the words}
  const badges = (list) => `<div class="fx-badges">${list.map((b, n) => `<span class="fx-b" style="--bc:${COL[b.c] || b.c};animation-delay:${0.35 + n * 0.12}s" title="${b.tip || ''}">${icon(b.i, b.c)}${b.t}</span>`).join('')}</div>`;
  // the stamina cost as a gem; plus = the extra a press adds
  const gem = (n, plus) => `<span class="fx-gem" title="Costs ${n} stamina"><svg viewBox="0 0 54 62"><path d="M27 2 52 16v30L27 60 2 46V16z" fill="#ffc83a" stroke="#0a0d17" stroke-width="3.5"/><path d="M27 2v58M2 16l25 14 25-14" fill="none" stroke="#fff6" stroke-width="2"/></svg><span>${n}</span>${plus ? `<em>+${plus}</em>` : ''}</span>`;
  // ---------- the moments: each has its own look ----------
  const vig = (c) => `radial-gradient(ellipse at 50% 45%,#0000 38%,${c} 100%)`;
  const M = {
    open:    { t: 'HE IS OPEN', s: '', c: '#5aa0ff', look: 'lock', vig: vig('#06204acc'), ms: 1500 },
    broken:  { t: 'GUARD BROKEN', s: '', c: '#9fc4ff', look: 'shatter', vig: vig('#06204acc'), shake: 'fx-shake', ms: 1500 },
    hurt:    { t: 'YOU ARE HURT', s: '', c: '#ff5d5d', look: 'pulse', shake: 'fx-shake', ms: 1700 },
    missed:  { t: 'HE MISSED', s: '', c: '#ffc83a', look: 'whoosh', vig: vig('#3a2a0088'), ms: 1250 },
    crit:    { t: 'CRITICAL!', s: '', c: '#ff9a3c', look: 'star', vig: vig('#4a1800cc'), shake: 'fx-shake', ms: 1500 },
    kd:      { t: 'DOWN!', s: '', c: '#ff5d5d', look: 'drop', vig: 'radial-gradient(ellipse at 50% 45%,#0000 20%,#000e 100%)', shake: 'fx-quake', shakeAt: 370, ms: 1900 },
    /* S594 (FIGHT4CLEAR1): the lead changing hands with its cause as an icon, the referee on holding, a feint */
    leadme:  { t: 'YOUR LEAD', s: '', c: '#5aa0ff', look: 'chev', dir: 1, ms: 1150 },
    leadhe:  { t: 'HIS LEAD', s: '', c: '#ff5d5d', look: 'chev', dir: -1, ms: 1150 },
    warn:    { t: 'WARNING', s: 'HOLDING', c: '#ffc83a', look: 'card', mark: '!', ms: 1600 },
    point:   { t: 'POINT TAKEN', s: 'HOLDING', c: '#ff5d5d', look: 'card', mark: '', minus: 1, shake: 'fx-shake', ms: 1700 },
    feint:   { t: 'FEINT!', s: '', c: '#c58cff', look: 'ghost', vig: vig('#2a0a4aaa'), ms: 1350 },
  };
  const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };   // the same picture every time (stills, tests)
  const SHIELD = 'M16 2 4 7v8c0 7 5 12 12 15 7-3 12-8 12-15V7z';
  // what sits behind the title, per look
  const LOOK = {
    lock: (m) => `<div class="fx-c fx-ret"><svg viewBox="-80 -80 160 160"><g class="sp"><circle r="72" fill="none" stroke="${m.c}" stroke-width="5" stroke-dasharray="26 12"/></g><circle r="52" fill="none" stroke="${m.c}" stroke-width="3" opacity=".8"/><path d="M-80 0h30M50 0h30M0 -80v30M0 50v30" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg></div>`
      + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => `<div class="fx-c fx-brk" style="margin:${y * 104 - 32}px 0 0 ${x * 420 - 32}px;border-${x < 0 ? 'right' : 'left'}:0;border-${y < 0 ? 'bottom' : 'top'}:0;--bx:${x * 420}px;--by:${y * 150}px"></div>`).join(''),
    shatter: (m) => [['50% 45%,0 0,56% 0', -200, -160, -45], ['50% 45%,56% 0,100% 0,100% 40%', 220, -140, 38], ['50% 45%,100% 40%,100% 100%,58% 100%', 240, 150, 62], ['50% 45%,58% 100%,20% 100%,0 68%', -70, 240, -28], ['50% 45%,0 68%,0 0', -270, 40, -72]]
      .map(([p, dx, dy, r]) => `<div class="fx-c fx-shard" style="clip-path:polygon(${p});--dx:${dx}px;--dy:${dy}px;--r:${r}deg"><svg viewBox="0 0 32 32"><path d="${SHIELD}" fill="${m.c}" stroke="#fff" stroke-width="1.2"/><path d="M16 5v22M7 12h18" stroke="#fff8" stroke-width="1"/></svg></div>`).join('')
      + `<svg class="fx-c fx-crack" viewBox="0 0 100 100" preserveAspectRatio="none"><g fill="none" stroke="#fff" stroke-width=".35" opacity=".75"><path d="M50 50 38 30 33 12M50 50 68 26M50 50 80 53M50 50 62 78M50 50 40 86M50 50 22 60M38 30 26 34M68 26 82 20M62 78 74 74M22 60 18 74"/></g></svg><div class="fx-flash" style="background:#fff;animation-delay:.16s;animation-duration:.3s"></div>`,
    pulse: () => `<div class="fx-beat"></div><svg class="fx-ecg" viewBox="0 0 1920 110" preserveAspectRatio="none"><path pathLength="1" vector-effect="non-scaling-stroke" d="M0 62H610l28-16 28 16h44l24 34 44-92 44 104 30-46h62l34-20 34 20h60l24 30 40-80 40 92 28-42H1920"/></svg>`,
    whoosh: () => Array.from({ length: 16 }, (_, i) => `<i class="fx-streak" style="--y:${150 + Math.round(rnd(i, 1) * 250)}px;--w:${200 + Math.round(rnd(i, 2) * 480)}px;--h:${3 + Math.round(rnd(i, 3) * 7)}px;--d:${(0.45 + rnd(i, 4) * 0.4).toFixed(2)}s;--dl:${(rnd(i, 5) * 0.55).toFixed(2)}s"></i>`).join(''),
    star: (m) => { const pts = (k) => Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2, r = (i % 2 ? 62 + rnd(i, 7) * 10 : 100 - rnd(i, 8) * 16) * k; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; }).join(' ');
      return `<div class="fx-flash" style="background:#fff"></div><svg class="fx-c fx-burst" viewBox="-100 -100 200 200">${Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2, w = 0.09; return `<path d="M0 0 L${Math.cos(a - w) * 100} ${Math.sin(a - w) * 100} L${Math.cos(a + w) * 100} ${Math.sin(a + w) * 100}z" fill="${m.c}" opacity="${i % 2 ? 0.35 : 0.6}"/>`; }).join('')}</svg>`
        + `<div class="fx-c fx-pow"><svg viewBox="-104 -104 208 208" preserveAspectRatio="none"><polygon points="${pts(1)}" fill="${m.c}" stroke="#0a0d17" stroke-width="5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><polygon points="${pts(0.8)}" fill="#ffe27a"/></svg></div>`
        + Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * Math.PI * 2 + i, d = 300 + (i * 47) % 300; return `<i class="fx-c fx-spark" style="--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d * 0.6}px;animation-delay:${0.05 + (i % 5) * 0.03}s"></i>`; }).join(''); },
    drop: (m) => `<div class="fx-flash" style="background:${m.c};animation-delay:.37s"></div><div class="fx-c fx-wave"></div>`
      + Array.from({ length: 12 }, (_, i) => `<i class="fx-c fx-dust" style="--s:${50 + Math.round(rnd(i, 1) * 60)}px;--dx:${Math.round((i - 5.5) * 105)}px;--dy:${-30 - Math.round(rnd(i, 2) * 70)}px;animation-delay:${(0.37 + rnd(i, 3) * 0.12).toFixed(2)}s"></i>`).join(''),
    chev: (m) => { const id = `thr${m.dir > 0 ? 'b' : 'r'}`, rays = Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + 0.3, w = 0.05, P = (r, d) => `${(870 + Math.cos(a + d) * r).toFixed(1)} ${(200 + Math.sin(a + d) * r).toFixed(1)}`; return `<path d="M${P(70, -w)}L${P(190, 0)}L${P(70, w)}z" fill="url(#${id}r)"/>`; }).join('');
      return `<div class="fx-c fx-flip"><svg class="fx-thr" viewBox="0 0 1280 400"><defs><linearGradient id="${id}t" x1="210" x2="870" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${m.c}" stop-opacity="0"/><stop offset="1" stop-color="${m.c}" stop-opacity=".8"/></linearGradient><linearGradient id="${id}c" x1="210" x2="870" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".95"/></linearGradient><radialGradient id="${id}f"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="${m.c}" stop-opacity=".85"/><stop offset=".7" stop-color="${m.c}" stop-opacity=".3"/><stop offset="1" stop-color="${m.c}" stop-opacity="0"/></radialGradient><radialGradient id="${id}r" cx="870" cy="200" r="190" gradientUnits="userSpaceOnUse"><stop offset=".35" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="${m.c}" stop-opacity="0"/></radialGradient></defs>`
        + `<g class="tr"><path d="M375 194L870 160V240L375 206z" fill="url(#${id}t)"/><path d="M375 198L870 186V214L375 202z" fill="url(#${id}c)"/></g>`
        + `<g class="sp" stroke="${m.c}" stroke-linecap="round" opacity=".8">${[[-62, 5], [58, 4.2], [-94, 3.4], [90, 2.6]].map(([o, w], i) => `<line x1="${600 - i * 40}" y1="${200 + o}" x2="${820}" y2="${200 + o * 0.8}" stroke-width="${w}"/>`).join('')}</g>`
        + `<g class="fi"><ellipse cx="880" cy="200" rx="75" ry="65" fill="url(#${id}f)"/></g>`
        + `<g class="hit">${rays}<ellipse cx="870" cy="200" rx="30" ry="26" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="9"/><ellipse cx="870" cy="200" rx="30" ry="26" fill="none" stroke="${m.c}" stroke-width="4"/></g></svg></div>`; },
    card: (m) => `<div class="fx-tape" style="top:172px;--tx:-100%"></div><div class="fx-tape" style="top:366px;--tx:100%"></div><div class="fx-c fx-ref" style="left:calc(50% - 470px);top:calc(var(--cy) + 4px)">${m.mark}</div>${m.minus ? '<div class="fx-c fx-minus" style="left:calc(50% + 470px)">-1</div>' : ''}`,
    ghost: (m, ttl) => `<div class="fx-c fx-fist"><svg viewBox="0 0 32 32"><rect x="5" y="9" width="20" height="15" rx="7" fill="none" stroke="${m.c}" stroke-width="1.4" stroke-dasharray="3 2"/><path d="M24 14c4 0 5 5 1 6" fill="none" stroke="${m.c}" stroke-width="1.4" stroke-dasharray="3 2"/><rect x="9" y="22" width="12" height="7" rx="2" fill="none" stroke="${m.c}" stroke-width="1.4" stroke-dasharray="3 2"/></svg></div>`,
  };
  const SOFT = { lock: 1, pulse: 1, drop: 1, ghost: 1 };   // looks with no band: a soft dark cloud keeps the word readable over the men
  function moment(stage, kind, o = {}) {
    const m = M[kind]; if (!m) return; const L = document.createElement('div'); L.className = `fx-layer fx-k-${kind}`; L.style.setProperty('--fxc', m.c); L.style.setProperty('--dir', m.dir || 1);
    const ttl = o.title || m.t, sub = o.sub ?? m.s, ic = o.icon ? icon(o.icon, m.look === 'chev' ? '#fff' : m.c) : '';
    L.innerHTML = `${m.vig ? `<div class="fx-vig" style="background:${m.vig}"></div>` : ''}${LOOK[m.look](m, ttl)}<div class="fx-title fx-t-${m.look}${SOFT[m.look] ? ' fx-soft' : ''}"><b>${ic}${ttl}</b>${sub ? `<i>${sub}</i>` : ''}</div>`;
    stage.appendChild(L);
    if (m.shake) setTimeout(() => { stage.classList.remove('fx-shake', 'fx-quake'); void stage.offsetWidth; stage.classList.add(m.shake); }, m.shakeAt || 0);
    if (o.hurt) o.hurt.classList.add('fx-hurt');
    if (!o.keep) setTimeout(() => { L.style.transition = 'opacity .35s'; L.style.opacity = '0'; setTimeout(() => L.remove(), 400); }, o.ms || m.ms || 1500);
    return L;
  }
  // stills: every animation on the page stopped at t seconds (an element may run several: each keeps its own delay)
  function freeze(t) { document.querySelectorAll('*').forEach((el) => { const s = getComputedStyle(el); if (s.animationName && s.animationName !== 'none') { el.style.animationDelay = s.animationDelay.split(',').map((d) => `${(parseFloat(d) || 0) - t}s`).join(','); el.style.animationPlayState = 'paused'; } }); }
  window.FX = { moment, icon, badges, gem, freeze, MOMENTS: M };
})();
