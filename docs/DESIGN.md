# Design — Website of Vera Senkevich

## Source of truth

This document specifies the approved visual concept «Живая лаборатория» (Living Laboratory). All visual values live in `src/styles/tokens.css`; this document explains the concept and the rules around the tokens. Pages never introduce their own colors, fonts, radii or spacing.

Approved by the owner on **2026-12-23** (choice of concept 3 over concepts 1 and 2).

## Concept in one line

An expressive, warm "creative workshop": paper background, deep dark-green panels, vivid amber accents, dramatic serif headlines, collage imagery with hand-drawn amber line marks — lively but tidy, never brutalist.

## Rationale (why concept 3)

The owner's choice. The concept reflects the methodology — psychodrama, sociodrama, metaphor cards, playback theatre: work through action, imagery and play. It gives the development/training segment energy while the warm paper palette keeps the therapy segment welcoming. It keeps one brand link to the previous identity via the rare terracotta accent.

## Tokens

All values are CSS custom properties in `src/styles/tokens.css`. The values below are the source of truth for that file; if they differ, this document wins.

### Colors

| Role                      | Token                    | Value     | Use                                                            |
| ------------------------- | ------------------------ | --------- | -------------------------------------------------------------- |
| Paper background          | `--color-paper`          | `#F4EEE2` | Main page background                                           |
| Dark panel                | `--color-ink`            | `#16302B` | Header band, dark sections, footer                             |
| Dark panel secondary      | `--color-ink-2`          | `#1E3A34` | Slightly lighter dark surface (cards on dark)                  |
| Card on paper             | `--color-card`           | `#FFFFFF` | Cards on light background                                      |
| Card on paper alt         | `--color-sand`           | `#EDE4D3` | Subtle warm surface, dividers on paper                         |
| Text on paper (primary)   | `--color-text`           | `#232A27` | Body text on light background                                  |
| Text on paper (secondary) | `--color-text-soft`      | `#6E6656` | Secondary text, captions on light                              |
| Text on dark (primary)    | `--color-text-dark`      | `#F4EEE2` | Body text on dark panels                                       |
| Text on dark (secondary)  | `--color-text-dark-soft` | `#B9C4BC` | Secondary text on dark                                         |
| Accent amber              | `--color-amber`          | `#E8A33D` | Primary buttons, key words, hand-drawn marks, active states    |
| Accent amber (hover)      | `--color-amber-deep`     | `#CE8B27` | Hover/active shade of amber                                    |
| Brand terracotta          | `--color-terracotta`     | `#C4552F` | Rare brand link: links on dark, one accent per section at most |

Color rules:

- Amber is the single call-to-action color: one primary button per screen, plus hand-drawn marks. It occupies ≤ 10% of any screen.
- Terracotta appears sparingly (target ≤ 5%): links inside dark panels, rare emphasis.
- Body text is never set in amber or terracotta on light backgrounds; headings may use `--color-text` or amber for one accent word.
- WCAG AA contrast must be verified in implementation: `--color-text` on `--color-paper`, `--color-text-dark` on `--color-ink`, and button labels must pass (checked with axe, not assumed).

### Typography

Loaded from Google Fonts (display swap, Cyrillic subset):

- Display/headings: **Playfair Display** 600/700 (+ italic 600 for one accent word). Very large: h1 up to clamp(48px, 8vw, 80px), h2 clamp(30px, 4vw, 44px), tight line-height 1.05–1.15.
- Body/UI: **Manrope** 400/500/600. Body 17px/1.65; secondary 15px; nav 16px/500.
- Contrast is deliberate: dramatic serif against a quiet grotesque.
- Accent word in a heading: italic Playfair in amber — max one per heading.

### Shapes, depth, spacing

- Radii: cards `--radius-card: 16px`, small cards/tags `--radius-small: 12px`, buttons `--radius-button: 12px` (slabs, not pills). Photos: rectangular (radius 12–16px) by default; one accent portrait per page may use the arch (`border-radius: 999px 999px 16px 16px`).
- Borders: `--border-card: 2px solid var(--color-amber)` only for highlighted cards and pull quotes; hairline `--color-sand` dividers elsewhere.
- Shadows: warm soft shadows on light surfaces (`0 12px 32px rgba(206, 139, 39, 0.18)` family); dark panels have no shadows, they separate by contrast.
- Spacing scale: 8/16/24/32/48/64/96. Section rhythm: 96px between page sections on desktop, 56px on mobile. Within-section rhythm: 24–32px.
- Page container: max-width 1120px, padding 24px (mobile) / 48px (desktop).

### Graphics and motion

- Hand-drawn amber line accents (1.5–2px, slightly wobbly stroke): underlines, circles, arrows, squiggles — sketchy "pencil on paper" marks. **Purely abstract: never letters, words or captions.**
- Group/scene illustrations (e.g. people in a circle) are drawn in the same thin amber line style, on paper or dark background.
- Motion: subtle fades and 8–16px rises on scroll reveal (IntersectionObserver, `prefers-reduced-motion` disables all motion). Hover: buttons darken to `--color-amber-deep`, cards lift 2–4px. No parallax, no autoplay.

### Photos

- Real photos of Vera are the main asset. The hero uses the owner-provided portrait (`src/assets/img/hero-portrait.webp`, arch crop).
- Treatment: warm, slightly golden toning, gently lifted shadows — "evening workshop lamplight" but bright and readable; never dark or moody.
- Crop: mostly rectangular; one arch portrait allowed per page as the accent.
- The hero collage on the home page uses the owner-provided handmade paper cards (`hero-card-words.webp`, `hero-card-path.webp`, `hero-card-people.webp`) and the amber group line drawing (`group-circle.webp`, transparent background, sits on the dark strip). These are approved real assets, not mockups; the "hand-drawn marks are purely abstract" rule above applies to CSS/SVG accents, not to these provided images.
- GPT-image hero generations are mockup material only; they are never published as photos of Vera.

## Implementation notes

- All visual values come from tokens; pages never introduce their own colors, fonts or radii.
- The palette's WCAG AA contrast is verified with axe in the browser test suite.
- The mobile menu and dropdowns follow the same tokens; the dark header band persists across pages.
- The «Записаться» button is amber everywhere; it is the only element using `--color-amber` as a fill.

## Open design items

- Transfer of real photos from the old site (blocked by hosting/source files access).
- Final h1 treatment per page (accent word choice) is tuned during page implementation and shown to the owner.
