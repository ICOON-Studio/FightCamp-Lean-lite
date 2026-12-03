shader_type canvas_item;
// WOMENART1 (S596): the corner colours swapped on a men's frame - the career books HIS boxer in the red corner, the frames
// dress the man on his spot in blue. Saturated kit blue (trunks, gloves) -> the kit red and back, by hue; skin, boots, hair
// and the white trim are not touched (thresholds checked on the men's frames: docs/WOMENART1_RESULT.md).

vec3 rgb2hsv(vec3 c) {
	vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
	vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
	vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
	float d = q.x - min(q.w, q.y);
	float e = 1.0e-10;
	return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}

vec3 hsv2rgb(vec3 c) {
	vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
	vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
	return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

void fragment() {
	vec4 t = texture(TEXTURE, UV);
	vec3 h = rgb2hsv(t.rgb);
	bool blue = h.x > 0.55 && h.x < 0.72 && h.y > 0.45 && h.z > 0.25;
	bool red = (h.x < 0.03 || h.x > 0.95) && h.y > 0.62 && h.z > 0.45;
	if (blue) {
		h.x = fract(h.x - 0.6167 + 1.0);
	} else if (red) {
		h.x = fract(h.x + 0.6167);
	}
	COLOR = vec4((blue || red) ? hsv2rgb(h) : t.rgb, t.a) * COLOR;
}
