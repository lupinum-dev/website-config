import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { ESLint } from 'eslint'
import { describe, expect, it } from 'vitest'
import { lupinumTemplateLint } from '../src/eslint.js'
import { lupinumVite } from '../src/index.js'

const fixtures = fileURLToPath(new URL('./fixtures/', import.meta.url))

async function lint(shadcn?: 'error' | 'warn' | 'off') {
  const eslint = new ESLint({ cwd: fixtures, overrideConfigFile: true, overrideConfig: lupinumTemplateLint({ shadcn }) })
  const [result] = await eslint.lintFiles(['Broken.vue'])
  return Object.fromEntries(result!.messages.map(m => [m.ruleId, m.severity]))
}

// A plugin or parser upgrade that breaks the wiring would silently stop all template checks.
describe('lupinumTemplateLint', () => {
  it.each([
    ['error', 2],
    ['warn', 1],
    ['off', undefined],
  ] as const)('reports template mistakes; shadcn rules at %s', async (level, severity) => {
    const rules = await lint(level)
    expect(rules['vue/require-v-for-key']).toBe(2)
    expect(rules['vuejs-accessibility/alt-text']).toBe(2)
    expect(rules['shadcn/no-raw-colors']).toBe(severity)
  })
})

describe('lupinumVite', () => {
  it('keeps defaults when a site adds ignores and rules', () => {
    const config = lupinumVite({ ignore: ['legacy/**'], rules: { 'no-console': 'off' } })
    expect(config.fmt.ignorePatterns).toEqual(expect.arrayContaining(['content/**', '.nuxt/**', 'legacy/**']))
    expect(config.lint.ignorePatterns).toEqual(expect.arrayContaining(['.nuxt/**', 'legacy/**']))
    expect(config.lint.rules).toEqual({ 'eqeqeq': 'error', 'no-console': 'off' })
  })

  // Vite+ skips a renamed option without an error in our types, so the real tool reads the config of a small site.
  it.each([
    ['lint', 'eslint(eqeqeq)', ['public/generated.ts']],
    ['fmt --check', 'app/unformatted.ts', ['content/page.md', '.claude/settings.json']],
  ])('works in the real tool: vp %s', (command, reported, ignored) => {
    const vp = fileURLToPath(new URL('../node_modules/.bin/vp', import.meta.url))
    const run = spawnSync(vp, command.split(' '), { cwd: `${fixtures}site`, encoding: 'utf8' })
    expect(run.status).not.toBe(0)
    expect(run.stdout + run.stderr).toContain(reported)
    for (const file of ignored) expect(run.stdout + run.stderr).not.toContain(file)
  }, 60_000)
})
