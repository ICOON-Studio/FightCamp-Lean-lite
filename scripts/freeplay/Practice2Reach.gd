extends SceneTree
## PRACTICE2 (S615, Part 1 MEASURE FIRST): the distances at which every punch key lands on the dummy in the practice room,
## stepping the gap from the closest the room allows (FreeTarget.keep_m) to 2 m in 5 cm steps. Run on main's code it is the
## BEFORE table (the uppercut lands at no distance); run after the rebuild it is the AFTER table. One line per cell, then a
## band a row (lands from .. to ..) and a markdown table for docs/PRACTICE2_RESULT.md.
##   python ops/Tools/godot_slot.py run --who ziva -- <godot.exe> --headless --audio-driver Dummy --fixed-fps 30 --path .
##       --script res://scripts/freeplay/Practice2Reach.gd

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const K := preload("res://scripts/freeplay/FreeKeys.gd")

const STEP_M := 0.05
const FAR_M := 2.0
const FIXED_FPS := 30
## [action, body, what the row is] - the brief's seven punch keys (both uppercuts) each to the head and to the body.
const ROWS := [
	["fp_jab", false, "jab / head"], ["fp_jab", true, "jab / body"],
	["fp_cross", false, "cross / head"], ["fp_cross", true, "cross / body"],
	["fp_lead_hook", false, "lead hook / head"], ["fp_lead_hook", true, "lead hook / body"],
	["fp_rear_hook", false, "rear hook / head"], ["fp_rear_hook", true, "rear hook / body"],
	["fp_uppercut", false, "rear uppercut / head"], ["fp_uppercut", true, "rear uppercut / body"],
	["fp_upper_l", false, "lead uppercut / head"], ["fp_upper_l", true, "lead uppercut / body"],
	["fp_overhand", false, "overhand / head"], ["fp_overhand", true, "overhand / body"],
]

var fp: Control
var mod_action := "fp_back"
var new_api := false
var sheet: Dictionary = {}


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	fp = FreePlay.open(root, {"room": "practice"})
	fp.scripted = true
	await _frames(20)
	var ks: GDScript = load("res://scripts/freeplay/FreeKeys.gd")
	var consts: Dictionary = ks.get_script_constant_map()
	new_api = consts.has("BODY_MOD")
	if new_api:
		mod_action = str(consts["BODY_MOD"])   # the new body modifier (CTRL); on main it is S held
	var c0: float = fp.ring.mark.keep_m
	print("REACH_SHEET fps=%d closest the room allows %.3f m, to %.2f m in %.0f cm steps" % [FIXED_FPS, c0, FAR_M, STEP_M * 100.0])
	var dists: Array = []
	var g := c0
	while g <= FAR_M + 0.001:
		dists.append(snappedf(g, 0.001))
		g += STEP_M
	for row in ROWS:
		await _sweep(str(row[0]), bool(row[1]), str(row[2]), dists)
	print("REACH_TABLE")
	print("| punch | lands from | lands to | band | misses |")
	print("|---|---|---|---|---|")
	for row in ROWS:
		var rec: Dictionary = sheet[str(row[2])]
		var lands: Array = rec["lands"]
		var band := "none" if lands.is_empty() else "%.2f .. %.2f m" % [lands[0], lands[-1]]
		print("| %s | %s | %s | %s | %s |" % [str(row[2]),
			"n/a" if lands.is_empty() else "%.2f" % float(lands[0]), "n/a" if lands.is_empty() else "%.2f" % float(lands[-1]),
			band, str(rec["misses"])])
	print("REACH_SHEET DONE")
	quit(0)


func _sweep(action: String, body: bool, what: String, dists: Array) -> void:
	var b = fp.ring.boxer
	var rec := {"lands": [], "misses": [], "cells": {}}
	sheet[what] = rec
	for d in dists:
		await _stand(float(d))
		if new_api:
			b.press(action, body)
		else:
			if body:
				b.hold(mod_action, true)
			b.press(action)
			if body:
				b.hold(mod_action, false)
		var ev: Array = []
		var n0: int = b.events.size()
		for i in 180:
			await process_frame
			if b.events.size() > n0 and (bool(b.take.get("hit_done", false)) or str(b.take.get("kind", "")) != "punch"):
				break
		ev = b.events[-1] if b.events.size() > n0 else []
		var out := "none"
		var off := 9.0
		if not ev.is_empty():
			out = str(ev[3])
			off = float(ev[4])
		rec["cells"][str(d)] = [out, off]
		if out == "landed" or out == "blocked" or out == "rocked":
			rec["lands"].append(float(d))
		else:
			rec["misses"].append(float(d))
		print("REACH_CELL %-20s %.2f %s %.2f" % [what, float(d), out, off])
	if rec["lands"].is_empty():
		print("REACH_BAND %-20s NONE (lands at no distance)" % what)
	else:
		print("REACH_BAND %-20s %.2f .. %.2f m (%d of %d cells)" % [what, float(rec["lands"][0]), float(rec["lands"][-1]),
			rec["lands"].size(), rec["cells"].size()])
	var room: Array = fp.ring.reach_of(action, body) if fp.ring.has_method("reach_of") else []
	print("REACH_ROOM %-20s the room measured %s" % [what, str(room)])


## The player square to the dummy at `dist`, both of them back in their bounce (FreeBoxer._settle + the dummy's own place).
func _stand(dist: float) -> void:
	var ring = fp.ring
	var b = ring.boxer
	var d = ring.dummy
	var node: Node3D = ring.boxers[0]["node"]
	var dn: Node3D = ring.boxers[1]["node"]
	d.boxer.held = {}
	d.boxer.buffered = ""
	d.boxer._settle()
	dn.position = ring.PRACTICE_AT[1]
	d.boxer.wait()
	d.target.follow()
	b.held = {}
	b.buffered = ""
	b._settle()
	node.position = dn.position + Vector3(0.0, 0.0, -dist)
	ring.player_mark.follow()
	b.face_bag(0.0)
	d.boxer.face_bag(0.0)
	b.wait()
	await _frames(3)
