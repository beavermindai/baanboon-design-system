# Baan Boon Design System

> บ้านบูรณ์ — Hand-crafted sorghum brushes & brooms from Thailand.
> A 35+ year family workshop. UNESCO Seal of Excellence (2007).

This folder holds the brand, type, color, asset and UI kit definitions for designing on behalf of **Baan Boon Brooms** (a brand of Somboonphol Craft Co., Ltd., Thailand).

---

## 1 · Brand context

**Who they are.** Baan Boon is a manufacturer and exporter of natural, handcrafted sorghum brooms and brushes. Local artisans have been making these for more than 35 years. The team treats employees like family — many have been with the workshop since the beginning.

**What they make.** High-quality, pollen-free sorghum brooms and brushes. Over 1,000 designs created across three decades. Exported to 12+ countries including Japan, South Korea, Taiwan, US, UK, Italy, Sweden, Switzerland, France, Germany, Australia.

**Recognition.** UNESCO + AHPADA Seal of Excellence for Handicrafts (South East Asia), 2007. Featured in *a day Magazine*, *The Continuum*, *DesignWanted*, *Casa Living Korea*, *Brand Think*, *Happening*, *TV Asahi*, Thai Airways, Dell Thailand campaign, and more.

**Sister brand.** Somboonphol Craft Co., Ltd. — the parent craft company. ([somboonphol.com](http://somboonphol.com))

**Channels.**
- Website: [baanboonbrooms.com](https://www.baanboonbrooms.com) (Wix-hosted)
- LINE shop (Thailand): [@baanboonbrooms](https://shop.line.me/@baanboonbrooms)
- Instagram (international): [@baanboon.brooms](https://www.instagram.com/baanboon.brooms/?hl=en) — canonical link
- Facebook: [brooms.baanboon](https://www.facebook.com/brooms.baanboon)
- Contact: baanboon@somboonphol.com

### Sources this system was built from
- **Live website** — `https://www.baanboonbrooms.com` (About, Product, Store, Service, Article, Contact)
- **Product photography** — pulled directly from the Wix CDN (`static.wixstatic.com/media/e5e870_…`) into `assets/`
- **Brand wordmark** — `assets/logo.png` ([source](https://static.wixstatic.com/media/e5e870_57ac4bf6d3094b6e9dfaef5e387667e5~mv2.png))
- **Hand-drawn broom illustration** — `assets/broom-bid.png` (used on the About page)

> No Figma or codebase was provided. Everything in this system is reverse-engineered from the public website and product photography. Flag this if you have access to the original brand book.

---

## 2 · Content fundamentals

**Voice.** Quiet, sincere, craft-proud. Sentences are short and declarative. The brand never raises its voice — it states what is true about the work and lets the work speak.

**Person.** Mostly **we** (the workshop, the family of makers). Customers are addressed in plain English without a hard sell. Heavy use of "our" — *our story, our product, our interview* — framing the brand as a shared possession of the makers.

**Casing.** **UPPERCASE SECTION HEADERS** ("OUR STORY", "OUR PRODUCT", "OUR INTERVIEW") set the rhythm of the site — they feel stamped or labelled, like crates. Body copy is sentence case. Brand name in product copy is lowercase script ("baan boon") to echo the wordmark; in formal copy, title case ("Baan Boon").

**Bilingual.** Thai (บ้านบูรณ์) and English sit side by side, never one above the other in importance. Thai appears in the wordmark and as the standalone brand name in footers. Long-form storytelling is English.

**Tone examples (verbatim from the site).**
> "Baan Boon is a manufacturer and exporter of natural handcrafted sorghum brooms and brushes."
> "Our local artisans have gently crafted these sorghum brooms and brushes for more than 35 years."
> "We treat all of our employees like a family."
> "Our sorghum brooms & brushes save environment as they are pollen-free."

The phrasing has a translated-from-Thai quality (e.g. "save environment") — keep that warmth. Do not over-edit it into polished American marketing English. It's part of the brand.

**Annotations.** The site uses a literal pencil glyph ("✎ Baan Boon's Note: …") to set apart practical asides. Use this for notes, tips, in-page asides — sparingly.

**Emoji.** Not used. Avoid.

**Numerals.** Years and counts are spelled out as digits ("35 years", "12 countries", "1,000 designs"). The numbers are part of the credibility — show them.

---

## 3 · Visual foundations

### Color
Warm, dry, natural. The palette is sorghum-stalk yellow on cotton-sack cream, with espresso-wood depth and ink-black for type and binding. Product accents (deep green, electric blue, terracotta) come from dyed bristles — use only as tactical accent, never as primary surface. See `colors_and_type.css` for tokens; `preview/colors-*.html` for swatches.

### Typography
- **Wordmark** — a hand-brushed calligraphic logo. Treat it as a fixed image (`assets/logo.png`); never re-set it.
- **Workhorse sans** — Sarabun (supports Thai + Latin). Lowercase setting feels closest to the brand.
- **Editorial serif** — Fraunces, italic, for pull-quotes and magazine moments.
- **Hand-brushed script** — Caveat, for the rare display moment that echoes the logo. Use sparingly — overusing it cheapens the wordmark.

> ⚠ **Font substitution flag.** The wordmark is a custom-drawn brush calligraphy and is not available as a font. Sarabun + Caveat are the closest Google Fonts approximation of the body and accent feel. If you have the original brand fonts (or a TTF of the wordmark family), drop them in `fonts/` and update `colors_and_type.css`.

### Backgrounds
- **Default page** = warm off-white (`--bb-paper`). The brand never sits on cold pure white.
- **Card surface** = a half-shade warmer cream (`--bb-cream`).
- **Hero moments** = full-bleed warm photography (artisan hands, raw sorghum, finished broom on dark wood floor).
- **Dramatic moments** = espresso wood (`--bg-inverse`) with cream text — mimics the chiaroscuro of the product photography.
- **No gradients.** No glassmorphism. No noise textures (the photography already brings grain).

### Imagery
Warm-toned, naturally lit, slightly grainy. Dark wood floors. Strong side-light from a window. Human hands in frame more often than not. Color in imagery skews warm gold / sand / espresso — never cool. When showing color products (dyed brooms), the saturated bristle pops against muted clothing or linen.

### Animation
Restrained. The brand is craft, not technology. Use:
- 200–300ms fades on hover.
- 400–600ms gentle slides on enter (no bounces, no springs).
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)` (soft ease-in-out). Never elastic.
- **Never** auto-rotating carousels or kinetic typography.

### Hover & press states
- **Hover (links/buttons):** ink darkens by ~8% and the text underline thickens. Photos lift slightly: `transform: translateY(-2px)` + warm shadow.
- **Press:** ink shifts to `--accent-press` (sorghum-deep). Buttons compress by 1px (no shrink scale).
- **Focus:** 2px sorghum outline, 2px offset. Never blue.

### Borders & rules
- 1px hairlines in `--border-hair`. Used to divide editorial sections.
- Heavier ink rules (2px solid `--bb-ink`) for emphasis dividers and form underlines.
- Form inputs use a **single bottom border**, not a 4-sided box — this matches the website's contact form.

### Shadows
Warm, never blue. Two systems:
- **UI shadows** — `--shadow-1/2/3`, subtle, RGB rooted in wood-brown.
- **Photo shadows** — `--shadow-photo`, dramatic side-light drop. Used on featured product imagery to mimic the gallery lighting in the site's photography.

### Corner radii
Mostly **square**. Radius is the exception, used only for soft interactive elements:
- Cards, surfaces, photo frames → `0` (square)
- Buttons (pill style) → `--r-pill`
- Small chips / tags → `--r-md` (4px)

The brand's honesty comes from straight edges and physical materials. Don't over-round.

### Layout
- **Generous whitespace.** The website lets long-form copy breathe at ~660px line length.
- **Vertical rhythm of 8/16/24/48/96 px**, anchored to the 4px grid.
- **Centered, asymmetric** — the site uses a centered editorial column with photography that occasionally breaks alignment (a hand-drawn illustration peeks in from the side).
- **Sticky elements** are minimal — only the top nav. Bottom-pinned buttons feel wrong here.

### Transparency & blur
Mostly avoided. The brand reads "physical and made of stuff". When transparency is used, it's always over photography, with `backdrop-filter: blur(8px)` on dark image overlays for legibility.

### Cards
A "card" is rarely a hard-edged container. Prefer:
- A photograph + caption beneath (no card chrome).
- A cream block (`--bg-2`) with `--shadow-1`, square corners, hairline border.

### Drawn illustrations
The site uses sparse black-ink **hand-drawn broom illustrations** (`assets/broom-bid.png`, `assets/broom-tin.png`) as decorative interludes. These are the "icons" of the brand — see § 4.

---

## 4 · Iconography

See the dedicated **ICONOGRAPHY** section below — written after the assets were inventoried.

### Approach
Baan Boon does **not** use a standard icon library. The brand's iconography is **hand-drawn, ink-on-paper broom and brush illustrations** that appear at large scale as decorative interludes, not at small scale as UI affordances. There is no icon font, no Lucide/Heroicons-style line set.

For UI work that needs functional small icons (hamburger menu, social, chevron, search), the website uses **flat black silhouettes at very small sizes** (Facebook / Instagram glyphs at 22px, LINE app glyph at 52px). They are sourced as PNGs from the Wix CDN — not from a system.

### What we use here
- **Brand illustrations** (the website's actual icons) live in `assets/broom-bid.png` and `assets/broom-tin.png`. Use these at 200–500px, never below 80px.
- **Functional UI icons** are substituted from **Lucide** ([lucide.dev](https://lucide.dev)) — a thin 1.5-stroke set that matches the brand's quiet, hand-drawn feel better than the heavier Material/Heroicon families. Loaded via CDN.

> ⚠ **Substitution flag.** Lucide is a stand-in. If Baan Boon has hand-drawn UI glyphs in a brand book we haven't seen, swap them in.

### Emoji & unicode
- **Emoji** — not used.
- **Unicode glyphs as icons** — the website does this once: a pencil character (`✎`) used to mark editor's notes. Re-use that pattern. No other unicode-as-icon usage.

### Logos
- `assets/logo.png` — primary wordmark (Thai + Latin). Black on light. Never tint, never invert.
- `assets/unesco-logo.png`, `assets/ahpada-logo.png` — recognition seals.

---

## 5 · Index — files in this folder

```
README.md                  ← you are here
SKILL.md                   ← agent skill manifest (Claude Code compatible)
colors_and_type.css        ← brand tokens + semantic type styles
assets/                    ← logos, photography, hand-drawn illustrations
  logo.png                   primary wordmark
  hero-artisan.jpg           sorghum sorting (artisan hands)
  hero-workshop.jpg          broom binding moment
  broom-bid.png              hand-drawn ink broom illustration (small)
  broom-tin.png              hand-drawn ink broom illustration (tall)
  illus-card-newyear.png     watercolor festive broom illustration
  product-1.jpg … 10.jpg     product hero photography
  product-collection.png     range still life on dark wood
  unesco-logo.png            UNESCO seal
  ahpada-logo.png            AHPADA seal
preview/                   ← Design System tab cards (colors, type, components…)
ui_kits/
  marketing-site/            recreation of the public website
    index.html               interactive demo
    *.jsx                    individual components
    README.md
```

(Slide template kit and additional product surfaces can be added as those resources become available.)
