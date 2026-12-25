---
"@lupinum/website-config": minor
---

Change the formatter and linter to skip `.claude/**`.

Local agent settings and worktrees no longer fail `vp check`. A site can delete `ignore: [".claude/**"]` from its `vite.config.ts`.
