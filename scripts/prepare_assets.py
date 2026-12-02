from __future__ import annotations

import argparse
import io
import json
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
CACHE = ROOT / ".asset-cache"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36"
BASE = "https://baliusada.com"

PHOTOS = [
    ("hero", "/wp-content/uploads/2025/07/banner-home1.jpg", (480, 768, 960, 1200)),
    ("about-center", "/wp-content/uploads/2021/06/meditasi-kesehatan-bali-usada.jpg", (640, 1200)),
    ("merta-ada", "/wp-content/uploads/2021/06/merta-ada.jpg", (480, 800)),
    ("program-reguler", "/wp-content/uploads/2021/06/program-usada-reguler.png", (640, 1200)),
    ("program-tapa-brata", "/wp-content/uploads/2021/08/tapabrata-desc.jpg", (640, 1200)),
    ("program-one-day", "/wp-content/uploads/2021/06/onedaylearning.png", (640, 1200)),
    ("practice-online", "/wp-content/uploads/2021/08/odl-liveonline.jpg", (640, 1200)),
    ("testimonial-aya", "/wp-content/uploads/2026/11/Thumbnail-YouTube-Kesan-Pesan-Aya.png", (480, 800)),
    ("testimonial-indri", "/wp-content/uploads/2026/10/Thumbnail-YouTube-Kesan-Pesan-Indri-1.png", (480, 800)),
    ("testimonial-yovian", "/wp-content/uploads/2026/10/Thumbnail-YouTube-Kesan-Pesan-Yovian.png", (480, 800)),
    ("gallery-center", "/wp-content/gallery/galeri-1/DSCF1086.jpg", (480, 960)),
    ("gallery-practice", "/wp-content/gallery/galeri-1/DSCF1083.jpg", (480, 960)),
    ("gallery-community", "/wp-content/gallery/galeri-1/IMG_4740.JPG", (480, 960)),
    ("gallery-luwih", "/wp-content/gallery/galeri-2/DSC01041.jpg", (480, 960)),
    ("gallery-room", "/wp-content/gallery/galeri-2/DSC00567.jpg", (480, 960)),
    ("article-tapa-brata", "/wp-content/uploads/2023/10/bkt.jpg", (480, 800)),
    ("article-baturiti", "/wp-content/uploads/2024/03/baturiti.png", (480, 800)),
    ("product-hadaya", "/wp-content/uploads/2021/08/dcf02789-5e10-43ce-8916-b7582dd78b20-1024x682-1.jpg", (360, 640)),
    ("product-herbal-pack", "/wp-content/uploads/2021/06/minyak-jivita-paket.png", (360, 640)),
    ("product-sshb", "/wp-content/uploads/2021/06/kaos-sshb.png", (360, 640)),
    ("product-harmonious", "/wp-content/uploads/2021/06/kaos-harmonies-mind.png", (360, 640)),
]

STATIC = {
    "/wp-content/uploads/2021/05/logo-id-250px-whitegold.png": "public/images/logo.png",
    "/wp-content/uploads/2021/05/baliusada-favicon.png": "app/icon.png",
    "/wp-content/uploads/2021/05/icon-konsentrasi.png": "public/images/icons/konsentrasi.png",
    "/wp-content/uploads/2021/05/icon-kesadaran.png": "public/images/icons/kesadaran.png",
    "/wp-content/uploads/2021/05/icon-kebijaksanaan.png": "public/images/icons/kebijaksanaan.png",
    "/wp-content/uploads/2021/05/icon-cintakasih.png": "public/images/icons/cintakasih.png",
    "/wp-content/uploads/2021/06/buku-subscribe.png": "public/images/ebook-cover.png",
    "/wp-content/uploads/2021/08/E-book-Bali-Usada-2021.pdf": "public/ebook-bali-usada.pdf",
    "/wp-content/uploads/elementor/google-fonts/fonts/montserrat-jtusjig1_i6t8kchkm459wlhyw.woff2": "public/fonts/montserrat-latin.woff2",
    "/wp-content/uploads/elementor/google-fonts/fonts/montserrat-jtuqjig1_i6t8kchkm459wxrys7m.woff2": "public/fonts/montserrat-latin-italic.woff2",
}


def fetch(path: str) -> bytes:
    url = path if path.startswith("http") else BASE + path
    return subprocess.check_output(
        ["curl", "--fail", "-L", "--compressed", "-A", UA, "-sS", url]
    )


def save_static() -> None:
    for source, destination in STATIC.items():
        target = ROOT / destination
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(fetch(source))
        print(f"Saved {destination}")


def process_photos(contact_sheet: bool) -> None:
    output = PUBLIC / "images"
    output.mkdir(parents=True, exist_ok=True)
    for pattern in ("*.webp", "*.avif"):
        for stale in output.glob(pattern):
            stale.unlink()
    CACHE.mkdir(exist_ok=True)
    manifest: dict[str, object] = {}
    previews: list[tuple[str, Image.Image]] = []

    for name, source, requested_widths in PHOTOS:
        image = ImageOps.exif_transpose(Image.open(io.BytesIO(fetch(source))))
        source_width, source_height = image.size
        largest = min(max(requested_widths), source_width)
        widths = sorted({min(width, source_width) for width in (*requested_widths, largest)})
        variants = []

        for width in widths:
            height = round(width * source_height / source_width)
            resized = image if width == source_width else image.resize(
                (width, height), Image.Resampling.LANCZOS
            )
            relative = f"/images/{name}-{width}.webp"
            target = PUBLIC / relative.lstrip("/")
            resized.save(target, "WEBP", quality=80, method=5)
            variant = {"src": relative, "width": width, "height": height}
            if name == "hero":
                avif_relative = f"/images/{name}-{width}.avif"
                avif_target = PUBLIC / avif_relative.lstrip("/")
                resized.save(avif_target, "AVIF", quality=55, speed=6)
                variant["avif"] = avif_relative
            variants.append(variant)

        manifest[name] = {
            "width": source_width,
            "height": source_height,
            "variants": variants,
        }
        preview = ImageOps.contain(image.convert("RGB"), (400, 260))
        previews.append((name, preview))
        print(f"Optimized {name}: {source_width}x{source_height}, {len(variants)} sizes")

    (ROOT / "lib").mkdir(exist_ok=True)
    (ROOT / "lib/image-manifest.json").write_text(
        json.dumps(manifest, indent=2) + "\n", encoding="utf-8"
    )

    if contact_sheet:
        columns = 3
        cell_width, cell_height = 420, 310
        rows = (len(previews) + columns - 1) // columns
        sheet = Image.new("RGB", (columns * cell_width, rows * cell_height), "#f4f5ef")
        draw = ImageDraw.Draw(sheet)
        for index, (name, preview) in enumerate(previews):
            x = (index % columns) * cell_width
            y = (index // columns) * cell_height
            sheet.paste(preview, (x + (cell_width - preview.width) // 2, y + 5))
            draw.text((x + 12, y + 275), name, fill="#153b2c")
        sheet.save(CACHE / "contact-sheet.jpg", quality=88)
        print(f"Contact sheet: {CACHE / 'contact-sheet.jpg'}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Download and optimize original Bali Usada assets.")
    parser.add_argument("--contact-sheet", action="store_true")
    args = parser.parse_args()
    save_static()
    process_photos(args.contact_sheet)
