/* f4_hudc6.js (HUDC6, S597) - the fight page's round-6 layout, the web twin of the .exe's Fight4Booth / Fight4HudCall /
   Fight4Bottom.verdict (critic 5, docs/hudc5/exe_critic5_review.md; ops/research/TASK_HUDC6.md). Loaded once by fight4.html.
   1. THE BOOTH'S ONE HOME (both homes): top right under IRON'S PICKS, x 1346-1906, y 300 down - a card of two lines always shown
      (the result headline on the gold bar, then "Why:" two rows at most); NARRATE7's other lines (hero, chain, second WHY
      line, NEXT, tag) open on HOVER under it; HISTORY on H or its button. It never moves; it hides while the CRIT! slab shows.
   2. The CRIT! slab has its own fixed spot (the left edge); the ringside call (the HITS words) stands on each man's own side -
      the right one under the booth's card - with the NUMBER the biggest thing in it (fight4.html comboHit).
   3. The leader's flat ellipse under his boots (the lead's rim is gone, fx.js 'chev' throws the flat punch shape).
   4. The verdict line names the man (fight4_hud.js end tile). No glow anywhere (his 4 Dec). */
export const HUDC6_CSS = `
#narr.na,#narr.na.R{left:auto!important;right:14px!important;top:300px!important;width:560px!important;max-height:none!important;pointer-events:auto!important;overflow:visible!important}
#narr.na .npb,#narr.na .nay,#narr.na .chs,#narr.na.R .npb,#narr.na.R .nay,#narr.na.R .chs{width:560px!important;clip-path:none!important}
#narr.na .npb{padding:6px 18px 6px 22px!important}#narr.na .npb b,#narr.na.bell .npb b{font-size:28px!important;line-height:1.2!important;white-space:nowrap!important;overflow:hidden!important}
#narr.na .npb .who,#narr.na .hero,#narr.na .chs,#narr.na .nay .who,#narr.na .nay .pc,#narr.na .nx,#narr.na .st{display:none!important}
#narr.na .nay{margin-top:0!important;padding:6px 18px 8px 22px!important}#narr.na .nay p{font-size:22px!important;line-height:1.25!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important}
#narr.na .nay p::before{content:'Why: '!important;color:#fff!important}#narr.na.bell .nay li{font-size:22px!important}#narr.na.bell .nay li:nth-child(n+3){display:none!important}
#narr.na:hover .npb .who,#narr.na:hover .hero,#narr.na:hover .nay .who,#narr.na:hover .nay .pc,#narr.na:hover .nx,#narr.na:hover .st{display:block!important}#narr.na:hover .npb .who{display:inline-flex!important}
#narr.na:hover .chs{display:block!important}#narr.na:hover .nay p{-webkit-line-clamp:unset!important;display:block!important}#narr.na:hover .npb b{white-space:normal!important;font-size:40px!important}#narr.na:hover{max-height:476px!important;overflow:hidden!important;z-index:30!important}
#narr.na:hover .nay li:nth-child(n+3){display:list-item!important}
#nhist{left:auto!important;right:160px!important;top:176px!important;bottom:auto!important;transform:none!important}#ncom{right:350px!important;top:176px!important}
#stage:has(#slab.go) #narr{opacity:0!important}
#stage.narr-a #habits{max-height:70px!important;overflow:hidden!important}
#combo.l{top:300px!important}#combo.r{top:452px!important}#combo .w{font-size:34px!important}#combo .d{font-size:34px!important;margin-top:0!important}#combo .d big{font-size:104px!important;color:#ffd200!important;font-style:italic!important;-webkit-text-stroke:3px #05070c!important;paint-order:stroke fill!important;margin:0 10px!important;line-height:1!important}
#slab.l,#slab.r{left:0!important;right:auto!important;top:300px!important}
#coming .ttl small{font-size:20px!important;color:#fff!important;font-weight:400!important}#stage #q{font-size:20px!important;color:#fff!important}
#stage .bt .lc h4{font-size:18px!important;line-height:24px!important}#stage .bt .lc .st,#stage .bt .lc .st u{font-size:26px!important;line-height:30px!important}
#narr.na .nay small.pc{display:none!important}#narr.na:hover .nay small.pc{display:block!important;width:auto!important;font-size:22px!important}
/* KICKUI1 bug 6 (owner: "Card text is cut ... Size cards to their text"): the answer cards are 200 px (the row has the room), their lines and
   the slot lines take two rows, the title's small text is 16 px */
#cards .ac[data-ans],#cards .ac.haspk{flex:0 0 200px!important;min-width:200px!important;max-width:200px!important}#cards .ac .sm,#cards .ac.haspk .sm{white-space:normal!important;text-overflow:clip!important;max-height:32px!important}
#cards .ac .pk{gap:3px!important;margin:5px 4px 0!important}#cards .ac .pk button.b{white-space:nowrap;font-size:11px!important;padding:2px 4px!important}#coming .ttl small{font-size:16px!important}#coming .ttl small.w{font-size:15px!important;letter-spacing:0!important}
#leadell{position:absolute!important;z-index:0!important;border-radius:50%!important;box-sizing:border-box!important;pointer-events:none!important;display:none!important}
`;
/* the rules' why (F4Finish / core finish(), said of the man who takes the lead) with the men named - the .exe's Fight4Bottom.verdict */
export function verdict(why, lead, other) { const ls = lead === 'YOU' ? 'YOUR' : lead + "'S", os = other === 'YOU' ? 'YOUR' : other + "'S";
  const V = { 'made him miss and countered': `${lead} MADE ${other} MISS AND COUNTERED`, 'he made him miss': `${lead} MADE ${other} MISS`, 'his trade landed harder': `${ls} TRADE LANDED HARDER`,
    'he broke the guard': `${lead} BROKE ${os} GUARD`, 'his jab won it': `${ls} JAB WON IT`, 'he hit air': `${other} HIT AIR`, 'he threw nothing': `${other} THREW NOTHING`,
    'the critical hit': `${ls} CRITICAL HIT`, 'the knockdown': `${ls} KNOCKDOWN`, 'the faster man after the break': `${lead} - FASTER AFTER THE BREAK` };
  return V[why] || String(why || '').toUpperCase(); }
