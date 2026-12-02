# LetCheck Technical Architecture Steering

## Runtime & Stack
- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS 4 (`@tailwindcss/vite`), `lucide-react`, `motion`.
- **Backend**: Node.js 22 (`ESM`), Express 4 (`server/app.ts`), Zod 4 request/response validation.
- **Entry Points**:
  - `server.ts`: Express + Vite middleware dev server (`npm run dev`) and static `dist/` production server (`npm start`) on `0.0.0.0:3000`.
  - `api/index.ts`: Vercel serverless export wrapping `createApp()`.
- **Domain Parsing**: `tldts` (Mozilla Public Suffix List) in `server/services/urlAnalyzer.ts`.
- **AI SDK**: `@google/genai` used strictly on the server in `server/services/geminiAnalyzer.ts`.

## Core Pipeline
1. `classifySubmission` (`server/services/contentClassifier.ts`) routes input as standalone URL (`url`) or contextual text (`text`) with an `InputSubType`.
2. `analyzeUrlStructure` & `extractUrlsFromText` (`server/services/urlAnalyzer.ts`) inspect URLs and refang defanged links (`hxxps://`, `[.]`) without crawling destination pages.
3. `detectDeterministicContentSignals` (`server/services/contentSignals.ts`) scans for advance-fee traps, credential/OTP requests, irreversible payment methods, unrealistic promises, prompt injection, and script/HTML injection, while redacting detected secrets before AI calls.
4. `ThreatIntelService` (`server/services/threatIntel.ts`) queries OpenPhish, PhishStats, and Google Public DNS by default, plus Google Safe Browsing and URLhaus when their respective API keys are configured.
5. `interpretSubmissionWithGemini` (`server/services/geminiAnalyzer.ts`) interprets sanitized input + verified backend context into structured JSON.
6. `evaluateRisk` (`server/services/riskEngine.ts`) deterministically computes the final verdict (`MALICIOUS`, `SUSPICIOUS`, `NO KNOWN THREAT`, `UNKNOWN`) and separates verified evidence, suspicious indicators, and unverified gaps.
7. `buildPracticalAdvice` (`server/services/adviceEngine.ts`) merges tailored AI advice with deterministic safety and recovery steps.
