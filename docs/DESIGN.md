# Design — Website of Vera Senkevich

## Source of truth

The approved visual concept, once the owner chooses one of the three proposed, will be fully specified here: tokens in `src/styles/tokens.css`, typography, graphics and photo rules in this document. Until then there is no approved design; do not implement any visual decisions.

## Status (2026-12-22)

Three concepts were proposed from the analysis of the current site and its audience:

1. **«Тёплая мастерская»** (Warm Workshop) — evolution of the current warm identity: cream/beige palette with terracotta `#B2543A`, Spectral + Manrope, soft rounded shapes, high whitespace. **Recommended.**
2. **«Тихая опора»** (Quiet Support) — restrained evidence-based style: near-monochrome with deep green `#2F5D50`, Lora + Inter, straight geometry, editorial calm.
3. **«Живая лаборатория»** (Living Laboratory) — expressive creative style: paper background with deep dark-green panels `#16302B` and amber `#E8A33D`, Playfair Display + Manrope, collage imagery, hand-drawn amber line accents.

Full concept documents, the comparison table (PDF) and GPT-image hero prompts v1/v2 are in the source materials folder: `C:\Users\Leonid\Documents\Сайт Веры\` (see `docs/REQUIREMENTS.md`, "Source materials").

Hero generations v1 exist for all three concepts and were evaluated at 85–95% concept match (evaluation: `Hero\Оценка генераций v1.md`). They are mockup material for choosing the direction, not site content.

## Why concept 1 is recommended

- A large share of the audience arrives in vulnerable states; warmth and softness give an immediate signal of safety.
- The practice covers both therapy and development work; concept 1 serves both segments, the other two favor one each.
- It preserves recognizability of the existing identity (terracotta, beige) while raising execution quality.

## What is needed to proceed

The owner picks one concept. Then, in one task:

1. the chosen concept is recorded here in full (tokens, typography, shapes, spacing, imagery, motion);
2. the hero prompt (v2) of the chosen concept is used to produce a reference mockup if needed;
3. `src/styles/tokens.css` is created with the token values;
4. `docs/ARCHITECTURE.md` is updated (fonts decision, image treatment).

## Concept in one line

Pending owner choice (see "Status").

## Tokens

Pending owner choice. No tokens exist; do not create page-specific styles before this section is filled.

### Colors

TBD after concept approval.

### Typography

TBD after concept approval. Requirement regardless of concept: full Cyrillic support; Google Fonts or self-hosted; font-display swap; subset to Cyrillic.

### Shapes, depth, spacing

TBD after concept approval.

### Graphics and motion

TBD after concept approval. Requirement regardless of concept: respect `prefers-reduced-motion`; motion is subtle and functional.

### Photos

Real photos of Vera remain the main asset (current: `cover.jpg`, `Vera.jpeg`). Treatment rules TBD after concept approval. Generated hero images are not site content.

## Implementation notes

- All visual values come from tokens; pages never introduce their own colors, fonts or radii.
- The approved palette's WCAG AA contrast must be verified in implementation, not assumed from the concept document.

## Open design items

- Owner's concept choice (blocks all UI work).
- Whether the chosen concept needs the 2–3 additional atmospheric photos (relevant for concept 3).
