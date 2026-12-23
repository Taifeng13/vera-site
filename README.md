# Website of Vera Senkevich (Сайт Веры)

Website for Vera Senkevich, a psychologist, coach, business trainer and facilitator (senkpsy.ru). The project is a redesign of the existing multi-page site: the same content and pages get a new visual concept, responsive layout and modern static-site implementation. The site is in Russian.

## Current stage

**Development, stage 1 in progress (2026-12-23).** Concept 3 «Живая лаборатория» approved and specified in `docs/DESIGN.md`; site implementation started.

Done so far:

- studied the current site (structure, copy, palette);
- three visual concepts proposed; **concept 3 «Живая лаборатория» approved by the owner on 2026-12-23**;
- GPT-image hero prompts v1/v2 for all three concepts; generation v1 evaluated (85–95% concept match);
- project rules, requirements, architecture plan documented;
- «Лаборатория мыслей» removed from the redesign by the owner (2026-12-23); its URL is reserved for a future section and redirects to home until then.

The project is a Git repository (branch `main`) with a remote on GitHub: `origin` = https://github.com/Taifeng13/vera-site.git (owner instruction of 2026-12-22; `main` is pushed after every commit). Per the standing owner instruction of 2026-12-22, the agent commits and pushes autonomously; critical operations (deploying to production, destructive Git operations, changing confirmed requirements) still require the owner's decision — see `AGENTS.md`, section 7.

Waiting for the owner:

- answers to open questions in `docs/REQUIREMENTS.md`, "Open questions" (hosting, form mechanism, reviews, copy edits).

## Commands

No commands yet: dependencies and tooling will be set up with the first code, following `docs/ARCHITECTURE.md`. Commands appear here only after they are set up and verified.

## Documentation

| File                                           | What it contains                                                                                                            |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [`AGENTS.md`](AGENTS.md)                       | Rules for agents and developers: language, reading order, development rules, testing, Git and commits, documentation upkeep |
| [`docs/REQUIREMENTS.md`](docs/REQUIREMENTS.md) | Current requirements, scope, content rules, open questions, source materials                                                |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Chosen stack and reasons, hosting options, performance targets, planned tests and priority scenarios, deferred decisions    |
| [`docs/DESIGN.md`](docs/DESIGN.md)             | Design status: three proposed concepts, recommendation, what is needed to proceed                                           |
| [`PRODUCT.md`](PRODUCT.md)                     | Product summary: audience, purpose, positioning, constraints, principles                                                    |

Source materials (concepts, prompts, hero generations, the comparison table PDF) are in Russian outside this repository, in `C:\Users\Leonid\Documents\Сайт Веры`; the list is in `docs/REQUIREMENTS.md`, "Source materials". The current live site https://www.senkpsy.ru is the primary source of copy.
