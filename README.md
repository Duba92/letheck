# LetCheck

**Check Before You Trust.**

LetCheck is an online safety checking and practical guidance web application designed to help users evaluate suspicious links, messages, online job offers, freelance gigs, investment pitches, and payment requests before clicking, replying, or sending money.

Repository: `https://github.com/Duba92/letheck`

---

## Screenshots

### Universal Safety Checker
![LetCheck Checker Page](./docs/screenshots/checker-page.png)

### Be Know Guidance & Safety Reference
![LetCheck Be Know Page](./docs/screenshots/be-know-page.png)

---

## Problem & Solution

Everyday internet users—especially job seekers, freelancers, and people exploring online income opportunities—are frequently targeted by phishing links, upfront-fee job scams, OTP/credential theft, and fraudulent payment requests. Basic URL scanners ignore scam context inside messages, while general-purpose AI chatbots can hallucinate verification checks they never performed.

LetCheck combines:

1. **Automatic classification** (`server/services/contentClassifier.ts`) across standalone URLs and contextual text.
2. **Zero-crawl URL & SSRF inspection** (`server/services/urlAnalyzer.ts`) using `tldts` (Mozilla Public Suffix List) without ever fetching or opening submitted destinations.
3. **Deterministic scam-signal detection & secret masking** (`server/services/contentSignals.ts`) for advance-fee traps, credential/OTP harvesting, irreversible payment methods, prompt injection, and HTML/script injection.
4. **Live threat-intelligence & DNS checks** (`server/services/threatIntel.ts`) querying OpenPhish, PhishStats, Google Public DNS, and optionally Google Safe Browsing and URLhaus.
5. **Server-side Gemini interpretation** (`server/services/geminiAnalyzer.ts`) using `@google/genai` strictly to translate verified backend context into plain-language explanations and situation-specific steps.
6. **Deterministic verdict & advice engines** (`server/services/riskEngine.ts`, `server/services/adviceEngine.ts`) that separate verified facts from unverified gaps and never let AI override threat-intelligence rules or guess safety when feeds are unavailable.

---

## Supported Check Categories

Users paste any suspicious text or link into a single universal checker (`CheckerForm`), which routes and classifies:

- **Website URLs** (explicit `http(s)://`, `www.`, bare domains, and defanged links such as `hxxps://` or `[.]`)
- **Messages** (SMS, WhatsApp, Telegram, and email notices)
- **Online & remote job offers**
- **Freelance offers, scholarships, and online business pitches**
- **Investment offers**
- **Payment requests**

---

## Architecture Summary

```
React 19 SPA (src/) ──HTTPS JSON──▶ Express 4 API (server/app.ts)
  ├── CheckerForm                     ├── Security Headers, Origin CORS & Rate Limiter
  ├── ResultsView                     ├── Zod Validation & Control-Char Sanitization
  └── BeKnowPage                      └── Check Orchestrator (checkOrchestrator.ts)
                                            ├── contentClassifier.ts
                                            ├── urlAnalyzer.ts (tldts PSL + SSRF checks)
                                            ├── contentSignals.ts (heuristics + redaction)
                                            ├── threatIntel.ts (feeds + Google DNS)
                                            ├── geminiAnalyzer.ts (@google/genai)
                                            ├── riskEngine.ts (deterministic verdict)
                                            └── adviceEngine.ts (action & recovery steps)
```

Runtime entrypoints support both a unified Node.js server (`server.ts`) and Vercel Serverless Functions (`api/index.ts`). Detailed design notes are in [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).

---

## Risk Classifications

Every check assigns one of four evidence-bounded classifications:

| Status | Meaning |
|---|---|
| `MALICIOUS` | Trusted threat-intelligence evidence confirms a known threat (`CRITICAL` risk). |
| `SUSPICIOUS` | Deterministic URL or scam indicators suggest elevated risk (`HIGH` or `MEDIUM`). |
| `NO KNOWN THREAT` | Completed checks found no listed threat or strong red flags (`LOW`). **Not a guarantee of safety.** |
| `UNKNOWN` | Input is insufficient, reserved/invalid, or required external checks/AI are unavailable. |

---

## Multilingual Support

LetCheck supports full bilingual parity across UI copy, detected categories, deterministic indicators, risk rationales, summaries, and recovery steps:

- **English (`en`)**
- **Afaan Oromoo (`om`)**

---

## Threat Intelligence & AI Fallback Behavior

