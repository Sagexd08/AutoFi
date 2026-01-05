## 2026-01-05 - Zustand Store Oversubscription
**Learning:** Several key dashboard components were destructing from `useStore()` (e.g., `const { wallet } = useStore()`), causing them to re-render on *any* store update, not just the slices they used.
**Action:** Always use granular selectors (e.g., `useStore(state => state.wallet.balance)`) to prevent unnecessary re-renders, especially for components that only need a small piece of a rapidly changing state (like wallet tokens/balance).
