extends RefCounted
## S493 ONE PALETTE (operator Q-251: "i have no idea , do it and i will judge"; the S490 census in
## ops/AgentComms/board_attach/Q-S294-251_2_README.md). Every screen colour comes from here: 19 colours picked from the main
## gym screen (his S430 rule: the gym is the master look), named by JOB, plus 3 shade rules, the button-state multipliers,
## the band table and the move-tier table. Wood, slate, planks and buttons stay WoodKit textures, never a colour.
## No other menu or HUD script writes a colour value: tests/palette_guard_test.gd counts them and only lets the count fall.

# --- surfaces -------------------------------------------------------------------------------------------------------
const PAGE := Color("#1a1512")      # 1 page, top bar, sunk slot; every empty bar track and pip slot
const CARD := Color("#2e3234")      # 2 a card's slate (S501 C418-C420 "darker than they should": was #242728)
const TILE := Color("#414342")      # 3 a tile or row inside a card (S501: was #353635)
const HOVER := Color("#2b241d")     # 4 a hover card or a message
const WOOD := Color("#4c362a")      # 5 the wood frame's base (on screen the frame is the texture)
const LINE := Color("#4c4b45")      # 6 tile edges and the rim of a track - decoration only

# --- words ----------------------------------------------------------------------------------------------------------
const TEXT := Color("#eee2ce")      # 7 words and numbers
const MUTED := Color("#b1a084")     # 8 quieter words
const HEADER := Color("#e6bd55")    # 9 card titles, money, the 0-100 ring - words only, never a fill
const ACCENT := Color("#6fa0e6")    # 10 your side and your edits - never selection
const GOOD := Color("#2cb56f")      # 11 gained / good, as WORDS (always with + or a rising mark)
const BAD := Color("#ff7a66")       # 12 lost / bad, as WORDS (always with - or a falling mark)
const WARN := Color("#cf9245")      # 14 needs you / a limit is close (always with the warning mark); dark text on it

# --- buttons and choice ---------------------------------------------------------------------------------------------
const ACTION := Color("#991d1c")    # 13 the one button a card wants pressed (Hire, Sign, Book, CONTINUE)
const SECOND := Color("#442f24")    # 15 a second button (dark wood)
const CHOSEN := Color("#c8a585")    # 16 what you are on: a tan tab, or a 3 px tan edge plus a tick corner

# --- fills ----------------------------------------------------------------------------------------------------------
const GOOD_FILL := Color("#239058") # 17 a good bar or fill
const BAD_FILL := Color("#df4639")  # 18 a bad bar or fill
const ELITE := Color("#b08eea")     # 19 the top band

## Nothing: a see-through black (Color.TRANSPARENT is see-through WHITE, which fringes when tweened or blended).
const CLEAR := Color(0, 0, 0, 0)

## No tint: a modulate multiplier that leaves a picture as it is (never a colour on screen). S496 ONELOOK1.
const FULL := Color(1, 1, 1, 1)
## A lit band (brighter than its picture: the plan band under the mouse). A multiplier, not a colour on screen.
const LIT_MUL := Color(1.7, 1.7, 1.7)
## The gold the Go button's tan tab is tinted with (a multiplier on the wood picture).
const GO_TINT := Color(1.0, 0.84, 0.46)

## Depiction, not chrome (S496 ONELOOK1): the real belts of the no-gi road, the black belt's red bar, its stripe tape.
const BELTS := {"white": Color("#f4f5f6"), "blue": Color("#2f5fd0"), "purple": Color("#7b3fc4"),
	"brown": Color("#7a4a25"), "black": Color("#151515")}
const BELT_BAR_RED := Color("#c62832")
const STRIPE_ON := Color(1, 1, 1, 1)
const STRIPE_OFF := Color("#4a4a4a")

## Every career page sits on ONE wall: the painted gym at ONE exposure (S496 ONELOOK1, operator: "the lightining on some
## the stills on the board are darker than others"). Was 0.68 on most pages, 0.30 on a fighter's Overview, 1.0 on the bout
## page, 0.22 on the office. A modulate multiplier on the photo, not a colour on screen.
const WALL_EXPOSURE := Color(1.0, 0.98, 0.96)   # S501 C418-C420 "why is the lighting so dimm": was 0.68 on a photo of mean 46/255 (shown ~31); the photos are lifted to ~85 (gamma 0.6) and shown whole

