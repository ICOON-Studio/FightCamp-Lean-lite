shader_type canvas_item;
// HOLOFIX1 (S597, owner: "fix the holo everywhere"): OUR holo picture (assets/ui/body/holo_m.png / holo_f.png) with up to two parts lit
// through its part mask (holo_<sex>_mask.png: index * 32, BodyFigure.MASK_KEYS order; 0 above the neck = the head). A tint is a
// COLOUR blend (the muscles keep their light) plus a thin flat coat (0.38); white brightens (0.75). The same rules and numbers as
// tools/holo_web.py + proto/twohands/f4_holo.js (the web home). UV = the picture's own 0..1 (an AtlasTexture crop keeps it).
// Parts: 0 head, 1 body, 2 arms, 3 legs, 4 chin, 5 templeL, 6 templeR, 7 topR, 8 gut, 9 ribsL, 10 ribsR; -1 = none.
uniform sampler2D part_mask : filter_nearest;
uniform vec4 head_a = vec4(0.5, 0.0664, 0.0716, 0.0616);   // the baked anchor: cx, cy, rx, ry
uniform int part_a = -1;
uniform vec4 col_a : source_color = vec4(1.0, 0.23, 0.19, 1.0);
uniform bool white_a = false;
uniform int part_b = -1;
uniform vec4 col_b : source_color = vec4(1.0, 0.23, 0.19, 1.0);
uniform bool white_b = false;
// CARDFACE6B (his OK on Q-S294-395): a defence card - the picture dimmed a little (brightness .7, saturation .75), its covered
// part a firm flat coat (0.5) with the colour screened over it (0.85): f4_holo.js .h4cov, the same numbers
uniform bool cover = false;
const float NECK_Y = 0.175;
const float ZONE_Y = 0.3;
const float GUT_X = 0.065;
const float RIB_X = 0.03;

float lum(vec3 c) { return dot(c, vec3(0.3, 0.59, 0.11)); }
vec3 clip_col(vec3 c) {
	float l = lum(c);
	float n = min(c.r, min(c.g, c.b));
	float x = max(c.r, max(c.g, c.b));
	if (n < 0.0) { c = l + (c - l) * l / (l - n); }
	if (x > 1.0) { c = l + (c - l) * (1.0 - l) / (x - l); }
	return c;
}
bool in_part(int p, vec2 uv, int lv) {
	if (p < 0) { return false; }
	bool head = lv == 0 && uv.y < NECK_Y;
	bool body = lv == 1 && uv.y >= NECK_Y * 0.9;
	if (p == 0) { return head; }
	if (p == 1) { return body; }
	if (p == 2) { return lv >= 2 && lv <= 5 && uv.y >= NECK_Y * 0.9; }
	if (p == 3) { return lv == 6 && uv.y >= NECK_Y * 0.9; }
	if (p == 4) { return head && uv.y > head_a.y + ZONE_Y * head_a.w; }
	if (p == 5) { return head && uv.x < head_a.x; }
	if (p == 6) { return head && uv.x >= head_a.x; }
	if (p == 7) { return head && uv.y < head_a.y - ZONE_Y * head_a.w; }
	if (p == 8) { return body && abs(uv.x - 0.5) < GUT_X; }
	if (p == 9) { return body && uv.x < 0.5 - RIB_X; }
	if (p == 10) { return body && uv.x > 0.5 + RIB_X; }
	return false;
}
vec3 tint(vec3 c, vec3 t, bool white) {
	if (white) { return mix(c, vec3(1.0), 0.75); }
	if (cover) {
		vec3 f = mix(c, t, 0.5);
		return mix(f, vec3(1.0) - (vec3(1.0) - f) * (vec3(1.0) - t), 0.85);
	}
	vec3 hue = clip_col(t + (lum(c) - lum(t)));
	return mix(mix(c, hue, 0.95), t, 0.38);
}
void fragment() {
	vec4 c = COLOR;   // Godot 4: the texture already times the vertex colour / modulate
	int lv = int(floor(texture(part_mask, UV).r * 255.0 / 32.0 + 0.5));
	if (c.a > 0.0) {
		if (cover) { c.rgb = mix(vec3(lum(c.rgb)), c.rgb, 0.75) * 0.7; }
		bool la = in_part(part_a, UV, lv);
		bool lb = in_part(part_b, UV, lv);
		if (la) { c.rgb = tint(c.rgb, col_a.rgb, white_a); }
		if (lb) { c.rgb = tint(c.rgb, col_b.rgb, white_b); }
		// the web's coat is an opaque layer through the part's mask; the picture is see-through (alpha ~0.67): firm it up
		if (cover && (la || lb)) { c.a = mix(c.a, 1.0, 0.6); }
	}
	COLOR = c;
}
