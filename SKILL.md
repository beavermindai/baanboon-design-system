---
name: baan-boon-design
description: Use this skill to generate well-branded interfaces and assets for Baan Boon Brooms (บ้านบูรณ์, Somboonphol Craft Co., Ltd., Thailand) — hand-crafted sorghum brooms and brushes. Use for production code, throwaway prototypes, mocks, slides, social posts, or anything that needs to look and feel like Baan Boon. Contains essential design guidelines, colors, type, fonts, assets, illustrations, and a marketing-site UI kit.
user-invocable: true
---

# Baan Boon design skill

Baan Boon is a 35+ year family workshop in Thailand making hand-crafted sorghum brooms and brushes. UNESCO Seal of Excellence (2007). Exported to 12+ countries. The brand reads quiet, sincere, warm-natural, craft-proud.

## How to use this skill

1. Read `README.md` first — it covers brand context, content fundamentals (voice, casing, bilingual rules), visual foundations (color, type, motifs, animation, hover/press, shadows, layout), and iconography.
2. Use `colors_and_type.css` as the source of truth for tokens. Import it, don't redefine its variables.
3. Browse `assets/` for the logo, hand-drawn brand illustrations (ink line + watercolor), product photography, and recognition seals.
4. Browse `preview/` for design-token reference cards (colors, type, spacing, components) — useful as visual reference even when working in code.
5. Use `ui_kits/marketing-site/` as a starting point or visual reference when building marketing pages — it recreates baanboonbrooms.com using the brand tokens. Components in `ui_kits/marketing-site/index.html` are all defined inline as a single self-contained React file.

## Producing artifacts

- **Slides, mocks, throwaway prototypes:** copy the relevant assets out of `assets/` into your output folder and reference them from your static HTML. Import `colors_and_type.css` and lean on the `.bb-*` semantic classes (or copy the tokens you need).
- **Production code:** the tokens, semantic classes, and UI kit components are written to be lifted straight into a real codebase. The CSS is plain — no preprocessor required.

## When the user invokes this skill without other guidance

Ask what they want to build (slide deck? landing page? Instagram post? packaging mock?), confirm tone (formal export vs. friendly retail vs. festive seasonal), confirm whether they want bilingual Thai/English or English only, and ask whether the audience is Thai or international. Then design as an expert who knows this brand intimately.

## Hard rules

- **The wordmark is a fixed image.** Never re-set "baan boon" in a font. Use `assets/logo.png`.
- **Black on light only.** The logo is never tinted or inverted (the footer is the one allowed inversion, see Footer.jsx).
- **No emoji.** The brand doesn't use them. The pencil glyph `✎` is the one exception — used to mark editor's notes.
- **No gradients, no glassmorphism, no rounded-corner-with-left-border cards.** The brand is honest, physical, square-edged.
- **Warm light only.** Photography is warm-natural; shadows are warm wood-rooted, never blue.
- **Don't over-edit the translated-from-Thai voice.** Phrases like "save environment" are part of the brand — keep them.
- **Bilingual when relevant.** Thai (บ้านบูรณ์) and English sit side by side; neither subordinates the other.

## Substitution flags

- **Wordmark fonts** — the logo is custom-drawn; Sarabun + Caveat (Google Fonts) are the closest body and accent stand-ins.
- **UI iconography** — the brand has no icon system. Use Lucide via CDN for functional icons; flag this if the user has a hand-drawn glyph set.
- **Press article titles** — invented in the UI kit to demonstrate layout; real outlets are real, individual story titles are not.
- **Product names and prices** — invented in the UI kit; the real site doesn't list either.

If a constraint forces you outside these rules, flag it and ask the user before deviating.
