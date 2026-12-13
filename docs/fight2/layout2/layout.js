// LAYOUT 2 (S622): the cage is the screen. A drawing of where things go, built from the game's own still and card art. Not the game.
const ART = '../../../proto/twohands/img/cards_b/';
const pips = (n, max) => Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
function plate(side, m) {
  return `<div class="plate ${side}"><div class="nm">${m.name} <small>${m.art}</small><b>${m.hp}</b></div><div class="hp"><i style="width:${100 * m.hp / 36}%"></i></div>
  <div class="br"><em>${pips(m.breath, 10)}</em><b>${m.breath}</b><span>breath</span>${m.tags.map(t => `<u>${t}</u>`).join('')}${m.hand ? `<s>${m.hand} cards</s>` : ''}</div></div>`;
}
function card(c, i, n) {
  const mid = (n - 1) / 2, x = 960 + (i - mid) * 196 - 95, rot = (i - mid) * 2.2, y = Math.abs(i - mid) ** 1.6 * 5;
  return `<div class="card ${c.cls || ''}" style="left:${x}px;bottom:${(c.cls || '').includes('up') ? 40 : -34 - y}px;transform:rotate(${(c.cls || '').includes('up') ? 0 : rot}deg)"><div class="pic" style="background-image:url(${ART}${c.art}.webp)"></div><div class="co">${c.cost}</div>${c.dmg ? `<div class="dm">${c.dmg}</div>` : ''}
  <div class="cn">${c.name}</div><div class="ty">${c.type}</div><div class="tx">${c.text}</div>${c.note ? `<div class="nt">${c.note}</div>` : ''}</div>`;
}
window.draw = S => {
  document.body.innerHTML = `<div id="frame" class="${S.cls}"><div id="scene" style="background-image:url(${S.scene})"></div><div id="shade"></div>
  <style>${HOLO.css}</style>${plate('you', S.you)}${plate('him', S.him)}
  ${['you', 'him'].map(k => `<div class="holo ${k}">${HOLO[S[k].holo]}<ul>${S[k].parts.map(p => `<li class="${p[1]}">${p[0]}</li>`).join('')}</ul></div>`).join('')}
  <div id="round"><b>ROUND ${S.round}</b><small>of 3</small><span>turn ${S.turn} of 3</span>${S.places.map(p => `<i class="${p === S.place ? 'on' : ''}">${p}</i>`).join('')}</div>
  ${S.lock ? `<div id="lock"><span>${S.lock.who}</span><em>${pips(S.lock.n, 6)}</em><b>${S.lock.n}<small> of 6</small></b><u>${S.lock.say}</u></div>` : ''}
  <div id="sys"><button>Speed 1x</button><button>How it plays</button><button>Leave</button></div>
  <div id="log">${S.log.map(([c, t]) => `<p class="${c}">${t}</p>`).join('')}<a>whole log</a></div>
  <div id="chain"><h5>${S.chainTitle}</h5>${S.chain.map(t => `<div><b>${t[0]}</b><em class="${t[2] || ''}">${t[1]}</em></div>`).join('')}${S.sum ? `<strong>${S.sum}</strong>` : ''}</div>
  ${S.ask ? `<div id="ask"><h2>${S.ask.title}</h2><p>${S.ask.text}</p><div>${S.ask.buttons.map(b => `<button class="${b[2] || ''}">${b[0]}<small>${b[1]}</small></button>`).join('')}</div></div>` : ''}
  <div id="acts">${S.acts.map(b => `<button class="${b[2] || ''}">${b[0]}<small>${b[1]}</small></button>`).join('')}</div>
  <div id="piles">${S.piles}</div>
  <div id="hand">${S.hand.map((c, i) => card(c, i, S.hand.length)).join('')}</div>
  <div id="note">${S.note}</div></div>`;
};
