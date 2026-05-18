## 2026-05-18 - Missing ARIA labels on setup modals
**Learning:** Found several icon-only close buttons in various setup modals (VoiceSetupModal, AutocompleteSetupModal, ScreenIntelligenceSetupModal) missing `aria-label` attributes. This is a common pattern for modal components.
**Action:** Added `aria-label="Close"` to these buttons. Always check modal header buttons for proper accessibility labels.
