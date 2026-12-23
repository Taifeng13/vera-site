# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: adults from 19 years old, any gender, coming in two broad situations: (1) people in a difficult life period — codependent relationships, manipulation, loss of meaning, crises, diagnosed conditions (ПРЛ, БАР, ОКР, ПТСР) — looking for a safe professional to work with; (2) people and organizations looking for development — individual coaching, group coaching, trainings, masterclasses, facilitation, playback events. Situation: choosing a specialist, checking credentials and methods, and contacting Vera via Telegram or the application form.

## Product Purpose

A personal website for Vera Senkevich, psychologist, coach, business trainer and facilitator. It lets visitors understand who Vera is, what education and methods she has, what formats and topics she works with, and take the next step: apply via the form or write in Telegram. Success: the visitor trusts Vera enough to book a session or an event.

## Positioning

A personal practice, not a clinic or a platform: one identifiable specialist with documented education (МПГУ, ИПКиРТ, ДПДГ/EMDR, «Академия доказательной психологии») and a warm, direct voice. The site covers both deep therapy and developmental/corporate work; the redesign must serve both without splitting the brand.

## Operating Context

- The current site has been live since 2012 (© 2012–2026) as static HTML pages with Tailwind via CDN, hosted at senkpsy.ru; hosting provider and deployment access are not documented yet (open question).
- The site is updated by the project owner through the agent, as files in this repository; there is no admin panel and no plans for one.
- Contact and booking happen via Telegram (@PsySenk, @Vera_Senkevich) and the «Записаться» application form; how the current form submits is not documented yet (open question).
- Page copy comes from the current site; the current specification with client decisions lives in `docs/REQUIREMENTS.md`.

## Capabilities and Constraints

- Version 1 (redesign): the existing pages redesigned 1:1 — home, individual therapy, group therapy, coaching, masterclasses, online events, trainings, individual development, how I work, contacts, application form, reviews; «Лаборатория мыслей» is removed from v1 and reserved as a future section (its URL redirects to home until then); responsive layout, WCAG AA, fast static hosting.
- Out of scope for v1: new sections or services, blog/CMS, online payment, client accounts, video content; a redesign must not change the meaning of any existing text without the owner's approval.
- Content rules: Russian only; do not invent facts, prices, diplomas, reviews or promises; do not add medical claims or guarantees of therapy results.
- Hard requirements: static hosting with no server code; WCAG AA; usable from 360 px; keyboard accessible; core actions (read, navigate, contact) work without JavaScript.

## Brand Commitments

- Name: «Вера Сенкевич» / «Сайт Веры» (working title). No renaming as part of the redesign.
- Visual concept: three concepts proposed 2026-12-22; none approved yet. Recommendation — concept 1 «Тёплая мастерская» (see `docs/DESIGN.md`). No UI work before the owner's choice.
- The owner's real photos stay the main visual asset; generated hero images are mockup material, not site content.
- Facts (name, professions, education, methods, contacts, messenger links) live in one data source and are never hard-coded per page.

## Evidence on Hand

- `docs/REQUIREMENTS.md` — current specification: scope, content rules, open questions (primary authority).
- `docs/DESIGN.md` — design status and links to the three proposed concepts.
- Source materials in Russian outside the repo (`C:\Users\Leonid\Documents\Сайт Веры`): concept documents, GPT-image prompts v1/v2, hero generations v1 with evaluation, comparison table PDF — listed in `docs/REQUIREMENTS.md`, "Source materials".
- The current live site https://www.senkpsy.ru — primary source of copy and page inventory.
- Absences that future work must not fabricate: confirmed hosting/deployment access, form submission mechanism, owner-approved visual concept, prepared new photos.

## Product Principles

1. Safety first: a large part of the audience arrives vulnerable; the design must signal calm, competence and acceptance before anything else.
2. One specialist, two missions: therapy (trust, depth) and development (energy, structure) — one visual language must serve both.
3. Honest content: credentials and methods are stated as on the current site; nothing is exaggerated, nothing is invented.
4. Low friction to contact: the path to «Записаться» or a Telegram chat is reachable from every screen.
5. Owner-maintainable: files over a CMS, static over a server — the owner updates content through the agent.

## Accessibility & Inclusion

WCAG AA is the project's standard. The core audience includes people in psychological distress: the interface must be calm, predictable, readable, fully keyboard-accessible, and must never rely on color alone to convey meaning.
