## 2024-05-23 - ISO 8601 Date String Sorting Optimization
**Learning:** Parsing ISO 8601 date strings into JavaScript `Date` objects inside array sort comparators (`new Date(str).getTime()`) introduces unnecessary overhead, especially for long lists or frequent renders (like the Conversations list). ISO 8601 dates are lexicographically sortable by design.
**Action:** When sorting arrays by ISO 8601 date strings, always use direct string comparison (e.g., `if (a < b) return -1; if (a > b) return 1; return 0;`) instead of instantiating `Date` objects.
