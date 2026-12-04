extends RefCounted
## NARREXE1 (S597): the fight's narrator, words part 1 of 3 (the cast, the bank, the helpers every line uses).
## TWO HOMES OF ONE THING: proto/twohands/narrate4.js (the web page) and scripts/rules/fight4/F4Narrate*.gd (the .exe) say the
## same words from the same log lines. A change to one is made in the other the same day; tests/fight4_narrate_test.gd plays
## proto/twohands/tools/narrate4_dump.mjs's outputs and must show 0 differences. Pure: no UI, no audio, reads the game log only.
## Text markup: [[k|words]] = words in fighter k's colour (k 0 / 1), [[g|..]] dim, [[d|..]] a defence; plain() strips it.

const D := preload("res://scripts/rules/fight4/F4Data.gd")

## two voices, never real commentators (Ludo speech presets)
const CAST := {"pbp":{"voice":"Eric","delivery":"live boxing commentator, excited, fast"},"an":{"voice":"George","delivery":"boxing analyst, calm, knowing"}}
## key -> spoken variants (pbp_* play-by-play, an_* analyst, nm_<kind>_<fighter id> a line with a name); = narrate4.js BANK
const BANK := {
	"pbp_kd": ["Down he goes!","He's down! He's on the canvas!","Knockdown! What a shot!","Down! The referee is counting!"],
	"pbp_crit": ["Oh, flush!","What a shot, right on the button!","Huge punch! He felt that one!","Bang! Clean as you like!"],
	"pbp_hurt": ["He's hurt!","He's in trouble now!","His legs have gone!"],
	"pbp_counter": ["Countered!","Caught him coming in!","Beautiful counter!"],
	"pbp_feint_bit": ["He sells the feint, and he bites!","Sold the fake, and he bought it!","Feint, and he jumped at it!"],
	"pbp_feint_held": ["He shows the feint. No sale.","Tries the fake. Nobody bites."],
	"pbp_trade": ["They trade!","Both men let them go!","He fires straight back!"],
	"pbp_stopped": ["Stops the combination dead!","Cut him off in the middle of it!"],
	"pbp_clinch": ["Ties him up.","Into the clinch.","Holding on now."],
	"pbp_warn": ["The referee warns him for holding.","Referee steps in, a warning there."],
	"pbp_deduct": ["And the referee takes a point!"],
	"pbp_guardbreak": ["The guard breaks!","Smashed right through the guard!"],
	"pbp_body": ["Digs to the body.","Downstairs, good shot.","Right into the ribs."],
	"pbp_jab": ["Snaps the jab.","Pops the jab home.","Jab lands."],
	"pbp_land": ["That one lands.","Good shot.","Lands it clean.","Snaps the head back."],
	"pbp_slip": ["He throws, and hits nothing but air!","He swings, and the man is gone!","Nothing but air!"],
	"pbp_block": ["All on the gloves.","Blocked, tight guard.","Fires right into the gloves."],
	"pbp_miss": ["Nothing clean lands.","Swinging and missing.","Not much landing there."],
	"pbp_breath": ["A quiet moment.","Catching his breath."],
	"pbp_bell": ["There's the bell!","That's the end of the round.","Bell, back to the corners."],
	"pbp_ko": ["It's all over!","That's it, it's over!"],
	"pbp_draw": ["The judges call it a draw."],
	"an_kd_hurt": ["A crit on a hurt head. That's what puts a man down.","He was already hurt, and the big one finished the job."],
	"an_counter": ["Caught him while he was punching. Counters land harder.","That's the counter. He waited, and he made him pay."],
	"an_trade_crit": ["Hit while he was throwing. Punches coming in hurt twice.","He walked onto that one."],
	"an_feint": ["The feint pulled his defence early. The real punch found him.","He's selling the fakes, and the other man keeps buying."],
	"an_read": ["Same defence again. He's being read.","He keeps giving the same answer, and now it costs him."],
	"an_wrong_slip": ["A slip only beats straight punches.","That one comes round the side. A slip cannot beat it."],
	"an_wrong_roll": ["A roll beats hooks. That was straight down the middle.","The straight punch went right through the roll."],
	"an_wrong_block": ["He went to the body, under the high guard.","Guard up top, punch downstairs."],
	"an_wrong_low": ["He went upstairs, over the low guard.","Guard down low, and it came over the top."],
	"an_guard": ["Nothing gets through that guard.","He's got to find a way around those gloves."],
	"an_tired": ["He's tired now. Everything gets slower.","Running low on gas, and it shows."],
	"an_hurt": ["He is hurt. One more big shot could put him down.","Hurt now. He has to survive this."],
	"an_body": ["The body work is adding up.","Those body shots will slow him down later."],
	"an_dictate": ["He's dictating now. The other man can't get going.","Three in a row. He owns the lead."],
	"an_trade": ["The quicker punch wins the trade.","First one there wins it."],
	"an_round_kd": ["The knockdown won him that round."],
	"an_round_power": ["The heavy shots won that round.","Fewer punches, but the big ones landed."],
	"an_round_volume": ["He simply did more.","Busier, and more accurate. His round."],
	"an_round_close": ["Close round. It came down to damage."],
	"an_fight": ["He found the pattern and kept going back to it.","In the end, the cleaner work won it."],
	"nm_kd_silk": ["Silk puts him down!"],
	"nm_kd_iron": ["Iron puts him down!"],
	"nm_kd_ghost": ["Ghost puts him down!"],
	"nm_round_silk": ["Round to Silk."],
	"nm_round_iron": ["Round to Iron."],
	"nm_round_ghost": ["Round to Ghost."],
	"nm_win_silk": ["Silk wins it!"],
	"nm_win_iron": ["Iron wins it!"],
	"nm_win_ghost": ["Ghost wins it!"],
}
const RANGE := ["", "Close", "Mid", "Long", "out of reach"]
const MVW := {"in": "Step in", "back": "Step back", "circle": "Circle out"}
const NB := "\u00a0"
const MINUS := "\u2212"
const ANS := "^(\\S+) answers: (.*)$"
const VOICE_DIR := "res://assets/audio/voice/narr/"

