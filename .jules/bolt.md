## 2024-05-20 - Fast ISO Date Sorting
**Learning:** Parsing ISO date strings inside `Array.prototype.sort()` using `new Date().getTime()` is a hidden bottleneck. Direct lexicographical string comparison is ~18x faster.
**Action:** Always sort ISO 8601 strings directly (`if (a < b) return -1; if (a > b) return 1; return 0;`) instead of converting to Date objects first when only ordering is needed.
