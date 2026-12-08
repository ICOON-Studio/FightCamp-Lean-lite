shader_type canvas_item;
// MMAPORT4 (S607): the page's backdrop-filter blur (menu panels, the pause over the fight, the settings background): what is under
// this rect, blurred through the screen texture's mipmaps, darkened and desaturated. No glow.
uniform sampler2D screen_tex : hint_screen_texture, filter_linear_mipmap;
uniform float lod = 3.0;
uniform float dim = 0.5;
uniform float sat = 1.0;
void fragment() {
	vec4 c = textureLod(screen_tex, SCREEN_UV, lod);
	float g = dot(c.rgb, vec3(0.299, 0.587, 0.114));
	COLOR = vec4(mix(vec3(g), c.rgb, sat) * dim, COLOR.a);
}
