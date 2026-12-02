# LetCheck — Kiroween 2026 Submission & Compliance Checklist

## 1. Mandatory Stage One & Official Rules Checklist

| # | Requirement | Status | Notes / Verification |
|---|---|---|---|
| 1 | Working software application built using Kiro | **NEEDS MANUAL VERIFICATION** | App runs on Node 22 / Vite / Express. `.kiro/` artifacts are present; owner must confirm Kiro IDE usage during submission period. |
| 2 | Fits one of the four official categories | **READY (FRANKENSTEIN)** | Combines deterministic rules, threat-intel/DNS APIs, Google Gemini AI, and bilingual React UI. |
| 3 | Functions consistently on intended platform | **PASS (LOCAL)** / **NEEDS MANUAL VERIFICATION (DEPLOYED)** | Verified locally on port `3000`; live deployed URL must be verified with `npm run verify:prod`. |
| 4 | Newly created during Oct 30 – Dec 4, 2026 | **NEEDS MANUAL VERIFICATION** | GitHub shows `Duba92/letheck` created `2026-12-02` and `Duba92/letch` created `2026-12-01` (both inside Oct 30–Dec 4, 2026); local sandbox lacks `.git`, so original authorship dates require owner confirmation. |
| 5 | Pre-existing code/work disclosed | **READY (NEEDS OWNER VERIFICATION)** | Migration from `Duba92/letch` to `Duba92/letheck` is documented in `docs/PRE_EXISTING_WORK_DISCLOSURE.md`; owner must confirm if any prior pre-Oct 30 work exists. |
| 6 | Third-party integrations comply with licenses/terms | **READY** | Documented in Section 2 below; owner must comply with Google Gemini, URLhaus, and feed terms on deployed host. |
| 7 | Functional application URL provided | **NEEDS MANUAL ACTION** | Placeholder `[LIVE_APP_URL_PLACEHOLDER]` in `README.md` and `docs/DEVPOST_SUBMISSION.md`. |
| 8 | Public GitHub repository provided | **READY (SYNC PENDING)** | Public repository `https://github.com/Duba92/letheck` (`main`) is live; push final local corrections before final Devpost submission. |
| 9 | Public repo contains open-source `LICENSE` file | **PASS (NEEDS OWNER CONFIRMATION)** | Root MIT `LICENSE` reads `Copyright (c) 2026 dubadida90@gmail.com`, while project metadata lists `dubadida88@gmail.com`; owner must confirm which email should appear on `LICENSE`. |
| 10 | Root-level `.kiro/` directory present | **PASS** | `.kiro/steering/`, `.kiro/specs/letcheck-core/`, `.kiro/hooks/` present at root. |
| 11 | `.kiro/` NOT excluded by `.gitignore` | **PASS** | `.gitignore` explicitly includes `!.kiro/` and `!.kiro/**`. |
| 12 | All submission materials in English | **PASS** | `README.md`, `SECURITY.md`, `docs/*`, `.kiro/*` are written in English (app itself supports both EN and OM). |
| 13 | Public YouTube demo video under 3 minutes | **NEEDS MANUAL ACTION** | Script ready in `docs/DEMO_SCRIPT.md` (~2m 40s); video must be recorded and uploaded publicly. |
| 14 | Factual explanation of how Kiro was used | **PASS** | Documented transparently in `docs/KIRO_USAGE.md` without fabricated logs. |
| 15 | Free access for judging through judging period | **NEEDS MANUAL ACTION** | Ensure deployed URL requires no login/paywall and has sufficient Gemini quota. |
| 16 | Private security reporting (`SECURITY.md`) | **NEEDS MANUAL ACTION** | Replace `[SECURITY_CONTACT_EMAIL_PLACEHOLDER]` and enable GitHub Private Vulnerability Reporting on `https://github.com/Duba92/letheck/security` (currently not verified enabled). |

---

## 2. Third-Party Integrations & Compliance Audit

