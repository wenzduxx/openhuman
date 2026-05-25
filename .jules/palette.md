## 2024-05-25 - Prevent List Item Focus Obscurement
**Learning:** When adding focus-visible indicators (like `focus-visible:ring-2`) to list items or stacked components with borders, the focus ring of an earlier item can be obscured by the adjacent/next item if they don't have proper stacking contexts.
**Action:** Always include `relative` and `focus-visible:z-10` along with the focus ring classes to ensure the focused element is elevated above adjacent items and the ring is fully visible.