static var _rx: Dictionary = {}


static func rx(p: String) -> RegEx:
	if not _rx.has(p):
		var r := RegEx.new()
		r.compile(p)
		_rx[p] = r
	return _rx[p]


## JS re.test(s)
static func t(p: String, s) -> bool:
	return rx(p).search(js(s)) != null


## JS re.exec(s) groups: [] when no match, a group that did not take part is null
static func ex(p: String, s) -> Array:
	var m: RegExMatch = rx(p).search(js(s))
	if m == null:
		return []
	var out: Array = []
	for i in m.get_group_count() + 1:
		out.append(m.get_string(i) if m.get_start(i) >= 0 else null)
	return out


## JS String(x) for the values the log carries (an integer float prints as an int, a missing value as "undefined")
static func js(v) -> String:
	if v == null:
		return "undefined"
	if typeof(v) == TYPE_FLOAT or typeof(v) == TYPE_INT:
		return n(v)
	return str(v)


static func n(v) -> String:
	if v == null:
		return "null"
	if typeof(v) == TYPE_FLOAT:
		return D.num(v)
	return str(v)


## the field is there and not null (JS x != null)
static func has(l: Dictionary, k: String) -> bool:
	return l.has(k) and l[k] != null


## JS truthiness of a value
static func jt(v) -> bool:
	if v == null:
		return false
	match typeof(v):
		TYPE_BOOL:
			return v
		TYPE_INT, TYPE_FLOAT:
			return v != 0
		TYPE_STRING, TYPE_STRING_NAME:
			return str(v) != ""
	return true


static func f(l: Dictionary, k: String) -> bool:
	return jt(l.get(k))


## l.t || ''
static func tx(l) -> String:
	return str(l.get("t", "")) if l is Dictionary and jt(l.get("t")) else ""


static func voice_file(key: String, i: int) -> String:
	return "snd/voice/%s_%d.ogg" % [key, i + 1]


## the .exe's copy of a voice file (the web's snd/voice/<key>_<n>.ogg)
static func res_path(file: String) -> String:
	return VOICE_DIR + file.get_file()


static func plain(s) -> String:
	return rx("\\[\\[[\\dgdaq]\\|([^\\]]*)\\]\\]").sub(str(s) if jt(s) else "", "$1", true)


static func pn(id, C: Dictionary) -> String:
	return str(C[id].n) if id != null and C.has(id) else js(id)


static func lc(s: String) -> String:
	return s.substr(0, 1).to_lower() + s.substr(1)


static func cap(s: String) -> String:
	return s.substr(0, 1).to_upper() + s.substr(1)


static func land(l: Dictionary) -> bool:
	return l.get("res") == "hit" or l.get("res") == "crit"


static func spd(c: Dictionary) -> int:
	return 4 - int(c.w)


## RANGE[Math.min(4, d)]
static func rng(d) -> String:
	if d == null:
		return "undefined"
	var i: int = mini(4, int(d))
	return RANGE[i] if i >= 0 else "undefined"


## the player is YOU; k: 0 / 1. N.spec (the .exe's watched bout, not on the web): nobody is "you", both men by name
static func me(N: Dictionary, k) -> bool:
	return k == N.me and not N.get("spec", false)


static func Who(N: Dictionary, k) -> String:
	return "You" if me(N, k) else str(N.names[k])


