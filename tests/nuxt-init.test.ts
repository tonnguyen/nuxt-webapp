import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';

describe('Nuxt 3 Project Initialization (US-002)', () => {
  it('should have nuxt.config.ts with proper configuration', () => {
    expect(existsSync('nuxt.config.ts')).toBe(true);
    const config = readFileSync('nuxt.config.ts', 'utf8');
    expect(config).toContain('defineNuxtConfig');
    expect(config).toContain('@nuxt/ui');
    // Tailwind CSS is included via @nuxt/ui module
  });

  it('should have package.json with Nuxt 3 dependencies', () => {
    expect(existsSync('package.json')).toBe(true);
    const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
    expect(pkg.dependencies).toBeDefined();
    expect(pkg.dependencies.nuxt).toBeDefined();
    expect(pkg.dependencies['@nuxt/ui']).toBeDefined();
    expect(pkg.dependencies.vue).toBeDefined();
    expect(pkg.scripts.dev).toBe('nuxt dev');
    expect(pkg.scripts.build).toBe('nuxt build');
  });

  it('should have app.vue as entry point', () => {
    expect(existsSync('app.vue')).toBe(true);
    const app = readFileSync('app.vue', 'utf8');
    expect(app).toContain('<template>');
    expect(app).toContain('NuxtPage');
  });

  it('should have tsconfig.json for TypeScript configuration', () => {
    expect(existsSync('tsconfig.json')).toBe(true);
    const tsconfig = JSON.parse(readFileSync('tsconfig.json', 'utf8'));
    expect(tsconfig.extends).toBe('./.nuxt/tsconfig.json');
  });

  it('should have vitest.config.ts for testing configuration', () => {
    expect(existsSync('vitest.config.ts')).toBe(true);
    const vitestConfig = readFileSync('vitest.config.ts', 'utf8');
    expect(vitestConfig).toContain('vitest/config');
    expect(vitestConfig).toContain('happy-dom');
  });

  it('should have @types/node in devDependencies', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
    expect(pkg.devDependencies).toBeDefined();
    expect(pkg.devDependencies['@types/node']).toBeDefined();
  });

  it('should have .nuxt directory after prepare', () => {
    expect(existsSync('.nuxt')).toBe(true);
    expect(existsSync('.nuxt/tsconfig.json')).toBe(true);
  });
});
