## 2024-05-23 - [Frontend State Management Optimization]
**Learning:** Zustand's `useStore()` hook returns the entire state object by default. Using it without selectors (e.g., `const { automations } = useStore()`) causes components to re-render on *any* state change, even unrelated ones like wallet balance updates.
**Action:** Always use `useShallow` or granular selectors when consuming Zustand state to prevent unnecessary re-renders. Example: `const { automations } = useStore(useShallow(state => ({ automations: state.automations })))`.
