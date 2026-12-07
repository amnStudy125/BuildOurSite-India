# Build Our Site — brand assets

Everything here is generated from one master file by `scripts/build-brand.py`.
Don't hand-edit these — change the script or the master and re-run:

```bash
python3 scripts/build-brand.py
```

**Master:** `public/assets/imgs/template/logo-buildoursite.jpg`

---

## Colours

| Role | Hex | Used for |
|---|---|---|
| Brand green | `#0F964F` | The mark, and "Our" in the wordmark |
| Brand dark | `#323A3C` | "Build" and "Site" in the wordmark |

**Note:** the brand green is *not* the website's accent colour, which is teal `#006D77`. Two different greens doing the same job. Worth resolving at some point — either shift the site accent to the logo green, or accept them as separate and never place them next to each other.

---

## The tagline is gone

The master includes "WEB DEVELOPMENT AGENCY" under the wordmark. The current lockup drops it.

This was a recomposition, not a crop — the mark (y 9–182) is taller than the tagline (y 141–164), so cropping the tagline away would have cut the bottom off the icon. The script extracts the mark and the wordmark separately and rebuilds the lockup with the icon at 115px, about 1.5× the wordmark height.

---

## `logo/`

| File | When to use |
|---|---|
| `logo-full.png` | **Primary.** Light backgrounds — white, cream `#FAEDE3`, light grey |
| `logo-full-light.png` | Dark backgrounds. Wordmark turns white, mark stays green |
| `logo-full-white.png` | **Teal, green or photographic backgrounds.** All white |
| `logo-full-ink.png` | Single-colour print, faxes, stamps |
| `logo-icon.png` | The mark alone — avatars, favicons, app icons, watermarks |
| `logo-icon-light.png` / `logo-icon-white.png` | Mark on dark / coloured backgrounds |
| `logo-wordmark.png` | Wordmark alone. Rare — only when the mark appears separately |

Each full lockup also ships at 400 / 800 / 1600px wide.

**Use `logo-full-white.png` on the site's teal.** The brand green on `#006D77` is close to unreadable — I checked, and it fails badly. Never put the primary logo on teal.

---

## `favicon/`

| File | Where it goes |
|---|---|
| `favicon.ico` | Multi-resolution 16/32/48 |
| `favicon-16/32/48/64.png` | Individual sizes |
| `apple-touch-icon.png` | 180px, **white background** — iOS composites transparency onto black |
| `icon-192.png`, `icon-512.png` | Android / PWA |
| `maskable-512.png` | Android adaptive icons, art inside the 80% safe zone so circular crops don't clip it |
| `site.webmanifest` | PWA manifest |

The favicon uses the **mark only**. The full lockup is illegible below about 100px.

Be aware the mark is detailed — the code brackets and the circle. At 16px it reads as a green shape rather than a recognisable logo. That's normal for a detailed mark, and most modern browsers use the 32px version anyway. If 16px legibility ever matters, it needs a simplified mark, which is a design job rather than an export setting.

---

## `social/`

| File | Where |
|---|---|
| `og-image.png` | 1200×630, link previews on WhatsApp, LinkedIn, X, Slack |
| `avatar-1024.png` | Square profile picture for social accounts |

---

## Wired into the site

`build-brand.py` copies what the site serves:

```
public/assets/brand/    logos, icons, og-image
public/site.webmanifest
app/favicon.ico
app/icon.png
app/apple-icon.png
```

Header and footer use `logo-full.png`; the header switches to `logo-full-white.png` on dark variants. Next.js resizes and re-encodes to WebP per breakpoint, so the PNG source weight isn't what ships.

---

## Worth knowing

**There's no SVG, and there should be.** The master is a JPEG, so every asset here is raster. An SVG would be a few KB, crisp at any size, and recolourable in CSS. I couldn't vectorise it properly in this environment, and an auto-trace would have come out worse than the PNG. The right fix is a real vector master — from whoever designed it, or traced once in Illustrator or Figma from `logo/logo-full-1600.png`. Drop that in and this whole set can be regenerated from it.

**The transparency is recovered, not original.** The master is art on a white background. The script recovers an alpha channel and un-premultiplies the edges so there's no white halo. It's clean, but a vector master would be cleaner.

**Colours are snapped.** JPEG compression turned two flat colours into thousands of near-identical ones. The script snaps every ink pixel back to the exact brand green or dark, keeping antialiasing in the alpha channel. This made the files roughly half the size and the green consistent.
