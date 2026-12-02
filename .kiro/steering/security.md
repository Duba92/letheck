# LetCheck Security Steering

## Zero-Crawl & SSRF Protection
- Never fetch, crawl, or render submitted target URLs from the backend or frontend.
- Reject or flag non-http(s) schemes (`javascript:`, `data:`, `vbscript:`, `file:`) and block private/loopback/link-local/CGNAT/IPv4-mapped IPv6/DNS-rebinding wildcard hosts (`*.nip.io`, `*.sslip.io`, `*.localtest.me`) via `isPrivateOrInternalHost` before external lookups.
- Flag public DNS answers resolving to private IPs (`DNS_PRIVATE_IP_RESOLUTION`).

## Secrets & Credential Hygiene
- Keep `GEMINI_API_KEY`, `GOOGLE_SAFE_BROWSING_API_KEY`, `URLHAUS_AUTH_KEY`, and `UPSTASH_REDIS_REST_TOKEN` strictly in server-side `process.env`. Never prefix private keys with `VITE_` or reference them in `src/` or `index.html`.
- Redact sensitive patterns (OTP/PIN/password/CVV/seed phrases and 13–19 digit card numbers) before sending text to Gemini (`detectSensitiveCredentialsInSubmission`), and warn users in the UI (`looksLikeSecretInput`).
- Sanitize error logs (`sanitizeErrorText`, `redactUpstashSecrets`) so API keys and tokens never leak in logs or API responses.

## HTTP, CORS & Rate Limiting
- Enforce restrictive `Content-Security-Policy` (`script-src 'self'`, `script-src-attr 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, and `Cache-Control: no-store`.
- Enforce strict `ALLOWED_ORIGINS` origin-only CORS validation (`normalizeAllowedOrigin`).
- Use proxy-safe rightmost IP extraction (`resolveTrustProxySetting`, `extractClientIp`) with sliding-window rate limiting (`30 req / 60s`), degrading cleanly from Upstash Redis to in-memory fallback on connection or authentication errors.
- Strip ASCII control characters and bound request payloads (`32kb` JSON limit, `2048` chars for URLs, `8000` chars for text).
