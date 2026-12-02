# LetCheck — Testing & Verification Guide

## 1. Prerequisites & Dependency Installation

Install dependencies with `npm` (Node.js 22.x):

```bash
npm ci
# or for local development:
# npm install
```

---

## 2. Automated Test Suite (`npm test`)

Run the full automated suite in [`tests/letcheck.test.ts`](../tests/letcheck.test.ts):

```bash
npm test
```

This executes `tsx --test tests/*.test.ts` using Node's built-in test runner (`node:test`) and `node:assert/strict`. All **43 automated tests** run locally using deterministic engines, local HTTP test servers, and explicit mocked/stubbed external providers (no live internet or API keys required).

### Coverage Breakdown in `tests/letcheck.test.ts`

1. **URL Structure & SSRF Protection (Tests 1–6, 21, 25)**:
   - Brand impersonation, leetspeak, Punycode/IDN homographs, `@` credential tricks, raw IP literals, shorteners, suspicious TLDs, unusual ports, redirect parameters.
   - SSRF blocking for localhost, RFC1918, cloud metadata (`169.254.169.254`), CGNAT, IPv4-mapped IPv6 (`::ffff:a9fe:a9fe`), and DNS-rebinding hosts (`*.nip.io`, `*.sslip.io`).
   - PSL multi-part TLD parsing and IANA-reserved domain handling (`example.com` never flagged as live phishing).
2. **Content Classification & Deterministic Scam Signals (Tests 7–13, 19–22, 25, 31)**:
   - Advance/refundable/stamp-duty fee scams, OTP/PIN/seed-phrase requests, unrealistic crypto returns, fake social/rating jobs, irreversible payment channels.
   - Prompt injection detection (`MANIPULATION_ATTEMPT`) and HTML/script injection (`SCRIPT_OR_HTML_INJECTION`).
   - False-positive protection for legitimate payment receipts, ordinary blessings/greetings (English & Afaan Oromoo), and bare/defanged URL extraction (`hxxps://`, `[.]`) excluding filenames/prices.
3. **Threat Intelligence & DNS Handling (Tests 14–16, 24)**:
   - OpenPhish, PhishStats, URLhaus (`401/403` Auth-Key handling and dual URL/host lookups), and Google DNS (`NXDOMAIN`, `NOERROR` empty answers, `SERVFAIL`, private-IP rebinding `DNS_PRIVATE_IP_RESOLUTION`).
   - Ensures DNS resolution never masks threat-feed outages as `NO KNOWN THREAT`.
4. **Gemini Integration, Fallback & Missing Key Handling (Tests 23, 37–43)**:
   - Primary `gemini-4-hydrogen` (`ThinkingLevel.LOW`) success path, `AbortSignal`, SDK timeout config, and structured JSON diagnostics.
   - Controlled fallback to `gemini-3.1-flash-lite` (`ThinkingLevel.MINIMAL`) on primary timeout or internal SDK `AbortError`, ensuring the prior request is aborted/settled cleanly and never executed concurrently.
   - Retry with jittered backoff on transient `503`/`502`/`429`/network errors; zero retries on permanent `401`/`403`/`404`/`400` or malformed JSON errors, with strict HTTP status parsing and safe list clamping on verbose valid JSON outputs.
   - Missing `GEMINI_API_KEY` or placeholder key handling and deterministic fallback for both English (`en`) and Afaan Oromoo (`om`).
5. **Security, Rate Limiting & Deployment Config (Tests 17–18, 26, 28–30, 32, 34–36)**:
   - Restrictive CSP (`script-src 'self'`, `script-src-attr 'none'`, `object-src 'none'`), security headers, origin-only CORS validation, control-character sanitization, and `32kb` body cap.
   - Proxy-safe rightmost IP extraction (`Cloud Run` / `Vercel`) and Upstash Redis REST config validation, secret redaction, auth error handling, timeout fallback, and `/api/health` status reporting.
   - Verification that frontend source files and built assets contain zero server API keys.
6. **Curated Regression Benchmarks (Tests 27 & 33)**:
   - **Test 27**: 30-case labelled benchmark with stubbed providers (`15` positive scams/phishing, `15` legitimate/benign inputs) plus simulated 100% API outage fallback verification.
   - **Test 33**: 16-case multilingual & edge-case benchmark (`8` positive, `8` negative) covering Afaan Oromoo scams, legitimate payment confirmations, URL impersonation, and malicious feed matches.
   - *Note*: These benchmarks validate deterministic regression behavior on curated cases; they do **not** measure real-world detection accuracy on unseen internet traffic.

---

## 3. Type Checking & Production Build

```bash
npm run lint     # Runs tsc --noEmit across frontend and backend TypeScript
npm run build    # Runs vite build to produce dist/
```

To test the production Node server locally after building:

```bash
NODE_ENV=production npm start
```

---

## 4. Live Deployment Verification (`scripts/verify-production.ts`)

[`scripts/verify-production.ts`](../scripts/verify-production.ts) verifies a real deployed URL over HTTP(S):

```bash
npm run verify:prod -- https://your-deployed-url.example
# Optional burst check to confirm HTTP 429 enforcement:
npm run verify:prod -- https://your-deployed-url.example --verify-429
```

It checks:
1. `GET /` HTTP 200 and hardened CSP headers (`script-src 'self'`, `frame-ancestors 'self'`, Google Fonts allowlist).
2. `GET /api/health` returning `capabilities.gemini: true`, `rateLimit.mode: "distributed"`, `rateLimit.redisStatus: "CONNECTED"`, and zero leaked secrets.
3. Bilingual `POST /api/check` (`en` and `om`) returning `SUSPICIOUS` within Vercel's 30s duration limit.
4. Distributed `X-RateLimit-Remaining` decrement across requests.

> **Important**: `scripts/verify-production.ts` requires a live deployed server configured with `GEMINI_API_KEY` and Upstash Redis (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`). In local/sandbox runs without those environment variables or a live production deployment, live third-party connectivity remains **NEEDS MANUAL VERIFICATION**.
