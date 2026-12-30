// Compiles the production stylesheet exactly as postcss.config.js wires it
// for `next build`: app/globals.css through @tailwindcss/postcss + autoprefixer.
// Emits the generated CSS on stdout. Run by __tests__/tailwind.generated-css.test.ts
// (kept a child process because @tailwindcss/postcss pulls ESM-only deps that
// jest's CJS registry cannot require).
import { readFileSync } from 'node:fs';
import postcss from 'postcss';
import autoprefixer from 'autoprefixer';
import tailwind from '@tailwindcss/postcss';

const input = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8');
const result = await postcss([tailwind(), autoprefixer()]).process(input, {
  from: 'app/globals.css',
});
process.stdout.write(result.css);
