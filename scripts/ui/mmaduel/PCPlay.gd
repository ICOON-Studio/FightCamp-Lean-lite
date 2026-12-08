extends RefCounted
## MMAPORT4 (S607): the play-out of the events (web/play.mjs play(), MMAART1 + MMAART2): before the first turn of a round the tale of
## the tape (round 1) and the ROUND n slam with the bell; each event applied and drawn; a card that resolves plays its clip on the
## rendered men and the screen goes on at the clip's contact frame (the impact, the stamps and the numbers land with the hit); the
## round card at ROUND_END; the finish at OVER; the page's DELAY after each event (SPEED scales it, Space skips); the men back in
## their guard before the next question. Esc's PAUSE holds it between steps. u = the screen (PunchersChance).

const ART := preload("res://scripts/ui/mmaduel/PCArt.gd")
const HF := preload("res://scripts/ui/mmaduel/PCHitFx.gd")
const SHOW := preload("res://scripts/ui/mmaduel/PCShow.gd")
const D := preload("res://scripts/ui/mmaduel/PCDecor.gd")


static func _hold(u) -> void:
	while u.paused and u.is_inside_tree():
		await u.get_tree().process_frame


static func _wait(u, s: float) -> void:
	var t0: int = Time.get_ticks_msec()
	while Time.get_ticks_msec() - t0 < s * 1000.0 and not u.skip and u.is_inside_tree():
		await u.get_tree().process_frame
		await _hold(u)


static func run(u) -> void:
	var gen: int = u.play_gen
	var log: Array = u.st.log
	while u.shown < log.size():
		await _hold(u)
		if gen != u.play_gen or not u.is_inside_tree():
			return
		var ev: Dictionary = log[u.shown]
		var s: Dictionary = u.snaps[u.shown]
		var live: bool = not u.skip
		if ev.t == "START" and u.bell and live:
			u.render(s, null)
			if u.opening:
				await SHOW.opening(u)
			await SHOW.round_slam(u, int(s.round))
			u.bell = false
		if ev.t == "START":
			u.opening = false
		D.apply(u, ev, s, false)
		u.render(s, null)
		u.art.speed = float(u.speed)
		var job: Dictionary = ART.scene_for(log, u.snaps, u.shown, u.human) if live else {}
		if not job.is_empty():
			var hj: Dictionary = HF.slot_hit(log, u.shown)
			var no: int = u.art.enqueue(job)
			var t0: int = Time.get_ticks_msec()
			while u.art.contact_no < no and Time.get_ticks_msec() - t0 < 2200 and not u.skip and u.is_inside_tree():
				await u.get_tree().process_frame
			if not hj.is_empty() and not u.skip:
				u.decor.fx_done[hj.j] = true
				HF.fire(u, u.snaps[hj.j], hj)
		if ev.t == "ROUND_END" and live:
			await SHOW.round_card(u, s, int(ev.r))
		if ev.t == "OVER" and live:
			await SHOW.finish(u, u.st)
		if gen != u.play_gen:
			return
		var dl: float = float(u.DELAY.get(ev.t, 0)) / 1000.0 / float(u.speed)
		if dl > 0.0 and not u.skip:
			await _wait(u, dl)
		u.shown += 1
	if not u.skip:
		var t1: int = Time.get_ticks_msec()
		while not u.art.quiet() and Time.get_ticks_msec() - t1 < 3000 and u.is_inside_tree():
			await u.get_tree().process_frame
	u.skip = false
	if gen == u.play_gen:
		u._done_playing()
