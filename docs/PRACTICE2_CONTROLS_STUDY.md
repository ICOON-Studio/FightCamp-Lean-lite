# PRACTICE2 - how shipped fighting games set up controls and camera (S615, 11 Dec 2026): the study so far

For the owner's "chekc how proper 3rd person action fighting games are set up with the camera and everything".
Scope: ops/research/PRACTICE2_SCOPE_S615.md. The proposed card: docs/practice2/control_card.png.

## What was read, and how sure it is
| Game | What | Source | Sure? |
|---|---|---|---|
| Undisputed (boxing, installed) | PAD, "Competitor" scheme: left stick moves; X jab, Y straight, A left hook, B right hook; uppercuts are a hook button + a straight button together, or the right stick down-left / down-right; the right stick is also a punch stick (up-left jab, up-right straight, left / right hooks); LB held = to the body; RB held = power punch, RB + left stick = a diagonal dodge; RT held = block; LT held = weave; click the left stick = slip; d-pad up = loose movement. Six schemes exist. | a published control list (ginx.tv) | the list itself; its right uppercut row repeats the left one's buttons, so "B + Y" is my reading |
| Undisputed | CAMERA: the broadcast view, side-on, both men in frame; the player does not steer it | the game as known; not re-read today | not verified today |
| Sifu (third-person fighter) | KEYBOARD + MOUSE: W A S D move, the mouse turns the camera, left mouse = light attack, right mouse = heavy attack, Shift = dodge (hold = dash), Space = parry (hold = guard) | a published control list (brgeeks) | the list |
| Lock-on fighters in general | a hard lock makes "forward + attack" always go at the target; attacks turn the fighter to the target and carry him into range for the first part of the swing, with a set end; the camera must never fight what the player asked for | developer write-ups (critpoints, Unreal's camera article, student combat reports) | principles, no numbers |
| Acts of Blood demo | NOT installed any more (only a settings file is left). Its settings show a camera the PLAYER turns (camera sensitivity for mouse and pad, invert X / Y) with a "Camera Follow" switch on by default, plus threat indicators and action prompts | read-only look at the leftover GameSettings.json | the settings' names only; no key map |
| Undisputed's own names (installed, read-only: the IL2CPP metadata, REA) | SIX action maps (Competitor, Advocate, Defendant, Gladiator, Prize Fighter, Pugilist), a keyboard + mouse scheme and a pad scheme, a custom scheme. CAMERA: a preset, a SIDE, a distance, zoomed in / out - picked in settings, nothing that reads the stick or mouse. MOVEMENT: two modes, FLAT-FOOTED and LOOSE (a toggle or a held modifier, with a cooldown), a strafe direction, a step back. PUNCHES: a reach in metres per boxer, a "step-in punch reach multiplier" (and ones for block and dodge), combo punch steps - and WARPING of the animation: angular (the turn to the opponent, with a rate and a threshold) and longitudinal (the distance), with switches to turn off position / rotation / trajectory warps. INPUT: stick FLICKS with dead zones and a perform time (a dodge is power modifier + a left-stick flick), body and power modifiers, block / weave / slip as PASSIVE (held) and REACTIVE (timed) actions, feint, clinch, push | names in global-metadata.dat (20,242 types) | the names are observed; what each does is my reading of the name, not seen running. Numbers (rates, distances) are NOT in the metadata |
| For Honor, Fight Night Champion, UFC 5 | not read: the pages found carry the keys as pictures or are gone | - | NOT READ |

## What it says about ours
1. Two hands on two buttons. Every source puts the basic attacks on the mouse buttons / the two top face buttons; ours has
   seven letter keys under the right hand and nothing on the mouse.
2. Punch TYPE by a second button or a modifier (Undisputed: A / B hooks, two buttons for an uppercut, LB for the body), not
   by a new key for each punch.
3. Guard is a held trigger / Space; defence moves are a modifier + a direction (LT + stick, Shift + direction), not four
   separate letters.
4. The player does not drag the camera. Either it is the broadcast view that frames both men by itself (Undisputed), or it
   sits behind the fighter and follows a lock (Sifu and its kind). Ours waits to be dragged with the right mouse button.
5. "Forward" is toward the opponent in a locked view. Ours is "away from the camera" while the camera stands side-on.
6. An attack reaches: the fighter is turned and carried into range at the start of the swing. Ours throws where he stands;
   the uppercut cannot land at any distance the room allows.

7. (From Undisputed's names) The reference boxing game does exactly what ours lacks on reach: every punch has a reach in
   metres, a step-in multiplies it, and the animation is WARPED in angle and in distance to arrive on the man - with a rate
   and a threshold, so a punch far off line still misses. Its camera is a preset + side + distance the player picks once.
   Its movement has two gears (flat-footed for power, loose for speed) - a candidate for our SHIFT.

## Still open (phase 0 is closed enough to build a first version; these are numbers to tune by his hands)
The exact keys of Undisputed's keyboard + mouse scheme and its warp rates / camera distances (inside packed bundles, not
opened); Acts of Blood (uninstalled - ask him to reinstall it only if he picks the behind-the-shoulder camera and it feels
wrong); one boxing pad scheme with a punch stick (Fight Night).
