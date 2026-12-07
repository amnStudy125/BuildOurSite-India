# Homepage Image Prompts — India

Replacing the Agon template's stock photography with Indian-context imagery.

## Two constraints that affect composition

**1. The top-right corner gets covered.** Both section images sit inside `.block-video.icon-pattern`, which overlays a cream geometric pattern (`pattern-3.svg`, 146×132px) on the top-right corner. Keep faces and key detail out of that area — put the subject centre or lower-left.

**2. Corners are rounded** (`bdrd-16`). Don't put anything important within ~20px of any edge.

---

## Image 1 — "Why us" section

`public/assets/imgs/page/homepage1/img-1.png` → replace with `home-why-us-india.webp`

**Target: 1600 × 1260 px (4:3 landscape)**

```
Editorial photograph of two Indian business owners in their late twenties reviewing
a website on a laptop together in a small modern office in India. One is pointing at
something on screen mid-conversation, the other is taking notes. Natural daylight
from a window on the left, warm and slightly directional. The room is real and
lived-in — a exposed-brick or painted concrete wall, a shelf with box files and a
small brass Ganesha or potted money plant, a whiteboard with rough wireframe
sketches, a steel tumbler of chai on the desk. Subjects positioned centre-left,
upper-right third of the frame left visually quiet. Candid, unposed, both looking at
the screen rather than the camera. Shot on 35mm, f/2.0, shallow but not extreme
depth of field. Muted warm colour grade — terracotta, cream, deep teal accents.
Photojournalistic, not corporate stock. 4:3 landscape.
```

---

## Image 2 — FAQ section

`public/assets/imgs/page/homepage1/img-2.png` → replace with `home-faq-india.webp`

**Target: 1600 × 1850 px (4:5 portrait)**

```
Editorial portrait-orientation photograph of an Indian small business owner in her
mid-thirties at the counter of her own shop — a fabric or handloom store — using a
tablet to check an order. She is wearing a simple cotton kurta, no corporate suit.
Behind her, neatly stacked bolts of colourful fabric in soft focus. A phone rests on
the counter showing a WhatsApp conversation. Warm afternoon light coming in from a
shopfront to her left. She has a slight, natural half-smile, looking down at the
tablet, not at the camera. Composition is vertical with her in the lower two-thirds
of the frame; the top-right area is soft background only. Shot on 50mm, f/2.2.
Muted warm grade — ochre, cream, deep teal. Real Indian retail environment, not a
studio set. Documentary photography style. 4:5 portrait.
```

---

## Image 3 — Hero (if you want to replace it too)

`public/assets/imgs/page/homepage1/banner.png` → replace with `hero-build-our-site-india.webp`

**Target: 2200 × 2300 px (roughly 1:1, slightly tall)**

```
Editorial photograph of a young Indian entrepreneur seated at a desk in a bright
co-working space in an Indian city, looking at a laptop that displays a clean modern
website dashboard. A second monitor to the side shows a simple analytics chart.
Large window behind with soft diffused light and a suggestion of an Indian
streetscape outside — not sharp enough to identify. On the desk: a steel chai
tumbler, a notebook with handwritten notes in English, a phone. Subject centred,
generous negative space around them for text overlay. Warm natural light, muted
grade with terracotta and deep teal accents. Confident and calm, not triumphant.
Shot on 35mm, f/2.8. Square-ish crop, slightly taller than wide.
```

---

## Negative prompt — use with all three

Straight from the image-style rules in the brand brief:

```
no generic corporate stock photography, no people pointing at laptops for the camera,
no fake glass-walled office, no blue technology gradient backgrounds, no circuit-board
or neural-network graphics, no robots, no humanoid AI, no holographic UI floating in
mid-air, no handshakes, no group of people in suits laughing at a conference table,
no Western office interiors, no exaggerated saturation, no lens flare, no text,
no watermarks, no logos, no distorted hands, no extra fingers
```

---

## What makes these read as Indian rather than generic

The details do the work, not the faces. The chai tumbler, the box files, the money plant, the handloom bolts, the WhatsApp screen. A prompt that only says "Indian businessman" gets you a stock photo with different casting. A prompt that names the objects in the room gets you a photograph that looks like it was taken in India.

Two things to watch when you generate:

- **Hands on keyboards** are the most common failure. Generate 4 variants and check hands before committing.
- **Any text the model invents** — on the whiteboard, the screen, the shop signage — will be gibberish. Either accept it soft-focused, or crop it out.

---

## After you have the files

Convert to WebP at quality 80, drop into `public/assets/imgs/bos/`, then update two lines in `app/page.js`:

```js
// "Why us" section
src="/assets/imgs/bos/home-why-us-india.webp"

// FAQ section
src="/assets/imgs/bos/home-faq-india.webp"
```

The `width`/`height` props need to match the new files' real dimensions or Next.js will report layout shift.

---

## Separate issue worth fixing

The header and footer still show the Agon logo (`logo.svg` / `logo-white.svg`) — visible as "agon" in your screenshots. No image prompt will fix that; it needs your actual Build Our Site logo files dropped into `public/assets/imgs/template/`, or new ones designed.