static func who(N: Dictionary, k) -> String:
	return "you" if me(N, k) else str(N.names[k])


static func Whose(N: Dictionary, k) -> String:
	return "Your" if me(N, k) else str(N.names[k]) + "'s"


static func whose(N: Dictionary, k) -> String:
	return "your" if me(N, k) else str(N.names[k]) + "'s"


static func vb(N: Dictionary, k, you: String, he: String) -> String:
	return you if me(N, k) else he


static func tk(k, s: String) -> String:
	return "[[%s|%s]]" % [js(k), s]


static func head(N: Dictionary, l: Dictionary) -> String:
	return tk(l.k, ("%s %s" % [Whose(N, l.k), pn(l.get("id"), N.CARDS)]).to_upper())


static func hp(N: Dictionary, l: Dictionary) -> String:
	return tk(l.k, pn(l.get("id"), N.CARDS).to_upper())


static func card(N: Dictionary, id) -> Dictionary:
	return N.CARDS[id] if id != null and N.CARDS.has(id) else {}


static func res_word(N: Dictionary, l: Dictionary) -> String:
	if l.get("res") == "blocked" and t("HIS GUARD BREAKS", tx(l)):
		return "blocked, GUARD BROKEN"
	if land(l):
		return MINUS + js(l.get("dmg")) + (" CRIT" if l.res == "crit" else "")
	if l.get("res") == "slipped":
		return "rolled" if card(N, l.get("id")).get("line") == "hook" else "slipped"
	if l.get("res") == "miss":
		return "missed"
	if l.get("res") == "checked":
		return "CHECKED"
	if l.get("res") == "jammed":
		return "JAMMED"
	return js(l.get("res"))


## JS s.replace(a, b): the first match only
static func rep1(s: String, a: String, b: String) -> String:
	var i: int = s.find(a)
	return s if i < 0 else s.substr(0, i) + b + s.substr(i + a.length())


## JS Array.find / filter(..).at(-1)
static func first(arr: Array, fn: Callable):
	for x in arr:
		if fn.call(x):
			return x
	return null


static func last(arr: Array, fn: Callable):
	for i in range(arr.size() - 1, -1, -1):
		if fn.call(arr[i]):
			return arr[i]
	return null


static func took_of(P: Array) -> Array:
	var tt: Array = [0, 0]
	for l in P:
		if land(l):
			tt[1 - int(l.k)] += int(l.dmg) if jt(l.get("dmg")) else 0
	return tt


static func fresh_round() -> Dictionary:
	return {"mine": {"slipped": 0, "rolled": 0, "blocked": 0, "short": 0, "landed": {}}, "ans": {}, "ansHit": {}, "cnt": [0, 0]}


## a narrator for one bout. o: { ids (pool ids, for the name lines), names, me (the player's index), CARDS, TUNE, have }
static func new_narrator(o: Dictionary) -> Dictionary:
	return {"ids": o.get("ids") if o.get("ids") != null else ["", ""], "names": o.names, "me": 0 if o.get("me") == null else o.me,
		"CARDS": o.get("CARDS") if o.get("CARDS") != null else D.CARDS, "TUNE": o.get("TUNE") if o.get("TUNE") != null else {},
		"have": o.get("have"), "spec": o.get("spec", false), "used": {}, "round": 1, "lastAn": -9, "ex": 0, "ans": [[], []], "streak": [0, 0], "tired": [0, 0],
		"beatSpoke": 0, "spoke": [], "beat": null, "tp": [], "rs": fresh_round(), "rl": [], "last": "",
		"bout": {"kd": [], "crits": [0, 0], "landed": [0, 0], "ans": [{}, {}], "punished": [{}, {}]}}


## THE VOICE: the next unused variant of a key in this round, or null (silent). have: null = every key, else a Dictionary set
static func say(N: Dictionary, key):
	if key == null or not BANK.has(key) or (N.have != null and not N.have.has(key)):
		return null
	if not N.used.has(key):
		N.used[key] = []
	var used: Array = N.used[key]
	var free: Array = []
	for i in BANK[key].size():
		if not used.has(i):
			free.append(i)
	if free.is_empty():
		return null
	var i: int = free[(int(N.ex) * 7 + int(N.round) * 3) % free.size()]
	used.append(i)
	var v: Dictionary = {"key": key, "i": i, "file": voice_file(key, i), "text": BANK[key][i]}
	N.spoke.append({"r": N.round, "f": v.file})
	return v


static func name_key(N: Dictionary, kind: String, k):
	var id: String = str(N.ids[k]) if k != null and k >= 0 and k < N.ids.size() and jt(N.ids[k]) else ""
	return "nm_%s_%s" % [kind, id] if id != "" and BANK.has("nm_%s_%s" % [kind, id]) else null
