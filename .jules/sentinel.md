## 2024-05-24 - API Request Logging Token Leak
**Vulnerability:** Raw API requests, including headers with bearer tokens and request bodies, were being logged to `console.log` in `apiClient.ts` without sanitization. This could leak session tokens and sensitive user data (like passwords in auth requests) to the browser/desktop console.
**Learning:** Even internal API client request wrappers must sanitize data before logging, as tokens appended within the `buildHeaders` function are fully formed and logged just before the `fetch` call.
**Prevention:** Always use the `sanitizeForLogging` utility from `app/src/utils/sanitize.ts` on any request/response objects being printed to the console or other loggers.
