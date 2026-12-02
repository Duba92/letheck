# LetCheck

**Check Before You Trust.**

LetCheck is an AI-assisted online safety checking and practical advice platform that helps everyday users evaluate suspicious links, messages, online jobs, freelance offers, earning opportunities, and payment requests before trusting them.

> **Kiroween 2026 Hackathon Category**: **FRANKENSTEIN** — Stitching together deterministic security heuristics, live threat-intelligence feeds, DNS inspection, Google Gemini AI interpretation, and a bilingual (`EN` / `Or`) safety interface into one cohesive consumer-protection tool.

- **Live Application URL**: `[LIVE_APP_URL_PLACEHOLDER]` *(NEEDS MANUAL VERIFICATION after deployment)*
- **Demonstration Video (YouTube, < 3 min)**: `[YOUTUBE_DEMO_VIDEO_URL_PLACEHOLDER]` *(NEEDS MANUAL VERIFICATION)*
- **Public GitHub Repository**: `https://github.com/Duba92/letheck` *(branch `main`; push final workspace edits before submission)*

---

## The Problem

- People with limited internet and cybersecurity experience often struggle to recognize online scams.
- People searching for ways to make money online are frequent targets of fake remote jobs, freelance traps, deceptive investment promises, and fraudulent earning platforms.
- Scammers rely on convincing messages, lookalike websites, impersonation, and advance-payment requests to pressure victims into acting quickly.
- Basic URL checkers focus only on raw website links and miss suspicious messages, job pitches, and payment requests.
- General AI chatbots may produce confident-sounding explanations without checking live security evidence.

---

## Our Solution

LetCheck gives everyday users one place to check unfamiliar content before clicking, replying, or sending money. Users can submit:

- Suspicious website links (including bare and defanged links like `hxxps://` or `[.]`)
- SMS, WhatsApp, Telegram, and email messages
- Online job and freelance offers
- Online earning platforms, scholarships, and investment opportunities
- Payment requests and suspicious financial instructions

**How checking works:**

1. You paste the suspicious link, message, offer, or payment request into a single universal checker.
2. LetCheck identifies the submission type (`contentClassifier.ts`) and inspects structural and scam indicators deterministically (`urlAnalyzer.ts`, `contentSignals.ts`).
3. The backend queries available threat-intelligence and DNS sources (`OpenPhish`, `PhishStats`, `Google Public DNS`, plus optional `Google Safe Browsing` and `URLhaus` when configured) without ever opening or crawling the destination webpage.
4. Google Gemini (`@google/genai`) turns verified backend evidence into plain-language explanations and situation-specific next steps (`geminiAnalyzer.ts`) while strictly separated from deterministic verdict rules (`riskEngine.ts`).
5. You receive a structured result separating verified findings, warning signs, unverified gaps, and actionable recovery guidance—in **English (`EN`)** or **Afaan Oromoo (`Or`)**.

LetCheck is designed to help users make better-informed decisions—it does **not** guarantee that any opportunity is safe or detect every scam.

---

## Who Is LetCheck For?

- **Online money seekers** evaluating unfamiliar earning websites, side-income offers, and investment pitches
- **Job seekers** checking remote work and online employment offers
- **Freelancers** reviewing unfamiliar client offers, onboarding tasks, and payment terms
- **People who received payment requests** involving release fees, deposits, or urgent transfers
- **Beginners and less-experienced internet users** who want plain-language guidance
- **Anyone** checking an unfamiliar link or message before trusting it

---

## Explore LetCheck

### Checker — Main Application

The main workbench lets anyone paste a link, message, job offer, or payment request into one input box without technical knowledge. It automatically detects the content type, displays one of four clear risk classifications, separates verified evidence from warning signs and unverified claims, provides tailored recovery tabs (`clicked_link`, `paid_money`, `shared_credentials`), warns when secrets like OTPs/PINs/cards are pasted, and supports both **English (`EN`)** and **Afaan Oromoo (`Or`)**.

![LetCheck Checker Page](./docs/screenshots/checker-page.png)

### Be Know — Understanding Online Safety

**Be Know** is a transparency page explaining how LetCheck inspects links and messages, what each of the four risk classifications means (and does not guarantee), and how user privacy is protected.

![LetCheck Be Know Page](./docs/screenshots/be-know-page.png)

