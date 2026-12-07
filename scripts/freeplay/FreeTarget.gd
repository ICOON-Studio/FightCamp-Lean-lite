extends Node3D
## PRACTICE1 (S604): a BODY as the mark of a FreeBoxer (the bag's place in FREE PLAY): he faces it, keeps his distance
## (keep_m) and measures his glove against it at the punch's contact. The body is two round targets read from its bones every
## time: the head (a ball round the Head bone) and the trunk (a capsule from spine_02 to spine_04). touch_off(g) = metres
## from the glove's middle to the nearer surface (<= the glove's own size = on it); take_hit hands the hit to its owner
## (`on_hit`: the dummy's reaction, or the player's when the dummy's jab lands) and returns "landed" / "blocked".
##   setup(boxer_dict, on_hit: Callable(zone, power, kind, from_node) -> String)

const FreeFeet := preload("res://scripts/freeplay/FreeFeet.gd")
const HEAD_R := 0.11
const TRUNK_R := 0.16
var keep_m := 0.62            # two men never closer than this, hips to hips (FreeBoxer reads it)

var bx: Dictionary
var skel: Skeleton3D
var body: Node3D
var on_hit: Callable
var last_zone := ""
var _head := -1
var _chest := -1
var _belly := -1


func setup(b: Dictionary, cb: Callable) -> void:
	bx = b
	skel = b["skel"]
	body = b["node"]
	on_hit = cb
	_head = FreeFeet.bone(skel, "Head|head")
	_chest = FreeFeet.bone(skel, "spine_04|Spine2|spine_05")
	_belly = FreeFeet.bone(skel, "spine_02|Spine1|Spine")
	follow()


## Stands where the body stands (FreeBoxer faces and keeps away from `position`).
func follow() -> void:
	if body != null:
		position = Vector3(body.position.x, 0.0, body.position.z)


func _at(i: int) -> Vector3:
	return skel.global_transform * skel.get_bone_global_pose(i).origin


func head_at() -> Vector3:
	return _at(_head) + Vector3(0, 0.05, 0)


func touch_off(g: Vector3) -> float:
	var h := g.distance_to(head_at()) - HEAD_R
	var a := _at(_belly)
	var b := _at(_chest)
	var ab := b - a
	var t := clampf((g - a).dot(ab) / maxf(ab.length_squared(), 0.0001), 0.0, 1.0)
	var tr := g.distance_to(a + ab * t) - TRUNK_R
	# the zone by height: a glove over the chest bone is at the head (a jab that meets the shoulder line is a head shot)
	last_zone = "head" if g.y > b.y + 0.04 else "body"
	return minf(h, tr)


func take_hit(_g: Vector3, power: float, kind: String, from: Node3D) -> String:
	if on_hit.is_valid():
		return str(on_hit.call(last_zone, power, kind, from))
	return "landed"
