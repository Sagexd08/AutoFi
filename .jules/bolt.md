## 2024-05-23 - Build Configuration for Next.js 16
**Learning:** Next.js 16 uses Turbopack by default, which ignores custom Webpack configurations in `next.config.mjs` unless explicitly flagged. Dependencies like `pino` (via `wagmi`) that require `thread-stream` can cause build failures due to missing `tap`/`tape` unless aliased to `false` in Webpack.
**Action:** Always ensure `next build --webpack` is used when custom Webpack aliasing is required, and explicitly alias `tap` and `tape` to `false` in `next.config.mjs` to prevent server-side logging libraries from breaking the build.
