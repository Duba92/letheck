# How Kiro Was Used in LetCheck

## 1. Honest Overview

This document explains how Kiro artifacts and spec-driven engineering practices are structured in LetCheck, while strictly distinguishing verified repository artifacts from Kiro features that were **not** used or cannot be verified from this environment.

LetCheck's core codebase originated in `Duba92/letch` and was published to the authoritative submission repository `https://github.com/Duba92/letheck`. During Kiroween 2026 submission preparation, the mandatory root `.kiro/` directory was created and preserved in `Duba92/letheck` with structured steering documents, a core feature specification, and standalone `version: "v1"` Kiro IDE hook definitions reflecting the actual implemented architecture.

---

## 2. `.kiro/` Directory Structure

```
.kiro/
├── steering/
│   ├── product.md        # Product scope, target audience, 4-verdict model, non-educational boundary
│   ├── tech.md           # Runtime stack, entry points, 7-stage analysis pipeline
│   ├── structure.md      # Directory layout, TypeScript conventions, EN/OM bilingual parity
│   ├── security.md       # Zero-crawl SSRF rules, secret isolation, CSP, proxy-safe rate limiting
│   └── ai-rules.md       # Server-side Gemini policy, Zod validation, fallback & prompt-injection rules
├── specs/
│   └── letcheck-core/
│       ├── requirements.md  # Functional & security requirements (REQ-1.x through REQ-6.x)
│       ├── design.md        # Component architecture across src/, server/, and api/
│       └── tasks.md         # Implemented/verified tasks vs. pending owner submission tasks
└── hooks/
    ├── verify-tests-on-server-edit.json
    └── verify-i18n-on-translation-edit.json
```

---

## 3. Spec-Driven Workflow & Artifact Purpose

1. **Steering Documents (`.kiro/steering/`)**:
   - Codify LetCheck's non-negotiable constraints so any AI-assisted or manual edits preserve security boundaries (e.g., keeping `GEMINI_API_KEY` server-side, never crawling submitted URLs, never letting Gemini override deterministic threat-intel or invent checks, and maintaining English + Afaan Oromoo parity).
2. **Core Specification (`.kiro/specs/letcheck-core/`)**:
   - `requirements.md` documents the verified behaviors of URL checking, content signal detection, threat-intel/DNS separation, Gemini interpretation, bilingual UX, and security controls.
   - `design.md` maps each requirement directly to concrete modules in `src/` and `server/`.
   - `tasks.md` tracks the 8 implemented and test-verified codebase tasks alongside the remaining manual deployment, video, and Devpost tasks.
3. **Kiro IDE Hooks (`.kiro/hooks/` — `version: "v1"` JSON schema)**:
   - `verify-tests-on-server-edit.json`: Uses `"trigger": "PostFileSave"` with regex `"matcher": "(^|/)(server/.*|src/types/letcheck)\\.ts$"` to run `npm run lint && npm test`.
   - `verify-i18n-on-translation-edit.json`: Uses `"trigger": "PostFileSave"` with regex `"matcher": "(^|/)src/(i18n/translations|data/examples)\\.ts$"` to run `npm run lint && npm run build`.

---

## 4. Unused / Unverified Kiro Features (Transparency Statement)

To maintain full transparency for Kiroween 2026 judging:

- **Kiro IDE / CLI / Web Interactive Sessions**: Cannot be verified from the imported repository alone because `.git` history and prior IDE session transcripts are not present in this sandbox. **NEEDS MANUAL VERIFICATION** by the project owner (who should also summarize any prior Kiro IDE sessions used while building the app during October 30–December 4, 2026).
- **Hook Execution Logs**: The standalone `version: "v1"` JSON hook definitions in `.kiro/hooks/` were authored following Kiro's documented `.kiro/hooks/*.json` schema, and the underlying shell commands (`npm run lint && npm test` and `npm run lint && npm run build`) pass directly; however, Kiro IDE / CLI is not installed in this container, so live Kiro hook discovery and save-trigger execution have **not** been tested here and require verification inside Kiro IDE. No synthetic hook execution logs are included.
- **Kiro Crew**: Not used.
- **MCP (Model Context Protocol) Servers**: Not used.
- **Kiro Powers**: Not used.
- **Custom Agents**: Not configured or used.
- **Property-Based Testing**: Not used (tests in `tests/letcheck.test.ts` use deterministic unit/integration tests and curated 30-case and 16-case benchmarks via `node:test`).
