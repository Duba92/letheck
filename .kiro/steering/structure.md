# LetCheck Structure & Coding Conventions

## Directory Layout
- `src/`: React frontend SPA (`App.tsx`, `components/`, `data/`, `i18n/`, `types/`)
- `server/`: Express backend (`app.ts`, `middleware/rateLimit.ts`, `services/`)
- `api/`: Vercel serverless entrypoint (`index.ts`)
- `tests/`: Automated unit, integration, security, and benchmark suite (`letcheck.test.ts`)
- `scripts/`: Live deployment verification (`verify-production.ts`)
- `docs/`: Architecture documentation (`ARCHITECTURE.md`), testing guide (`TESTING.md`), and UI screenshots (`screenshots/`)

## Coding Standards
- **TypeScript**: Use strict TypeScript with explicit shared types in `src/types/letcheck.ts`. Avoid `any` where typed interfaces or Zod schemas apply.
- **Validation**: Validate all HTTP request payloads and Gemini JSON outputs with Zod schemas.
- **Bilingual Parity**: Every user-facing string, classification label, subtype label, example scenario, and backend finding/advice message must support both English (`en`) and Afaan Oromoo (`om`).
- **UI Consistency**: Preserve the high-contrast dark navy header/hero (`#081121`–`#0F1F3A`) paired with light report cards, responsive grids (`grid-cols-1 sm:grid-cols-2` / `md:grid-cols-2`), accessible ARIA attributes (`role="alert"`, `role="tablist"`, `aria-live="polite"`), and `>= 40px` touch targets.
- **Testing**: Keep all automated tests deterministic and runnable via `npm test` (`tsx --test tests/*.test.ts`) without requiring live external network calls.
