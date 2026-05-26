## 2026-05-25 - Raw Logging of API Request Headers Leaks Tokens to Console
**Vulnerability:** The API client used a raw `console.log` on request options, directly exposing the `Authorization: Bearer <token>` header (as well as potentially sensitive body payloads) to the console log.
**Learning:** Logging request arguments blindly is dangerous because headers and payloads often contain credentials or PII.
**Prevention:** Always use `sanitizeForLogging()` from `app/src/utils/sanitize.ts` to redact sensitive fields before outputting to the console, and use `console.debug` for request logs so they are not emitted by default.
