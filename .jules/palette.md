## 2024-05-20 - Avoid focus:ring-0 on Interactive Elements
**Learning:** Found an anti-pattern where `focus:ring-0` was used on `SettingsMenuItem`s and other clickable elements, making them entirely invisible to keyboard navigation. Tabbing through the settings list offered zero visual feedback.
**Action:** When creating or reviewing interactive elements (buttons, custom menus, radio groups), explicitly apply focus rings, especially relying on `focus-visible:` to restrict it to keyboard navigation (e.g. `focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40`).
