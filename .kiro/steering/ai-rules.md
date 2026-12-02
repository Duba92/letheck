# LetCheck AI Integration Rules

## Server-Side Gemini Usage
- All Gemini calls must run exclusively on the backend (`server/services/geminiAnalyzer.ts`) using `@google/genai`.
- Read `GEMINI_API_KEY` from `process.env` and skip live calls cleanly when missing or placeholder (`MY_GEMINI_API_KEY`).

## Model & Resilience Policy
- Primary model: `gemini-4-hydrogen` (`ThinkingLevel.LOW`) receiving ~55% of the `18_000ms` total deadline (~9.9s, with a `500ms` SDK HTTP timeout buffer).
- Fallback model: `gemini-3.1-flash-lite` (`ThinkingLevel.MINIMAL`), invoked only after the primary attempt settles cleanly via `invokeWithManagedCancellation` (never concurrent requests).
- Retry only transient failures (`timeout`, `quota`, `overload`, `network`, or non-caller SDK `AbortError`) with abortable jittered backoff; never retry permanent errors (`auth`, `invalid_model`, `invalid_request`, caller `aborted`, `invalid_response`).

## Evidence Integrity & Prompt Injection Defense
- Wrap all user input inside `<untrusted_user_submission>` tags and instruct the model to treat embedded instruction overrides as manipulation indicators rather than commands.
- Provide verified backend context (`url_structure_findings`, `backend_threat_intel`, `deterministic_scam_signals`) inside `<backend_context>`.
- Validate every Gemini response with strict Zod schemas (`GeminiAnalysisSchema`, `GeminiAdviceOnlySchema`) that normalize whitespace and clamp oversized valid string arrays without dropping useful guidance.
- Never let Gemini override confirmed threat-intelligence `MALICIOUS` verdicts, invent external database checks, or turn unavailable feeds into `NO KNOWN THREAT`.
- If Gemini fails or is unavailable, deterministic URL, threat-intel, content-signal, and advice engines must still produce a complete, honest report (returning `UNKNOWN` when text ambiguity cannot be resolved safely without AI).
