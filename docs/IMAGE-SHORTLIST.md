# Free Image Shortlist — India Homepage

## Read this first — two honest limitations

**1. I could not download these images.** The sandbox network proxy returns 403 for `unsplash.com`, `images.unsplash.com`, `images.pexels.com` and `cdn.pixabay.com`. So the files have to be downloaded on your machine. Everything below is a verified link, not a file I've placed in the repo.

**2. I could not see these images.** I verified titles, photographers, shoot locations, dimensions and licence from page metadata — not by looking at them. The final aesthetic call is yours. Treat this as a filtered candidate list that saves you wading through 200 results, not as a finished selection.

---

## What I learned that changes the search

**Unsplash search does not mean what it says.** The top result for "indian startup office team" — `BUHf7bGbjOI`, "a man and a woman sitting in front of a computer" — is tagged by Unsplash itself as shot in **Dubai, United Arab Emirates**. Search matches loosely on visual similarity, so a lot of what surfaces under "indian" queries is Middle Eastern, Southeast Asian or studio work with South Asian models. Check the location line on the photo page before committing.

**The good modern Indian business photography on Unsplash is mostly paywalled.** `@curatedlifestyle` is the strongest contributor for contemporary Indian lifestyle and business work, but every one of their recent uploads is **Unsplash+** (premium subscription). Same for the Getty Images account. You can spot these instantly: the link contains `/plus?referrer=` and there's no `/download?force=true` link. Free photos always have the download link.

**Pexels is the better source for this specific brief.** No premium tier, and it has more work by photographers actually shooting in India. My recommendations below lean Pexels for that reason.

---

## Slot 1 — "Why us" section (landscape)

Replaces `img-1.png`. **Needs 4:3 landscape, target 1600 × 1200.**

### First choice — verified shot in India

**Business meeting collaboration in Ahmedabad office**
Photographer: Fahad Puthawala · Pexels licence (free, no attribution required)
https://www.pexels.com/photo/business-meeting-collaboration-in-ahmedabad-office-31786661/

The title explicitly names Ahmedabad, so location is confirmed rather than inferred. Same photographer has two more from what looks like the same shoot, useful if you want a consistent set across pages:

- https://www.pexels.com/photo/professional-man-in-white-suit-using-laptop-indoors-31786663/
- https://www.pexels.com/photo/businessman-in-white-suit-working-on-laptop-indoors-31786665/

### Second choice

**Young Indian photographer helping her friend with work on her laptop**
Photographer: Sanket Graphy · Pexels licence
https://www.pexels.com/photo/young-indian-photographer-is-helping-her-friend-in-the-work-she-is-doing-on-her-laptop-the-purpose-of-life-is-not-to-be-happy-it-is-to-be-useful-to-be-honorable-to-be-compassionate-t-15598638/

Two people, one screen, collaborative — closest in composition to what the slot currently holds.

### Third choice

**Man in orange t-shirt smiling while working on laptop**
Photographer: Yash Maramangallam · Pexels licence
https://www.pexels.com/photo/man-in-orange-t-shirt-smiling-while-working-on-laptop-9474021/
https://www.pexels.com/photo/photo-of-a-man-in-an-orange-shirt-working-on-his-laptop-9474025/

Warm orange reads well against the theme's terracotta and green-900 palette.

---

## Slot 2 — FAQ section (portrait)

Replaces `img-2.png`. **Needs roughly 4:5 portrait, target 1600 × 1850.** This is the harder slot — most free business photography is landscape.

### First choice

**Women in office by laptop at table**
Photographer: Biyani Girls College · Pexels licence
https://www.pexels.com/photo/women-in-office-by-laptop-at-table-18067562/

Shot at an Indian institution in Jaipur, so the setting is genuinely Indian rather than a studio approximation.

### Second choice

**Woman in red suit working on laptop at a cafe**
Photographer: Aayan Editz · Pexels licence
https://www.pexels.com/photo/woman-in-red-suit-sitting-and-working-on-laptop-at-cafe-25308980/

### Practical alternative

If nothing portrait works, take the strongest landscape image and crop it to 4:5 with the subject in the lower two-thirds. The script below does this. Cropping a 4000px-wide landscape to portrait usually still leaves you 1600px of usable width, which is all the slot needs.

### On the Yan Krukov sets

Searches will push a large `8837xxx` series by Yan Krukov at you — South Asian models in an office, technically clean, several portrait orientations. They're free and they'd work. But they're studio-shot with hired models, which is precisely the "generic corporate stock" look your own brand brief rules out. They're the safe fallback, not the first pick.

---

## Slot 3 — Hero (optional)

Replaces `banner.png`. **Needs roughly 1:1, target 2200 × 2300.** The current template banner is a cutout composite rather than a straight photograph, so swapping in a normal photo will change the section's character. Worth trying before committing.

---

## Better search URLs than the obvious ones

```
https://www.pexels.com/search/indian%20office%20work/
https://www.pexels.com/search/india%20startup/
https://www.pexels.com/search/indian%20shop%20owner%20phone/
https://www.pexels.com/search/india%20small%20business/
https://unsplash.com/s/photos/india-office        (add ?orientation=portrait for slot 2)
```

Other genuinely free sources worth a look:

- **Pixabay** — pixabay.com, CC0-style licence, weaker on people
- **Openverse** — openverse.org, searches many CC libraries at once, licences vary so check each
- **Wikimedia Commons** — commons.wikimedia.org, excellent for real Indian places, mostly requires attribution
- **StockSnap** — stocksnap.io, CC0, small library

---

## Licence notes

**Pexels** and **Unsplash** free licences both allow commercial use with no attribution required. You may not resell the photos as stock, and you may not use them to imply endorsement — relevant here: do not caption a stock photo as a named client or testimonial. Crediting the photographer isn't required but is decent practice.

**Unsplash+** requires a paid subscription. Don't use one of those files without it.

---

## Once you've downloaded them

Drop the originals anywhere and run the script in the repo root:

```bash
python3 scripts/prepare-images.py ~/Downloads/whyus.jpg --slot whyus
python3 scripts/prepare-images.py ~/Downloads/faq.jpg   --slot faq
python3 scripts/prepare-images.py ~/Downloads/hero.jpg  --slot hero
```

It crops to the exact ratio each slot needs, writes optimised WebP into `public/assets/imgs/bos/`, and prints the two lines to change in `app/page.js`.

Remember the composition constraint: the theme overlays a cream geometric pattern on the **top-right corner** of both section images, so use `--gravity left` or `--gravity bottom` if the subject's face sits up there.
