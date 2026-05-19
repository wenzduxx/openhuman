## 2024-11-20 - Ensure consistent focus rings on interactive elements
**Learning:** Found several buttons in settings menus overriding focus rings with `focus:ring-0`. Keyboard users lack clear visual feedback.
**Action:** Replace `focus:ring-0` with `focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40` consistently.