/* the leader's flat ellipse: a 5 px ring (stage px) in his colour on the canvas under his boots, behind both men (first in #ring) */
function leadMark() { const rg = document.getElementById('ring'), stg = document.getElementById('stage'); if (!rg || !stg) return requestAnimationFrame(leadMark);
  let el = document.getElementById('leadell'); if (!el) { el = document.createElement('div'); el.id = 'leadell'; rg.insertBefore(el, rg.firstChild); }
  const k = rg.dataset.lead, img = document.getElementById(k === 'me' ? 'layb' : k === 'he' ? 'layr' : 'none'), show = img && img.style.display !== 'none' && img.offsetWidth > 0 && !stg.classList.contains('done');
  if (!show) el.style.display = 'none';
  else { const sc = (rg.getBoundingClientRect().width / Math.max(1, rg.offsetWidth)) / Math.max(0.01, stg.getBoundingClientRect().width / 1920), w = img.offsetWidth * 0.44, h = 24 / Math.max(0.01, sc);
    Object.assign(el.style, { display: 'block', left: (img.offsetLeft + img.offsetWidth * 0.28) + 'px', top: (img.offsetTop + img.offsetHeight * 0.94 - h / 2) + 'px', width: w + 'px', height: h + 'px', border: (5 / Math.max(0.01, sc)) + 'px solid ' + (k === 'me' ? '#5aa0ff' : '#ff5d5d') }); }
  requestAnimationFrame(leadMark); }
export function hudc6() { if (document.getElementById('hudc6css')) return; const s = document.createElement('style'); s.id = 'hudc6css'; s.textContent = HUDC6_CSS; document.head.appendChild(s); leadMark(); }
