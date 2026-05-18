
## 2024-05-24 - API Client Token Leakage
**Vulnerability:** The `apiClient` was logging outgoing requests, including the full headers object containing plain-text `Authorization` Bearer tokens.
**Learning:** General debug logging of API clients is a common source of credential leakage, especially since the `Authorization` header is often appended dynamically via an interceptor or wrapper.
**Prevention:** Always use a dedicated sanitization function (like `sanitizeForLogging` which scrubs known sensitive keys) before dumping HTTP headers, request bodies, or URLs into standard out or structured logs.
