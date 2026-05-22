## 2024-05-18 - Anti-accessibility classes

**Learning:** Found multiple instances of `focus:outline-none focus:ring-0 focus:border-inherit` being used on interactive elements, which completely removes the focus indicator for keyboard users.
**Action:** Replace these anti-accessibility classes with the standardized `focus-visible:ring-2 focus-visible:ring-primary-500/40 focus:outline-none` classes to ensure keyboard navigation is visible and accessible.
