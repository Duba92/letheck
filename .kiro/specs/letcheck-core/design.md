# LetCheck Core Specification — Technical Design

## Architecture Overview
LetCheck is a full-stack TypeScript application composed of a React + Vite + Tailwind CSS SPA (`src/`) served alongside an Express API (`server/app.ts`) via either Node.js (`server.ts`) or Vercel Serverless Functions (`api/index.ts`).

## Backend Components
- `server/app.ts`: Express router exposing `/api/health`, `/api/check`, `/api/check-url`, `/api/check-message`, `/api/check-opportunity`, and `/api/generate-advice`, with Zod request schemas and structured 400/413/429/500 JSON error handlers.
- `server/middleware/rateLimit.ts`:
  - `buildContentSecurityPolicy` & `applySecurityHeaders`
  - `createCorsMiddleware` & `normalizeAllowedOrigin`
  - `resolveTrustProxySetting` & `extractClientIp` (Vercel and Cloud Run proxy-aware rightmost IP extraction)
  - `UpstashRedisRestRateLimitStore` (atomic Lua sliding window via HTTPS REST) & `MemoryRateLimitStore` fallback
- `server/services/checkOrchestrator.ts`: Coordinates `runUrlCheckPipeline`, `runTextCheckPipeline`, and `runAutoCheckPipeline`.
- `server/services/contentClassifier.ts`: Routes standalone URLs vs. categorized text (`investment_offer`, `freelance_offer`, `online_job`, `remote_work`, `scholarship`, `online_business`, `payment_request`, `sms`/`whatsapp`/`telegram`/`email`, `other_opportunity`).
- `server/services/urlAnalyzer.ts`: PSL-based URL structural analyzer, defanged/bare URL extractor, and SSRF private-IP/DNS-rebinding blocker.
- `server/services/contentSignals.ts`: Bilingual (`en`/`om`) deterministic scam-signal detector and secret redactor.
- `server/services/threatIntel.ts`: Parallel provider runner (`OpenPhishProvider`, `PhishStatsProvider`, `GoogleDnsProvider`, optional `GoogleSafeBrowsingProvider`, optional `UrlhausProvider`) with explicit `AbortController` timeouts.
- `server/services/geminiAnalyzer.ts`: Resilient `@google/genai` client with bounded total deadline, primary/secondary model plan, error classification, and key redaction.
- `server/services/riskEngine.ts`: Deterministic weighted scoring and verdict classifier (`evaluateRisk`).
- `server/services/adviceEngine.ts`: Deterministic + AI-merged practical safety and post-incident recovery guidance (`buildPracticalAdvice`).

## Frontend Components
- `src/App.tsx`: Page navigation (`checker` vs. `be-know`), `en`/`om` language state, submission handling, and animated transitions.
- `src/components/Header.tsx`: Brand link and `Be Know` toggle button.
- `src/components/CheckerForm.tsx`: Universal textarea, client-side sensitive input warning (`looksLikeSecretInput`), loading status, validation alert, and collapsible example scenarios (`src/data/examples.ts`).
- `src/components/ResultsView.tsx`: Risk classification banner, copy-to-clipboard report formatter, verified vs. unverified evidence cards, scannable source badges, suspicious indicators, Do/Don't/Verify cards, interactive recovery tabs (`clicked_link`, `paid_money`, `shared_credentials`) wired to `/api/generate-advice`, and collapsible technical details.
- `src/components/BeKnowPage.tsx`: Transparency guide covering checking workflow, four risk levels, and privacy guarantees.
