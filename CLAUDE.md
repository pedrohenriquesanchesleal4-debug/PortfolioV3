# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project State

This repository currently contains **only the Izanagi AI framework scaffolding** — no application source code exists yet (no `package.json`, no `src/`). The actual portfolio site (PortfolioV3) has not been started. Before writing code, check whether the user wants a specific stack (Next.js, Astro, plain Vite, etc.) — nothing is assumed yet.

`AGENTS.md`, `SYSTEM.md`, and `RULES.md` at the repo root are the Izanagi AI Framework's own governing docs (mirrored under `.agents/`), read by any AGENTS.md-compatible CLI. They are the framework's config for *this* project, not documentation of an existing codebase — read them for full detail; the essentials are distilled below.

## Framework Layout

- `.agents/agents/*.json` — 22 specialized agent definitions (Agent Genome: purpose, capabilities, inputs/outputs, handoffs, token budget)
- `.agents/skills/<name>/SKILL.md` — skill library (100+), each with optional `references.md`
- `.agents/core/skill-resolver.json` — alias → skill/agent path map + domain `compositions` (chained skill pipelines)
- `.agents/memoria/` — persistent project memory (`contexto.md`, `decisoes.md`, `erros-corrigidos.md`, `learnings.md`) — create/update this as work progresses; it's the only cross-session memory for this project
- `.opencode/agent/*.md` — Opencode/Kimi slash-command adapters generated from `.agents/agents/*.json`
- `references/` (referenced but not yet populated) — curated visual/technical references consulted before cloning or drawing inspiration from a real site

There is no `src/` or CLI runtime in *this* repo — the orchestrator/evaluation/healing engine described in `SYSTEM.md` belongs to the separately-published `izanagi-ai` npm package, not to this project.

## Operating Rules for Building This Portfolio

When implementing the actual site, apply these non-negotiable rules from `RULES.md`/`SYSTEM.md`:

- **Design Directions First**: for any site/landing/dashboard request, present 3-5 distinct bespoke design directions (palette, typography, layout signature, motion signature) tailored to the niche, and let the user choose before writing code — unless they explicitly say to choose for them.
- **Anti-"cara de IA" / anti-AI-slop**: no Inter-as-only-font, no purple/violet/fuchsia/pink gradients (use cool/neutral: zinc, blue, sky, cyan, emerald, or semantic per-item color), no centered-hero-plus-3-identical-cards layout, no uniform `rounded-2xl` everywhere, no generic copy ("Build the future", "Elevate", "Unleash", "Seamless"), no decorative emojis, no em-dash ("—") as text ornament (use "·", ":", or a period).
- **Exhaustive delivery, no stubs**: every requested feature/component ships fully implemented (real state, error handling, strict typing) — never partial files or `TODO` placeholders. A requested "app/SaaS" always includes the full vertical slice (landing, auth, core dashboard, backend/schema), not just a landing page.
- **Real code, not checklists**: respond to feature/app requests with actual source files per path, never with a summarized task checklist.
- **Fidelity to references**: when asked to clone/take inspiration from a real site, actually decompose its structure/typography/grid/motion in depth — never fake having studied it.
- **One complete file per response turn**; edit by diff once a file exists rather than rewriting wholesale; batch independent reads/edits/searches.
- Study-first: load `.agents/memoria/contexto.md` before implementing (once it exists), and only the other memoria files when the task's domain matches what's already logged there.
