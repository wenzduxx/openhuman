
## 2024-05-23 - Avoid new Date().getTime() in array sorts for ISO 8601 strings
**Learning:** Using `new Date().getTime()` during array sorting of ISO 8601 formatted date strings is a significant and unnecessary performance bottleneck. Because `sort()` triggers the comparator function repeatedly, parsing a Date object each time incurs high CPU overhead. The ISO 8601 format (e.g. `YYYY-MM-DDTHH:mm:ssZ`) is specifically designed to allow direct string comparison to accurately evaluate chronological order.
**Action:** When sorting arrays by ISO 8601 string dates, always use direct lexicographical string comparison (`if (a < b) return -1; if (a > b) return 1; return 0;`) instead of parsing dates into timestamps.
