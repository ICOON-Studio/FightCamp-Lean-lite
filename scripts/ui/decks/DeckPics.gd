extends RefCounted
## DECKS1: a deck picture (assets/decks/*.webp) as a texture - the imported resource when the editor has imported it, else the
## raw webp read from the pack (export_presets include_filter carries assets/decks/*), so a fresh checkout shows it too.

static var _cache := {}


static func tex(path: String) -> Texture2D:
	if _cache.has(path):
		return _cache[path]
	var t: Texture2D = null
	if ResourceLoader.exists(path):
		t = load(path)
	elif FileAccess.file_exists(path):
		var img := Image.new()
		if img.load_webp_from_buffer(FileAccess.get_file_as_bytes(path)) == OK:
			img.generate_mipmaps()
			t = ImageTexture.create_from_image(img)
			t.resource_path = path   # (a runtime texture keeps its file name for the test's painted meta)
	_cache[path] = t
	return t
