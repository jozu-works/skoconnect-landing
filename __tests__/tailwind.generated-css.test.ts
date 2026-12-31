// Regression coverage for the tailwindcss v3 -> v4 migration: compiles the
// production PostCSS pipeline (scripts/compile-stylesheet.mjs — the same
// plugins postcss.config.js wires for `next build`) over app/globals.css and
// asserts the generated stylesheet still contains the utility classes this
// app actually uses. If source scanning (@source), legacy theme loading
// (@config), or variant generation breaks, this fails before the site ships
// unstyled.
const { readFileSync } = require('node:fs');
const { execFileSync } = require('node:child_process');
const { join } = require('node:path');

const root = join(__dirname, '..');

describe('generated stylesheet (tailwind v4 migration)', () => {
  let css: string;

  beforeAll(() => {
    // @tailwindcss/postcss is ESM-heavy; compile in a real node process so the
    // jest CJS registry never has to load it. jsdom env is fine (DOM-free).
    css = execFileSync('node', [join(root, 'scripts/compile-stylesheet.mjs')], {
      cwd: root,
      encoding: 'utf8',
      maxBuffer: 16 * 1024 * 1024,
    });
  });

  it('compiles the entry CSS through the v4 plugin without error', () => {
    expect(css.length).toBeGreaterThan(10000);
    // @import "tailwindcss" must be consumed, not emitted as a raw import
    expect(css).not.toMatch(/@import\s+"tailwindcss"/);
  });

  it('generates the custom-palette utilities used by app components', () => {
    // classes taken verbatim from app/**/*.tsx usage
    for (const cls of ['.text-brand-600', '.text-brand-700', '.border-surface-200', '.bg-surface-50']) {
      expect(css).toContain(cls);
    }
  });

  it('resolves custom colors from the legacy tailwind.config.js via @config', () => {
    expect(css).toContain('#0D9488'); // brand-600
    expect(css).toContain('#D6D3CC'); // surface-200
  });

  it('still emits responsive variants for app usage', () => {
    expect(css).toContain('md\\:flex');
    expect(css).toContain('md\\:block');
    expect(css).toContain('lg\\:block');
  });

  it('postcss.config.js stays wired to the v4 postcss plugin', () => {
    const cfg = readFileSync(join(root, 'postcss.config.js'), 'utf8');
    expect(cfg).toContain("'@tailwindcss/postcss'");
    expect(cfg).not.toMatch(/^\s*tailwindcss:/m);
  });

  it('globals.css @source points at the stylesheet dir (not app/app)', () => {
    // @source is resolved relative to app/globals.css itself
    const css = readFileSync(join(root, 'app/globals.css'), 'utf8');
    expect(css).toMatch(/@source\s+"\.\/"/);
  });
});
