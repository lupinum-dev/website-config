---
"@lupinum/website-config": minor
---

Remove options that no site uses: `stylesheet`, `rules` and `testInclude` of `lupinumVite`, `ignores` of `lupinumTemplateLint`, and the export `shadcnRules`.

`lupinumVite()` returns a plain object, so a site can change a value there, for example `config.lint.rules['no-console'] = 'off'`. For more ignored paths in ESLint, pass `{ ignores: ['legacy/**'] }` after the options of `lupinumTemplateLint`.
