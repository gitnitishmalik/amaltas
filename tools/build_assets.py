"""Prepare web assets for the Amaltas website template from the project's own brand images."""
import json, os, subprocess
from PIL import Image, ImageOps, ImageEnhance

ROOT = r"C:/Users/initi/Downloads/AMalstas"
SRC = ROOT + "/advanced_ig_reel/assets"
OUT = ROOT + "/amaltaas website/site/assets"
for d in ("img/products", "img/sections", "img/community", "img/brand", "video"):
    os.makedirs(f"{OUT}/{d}", exist_ok=True)


def load(p):
    return Image.open(f"{SRC}/{p}").convert("RGB")


def crop_frac(im, x0, y0, x1, y1):
    w, h = im.size
    return im.crop((int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h)))


def save_cover(im, path, size, q=82):
    ImageOps.fit(im, size, Image.LANCZOS, centering=(0.5, 0.5)).save(path, quality=q, optimize=True, progressive=True)


def save_max(im, path, max_side=1600, q=82):
    im = im.copy()
    im.thumbnail((max_side, max_side), Image.LANCZOS)
    im.save(path, quality=q, optimize=True, progressive=True)


def accent(im):
    """Pick a muted-vibrant colour from an image (stand-in for Vibrant.js, which the reference site uses)."""
    small = im.copy()
    small.thumbnail((120, 120))
    pal = small.quantize(colors=8, method=Image.MEDIANCUT)
    counts = sorted(pal.getcolors(), reverse=True)
    palette = pal.getpalette()
    best, best_score = None, -1
    for count, idx in counts:
        r, g, b = palette[idx * 3: idx * 3 + 3]
        mx, mn = max(r, g, b), min(r, g, b)
        sat = (mx - mn) / (mx or 1)
        light = (mx + mn) / 510
        score = count * (0.3 + sat) * (1 - abs(light - 0.6))
        if score > best_score:
            best, best_score = (r, g, b), score
    # soften toward ivory so the header stays calm, as on the reference
    r, g, b = best
    iv = (244, 241, 236)
    mix = 0.35
    r, g, b = (int(c * (1 - mix) + i * mix) for c, i in zip((r, g, b), iv))
    return "#%02x%02x%02x" % (r, g, b)


# ---- products: (slug, name, collection, category, flat source + crop, room source) ----
book = (0.105, 0.25, 0.49, 0.62)        # printed page inside the "prints of India" book cards
products = [
    ("peacock-magnolia", "Peacock Magnolia", "The Prints of India", "prints", "ig/ig_pair_peacock.jpg", book, "ai_story/ai_room_2.jpg"),
    ("cypress-courtyard", "Cypress Courtyard", "The Prints of India", "prints", "ig/ig_pair_cypress.jpg", book, "ig/10_Df42Q6JMtfB.jpg"),
    ("sepia-palace-garden", "Sepia Palace Garden", "The Prints of India", "prints", "ig/ig_pair_blue_pavilion.jpg", book, "ig/11_Df42MXlMCG5.jpg"),
    ("blue-pavilion", "Blue Pavilion", "The Prints of India", "prints", "ig/ig_pair_pomegranate.jpg", book, "ig/12_Df40-h5s55-.jpg"),
    ("amaltas-bloom", "Amaltas Bloom", "Signature", "fabrics", "ig/ig_arch_quilts.jpg", (0.13, 0.38, 0.87, 0.84), "ai_story/ai_drapes_1.jpg"),
    ("the-mughal-garden", "The Mughal Garden", "The Mughal Garden", "fabrics", "ig/ig_mughal_garden_card.jpg", (0.18, 0.20, 0.82, 0.66), "ig/ig_mughal_garden_room.jpg"),
    ("the-rose-courtyard", "The Rose Courtyard", "The Rose Courtyard", "fabrics", "ig/ig_rose_courtyard_card.jpg", (0.18, 0.20, 0.82, 0.66), "ig/ig_rose_courtyard_room.jpg"),
    ("malabar-botanical", "Malabar Botanical", "Malabar", "upholstery", "ig/ig_malabar_card.jpg", (0.42, 0.22, 0.98, 0.50), "ig/ig_malabar_card.jpg"),
]
data = []
for slug, name, coll, cat, flat_src, box, room_src in products:
    flat = crop_frac(load(flat_src), *box)
    flat = ImageEnhance.Sharpness(flat).enhance(1.15)
    room = load(room_src)
    save_cover(flat, f"{OUT}/img/products/{slug}-flat.jpg", (800, 1000))
    save_cover(room, f"{OUT}/img/products/{slug}-room.jpg", (800, 1000))
    save_max(room, f"{OUT}/img/products/{slug}-room-lg.jpg", 1600)
    data.append({"slug": slug, "name": name, "collection": coll, "category": cat, "accent": accent(flat)})

