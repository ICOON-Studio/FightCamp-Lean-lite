import sys
from PIL import Image, ImageFilter
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB'); W, H = im.size
px = im.load(); m = Image.new('L', (W, H), 0); mp = m.load()
for y in range(110, 480):
    for x in range(W):
        r, g, b = px[x, y]
        rope = (r > 150 and g < 90 and b < 90) or (b > 140 and r < 90) or (r > 175 and g > 175 and b > 175)
        post = (95 <= x <= 230 or 1110 <= x <= 1245) and y <= 470
        if rope or post: mp[x, y] = 255
m = m.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(0.8))
o = im.convert('RGBA'); o.putalpha(m)
o = o.crop((0, 100, W, 480))
o.save(out, 'WEBP', quality=86, method=6)
print(o.size)
