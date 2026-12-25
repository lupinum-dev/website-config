import type { UserConfig } from 'vite-plus'

export interface LupinumViteOptions {
  /** Extra glob patterns that neither the formatter nor the linter touches. */
  ignore?: string[]
}

/** Build output, served files and local agent files (settings, worktrees) that no tool should read. */
const generated = ['.nuxt/**', '.output/**', '.data/**', '.ginko/**', '.claude/**', 'public/**']

/**
 * The Vite+ settings for a Lupinum Nuxt site: oxfmt, oxlint and Vitest.
 * Nuxt does not read `vite.config.ts`; it builds from `nuxt.config.ts`.
 */
export function lupinumVite(options: LupinumViteOptions = {}) {
  const ignore = [...generated, ...(options.ignore ?? [])]
  // The wide type lets a site change a rule in the returned object.
  const rules: Record<string, 'error' | 'warn' | 'off'> = { 'eqeqeq': 'error', 'no-console': 'warn' }
  return {
    fmt: {
      // oxfmt only understands CommonMark; MDC components in content/ would be rewritten.
      ignorePatterns: ['content/**', ...ignore],
      sortTailwindcss: {
        // The formatter reads the Tailwind theme from here to sort classes.
        stylesheet: 'app/assets/css/main.css',
        functions: ['cn', 'cva'],
      },
    },
    lint: {
      // Oxlint reads only <script> in .vue files; templates go through lupinumTemplateLint.
      plugins: ['eslint', 'typescript', 'unicorn', 'oxc', 'vue', 'import'],
      categories: { correctness: 'error', suspicious: 'warn' },
      rules,
      ignorePatterns: ignore,
      // typeCheck stays off: oxlint's type checker cannot resolve `.vue` imports in `.ts` files
      // (shadcn-vue index.ts barrels). vue-tsc checks all types in `nuxt typecheck`.
      options: { typeAware: true },
    },
    test: {
      include: ['app/**/*.test.ts', 'server/**/*.test.ts'],
      environment: 'node',
    },
  } satisfies UserConfig
}
