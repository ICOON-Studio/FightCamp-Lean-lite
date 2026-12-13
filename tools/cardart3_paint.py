"""CARDART3 (S626): OUR OWN PAINTER. The passes of tools/cardart3_pose.gd (our two men, our lamps) made into a picture by this code: no generator, no
downloaded picture, no repaint by a model. Three hands:
  oil     light mixed lamp by lamp, then laid in strokes that follow the form (an anisotropic Kuwahara filter on the men's own normals, the strokes' relief lit)
  ink     black shadow, cut highlights and a line drawn from the shape; one colour, the style's
  bronze  both men cast in one metal, tinted, on the style's cloth
python tools/cardart3_paint.py <passes dir> <out dir> <colour hex> [crop x0,y0,x1,y1 as shares of the pass]
"""
import sys, os
import numpy as np, cv2


def G(a, s):
    sy, sx = (s[0], s[1]) if isinstance(s, tuple) else (s, s)
    return cv2.GaussianBlur(a.astype(np.float32), (0, 0), sigmaX=sx, sigmaY=sy)


def map_coordinates(a, yx, order=1):
    return cv2.remap(a.astype(np.float32), yx[1].astype(np.float32), yx[0].astype(np.float32), cv2.INTER_LINEAR)

W, H = 1000, 1400


def load(d, n, crop, size=(W, H)):
    im = cv2.cvtColor(cv2.imread(os.path.join(d, n + '.png'), cv2.IMREAD_UNCHANGED), cv2.COLOR_BGRA2RGBA).astype(np.float32) / 255
    h, w = im.shape[:2]
    x0, y0, x1, y1 = int(crop[0] * w), int(crop[1] * h), int(crop[2] * w), int(crop[3] * h)
    pad = max(0, -x0, -y0, x1 - w, y1 - h)
    if pad:
        im = np.pad(im, ((pad, pad), (pad, pad), (0, 0))); x0 += pad; x1 += pad; y0 += pad; y1 += pad
    return cv2.resize(im[y0:y1, x0:x1], size, interpolation=cv2.INTER_AREA if x1 - x0 > W else cv2.INTER_CUBIC).clip(0, 1)


lin = lambda x: np.power(np.clip(x, 0, 1), 2.2)
srgb = lambda x: np.power(np.clip(x, 0, 1), 1 / 2.2)
lum = lambda x: x[..., 0] * .2126 + x[..., 1] * .7152 + x[..., 2] * .0722
hexc = lambda s: lin(np.array([int(s[i:i + 2], 16) for i in (0, 2, 4)], np.float32) / 255)
film = lambda x: np.clip((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0, 1)   # the shoulder of a film stock, not a clip


def noise(shape, scale, seed, octaves=5, stretch=1.0):
    r = np.random.default_rng(seed); out = np.zeros(shape, np.float32); a = 1.0; t = 0
    for o in range(octaves):
        s = max(1.0, scale / 2 ** o); g = r.random((int(shape[0] / s) + 3, int(shape[1] / (s * stretch)) + 3)).astype(np.float32)
        out += a * cv2.resize(g, (shape[1], shape[0]), interpolation=cv2.INTER_CUBIC); t += a; a *= .5
    return out / t


def flow(normal, mask, light):
    """The way a brush goes: along the form (across the light's slope), smooth, and free swirls outside the men."""
    g = G(light, 2.5); n = G(normal[..., 0], 3), G(normal[..., 1], 3)
    gx = sum(cv2.Sobel(c, cv2.CV_32F, 1, 0, ksize=5) for c in (g, *n)); gy = sum(cv2.Sobel(c, cv2.CV_32F, 0, 1, ksize=5) for c in (g, *n))
    E, F, K = G(gx * gx, 9), G(gx * gy, 9), G(gy * gy, 9)
    ang = .5 * np.arctan2(2 * F, E - K) + np.pi / 2
    coh = np.sqrt((E - K) ** 2 + 4 * F * F) / (E + K + 1e-6)
    return ang, coh


def lic(tex, ang, length):
    """A noise dragged along the flow: the hairs of the brush."""
    h, w = tex.shape; yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); out = tex.copy(); n = 1
    for s in (1, -1):
        y, x = yy.copy(), xx.copy()
        for _ in range(length):
            a = cv2.remap(ang.astype(np.float32), x, y, cv2.INTER_NEAREST, borderMode=cv2.BORDER_REFLECT)
            x = (x + s * np.cos(a)).astype(np.float32); y = (y + s * np.sin(a)).astype(np.float32)
            out += cv2.remap(tex, x, y, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT); n += 1
    return out / n


