## 2025-05-21 - API Client Request Logging
**Vulnerability:** The central `apiClient` was directly logging `headers` and `body` in `console.log('request', ...)`. Since `Authorization` bearer tokens and passwords might be passed through this client, it risks exposing sensitive credentials in dev or prod logs/consoles.
**Learning:** Generic request-logging utilities should ALWAYS sanitize fields that might contain credentials before hitting the console or external loggers.
**Prevention:** Use the `sanitizeForLogging` utility exported from `app/src/utils/sanitize.ts` to redact sensitive headers and payloads before logging them.
