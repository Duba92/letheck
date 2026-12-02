# LetCheck — Kiroween 2026 Demo Video Script (~2m 40s)

- **Target Duration**: 2 minutes 40 seconds (strictly under the 3:00 maximum limit)
- **Language**: English
- **Format**: Live screen recording of LetCheck running in the browser + brief editor view of `.kiro/` and terminal test run (no static-only slideshow)

---

## Scene 1: The Problem & Who LetCheck Helps (0:00 – 0:25 | ~25s)

**On Screen**:
- Start on the live LetCheck home page (`http://localhost:3000` or deployed URL), showing the clean dark-navy hero (`Not sure it's safe? LetCheck it.`) and the single universal input box.

**Narration**:
> "Every day, people searching for remote jobs, freelance work, or extra income online get targeted by fake onboarding fees, urgent OTP bank texts, and lookalike phishing links. Raw URL scanners miss the social engineering inside a job pitch, and generic AI chatbots can guess or hallucinate safety without checking live security feeds. LetCheck solves this in one place—built for everyday users with zero cybersecurity background."

---

## Scene 2: Live Check #1 — Inspecting a Suspicious URL Safely (0:25 – 0:55 | ~30s)

**On Screen**:
1. Click **"See an example"** -> select **"Lookalike PayPal URL"** (`https://paypa1-account-restore.top/login?redirect=https://evil-collect.xyz`).
2. Click **"Check Now"**.
3. Scroll through the resulting `SUSPICIOUS` (`HIGH`) report:
   - Point to **What LetCheck found** (parsed domain structure, OpenPhish/PhishStats/Google DNS checks).
   - Point to **Why it may be dangerous** (brand lookalike `PayPal` via leetspeak `paypa1`, `.top` TLD, external `redirect` parameter).
   - Expand **"Show technical check details"** briefly to show source-by-source timestamps and verdicts.

**Narration**:
> "First, let's check a suspicious PayPal lookalike link. Notice LetCheck never opens or crawls the target website. Using Public Suffix List parsing and live threat-intelligence lookups—including OpenPhish, PhishStats, Google Public DNS, and optional URLhaus and Google Safe Browsing—LetCheck immediately flags the leetspeak domain, high-abuse TLD, and hidden redirect parameter, while clearly separating verified facts from what could not be verified automatically."

---

## Scene 3: Live Check #2 — Checking a Suspicious Remote Job & Bilingual Recovery Advice (0:55 – 1:35 | ~40s)

**On Screen**:
1. Click **"Start New Check"**.
2. Click **"See an example"** -> select **"Fake remote job fee"** (`$45/hour` Remote Data Entry role asking for `$35` USDT TRC20 onboarding fee on Telegram).
3. Click **"Check Now"**.
4. Show the `SUSPICIOUS` (`CRITICAL`/`HIGH`) report:
   - Highlight **Do NOT do this**, **Do this instead** (saving screenshots and transaction IDs before blocking), and **How to double-check it yourself**.
   - Click **"Already clicked, paid, or shared information?"** tab **"I already paid money"** and click **"Tailor steps to my situation"** (showing `/api/generate-advice` updating steps).
   - Toggle language from **EN** to **Or** (Afaan Oromoo) on the top bar or Be Know page, and click **"Be Know"** briefly to show the 4-verdict guide (`MALICIOUS`, `SUSPICIOUS`, `NO KNOWN THREAT`, `UNKNOWN`).

**Narration**:
> "LetCheck isn't just for links. When someone pastes a remote job offer asking for a refundable USDT registration fee on Telegram, LetCheck classifies it automatically, catches the advance-fee and irreversible crypto traps deterministically, and uses Google Gemini on the backend to explain why it's risky in plain language. If someone already paid money or shared an OTP, they get tailored recovery steps—and full support in both English and Afaan Oromoo. On the Be Know page, we also make clear that 'No Known Threat' never guarantees safety."

---

## Scene 4: Frankenstein Architecture & How Kiro Was Used (1:35 – 2:20 | ~45s)

**On Screen**:
1. Briefly show the repository structure in your editor or terminal:
   - Highlight `.kiro/steering/` (`product.md`, `security.md`, `ai-rules.md`), `.kiro/specs/letcheck-core/` (`requirements.md`, `design.md`, `tasks.md`), and `.kiro/hooks/`.
2. Show terminal running `npm test` (42/42 passing tests) and `npm run lint`.

**Narration**:
> "Under the hood, LetCheck is a Frankenstein architecture combining four distinct layers: deterministic URL and scam-pattern rules, live threat intelligence and DNS lookups, server-side Google Gemini interpretation with bounded timeouts and fallback models, and a deterministic risk engine that never lets AI invent evidence or hide feed outages. We organized the project around `.kiro/steering` security and AI guardrails, `.kiro/specs/letcheck-core` requirements and design docs, and Kiro IDE verification hooks, backed by 42 automated unit, security, and fallback tests."

---

## Scene 5: Real-World Impact & Closing (2:20 – 2:40 | ~20s)

**On Screen**:
- Return to the LetCheck Checker view (`Check Before You Trust.`).

**Narration**:
> "By combining deterministic security checks, threat feeds, and plain-language Gemini advice into one free, no-signup tool, LetCheck helps job seekers and everyday internet users pause before they click or pay. Check before you trust—thank you for watching."