def kuwahara(img, ang, coh, r):
    """Generalised anisotropic Kuwahara: every point takes the calmest of eight petals laid along the stroke."""
    h, w = img.shape[:2]; yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); num = np.zeros_like(img); den = np.zeros((h, w), np.float32)
    c, s = np.cos(ang), np.sin(ang); along = r * (1 + 1.1 * coh); across = r / (1 + 1.1 * coh)
    rings = [(.35, 1.0), (.65, .8), (.95, .5)]
    for k in range(8):
        m = np.zeros_like(img); m2 = np.zeros((h, w), np.float32); t = 0.0
        for rad, wt in rings:
            for off in (-.28, 0, .28):
                th = k * np.pi / 4 + off; u, v = rad * np.cos(th) * along, rad * np.sin(th) * across
                p = cv2.remap(img.astype(np.float32), (xx + u * c - v * s).astype(np.float32), (yy + u * s + v * c).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
                m += wt * p; m2 += wt * (p * p).sum(-1); t += wt
        m /= t; var = np.maximum(m2 / t - (m * m).sum(-1), 0); wgt = 1 / (1 + (260 * var) ** 3.5)
        num += m * wgt[..., None]; den += wgt
    return num / den[..., None]


def relief(hgt, strength, lx=-.5, ly=-.7):
    gx = cv2.Sobel(hgt, cv2.CV_32F, 1, 0, ksize=3); gy = cv2.Sobel(hgt, cv2.CV_32F, 0, 1, ksize=3)
    return 1 + strength * np.clip(-(gx * lx + gy * ly), -1, 1)


def cloth_of(P):
    f = P['flat'][..., :3]; m = P['id'][..., 3]; sat = (f.max(-1) - f.min(-1)) / (f.max(-1) + .04)
    c = cv2.medianBlur((np.clip((sat - .74) * 9, 0, 1) * m * 255).astype(np.uint8), 7).astype(np.float32) / 255
    c = cv2.morphologyEx(c, cv2.MORPH_CLOSE, np.ones((9, 9))); c = cv2.morphologyEx(c, cv2.MORPH_OPEN, np.ones((7, 7))); c = np.clip((G(c, 1.5) - .5) * 4 + .5, 0, 1)
    blue = np.clip((G(f[..., 2] - f[..., 0], 2)) * 12 + .5, 0, 1)   # the blue corner is the man the card belongs to
    return c, blue


def mixlight(P, key, rim, fill, flat, rimcol, keycol):
    return lin(P['lit_key'][..., :3]) * keycol * key + (lin(P['lit_rim'][..., :3]) + .8 * lin(P['lit_rim2'][..., :3])) * rimcol * rim + lin(P['lit_fill'][..., :3]) * fill + lin(P['flat'][..., :3]) * flat


def oil(P, col):
    mask = P['id'][..., 3]; nrm = P['normal'][..., :3]
    warm = np.array([1.12, .97, .80], np.float32); cool = .45 + .75 * col / max(col.max(), 1e-3)
    men = film(mixlight(P, 2.1, .95, .40, .17, cool, warm))
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    # behind them: the style's colour under one lamp, laid with a wide brush
    c = np.array([W * .56, H * .30]); d = np.sqrt(((xx - c[0]) / (W * .62)) ** 2 + ((yy - c[1]) / (H * .52)) ** 2)
    glow = np.clip(1.05 - d, 0, 1) ** 1.6
    sw = noise((H, W), 260, 3) * 2 * np.pi * 1.4
    bang = .5 * sw + np.arctan2(yy - c[1], xx - c[0]) + np.pi / 2
    n = lic(noise((H, W), 26, 5, 3), bang, 60); n = (n - n.mean()) / n.std()
    back = (col * (.05 + .62 * glow)[..., None] + np.array([1.0, .86, .66]) * (glow ** 3 * .22)[..., None]) * (1 + .20 * n)[..., None]
    back *= (1 - .75 * np.clip((yy / H - .70) / .30, 0, 1))[..., None]
    shade = G(np.roll(mask, (26, 22), (0, 1)), 22); back *= (1 - .62 * shade)[..., None]
    img = back * (1 - mask[..., None]) + men * mask[..., None]
    L = lum(srgb(img)); ang, coh = flow(nrm, mask, L)
    soft = G(mask, 6); ang = np.where(soft > .5, ang, bang)
    s = srgb(img).astype(np.float32)
    s = kuwahara(s, ang, coh, 8.5); s = kuwahara(s, ang, coh, 5.0)
    # edges found again where the shape says so, then the hairs of the brush and their relief under a studio light
    hair = lic(noise((H, W), 4.5, 11, 2), ang, 9); hair = (hair - G(hair, 12)); hair /= hair.std()
    body = lum(s)
    s = s * (1 + .020 * hair * (.35 + body) * np.clip(noise((H, W), 120, 17) * 3 - .8, 0, 1))[..., None]
    s *= relief(G(hair, 1.0) * .22 + body * 7, .085)[..., None]
    sharp = s + 0.55 * (s - cv2.GaussianBlur(s, (0, 0), 3)); s = np.clip(sharp, 0, 1)
    g = lum(s)[..., None]; s = g + (s - g) * 1.22
    return np.clip(s, 0, 1), mask


def outline(P, w):
    i = P['id']; n = P['normal'][..., :3]; a = i[..., 3]
    e = sum(np.hypot(cv2.Sobel(G(i[..., c], .8), cv2.CV_32F, 1, 0), cv2.Sobel(G(i[..., c], .8), cv2.CV_32F, 0, 1)) for c in (0, 2, 3))
    f = sum(np.hypot(cv2.Sobel(G(n[..., c], 1.6), cv2.CV_32F, 1, 0), cv2.Sobel(G(n[..., c], 1.6), cv2.CV_32F, 0, 1)) for c in (0, 1)) * (a > .9)
    return np.clip(G((e > .7).astype(np.float32), w) * 3.2, 0, 1), np.clip((G(f, 1.2) - .42) * 4, 0, 1)


def ink(P, col):
    mask = P['id'][..., 3]; a, b = P['id'][..., 0] * mask, P['id'][..., 2] * mask
    L = lum(mixlight(P, 2.3, 1.5, .45, .05, np.ones(3), np.ones(3))); fl = lum(lin(P['flat'][..., :3])); alb = np.maximum(fl, .02)
    shade = G(L / (alb + .06), 1.6)                                 # the light alone: a dark skin is not a shadow
    ang, _ = flow(P['normal'][..., :3], mask, shade)
    rough = noise((H, W), 7, 2, 3) - .5
    dark = np.clip((.30 - shade + rough * .18) * 14, 0, 1)            # solid black
    hair = lic(noise((H, W), 5.5, 21, 1), ang + np.pi / 2 * 0, 18); hair = (hair - G(hair, 14)); hair /= hair.std()
    mid = np.clip((.95 - shade + hair * .34) * 7, 0, 1) * np.clip((1.25 - shade) * 4, 0, 1)   # dry brush along the form
    hi = np.clip((shade - 2.2 + rough * .5) * 6, 0, 1)
    edge, crease = outline(P, 1.7)
    paper = np.array([.925, .90, .84], np.float32); blk = np.array([.055, .05, .06], np.float32); c = srgb(col)
    tone = paper * 1.0
    skin = np.ones((H, W, 3), np.float32) * tone
    cloth, mine = cloth_of(P)
    him = G((lum(P['flat'][..., :3]) < .26).astype(np.float32) * (1 - cloth), 2)   # the darker man is printed on a grey plate
    skin = skin * (1 - .30 * np.clip(him * 1.6, 0, 1))[..., None]
    cc = c * mine[..., None] + np.array([.16, .15, .17]) * (1 - mine[..., None]); skin = skin * (1 - cloth[..., None]) + cc * cloth[..., None]
    skin = skin * (1 - .40 * np.clip((1.5 - shade) * 1.2, 0, 1)[..., None] * (1 - c) * .55)
    hc = np.array([1, .985, .95]) * (1 - cloth[..., None]) + np.clip(cc * 1.35 + .10, 0, 1) * cloth[..., None]; man = skin * (1 - hi[..., None]) + hc * hi[..., None]
    man = man * (1 - mid[..., None] * .80) + blk * mid[..., None] * .80
    man = man * (1 - dark[..., None]) + blk * dark[..., None]
    man = man * (1 - crease[..., None] * .85) + blk * crease[..., None] * .85
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    # behind: one wide pull of the style's colour, torn at its ends, spatter, paper
    t = np.deg2rad(-24); u = ((xx - W * .5) * np.cos(t) + (yy - H * .44) * np.sin(t)) / W; v = (-(xx - W * .5) * np.sin(t) + (yy - H * .44) * np.cos(t)) / H
    str_ = cv2.resize(np.random.default_rng(8).random((220, 5)).astype(np.float32), (W, 1600), interpolation=cv2.INTER_CUBIC)
    sv = map_coordinates(str_, [np.clip((v + .6) / 1.2 * 1599, 0, 1599), np.clip((u + .8) / 1.6 * (W - 1), 0, W - 1)], order=1)
    band = np.clip((.36 + .05 * (sv - .5) - np.abs(v + .02 * np.sin(u * 5))) * 26, 0, 1) * np.clip((.74 - np.abs(u) + (sv - .5) * .62) * 7, 0, 1) * np.clip((sv + .55 * noise((H, W), 60, 4) - .30) * 6, 0, 1)
    sp = np.zeros((H, W), np.float32); r = np.random.default_rng(4)
    for _ in range(170):
        q = r.random(4); x = int((.5 + (q[0] - .5) * 1.1) * W); y = int((.42 + (q[1] - .5) * .95) * H); cv2.circle(sp, (x, y), int(1 + 15 * q[2] ** 7), 1, -1, cv2.LINE_AA)
    fib = noise((H, W), 3, 9, 2) * .05 + noise((H, W), 420, 12, 2) * .07
    back = paper * (.97 - .02 + fib - .06)[..., None]
    cv = np.clip(band + sp * .9, 0, 1)[..., None]; back = back * (1 - cv) + c * (.90 + .20 * sv[..., None]) * cv
    img = back * (1 - mask[..., None]) + man * mask[..., None]
    img = img * (1 - edge[..., None]) + blk * edge[..., None]
    return np.clip(img, 0, 1), mask


def bronze(P, col):
    mask = P['id'][..., 3]; m = lum(P['metal'][..., :3]); m = np.clip(m, 0, 1)
    ed = G(m, 1) * .25 + m * .75
    nz = P['normal'][..., 2]; amb = np.clip(nz * 1.6 - .65, 0, 1) * .10 + np.clip(.5 - (P['normal'][..., 1] - .5) * -1.1, 0, 1) * .04
    v = np.clip(ed * .95 + amb, 0, 1)
    stops = np.array([0, .10, .28, .50, .74, 1.0]); cols = np.array([[.035, .02, .018], [.13, .062, .032], [.40, .20, .075], [.76, .46, .17], [.97, .78, .42], [1, .97, .86]], np.float32)
    man = np.stack([np.interp(v, stops, cols[:, c]) for c in range(3)], -1)
    pat = noise((H, W), 90, 31) ; crev = np.clip(.30 - v, 0, .3) / .3   # green in the deep places, as bronze goes
    man = man * (1 - .22 * (crev * pat)[..., None]) + np.array([.10, .28, .22]) * (.22 * crev * pat)[..., None] * .8
    man *= (1 + .05 * (noise((H, W), 2.2, 33, 2) - .5) * 2)[..., None]
    cl, mine = cloth_of(P); lit = np.clip(G(lum(lin(P['lit_key'][..., :3])) / (lum(lin(P['flat'][..., :3])) + .05), 2) * .55, 0, 1.2); gl = np.clip((m - .50) * 2.0, 0, 1)
    en = srgb(col) * mine[..., None] + np.array([.10, .085, .08]) * (1 - mine[..., None])
    en = en * (.22 + .95 * lit)[..., None] + (gl * .55)[..., None] * np.array([1, .97, .92]); man = man * (1 - cl[..., None]) + en * cl[..., None]
    man = man * (1 - .7 * np.clip(G(np.abs(cv2.Laplacian(G(cl, 1.2), cv2.CV_32F)), 1.0) * 9, 0, 1))[..., None]   # the seam where the enamel ends
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.sqrt(((xx - W * .52) / (W * .78)) ** 2 + ((yy - H * .30) / (H * .60)) ** 2); spot = np.clip(1.06 - d, 0, 1) ** 1.5
    # a plastered wall in the style's colour under one lamp, its trowel marks catching the light
    wall = noise((H, W), 190, 41, 6, 1.6); wl = relief(wall * 34, .16)
    c = srgb(col); back = c * ((.05 + .80 * spot) * (.62 + .55 * wall) * wl)[..., None]
    floor = np.clip((yy / H - .80) * 9, 0, 1); back = back * (1 - .62 * floor[..., None])
    weave = .5 + .5 * np.sin(xx * 1.55) * np.sin(yy * 1.55); back *= (.95 + .07 * weave)[..., None]
    shade = G(np.roll(mask, (30, 46), (0, 1)), 24); back *= (1 - .72 * shade)[..., None]
    img = back * (1 - mask[..., None]) + man * mask[..., None]
    bl = np.clip(img * mask[..., None] - .80, 0, 1); img = img + G(bl, (10, 10, 0)) * .35     # a lens, not a glow: only where metal blows out
    return np.clip(img, 0, 1), mask


if __name__ == '__main__':
    d, out, col = sys.argv[1], sys.argv[2], hexc(sys.argv[3].lstrip('#')); crop = [float(x) for x in sys.argv[4].split(',')] if len(sys.argv) > 4 else [.12, .10, .92, .97]
    only = sys.argv[5].split(',') if len(sys.argv) > 5 else ['oil', 'ink', 'bronze']
    os.makedirs(out, exist_ok=True); P = {n: load(d, n, crop) for n in ('lit_key', 'lit_rim', 'lit_rim2', 'lit_fill', 'flat', 'normal', 'id', 'metal')}
    for n in only:
        im, mask = {'oil': oil, 'ink': ink, 'bronze': bronze}[n](P, col)
        cv2.imwrite(os.path.join(out, n + '.png'), cv2.cvtColor((im * 255).astype(np.uint8), cv2.COLOR_RGB2BGR)); print(n, 'done')
