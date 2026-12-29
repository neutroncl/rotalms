---
description: Implement a Figma frame into Next.js (tokens, SVGs, component)
argument-hint: <figma-url> [target-path]
---

Implement the Figma selection at `$1` as a Next.js component (default output: `${2:-src/components/figma}`).

1. Call the `figma` MCP tools to inspect layout, Auto Layout, text, and variables for `$1`.
2. Export any icons/SVGs referenced by the frame into `public/icons/` (deduplicated).
3. Map Figma colors, spacing, and typography to existing CSS variables or Tailwind tokens in the repo; ask only if an ambiguity blocks rendering.
4. Reuse existing UI primitives where they match; keep Server/Client Component boundaries explicit.
5. Run typecheck and lint (or report exact failures) before summarizing changes.