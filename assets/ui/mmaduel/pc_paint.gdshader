shader_type canvas_item;
// MMAPORT4 (S607): menubg.mjs fighter(): a painting greyed .35, contrast 1.08, brightness .82, multiplied by its corner colour and
// faded out at both sides of its half of the screen (frame x, through SCREEN_UV on the 1920 frame). No glow.
uniform vec4 tint : source_color = vec4(0.31, 0.5, 0.81, 1.0);
uniform float x0 = 576.0;
uniform float half_w = 883.0;
uniform vec4 stops = vec4(0.0, 0.22, 0.58, 1.0);
void fragment() {
	vec4 c = texture(TEXTURE, UV);
	float g = dot(c.rgb, vec3(0.299, 0.587, 0.114));
	vec3 col = mix(c.rgb, vec3(g), 0.35);
	col = clamp((col - 0.5) * 1.08 + 0.5, 0.0, 1.0) * 0.82;
	col *= tint.rgb;
	float t = (SCREEN_UV.x * 1920.0 - x0) / half_w;
	float m = smoothstep(stops.x, stops.y, t) * (1.0 - smoothstep(stops.z, stops.w, t));
	COLOR = vec4(col, c.a * m * COLOR.a);
}
