# @lupinum/website-config

## 0.3.0

### Minor Changes

- [#8](https://github.com/lupinum-dev/website-config/pull/8) [`6d2f63b`](https://github.com/lupinum-dev/website-config/commit/6d2f63b1b72934ae57ed611ce824230cdcd6babf) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change the `vite-plus` peer dependency from exactly 1.0.0 to `^1.5.1`.
  
  Version 1.5.1 fixes a critical security problem in the Vite dev server (GHSA-p4f5-76q4-ffq7). Update `vite-plus` in your site together with this package.

## 0.2.0

### Minor Changes

- [#2](https://github.com/lupinum-dev/website-config/pull/2) [`8b8ba6d`](https://github.com/lupinum-dev/website-config/commit/8b8ba6dedec64894dc08919e8a3c71617f26526d) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Remove the `./agent-docs` export and the packaged `dist/agent/` docs. The README is now the only documentation; it ships in the package as before.

## 0.1.0

Add `lupinumVite()` for Vite+ formatting, linting and tests, and `lupinumTemplateLint()` for Vue template, accessibility and shadcn design-system rules.
