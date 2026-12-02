# LetCheck — Kiroween 2026 Devpost Submission Draft

## Submission Metadata
- **Project Title**: LetCheck — Check Before You Trust
- **Recommended Category**: **FRANKENSTEIN** *(Positioning recommendation only; eligibility and judging outcomes are determined solely by hackathon organizers and judges.)*
- **Short Tagline**: Check suspicious links, online jobs, messages, and payment requests using deterministic rules, live threat intel, and Gemini AI before you trust them.
- **Live Application URL**: `[LIVE_APP_URL_PLACEHOLDER]` *(NEEDS MANUAL VERIFICATION)*
- **Public GitHub Repository**: `https://github.com/Duba92/letheck` *(branch `main`; push final workspace updates before submission)*
- **Demonstration Video (YouTube, < 3 min)**: `[YOUTUBE_DEMO_VIDEO_URL_PLACEHOLDER]` *(NEEDS MANUAL VERIFICATION)*
- **License**: MIT License (`LICENSE`)

---

## 1. The Problem

Everyday internet users—especially people with limited cybersecurity experience who are actively searching for remote work, freelance gigs, scholarships, or online income—are prime targets for digital fraud. Scammers routinely combine lookalike domains, urgent SMS/WhatsApp/Telegram threats, fake "refundable" onboarding or stamp-duty fees, and irreversible crypto/gift-card/mobile-money payment demands.

Existing tools leave users stranded between two extremes:
- **Raw URL scanners** inspect domains in isolation and miss context-heavy job scams, fake payment-release emails, or Afaan Oromoo phishing messages.
- **General AI chatbots** sound confident even when they have not checked live threat databases or DNS records—and can be tricked by prompt injection or hallucinate safety.

---

## 2. Target Audience

LetCheck is built for non-technical users who need fast, honest answers before clicking, replying, or paying:
- **Online income & remote job seekers** checking unfamiliar hiring messages and "registration fee" traps
- **Freelancers** vetting suspicious client offers and payment terms
- **Everyday mobile & banking users** receiving urgent OTP, parcel-clearance, or account-suspension alerts
- **Bilingual communities** in both **English (`EN`)** and **Afaan Oromoo (`Or`)**

---

## 3. Our Solution

LetCheck provides one clean, no-signup checking workbench (`CheckerForm`) paired with a plain-language transparency guide (`Be Know`). Users paste any suspicious link, message, job offer, investment pitch, or payment request, and LetCheck returns:
1. One clear verdict: `MALICIOUS`, `SUSPICIOUS`, `NO KNOWN THREAT`, or `UNKNOWN`.
2. **Verified Evidence** separated from **Suspicious Indicators** and **What Could Not Be Verified Automatically**.
3. **Practical Next Steps** (`Do NOT do this`, `Do this instead`, `How to double-check it yourself`) plus scenario-specific recovery tabs (`I clicked a link`, `I already paid money`, `I shared a password, PIN, or OTP`).

---

## 4. Key Features

- **Universal Auto-Classification**: Automatically routes standalone URLs vs. messages, jobs, freelance offers, investments, scholarships, and payment requests.
- **Zero-Crawl URL & SSRF Inspection**: Parses domains via Mozilla Public Suffix List (`tldts`) and extracts defanged links (`hxxps://`, `[.]`) without ever opening or rendering destination pages, while blocking private/loopback/IPv4-mapped IPv6/DNS-rebinding targets.
- **Bilingual Scam Pattern Engine**: Deterministically flags upfront fees, OTP/PIN/seed-phrase harvesting, guaranteed-return promises, fake click/rating tasks, irreversible payment channels, prompt injection, and HTML/script injection across English and Afaan Oromoo—while avoiding false positives on ordinary blessings or clean receipts.
- **Multi-Source Threat Intelligence & DNS**: Queries OpenPhish, PhishStats, and Google Public DNS by default, plus optional Google Safe Browsing v4 and URLhaus (abuse.ch) when configured—strictly isolating DNS checks from phishing reputation feeds so DNS success never masks feed outages.
- **Resilient Server-Side Gemini Analysis**: Uses `@google/genai` (`gemini-4-hydrogen` primary, `gemini-3.1-flash-lite` fallback) strictly on the backend with Zod schema validation, bounded timeouts, secret redaction, and graceful degradation.
- **Sensitive Input Protection**: Warns users in the browser and masks secrets server-side before AI processing if passwords, PINs, OTPs, or card-like numbers are pasted.

---

## 5. Why "FRANKENSTEIN"? (Innovation & Component Synergy)

LetCheck fits the **Frankenstein** category because it fuses disparate, normally disconnected security and AI disciplines into one unified consumer-protection system where each piece covers the blind spots of the others:
1. **Deterministic Security Rules (`urlAnalyzer.ts`, `contentSignals.ts`)** catch structural tricks (Punycode, `@` credentials, brand lookalikes, defanged URLs) and linguistic scam patterns (advance fees, OTP traps) in milliseconds with zero network dependence.
2. **External Threat Intelligence & DNS (`threatIntel.ts`)** supply real-time ground truth (`OpenPhish`, `PhishStats`, `Google Public DNS`, optional `Google Safe Browsing` & `URLhaus`) that static heuristics cannot know.
3. **Google Gemini AI (`geminiAnalyzer.ts`)** translates raw technical findings and ambiguous human-language pitches into empathetic, plain-language English or Afaan Oromoo guidance—strictly fenced inside `<untrusted_user_submission>` and prohibited from fabricating checks.
4. **Deterministic Risk Arbiter (`riskEngine.ts`)** keeps final classification rule-based and honest: confirmed feed matches yield `MALICIOUS`, outages or unverified text default to `UNKNOWN`, and `NO KNOWN THREAT` always reminds users it is not a guarantee.

---

## 6. Technology Stack & Third-Party Integrations

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS 4, Lucide React, Motion
- **Backend**: Node.js 22, Express 4, Zod 4, `tldts`
- **AI**: Google Gemini API via `@google/genai` (server-side `GEMINI_API_KEY`)
- **Threat Intelligence & DNS**: OpenPhish Community Feed, PhishStats API, Google Public DNS (`dns.google`), optional Google Safe Browsing v4 (`GOOGLE_SAFE_BROWSING_API_KEY`), optional URLhaus (`URLHAUS_AUTH_KEY`)
- **Infrastructure**: Vercel (`vercel.json`, `api/index.ts`), Node.js server (`server.ts`), optional Upstash Redis REST sliding-window rate limiting with in-memory fallback

---

## 7. Implementation & Kiro Workflow

- Structured with `.kiro/steering/` rules (product, technical architecture, code conventions, security, AI rules), `.kiro/specs/letcheck-core/` (`requirements.md`, `design.md`, `tasks.md`), and `.kiro/hooks/` verification hooks.
- Verified with `43` automated unit, security, fallback, rate-limit, and benchmark tests (`tests/letcheck.test.ts`), TypeScript type checking (`npm run lint`), and Vite production bundling (`npm run build`).

---

## 8. Potential Impact & Limitations

- **Impact**: Empowers everyday, non-technical users—including Afaan Oromoo and English speakers—to pause, spot advance-fee and phishing traps, preserve evidence before blocking scammers, and take concrete recovery steps if already affected.
- **Limitations**: LetCheck never crawls target webpages, so brand-new or private scams absent from feeds may not be caught by URL alone. `NO KNOWN THREAT` does not guarantee legitimacy, LetCheck does not verify legal business registrations, and full live operation depends on server-configured `GEMINI_API_KEY` and external feed reachability.
