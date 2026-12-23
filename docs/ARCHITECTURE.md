# Architecture — Website of Vera Senkevich

## Summary of the decision

Static multi-page site built with **Astro + TypeScript**, styled with plain CSS from design tokens, deployed as static files to the existing hosting of senkpsy.ru (hosting to be confirmed). This mirrors the proven setup of the Live Sweets project (`C:\Users\Leonid\Projects\live-sweets`): the owner already benefits from its workflow, and the agent maintains both projects with one toolchain.

Status: **implemented 2026-12-23.** Tooling installed and verified; the full site (12 pages + mind-lab redirect) builds and passes the automated checks.

## Why this fits the confirmed requirements

- The site is content-only pages with one simple form — no server code, no database, no CMS; static output is sufficient and fastest.
- Astro gives shared layouts/components (header, footer, navigation reused across ~13 pages), content collections with validation for page data, an image pipeline, and sitemap support — with zero client-side framework weight.
- TypeScript plus checks and tests give the same safety net the owner already knows from Live Sweets.
- The owner maintains content through the agent as files in the repository — no admin panel to build or secure.

## Why not something simpler or heavier

- **Plain HTML/CSS (like the current site)**: duplicates the header, navigation and footer across 13 pages; any change is 13 edits. The current site already suffers from this (inline Tailwind CDN classes, duplicated mobile/desktop menus).
- **WordPress or another CMS**: server, updates, security and backups for no benefit — the owner does not edit the site directly.
- **A client-side framework (React/Vue)**: unnecessary JavaScript weight for a content site; worse performance and accessibility risk.

## Costs and limits

- Node.js 26 LTS required (same as Live Sweets; `.nvmrc` = 26).
- Hosting must support static files and let the owner (or the agent on their behalf) upload them — to be confirmed (open question 2 in `docs/REQUIREMENTS.md`).

## Technologies

| Layer              | Choice                                                                                    | Status      |
| ------------------ | ----------------------------------------------------------------------------------------- | ----------- |
| Framework          | Astro (static, zero-JS default)                                                           | implemented |
| Language           | TypeScript, strict                                                                        | implemented |
| Styling            | Plain CSS with tokens (`src/styles/tokens.css`), no CSS framework                         | implemented |
| Fonts              | Playfair Display + Manrope via `astro:fonts` (fontsource, Cyrillic subsets, display swap) | implemented |
| Images             | Astro image pipeline (`astro:assets`)                                                     | implemented |
| Formatting         | Prettier (+ prettier-plugin-astro)                                                        | implemented |
| Linting            | ESLint (js + ts + astro configs)                                                          | implemented |
| Unit tests         | Vitest (`tests/unit`)                                                                     | implemented |
| Browser/a11y tests | Playwright + axe (`tests/e2e`)                                                            | implemented |

## Code organization

- `src/data/site.ts` — single source of facts: name, professions, contacts, messenger links, navigation, footer links, form services; never hard-coded in pages.
- `src/components/` — `Header.astro` (desktop dropdowns + mobile menu), `Footer.astro`; render only.
- `src/layouts/` — `Base.astro` (document shell), `Page.astro` (header + footer + scroll-reveal script).
- `src/pages/` — one file per page; page copy lives in the page files (each page is unique prose; there is no catalog-like data to model).
- `src/styles/tokens.css` — all colors, fonts, radii, spacing, motion; follows `docs/DESIGN.md`. `global.css` holds base styles and shared classes.
- There is no business-logic module yet; the only client scripts are the mobile menu, the scroll reveal and the form's group-field toggle. When shared logic appears (e.g. a messenger URL builder), it goes to `src/lib/` with unit tests.

## Key behaviours

- Navigation with dropdown sections (Психотерапия, Мероприятия) on desktop; accessible mobile menu (burger, expandable submenus); focus visible.
- «Записаться» leads to the application form, which posts to Formspree (owner-confirmed mechanism, open question 3 resolved); Telegram links open chats. Core reading and contact actions work without JavaScript.

## Hosting and deployment (conditional)

- Target: existing hosting of senkpsy.ru — provider and access unknown (open question). Static files only.
- Build output: `dist/`. URLs must match the current ones (`.html` paths or clean URLs with redirects) so existing links keep working.
- Demo deployment (e.g. Cloudflare Pages) is an option for owner review before launch; decided when hosting is known.

## Performance targets

- Lighthouse performance ≥ 90 on mobile for the home page.
- LCP image optimized (WebP/AVIF, proper sizes); no render-blocking third-party scripts.
- Total home page weight ≤ 1.5 MB on first load; fonts subset to Cyrillic.

## Testing

### Tools (set up 2026-12-23)

Prettier, ESLint, `astro check` (types + templates), Vitest (unit tests of the site data invariants), Playwright + axe (browser and accessibility tests against the production build). Commands are in `README.md` and were run and verified.

### Coverage of the priority scenarios

1. Every page builds and renders (build) — plus a per-page render test (13 pages).
2. Accessibility: an axe scan on every page (WCAG AA), desktop and mobile projects.
3. «Записаться» path: header CTA and footer Telegram link point to the right targets; the form's group field toggles for group formats.
4. Contact facts (email, Telegram, phone) render from the single data source.
5. Old URLs: `mind-lab.html` serves a redirect page to home.

## Deferred decisions

- Approved visual concept and its tokens — waiting for the owner (`docs/DESIGN.md`).
- Form submission mechanism — waiting for the owner (open question 3).
- Hosting/deployment path — waiting for hosting details (open question 2).
- Git remote — resolved 2026-12-22: `origin` = https://github.com/Taifeng13/vera-site.git.
