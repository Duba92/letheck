# LetCheck Core Specification — Requirements

## 1. Universal Safety Checking
- **REQ-1.1**: Users shall be able to submit suspicious URLs, SMS/WhatsApp/Telegram/email messages, online job/freelance offers, scholarship/business pitches, investment offers, and payment requests via a single input form (`POST /api/check` or specialized endpoints `/api/check-url`, `/api/check-message`, `/api/check-opportunity`).
- **REQ-1.2**: The system shall automatically classify standalone URLs vs. contextual text submissions and detect embedded or defanged URLs (`hxxps://`, `[.]`) inside messages.
- **REQ-1.3**: LetCheck shall never fetch, crawl, or render submitted target URLs.

## 2. Deterministic URL & Content Analysis
- **REQ-2.1**: URL analysis (`server/services/urlAnalyzer.ts`) shall parse domains via Mozilla Public Suffix List (`tldts`) and flag dangerous schemes (`javascript:`, `data:`, `file:`, `vbscript:`), raw IP URLs, `@` credential tricks, Punycode/IDN homographs, URL shorteners, excessive subdomains, suspicious TLDs, non-standard ports, external redirect parameters, and known brand lookalikes while avoiding false positives on IANA-reserved example domains (`example.com`, `.test`, `.invalid`).
- **REQ-2.2**: SSRF protections (`isPrivateOrInternalHost`) shall reject loopback, RFC1918 private networks, link-local metadata IPs (`169.254.169.254`), CGNAT, IPv4-mapped IPv6 addresses, and DNS-rebinding wildcard hosts (`*.nip.io`, `*.sslip.io`, `*.localtest.me`).
- **REQ-2.3**: Content signal analysis (`server/services/contentSignals.ts`) shall detect credential/OTP/PIN/seed-phrase requests, upfront/advance-fee traps, unrealistic guaranteed returns, fake social/click-task jobs, urgency pressure, irreversible payment methods, sensitive PII requests, prompt injection attempts, and HTML/script injection payloads, without falsely flagging ordinary blessings, greetings, or clean payment receipts.

## 3. Threat Intelligence & DNS Integration
- **REQ-3.1**: `ThreatIntelService` (`server/services/threatIntel.ts`) shall query OpenPhish, PhishStats, and Google Public DNS by default, and include Google Safe Browsing (`GOOGLE_SAFE_BROWSING_API_KEY`) and URLhaus (`URLHAUS_AUTH_KEY`) when configured.
- **REQ-3.2**: DNS resolution (`Google Public DNS Lookup`) shall never be treated as proof that a site is safe or substitute for phishing/malware reputation feeds; `NXDOMAIN`, `NOERROR` empty answers, `SERVFAIL`, and private-IP DNS answers (`DNS_PRIVATE_IP_RESOLUTION`) shall be surfaced accurately.

## 4. Gemini AI Interpretation & Advice
- **REQ-4.1**: `interpretSubmissionWithGemini` and `generateTailoredAdviceWithGemini` (`server/services/geminiAnalyzer.ts`) shall execute server-side only, fence untrusted input inside `<untrusted_user_submission>`, validate JSON outputs with Zod, enforce a bounded total timeout (`18_000ms`), and fall back safely from `gemini-4-hydrogen` to `gemini-3.1-flash-lite` only after clean cancellation.
- **REQ-4.2**: When `GEMINI_API_KEY` is missing or Gemini fails, deterministic URL, threat-intel, content-signal, and practical-advice pipelines shall continue functioning and never fabricate AI analysis or `NO KNOWN THREAT` verdicts for ambiguous text.

## 5. Evidence-Based Risk Verdict & Bilingual UX
- **REQ-5.1**: Every report shall assign one of four classifications (`MALICIOUS`, `SUSPICIOUS`, `NO KNOWN THREAT`, `UNKNOWN`) and explicitly separate `verified_evidence`, `suspicious_indicators`, `unverified_information`, and `sources`.
- **REQ-5.2**: Users shall be able to switch between English (`en`) and Afaan Oromoo (`om`), view tailored recovery steps (`clicked_link`, `paid_money`, `shared_credentials`) via `POST /api/generate-advice`, copy a plain-text report, and inspect the **Be Know** transparency page.

## 6. Security & Operational Controls
- **REQ-6.1**: All responses shall emit restrictive CSP (`script-src 'self'`, `script-src-attr 'none'`, `object-src 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, and `Cache-Control: no-store`.
- **REQ-6.2**: API routes shall enforce input size limits (`32kb` JSON), control-character sanitization, strict `ALLOWED_ORIGINS` CORS validation, and sliding-window per-IP rate limiting (`30 req / 60s`) with Upstash Redis REST support and in-memory fallback.
