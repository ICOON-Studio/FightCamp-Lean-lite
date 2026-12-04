extends SceneTree
## WALK4 (S599): THE STOP as FREE PLAY plays it - 2 steps in, the key let go, 1.2 s: per frame (30 a second) the clip, the head's
## and hips' height and the lead glove's height (the drawn pose, tools/walk_ruler.gd's record), so "a frozen statue" is read
## in numbers. Prints STOPF <i> <clip> head=<m> hips=<m> glove=<m> and STOP moving_frames=<n> of <m> (head or hips moved
## > 2 mm since the frame before) after the last step's take ends.
##   <godot> --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tools/walk4_stop.gd [-- key=fp_back]
const Ruler := preload("res://tools/walk_ruler.gd")
const FreeKeys := preload("res://scripts/freeplay/FreeKeys.gd")


func _initialize() -> void:
	await process_frame
	var r = Ruler.new(self)
	var s := {}
	for a in FreeKeys.MOVES: s[a] = str(FreeKeys.MOVES[a][0])
	r.use_set(s)
	await r._settle(self)
	var key := "fp_forward"
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("key="): key = str(a).substr(4)
	r.boxer.hold(key, true)
	var started := 0
	var mine = r.boxer.take
	while started < 2:
		await process_frame
		if not is_same(r.boxer.take, mine):
			mine = r.boxer.take
			started += 1 if str(mine.get("kind", "")) == "step" else 0
	r.boxer.hold(key, false)
	for i in 50:
		await process_frame
	r.recording = false
	var rec: Array = r.rec
	var moving := 0
	var n := 0
	var after := false
	for i in range(1, rec.size()):
		var f: Dictionary = rec[i]
		var p: Dictionary = rec[i - 1]
		if str(f["kind"]) == "wait": after = true
		var dh := absf(f["head"].y - p["head"].y)
		var dp := absf(f["hips"].y - p["hips"].y)
		var dxz := Vector2(f["hips"].x - p["hips"].x, f["hips"].z - p["hips"].z).length()
		print("STOPF %d %s head=%.4f hips=%.4f glove=%.4f dhead_mm=%.1f dhips_xz_mm=%.1f" % [i, f["clip"], f["head"].y, f["hips"].y, f["lh"].y, dh * 1000.0, dxz * 1000.0])
		if after:
			n += 1
			moving += 1 if (dh > 0.002 or dp > 0.002) else 0
	print("STOP moving_frames=%d of %d" % [moving, n])
	quit(0)
