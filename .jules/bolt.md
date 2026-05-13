## 2026-05-13 - AgentMessageBubble performance
**Learning:** Wrapping text bubbles and markdown rendering components in React.memo is crucial when list items are rendered, because updating a parent component can lead to expensive and unnecessary re-renders of list items with unchanged props.
**Action:** Next time I modify chat components or components rendered inside lists, look for opportunities to apply `React.memo` to skip rendering when props don't change.
