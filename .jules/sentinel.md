## 2024-05-27 - Fix API token leakage in request logs
**Vulnerability:** The API client logged the raw request object which included headers containing the authorization bearer token.
**Learning:** Even internal logging mechanisms can unintentionally expose sensitive information like tokens and API keys if the full request object is logged. The utility `sanitizeForLogging` was available but not used.
**Prevention:** Always use `sanitizeForLogging` (from `app/src/utils/sanitize.ts`) when logging network requests or other objects that may contain sensitive user or authentication data.
