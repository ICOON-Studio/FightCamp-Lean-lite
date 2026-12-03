### Defects (Most Important First)

1. **[00:00–00:18] Audio — Complete silence across the entire clip**
   The video has a stereo AAC track, but it is flat digital silence (`-91 dB` peak/mean) from start to finish. Zero glove thuds, whooshes, leather snaps, block impacts, foot scuffs, crowd ambience, UI clicks, or critical stings. Without impact audio, landed hits feel weightless.

2. **[00:02, 00:03, 00:05, 00:07, 00:10, 00:13–00:14, 00:16] Hit Feedback — Landed punches do not read as landed**
   If you hide the combat log, you cannot tell which punches connected. There is zero hitstop/freeze-frame on contact, zero impact VFX, zero camera shake, and near-zero physical reaction:
   - **00:02**: Silk’s `Jab` (`LANDS -3 HEAD`) looks blocked because Iron keeps both gloves up in front of his face and barely tilts back.
   - **00:03**: Silk’s `Body Jab` (`LANDS -6 BODY`) produces no doubling-over or torso crunch from Iron, who stays upright.
   - **00:05**: Silk’s `FINISHER · Check Hook` off a `CRITICAL` (`LANDS -4 HEAD`) produces no head snap, no torque recoil, and no flash—it reads like a soft tap on Iron’s guard.
   - **00:10**: Iron’s `COUNTER · Cross` (`LANDS -7 HEAD`) has no readable impact moment; both fighters are already retreating toward neutral.
   - **00:16**: Iron lands an unblocked `-12 HEAD` `Uppercut` (`NO COVER`), yet Silk is already standing upright with both gloves at his chin, completely unbothered.

3. **[00:03] Effects — Off-style comic starburst + white veil obscures both fighters**
   The only combat VFX in the entire clip is a flat 2D orange/yellow jagged comic burst slapped directly over both fighters’ heads and upper torsos while a milky translucent white washout fogs the entire ring. It clashes hard with both the toon-shaded 3D fighters and the flat slate-blue UI, and completely blocks visibility of the active `Body Jab` exchange underneath. Everywhere else (**00:00–00:18**), VFX are totally absent: no hit sparks, no sweat spray, no punch smear/trails, no guard-block flash, no slip air-streaks.

4. **[00:08, 00:16–00:17, 00:02, 00:05] Animation — Poses directly contradict combat outcomes**
   - **00:08**: The log says Iron `SLIPPED` the `Body Jab` (`WORKS`), but both fighters are visibly standing upright in neutral guard. There is neither a readable body jab nor a slip/weave silhouette.
   - **00:16–00:17**: The log says Silk chose `Block low` / `the same Block low` (`protects the body, not the head`), yet Silk’s blue gloves are held high right in front of his chin/face.
   - **00:02, 00:05**: The log states `no defence` for Iron, yet Iron holds a tight high guard right in front of his face while getting hit cleanly in the head.

5. **[00:13–00:14] Animation & Pacing — Entire multi-beat counter sequence vanishes in under a second**
   At **00:13** Iron is mid-`Uppercut` (`BEAT 2`). By **00:14**, `BEAT 2` (`LANDS -9 HEAD`), `BEAT 3` (Silk’s `FINISHER · Check Hook` landing `-8 HEAD` and intercepting/stopping Iron’s `Left Hook`), `BEAT 4` (`Overhand` stopped), and `AFTER` have all resolved and both fighters have already snapped back to calm neutral guard. The biggest momentum swing in the footage never visually registers.

6. **[00:04, 00:06, 00:08, 00:10, 00:14, 00:16] Animation — Robotic neutral-guard snapping between beats**
   Combinations do not chain. After almost every single beat, both fighters snap back to a stiff, symmetrical idle guard instead of carrying momentum from punch to punch (e.g., **00:04** between missed `Cross` and `Check Hook`, **00:16** between `Uppercut` and `Cross`). It reads like isolated stop-start poses rather than boxing combinations.

7. **[00:02, 00:12–00:17] Animation — Glove, arm, and foot interpenetration / clipping**
   - **00:02**: Silk’s left jab passes directly through Iron’s raised right glove and forearm.
   - **00:12–00:17** (`CLOSE` range): Both fighters’ lead boots occupy and clip through the exact same canvas space; at **00:12**, **00:13**, and **00:15**, gloves and forearms clip straight into the opponent’s torso, shoulder, and face.

8. **[00:00–00:17] Animation — Dead footwork, floating shadows, and stiff arm-punches**
   - **00:00–00:11**: Feet are glued flat to the floor across two full exchanges—no stance bounce, no weight shift, no lead-foot pivot on hooks (**00:05**), no rear-foot drive on crosses/uppercuts (**00:10, 00:13**). Punches are stiff arm extensions with minimal hip/shoulder rotation and loose, floating non-punching hands (**00:02, 00:07**).
   - **00:11–00:12**: Switching from `MID` to `CLOSE` (`Steps in`) pops/slides the fighters inward without readable stepping footwork.
   - **00:00–00:17**: Each fighter has one flat oval shadow centered under his pelvis rather than grounded under his boots; both feet stick completely outside the shadow, making them look detached from the floor.

