---
"@lupinum/website-config": patch
---

Fix the supported Node.js versions: 22.18 or later, 24.11 or later, or 26.

The package allowed older versions, but `vite-plus` does not support them.
