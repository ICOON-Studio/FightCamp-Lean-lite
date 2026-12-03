extends Node
## FIGHTNET2 (S597): the watch mode's HTTP to the card-fight server. The public test site lets in only signed-in testers who
## agreed to its notice (proto/twohands/site/public_server.mjs): the player types his email and tester code ONCE, the site's
## cookie (30 days) is kept in user://fightnet.cfg - never the code, never in the repo. A local server (127.0.0.1, node
## proto/twohands/site/f4_server.mjs) needs no sign-in. Every call is an HTTPRequest child, freed when it answers.

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const CFG := "user://fightnet.cfg"
const PUBLIC := "https://punchers-chance-test.onrender.com"

var host := PUBLIC
var cookie := ""
var email := ""
var last_error := ""
var last_code := 0


func _init() -> void:
	var c := ConfigFile.new()
	if c.load(CFG) == OK:
		host = str(c.get_value("net", "host", PUBLIC))
		cookie = str(c.get_value("net", "cookie", ""))
		email = str(c.get_value("net", "email", ""))


func save() -> void:
	var c := ConfigFile.new()
	c.set_value("net", "host", host)
	c.set_value("net", "cookie", cookie)
	c.set_value("net", "email", email)
	c.save(CFG)


## "https://x/watch4.html?bout=b7" -> host "https://x", id "b7"; a bare "b7" keeps the host
static func parse_link(link: String) -> Dictionary:
	var t := link.strip_edges()
	var out := {"host": "", "id": ""}
	var re := RegEx.create_from_string("^(https?://[^/?#]+)")
	var m := re.search(t)
	if m:
		out.host = m.get_string(1)
	var rb := RegEx.create_from_string("[?&]bout=([A-Za-z0-9_-]+)")
	var mb := rb.search(t)
	if mb:
		out.id = mb.get_string(1)
	elif RegEx.create_from_string("^[A-Za-z0-9_-]+$").search(t):
		out.id = t
	return out


func local() -> bool:
	return host.contains("127.0.0.1") or host.contains("localhost")


## one call: {code, text, json, headers}; code 0 = no answer (last_error says why)
func call_host(path: String, method := HTTPClient.METHOD_GET, body := "", form := false, redirects := 4) -> Dictionary:
	var h := HTTPRequest.new()
	h.max_redirects = redirects
	h.timeout = 25.0
	add_child(h)
	var hdr := PackedStringArray()
	if cookie != "":
		hdr.append("Cookie: " + cookie)
	if form:
		hdr.append("Content-Type: application/x-www-form-urlencoded")
	var err := h.request(host.trim_suffix("/") + path, hdr, method, body)
	if err != OK:
		h.queue_free()
		last_error = "Could not call %s (error %d)." % [host, err]
		return {"code": 0}
	var res: Array = await h.request_completed
	h.queue_free()
	last_code = int(res[1])
	var text := (res[3] as PackedByteArray).get_string_from_utf8()
	var out := {"code": last_code, "text": text, "headers": res[2]}
	if int(res[0]) != HTTPRequest.RESULT_SUCCESS:
		last_error = "No answer from %s (%s)." % [host, ["ok", "chunked", "can't connect", "can't resolve", "connection lost", "TLS", "no response", "too big", "too big", "redirects", "timeout"][clampi(int(res[0]), 0, 10)] if int(res[0]) < 11 else str(res[0])]
		out.code = 0
		return out
	if last_code == 401:
		last_error = "Sign in first: your email and your tester code."
	elif last_code == 403:
		last_error = "Agree to the test notice first."
	elif last_code >= 400:
		last_error = "The server said %d." % last_code
	var j = JSON.parse_string(text) if text.begins_with("{") or text.begins_with("[") else null
	if j != null:
		out.json = D.norm(j)
		if typeof(out.json) == TYPE_DICTIONARY and out.json.has("error"):
			last_error = str(out.json.error)
	return out


func get_json(path: String) -> Dictionary:
	return await call_host(path)


## the site's cookie from a Set-Cookie header ("" when none)
static func cookie_of(headers: PackedStringArray) -> String:
	for h in headers:
		if h.to_lower().begins_with("set-cookie:"):
			var v := h.substr(11).strip_edges()
			var pair := v.split(";")[0]
			if pair.begins_with("pc=") and pair.length() > 3:
				return pair
	return ""


## email + code -> the cookie ('' = signed in, else why not)
func sign_in(mail: String, code: String) -> String:
	var body := "email=%s&code=%s" % [mail.strip_edges().uri_encode(), code.strip_edges().uri_encode()]
	var r: Dictionary = await call_host("/_signin", HTTPClient.METHOD_POST, body, true, 0)
	var c := cookie_of(r.get("headers", PackedStringArray()))
	if c == "":
		return last_error if int(r.get("code", 0)) == 0 else "That code or email is not right (or too many tries: wait a minute)."
	cookie = c
	email = mail.strip_edges()
	save()
	return ""


## the test notice still to agree to: {hash, text}; {} when agreed (or nothing to agree to)
func notice() -> Dictionary:
	var r: Dictionary = await call_host("/agent4.html", HTTPClient.METHOD_GET, "", false, 0)
	var t := str(r.get("text", ""))
	if not t.contains("/_agree"):
		return {}
	var mh := RegEx.create_from_string("name=\"hash\" value=\"([0-9a-f]+)\"").search(t)
	var mp := RegEx.create_from_string("(?s)<pre>(.*?)</pre>").search(t)
	var txt := mp.get_string(1) if mp else ""
	for pair in [["&lt;", "<"], ["&gt;", ">"], ["&quot;", "\""], ["&#39;", "'"], ["&amp;", "&"]]:
		txt = txt.replace(pair[0], pair[1])
	return {"hash": mh.get_string(1) if mh else "", "text": txt}


func agree(hash: String) -> String:
	var r: Dictionary = await call_host("/_agree", HTTPClient.METHOD_POST, "hash=" + hash.uri_encode(), true, 0)
	var c := cookie_of(r.get("headers", PackedStringArray()))
	if c == "":
		return last_error if last_error != "" else "The site did not take the agreement."
	cookie = c
	save()
	return ""
