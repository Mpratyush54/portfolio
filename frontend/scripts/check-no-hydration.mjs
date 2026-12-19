// Fails the build when prerendered pages carry Angular hydration data.
// The portfolio is prerendered (SSG) for crawlers and re-rendered from scratch in the
// browser. With hydration on, parts that render differently in the browser (the
// consent notice after a choice, the WebGL hero, the custom cursor) stayed on screen
// as dead copies with no click handlers (December 2026). Keep provideClientHydration off.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] ?? 'dist/frontend/browser';
const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith('.html')) pages.push(path);
  }
})(root);

const hydrated = pages.filter(page => {
  const html = readFileSync(page, 'utf8');
  return html.includes('__nghData__') || / ngh="/.test(html);
});
if (!pages.length) {
  console.error(`No prerendered pages found in ${root}`);
  process.exit(1);
}
if (hydrated.length) {
  console.error(`Hydration data found in ${hydrated.length} prerendered page(s), e.g. ${hydrated[0]}.`);
  console.error('Remove provideClientHydration() from src/app/app.config.ts: see the comment there.');
  process.exit(1);
}
console.log(`${pages.length} prerendered pages, none carry hydration data.`);
