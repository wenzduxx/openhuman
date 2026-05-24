## 2026-05-23 - ISO 8601 Date Sorting Optimization
**Learning:** Parsing ISO 8601 strings into `Date` objects just to call `getTime()` for sorting is computationally expensive and unnecessary. Because ISO 8601 strings are strictly formatted (e.g. YYYY-MM-DDTHH:mm:ss.sssZ), they sort chronologically when compared lexicographically as plain strings.
**Action:** When sorting arrays by ISO 8601 date strings, always use direct lexicographical string comparison (e.g., `if (a < b) return -1; if (a > b) return 1; return 0;`) instead of parsing into Date objects for optimal performance.
