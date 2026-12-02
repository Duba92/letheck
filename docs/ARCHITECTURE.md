# LetCheck — System Architecture

## 1. Architectural Overview

LetCheck is a full-stack TypeScript web application designed around a **defense-in-depth, evidence-bounded "Frankenstein" pipeline**. Instead of trusting an LLM alone or checking raw URLs in isolation, LetCheck stitches together deterministic URL & content analysis, live external threat intelligence & DNS verification, and Google Gemini contextual interpretation under a deterministic risk-classification engine.

```
[React 19 SPA (src/)]
   ├── CheckerForm (universal input, client-side secret warning, sample scenarios)
   ├── ResultsView (risk banner, verified vs. unverified evidence, recovery tabs, copy report)
   └── BeKnowPage (transparency guide on checks, risk verdicts, and privacy)
          │
          │ HTTPS JSON (/api/check, /api/generate-advice, /api/health)
          ▼
[Express 4 API (server/app.ts) — Node.js (server.ts) or Vercel (api/index.ts)]
   ├── Security Middleware (server/middleware/rateLimit.ts)
   │     ├── CSP, nosniff, Referrer-Policy, Permissions-Policy, Cache-Control: no-store
   │     ├── Origin-validated CORS (ALLOWED_ORIGINS / APP_URL)
   │     ├── Proxy-safe IP extraction (Cloud Run / Vercel rightmost forwarding)
   │     └── Sliding-window rate limiter (Upstash Redis REST -> In-Memory fallback)
   ├── Zod Request Validation & Control-Character Sanitization
   └── Check Orchestrator (server/services/checkOrchestrator.ts)
         ├── 1. Content Classifier (contentClassifier.ts)
         ├── 2. URL & SSRF Analyzer (urlAnalyzer.ts + tldts PSL)
         ├── 3. Deterministic Signal & Secret-Redaction Engine (contentSignals.ts)
         ├── 4. Threat Intel & DNS Service (threatIntel.ts)
         │      ├── OpenPhishProvider (default keyless)
         │      ├── PhishStatsProvider (default keyless)
         │      ├── GoogleDnsProvider (default keyless DoH)
         │      ├── GoogleSafeBrowsingProvider (optional via GOOGLE_SAFE_BROWSING_API_KEY)
         │      └── UrlhausProvider (optional via URLHAUS_AUTH_KEY)
         ├── 5. Resilient Gemini Interpreter (geminiAnalyzer.ts via @google/genai)
         │      ├── Primary: gemini-4-hydrogen (ThinkingLevel.LOW)
         │      └── Fallback: gemini-3.1-flash-lite (ThinkingLevel.MINIMAL)
         ├── 6. Deterministic Risk Engine (riskEngine.ts)
         └── 7. Practical & Recovery Advice Engine (adviceEngine.ts)
```

---

## 2. Frontend Responsibilities (`src/`)

- **`src/App.tsx`**: Manages top-level navigation (`checker` vs. `be-know`), bilingual state (`en` | `om`), form submission to `POST /api/check`, loading/error states, and animated view transitions (`motion/react`).
- **`src/components/Header.tsx`**: Renders the `LetCheckLogo` brand anchor and the `Be Know` transparency toggle button.
- **`src/components/CheckerForm.tsx`**:
  - Provides a single universal `<textarea>` (`letcheck-universal-input`) accepting URLs, messages, jobs, investments, or payment requests.
  - Performs immediate client-side secret detection (`looksLikeSecretInput`) to warn users if their text contains an OTP, PIN, password, CVV, seed phrase, or 13–19 digit card number before submitting.
  - Exposes collapsible curated sample scenarios (`src/data/examples.ts`) in both English and Afaan Oromoo.
- **`src/components/ResultsView.tsx`**:
  - Displays the risk banner (`MALICIOUS`, `SUSPICIOUS`, `NO KNOWN THREAT`, `UNKNOWN`), detected subtype, risk level, and timestamp.
  - Clearly separates **What LetCheck found** (`verified_evidence`), **What could not be verified automatically** (`unverified_information`), **Why it may be dangerous** (`suspicious_indicators`), and **Sources checked** (`sources`).
  - Offers interactive post-incident recovery tabs (`I clicked a link`, `I already paid money`, `I shared a password, PIN, or OTP`) with on-demand tailoring via `POST /api/generate-advice`.
  - Includes one-click plain-text report copying (`formatPlainTextReport`) and collapsible technical check details.
- **`src/components/BeKnowPage.tsx`**: Explains the three-step checking process, the four risk verdicts, and LetCheck's zero-crawl, no-storage privacy model.
- **`src/i18n/translations.ts`**: Full bilingual dictionary (`en` and `om`).

---

## 3. Backend & Orchestration Flow (`server/`)

### Request Entry & Middleware
- `server.ts` creates the Express app (`createApp()`) and attaches Vite middleware in development or serves `dist/` static files in production on `0.0.0.0:3000`.
- `api/index.ts` exports `createApp()` directly for Vercel Serverless Functions (`maxDuration: 30` in `vercel.json`).
- `server/app.ts` validates inputs with Zod (`CheckTextBodySchema`, `CheckUrlBodySchema`, `GenerateAdviceBodySchema`), strips control characters, caps JSON payloads at `32kb`, and enforces `applySecurityHeaders`, `createCorsMiddleware`, and `createRateLimiterWithHealth` (`30 requests / 60s`).

