# 18V Brand Guidelines

**Version 1 — approved 3 December 2026**  
Prepared for Dave Shull. Dave approved the palette and web support tints on 3 December 2026. On the same day he kept the live-site type: DM Sans for body and UI, and Libre Caslon Display for headings and short taglines. Colors are taken from the official logo artwork and `BRAND-COLORS.pdf`.

This file is the source of truth for the public website. The site check in `scripts/check-brand.mjs` fails when a color or font outside this list is introduced.

---

## 1. Logo

The official logo lives in Box: **Platte Valley Airpark / Marketing / Branding / Logos (Final)** (folder [374426889198](https://app.box.com/folder/374426889198)).

The mark is a custom hexagonal badge: a four-blade propeller behind a heavy geometric **18V** (the numerals sit in the left stem of the V; the right stroke of the V is detached). It is not a typeface. The primary lockup is **black + red** on a transparent field.

Pixel sampling of the official PNGs (2222×2222) matches the color PDF exactly: `#ef1100`, `#000000`, and `#f7f7f7`. A fourth color, `#ffffff`, is used for the light parts of the dark-background and white-accent variants (not listed as a swatch in the PDF, but present in the artwork).

### Variants and when to use them

| Variant | File | Artwork colors | Use on |
| --- | --- | --- | --- |
| **Main logo** (default) | `Main logo.png` / `.ai` / `.eps` | Black `#000000` + red `#ef1100`, transparent | White, `#f7f7f7`, or other light backgrounds |
| **White with red accent** | `White with red accent.png` / `.ai` / `.eps` | White `#ffffff` + red `#ef1100`, transparent | Black, photography, or other dark backgrounds |
| **Black with grey accent** | `Black with grey accent.png` / `.ai` / `.eps` | Black `#000000` + paper `#f7f7f7`, transparent | When a red-free lockup is needed on a dark field (the “grey” is brand paper, not a mid-grey) |
| **Version 1 – Light Background** | `SOLID BKG / Version 1 – Light Background.png` | Main logo on `#f7f7f7` (no transparency) | Avatars, favicons, or placements that cannot use transparency |
| **Version 2 – Red Background** | `SOLID BKG / Version 2 – Red Background.png` and `Black with White accent- Red Background.ai` / `.eps` | Black + paper/`#f7f7f7` on `#ef1100` | Red square lockups, stickers, social avatars |
| **Version 3 – Dark Background** | `SOLID BKG / Version 3 – Dark Background.png` | Red + white `#ffffff` on `#000000` | Dark square lockups |

Prefer the **vector** files (`.ai` or `.eps` in `VECTORS` / `EPS`) for print, signage, and any new size. No SVG is in the Marketing folder; if one is needed, it should be exported from the official AI/EPS, not traced from a PNG.

### Clear space and minimum size (proposed)

Box has no written spacing rules. These are proposals:

- **Clear space:** keep an empty margin around the mark equal to the height of the “18” numerals (about 12% of the artwork height on the official PNG). Do not let type, rules, or photos enter that margin.
- **Minimum size, digital:** 40 px tall for the transparent mark (the current site header uses 58×65 px, which is acceptable).
- **Minimum size, print:** 0.75 in (19 mm) tall.
- The official raster masters are 2222×2222 px with a trimmed artwork box of 1256×1408 px. Do not upscale a smaller derivative if the 2222 px or vector master is available.

### Don’ts

- Do not recolor the red. The logo red is `#ef1100`, not the website’s `#BD212F` or `#b83430`.
- Do not place the **main** (black + red) logo on a black or dark photo — the black stem of the V disappears.
- Do not place the **white + red** logo on white or pale backgrounds — the white stem disappears.
- Do not rotate, outline, add a drop shadow, or stretch the mark.
- Do not rebuild the 18V from a font.
- Do not use early drafts in `Logos (Refined)`, `Yannick (Fiverr)`, or `Logo Options (AI)` as current brand files.
- Do not use the live-site file `/images/logo.png` as a master. It is a 2048×2048 RGB flatten onto pure white, not the official transparent PNG, and its red samples at `#ee1100` rather than `#ef1100`.

---

## 2. Color

### Official primary palette

From `BRAND-COLORS.pdf` (Box file [2205510679009](https://app.box.com/file/2205510679009)). Confirmed as the exact fills in `Main logo.png` and the other Logos (Final) PNGs (hundreds of thousands of pixels at these exact values; site reds `#BD212F` and `#b83430` do not appear).

| Name | Hex | RGB | CMYK (from the PDF) | Role |
| --- | --- | --- | --- | --- |
| Black | `#000000` | 0, 0, 0 | 75, 68, 67, 90 | Primary mark, body text, dark fields |
| 18V Red | `#ef1100` | 239, 17, 0 | 0, 100, 100, 0 | Logo red, primary accent, buttons (see contrast notes) |
| Paper | `#f7f7f7` | 247, 247, 247 | 2, 1, 1, 0 | Light field, “grey” in the black + grey logo |
| White (in artwork, not swatched in the PDF) | `#ffffff` | 255, 255, 255 | — | Light parts of the dark-background and white-accent variants; page background when a pure white is needed |

### Proposed web support tints

Not in the PDF. Derived only from the official three colors (and white). For Dave to approve or revise.

| Name | Hex | RGB | How it was derived | Role |
| --- | --- | --- | --- | --- |
| Red hover | `#bf0e00` | 191, 14, 0 | 18V Red mixed 20% toward black | Button hover / pressed |
| Red wash | `#fde2e0` | 253, 226, 224 | 12% red on white | Light red backgrounds, tags |
| Line | `#d9d9d9` | 217, 217, 217 | 12% black on paper | Rules, borders |
| Muted ink | `#4a4a4a` | 74, 74, 74 | 70% black on paper | Secondary text (passes AAA on paper) |

Do not introduce teal, navy (`#102a38`), or a second red. The live site’s ink/navy palette is a redesign choice, not a logo color.

### Contrast (WCAG 2.1, computed)

| Foreground | Background | Ratio | Normal text (AA 4.5:1) | Large text (AA 3:1) |
| --- | --- | --- | --- | --- |
| `#000000` | `#ffffff` | 21.00:1 | Pass (AAA) | Pass (AAA) |
| `#000000` | `#f7f7f7` | 19.60:1 | Pass (AAA) | Pass (AAA) |
| `#ffffff` | `#000000` | 21.00:1 | Pass (AAA) | Pass (AAA) |
| `#f7f7f7` | `#000000` | 19.60:1 | Pass (AAA) | Pass (AAA) |
| `#000000` | `#ef1100` | 4.75:1 | Pass (AA) | Pass |
| `#ffffff` | `#ef1100` | 4.42:1 | **Fail AA** | Pass |
| `#ef1100` | `#ffffff` | 4.42:1 | **Fail AA** | Pass |
| `#ef1100` | `#f7f7f7` | 4.13:1 | **Fail AA** | Pass |
| `#4a4a4a` (proposed muted) | `#f7f7f7` | 8.27:1 | Pass (AAA) | Pass (AAA) |
| `#bf0e00` (proposed hover) | `#ffffff` | 6.41:1 | Pass (AA) | Pass |

**Practical rule:** use black (not red) for small body text. Use 18V Red for the logo, rules, large headings, and large controls. White text on a red button is acceptable only at large text size (18 pt / 14 pt bold or larger); for small buttons, use black text on red (4.75:1) or a larger type size.

For comparison only (not brand colors): the live site reds `#BD212F` (6.14:1 on white) and `#b83430` (5.88:1 on white) pass AA for small text, which may be why they were chosen — but they do not match the logo.

---

## 3. Typography

Approved by Dave on 3 December 2026. Loaded from Google Fonts in `codex-redesign/site/assets/style.css`.

- **Body and UI:** [DM Sans](https://fonts.google.com/specimen/DM+Sans), weights 400, 500, 600, and 700. CSS variable `--sans`, with Arial then `sans-serif` as fallbacks.
- **Headings:** [Libre Caslon Display](https://fonts.google.com/specimen/Libre+Caslon+Display), weight 400. CSS variable `--serif` on `h1` and `h2`, with Georgia then `serif` as fallbacks. Sizes stay `clamp(3.6rem, 6.5vw, 6.2rem)` for `h1` and `clamp(2.6rem, 4vw, 4rem)` for `h2`, with `line-height: 1.02` and `letter-spacing: -0.025em`.
- **Accent / display:** Libre Caslon Display, the same face, for short taglines only. The homepage line “Good fuel. Great company.” is HTML text, not an image: an `h1` in `.hero` on `codex-redesign/site/index.html`, which inherits `--serif`. Do not set body copy, navigation, or buttons in this face. `h3` and smaller UI stay in DM Sans.

`/dashboard.html` may keep the system UI stack. Newsletter HTML in Box still uses Arial / Helvetica and is not this web pairing.

---

## 4. Usage by channel

**Web.** Use the transparent Main logo on light headers; use White with red accent only on dark heroes. Page backgrounds: `#ffffff` or `#f7f7f7`. Body text: `#000000`. Links and primary buttons: `#ef1100`, with the contrast rule above. Do not keep a second “site red.”

**Social.** Prefer the SOLID BKG squares for avatars (Version 1 light, Version 2 red, or Version 3 dark). For landscape headers, place a transparent variant on a photo with enough clear space; use the white + red mark on dark photos.

**Newsletter.** Align HTML email with the official palette (`#000000`, `#ef1100`, `#f7f7f7`, `#ffffff`). The current newsletter template’s `#c0392b` / `#1a1a2e` / Arial stack is off-brand and should be updated when the next template is edited. For email, stick to web-safe fallbacks (Arial, Helvetica) next to any web font, because many clients ignore custom fonts.

**Signage and print.** Use the AI or EPS vectors. Print the CMYK values from the PDF (red is 0, 100, 100, 0). Keep the minimum size and clear space above. Do not substitute a coated-spot “close enough” red without a print proof against `#ef1100` / 0-100-100-0.

---

## 5. File index (Box)

Parent: **Platte Valley Airpark / Marketing / Branding** (folder [359469261381](https://app.box.com/folder/359469261381))  
Canonical package: **… / Logos (Final)** (folder [374426889198](https://app.box.com/folder/374426889198))

| File | ID | Path | Link |
| --- | --- | --- | --- |
| BRAND-COLORS.pdf | 2205510679009 | Marketing / Branding / Logos (Final) / BRAND-COLORS.pdf | https://app.box.com/file/2205510679009 |
| Main logo.ai | 2205514228649 | … / Logos (Final) / VECTORS / Main logo.ai | https://app.box.com/file/2205514228649 |
| Black with Grey accent.ai | 2205513944803 | … / VECTORS / Black with Grey accent.ai | https://app.box.com/file/2205513944803 |
| White with Red accent.ai | 2205501730817 | … / VECTORS / White with Red accent.ai | https://app.box.com/file/2205501730817 |
| Black with White accent- Red Background.ai | 2205511511814 | … / VECTORS / Black with White accent- Red Background.ai | https://app.box.com/file/2205511511814 |
| Main logo.eps | 2205504596730 | … / Logos (Final) / EPS / Main logo.eps | https://app.box.com/file/2205504596730 |
| Black with Grey accent.eps | 2205512937282 | … / EPS / Black with Grey accent.eps | https://app.box.com/file/2205512937282 |
| White with Red accent.eps | 2205507011796 | … / EPS / White with Red accent.eps | https://app.box.com/file/2205507011796 |
| Black with White accent- Red Background.eps | 2205506029476 | … / EPS / Black with White accent- Red Background.eps | https://app.box.com/file/2205506029476 |
| Main logo.png | 2205513205558 | … / Logos (Final) / Main logo.png | https://app.box.com/file/2205513205558 |
| Black with grey accent.png | 2205516546638 | … / Logos (Final) / Black with grey accent.png | https://app.box.com/file/2205516546638 |
| White with red accent.png | 2205510232337 | … / Logos (Final) / White with red accent.png | https://app.box.com/file/2205510232337 |
| Version 1 – Light Background.png | 2205510784492 | … / SOLID BKG / Version 1 – Light Background.png | https://app.box.com/file/2205510784492 |
| Version 2 – Red Background.png | 2205501637217 | … / SOLID BKG / Version 2 – Red Background.png | https://app.box.com/file/2205501637217 |
| Version 3 – Dark Background.png | 2205506286482 | … / SOLID BKG / Version 3 – Dark Background.png | https://app.box.com/file/2205506286482 |

A near-duplicate package (17 April 2026) is in **Marketing / Web Site / Webflow - New Site / Logo** (folder [377327615376](https://app.box.com/folder/377327615376)). Prefer Logos (Final) (21 April 2026).

---

## 6. Decisions

Approved by Dave on 3 December 2026:

1. `#ef1100` / `#000000` / `#f7f7f7` (plus `#ffffff` in the artwork) are the only official brand colors. `#BD212F` and `#b83430` are retired.
2. Web tints `#bf0e00`, `#fde2e0`, `#d9d9d9`, and `#4a4a4a` are approved.
3. Type is DM Sans for body and UI, and Libre Caslon Display for headings and short taglines (including “Good fuel. Great company.”).
4. Small red-on-white text is not AA, so body text stays black. Small buttons use black text on red.
5. The public site follows this file. `scripts/check-brand.mjs` (also `npm run brand:check`, and the `brand` GitHub Actions workflow) enforces it.

## 7. Site check allowlist

`scripts/check-brand.mjs` allows only the colors in sections 2 above, including `#000` / `#fff` and 8-digit alpha suffixes of the 6-digit colors, and `rgb()` / `rgba()` of the same channels.

Documented exceptions:

- `#0a66c2` on the LinkedIn “in” badge in `src/components/RunwayReports.tsx` (third-party mark).
- `/dashboard.html` may keep the system UI font stack (`-apple-system`, `SF Pro Display`, `Helvetica Neue`) and `monospace` for code. Its colors still come from this palette. Chart series and the Facebook, Instagram, and LinkedIn tiles use red, red hover, wash, white, paper, and line instead of a separate rainbow or network brand colors.
- Photos and the Google Forms order embed are third-party content and are not recolored.
- `/training` and `/training/` redirect to `/`. The Cleared for Commercial players and the checkride flashcard embed are not on the site.

