#!/usr/bin/env python3
"""
Import generated images into the site.

    python3 scripts/import-images.py ~/Downloads

Point it at the folder you downloaded the Higgsfield images into. It matches
each file by the job id embedded in its filename, crops to the aspect ratio
that slot needs, resizes, converts to WebP and writes it to
public/assets/imgs/bos/. Nothing needs renaming first.

Safe to re-run — it overwrites targets and reports what it did.

Requires Pillow:  pip install Pillow
"""

import argparse
import json
import os
import re
import sys

try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow is not installed. Run: pip install Pillow")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, "scripts", "image-manifest.json")
APP_DIR = os.path.join(ROOT, "app")
OUT_DIR = os.path.join(ROOT, "public", "assets", "imgs", "bos")

# Page heroes still point at the old JPEGs. We only switch them over once the
# replacement files actually exist on disk — repointing first would leave the
# site showing broken images until someone remembered to run this.
#   old src -> (new src, width, height)
HERO_REPOINT = {
    "/assets/imgs/page/homepage1/banner_indian_real.jpg": ("/assets/imgs/bos/hero-home.webp", 1600, 1280),
    "/assets/imgs/page/homepage1/img-1_indian_real.jpg":  ("/assets/imgs/bos/home-why-us.webp", 1600, 1200),
    "/assets/imgs/page/homepage1/img-2_indian_real.jpg":  ("/assets/imgs/bos/home-faq.webp", 1280, 1600),
    "/assets/imgs/page/about/1/about_hero_indian.jpg":    ("/assets/imgs/bos/hero-about.webp", 1600, 1280),
    "/assets/imgs/page/contact/contact_hero_indian.jpg":  ("/assets/imgs/bos/hero-contact.webp", 1600, 1280),
    "/assets/imgs/page/work/work_hero_indian.jpg":        ("/assets/imgs/bos/hero-work.webp", 1600, 1280),
    "/assets/imgs/page/pricing/pricing_hero_indian.jpg":  ("/assets/imgs/bos/hero-pricing.webp", 1600, 1280),
}


def repoint_heroes():
    """Switch page heroes to the new images, but only those that now exist."""
    ready = {
        old: new
        for old, new in HERO_REPOINT.items()
        if os.path.isfile(os.path.join(OUT_DIR, os.path.basename(new[0])))
    }
    if not ready:
        return 0, len(HERO_REPOINT)

    changed = 0
    for dirpath, _, files in os.walk(APP_DIR):
        for fn in files:
            if not fn.endswith(".js"):
                continue
            path = os.path.join(dirpath, fn)
            src = open(path).read()
            out = src

            for old, (new, w, h) in ready.items():
                if old not in out:
                    continue
                out = out.replace(old, new)
                i = out.index(new)
                head, seg, tail = out[:i], out[i : i + 450], out[i + 450 :]
                seg = re.sub(r"width=\{\d+\}", f"width={{{w}}}", seg, count=1)
                seg = re.sub(r"height=\{\d+\}", f"height={{{h}}}", seg, count=1)
                out = head + seg + tail

            if out != src:
                open(path, "w").write(out)
                changed += 1

    return len(ready), len(HERO_REPOINT) - len(ready)

UUID_RE = re.compile(
    r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}", re.I
)


def crop_to_ratio(im, tw, th, gravity="center"):
    """Crop the largest region matching the target ratio."""
    target = tw / th
    w, h = im.size

    if w / h > target:
        new_w = int(h * target)
        left = {"left": 0, "right": w - new_w}.get(gravity, (w - new_w) // 2)
        box = (left, 0, left + new_w, h)
    else:
        new_h = int(w / target)
        if gravity == "top":
            top = 0
        elif gravity == "bottom":
            top = h - new_h
        else:
            # Bias slightly above centre — faces sit in the upper half, and the
            # theme's corner pattern covers the very top-right anyway.
            top = int((h - new_h) * 0.4)
        box = (0, top, w, top + new_h)

    return im.crop(box)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("source", help="Folder containing the downloaded images")
    ap.add_argument("--quality", type=int, default=82, help="WebP quality (default 82)")
    ap.add_argument("--dry-run", action="store_true", help="Report without writing")
    args = ap.parse_args()

    if not os.path.isdir(args.source):
        sys.exit(f"Not a folder: {args.source}")

    manifest = json.load(open(MANIFEST))["images"]
    by_job = {m["job"].lower(): m for m in manifest}

    # Index the download folder by job id
    found = {}
    for fn in os.listdir(args.source):
        if not fn.lower().endswith((".png", ".jpg", ".jpeg", ".webp")):
            continue
        hit = UUID_RE.search(fn)
        if hit:
            found[hit.group(0).lower()] = os.path.join(args.source, fn)

    os.makedirs(OUT_DIR, exist_ok=True)

    done, missing, total_kb = 0, [], 0

    for m in manifest:
        job = m["job"].lower()
        src = found.get(job)
        if not src:
            missing.append(m)
            continue

        im = Image.open(src)
        if im.mode not in ("RGB", "L"):
            im = im.convert("RGB")

        ow, oh = im.size
        im = crop_to_ratio(im, m["w"], m["h"], m.get("gravity", "center"))
        im = im.resize((m["w"], m["h"]), Image.LANCZOS)

        out = os.path.join(OUT_DIR, m["target"])
        if not args.dry_run:
            im.save(out, "WEBP", quality=args.quality, method=6)
            kb = os.path.getsize(out) // 1024
        else:
            kb = 0
        total_kb += kb

        done += 1
        flag = " ⚠ heavy" if kb > 250 else ""
        print(f"  ✓ {m['target']:38} {ow}x{oh} → {m['w']}x{m['h']}  {kb}KB{flag}")

    print(f"\n  {done}/{len(manifest)} imported, {total_kb}KB total")

    if missing:
        print(f"\n  {len(missing)} not found in {args.source}:")
        for m in missing:
            print(f"    ✗ {m['target']:38} job {m['job'][:8]}…  ({m['subject']})")
        print("\n  Download those, then re-run — already-imported files are just overwritten.")

    if done and not args.dry_run:
        switched, still_old = repoint_heroes()
        if switched:
            print(f"\n  Repointed {switched} page hero(es) to the new images.")
        if still_old:
            print(f"  {still_old} hero(es) left on the old image — their file wasn't imported yet.")
        print("\n  Next: npm run build, then check the pages.")


if __name__ == "__main__":
    main()
