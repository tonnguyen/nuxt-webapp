import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'fs'
import { resolve } from 'path'

describe('Tailwind CSS Configuration', () => {
  const projectRoot = process.cwd()

  describe('Dependencies', () => {
    it('should have @nuxtjs/tailwindcss in devDependencies', () => {
      const packageJson = JSON.parse(
        readFileSync(resolve(projectRoot, 'package.json'), 'utf-8')
      )

      expect(packageJson.devDependencies).toHaveProperty('@nuxtjs/tailwindcss')
      expect(packageJson.devDependencies['@nuxtjs/tailwindcss']).toBeTruthy()
    })
  })

  describe('Configuration Files', () => {
    it('should have tailwind.config.ts file', () => {
      const tailwindConfigPath = resolve(projectRoot, 'tailwind.config.ts')
      expect(existsSync(tailwindConfigPath)).toBe(true)
    })

    it('should have valid tailwind.config.ts content', () => {
      const tailwindConfigPath = resolve(projectRoot, 'tailwind.config.ts')
      const content = readFileSync(tailwindConfigPath, 'utf-8')

      expect(content).toContain('content:')
      expect(content).toContain('theme:')
      expect(content).toContain('plugins:')
      expect(content).toContain('./components/**/*.{js,vue,ts}')
      expect(content).toContain('./layouts/**/*.vue')
      expect(content).toContain('./pages/**/*.vue')
    })

    it('should have main.css file with Tailwind directives', () => {
      const mainCssPath = resolve(projectRoot, 'assets/css/main.css')
      expect(existsSync(mainCssPath)).toBe(true)

      const content = readFileSync(mainCssPath, 'utf-8')

      expect(content).toContain('@tailwind base;')
      expect(content).toContain('@tailwind components;')
      expect(content).toContain('@tailwind utilities;')
    })
  })

  describe('Nuxt Configuration', () => {
    it('should include @nuxt/ui which provides Tailwind CSS', () => {
      const nuxtConfigPath = resolve(projectRoot, 'nuxt.config.ts')
      const content = readFileSync(nuxtConfigPath, 'utf-8')

      expect(content).toContain('@nuxt/ui')
    })
  })

  describe('Tailwind CSS Integration', () => {
    it('should have proper content paths for Tailwind', () => {
      const tailwindConfigPath = resolve(projectRoot, 'tailwind.config.ts')
      const content = readFileSync(tailwindConfigPath, 'utf-8')

      // Verify all important paths are included
      const requiredPaths = [
        './components/**/*.{js,vue,ts}',
        './layouts/**/*.vue',
        './pages/**/*.vue',
        './plugins/**/*.{js,ts}',
        './app.vue',
        './error.vue',
      ]

      requiredPaths.forEach(path => {
        expect(content).toContain(path)
      })
    })

    it('should have theme configuration', () => {
      const tailwindConfigPath = resolve(projectRoot, 'tailwind.config.ts')
      const content = readFileSync(tailwindConfigPath, 'utf-8')

      expect(content).toContain('theme:')
      expect(content).toContain('extend:')
    })
  })
})
