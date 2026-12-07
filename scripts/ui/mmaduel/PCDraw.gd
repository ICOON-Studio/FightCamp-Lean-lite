extends Control
## Puncher's Chance screen (MMAPORT3): a control drawn by a Callable fn(self) - the page's bars, pips, marks and icons.

var fn: Callable


func _draw() -> void:
	if fn.is_valid():
		fn.call(self)
