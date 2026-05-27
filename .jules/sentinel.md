## 2026-05-27 - CWE-338 Replace Math.random with secure crypto RNG
**Vulnerability:** Weak cryptography due to using `Math.random()` for generating identifiers like device fingerprints, account IDs, and toast notifications.
**Learning:** Even though not all IDs strictly require cryptographic security (like Toast IDs), sticking strictly to secure generation prevents false-positives and ensures unguessability. Fallbacks should always ensure no regression when Web Crypto APIs are not present.
**Prevention:** Avoid `Math.random()` entirely for any ID generation; rely on `crypto.randomUUID()` or `crypto.getRandomValues()`, with proper feature detection to prevent exceptions in unsupported environments.
