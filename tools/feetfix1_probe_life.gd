extends "res://tools/pics2d_life.gd"
## FEETFIX1 (S610): the RED TEST of the .exe's life_* wait moves' feet - tools/pics2d_life.gd run call for call, each picture
## READ off the skeleton instead of drawn (tools/feetfix1_feet.gd). Same arguments as the render (art=toon set=m south=blue
## gear=mma [only=...] [times_bodyfeint=...]). Headless.
const FF := preload("res://tools/feetfix1_feet.gd")


func _frame(name: String, _who: Array = [0, 1]) -> bool:
	await FF.log_pic(self, stage, name)
	return true
