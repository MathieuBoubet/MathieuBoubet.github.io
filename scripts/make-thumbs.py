"""
Versions réduites des images de public/media : public/media/mini/<nom>-360.webp et <nom>-720.webp
Usage : npm run vignettes      (seulement les images nouvelles ou modifiées)
        npm run vignettes -- --force
Demande Python et Pillow (pip install pillow).
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

MEDIA = Path(__file__).resolve().parent.parent / "public" / "media"
OUT = MEDIA / "mini"
WIDTHS = {360: 74, 720: 76}
force = "--force" in sys.argv

OUT.mkdir(exist_ok=True)
sources = sorted(MEDIA.glob("*.webp"))
for source in sources:
    for width, quality in WIDTHS.items():
        target = OUT / f"{source.stem}-{width}.webp"
        if not force and target.exists() and target.stat().st_mtime >= source.stat().st_mtime:
            continue
        with Image.open(source) as image:
            image = ImageOps.exif_transpose(image)
            image.thumbnail((width, 10_000), Image.Resampling.LANCZOS)
            image.save(target, "WEBP", quality=quality, method=6)
        print(target.name)

wanted = {f"{s.stem}-{w}.webp" for s in sources for w in WIDTHS}
for orphan in OUT.glob("*.webp"):
    if orphan.name not in wanted:
        print("À supprimer, l'original n'existe plus :", orphan.name)
