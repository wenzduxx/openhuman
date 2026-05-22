
## 2024-05-22 - Exposed authorization token in API client logs
**Vulnerability:** The API client in `app/src/services/apiClient.ts` was logging raw request headers including the authorization token via `console.log('request', { url, headers, body, method });`.
**Learning:** Hardcoded logs mapping to network requests need sanitization for authorization fields.
**Prevention:** Always use `sanitizeForLogging` from `app/src/utils/sanitize.ts` when logging request details.
