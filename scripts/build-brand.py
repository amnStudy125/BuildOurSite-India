#!/usr/bin/env python3
"""
Build the Build Our Site brand asset set from the master logo.

    python3 scripts/build-brand.py

Source: public/assets/imgs/template/logo-buildoursite.jpg
Output: brand/   (plus copies wired into the Next.js app)

The master is a JPEG on a white background, so this:
  1. recovers an alpha channel and un-premultiplies the edges, so the logo
     sits cleanly on the cream site background instead of in a white box
  2. splits the icon from the wordmark and DROPS the "WEB DEVELOPMENT AGENCY"
     tagline, recomposing the lockup rather than cropping (the icon is taller
     than the tagline, so a crop would have cut the mark)
  3. emits every size, variant, favicon and social asset

Re-runnable. Requires Pillow:  pip install Pillow
"""

import json
import os
import shutil
import sys

try:
    from PIL import Image
    import numpy as np
except ImportError:
    sys.exit("Needs Pillow and numpy. Run: pip install Pillow numpy")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = ROOT
SRC = os.path.join(APP, "public", "assets", "imgs", "template", "logo-buildoursite.jpg")
BRAND = os.path.join(ROOT, "brand")
PUB_BRAND = os.path.join(APP, "public", "assets", "brand")

# Measured from the master file
ICON_BOX = (9, 9, 183, 183)        # 174x174 — the mark
WORD_BOX = (216, 42, 806, 118)     # 590x76  — "BuildOurSite", tagline excluded
TAGLINE_BOX = (216, 141, 806, 165) # deliberately not used

GREEN = "#0F964F"
DARK = "#323A3C"
CREAM = (250, 237, 227)

ICON_H = 115          # lockup balance: icon ≈ 1.5x wordmark height
GAP_RATIO = 0.19      # gap between icon and wordmark, as a share of icon height


def dewhite(img):
    """Recover alpha from art composited on white, un-premultiplying edges."""
    a = np.array(img.convert("RGB")).astype(float)
    d = 255.0 - a.min(axis=2)
    alpha = np.clip((d / 255.0) / 0.55, 0, 1)   # solid ink -> fully opaque
    A = alpha[..., None]
    with np.errstate(divide="ignore", invalid="ignore"):
        C = np.where(A > 0.004, (a - (1 - A) * 255.0) / np.maximum(A, 1e-6), 0)
    return Image.fromarray(np.dstack([np.clip(C, 0, 255), alpha * 255]).astype(np.uint8), "RGBA")


def to_light(img):
    """Dark-background variant: neutral dark ink -> white, brand green kept."""
    a = np.array(img).astype(int)
    rgb, al = a[..., :3], a[..., 3]
    neutral = (rgb.max(axis=2) - rgb.min(axis=2)) < 45
    dark = rgb.max(axis=2) < 170
    hit = neutral & dark & (al > 0)
    rgb[hit] = [255, 255, 255]
    return Image.fromarray(np.dstack([rgb, al]).astype(np.uint8), "RGBA")


def snap(img, green=(15, 150, 79), dark=(50, 58, 60)):
    """Snap every ink pixel to one of the two exact brand colours.

    The master is a JPEG, so what should be two flat colours is actually
    thousands of near-identical ones. Antialiasing lives in the alpha channel
    here, not in RGB variation, so collapsing the colours loses no edge quality
    — it removes compression noise and makes the green consistent.
    """
    a = np.array(img).astype(int)
    rgb, al = a[..., :3], a[..., 3]
    ink = al > 0
    greenish = (rgb[..., 1] > rgb[..., 0] + 12) & (rgb[..., 1] > rgb[..., 2] + 12)
    rgb[ink & greenish] = green
    rgb[ink & ~greenish] = dark
    return Image.fromarray(np.dstack([rgb, al]).astype(np.uint8), "RGBA")


