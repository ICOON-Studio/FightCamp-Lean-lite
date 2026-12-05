extends RefCounted
## THINKLIFE2 (S596): each boot's canvas point per picture (tools/pics2d_life_feet.py). GENERATED - do not edit.
## set -> "<dir>/<run>" -> one string a frame, "x,w,g,l;..." in 480 px picture units (unflipped).

const _MEN := preload("res://scripts/ui/fight4/Fight4FeetDataM.gd")     # NIGHTRED598: the men's and the women's tables
const _WOMEN := preload("res://scripts/ui/fight4/Fight4FeetDataW.gd")   # are two files (500-line rule)
const M: Dictionary = _MEN.M
const W: Dictionary = _WOMEN.W


static func rows(women: bool) -> Dictionary:
	return W if women else M