## Words drawn ON a light fill (the amber warning, the tan chosen tab).
const ON_LIGHT := PAGE
## The three inks for words on a LIGHT plate (a tan tab, an amber or gold tag). A page builder writes them; the ink pass
## (WoodKit.ink) swaps each for its chalk twin - TEXT, MUTED, ACCENT - wherever the word sits on something dark (S496).
const PAPER_INK := Color("#241f1a")
const PAPER_MUTED := Color("#5d5243")
const PAPER_BLUE := Color("#27589e")
## S533 Q-S294-287 "C clipboard": the guide's clipboard (GuideClipboard) - warm paper on a wooden board, the job now on a band.
const CLIP_PAPER := Color("#f4efe2")
const CLIP_BOARD := Color("#8a5a2b")
const CLIP_BAND := Color("#ffe39a")
const CLIP_METAL := Color("#a9a9b0")
const CLIP_METAL_EDGE := Color("#6e6e76")
const CLIP_TITLE := Color("#c8312b")
## The corner's eye ring map (RingTopDown, P4P S531): the canvas and the ropes seen from above.
const RING_CANVAS := Color("#3b4a57")
const RING_ROPE := Color("#cfd6dd")
# --- the card fight (scripts/ui/fight4) and the decks page (scripts/ui/decks) ---------------------------------------
## NIGHTRED598 (nightly 4 Dec, palette_guard_test): the S596/S597 card-fight screens wrote their colours in place. They moved
## here as they were - the same value, byte for byte (his HUD pick, look C) - under the name each file gave it (F4_<FILE>_<NAME>),
## the deck colours by deck, and the rest by their value. One name per value; the comment says which files use it.
const F4_RGBA_0_0_0_75 := Color(0, 0, 0, 0.75)   # DeckCards
const F4_1A2238 := Color("#1a2238")   # DeckCards, Booth, Resolve
const F4_3A4560 := Color("#3a4560")   # DeckCards, DeckPanel
const F4_RGBA_0_0_0_60 := Color(0, 0, 0, 0.6)   # DeckPanel
const F4_WHITE := Color.WHITE   # DeckPanel, Answer, Booth, BoothHist, CardSeat, Fx, FxLooks, Hand, Holo, Hud, HudCall, Kit, Resolve, ResolveKit
const F4_1B2234 := Color("#1b2234")   # DeckPanel
const F4_FFB547 := Color("#ffb547")   # DeckPanel
const F4_AEB8CC := Color("#aeb8cc")   # DeckPanel
const DECK_BOXING := "#c8202c"   # DecksData, BoothKit
const DECK_KICKBOXING := "#e0661c"   # DecksData
const DECK_MUAYTHAI := "#b8326e"   # DecksData
const DECK_WRESTLING := "#2f7d3a"   # DecksData
const DECK_BJJ := "#5a3fb0"   # DecksData
const DECK_MMA := "#1f5fbf"   # DecksData
const DECK_KARATE := "#6b7488"   # DecksData
const F4_232B3F := Color("#232b3f")   # DecksScreen, Over, Watch, WatchBar, WatchPick
const F4_05070C := Color("#05070c")   # DecksScreen, Booth, BoothHist
const F4_55607A := Color("#55607a")   # Answer, ResolveKit
const F4_RGBA_62_62_66_75 := Color(0.62, 0.62, 0.66, 0.75)   # Answer
const F4_2F7BFF := Color("#2f7bff")   # Booth
const F4_FF3B4A := Color("#ff3b4a")   # Booth, BoothHist, Resolve, ResolveKit
const F4_BOOTH_GOLD := Color("#ffd200")   # Booth, BoothHist, Resolve
const F4_BOOTH_NAVY := Color(0.043, 0.063, 0.125, 0.96)   # Booth
const F4_BOOTH_DARK := Color(0.02, 0.027, 0.047, 0.96)   # Booth
const F4_BOOTH_CYAN := Color("#3dd9ff")   # Booth, Resolve
const F4_BOOTH_WARM := Color("#ffe08a")   # Booth, BoothHist
const F4_BOOTH_GREY := Color("#c3cad8")   # Booth, BoothHist
const F4_111111 := Color("#111111")   # Booth, ResolveKit
const F4_2E2600 := Color("#2e2600")   # Booth
const F4_D8DEEA := Color("#d8deea")   # Booth, BoothHist
const F4_E6EBF5 := Color("#e6ebf5")   # Booth, BoothHist
const F4_B3121D := Color("#b3121d")   # Booth
const F4_A86A00 := Color("#a86a00")   # Booth
const F4_RGBA_0_0_0_66 := Color(0, 0, 0, 0.66)   # BoothHist, CardSeat
const F4_0B1020 := Color("#0b1020")   # BoothHist, HandLay
const F4_3D8BFF := Color("#3d8bff")   # BoothHist, Resolve, ResolveKit
const F4_HEX_1D5FD6 := "#1d5fd6"   # BoothKit
const F4_HEX_0B3FA8 := "#0b3fa8"   # BoothKit
const F4_HEX_A3101C := "#a3101c"   # BoothKit
const F4_HEX_8AB8FF := "#8ab8ff"   # BoothKit
const F4_HEX_FF7A84 := "#ff7a84"   # BoothKit
const F4_RGBA_2_3_5_60 := Color(0.02, 0.03, 0.05, 0.6)   # Bottom, HudCall
const F4_RGBA_100_100_100_10 := Color(1, 1, 1, 0.10)   # Bottom
const F4_CARDSEAT_SEAT_BG := Color(0.02, 0.027, 0.047, 0.77)   # CardSeat
const F4_CARDSEAT_CREAM := Color("#fff2d6")   # CardSeat
const F4_CARDSEAT_DMG := Color("#ff5a4f")   # CardSeat, HandLay
const F4_CARDSEAT_STAM := Color("#2fd677")   # CardSeat, Hand
const F4_CARDSEAT_STAM_INK := Color("#06210f")   # CardSeat
const F4_CARDSEAT_CRIT := Color("#ffc83a")   # CardSeat
const F4_CARDSEAT_LABEL := Color("#d7deeb")   # CardSeat
const F4_COVER_BLUE := Color("#2f7bff")   # CardFace: what a defence covers (CARDFACE6B; cardface.js COVER)
const F4_RGBA_0_0_0_67 := Color(0, 0, 0, 0.67)   # CardSeat
const F4_RGBA_0_0_0_88 := Color(0, 0, 0, 0.88)   # CardSeat
const F4_RGBA_0_0_0_0 := Color(0, 0, 0, 0)   # CardSeat
const F4_RGBA_0_0_0_65 := Color(0, 0, 0, 0.65)   # CardSeat
const F4_RGBA_0_0_0_85 := Color(0, 0, 0, 0.85)   # CardSeat, Panels
const F4_FF9D93 := Color("#ff9d93")   # CardSeat
const F4_RGBA_4_6_9_85 := Color(0.04, 0.055, 0.086, 0.85)   # CardSeat
const F4_RGBA_100_100_100_20 := Color(1, 1, 1, 0.2)   # CardSeat
const F4_HEX_5AA0FF := "#5aa0ff"   # Fx
const F4_HEX_06204ACC := "#06204acc"   # Fx
const F4_HEX_9FC4FF := "#9fc4ff"   # Fx
const F4_HEX_FF5D5D := "#ff5d5d"   # Fx
const F4_HEX_FFC83A := "#ffc83a"   # Fx
const F4_HEX_3A2A0088 := "#3a2a0088"   # Fx
const F4_HEX_FF9A3C := "#ff9a3c"   # Fx
const F4_HEX_4A1800CC := "#4a1800cc"   # Fx
const F4_HEX_000000EE := "#000000ee"   # Fx
const F4_HEX_C58CFF := "#c58cff"   # Fx
const F4_HEX_2A0A4AAA := "#2a0a4aaa"   # Fx
const F4_FULL := 1.0   # Fx
const F4_FXLOOKS_INK := Color("#0a0d17")   # FxLooks, Resolve
const F4_RGBA_84_86_92_80 := Color(0.84, 0.86, 0.92, 0.8)   # FxLooks
const F4_RGBA_100_100_100_75 := Color(1, 1, 1, 0.75)   # FxLooks, Shadows
const F4_E0202C := Color("#e0202c")   # FxLooks
const F4_GAUGE_LOST := Color(0.0, 0.0, 0.0, 0.6)   # Gauge
const F4_GAUGE_LOST_RIM := Color(1, 1, 1, 0.22)   # Gauge
const F4_2A3242 := Color("#2a3242")   # Hand
const F4_0B1A10 := Color("#0b1a10")   # Hand
const F4_8590A8 := Color("#8590a8")   # Hand
const F4_FF4A4A := Color("#ff4a4a")   # HandLay
const F4_FF9A3C := Color("#ff9a3c")   # HandLay
const F4_3CCF7A := Color("#3ccf7a")   # HandLay
const F4_C58CFF := Color("#c58cff")   # HandLay
const F4_5AA0FF := Color("#5aa0ff")   # HandLay
const F4_RGBA_100_54_50_47 := Color(1.0, 0.54, 0.5, 0.47)   # HandLay
const F4_FF8A80 := Color("#ff8a80")   # HandLay
const F4_HOLO_CALM := Color("#6fd3ff")   # Holo
const F4_HOLO_BADGE := Color(0.04, 0.07, 0.12, 0.9)   # Holo
const F4_D8323F := Color("#d8323f")   # Holo
const F4_5A3A10 := Color("#5a3a10")   # Holo
const F4_RGBA_2_3_5_94 := Color(0.02, 0.03, 0.05, 0.94)   # Hud, LookC
const F4_E23B4A := Color("#e23b4a")   # Hud
const F4_5B2FA0 := Color("#5b2fa0")   # Hud
const F4_2A3147 := Color("#2a3147")   # Hud
const F4_RGBA_5_6_10_92 := Color(0.05, 0.06, 0.10, 0.92)   # Hud
const F4_RGBA_2_3_5_82 := Color(0.02, 0.03, 0.05, 0.82)   # HudCall
const F4_RGBA_2_3_5_0 := Color(0.02, 0.03, 0.05, 0.0)   # HudCall, LookC
const F4_BG := Color("#0f1218")   # Kit
const F4_PAN := Color("#161c2b")   # Kit
const F4_PAN2 := Color("#1c2335")   # Kit
const F4_SUNK := Color("#0e1320")   # Kit
const F4_LINE := Color("#2d3a57")   # Kit, Resolve
const F4_EDGE := Color("#34405e")   # Kit
const F4_TXT := Color("#e9edf5")   # Kit
const F4_DIM := Color("#8d99b3")   # Kit
const F4_GOLD := Color("#ffc83a")   # Kit
const F4_RED := Color("#ff5d5d")   # Kit
const F4_BLUE := Color("#5aa0ff")   # Kit
const F4_GRN := Color("#3ccf7a")   # Kit
const F4_ORG := Color("#ff9a3c")   # Kit
const F4_PUR := Color("#c58cff")   # Kit
const F4_INK := Color("#1a1a1a")   # Kit
const F4_CLEAR := Color(0, 0, 0, 0)   # Kit
const F4_OFF := Color("#3a3f4a")   # Kit
const F4_OFF_INK := Color("#a3aab8")   # Kit
const F4_TIP_SHADOW := Color(0, 0, 0, 0.55)   # Kit
const F4_SLAB := Color(0.03, 0.04, 0.07, 0.86)   # Kit
const F4_CAP := Color("#c8cdd8")   # Kit
const F4_CAP_PLATE := Color(0, 0, 0, 0.72)   # Kit
const F4_4A4F5C := Color("#4a4f5c")   # Kit
const F4_C9CED8 := Color("#c9ced8")   # Kit
const F4_RGBA_0_0_0_80 := Color(0, 0, 0, 0.8)   # Kit
const F4_B9C0CC := Color("#b9c0cc")   # Kit
const F4_3A4766 := Color("#3a4766")   # Kit
const F4_RGBA_2_3_5_72 := Color(0.02, 0.03, 0.05, 0.72)   # LookC
const F4_RGBA_2_3_5_55 := Color(0.02, 0.03, 0.05, 0.55)   # LookC
const F4_RGBA_3_4_7 := Color(0.03, 0.04, 0.07)   # Over
const F4_10131A := Color("#10131a")   # Over, WatchPick
const F4_RGBA_3_4_7_96 := Color(0.03, 0.04, 0.07, 0.96)   # Over
const F4_3A3320 := Color("#3a3320")   # Over
const F4_FF7A45 := Color("#ff7a45")   # Resolve
const F4_FFB020 := Color("#ffb020")   # Resolve
const F4_9FB4D6 := Color("#9fb4d6")   # Resolve
const F4_9AA6BD := Color("#9aa6bd")   # Resolve
const F4_B98CFF := Color("#b98cff")   # Resolve
const F4_FF4D5A := Color("#ff4d5a")   # Resolve
const F4_111827 := Color("#111827")   # Resolve
const F4_RGBA_2_3_5_94_2 := Color(0.02, 0.027, 0.047, 0.94)   # Resolve
const F4_5FE08E := Color("#5fe08e")   # Resolve
const F4_RGBA_2_3_5_95 := Color(0.02, 0.027, 0.047, 0.95)   # Resolve
const F4_RGBA_2_3_5_92 := Color(0.02, 0.027, 0.047, 0.92)   # Resolve
const F4_RGBA_4_5_8_94 := Color(0.04, 0.05, 0.08, 0.94)   # VerdictCard
const F4_RGBA_100_35_35 := Color(1.0, 0.35, 0.35, 1.0)   # VerdictCard (the KO ring tint)
const F4_RGBA_0_0_0_82 := Color(0, 0, 0, 0.82)   # ResolveKit
const F4_1C2436 := Color("#1c2436")   # ResolveKit
const F4_FFD9A8 := Color("#ffd9a8")   # ResolveKit (RESOLVE2: the answer card's small line)
const F4_2A3348 := Color("#2a3348")   # ResolveKit (RESOLVE2: the ANSWER tag)
const F4_RESOLVE_CLEAR := Color(0, 0, 0, 0)   # ResolveKit (RESOLVE2: the shield frame has no fill)
const F4_RGBA_100_100_100_100 := Color(1, 1, 1, 1)   # Shadows
const F4_RGBA_100_100_100_0 := Color(1, 1, 1, 0)   # Shadows
const F4_RGBA_0_0_0 := Color(0, 0, 0)   # Shadows
const F4_RGBA_2_3_5_90 := Color(0.02, 0.03, 0.05, 0.9)   # WatchBar
const F4_151A26 := Color("#151a26")   # WatchPick
const F4_1A2030 := Color("#1a2030")   # WatchPick

