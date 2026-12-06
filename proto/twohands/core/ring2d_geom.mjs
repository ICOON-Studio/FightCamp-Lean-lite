// RING2D GEOM (RING2D1) - the 5.5 m square, the 10 cm grid, ropes and corners as real things. Pure: no DOM, no dice.
// A man is a POINT on the grid (his centre, cm). The ropes pin a centre PIN cm off the wall. Facings are radians.
// State lives in G.x (so fight4's cloneG copies it whole): x[0], x[1] = the fight4 tile-line shim, x[2], x[3] = man 0 X, Y,
// x[4], x[5] = man 1 X, Y, x[6], x[7] = facing 0, 1. Every geom function reads G.x only, so it also works on mini states.
// THE CENTRE LINE IS fight4'S LINE: tile t stands at PIN + TILE*t cm from the left rope, so rooms in tiles are
// floor(room_cm / TILE) and a bout played along the line with slots is fight4's bout exactly (arm 0 of the test).
export const CELL = 10, CELLS = 55, W = CELL * CELLS;   /* 550 cm square */
export const PIN = 30;                                   /* a centre never comes nearer than this to a rope */
export const TILE = 60;                                  /* cm per fight4 range tile: Close 60, Mid 120, Long 180 */
export const LINE_Y = 270;                               /* the centre line (cell 27) */
export const LINE_T0 = 3, LINE_T1 = 8;                   /* fight4 START_X[0] = 3; fight4 RING-1 = 8 (the far rope tile) */
export const EPS = 1e-9;
export const snap = (v) => Math.max(PIN, Math.min(W - PIN, Math.round(v / CELL) * CELL));   /* grid + pin */
export const PX = (G, k) => G.x[2 + 2 * k], PY = (G, k) => G.x[3 + 2 * k], PF = (G, k) => G.x[6 + k];
export const setP = (G, k, x, y, f) => { G.x[2 + 2 * k] = x; G.x[3 + 2 * k] = y; if (f !== undefined) G.x[6 + k] = f; };
export const distCM = (G) => Math.hypot(G.x[4] - G.x[2], G.x[5] - G.x[3]);
export const tileOf = (cm, tile = TILE) => Math.round(cm / tile);
export const tileD = (G) => tileOf(distCM(G));
export const unitTo = (G, k) => { const dx = PX(G, 1 - k) - PX(G, k), dy = PY(G, 1 - k) - PY(G, k), h = Math.hypot(dx, dy) || 1; return [dx / h, dy / h]; };
export const faceTo = (G, k) => { const [ux, uy] = unitTo(G, k); return Math.atan2(uy, ux); };
export const angleOf = (G, k) => { let a = PF(G, k) - faceTo(G, k); while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return (Math.abs(a) * 180) / Math.PI; };
// how far he can go before a rope, along a unit ray from his centre
export function rayRoom(px, py, ux, uy) { let t = Infinity;
  if (ux > EPS) t = Math.min(t, (W - px) / ux); if (ux < -EPS) t = Math.min(t, px / -ux);
  if (uy > EPS) t = Math.min(t, (W - py) / uy); if (uy < -EPS) t = Math.min(t, py / -uy);
  return t; }
// his room BEHIND him: straight away from the other man (the direction his Step Back travels)
export const roomCM = (G, k) => { const [ux, uy] = unitTo(G, k); return rayRoom(PX(G, k), PY(G, k), -ux, -uy); };
export const roped = (G, k, tile = TILE) => roomCM(G, k) < tile - EPS;   /* room_t = floor(room/TILE); roped = room_t 0 */
// a step card: in / back / sideL / sideR / circle, relative to his facing. Left = 90 deg off his facing to his left.
export function stepDir(G, k, kind) { if (kind === 'in') return unitTo(G, k);
  if (kind === 'back') { const [ux, uy] = unitTo(G, k); return [-ux, -uy]; }
  const s = kind === 'sideL' ? 1 : -1, c = Math.cos(PF(G, k)), sy = Math.sin(PF(G, k)); return [-s * sy, s * c]; }
export function stepFit(G, k, kind, len) {   /* the cm of room the step has, before the pin (0 = the ropes ate it) */
  if (kind === 'in') return tileD(G) <= 1 ? 0 : Math.min(len, distCM(G) - 2 * PIN);   /* no in at Close (fight4's rule); never nearer than 60 cm */
  if (kind === 'back') { const r = roomCM(G, k); return r < TILE - EPS ? 0 : Math.min(len, r - PIN); }   /* on the ropes Step Back does nothing */
  if (kind === 'circle') { if (!roped(G, k)) return 0; const r = roomCM(G, 1 - k); return Math.max(0, r - PIN); }   /* he slides both men along the line until the OTHER man's back reaches his ropes */
  const [ux, uy] = stepDir(G, k, kind); const r = rayRoom(PX(G, k), PY(G, k), ux, uy); return Math.max(0, Math.min(len, r - PIN)); }
