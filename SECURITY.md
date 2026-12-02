# Security Policy — LetCheck

## Reporting a Vulnerability

If you discover a security vulnerability in LetCheck (such as an XSS issue, SSRF bypass, secret exposure, or API validation flaw), please report it privately rather than opening a public GitHub issue with exploit details.

- **Repository**: `https://github.com/Duba92/letheck`
- **Security Contact Email**: `[SECURITY_CONTACT_EMAIL_PLACEHOLDER]` *(Owner must configure a monitored private contact address before public submission)*
- **GitHub Security Advisories**: `[GITHUB_SECURITY_ADVISORIES_URL_PLACEHOLDER]` *(GitHub Private Vulnerability Reporting was not verified as enabled on `https://github.com/Duba92/letheck/security`; enable Private Vulnerability Reporting in repository settings before submission and never post exploit details in public issues)*

When reporting an issue, please include:
1. A clear description of the issue and affected file or endpoint.
2. Steps or a minimal payload to reproduce the behavior.
3. Any suggested mitigation, if known.

### Responsible Disclosure Guidance
- Allow reasonable time for investigation and remediation before public disclosure.
- Do not test rate limiting, denial-of-service, or external third-party APIs against live production deployments without authorization.
- Never submit real passwords, banking credentials, or private personal data during testing.

---

## API Security Architecture

LetCheck implements defense-in-depth protections across the Express API (`server/app.ts`, `server/middleware/rateLimit.ts`) and analysis services:

1. **Server-Side Secret Isolation**:
   - `GEMINI_API_KEY`, `GOOGLE_SAFE_BROWSING_API_KEY`, `URLHAUS_AUTH_KEY`, and `UPSTASH_REDIS_REST_TOKEN` are read strictly from server-side `process.env` and are never embedded in `src/`, `index.html`, or client bundles.
   - Error sanitizers (`sanitizeErrorText`, `redactUpstashSecrets`) strip API keys, Bearer tokens, and Redis URLs from server logs and responses.
2. **Sensitive Input Redaction**:
   - Client-side (`looksLikeSecretInput` in `src/components/CheckerForm.tsx`) warns users before submitting text resembling OTPs, PINs, passwords, CVVs, seed phrases, or 13–19 digit card numbers.
   - Server-side (`detectSensitiveCredentialsInSubmission` in `server/services/contentSignals.ts`) masks detected secret assignments and card-like number sequences before forwarding text to Gemini.
3. **Zero-Crawl Link Analysis & SSRF Blocking**:
   - LetCheck never fetches, opens, or renders user-submitted URLs.
   - `isPrivateOrInternalHost` (`server/services/urlAnalyzer.ts`) blocks loopback, RFC1918 private networks, link-local metadata endpoints (`169.254.169.254`), CGNAT, IPv4-mapped IPv6 addresses (`::ffff:...`), and DNS-rebinding wildcard hosts (`*.nip.io`, `*.sslip.io`, `*.localtest.me`) prior to external lookups.
   - `GoogleDnsProvider` inspects DNS `A` answers and flags resolutions pointing to private/internal IP space (`DNS_PRIVATE_IP_RESOLUTION`).
4. **Input Validation & Payload Limits**:
   - JSON request bodies are capped at `32kb`.
   - ASCII control characters are stripped, and Zod schemas enforce strict string bounds (`url <= 2048`, `content <= 8000`, `senderInfo <= 240`).
5. **Prompt Injection & XSS Defenses**:
   - User submissions are fenced inside `<untrusted_user_submission>` tags in Gemini prompts, and instruction-override phrases trigger `MANIPULATION_ATTEMPT` indicators.
   - HTML/script payloads trigger `SCRIPT_OR_HTML_INJECTION` (`CRITICAL`), while the React UI renders strictly through escaped JSX bindings.
   - Responses enforce restrictive `Content-Security-Policy` (`script-src 'self'`, `script-src-attr 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, and `Cache-Control: no-store`.
6. **CORS & Proxy-Safe Rate Limiting**:
   - Cross-origin requests are restricted via `ALLOWED_ORIGINS` origin-only validation (`normalizeAllowedOrigin`).
   - Sliding-window rate limiting (`30 requests / 60s`) uses rightmost proxy-appended IP extraction (`resolveTrustProxySetting`, `extractClientIp`) and degrades cleanly from Upstash Redis REST to per-instance in-memory limiting on outage or auth error.

---

## Known Application Limitations

- **No Live Page Inspection**: Because LetCheck never crawls target URLs, newly created, private, or dynamically cloaked scam pages not yet listed in external threat feeds cannot be detected by URL alone.
- **`NO KNOWN THREAT` Is Not a Safety Guarantee**: It indicates only that completed checks found no listed threat or strong red flags at that moment.
- **Unverified Organizational Identity**: LetCheck does not verify business registration records, government licenses, or whether a sender genuinely represents a named employer or bank.
- **External Service Dependence**: URL reputation and AI contextual interpretation depend on external feed availability (`OpenPhish`, `PhishStats`, `Google Public DNS`, optional `Google Safe Browsing` and `URLhaus`) and `GEMINI_API_KEY` configuration. When external checks fail or are unconfigured, LetCheck degrades honestly to `UNKNOWN` rather than guessing safety.
- **Ephemeral In-Memory Fallback**: If `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are not configured, rate limiting is per-instance in-memory and resets on server restart or cold starts.
