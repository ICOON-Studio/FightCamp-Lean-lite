extends RefCounted
## MMAGEAR1 (S608) - THE ONE PLACE THAT PICKS WHAT A FIGHTER WEARS. Owner S608: "if it is mma fight do not use the boxing
## gear , make mma gloves and later we will specialize in other disciplines equipment depending on fight".
## A kit per discipline (ops/research/M37_DRESSING_THE_GENERATED_FIGHTER.md, the kit table): which gloves, what on the
## feet, how long the trunks' leg is. BoxerBuild dresses a body from kit_for(spec); the picture tools pass gear=<kit>.
## Pure: no nodes. A kit row names its real gear; an item not built yet (a Thai short, a gi, wrestling shoes) dresses as
## FALLBACK until it is made (his "later we will specialize"), and the row keeps what it wants under wants_<item>.
##   pick(context) -> kit name     kit(name) -> {kit, gloves, feet, trunks, top_women[, wants_<item>]}     kit_for(spec) -> kit

const KITS := {
	# Boxing: 10 oz closed gloves (assets/models/gloves/boxing_glove.glb), boxing boots, the long trunks.
	"boxing": {"gloves": "boxing", "feet": "boots", "trunks": "long", "top_women": "vest"},
	# MMA (Unified Rules): 4 oz open-finger gloves (our own, mma_glove_l/_r.glb), barefoot, short trunks, no top on men;
	# women a rash guard or sports bra.
	"mma": {"gloves": "mma", "feet": "bare", "trunks": "short", "top_women": "sports_bra"},
	# Later: each row holds its real gear; what is not built yet dresses as FALLBACK.
	"kickboxing": {"gloves": "boxing", "feet": "bare", "trunks": "short", "top_women": "sports_bra"},
	"muay_thai": {"gloves": "boxing", "feet": "bare", "trunks": "thai", "top_women": "sports_bra"},
	"bjj": {"gloves": "none", "feet": "bare", "trunks": "gi", "top_women": "gi"},
	"wrestling": {"gloves": "none", "feet": "wrestling_shoes", "trunks": "singlet", "top_women": "singlet"},
}
## What the 3D dressing can put on today (BoxerBuild, Gloves / MmaGloves, FighterKit, KitTrunks); top_women is not built.
const BUILT := {"gloves": ["boxing", "mma"], "feet": ["boots", "bare"], "trunks": ["long", "short"]}
const FALLBACK := {"gloves": "mma", "feet": "bare", "trunks": "short"}
## Games and screens whose bouts are not boxing: Puncher's Chance (proto/mmaduel, scripts/ui/mmaduel) is an MMA fight.
const GAMES := {"punchers_chance": "mma", "mmaduel": "mma"}
## GLOVE COLOUR (owner S608, Q-441: "different colour gloves for each fighter"): one colour slot per fighter. "corner" = his
## corner's glove colour for the bout (red corner red, blue corner blue: FightStage.CORNERS); a later identity colour (his
## school, his own) is one value here, "#rrggbb". The page's four fighters (their bodies): Isaiah, Victor, Lucy, Priya.
const GLOVE_COLOURS := {"mh_boxer_02": "corner", "mh_boxer_01": "corner", "mh_boxer_11": "corner", "mh_boxer_14": "corner"}
const DISCIPLINES := {"boxing": "boxing", "mma": "mma", "kickboxing": "kickboxing", "k1": "kickboxing", "muay_thai": "muay_thai",
	"muaythai": "muay_thai", "thai": "muay_thai", "bjj": "bjj", "grappling": "bjj", "wrestling": "wrestling"}


## The kit for a bout: context {game, discipline, ruleset, gear}. An explicit gear wins, then the game, then the discipline
## (or ruleset); boxing when nothing says otherwise.
static func pick(context: Dictionary) -> String:
	var gear := str(context.get("gear", ""))
	if KITS.has(gear):
		return gear
	var game := str(context.get("game", "")).to_lower()
	if GAMES.has(game):
		return GAMES[game]
	for key in ["discipline", "ruleset"]:
		var d := str(context.get(key, "")).to_lower().replace(" ", "_")
		if DISCIPLINES.has(d):
			return DISCIPLINES[d]
	return "boxing"


## The kit's row with every item resolved to what is built (see BUILT / FALLBACK).
static func kit(name: String) -> Dictionary:
	var key := name if KITS.has(name) else "boxing"
	var row: Dictionary = (KITS[key] as Dictionary).duplicate()
	row["kit"] = key
	for item in BUILT:
		if not (BUILT[item] as Array).has(str(row[item])):
			row["wants_" + item] = row[item]
			row[item] = FALLBACK[item]
	return row


## The kit a 3D fighter spec asks for (BoxerBuild): spec "gear", "game", "discipline" or "ruleset".
static func kit_for(spec: Dictionary) -> Dictionary:
	return kit(pick(spec))


## The colour of a fighter's gloves: spec "glove_colour" ("corner" or "#rrggbb") wins, then his slot in GLOVE_COLOURS (by
## his body), else his corner's colour (`corner_colour`, passed in by the dresser: this module holds no stage).
static func glove_colour(spec: Dictionary, corner_colour: Color) -> Color:
	var v := str(spec.get("glove_colour", ""))
	if v == "":
		v = str(GLOVE_COLOURS.get(str(spec.get("glb", "")).get_file().get_basename(), "corner"))
	if v != "corner" and Color.html_is_valid(v):
		return Color.html(v)
	return corner_colour