### Pipeline Execution (`server/services/checkOrchestrator.ts`)
1. **Auto-Classification (`contentClassifier.ts`)**: Distinguishes standalone URLs (including bare domains and dangerous schemes) from contextual text (`investment_offer`, `freelance_offer`, `online_job`, `remote_work`, `scholarship`, `online_business`, `payment_request`, `sms`, `whatsapp`, `telegram`, `email`, `other_opportunity`).
2. **URL Extraction & Structural Analysis (`urlAnalyzer.ts`)**:
   - Extracts explicit, `www.`, bare-domain, and defanged links (`hxxps://`, `[.]`) from messages (up to 5 per submission, skipping filenames and emails).
   - Uses `tldts` (Mozilla Public Suffix List) to parse `registeredDomain`, `subdomain`, and `publicSuffix`.
   - Blocks SSRF targets (`isPrivateOrInternalHost`: localhost, RFC1918, link-local `169.254.169.254`, CGNAT, IPv4-mapped IPv6 hex/dotted forms, `*.nip.io`, `*.sslip.io`, `*.localtest.me`).
   - Distinguishes IANA-reserved example/test domains (`example.com`, `.test`, `.invalid`) so documentation URLs are never falsely flagged as live phishing.
   - Detects `DANGEROUS_SCHEME`, `AT_CREDENTIAL_TRICK`, `IP_ADDRESS_URL`, `PUNYCODE_OR_HOMOGRAPH`, `URL_SHORTENER`, `EXCESSIVE_SUBDOMAINS`, `BRAND_IMPERSONATION`, `SUSPICIOUS_TLD`, `UNUSUAL_PORT`, `REDIRECT_PARAMETER`, `CREDENTIAL_LURE_KEYWORDS`, and `INSECURE_HTTP` (transport note only).
3. **Deterministic Content Signals & Redaction (`contentSignals.ts`)**:
   - Redacts sensitive secret assignments and card-like digit sequences into `[REDACTED_SENSITIVE_VALUE]` / `[REDACTED_NUMBER_SEQUENCE]` prior to AI calls.
   - Flags `CREDENTIAL_HARVEST_REQUEST`, `UPFRONT_ADVANCE_FEE`, `UNREALISTIC_GUARANTEED_RETURNS`, `UNREALISTIC_JOB_PROMISE`, `URGENCY_PRESSURE`, `IRREVERSIBLE_PAYMENT_CHANNEL`, `UNOFFICIAL_RECRUITER_CHANNEL`, `SENSITIVE_PII_REQUEST`, `MANIPULATION_ATTEMPT` (prompt injection), `SCRIPT_OR_HTML_INJECTION`, and `GENERIC_GREETING_WEAK_SIGNAL` (`info` only).
   - Recognizes benign non-transactional text (blessings, proverbs, greetings) so they are not misclassified as `UNKNOWN` or `SUSPICIOUS`.
4. **Threat Intelligence & DNS (`threatIntel.ts`)**:
   - Checks up to 3 public, non-reserved URLs in parallel across active providers with explicit `AbortController` timeouts (`5s` default, `3s` for URLhaus host lookup, 15-minute in-memory cache for OpenPhish feed).
   - Isolates DNS infrastructure checks (`Google Public DNS Lookup`) from phishing/malware reputation feeds so DNS resolution never masks a feed outage as `NO KNOWN THREAT`.
5. **Gemini Structured Interpretation (`geminiAnalyzer.ts`)**:
   - Uses `@google/genai` strictly server-side when `GEMINI_API_KEY` is configured.
   - Passes `<backend_context>` alongside `<untrusted_user_submission>` so Gemini explains verified facts without inventing external lookups.
   - Validates JSON responses against `GeminiAnalysisSchema` / `GeminiAdviceOnlySchema` via Zod (normalizing whitespace and safely clamping oversized string lists so valid verbose outputs are preserved).
   - Enforces an `18_000ms` total budget (`55%` / `~9.9s` primary `gemini-4-hydrogen` with `ThinkingLevel.LOW`, `500ms` SDK timeout margin, and sequential non-concurrent fallback to `gemini-3.1-flash-lite` with `ThinkingLevel.MINIMAL` retaining `~8.1s` on transient errors or timeouts after clean cancellation).
   - Sanitizes API keys from error messages (`sanitizeErrorText`).
6. **Deterministic Risk Verdict (`riskEngine.ts`)**:
   - Assigns `MALICIOUS` (`CRITICAL`) when any threat-intel provider returns `threat_found`.
   - Assigns `SUSPICIOUS` (`HIGH` / `MEDIUM`) when weighted deterministic/AI indicators meet threshold.
   - Assigns `UNKNOWN` when required threat feeds fail/timeout, URLs are invalid/reserved, text is `< 15` chars, or ambiguous text lacks AI context.
   - Assigns `NO KNOWN THREAT` (`LOW`) only when completed checks pass cleanly (always paired with explicit non-guarantee disclaimers).
7. **Practical & Recovery Advice (`adviceEngine.ts`)**:
   - Combines deterministic scenario-aware advice (`do_not_do`, `do_this`, `how_to_verify`, `if_clicked_link`, `if_paid_money`, `if_shared_credentials`) with validated Gemini advice while deduplicating similar items.
