
## 2024-05-22 - Standardize Settings Keyboard Accessibility Focus States
**Learning:** Found an accessibility issue pattern specific to this app's components, where `SettingsMenuItem` used `focus:ring-0 focus:border-inherit`, which hid keyboard focus indicators on interactive elements. This is a critical accessibility failure that prevents keyboard users from seeing where they are navigating.
**Action:** Always replace `focus:ring-0` on buttons/links with the standard `focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40` classes across settings components, ensuring `focus-visible:z-10` is applied when necessary for overlapping borders.
