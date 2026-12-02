# LetCheck Product Steering

## Product Identity
- **Name**: LetCheck
- **Tagline**: Check Before You Trust.
- **Core Purpose**: An AI-assisted online safety checking and practical advice platform for everyday users.

## Target Audience
- People with limited cybersecurity experience
- Online money seekers evaluating earning platforms and investment offers
- Job seekers and freelancers evaluating remote work, client gigs, and onboarding requests
- Users who received suspicious payment requests, SMS/WhatsApp/Telegram messages, emails, or unfamiliar links

## Product Scope & Boundaries
- Users submit suspicious URLs, messages, emails, job offers, freelance gigs, scholarships, investment pitches, or payment requests through a single universal input workbench (`CheckerForm`).
- LetCheck supports two languages: English (`en`) and Afaan Oromoo (`om`).
- LetCheck is strictly a practical checking and advice platform. Do NOT add educational courses, lessons, quizzes, academies, or gamified learning modules.
- The **Be Know** page (`BeKnowPage`) exists strictly for product transparency: explaining how LetCheck checks links/messages, what the four risk levels mean, and how privacy is protected.

## Risk Classification Model
Every check produces one of four deterministic, evidence-bounded classifications:
1. `MALICIOUS` (`CRITICAL`): Confirmed match from trusted threat-intelligence feeds.
2. `SUSPICIOUS` (`HIGH` or `MEDIUM`): Heuristic, structural, or deterministic scam indicators detected.
3. `NO KNOWN THREAT` (`LOW`): Completed checks found no listed threat or strong red flags; always framed as **not a guarantee of safety**.
4. `UNKNOWN` (`UNKNOWN`): Insufficient evidence, invalid/reserved URL, or unavailable required external verification/AI services.
