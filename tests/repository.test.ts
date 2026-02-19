import { describe, it, expect } from 'vitest';
import { execSync } from 'node:child_process';

describe('Repository Creation (US-001)', () => {
  it('should have the correct remote origin', () => {
    const remotes = execSync('git remote -v', { encoding: 'utf8' });
    expect(remotes).toContain('origin');
    expect(remotes).toContain('github.com/tonnguyen/nuxt-webapp');
  });

  it('should be on feature/nuxt-app branch', () => {
    const branch = execSync('git branch --show-current', { encoding: 'utf8' });
    expect(branch.trim()).toBe('feature/nuxt-app');
  });

  it('should have a README.md file', () => {
    const { existsSync } = require('node:fs');
    expect(existsSync('README.md')).toBe(true);
  });

  it('should have .gitignore file', () => {
    const { existsSync } = require('node:fs');
    expect(existsSync('.gitignore')).toBe(true);
  });

  it('should have package.json', () => {
    const { existsSync, readFileSync } = require('node:fs');
    expect(existsSync('package.json')).toBe(true);
    const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
    expect(pkg.name).toBe('nuxt-webapp');
  });
});
