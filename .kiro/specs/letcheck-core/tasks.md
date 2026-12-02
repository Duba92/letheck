# LetCheck Core Specification — Implementation & Verification Tasks

## Implemented & Verified Codebase Tasks
- [x] **Task 1: URL & SSRF Analyzer** (`server/services/urlAnalyzer.ts`)
  - Implemented PSL domain parsing (`tldts`), defanged/bare URL extraction, brand lookalike detection, reserved-domain exclusion, and private/IPv4-mapped/DNS-rebinding SSRF blocking.
- [x] **Task 2: Content Classifier & Scam Signal Engine** (`server/services/contentClassifier.ts`, `server/services/contentSignals.ts`)
  - Implemented bilingual (`en`/`om`) heuristic detection for advance fees, credential harvesting, fake jobs, irreversible payment channels, prompt injection, and script/HTML injection, plus secret masking.
- [x] **Task 3: Threat Intelligence & DNS Service** (`server/services/threatIntel.ts`)
  - Integrated OpenPhish, PhishStats, Google Public DNS, and optional Google Safe Browsing & URLhaus providers with timeout cleanup.
- [x] **Task 4: Gemini Resilient Analyzer** (`server/services/geminiAnalyzer.ts`)
  - Implemented server-side `@google/genai` integration with Zod schema validation, bounded 18s budget, primary/secondary fallback (`gemini-4-hydrogen` -> `gemini-3.1-flash-lite`), and error/key redaction.
- [x] **Task 5: Deterministic Risk & Advice Engines** (`server/services/riskEngine.ts`, `server/services/adviceEngine.ts`, `server/services/checkOrchestrator.ts`)
  - Implemented transparent `MALICIOUS` / `SUSPICIOUS` / `NO KNOWN THREAT` / `UNKNOWN` classification and scenario-specific recovery guidance.
- [x] **Task 6: Security Headers, CORS & Distributed Rate Limiting** (`server/middleware/rateLimit.ts`, `server/app.ts`)
  - Implemented restrictive CSP, strict origin CORS, proxy-safe IP extraction, and Upstash Redis REST sliding window with in-memory fallback.
- [x] **Task 7: Bilingual Responsive Frontend** (`src/App.tsx`, `src/components/*`, `src/i18n/translations.ts`)
  - Implemented `CheckerForm`, `ResultsView`, `BeKnowPage`, `Header`, and full English + Afaan Oromoo UI parity.
- [x] **Task 8: Automated Test Suite** (`tests/letcheck.test.ts`)
  - Covered 43 unit, security, benchmark, fallback, rate-limit, and Gemini resilience tests (`npm test`).

## Submission & Manual Verification Tasks (Pending Owner Action)
- [ ] **Task 9**: Configure production environment secrets (`GEMINI_API_KEY`, optional `URLHAUS_AUTH_KEY`, `GOOGLE_SAFE_BROWSING_API_KEY`, `UPSTASH_REDIS_REST_*`) on the hosting platform.
- [ ] **Task 10**: Run `npm run verify:prod <DEPLOYED_URL>` against the live deployed URL.
- [ ] **Task 11**: Record and publish the <3-minute public YouTube demonstration video and fill placeholder URLs in `README.md` and Devpost.
- [ ] **Task 12**: Confirm open-source `LICENSE` ownership, pre-existing work disclosure details, and bonus prize eligibility before final Devpost submission.