# ---- full-screen / mosaic section images ----
sections = {
    "arch-courtyard": "ig/11_Df42MXlMCG5.jpg",
    "blue-armchair": "ig/12_Df40-h5s55-.jpg",
    "console-room": "ig/10_Df42Q6JMtfB.jpg",
    "drapes": "ai_story/ai_drapes_1.jpg",
    "drapes-2": "ai_story/ai_drapes_2.jpg",
    "origin": "ai_story/ai_origin_2.jpg",
    "room-green": "ai_story/ai_room_1.jpg",
    "room-green-2": "ai_story/ai_room_2.jpg",
    "compass": "ai_story/ai_gold_compass.jpg",
    "tags-seal": "ai_story/collateral_tags_seal.jpg",
    "gift-box": "ai_story/collateral_tubes_box.jpg",
    "block-press": "ig/ig_block_press.jpg",
    "hand-paint": "ig/ig_hand_paint.jpg",
    "mughal-room": "ig/ig_mughal_garden_room.jpg",
    "rose-room": "ig/ig_rose_courtyard_room.jpg",
    "malabar-room": "ig/ig_malabar_room.jpg",
    "wood-inlay": "ig/ig_wood_flower_inlay.jpg",
    "india-map": "ig/ig_prints_india_map.jpg",
}
for name, src in sections.items():
    save_max(load(src), f"{OUT}/img/sections/{name}.jpg", 1600)

# ---- community strip (portrait 9:16 posts, as on the reference's UGC carousel) ----
community = ["ig_little_too_much", "ig_ode_armchair", "ig_malabar_room", "ig_mughal_garden_room", "ig_block_press",
             "ig_hand_paint", "ig_rose_courtyard_room", "ig_prints_india_map", "ig_swatch_box_open", "ig_room_designed"]
for n in community:
    save_cover(load(f"ig/{n}.jpg"), f"{OUT}/img/community/{n}.jpg", (540, 960))

# ---- brand marks (transparent PNGs, used as CSS masks so they take currentColor) ----
for n in ("wordmark_green", "lockup_green", "flower_green", "flower_gold", "icon_outline_gold"):
    Image.open(f"{SRC}/{n}.png").save(f"{OUT}/img/brand/{n}.png", optimize=True)

with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "product-accents.json"), "w") as f:  # accents to paste into js/data.js
    json.dump(data, f, indent=1)
print(json.dumps(data, indent=1))

# ---- videos: hero loop from the brand's own AI story clips; no audio tracks exist ----
clips = [f"{SRC}/ai_story/{c}.mp4" for c in ("ai_origin_story", "ai_sanctuary_story", "ai_drapes_story", "ai_compass_macro")]
lst = f"{OUT}/video/_list.txt"
with open(lst, "w") as f:
    for c in clips:
        f.write(f"file '{c}'\n")
enc = ["-c:v", "libx264", "-crf", "27", "-preset", "slow", "-pix_fmt", "yuv420p", "-an", "-movflags", "+faststart"]
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-vf", "scale=1080:1920,fps=30", *enc,
                f"{OUT}/video/hero-loop.mp4"], check=True)
os.remove(lst)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"{SRC}/ai_story/amaltas_3d_foil.mp4", "-vf", "scale=1080:1920", *enc,
                f"{OUT}/video/foil.mp4"], check=True)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"{SRC}/ai_story/ai_sanctuary_story.mp4", "-vf", "scale=1080:1920", *enc,
                f"{OUT}/video/sanctuary.mp4"], check=True)
for v in ("hero-loop", "foil", "sanctuary"):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"{OUT}/video/{v}.mp4", "-vframes", "1", "-q:v", "4",
                    f"{OUT}/video/{v}-poster.jpg"], check=True)
print("done")
