shader_type canvas_item;
// MMAPORT4 (S607): OUR holo (assets/ui/body/holo_m.png) with its head, body and legs each lit at once - the HOLOFIX1 rules of
// scripts/ui/fight4/holo_part.gdshader (the same mask, neck line, colour blend + 0.38 coat, white flash 0.75), widened from two lit
// parts to the three an MMA plate needs (f4_holo.js holoFig lit: head / body / legs). A colour with alpha 0 = that part unlit.
uniform sampler2D part_mask : filter_nearest;
uniform vec4 col_head : source_color = vec4(0.0);
uniform vec4 col_body : source_color = vec4(0.0);
uniform vec4 col_legs : source_color = vec4(0.0);
uniform int white_part = -1;
const float NECK_Y = 0.175;
float lum(vec3 c) { return dot(c, vec3(0.3, 0.59, 0.11)); }
vec3 clip_col(vec3 c) {
	float l = lum(c);
	float n = min(c.r, min(c.g, c.b));
	float x = max(c.r, max(c.g, c.b));
	if (n < 0.0) { c = l + (c - l) * l / (l - n); }
	if (x > 1.0) { c = l + (c - l) * (1.0 - l) / (x - l); }
	return c;
}
vec3 tint(vec3 c, vec3 t) {
	vec3 hue = clip_col(t + (lum(c) - lum(t)));
	return mix(mix(c, hue, 0.95), t, 0.38);
}
void fragment() {
	vec4 c = COLOR;
	int lv = int(floor(texture(part_mask, UV).r * 255.0 / 32.0 + 0.5));
	if (c.a > 0.0) {
		int part = -1;
		if (lv == 0 && UV.y < NECK_Y) { part = 0; }
		else if (lv == 1 && UV.y >= NECK_Y * 0.9) { part = 1; }
		else if (lv == 6 && UV.y >= NECK_Y * 0.9) { part = 3; }
		vec4 t = part == 0 ? col_head : (part == 1 ? col_body : (part == 3 ? col_legs : vec4(0.0)));
		if (t.a > 0.0) { c.rgb = tint(c.rgb, t.rgb); }
		if (part >= 0 && part == white_part) { c.rgb = mix(c.rgb, vec3(1.0), 0.75); }
	}
	COLOR = c;
}
