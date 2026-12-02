# Pre-Existing Work & Third-Party Disclosure

## 1. Repository Provenance & Timeline Transparency

- **Imported Repository**: `Duba92/letch` (imported into Google AI Studio Build).
- **Git History Availability**: No `.git` directory or commit history is present inside this sandbox environment. Therefore, exact creation timestamps and commit dates prior to vs. during the official Kiroween 2026 Submission Period (**October 30 – December 4, 2026**) **CANNOT BE VERIFIED FROM THIS ENVIRONMENT** and require direct confirmation by the project owner (**NEEDS MANUAL VERIFICATION**).
- No Git history or file timestamps have been altered or fabricated.

---

## 2. Work Scope Breakdown

### A. Core Application Imported from `Duba92/letch`
The following application components were already present in the imported project:
- Frontend SPA (`index.html`, `src/App.tsx`, `src/components/*`, `src/data/examples.ts`, `src/i18n/translations.ts`, `src/types/letcheck.ts`, `src/index.css`)
- Express backend & Vercel entrypoint (`server.ts`, `server/app.ts`, `api/index.ts`, `vercel.json`)
- Security & rate-limit middleware (`server/middleware/rateLimit.ts`)
- Analysis services (`server/services/adviceEngine.ts`, `checkOrchestrator.ts`, `contentClassifier.ts`, `contentSignals.ts`, `geminiAnalyzer.ts`, `riskEngine.ts`, `threatIntel.ts`, `urlAnalyzer.ts`)
- Automated tests & verification scripts (`tests/letcheck.test.ts`, `scripts/verify-production.ts`, `.github/workflows/ci.yml`)
- Base project files (`package.json`, `LICENSE`, `README.md`, `.gitignore`, `walkthrough.md`, `docs/screenshots/*`; the imported workspace also originally contained `bun.lock`, which was replaced during `npm` standardization)

> **Owner Action Required**: Before submitting on Devpost, the owner must confirm whether `Duba92/letch` was created fresh during October 30 – December 4, 2026, or whether any portions existed prior to October 30, 2026 and must be explicitly disclosed in the Devpost submission form.

### B. Submission Preparation & Environment Migration Changes (Current Session)
The following updates were made in this workspace to ensure AI Studio compatibility, accurate documentation, and Kiroween 2026 compliance:
- Updated `vite.config.ts` (`host: '0.0.0.0'`, `port: 3000`, explicit trusted-host `allowedHosts` allowlist for `localhost`, `127.0.0.1`, AI Studio preview hostnames, `APP_URL` hostname, and Vite's official `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`) to block DNS-rebinding hosts without wildcard exposure
- Standardized package management on `npm` (`package-lock.json` generated, `esbuild` aligned to `^0.28.0` for Vite 8 peer compatibility, removed `bun.lock`, and aligned `.github/workflows/ci.yml`, `vercel.json`, and `scripts/verify-production.ts` on `npm`)
- Updated `server/services/geminiAnalyzer.ts` to use `gemini-4-hydrogen` (`ThinkingLevel.LOW`) primary and `gemini-3.1-flash-lite` (`ThinkingLevel.MINIMAL`) fallback with `@google/genai`
- Updated `.env.example` with non-secret placeholders (`APP_URL=`, `GEMINI_API_KEY=`, `GOOGLE_SAFE_BROWSING_API_KEY=`, alongside existing keys)
- Updated `.gitignore` to exclude key/pem files and explicitly preserve `.kiro/`
- Updated `README.md` (corrected test count from 36 to 42, documented optional `Google Safe Browsing`, standardized `npm` commands, deployment instructions, Kiroween category framing, and placeholder links)
- Created `SECURITY.md`
- Created `.kiro/steering/` (`product.md`, `tech.md`, `structure.md`, `security.md`, `ai-rules.md`)
- Created `.kiro/specs/letcheck-core/` (`requirements.md`, `design.md`, `tasks.md`)
- Created standalone `version: "v1"` JSON Kiro hooks in `.kiro/hooks/` (`verify-tests-on-server-edit.json`, `verify-i18n-on-translation-edit.json`)
- Created `docs/` documentation (`ARCHITECTURE.md`, `TESTING.md`, `KIRO_USAGE.md`, `DEVPOST_SUBMISSION.md`, `DEMO_SCRIPT.md`, `SUBMISSION_CHECKLIST.md`, `PRE_EXISTING_WORK_DISCLOSURE.md`)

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
