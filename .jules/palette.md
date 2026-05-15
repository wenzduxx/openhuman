## 2025-01-20 - Palette Journal Initialized
**Learning:** Initializing journal for critical UX/a11y learnings in the OpenHuman project.
**Action:** Use this file to record important UX patterns and accessibility insights discovered during development.

## 2025-01-20 - Icon-Only Clear Search Button Accessibility
**Learning:** Found an icon-only "Clear search" button (`<button>...<svg>...</svg></button>`) in `SkillSearchBar.tsx` missing an `aria-label`. Without an `aria-label`, screen readers may announce just "button" or the generic shape, confusing visually impaired users on what the button clears.
**Action:** Always ensure any icon-only button used for common actions like "Clear", "Close", or "Dismiss" has an explicit, descriptive `aria-label` (e.g., `aria-label="Clear search"`). Next time I see a search bar component, I will immediately check its clear functionality for proper labeling.
