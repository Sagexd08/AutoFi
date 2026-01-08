## 2024-05-23 - Zustand Re-render Optimization
**Learning:** Destructuring the entire state from `useStore()` (e.g., `const { automations } = useStore()`) subscribes the component to *every* state change in the store, causing unnecessary re-renders.
**Action:** Always use granular selectors (e.g., `useStore(state => state.automations)`) or `useShallow` (e.g., `useStore(useShallow(state => ({ ... })))`) to subscribe only to relevant state changes.
