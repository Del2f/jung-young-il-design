import { readFileSync, writeFileSync } from 'node:fs';
import { stories } from './src/stories.mjs';

// Astro generates page markup. Keep the existing gallery assets intact.
for (const file of ['index', 'works', 'about', ...stories.map(story => story.slug)]) {
  const page = readFileSync('.build/'+file+'.html','utf8');
  writeFileSync('dist/'+file+'.html', page.replace(/[ \t]+$/gm,'').trimEnd()+'\n');
}
