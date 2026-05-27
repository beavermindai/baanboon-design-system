# Marketing site UI kit · baanboonbrooms.com

A near-pixel recreation of [baanboonbrooms.com](https://www.baanboonbrooms.com) as a click-through prototype.

## What's in it

| File | What it is |
|---|---|
| `index.html` | Live interactive demo — click nav to move between pages |
| `styles.css` | Kit-scoped stylesheet, imports `../../colors_and_type.css` |
| `NavBar.jsx` | Top nav with logo, links, socials, active-page underline |
| `Footer.jsx` | Dark espresso footer with brand block + contact channels |
| `AboutPage.jsx` | "OUR STORY" + "OUR PRODUCT" long-form, with hero pair, illustration break, and UNESCO/AHPADA recognition |
| `ProductPage.jsx` | Product grid + filter chips + Baan Boon's note pattern + modal product detail |
| `StorePage.jsx` | Stockist list grouped by region |
| `ArticlePage.jsx` | Press / interviews — one feature article + 3-up grid |
| `ContactPage.jsx` | Contact form with single-underline fields + "Thanks for submitting!" success state |

## Patterns to reuse

- **`<SectionHeader>`** — the two-line uppercase-tracked + script-accent header pattern that opens every page (`OUR STORY` / `— our story.`). Re-exported by `AboutPage.jsx`.
- **`bb-note`** — the pencil-glyph (✎) editor's note. Cream block, left ink rule.
- **`bb-recognition`** — quiet-credibility seal pattern (UNESCO / AHPADA, awards, certifications).
- **`bb-illustration-break`** — sparse hand-drawn ink illustration as a section divider.

## Caveats

- **Functionality is mocked.** Form submission, product ordering, and external store links don't actually go anywhere — this is a visual prototype.
- **Product names and prices are invented.** The live site doesn't list either; we made up plausible names and Thai baht prices for the prototype.
- **Press article titles and excerpts are invented** to demonstrate the layout — the real outlets (`a day Magazine`, `The Continuum`, `DesignWanted`, `Casa Living Korea`) are real partners listed on the live site.
- **The site is a Wix template.** This kit is *not* a 1-to-1 dom-level recreation — it reinterprets the same content into a cleaner editorial structure using the brand tokens. If you have a Figma file or the original Wix export, drop it in and we can match closer.
