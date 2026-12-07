#!/usr/bin/env python3
"""
Crop and optimise a downloaded stock photo for a Build Our Site India image slot.

    python3 scripts/prepare-images.py ~/Downloads/photo.jpg --slot whyus
    python3 scripts/prepare-images.py ~/Downloads/photo.jpg --slot faq --gravity left

Slots match the real dimensions of the template images being replaced, so the
layout doesn't shift. Requires Pillow:  pip install Pillow
"""

import argparse
import os
import sys

try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow is not installed. Run: pip install Pillow")

REPO_IMG_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "public", "assets", "imgs", "bos",
)

SLOTS = {
    # slot:      (width, height, output filename,               replaces)
    "whyus": (1600, 1200, "home-why-us-india.webp", "homepage1/img-1.png"),
    "faq":   (1600, 1850, "home-faq-india.webp",    "homepage1/img-2.png"),
    "hero":  (2200, 2300, "hero-build-our-site-india.webp", "homepage1/banner.png"),
}


def crop_to_ratio(im, target_w, target_h, gravity="center"):
    """Crop the largest possible region matching the target aspect ratio."""
    target_ratio = target_w / target_h
    w, h = im.size
    current_ratio = w / h

    if current_ratio > target_ratio:
        # Too wide — trim the sides.
        new_w = int(h * target_ratio)
        if gravity == "left":
            left = 0
        elif gravity == "right":
            left = w - new_w
        else:
            left = (w - new_w) // 2
        box = (left, 0, left + new_w, h)
    else:
        # Too tall — trim top/bottom.
        new_h = int(w / target_ratio)
        if gravity == "top":
            top = 0
        elif gravity == "bottom":
            top = h - new_h
        else:
            # Bias slightly above centre: faces usually sit in the upper half,
            # and the theme's corner pattern eats the very top-right anyway.
            top = int((h - new_h) * 0.4)
        box = (0, top, w, top + new_h)

    return im.crop(box)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("source", help="Downloaded image file")
    p.add_argument("--slot", required=True, choices=sorted(SLOTS), help="Which image slot")
    p.add_argument(
        "--gravity",
        default="center",
        choices=["center", "left", "right", "top", "bottom"],
        help="Which part of the frame to keep when cropping (default: center)",
    )
    p.add_argument("--quality", type=int, default=82, help="WebP quality (default 82)")
    args = p.parse_args()

    if not os.path.isfile(args.source):
        sys.exit(f"Not found: {args.source}")

    target_w, target_h, out_name, replaces = SLOTS[args.slot]

    im = Image.open(args.source)
    if im.mode not in ("RGB", "L"):
        im = im.convert("RGB")

    orig_w, orig_h = im.size
    if orig_w < target_w:
        print(
            f"  warning: source is {orig_w}px wide, slot wants {target_w}px. "
            "Upscaling will look soft — try downloading the largest available size."
        )

    im = crop_to_ratio(im, target_w, target_h, args.gravity)
    im = im.resize((target_w, target_h), Image.LANCZOS)

    os.makedirs(REPO_IMG_DIR, exist_ok=True)
    out_path = os.path.join(REPO_IMG_DIR, out_name)
    im.save(out_path, "WEBP", quality=args.quality, method=6)

    size_kb = os.path.getsize(out_path) // 1024
    print(f"\n  {orig_w}x{orig_h}  ->  {target_w}x{target_h}   {size_kb} KB")
    print(f"  written: public/assets/imgs/bos/{out_name}")
    print(f"  replaces: {replaces}")
    print("\n  Update app/page.js:")
    print(f'    src="/assets/imgs/bos/{out_name}"')
    print(f"    width={{{target_w}}} height={{{target_h}}}")

    if size_kb > 300:
        print(
            f"\n  {size_kb} KB is heavy for a section image. "
            "Re-run with --quality 70 if it still looks fine."
        )


if __name__ == "__main__":
    main()
