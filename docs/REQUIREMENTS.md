# Requirements — Website of Vera Senkevich, version 1 (redesign)

## How to read this document

This is the current specification for the redesign of https://www.senkpsy.ru. It records what is known from the current site and the source materials, what is decided, and what is still open.

### Precedence

1. Explicit decisions of the owner recorded in this document.
2. The content and structure of the current live site (it is the source of copy).
3. The proposed visual concepts (only after the owner approves one).
4. Professional assumptions, always marked as such.

If sources conflict, the owner decides; until then the conflict stays in "Open questions".

### Source materials

All materials are in Russian, outside this repository:

| Location                                    | Content                                                                                       |
| ------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `C:\Users\Leonid\Documents\Сайт Веры\`      | Working folder of the redesign: concept documents, prompts, evaluations, comparison table PDF |
| `C:\Users\Leonid\Documents\Сайт Веры\Hero\` | GPT-image hero generations v1 (3 images) and the v1 evaluation                                |
| https://www.senkpsy.ru                      | Current live site; primary source of copy, page inventory and structure                       |

Key files in the working folder: `Концепция 1 — Тёплая мастерская.md`, `Концепция 2 — Тихая опора.md`, `Концепция 3 — Живая лаборатория.md`, `Сравнительная таблица концепций.md` (+ `.pdf`), `Промпт GPT-image v2 — Концепция N.md`, `Промпт для генерации трех концепций.docx`, `Промпт для визуала.docx`.

## Product

Personal website of Vera Senkevich — psychologist, coach, business trainer, facilitator. Audience: adults from 19, any gender; two segments — people seeking therapy (often in a vulnerable state) and people/organizations seeking development (coaching, trainings, masterclasses, playback). The site must produce trust and make contacting Vera easy. Full product description: `PRODUCT.md`.

## Scope of version 1

Redesign of the existing site "as is": same pages, same texts, new visual concept and implementation.

### In scope

- All existing pages, redesigned 1:1:
  - `index.html` — home (hero, education, methods, formats, favorite topics, tools, professional interests);
  - `individual-therapy.html`, `group-therapy.html`, `coaching.html` — psychotherapy formats;
  - `masterclasses.html`, `events.html`, `trainings.html`, `individual-development.html` — events;
  - `how-i-work.html` — methods in detail (psychodrama, sociodrama, EMDR, CBT elements; formats; playback);
  - `contacts.html`, `form.html` («Оставить заявку»), `rewe.html` (reviews).
- **Reserved, not in v1**: `mind-lab.html` («Лаборатория мыслей») — removed from the redesign and from navigation by the owner's instruction (2026-12-23). The URL stays reserved for a future section (planned: articles/blog inside «Лаборатория мыслей»). Until that section is built, requests to `mind-lab.html` redirect to the home page so old links do not break.
- Responsive layout from 360 px to wide desktop.
- WCAG AA accessibility.
- The «Записаться» application form and Telegram contact links preserved.
- Fast static hosting; deployment to the existing domain senkpsy.ru after the owner confirms hosting access.

### Out of scope for version 1

- New pages, sections or services; restructuring or rewriting of existing texts (changes only with the owner's approval).
- Blog/CMS, online payment, client accounts, video.
- New photography (existing photos of Vera stay; generated hero images are mockup material only).

## Content rules

- Language: Russian only. Copy is taken from the current site verbatim unless the owner approves an edit.
- Do not invent facts: no prices, diplomas, reviews, guarantees of results, or medical claims. Therapy outcomes are never promised.
- The tone of the current site is neutral-professional; keep it. Any change of voice to first-person or otherwise requires the owner's decision.
- Reviews page (`rewe.html`): existing content only; the redesign keeps whatever reviews are currently published and does not create new ones.

## Media

- Real photos of Vera (currently `cover.jpg`, `Vera.jpeg` on the site) remain the main visual asset.
- GPT-image hero generations are concept mockups; they are not site content and must not be published as photos of Vera.
- Every content image gets a meaningful Russian alt text.

## Hosting, domain, maintenance

- Domain: senkpsy.ru (existing, kept).
- Current hosting and how the site is deployed: unknown — open question. The new site must stay deployable as static files.
- Content updates are made by the owner through the agent, as files in this repository; no admin panel.
- The redesign must not break the existing URLs (same paths or redirects).

## Analytics and legal

No analytics or legal documents are known to exist on the current site. Not in scope for v1; raised with the owner as an open question (personal data in the application form).

## Planned future changes

None confirmed. A blog inside «Лаборатория мыслей» is plausible but not approved; the architecture must allow adding it later without a rewrite.

## Open questions

1. ~~Visual concept~~ — resolved 2026-12-23: **concept 3 «Живая лаборатория» approved by the owner** (see `docs/DESIGN.md`).
2. **Hosting and deployment**: where is senkpsy.ru hosted, and who has deployment access? Needed before launch; does not block development.
3. ~~Application form~~ — resolved 2026-12-23: the form posts to Formspree (`https://formspree.io/f/xgoppdng`, as on the current site) with the fields name, phone, email, service, group name (group name is shown for group formats via JavaScript; the form works without JavaScript).
4. **Reviews page**: are the current reviews up to date and approved for republication?
5. **Voice and text edits**: does the owner want any copy edits during the redesign, or strictly 1:1?
6. ~~Git remote~~ — resolved 2026-12-22: `origin` = https://github.com/Taifeng13/vera-site.git.
7. **Git author identity**: resolved 2026-12-22 (Леонид Егоров, taifeng13@gmail.com).
8. ~~Portrait photo~~ — resolved 2026-12-24: the owner provided a new portrait (`Вера.png`) and three torn-paper collage cards plus a group line drawing (folder `Hero`). Optimized WebP assets live in `src/assets/img/` (`hero-portrait.webp`, `hero-card-words.webp`, `hero-card-path.webp`, `hero-card-people.webp`, `group-circle.webp`); the one-off preparation script is `scripts/optimize-hero.mjs`. The office interior photo `cover.jpg` was removed.
9. **Presentation link**: on `individual-development` the "ссылка на презентацию" is a stub (`#`) on the current site — needs a real URL from the owner.
