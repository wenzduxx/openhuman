const STORAGE_KEY = 'openhuman_device_fingerprint_v1';

/**
 * Stable anonymous id for referral abuse signals (optional body/header on backend).
 */
export function getOrCreateDeviceFingerprint(): string {
  try {
    let v = localStorage.getItem(STORAGE_KEY);
    if (!v) {
      // SECURITY: CWE-338 — Use cryptographically secure random values instead of Math.random
      if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
        v = crypto.randomUUID();
      } else if (typeof crypto !== 'undefined' && 'getRandomValues' in crypto) {
        const bytes = new Uint8Array(6);
        crypto.getRandomValues(bytes);
        v = `fp_${Date.now()}_${Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')}`;
      } else {
        // Fallback for very old/non-secure contexts, though crypto should exist in modern browsers
        v = `fp_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
      }
      localStorage.setItem(STORAGE_KEY, v);
    }
    return v;
  } catch {
    return `fp_ephemeral_${Date.now()}`;
  }
}
