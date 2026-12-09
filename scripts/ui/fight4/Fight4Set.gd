extends RefCounted
## WOMENART1 (S596): WHICH PICTURE SET the ring draws. The men's set (assets/fight4/men, Fight4Pics + Fight4LayerData) or,
## when two women box (career mode: his boxer's sex; women only ever box women), the women's set (assets/fight4/women,
## Fight4PicsW + Fight4LayerDataW: the same runs rendered with the women's pair, tools/pics2d_*.gd set=w). A women's bout
## never falls back to a man's frame: a run the women's set lacks is simply not in its table, so the ring takes the
## fallback it already has for a missing run. TITLE > NEW FIGHT stays the men's house bout.

const Pics := preload("res://scripts/ui/fight4/Fight4Pics.gd")
const LD := preload("res://scripts/ui/fight4/Fight4LayerData.gd")
const PicsW := preload("res://scripts/ui/fight4/Fight4PicsW.gd")
const LDW := preload("res://scripts/ui/fight4/Fight4LayerDataW.gd")

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")

static var women := false   # set by Fight4Screen.start_bout, as Kit.she
static var red_me := false  # career: his boxer is in the red corner (fight night, the result page) - the men's frames get the kit swap
static var force_women := false   # tests / stills only: a house bout drawn with the women's set
## MMAGEAR1 (S608, owner: "if it is mma fight do not use the boxing gear"): the men re-rendered in the MMA kit (own gloves in the
## corner colours, bare feet, short trunks), same names and places as the men's set (tools/mmagear1_align.py). Set by the
## Puncher's Chance screen from FightKit (the one place that picks the kit); a picture the MMA set has is drawn from it.
static var mma := false
const MMA_DIR := "res://assets/fight4/men_mma/"
const MMA_LD_DIR := "res://assets/fight4/men_mma/layers/"
const MMA_LIFE_DIR := "res://assets/fight4/men_mma/life/"


## the bout opens: career = his booked bout (his boxer in the red corner), women = two women box
static func career(on: bool, two_women: bool) -> void:
	women = two_women or force_women
	red_me = on
	mma = false   # the card fight is boxing
	Kit.ME = Kit.RED if on else Kit.BLUE
	Kit.HIM = Kit.BLUE if on else Kit.RED


## the men's frames dress you blue; in the career you are red: the ring swaps the kit colours on the picture (kit_swap.gdshader).
## The women's set is rendered with the kits already swapped (pics2d_*.gd kit=swap): no shader there.
static func needs_swap() -> bool:
	return red_me and not women


static func runs() -> Dictionary:
	return PicsW.RUNS if women else Pics.RUNS


static func dir() -> String:
	return PicsW.DIR if women else Pics.DIR


static func frames(run: String) -> Array:
	var out: Array = []
	var r := runs()
	if not r.has(run):
		return out
	var x: Array = r[run]
	for i in (x[2] as Array).size():
		out.append("%s_%d.webp" % [x[0], i])
	return out


static func ld_dir() -> String:
	return LDW.DIR if women else LD.DIR


static func ld_runs() -> Dictionary:
	return LDW.RUNS if women else LD.RUNS


static func ld_pos() -> Dictionary:
	return LDW.POS if women else LD.POS


static func ld_front() -> Dictionary:
	return LDW.FRONT if women else LD.FRONT


## A two-man frame's path: the MMA kit's copy when the bout is MMA and it exists, else the set's own.
static func pic(f: String) -> String:
	if mma and not women and ResourceLoader.exists(MMA_DIR + f):
		return MMA_DIR + f
	return dir() + f


## A waiting picture's path (Fight4Ring's life layers, Fight4LifeData rows): the MMA kit's copy when the bout is MMA and it
## exists (MMAGEAR1D: assets/fight4/men_mma/life/, same names, same table), else the set's own.
static func life_pic(dir_default: String, key: String) -> String:
	if mma and not women and ResourceLoader.exists(MMA_LIFE_DIR + key + ".webp"):
		return MMA_LIFE_DIR + key + ".webp"
	return dir_default + key + ".webp"


## A one-man layer's path, the same way.
static func ld_pic(f: String) -> String:
	if mma and not women and ResourceLoader.exists(MMA_LD_DIR + f):
		return MMA_LD_DIR + f
	return ld_dir() + f
