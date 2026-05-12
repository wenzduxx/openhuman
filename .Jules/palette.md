## 2025-02-27 - Search Bar Icon-Only Buttons Often Lack Context
**Learning:** The 'Clear search' icon-only button inside the `SkillSearchBar` input field was missing an ARIA label. This highlighted a common pattern where inline action buttons within inputs (like 'Clear' or 'Search' icons) are frequently overlooked for accessibility attributes.
**Action:** When working on input fields or search bars, ensure any nested interactive icons (like X icons to clear input) have explicit `aria-label`s since they lack visual text and can be confusing for screen reader users.
