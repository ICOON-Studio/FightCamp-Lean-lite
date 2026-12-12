extends SceneTree
## S617 (owner: "many resolution do not happen on his turn, it seems it just skips his plays"): real bouts played as the screen plays
## them - up to each question the player is asked, then on. Every card both men play must be shown exactly once, with the result the
## rules gave it (the beats of the whole bout built at once are the truth). CONTROL: the cut as v0.609.32 made it must lose some.
##   <godot> --headless --audio-driver Dummy --path . --script res://tests/md_chunk_test.gd

const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const MDBot := preload("res://scripts/rules/mmaduel/MDBot.gd")
const MDBeatList := preload("res://scripts/fight3d/md/MDBeatList.gd")
const MDChunk := preload("res://scripts/fight3d/md/MDChunk.gd")
const PAIRS := [["fighter_kickboxer", "fighter_pressure_boxer"], ["fighter_pressure_boxer", "fighter_bjj_technician"], ["fighter_chain_wrestler", "fighter_kickboxer"], ["fighter_bjj_technician", "fighter_chain_wrestler"]]


func _initialize() -> void:
	var tune = MDContent.load_ruleset("v19t21")
	var lost := {true: 0, false: 0}
	var cards := 0
	var asked := 0
	for i in 8:
		var p: Array = PAIRS[i % 4]
		for held_back in [true, false]:
			var st: Dictionary = MDRules.new_bout(tune, p[0], p[1], 6170 + i)
			var bots := [MDBot.new("GREEDY", 11 + i, {}), MDBot.new("GREEDY", 77 + i, {})]
			var seen: Array = []
			var shown := 0
			var held := -1
			while true:
				var q: Dictionary = {}
				while true:   # the other man's answers, as the screen asks them
					q = MDRules.pending(st)
					if q.what == "over" or int(q.who) == 0:
						break
					_answer(st, q, bots[1])
				var asking: bool = q.what != "over"
				var cut: Dictionary = MDChunk.cut(st.log, shown, held, {"t": q.what, "k": q.k} if asking else null) if held_back else {"from": shown, "to": st.log.size(), "held": -1}
				held = int(cut.held)
				for b in MDBeatList.build(st.log, int(cut.from), int(cut.to), ["A", "B"], 0.0, _pos(st.log, int(cut.from))).beats:
					if str(st.log[int(b.line)].t) == "SLOT":
						seen.append(_say(b))
				shown = st.log.size()
				if not asking:
					break
				asked += 1
				_answer(st, q, bots[0])
			var truth: Array = []
			for b in MDBeatList.build(st.log, 0, -1, ["A", "B"]).beats:
				if str(st.log[int(b.line)].t) == "SLOT":
					truth.append(_say(b))
			if held_back:
				cards += truth.size()
			for x in truth:
				if seen.count(x) != 1:
					lost[held_back] += 1
			if seen.size() != truth.size():
				lost[held_back] += absi(seen.size() - truth.size())
	print("MD CHUNK: %d cards over 8 bouts, %d questions: %d shown wrong or not at all; as v0.609.32 cut it: %d" % [cards, asked, lost[true], lost[false]])
	var ok: bool = lost[true] == 0 and lost[false] > 20 and cards > 200
	print("MD CHUNK: %d failures" % (0 if ok else 1))
	quit(0 if ok else 1)


func _answer(st: Dictionary, q: Dictionary, bot) -> void:
	var v = bot.answer(st, q)
	match str(q.what):
		"commit":
			MDRules.commit(st, q.who, v if v != null else [])
		"read":
			MDRules.read(st, q.who, v)
		"react":
			MDRules.react(st, q.who, v)
		"discard":
			MDRules.discard(st, q.who, v)


func _say(b: Dictionary) -> String:
	return "%d %s %s %s dmg%d %s" % [int(b.line), b.kind, str(b.get("card", "")), b.result, int(b.get("dmg", 0)), str(b.get("to", ""))]


func _pos(log: Array, i: int) -> String:
	for j in range(mini(i, log.size() - 1), -1, -1):
		if str(log[j].t) == "SLOT" and str(log[j].get("at", "")) != "":
			return str(log[j].at)
	return "STANDING"