# --- the fight's two corners (one each, family J) --------------------------------------------------------------------
const RED_CORNER := BAD_FILL
const BLUE_CORNER := ACCENT

# --- shade rules (the only colours not in the list: each is made from a token) ---------------------------------------
const SHADOW_A := 0.6
const DIM_A := 0.5
const SINK_T := 0.4
## The gym photo darkened behind a dark page (a modulate multiplier, not a colour on screen).
const WALL_DARK := WALL_EXPOSURE   # S496: was 0.30 (the Overview read darker than every other page)
## Button states, WoodKit's own multipliers.
const HOVER_MUL := 1.18
const PRESS_MUL := 0.78
const DISABLED_A := 0.42


static func shadow() -> Color:
	return Color(PAGE, SHADOW_A)


static func dim() -> Color:
	return Color(PAGE, DIM_A)


## A token pressed in or recessed (the hatched "0 to +2" stripe, a pressed state).
static func sunk(c: Color) -> Color:
	return c.lerp(PAGE, SINK_T)


## A token at a given see-through (a glass plate, a faded line).
static func alpha(c: Color, a: float) -> Color:
	return Color(c, a)


## A see-through multiplier for modulate (a dimmed photo, a faded card): white at alpha a.
static func fade(a: float) -> Color:
	return Color(1.0, 1.0, 1.0, a)


