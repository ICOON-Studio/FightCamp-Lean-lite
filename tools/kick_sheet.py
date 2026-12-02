"""KICKCLIPS2 (S596): join tools/kick_sheet.gd's 8 moments of each take into one sheet (4 x 2, labelled with the time).
    python tools/kick_sheet.py <frames_dir> <out_dir>   -> <out_dir>/<take>.jpg"""
import glob
import os
import sys

from PIL import Image, ImageDraw, ImageFont


def font(size):
    try:
        return ImageFont.truetype("arialbd.ttf", size)
    except OSError:
        return ImageFont.load_default()


def main(src, out):
    os.makedirs(out, exist_ok=True)
    takes = sorted({os.path.basename(p).rsplit("_", 1)[0] for p in glob.glob(os.path.join(src, "*_[0-9].png"))})
    for t in takes:
        frames = [os.path.join(src, f"{t}_{i}.png") for i in range(8)]
        frames = [f for f in frames if os.path.exists(f)]
        ims = [Image.open(f).convert("RGB") for f in frames]
        w, h = ims[0].size
        w2, h2 = w // 2 + 120, h // 2 + 60   # crop the middle of each frame: the men, not the empty edges
        sheet = Image.new("RGB", (w2 * 4, h2 * 2 + 40), (20, 22, 30))
        d = ImageDraw.Draw(sheet)
        d.text((10, 8), t, fill=(255, 210, 80), font=font(24))
        for i, im in enumerate(ims):
            c = im.crop(((w - w2) // 2, (h - h2) // 2, (w + w2) // 2, (h + h2) // 2))
            x, y = (i % 4) * w2, 40 + (i // 4) * h2
            sheet.paste(c, (x, y))
            d.text((x + 8, y + 6), f"{i + 1}/8", fill=(255, 255, 255), font=font(18))
        sheet.save(os.path.join(out, t + ".jpg"), quality=88)
        print("SHEET", os.path.join(out, t + ".jpg"))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