9. **[00:11–00:16] HUD — Health bar state bug / desync**
   Silk’s `HEAD` HP drops to `96 / 103` at **00:10–00:11** after Iron’s counter cross, then jumps back to a completely full `103 / 103` bar at **00:12**, remains completely full at **00:14** even after `BEAT 2` logs `IRON: LEAD · Uppercut LANDS -9 HEAD`, stays full at **00:15**, and only then drops on `BEAT 1`'s `-12 HEAD` at **00:16**.

10. **[00:00–00:17] HUD & Framing — Massive wasted HUD slab crushing the fight viewport**
    - The ring gets squeezed into only ~40% of the vertical frame while the bottom ~55–60% is a giant dark-navy panel that sits 65–75% empty during exchanges (**00:00–00:02, 00:05–00:17**), with just 2–3 tiny cards stranded in the bottom-left corner or a single tiny `IRON IS CHOOSING ...` string floating in dead space (**00:08–00:10, 00:14**).
    - Because the ring is compressed vertically, both fighters’ boots literally touch and cross down onto the HUD top border (**00:00–00:17**), while empty rope space sits above their heads.

11. **[00:00–00:17] HUD — Poor hierarchy, low contrast, and tabletop debug clutter**
    - **Duplication**: `SILK` and `IRON` appear twice (top bar and mid-screen health bars). The top-center yellow badge stacks `ROUND 1 OF 3`, a giant redundant `1`, `EXCHANGE 1 OF 10`, and `YOUR LEAD`. Static `0 JUDGES` counters burn prime top-center real estate despite never changing mid-exchange.
    - **Contrast**: White numerals (`88 / 88`, `104 / 104`) over bright yellow `BODY` bars fail legibility at a glance.
    - **Clutter/Micro-text**: The `LAST EXCHANGE` strip crams microscopic RNG math (`rolled 45, needed 90`, `the same Slip · 64% · rolled again`, `NO COVER · protects the body, not the head`) that is barely legible at 720p and reads like raw debug output.
    - **Broken row alignment (00:12–00:13)**: `YOU: Steps in` sits on the far left (`BEAT 1`) while `IRON: LEAD · Uppercut` sits alone on the right (`BEAT 2`), leaving awkward empty diagonal gaps.
    - **Modal dump (00:03)**: The `CRITICAL` pick drawer slams 7 dense stat cards onto the bottom half simultaneously for ~1 second while the ring above turns opaque white.

12. **[00:00–00:18] Camera & Framing — Completely dead static wide shot**
    The camera never moves for the entire 18 seconds: no punch-in when range closes from `MID` to `CLOSE` (**00:12**), no subtle tracking/breathing, no zoom on `CRITICAL` (**00:03**), no impact shake (**00:05, 00:10, 00:16**). Wide red/blue corner turnbuckles consume the left/right edges while the fighters occupy a tiny ~20% strip in the center.

13. **[00:03, 00:06–00:09, 00:13–00:14, 00:17–00:18] Pacing — Uneven rhythm and abrupt cutoff**
    Slow dead air during `IRON IS CHOOSING ...` (**00:08–00:10, 00:14**) contrasts awkwardly with blink-and-you-miss-it spikes like the ~1-second `CRITICAL` screen flash (**00:03**) and the sub-second triple-beat counter resolution (**00:13–00:14**). Footage also terminates abruptly mid-cross at **00:18**.

---

### Scores

- **Animation:** 3 / 10
- **Hit Feedback:** 1.5 / 10
- **Effects:** 1 / 10
- **HUD:** 3 / 10
- **Overall:** 2.5 / 10

---

### Concrete Changes to Reach 10 / 10

#### 1. Animation & Boxing Mechanics
- **Chain combo transitions instead of resetting to idle:** Blend directly from Beat N follow-through into Beat N+1 anticipation (e.g., Jab retraction loads the hip for Body Jab/Cross; Uppercut recovery loads the rear shoulder for Cross) using additive upper-body layers and hip-twist continuity.
- **Bind animation states strictly to combat outcomes:**
  - `no defence` / `NO COVER` must visually drop or split the defender’s guard so the head/body opening is unmistakable before contact.
  - `Block low` must visibly pin elbows/gloves to the ribs and leave the chin exposed; never blend back into high guard while `Block low` is active.
  - `SLIPPED` must play a full off-line head/torso slip with the opponent’s punch visibly whistling past the ear/rib.
  - `STOPPED` counter-intercepts (like **00:14**) must play a dedicated beat where Iron visibly starts his Left Hook windup and gets snapped back mid-swing by Silk’s faster Check Hook.
- **Fix spacing, contact, and footwork:**
  - Enforce minimum root separation in `CLOSE` range so lead boots never interpenetrate; author proper inside-fighting stances (lead feet offset outside/inside, compact hook/uppercut arcs) so gloves land cleanly on chin/ribs instead of passing through forearms.
  - Drive every punch from the ground up: pivot the lead foot on hooks, drive the rear heel/hip on crosses and uppercuts, tuck the chin behind the lead shoulder, and keep the non-punching glove glued to the cheek.
  - Animate actual stepping footwork (`Steps in` / `Back off`) with weight shift and grounded contact shadows under each individual boot (or real-time directional cast shadows), deleting the single floating pelvis oval.