- **Default keyless lookups:** `OpenPhishProvider` (15-minute feed cache), `PhishStatsProvider` (exact URL + validated host match), and `GoogleDnsProvider` (DoH resolution checking `NXDOMAIN`, `NOERROR`, `SERVFAIL`, and private-IP resolution). DNS resolution never masks threat-feed outages as `NO KNOWN THREAT`.
- **Optional keyed lookups:** `GoogleSafeBrowsingProvider` (`GOOGLE_SAFE_BROWSING_API_KEY`) and `UrlhausProvider` (`URLHAUS_AUTH_KEY`).
- **Gemini fallback & resilience:** `gemini-4-hydrogen` (`ThinkingLevel.LOW`) runs first within an `18_000ms` total budget, falling back sequentially to `gemini-3.1-flash-lite` (`ThinkingLevel.MINIMAL`) after clean cancellation on transient errors or timeouts.
- **No-key / outage degradation:** When `GEMINI_API_KEY` is missing or Gemini is unavailable, deterministic URL, threat-intel, content-signal, and advice engines still produce a complete report, classifying ambiguous text as `UNKNOWN`.

---

## Technology Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS 4 (`@tailwindcss/vite`), `lucide-react`, `motion`
- **Backend:** Node.js 22 (ESM), Express 4, Zod 4
- **Domain Parsing:** `tldts` (Mozilla Public Suffix List)
- **AI SDK:** `@google/genai` (server-side only)
- **Rate Limiting:** Upstash Redis REST (`fetch`-based atomic Lua sliding window) with in-memory fallback
- **CI / Hosting:** GitHub Actions (`.github/workflows/ci.yml`), Node.js (`server.ts`), Vercel (`vercel.json`, `api/index.ts`)

---

## Prerequisites & Installation

- **Node.js:** `22.x`
- **Package Manager:** `npm`

```bash
npm ci
```

---

## Environment Configuration

Copy `.env.example` to `.env` for local development (never commit `.env` or secret keys):

```bash
cp .env.example .env
```

| Variable | Required | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | Recommended | Server-side Gemini API key for interpretation and tailored advice |
| `GOOGLE_SAFE_BROWSING_API_KEY` | Optional | Enables Google Safe Browsing v4 URL threat lookup |
| `URLHAUS_AUTH_KEY` | Optional | Enables URLhaus (abuse.ch) malware URL and host lookup |
| `UPSTASH_REDIS_REST_URL` | Optional | HTTPS endpoint for distributed Upstash Redis rate limiting |
| `UPSTASH_REDIS_REST_TOKEN` | Optional | Bearer token for Upstash Redis REST API |
| `ALLOWED_ORIGINS` | Optional | Comma-separated origin allowlist for CORS (`https://...`) |
| `APP_URL` | Optional | Primary application origin automatically allowed by CORS |
| `TRUST_PROXY` | Optional | Express `trust proxy` setting (`1` default on Vercel and Cloud Run) |

---

## Development, Testing & Verification

```bash
npm run dev       # Start Express API + Vite dev middleware on http://localhost:3000
npm test          # Run the automated unit, integration, and security test suite
npm run lint      # Run TypeScript type checking (tsc --noEmit)
npm run build     # Build the production frontend bundle into dist/
```

To verify a live deployed instance (`GET /`, `/api/health`, `/api/check`, CSP headers, and distributed rate limiting):

```bash
npm run verify:prod -- https://your-deployed-url.example
```

See [`docs/TESTING.md`](./docs/TESTING.md) for test coverage details.

---

## Deployment

### Node.js Server

```bash
npm run build
NODE_ENV=production npm start
```

Serves `/api/*` and static `dist/` assets on `0.0.0.0:${PORT:-3000}`.

### Vercel Serverless

Configured via [`vercel.json`](./vercel.json) and [`api/index.ts`](./api/index.ts):
- Runs `npm run build` and serves `dist/`.
- Routes `/api/*` to the serverless Express handler (`maxDuration: 30`).
- Configure server environment variables (`GEMINI_API_KEY`, optional threat-intel/Upstash keys, and `ALLOWED_ORIGINS`) in project settings.

---

## Security & Limitations

- **Zero-crawl guarantee:** Submitted URLs are never fetched, opened, or executed.
- **Not a safety guarantee:** `NO KNOWN THREAT` means completed checks found no listed threat or strong red flags at check time; newly launched or private scams may not yet be reported.
- **No identity verification:** LetCheck does not verify corporate registration, government licensing, or sender ownership.
- **Not professional advice:** Outputs support user judgment and do not replace banking fraud teams, legal counsel, or law enforcement.

For full security architecture and vulnerability reporting instructions, see [`SECURITY.md`](./SECURITY.md).

---

## License

Licensed under the [MIT License](./LICENSE). Third-party packages and external threat-intelligence feeds are subject to their respective licenses and terms.
