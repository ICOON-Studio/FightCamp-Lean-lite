shader_type canvas_item;
// MMAPORT4 (S607): menubg.mjs film grain (alpha 22 / 255, new noise every frame) and the vignette (clear at 35% of the height,
// black .72 at 95%), as one layer: the grain under the vignette.
uniform float grain = 0.086;
uniform float vig = 0.72;
float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void fragment() {
	vec2 px = floor(UV * vec2(1920.0, 1080.0));
	float n = h(px + floor(TIME * 24.0) * 17.0);
	float r = length((UV - 0.5) * vec2(1920.0, 1080.0)) / 1080.0;
	float v = smoothstep(0.35, 0.95, r) * vig;
	float a = 1.0 - (1.0 - grain) * (1.0 - v);
	COLOR = vec4(vec3(n * grain * (1.0 - v) / max(a, 0.0001)), a);
}