def to_mono(img, colour):
    """Single-colour version. Needed because the brand green is low-contrast
    on the site's teal (#006D77) — green on teal is close to unreadable."""
    a = np.array(img).astype(int)
    out = np.zeros_like(a)
    out[..., 0], out[..., 1], out[..., 2] = colour
    out[..., 3] = a[..., 3]
    return Image.fromarray(out.astype(np.uint8), "RGBA")


def clean(img):
    """Zero the RGB under fully-transparent pixels. JPEG noise hiding there
    costs a lot of PNG size for pixels nobody can see."""
    a = np.array(img)
    a[a[..., 3] == 0] = 0
    return Image.fromarray(a, "RGBA")


def save_png(img, path):
    clean(img).save(path, optimize=True)
    return os.path.getsize(path) // 1024


def lockup(icon, word, icon_h=ICON_H, gap_ratio=GAP_RATIO):
    i = icon.resize((round(icon.width * icon_h / icon.height), icon_h), Image.LANCZOS)
    gap = round(icon_h * gap_ratio)
    W, H = i.width + gap + word.width, max(i.height, word.height)
    c = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    c.alpha_composite(i, (0, (H - i.height) // 2))
    c.alpha_composite(word, (i.width + gap, (H - word.height) // 2))
    return c.crop(c.getbbox())


def widths(img, path_fmt, sizes):
    out = []
    for w in sizes:
        r = img.resize((w, max(1, round(img.height * w / img.width))), Image.LANCZOS)
        p = path_fmt.format(w=w)
        kb = save_png(r, p)
        out.append((os.path.basename(p), r.size, kb))
    return out


def square(img, size, bg=None, pad=0.0):
    """Centre art in a square. bg=None -> transparent. pad = share kept clear."""
    canvas = Image.new("RGBA", (size, size), bg + (255,) if bg else (0, 0, 0, 0))
    inner = round(size * (1 - 2 * pad))
    s = min(inner / img.width, inner / img.height)
    r = img.resize((max(1, round(img.width * s)), max(1, round(img.height * s))), Image.LANCZOS)
    canvas.alpha_composite(r, ((size - r.width) // 2, (size - r.height) // 2))
    return canvas


def main():
    if not os.path.isfile(SRC):
        sys.exit(f"Master logo not found: {SRC}")

    for d in ["logo", "favicon", "social"]:
        os.makedirs(os.path.join(BRAND, d), exist_ok=True)
    os.makedirs(PUB_BRAND, exist_ok=True)

    full = snap(dewhite(Image.open(SRC)))
    icon = full.crop(ICON_BOX)
    word = full.crop(WORD_BOX)

    mark = lockup(icon, word)
    mark_light = to_light(mark)
    mark_white = to_mono(mark, (255, 255, 255))
    mark_ink = to_mono(mark, (50, 58, 60))
    icon_light = to_light(icon)
    icon_white = to_mono(icon, (255, 255, 255))

    L = os.path.join(BRAND, "logo")
    print("logo/")
    for name, img, note in [
        ("logo-full.png", mark, "primary — tagline removed"),
        ("logo-full-light.png", mark_light, "dark backgrounds, green kept"),
        ("logo-full-white.png", mark_white, "all white — use on teal/green/photos"),
        ("logo-full-ink.png", mark_ink, "all dark — single-colour print"),
        ("logo-icon.png", icon, "square mark"),
        ("logo-icon-light.png", icon_light, ""),
        ("logo-icon-white.png", icon_white, ""),
        ("logo-wordmark.png", word, "wordmark only"),
    ]:
        kb = save_png(img, os.path.join(L, name))
        print(f"   {name:24} {str(img.size):12} {kb:>4}KB  {note}")

    for src, fmt in [(mark, "logo-full-{w}.png"),
                     (mark_light, "logo-full-light-{w}.png"),
                     (mark_white, "logo-full-white-{w}.png")]:
        for n, s, kb in widths(src, os.path.join(L, fmt), [400, 800, 1600]):
            print(f"   {n:24} {str(s):12} {kb:>4}KB")

    F = os.path.join(BRAND, "favicon")
    print("\nfavicon/  (icon only — the wordmark is unreadable below ~100px)")
    for s in (16, 32, 48, 64):
        save_png(square(icon, s), os.path.join(F, f"favicon-{s}x{s}.png"))
    square(icon, 48).save(
        os.path.join(F, "favicon.ico"),
        sizes=[(16, 16), (32, 32), (48, 48)],
    )
    # iOS composites onto black if the icon is transparent, so give it a real background
    square(icon, 180, bg=(255, 255, 255), pad=0.12).save(os.path.join(F, "apple-touch-icon.png"))
    save_png(square(icon, 192), os.path.join(F, "icon-192.png"))
    save_png(square(icon, 512), os.path.join(F, "icon-512.png"))
    # maskable: Android crops to a circle, so keep art inside the 80% safe zone
    square(icon, 512, bg=(255, 255, 255), pad=0.20).save(os.path.join(F, "maskable-512.png"))
    print("   favicon.ico (16/32/48), favicon-16/32/48/64.png")
    print("   apple-touch-icon.png 180  (white bg — iOS ignores transparency)")
    print("   icon-192.png, icon-512.png, maskable-512.png (20% safe zone)")

    manifest = {
        "name": "Build Our Site",
        "short_name": "BuildOurSite",
        "description": "Websites, software, AI and automation for Indian businesses.",
        "start_url": "/",
        "display": "standalone",
        "background_color": "#FFFFFF",
        "theme_color": GREEN,
        "icons": [
            {"src": "/assets/brand/icon-192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "/assets/brand/icon-512.png", "sizes": "512x512", "type": "image/png"},
            {"src": "/assets/brand/maskable-512.png", "sizes": "512x512",
             "type": "image/png", "purpose": "maskable"},
        ],
    }
    with open(os.path.join(F, "site.webmanifest"), "w") as fh:
        json.dump(manifest, fh, indent=2)

    S = os.path.join(BRAND, "social")
    print("\nsocial/")
    og = Image.new("RGBA", (1200, 630), CREAM + (255,))
    m = mark.resize((760, round(mark.height * 760 / mark.width)), Image.LANCZOS)
    og.alpha_composite(m, ((1200 - m.width) // 2, (630 - m.height) // 2))
    og.convert("RGB").save(os.path.join(S, "og-image.png"))
    square(icon, 1024, bg=(255, 255, 255), pad=0.14).convert("RGB").save(
        os.path.join(S, "avatar-1024.png"))
    print("   og-image.png 1200x630  (link previews)")
    print("   avatar-1024.png        (social profile pictures)")

    # Copies the running site serves
    print("\nwired into the app:")
    for f in ["logo-full.png", "logo-full-light.png", "logo-full-white.png",
              "logo-icon.png", "logo-icon-white.png"]:
        shutil.copy2(os.path.join(L, f), os.path.join(PUB_BRAND, f))
    for f in ["icon-192.png", "icon-512.png", "maskable-512.png", "apple-touch-icon.png"]:
        shutil.copy2(os.path.join(F, f), os.path.join(PUB_BRAND, f))
    shutil.copy2(os.path.join(S, "og-image.png"), os.path.join(PUB_BRAND, "og-image.png"))
    shutil.copy2(os.path.join(F, "site.webmanifest"),
                 os.path.join(APP, "public", "site.webmanifest"))
    shutil.copy2(os.path.join(F, "favicon.ico"), os.path.join(APP, "app", "favicon.ico"))
    shutil.copy2(os.path.join(F, "icon-192.png"), os.path.join(APP, "app", "icon.png"))
    shutil.copy2(os.path.join(F, "apple-touch-icon.png"), os.path.join(APP, "app", "apple-icon.png"))
    print("   public/assets/brand/*, public/site.webmanifest")
    print("   app/favicon.ico, app/icon.png, app/apple-icon.png")

    print(f"\nbrand colours: green {GREEN}   dark {DARK}")
    print("done.")


if __name__ == "__main__":
    main()