// apply one step. face: 'auto' ends facing the other man from his NEW spot (auto-face, or a turn); a number sets that
// bearing; undefined keeps his facing. Returns the cm actually moved (0 = the ropes ate it).
export function applyStep(G, k, kind, len, face) { const fit = stepFit(G, k, kind, len);
  if (kind === 'circle') { if (fit <= 0) return 0; const [ux, uy] = unitTo(G, k), d = Math.round(fit / CELL) * CELL;
    setP(G, 0, snap(PX(G, 0) + ux * d), snap(PY(G, 0) + uy * d)); setP(G, 1, snap(PX(G, 1) + ux * d), snap(PY(G, 1) + uy * d));
    G.turned = (G.turned || 0) + 1; return d; }   /* he comes off the ropes and the other man has them behind him */
  if (fit < CELL - EPS) return 0;   /* a step with no room does nothing */
  const [ux, uy] = stepDir(G, k, kind), m = Math.round(fit / CELL) * CELL;
  setP(G, k, snap(PX(G, k) + ux * m), snap(PY(G, k) + uy * m));
  if (face === 'auto') setP(G, k, PX(G, k), PY(G, k), faceTo(G, k)); else if (typeof face === 'number') setP(G, k, PX(G, k), PY(G, k), face);
  return m; }
export const cornered = (G, k) => roped(G, k) && stepFit(G, k, 'sideL', 1e9) < CELL && stepFit(G, k, 'sideR', 1e9) < CELL;
// a step's own length (the rules file holds the numbers; these are the sizes the geometry is built on)
export const LEN_OF = { in: 60, back: 60, sideL: 40, sideR: 40, circle: 60 };
/* RING2D2: the step length a plan's walk uses. Line mode is fight4's tile world (arm 0 parity): a step card there is
   ONE TILE, exactly fight4's step, whatever the ring's real step lengths are (RT.stepIn etc. via syncLens). */
export const stepLenOf = (G, kind) => (G && G.line ? TILE : LEN_OF[kind] || 0);
// walk a plan's movement list beat by beat on a MINI state (never the real G): where he stands at each punch.
// step() returns '' when the move was made, else the one reason it is illegal (an in at Close, an undo, a circle off the ropes).
export function makeWalker(G, k, turnFrac = 0, lenOf = null) { const mini = { x: [0, 0, PX(G, 0), PY(G, 0), PX(G, 1), PY(G, 1), PF(G, 0), PF(G, 1)], turned: 0 };
  let last = '', rode = false; const beats = [];
  const beat = () => { const d = distCM(mini); beats.push({ x: PX(mini, k), y: PY(mini, k), d, tile: tileOf(d), ang: angleOf(mini, k) }); };
  const step = (kind, wantRide) => {
    if (kind === 'circle' && (last || beats.length)) return 'circle out only first, off the ropes';
    let len = (lenOf && lenOf(kind)) || stepLenOf(G, kind); const ride = !!wantRide && !rode;
    if (ride) { len = Math.max(CELL, Math.round(len * (1 - turnFrac))); rode = true; }   /* the turn costs him part of the step that carries it */
    const fit = stepFit(mini, k, kind, len);
    if (kind === 'in' && fit <= 0) return 'already at Close';
    if (kind === 'circle' && fit <= 0) return 'circle out only first, off the ropes';
    applyStep(mini, k, kind, len, (!G.angOn || ride) ? 'auto' : undefined); last = kind; return ''; };
  return { mini, beats, beat, step, rodeNow: () => rode }; }
export function startPos(G) { const t1 = LINE_T0 + (G.startD || 2);   /* fight4's startX: [3, 3 + startD] */
  setP(G, 0, PIN + TILE * LINE_T0, LINE_Y, 0); setP(G, 1, PIN + TILE * t1, LINE_Y, Math.PI); }
// the tile-line shim fight4's imported functions read: dist = the tile, ropes = tile 0 / tile 8. Line mode keeps TRUE tiles.
export function updateShim(G) { const d = tileD(G);
  if (G.line) { G.x[0] = Math.round((G.x[2] - PIN) / TILE); G.x[1] = Math.round((G.x[4] - PIN) / TILE); }
  else { const r0 = roped(G, 0), r1 = roped(G, 1); G.x[0] = r0 ? 0 : r1 ? LINE_T1 - d : 2; G.x[1] = G.x[0] + d; } }
