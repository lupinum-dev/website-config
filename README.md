<h1 align="center">Website config</h1>
<p align="center">Shared Vite+ and template ESLint configuration for Lupinum Nuxt websites.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@lupinum/website-config"><img alt="npm" src="https://img.shields.io/npm/v/@lupinum/website-config"></a>
  <a href="https://github.com/lupinum-dev/website-config/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/lupinum-dev/website-config/actions/workflows/ci.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-blue.svg"></a>
  <a href="https://discord.lupinum.com"><img alt="Discord" src="https://img.shields.io/badge/Discord-join%20the%20chat-5865F2?logo=discord&logoColor=white"></a>
</p>

## Why use Website config?

One place for the lint and format settings of every Lupinum Nuxt website. Sites import two functions instead of copying config files, and Renovate rolls out every change as a normal dependency update.

Oxlint and oxfmt (through [Vite+](https://viteplus.dev)) check script code and format everything. ESLint checks only Vue `<template>` blocks, because oxlint cannot read them yet. The rules come from the Lupinum website handbook (standard F-07).

## Requirements

- Node.js 22.18 or later, Node.js 24.11 or later, or Node.js 26. `vite-plus` needs these versions.

## Installation

```bash
pnpm add -D @lupinum/website-config vite-plus eslint
```

The package brings the ESLint plugins (`eslint-plugin-vue`, `eslint-plugin-vuejs-accessibility`, `typescript-eslint`, `@shadcn/lint`) at versions tested together. Do not add them to the site yourself.

## Vite+: format, lint, test

```ts
// vite.config.ts
import { defineConfig } from 'vite-plus'
import { lupinumVite } from '@lupinum/website-config'

export default defineConfig(lupinumVite())
```

This sets up:

- **oxfmt** for code, Vue files and CSS, with Tailwind class sorting. `content/**` is never formatted, because oxfmt would rewrite MDC components.
- **oxlint** for script code with the `vue`, `import`, `typescript`, `unicorn` and `oxc` plugins: correctness as errors, suspicious code as warnings, and type-aware rules in `.ts` files. Type errors are left to `nuxt typecheck`, because oxlint's type checker cannot resolve `.vue` imports.
- **Vitest** for `app/**/*.test.ts` and `server/**/*.test.ts`.

The formatter and the linter always skip `.nuxt/`, `.output/`, `.data/`, `.ginko/`, `.claude/` and `public/`.

Class sorting reads the Tailwind theme from `app/assets/css/main.css`.

There is one option, for more paths that the formatter and the linter skip:

```ts
export default defineConfig(lupinumVite({ ignore: ['research/**'] }))
```

The function returns a plain object. A site with another need changes a value there:

```ts
const config = lupinumVite()
config.lint.rules['no-console'] = 'off'

export default defineConfig(config)
```

## ESLint: Vue templates only

ESLint checks Vue rules (`:key` in `v-for`, `v-if` with `v-for`, `v-html`), accessibility (`alt`, labels, keyboard handlers) and the [shadcn design-system rules](https://github.com/shadcn-ui/lint) (no raw colors, arbitrary values, unknown classes, inline styles or restyled components).

Two design-system rules, `no-restyle` and `require-static-classes`, know a component only through an `import` in the same file. They do not report components that Nuxt imports automatically, such as `<UiButton class="p-4">`. The other rules check those too.

```js
// eslint.config.js
import { lupinumTemplateLint } from '@lupinum/website-config/eslint'

export default lupinumTemplateLint()
```

Run it on templates only: `eslint --max-warnings=0 "app/**/*.vue"`.

| Option | Default | Use |
| --- | --- | --- |
| `shadcn` | `'error'` | Severity of the design-system rules. An existing site starts with `'warn'`, without `--max-warnings=0` in its lint command (that flag makes every warning fail), and tightens later. |

Flat-config objects after the options are appended and win over the defaults. An object with only `ignores` skips more paths:

```js
export default lupinumTemplateLint({}, { files: ['app/components/legacy/**'], rules: { 'shadcn/no-arbitrary-values': 'off' } })
```

## Scripts

`nuxt typecheck` needs two more packages. Stay below TypeScript 6.1: neither the template lint nor `vue-tsc` works with TypeScript 7.

```bash
pnpm add -D "typescript@<6.1" vue-tsc
```

```json
{
  "lint:vue": "eslint --max-warnings=0 \"app/**/*.vue\"",
  "typecheck": "nuxt typecheck",
  "verify": "vp check && vp run lint:vue && vp run typecheck && vp test run --passWithNoTests && vp run generate"
}
```

Run them with `pnpm`, for example `pnpm verify`. In a new site, run `pnpm exec vp check --fix` once first: it formats the files that Nuxt created. Do the same after an update of `vite-plus`, because a new formatter version can format some files differently.

Start Nuxt with `pnpm dev`, never `vp dev`: the built-in command starts plain Vite. Nuxt does not read `vite.config.ts`; only Vite+ does.

## Contributing

Read [CONTRIBUTING.md](.github/CONTRIBUTING.md). Run `pnpm verify` before you open a pull request.

## Support and security

Ask questions in the [Lupinum OSS Discord](https://discord.lupinum.com). Report vulnerabilities privately as described in [SECURITY.md](.github/SECURITY.md).

## License

[MIT](LICENSE) © Lupinum OG.
