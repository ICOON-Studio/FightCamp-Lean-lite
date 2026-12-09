extends "res://tools/liveguard6_wait.gd"
## FEETFIX1 (S610): the RED TEST of the waiting take's feet - tools/liveguard6_wait.gd run call for call (the same chain, the
## same carry and rig: the same arguments as docs/liveguard6/chain.md), but each picture is READ, not drawn: the foot angle
## and toe heights of both men off the skeleton (tools/feetfix1_feet.gd), one FEETFIX_PIC line a man a picture.
## Headless is fine (no picture is drawn). Summary and the bar: tools/feetfix1_table.py.
##   <godot> --headless --path . --script res://tools/feetfix1_probe.gd -- <out_dir> <the chain.md arguments> [range=2]
const FF := preload("res://tools/feetfix1_feet.gd")


func _frame(name: String, _who: Array = [0, 1]) -> bool:
	await FF.log_pic(self, stage, name)
	return true