#### 2. Hit Feedback & Audio
- **Author a full layered SFX pass:** Distinct leather thuds (light jab vs. heavy cross/uppercut/hook), muffled guard thumps, glove air-whooshes, canvas foot scuffs, breath exhales/grunts on heavy hits, counter/critical sting, subtle crowd swell on clean combos, and crisp UI ticks.
- **Add tiered hitstop, recoil, and micro-shake:**
  - Light hit (`Jab`): 2–3 frames hitstop, sharp head-tilt recoil, tiny 2–3px directional camera kick.
  - Heavy/Counter/Unblocked hit (`Cross`, `-12 Uppercut`, `Finisher Check Hook`): 5–7 frames hitstop, strong head-whip + neck/torso follow-through + knee dip, 6–10px directional camera shake, subtle chromatic/vignette pulse on criticals.
  - Body shot (`Body Jab`): visible midsection crunch, elbows snapping inward, brief stagger.
  - Guard block: braced recoil pushing the defender’s shoulders back slightly without head snap.

#### 3. VFX (On-Style, Readable, Non-Obscuring)
- **Delete the 00:03 clip-art comic burst and full-ring white washout.**
- **Build a cohesive cel-shaded / stylized boxing VFX language** matching the fighters’ inked outlines:
  - Directional white/gold impact flash + tight shock ring strictly at the exact glove-to-target contact point (sized proportionally to damage, never covering faces).
  - Stylized sweat droplets / mist spray bursting along the punch’s velocity vector on clean head hits.
  - Subtle 2–3 frame motion-smear arcs along hook/uppercut trajectories so fast punches read instantly.
  - Muted blue/white radial pulse on guarded hits to visually distinguish blocked vs. clean connections at a glance.
  - For `CRITICAL` openings: dim the ring background slightly with a dramatic spotlight/vignette on the fighters (never white fog) and add a sleek, brief rim-light / stance-flash cue on the opening without covering the fighters’ faces.

#### 4. HUD & UI Art Direction
- **Give the fight 65–70% of screen height:** Collapse the permanently open bottom panel. Only slide up the card/choice tray when the player is actively making a pick; during live exchange playback, show only a compact, sleek broadcast-style HUD so the fighters are large, clear, and well above the bottom frame edge.
- **Fix the HP desync bug immediately:** Tie health bar fills and numeric displays directly to the exact hit-contact event frame (with a white/red delayed damage-drain tail bar so every landed punch reads viscerally on the meter right on impact).
- **Clean up hierarchy & typography:**
  - Remove duplicate fighter names (keep one clean top broadcast bar: Name, Head/Body bars, Stamina/Guard pips, compact Round/Exchange indicator; move Judge scorecards to between-rounds or a minimal badge).
  - Fix contrast on `BODY` bars (dark numerals or darker amber/ochre bar fill with high-contrast text).
  - Strip raw RNG debug strings (`rolled 45, needed 90`, `the same pick`) out of the primary combat view (hide detailed roll math behind an optional hover tooltip or collapsible log). Replace the wordy `LAST EXCHANGE` table with clean, scannable beat icons (`Jab ✓`, `Body Jab ✗ Slipped`, `Counter Cross 💥`) that animate in sync with each punch.
  - Fix the diagonal beat-row offset when a movement beat (`Steps in`) pairs with an attack beat.

#### 5. Camera, Framing & Pacing
- **Dynamic broadcast boxing camera:**
  - Frame tighter on the fighters (crop out excessive empty turnbuckle margins) and give generous floor space below their boots so feet never touch UI chrome.
  - Smoothly dolly/zoom in ~15–20% when switching from `MID` to `CLOSE` range, and widen slightly for `LONG` range.
  - Add subtle handheld sway/breathing and quick directional push-ins on `CRITICAL` triggers and `FINISHER` / counter-intercept beats.
- **Tighten beat timing and cadence:**
  - Give every landed punch, slip, and counter-intercept enough dwell/hold time (minimum ~0.45–0.65s per beat, longer ~0.8–1.0s on counter-stops and finishers) so the eye can read anticipation → contact → reaction cleanly before the next beat fires.
  - Trim idle wait dead air during AI choices (`IRON IS CHOOSING ...`) and keep fighters actively feinting/bouncing in guard while thinking so the ring never freezes.

---
## Checked by Claude (S596) against frames of the same film
- Defect 9 (health bar desync) is FALSE: frames at 11.5 s / 12.5 s show Silk HEAD 115 / 122 both times, and 103 / 122 at 14.5 s
  after the -12 uppercut. Gemini misread the small numbers (there is no "96 / 103"). Lesson: its motion notes hold up, its
  reads of small HUD numbers must be checked on a frame before anyone fixes them.
- Audio silence: the film was recorded with the Dummy audio driver (PC rule: no sound in tests), so silence is the recorder,
  not the game. The game has 13 fight sounds (Fight4Sound.gd).
