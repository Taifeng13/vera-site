# Website of Vera Senkevich (Сайт Веры)

Website for Vera Senkevich, a psychologist, coach, business trainer and facilitator (senkpsy.ru). The project is a redesign of the existing multi-page site: the same content and pages get a new visual concept, responsive layout and modern static-site implementation. The site is in Russian.

## Current stage

**Development, stage 1 done (2026-12-23).** Concept 3 «Живая лаборатория» approved by the owner and specified in `docs/DESIGN.md`. The full site is implemented: all 12 content pages plus a redirect for the reserved «Лаборатория мыслей» URL, with content carried over 1:1 from the current site.

Done so far:

- studied the current site (structure, copy, palette);
- three visual concepts proposed; **concept 3 «Живая лаборатория» approved by the owner on 2026-12-23**;
- GPT-image hero prompts v1/v2 for all three concepts; generation v1 evaluated (85–95% concept match); the approved hero composition «Живая лаборатория-4» is implemented on the home page;
- Astro project set up and the whole site built: header with dropdown navigation and mobile menu, footer with a Telegram button (no icons, per the owner), home page, 9 service/format pages, contacts, application form (Formspree), reviews, mind-lab redirect;
- checks wired and passing: Prettier, ESLint, `astro check`, Vitest unit tests, Playwright + axe accessibility tests;
- «Лаборатория мыслей» removed from the redesign by the owner (2026-12-23); its URL is reserved for a future section and redirects to home until then;
- owner decisions applied: the Telegram link is `https://t.me/Vera_Senkevich` everywhere (the old `PsySenk` link is dropped); no Telegram icons — text links and buttons only; the photo of Vera in a blue dress with a scarf is not used on the site (2026-12-23).

The project is a Git repository (branch `main`) with a remote on GitHub: `origin` = https://github.com/Taifeng13/vera-site.git (owner instruction of 2026-12-22; `main` is pushed after every commit). Per the standing owner instruction of 2026-12-22, the agent commits and pushes autonomously; critical operations (deploying to production, destructive Git operations, changing confirmed requirements) still require the owner's decision — see `AGENTS.md`, section 7.

Waiting for the owner:

- answers to open questions in `docs/REQUIREMENTS.md`, "Open questions" (hosting access, portrait photo, presentation link, reviews, copy edits).

## Commands

Requires Node.js 26 LTS (`.nvmrc`). All commands below were run and verified on 2026-12-23 (Windows, Node 26).

| Command                           | What it does                                                                                 |
| --------------------------------- | -------------------------------------------------------------------------------------------- |
| `npm install`                     | Install dependencies (exact versions from `package-lock.json`)                               |
| `npm run dev`                     | Development server at http://localhost:4321                                                  |
| `npm run build`                   | Production build into `dist/` (`.html` URLs, matching the current site)                      |
| `npm run preview`                 | Serve the production build locally                                                           |
| `npm run format` / `format:check` | Format / check formatting (Prettier)                                                         |
| `npm run lint`                    | ESLint                                                                                       |
| `npm run check`                   | Type and template checks (`astro check`)                                                     |
| `npm test`                        | Unit tests (Vitest)                                                                          |
| `npm run test:e2e`                | Browser and accessibility tests (Playwright + axe) against the production build; build first |
| `npm run verify`                  | All of the above in order                                                                    |

Only one `astro preview` can run per project. Stop any running preview server before `npm run test:e2e` or `npm run verify`.

## Documentation

| File                                           | What it contains                                                                                                            |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [`AGENTS.md`](AGENTS.md)                       | Rules for agents and developers: language, reading order, development rules, testing, Git and commits, documentation upkeep |
| [`docs/REQUIREMENTS.md`](docs/REQUIREMENTS.md) | Current requirements, scope, content rules, open questions, source materials                                                |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Chosen stack and reasons, hosting options, performance targets, planned tests and priority scenarios, deferred decisions    |
| [`docs/DESIGN.md`](docs/DESIGN.md)             | Design status: three proposed concepts, recommendation, what is needed to proceed                                           |
| [`PRODUCT.md`](PRODUCT.md)                     | Product summary: audience, purpose, positioning, constraints, principles                                                    |

Source materials (concepts, prompts, hero generations, the comparison table PDF) are in Russian outside this repository, in `C:\Users\Leonid\Documents\Сайт Веры`; the list is in `docs/REQUIREMENTS.md`, "Source materials". The current live site https://www.senkpsy.ru is the primary source of copy.