---

## Main Features

- **Universal checking:** Supports links, messages, job offers, freelance pitches, scholarships, earning opportunities, and payment requests.
- **Zero-crawl URL & SSRF safety:** Inspects links structurally using `tldts` (Mozilla Public Suffix List) without visiting destination pages, blocking private/internal IPs, IPv4-mapped IPv6 addresses, and DNS-rebinding hosts.
- **Deterministic scam pattern engine:** Catches upfront/advance fees, OTP/PIN/seed-phrase harvesting, unrealistic guaranteed returns, fake click/rating tasks, irreversible payment demands, prompt injection, and HTML/script injection.
- **Evidence-based classifications:** Separates verified facts, suspicious indicators, and unverified claims across `MALICIOUS`, `SUSPICIOUS`, `NO KNOWN THREAT`, and `UNKNOWN`.
- **AI-assisted explanations with safe fallback:** Uses Google Gemini (`gemini-4-hydrogen` primary, `gemini-3.1-flash-lite` fallback) strictly on the backend to clarify findings; if Gemini is unavailable or unconfigured, deterministic analysis still runs and ambiguous text degrades honestly to `UNKNOWN`.
- **Actionable recovery guidance:** Adapts next steps via `POST /api/generate-advice` depending on whether the user already clicked a link, paid money, or shared credentials.
- **Bilingual interface and reports:** Full English and Afaan Oromoo UI, indicators, summaries, and recovery steps.

---

## Risk Classifications

| Status | Meaning |
|---|---|
| `MALICIOUS` | Trusted threat-intelligence evidence confirms a known threat. |
| `SUSPICIOUS` | Deterministic security or scam indicators suggest potential danger. |
| `NO KNOWN THREAT` | Completed checks found no listed threat or strong red flags; **this is not a guarantee of safety**. |
| `UNKNOWN` | Available evidence is insufficient, the domain is reserved/invalid, or external verification/AI services are unavailable. |

---

## Technology Stack

Verified against [`package.json`](./package.json) and repository source files:

- **Frontend:** React (`19.x`), TypeScript, Vite (`8.x`), Tailwind CSS (`4.x`), `lucide-react`, `motion`
- **Backend:** Node.js (`22.x`), Express (`4.x`), TypeScript, Zod (`4.x`)
- **AI Integration:** Google Gemini API via `@google/genai` (`3.x`, server-side only)
- **Threat Intelligence & DNS:**
  - OpenPhish *(default keyless community phishing feed)*
  - PhishStats *(default keyless threat lookup API)*
  - Google Public DNS *(default keyless DNS-over-HTTPS resolution & private-IP rebinding check)*
  - Google Safe Browsing v4 *(optional keyed provider via `GOOGLE_SAFE_BROWSING_API_KEY`)*
  - URLhaus by abuse.ch *(optional keyed provider via `URLHAUS_AUTH_KEY`)*
- **Domain Parsing:** `tldts` (Mozilla Public Suffix List)
- **Rate Limiting & Deployment:** Upstash Redis REST *(optional distributed sliding-window store with in-memory fallback)*, Vercel (`vercel.json`, `api/index.ts`), Node.js server (`server.ts`), GitHub Actions (`.github/workflows/ci.yml`)

---

## Architecture & Project Documentation

- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — System architecture, data flow, AI & threat-intel pipelines
- [`docs/TESTING.md`](./docs/TESTING.md) — Automated tests, benchmarks, fallback checks, and live verification
- [`docs/KIRO_USAGE.md`](./docs/KIRO_USAGE.md) — Factual documentation of `.kiro/` specs, steering, hooks, and workflow
- [`docs/DEVPOST_SUBMISSION.md`](./docs/DEVPOST_SUBMISSION.md) — Complete Kiroween 2026 Devpost submission draft
- [`docs/DEMO_SCRIPT.md`](./docs/DEMO_SCRIPT.md) — Timed ~2m 40s demonstration video script
- [`docs/SUBMISSION_CHECKLIST.md`](./docs/SUBMISSION_CHECKLIST.md) — Stage 1/2 compliance, third-party terms, and optional bonus checklists
- [`docs/PRE_EXISTING_WORK_DISCLOSURE.md`](./docs/PRE_EXISTING_WORK_DISCLOSURE.md) — Transparent pre-existing work and third-party attribution disclosure
- [`SECURITY.md`](./SECURITY.md) — Security reporting, API safeguards, and limitations

