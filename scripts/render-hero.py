"""Build the hero 'before' and 'after' images.

The after image swaps the fireplace stone for another stone product, the way
the room visualizer does: texture fill inside the mask polygon (with the
firebox hole), keeping the room's own light by multiplying with the photo's
blurred luminance.
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
masks = json.loads((ROOT / "content/masks.json").read_text())
room = Image.open(ROOT / "assets-src/room.jpg").convert("RGB")
W, H = room.size

fire = next(m for m in masks["masks"] if m["id"] == "fireplace")
mask = Image.new("L", (W, H), 0)
d = ImageDraw.Draw(mask)
d.polygon([tuple(p) for p in fire["rings"][0]], fill=255)
for hole in fire["rings"][1:]:
    d.polygon([tuple(p) for p in hole], fill=0)
mask = mask.filter(ImageFilter.GaussianBlur(1.2))

src = Image.open(ROOT / "assets-src/stone-source.webp").convert("RGB")
tex = src.crop((395, 290, 1095, 900)).resize((880, 767), Image.LANCZOS)
tile = Image.new("RGB", (W, H))
for y in range(0, H, tex.height):
    for x in range(0, W, tex.width):
        tile.paste(tex if y == 0 else tex.transpose(Image.FLIP_TOP_BOTTOM), (x, y))

lum = np.asarray(room.convert("L").filter(ImageFilter.GaussianBlur(14)), dtype=np.float32)
m = np.asarray(mask, dtype=np.float32) / 255.0
ref = np.median(lum[m > 0.5])
shade = np.clip(lum / ref, 0.45, 1.7) ** 0.85
t = np.asarray(tile, dtype=np.float32) * 1.25
out = np.clip(t * shade[..., None], 0, 255)
base = np.asarray(room, dtype=np.float32)
after = base * (1 - m[..., None]) + out * m[..., None]

(ROOT / "public/hero").mkdir(parents=True, exist_ok=True)
for name, img in (("room-before", room), ("room-after", Image.fromarray(after.astype(np.uint8)))):
    for w in (860, 560):
        img.resize((w, round(H * w / W)), Image.LANCZOS).save(ROOT / f"public/hero/{name}-{w}.webp", "WEBP", quality=72, method=6)
print("ok")
