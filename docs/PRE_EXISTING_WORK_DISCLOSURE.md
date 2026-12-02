# Pre-Existing Work & Third-Party Disclosure

## 1. Repository Provenance & Timeline Transparency

- **Authoritative Submission Repository**: `https://github.com/Duba92/letheck` (`main` branch). Verified public GitHub repository metadata shows creation on `2026-12-02T11:06:01Z` (`fc87793` Initial commit, `a506f1f` `feat: initialize LetCheck project`, and `ebf5eb7` `build: migrate from Bun to npm` on `2026-12-02T12:04:15Z`).
- **Origin / Migration History**: The core LetCheck codebase migrated from the owner's earlier repository `Duba92/letch` (verified public GitHub metadata shows `created_at: 2026-12-01T11:03:54Z` with 12 commits on December 1–2, 2026).
- **Timeline Verification Boundary**: No `.git` directory or commit history is present inside this AI Studio sandbox. While the visible GitHub creation and commit timestamps for both repositories (`December 1–2, 2026`) fall inside the official Kiroween 2026 Submission Period (**October 30 – December 4, 2026**), visible repository commit dates alone do not independently prove when every pre-migration source file was originally authored (**NEEDS OWNER VERIFICATION**).
- No Git history or file timestamps have been altered or fabricated.

---

## 2. Work Scope Breakdown

### A. Core Application Carried from `Duba92/letch` into `Duba92/letheck`
The following application modules originated in `Duba92/letch` and were initialized into `Duba92/letheck`:
- Frontend SPA (`index.html`, `src/App.tsx`, `src/components/*`, `src/data/examples.ts`, `src/i18n/translations.ts`, `src/types/letcheck.ts`, `src/index.css`)
- Express backend & Vercel entrypoint (`server.ts`, `server/app.ts`, `api/index.ts`, `vercel.json`)
- Security & rate-limit middleware (`server/middleware/rateLimit.ts`)
- Analysis services (`server/services/adviceEngine.ts`, `checkOrchestrator.ts`, `contentClassifier.ts`, `contentSignals.ts`, `geminiAnalyzer.ts`, `riskEngine.ts`, `threatIntel.ts`, `urlAnalyzer.ts`)
- Automated tests & verification scripts (`tests/letcheck.test.ts`, `scripts/verify-production.ts`, `.github/workflows/ci.yml`)
- Base project files (`package.json`, `LICENSE`, `README.md`, `.gitignore`, `walkthrough.md`, `docs/screenshots/*`; `bun.lock` was later replaced during `npm` standardization)

> **Owner Action Required**: Before submitting on Devpost, confirm that all original code in `Duba92/letch` and `Duba92/letheck` was newly created during **October 30 – December 4, 2026**, or explicitly disclose any pre-October 30 work in the Devpost submission form.

### B. Kiroween 2026 Compliance, Security & Reliability Updates (Repository `Duba92/letheck` + Final Workspace Pass)
The following updates were created and refined during submission preparation:
- Updated `vite.config.ts` (`host: '0.0.0.0'`, `port: 3000`, explicit trusted-host `allowedHosts` allowlist for `localhost`, `127.0.0.1`, AI Studio preview hostnames, `APP_URL` hostname, and Vite's official `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`) to prevent DNS-rebinding exposure
- Standardized package management on `npm` (`package-lock.json` generated, `esbuild` aligned to `^0.28.0` for Vite 8 peer compatibility, `bun.lock` excluded in `.gitignore`, and `.github/workflows/ci.yml`, `vercel.json`, and `scripts/verify-production.ts` aligned on `npm`)
- Hardened `server/services/geminiAnalyzer.ts` (`gemini-4-hydrogen` primary + `gemini-3.1-flash-lite` fallback, managed `18s` timeout budget with SDK HTTP timeout margin so internal abort races do not bypass fallback, Zod array clamping so valid verbose Gemini responses do not fail validation, and strict HTTP status parsing)
- Updated `.env.example` with non-secret placeholders (`ALLOWED_ORIGINS`, `APP_URL`, `GEMINI_API_KEY`, `GOOGLE_SAFE_BROWSING_API_KEY`, `TRUST_PROXY`, `UPSTASH_REDIS_REST_TOKEN`, `UPSTASH_REDIS_REST_URL`, `URLHAUS_AUTH_KEY`)
- Updated `.gitignore` to exclude key/pem files and explicitly preserve `.kiro/`
- Updated `README.md`, `SECURITY.md`, and `docs/*` (`ARCHITECTURE.md`, `TESTING.md`, `KIRO_USAGE.md`, `DEVPOST_SUBMISSION.md`, `DEMO_SCRIPT.md`, `SUBMISSION_CHECKLIST.md`, `PRE_EXISTING_WORK_DISCLOSURE.md`) to reflect `https://github.com/Duba92/letheck`, `43` automated tests, and honest verification status
- Created `.kiro/steering/` (`product.md`, `tech.md`, `structure.md`, `security.md`, `ai-rules.md`), `.kiro/specs/letcheck-core/` (`requirements.md`, `design.md`, `tasks.md`), and standalone `version: "v1"` JSON Kiro hooks in `.kiro/hooks/` (`verify-tests-on-server-edit.json`, `verify-i18n-on-translation-edit.json`)

---

## 3. Third-Party Libraries, APIs & Resources

### Open-Source Packages (`package.json`)
- `react`, `react-dom` (MIT)
- `express` (MIT)
- `@google/genai` (Apache-2.0)
- `tldts` (MIT; Public Suffix List MPL-2.0)
- `zod` (MIT)
- `lucide-react` (ISC)
- `motion` (MIT)
- `dotenv` (BSD-2-Clause)
- `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, `tailwindcss`, `autoprefixer`, `tsx`, `typescript`, `esbuild` (MIT / Apache-2.0)

### External APIs, Feeds & Fonts
- **Google Gemini API** (via `@google/genai` and `GEMINI_API_KEY`)
- **OpenPhish Community Feed** (`https://openphish.com/feed.txt`)
- **PhishStats API** (`https://api.phishstats.info/api/phishing`)
- **Google Public DNS** (`https://dns.google/resolve`)
- **Google Safe Browsing API v4** (optional via `GOOGLE_SAFE_BROWSING_API_KEY`)
- **URLhaus API (abuse.ch)** (optional via `URLHAUS_AUTH_KEY`)
- **Upstash Redis REST API** (optional via `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN`)
- **Google Fonts** (`Plus Jakarta Sans`, `Public Sans`, `JetBrains Mono`)
