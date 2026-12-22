# Architecture — Website of Vera Senkevich

## Summary of the decision

Static multi-page site built with **Astro + TypeScript**, styled with plain CSS from design tokens, deployed as static files to the existing hosting of senkpsy.ru (hosting to be confirmed). This mirrors the proven setup of the Live Sweets project (`C:\Users\Leonid\Projects\live-sweets`): the owner already benefits from its workflow, and the agent maintains both projects with one toolchain.

Status: **decided in principle; no code yet.** Tooling is installed and verified only when the first code task begins.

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

| Layer         | Choice                          | Status      |
| ------------- | ------------------------------- | ----------- |
| Framework     | Astro (static, zero-JS default) | planned     |
| Language      | TypeScript, strict              | planned     |
| Styling       | Plain CSS with tokens (`src/styles/tokens.css`), no CSS framework | planned |
| Fonts         | Self-hosted or Google Fonts, per approved concept (`docs/DESIGN.md`) | pending concept choice |
| Images        | Astro image pipeline            | planned     |
| Formatting    | Prettier                        | planned     |
| Linting       | ESLint                          | planned     |
| Unit tests    | Vitest                          | planned     |
| Browser/a11y tests | Playwright + axe           | planned     |

## Code organization

Planned, following the Live Sweets structure (to be detailed when the first code lands):

- `src/data/site.ts` — single source of facts: name, professions, contacts, messenger links; never hard-coded in pages.
- `src/content/` — page content (from the current site) validated by content schemas.
- `src/components/` — header, footer, navigation, buttons; render only.
- `src/layouts/` — base layout.
- `src/lib/` — business rules as plain functions (e.g. messenger URLs, form handling).
- `src/styles/tokens.css` — all colors, fonts, radii, spacing, motion; follows `docs/DESIGN.md`.

## Key behaviours

- Navigation with dropdown sections (Психотерапия, Мероприятия) on desktop; accessible mobile menu; keyboard and Esc handling.
- «Записаться» leads to the application form; Telegram links open chats. Mechanism of the current form to be confirmed before implementation (open question 3).
- Core reading and contact actions work without JavaScript.

## Hosting and deployment (conditional)

- Target: existing hosting of senkpsy.ru — provider and access unknown (open question). Static files only.
- Build output: `dist/`. URLs must match the current ones (`.html` paths or clean URLs with redirects) so existing links keep working.
- Demo deployment (e.g. Cloudflare Pages) is an option for owner review before launch; decided when hosting is known.

## Performance targets

- Lighthouse performance ≥ 90 on mobile for the home page.
- LCP image optimized (WebP/AVIF, proper sizes); no render-blocking third-party scripts.
- Total home page weight ≤ 1.5 MB on first load; fonts subset to Cyrillic.

## Testing

### Tools (planned)

Same toolchain as Live Sweets, set up with the first code: Prettier, ESLint, `astro check` (types + templates), Vitest for unit tests of business logic, Playwright + axe for browser and accessibility tests against the production build. Commands go into `README.md` once set up and verified.

### Priority scenarios

1. Every page builds and renders its current content (content schema validation).
2. Navigation works on desktop and from 360 px, including dropdowns and the mobile menu (keyboard, Esc, focus visible).
3. «Записаться» path: from any page to the form; form validation; submission mechanism per the owner's answer.
4. Contact links (Telegram) are correct everywhere (single data source rendered).
5. Accessibility: axe clean on all pages; WCAG AA contrast of the approved concept's palette (to be verified, not assumed).
6. Old URLs keep working after the redesign (redirect checks).

## Deferred decisions

- Approved visual concept and its tokens — waiting for the owner (`docs/DESIGN.md`).
- Form submission mechanism — waiting for the owner (open question 3).
- Hosting/deployment path — waiting for hosting details (open question 2).
- Git remote — resolved 2026-12-22: `origin` = https://github.com/Taifeng13/vera-site.git.
