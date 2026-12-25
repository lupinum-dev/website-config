# @lupinum/website-config

## 0.4.0

### Minor Changes

- [#15](https://github.com/lupinum-dev/website-config/pull/15) [`2983cd0`](https://github.com/lupinum-dev/website-config/commit/2983cd07ef91103fe899591fa076b2dc3763281b) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Remove options that no site uses: `stylesheet`, `rules` and `testInclude` of `lupinumVite`, `ignores` of `lupinumTemplateLint`, and the export `shadcnRules`.
  
  `lupinumVite()` returns a plain object, so a site can change a value there, for example `config.lint.rules['no-console'] = 'off'`. For more ignored paths in ESLint, pass `{ ignores: ['legacy/**'] }` after the options of `lupinumTemplateLint`.

- [#13](https://github.com/lupinum-dev/website-config/pull/13) [`2be5a8c`](https://github.com/lupinum-dev/website-config/commit/2be5a8c7d179924a54a44493ce0f0d5495aa661a) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change the formatter and linter to skip `.claude/**`.
  
  Local agent settings and worktrees no longer fail `vp check`. A site can delete `ignore: [".claude/**"]` from its `vite.config.ts`.

### Patch Changes

- [#13](https://github.com/lupinum-dev/website-config/pull/13) [`2be5a8c`](https://github.com/lupinum-dev/website-config/commit/2be5a8c7d179924a54a44493ce0f0d5495aa661a) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix the supported Node.js versions: 22.18 or later, 24.11 or later, or 26.
  
  The package allowed older versions, but `vite-plus` does not support them.

## 0.3.0

### Minor Changes

- [#8](https://github.com/lupinum-dev/website-config/pull/8) [`6d2f63b`](https://github.com/lupinum-dev/website-config/commit/6d2f63b1b72934ae57ed611ce824230cdcd6babf) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change the `vite-plus` peer dependency from exactly 1.0.0 to `^1.5.1`.
  
  Version 1.5.1 fixes a critical security problem in the Vite dev server (GHSA-p4f5-76q4-ffq7). Update `vite-plus` in your site together with this package.

## 0.2.0

### Minor Changes

- [#2](https://github.com/lupinum-dev/website-config/pull/2) [`8b8ba6d`](https://github.com/lupinum-dev/website-config/commit/8b8ba6dedec64894dc08919e8a3c71617f26526d) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Remove the `./agent-docs` export and the packaged `dist/agent/` docs. The README is now the only documentation; it ships in the package as before.

## 0.1.0

Add `lupinumVite()` for Vite+ formatting, linting and tests, and `lupinumTemplateLint()` for Vue template, accessibility and shadcn design-system rules.
