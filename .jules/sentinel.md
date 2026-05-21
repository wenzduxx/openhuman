## 2024-05-20 - Sensitive Data Exposure in API Client Logs
**Vulnerability:** The API client logged full request payloads, including URLs, headers (with Authentication tokens), and bodies directly to the console in plain text.
**Learning:** Development logging can inadvertently expose sensitive authorization tokens if request objects are not explicitly sanitized. This was discovered in `app/src/services/apiClient.ts`.
**Prevention:** Always use the `sanitizeForLogging` utility from `app/src/utils/sanitize.ts` to wrap any logged objects that might contain sensitive data like authorization headers or API keys.