---

## Installation & Environment Configuration

**Prerequisites:** Node.js `22.x` and `npm`.

1. **Install dependencies:**

   ```bash
   npm ci
   # Or, for local development:
   # npm install
   ```

2. **Configure environment variables:**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` (never commit `.env` or real keys):

   | Variable | Required? | Purpose |
   |---|---|---|
   | `GEMINI_API_KEY` | Recommended | Server-side Google AI Studio API key for Gemini interpretation and tailored advice |
   | `GOOGLE_SAFE_BROWSING_API_KEY` | Optional | Enables Google Safe Browsing v4 URL lookup |
   | `URLHAUS_AUTH_KEY` | Optional | Enables URLhaus (abuse.ch) malware URL/host lookup |
   | `UPSTASH_REDIS_REST_URL` | Optional | HTTPS endpoint for distributed rate limiting |
   | `UPSTASH_REDIS_REST_TOKEN` | Optional | Bearer token for Upstash Redis REST API |
   | `ALLOWED_ORIGINS` | Optional | Comma-separated allowed CORS origins (`https://...`) |
   | `APP_URL` | Optional | Primary application origin automatically allowed by CORS |
   | `TRUST_PROXY` | Optional | Express `trust proxy` hop count/setting (`1` default on Vercel/Cloud Run) |

---

## Local Development, Testing & Deployment

### Local Development
Starts the Express API and Vite middleware on `http://localhost:3000`:

```bash
npm run dev
```

### Testing & Verification
```bash
npm test          # Runs all 43 automated tests in tests/letcheck.test.ts
npm run lint      # Runs TypeScript type checking (tsc --noEmit)
npm run build     # Builds the frontend production bundle to dist/
```

To verify a live deployed instance (health, CSP headers, Gemini, Upstash, bilingual checks):
```bash
npm run verify:prod -- https://your-deployed-url.example
```

### Deployment

**Option A — Node.js Server (Port 3000)**
```bash
npm run build
NODE_ENV=production npm start
```
Serves API routes under `/api/*` and the built SPA from `dist/` on `0.0.0.0:${PORT:-3000}`.

**Option B — Vercel**
Configured via [`vercel.json`](./vercel.json) and [`api/index.ts`](./api/index.ts):
- Builds `dist/` via Vite and routes `/api/*` to the serverless Express handler (`maxDuration: 30`).
- Configure server-side secrets (`GEMINI_API_KEY`, and optional `URLHAUS_AUTH_KEY`, `GOOGLE_SAFE_BROWSING_API_KEY`, `UPSTASH_REDIS_REST_*`, `ALLOWED_ORIGINS`) in your Vercel project settings.

---

## API Endpoints

Implemented in [`server/app.ts`](./server/app.ts):

- `GET /api/health` — API health, non-secret capability flags, and rate-limiter/Redis status.
- `POST /api/check` — Auto-classifies `{ content, language }` and runs the URL or text pipeline.
- `POST /api/check-url` — Analyzes `{ url, language }` using structural checks, DNS, threat intel, and optional Gemini explanation.
- `POST /api/check-message` — Analyzes `{ content, subType, language, senderInfo }` for SMS, WhatsApp, Telegram, or email.
- `POST /api/check-opportunity` — Analyzes `{ content, subType, language, senderInfo }` for jobs, freelance gigs, scholarships, investments, or payment requests.
- `POST /api/generate-advice` — Returns tailored practical safety and recovery steps for `{ status, inputType, indicators, language, affectedScenario }`.

---

## Security & Limitations

- **No destination crawling:** Submitted links are never visited or rendered.
- **No guarantees:** `NO KNOWN THREAT` does not guarantee a link or sender is legitimate; newly created or private scams may not appear in threat databases yet.
- **Not legal, financial, or law-enforcement advice:** LetCheck provides practical safety guidance to support user judgment.
- See [`SECURITY.md`](./SECURITY.md) for full threat model details and limitations.

---

## License

LetCheck source code is licensed under the [MIT License](./LICENSE). Third-party libraries and external threat-intelligence services remain subject to their respective licenses and terms.