## The button multipliers on a tint.
static func hovered(c: Color) -> Color:
	return Color(c.r * HOVER_MUL, c.g * HOVER_MUL, c.b * HOVER_MUL, c.a)


static func pressed(c: Color) -> Color:
	return Color(c.r * PRESS_MUL, c.g * PRESS_MUL, c.b * PRESS_MUL, c.a)


static func disabled(c: Color) -> Color:
	return Color(c, c.a * DISABLED_A)


# --- bands: the same values, low to high, everywhere (attributes, move tiers, body bands) ---------------------------
## [name, colour, pips lit]. Every lit pip has a 1 px PAGE outline; an empty pip is sunk PAGE with a LINE rim.
const BANDS := [["Weak", BAD_FILL, 1], ["Fair", WARN, 2], ["Solid", ACCENT, 3], ["Strong", GOOD_FILL, 4], ["Elite", ELITE, 5]]
## A move's tier on the same steps (Unlearned = no pips).
const TIERS := {"Raw": WARN, "Usable": ACCENT, "Sharp": GOOD_FILL, "Signature": ELITE}


## The band's colour by its index 0..4 (Weak..Elite).
static func band(i: int) -> Color:
	var row: Array = BANDS[clampi(i, 0, BANDS.size() - 1)]
	return row[1]


static func band_named(name: String) -> Color:
	for row in BANDS:
		if str(row[0]) == name:
			return row[1]
	return MUTED


static func tier(name: String) -> Color:
	return TIERS.get(name, MUTED)


## Gain or loss words by sign (zero reads muted).
static func signed(v: float) -> Color:
	return GOOD if v > 0.0 else (BAD if v < 0.0 else MUTED)


## The 19 by job, for the palette sheet and the guard's self-check.
static func all() -> Dictionary:
	return {"page": PAGE, "card": CARD, "tile": TILE, "hover": HOVER, "wood": WOOD, "line": LINE, "text": TEXT,
		"muted": MUTED, "header": HEADER, "accent": ACCENT, "good": GOOD, "bad": BAD, "action": ACTION, "warn": WARN,
		"second": SECOND, "chosen": CHOSEN, "good_fill": GOOD_FILL, "bad_fill": BAD_FILL, "elite": ELITE}