| Integration | Purpose | How Used | Env Variable | License / Terms & Limitations |
|---|---|---|---|---|
| **Google Gemini (`@google/genai`)** | Plain-language explanation & tailored recovery advice | Server-side only (`geminiAnalyzer.ts`), bounded 18s budget, Zod schema validation | `GEMINI_API_KEY` | Subject to Google APIs Terms of Service & Gemini API terms. Disabled if key missing; deterministic fallback runs. |
| **OpenPhish Community Feed** | Phishing URL/host lookup | Keyless HTTPS fetch (`openphish.com/feed.txt`) with 15-min memory cache | None | Non-commercial community feed terms. Subject to upstream availability/rate limits. |
| **PhishStats API** | Reported phishing lookup | Keyless HTTPS query (`api.phishstats.info`) | None | Public community API; subject to upstream availability and query rate limits. |
| **Google Public DNS** | Domain resolution & private-IP rebinding check | Keyless DoH (`dns.google/resolve`) | None | Subject to Google Public DNS terms. Never treated as proof of website safety. |
| **URLhaus (abuse.ch)** | Malware URL/host intelligence | Optional HTTPS POST (`urlhaus-api.abuse.ch/v1/`) | `URLHAUS_AUTH_KEY` | Subject to abuse.ch terms; requires `Auth-Key` (returns `401/403` -> `unavailable` if unconfigured). |
| **Google Safe Browsing v4** | URL threat matching | Optional HTTPS POST (`safebrowsing.googleapis.com`) | `GOOGLE_SAFE_BROWSING_API_KEY` | Subject to Google Safe Browsing API terms (non-commercial / quota limits). Skipped when key unset. |
| **Upstash Redis REST** | Distributed sliding-window rate limiting | Optional HTTPS REST Lua `EVAL` (`rateLimit.ts`) | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Subject to Upstash terms. Falls back cleanly to per-instance in-memory store when unset or unreachable. |
| **`tldts` (PSL)** | Domain/subdomain/public-suffix parsing | Local library (`urlAnalyzer.ts`) | None | MIT License; embeds Mozilla Public Suffix List (MPL-2.0). |
| **React / Express / Vite / Tailwind / Zod / Lucide / Motion** | UI, API, bundling, styling, validation, icons | Bundled / Node runtime | None | Permissive open-source licenses (MIT / ISC / Apache-2.0). |
| **Google Fonts** | `Plus Jakarta Sans`, `Public Sans`, `JetBrains Mono` | Stylesheet loaded in `index.html`, allowlisted in CSP | None | Open Font License (OFL). Falls back to system fonts offline. |

---

## 3. Optional Bonus Prize Checklists

> **Honesty Rule**: Do not check or claim eligibility unless every official requirement is genuinely met and verified by the project owner.

### Best Student Project *(Requires Owner Verification)*
- [ ] Confirm entrant meets all official student eligibility rules for Kiroween 2026
- [ ] LinkedIn profile: `[STUDENT_LINKEDIN_URL_PLACEHOLDER]`
- [ ] Student email: `[STUDENT_EMAIL_PLACEHOLDER]`
- [ ] Academic year: `[ACADEMIC_YEAR_PLACEHOLDER]`
- [ ] Degree program: `[DEGREE_PROGRAM_PLACEHOLDER]`
- [ ] Institution name: `[INSTITUTION_NAME_PLACEHOLDER]`
- [ ] Proof of enrollment ready if requested by organizers

### Best Startup Project *(Requires Owner Verification)*
- [ ] Confirm entrant is a genuine startup founder meeting official startup criteria
- [ ] LinkedIn profile: `[FOUNDER_LINKEDIN_URL_PLACEHOLDER]`
- [ ] Startup website: `[STARTUP_WEBSITE_URL_PLACEHOLDER]`
- [ ] Founder confirmation completed on Devpost form

### Social Blitz *(Optional — Must Follow Exact Rule)*
- [ ] Publish public social post starting with `#KiroweenHackathon26`
- [ ] Post explains favorite thing about Kiro and how it changed development approach
- [ ] Draft template (customize with your genuine experience before posting):
  > `#KiroweenHackathon26 Building LetCheck with Kiro steering docs and spec files kept our security boundaries strict—no crawled links, server-only Gemini keys, and honest risk verdicts—while iterating fast on bilingual scam detection.`
- [ ] Public post URL: `[SOCIAL_POST_URL_PLACEHOLDER]`

### Bonus Blog Prize *(Optional — Outline Ready)*
- [ ] Publish blog post during the Submission Period explicitly stating it was written as part of the **Kiroween 2026 Hackathon**
- [ ] Blog URL: `[BLOG_POST_URL_PLACEHOLDER]`
- [ ] **Suggested Blog Outline**:
  1. *Introduction*: Mention Kiroween 2026 Hackathon and why everyday online job/money seekers need LetCheck.
  2. *The Frankenstein Idea*: Combining deterministic rules + live threat feeds + Gemini AI without trusting AI blindly.
  3. *Structuring with Kiro*: Using `.kiro/steering/` security/AI rules, `.kiro/specs/letcheck-core/`, and `.kiro/hooks/` to keep the backend honest.
  4. *Engineering Highlights*: Zero-crawl SSRF protection, DNS vs. threat-feed separation, English & Afaan Oromoo support, and graceful fallbacks.
  5. *Conclusion*: Lessons learned and link to live app & GitHub repo.

### Best Ghost of Kiroween Past
- [ ] **NOT VERIFIED / DO NOT CLAIM** unless you can prove official registration in Kiroween 2025.

### Best Kiro Crew App
- [ ] **NOT ELIGIBLE / DO NOT CLAIM** unless a separate, genuine Kiro Crew application with its own public GitHub repository was built during the Submission Period.

### Best Demo
- [x] Timed script prepared in `docs/DEMO_SCRIPT.md` focusing on live working checks, technical evidence, usability, and real-world impact.
- [ ] Record crisp 1080p screen capture under 3 minutes and upload publicly to YouTube.

---

## 4. Final Verification Status

- Automated local test suite (`npm test`): **43 / 43 PASS**
- TypeScript check (`npm run lint`): **PASS**
- Production Vite build (`npm run build`): **PASS**
- Local dev server (`0.0.0.0:3000`): **PASS**
- Live deployed URL + live `GEMINI_API_KEY` + live Upstash verification: **NEEDS MANUAL VERIFICATION**
